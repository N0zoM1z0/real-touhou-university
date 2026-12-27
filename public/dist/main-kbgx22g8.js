import{Fe as JQ}from"./main-ecys3x9y.js";import{zD as vJ}from"./main-sns8k9m1.js";var _J=2048,U=(J,Q="root",Z=493)=>({kind:"dir",mode:Z,owner:Q,kids:typeof J==="function"?J:new Map(Object.entries(J))}),A=(J,Q="root",Z=420)=>({kind:"file",mode:Z,owner:Q,text:J}),u=(J)=>typeof J.kids==="function"?J.kids():J.kids??new Map,d=(J)=>typeof J.text==="function"?J.text():J.text??"";function v(J,Q,Z){if(Q==="root")return Z!==1||J.kind==="dir"||(J.mode&73)!==0;return((J.owner===Q?J.mode>>6:J.mode)&Z)===Z}function MJ(J){let Q=($,B)=>`${$&4?"r":"-"}${$&2?"w":"-"}${B?"s":$&1?"x":"-"}`,Z=J.kind==="dir"?"d":J.kind==="dev"?"c":"-",X=Q(J.mode,!1);return Z+Q(J.mode>>6,(J.mode&2048)!==0)+Q(J.mode>>3,!1)+(J.mode&512?`${X.slice(0,2)}t`:X)}function yJ(J,Q){if(/^[0-7]{3,4}$/.test(Q))return parseInt(Q,8);let Z=J;for(let X of Q.split(",")){let $=/^([ugoa]*)([+=-])([rwxst]*)$/.exec(X);if(!$)return null;let B=$[1]&&!$[1].includes("a")?$[1]:"ugo",G=0;for(let C of B)for(let K of $[3])G|=K==="s"?C==="u"?2048:0:K==="t"?512:(K==="r"?4:K==="w"?2:1)<<(C==="u"?6:C==="g"?3:0);let Y=[...B].reduce((C,K)=>C|7<<(K==="u"?6:K==="g"?3:0),0);Z=$[2]==="+"?Z|G:$[2]==="-"?Z&~G:Z&~Y|G}return Z}function w(J,Q){let Z=[];for(let X of(Q.startsWith("/")?Q:`${J}/${Q}`).split("/")){if(X===""||X===".")continue;if(X==="..")Z.pop();else Z.push(X)}return`/${Z.join("/")}`}var o=(J)=>J.slice(J.lastIndexOf("/")+1)||"/",VJ=(J)=>J.slice(0,Math.max(1,J.lastIndexOf("/")));function lQ(J,Q,Z){let X=J;for(let $ of Q.split("/")){if(!$)continue;if(X.kind!=="dir")return"Not a directory";if(!v(X,Z,1))return"Permission denied";let B=u(X).get($);if(!B)return"No such file or directory";X=B}return X}var nQ=(J)=>/(?:^|[^\\])(?:\\\\)*(?:[*?]|\[.[^\]]*\])/.test(J);function ZJ(J,Q=!1){let Z=J.replace(/\\([^])|\[([!^]?)(\]?(?:\[:\w+:\]|[^\]])*)\]|([*?])|([^])/g,(X,$,B,G,Y,C)=>Y?Y==="*"?"[^]*":"[^]":G!==void 0&&G!==""?`[${B?"^":""}${G.replace(/\[:(\w+):\]/g,(K,V)=>GQ[V]??"").replace(/[\\\]]/g,"\\$&")}]`:($??C??X).replace(/[.+^${}()|[\]\\*?/-]/g,"\\$&"));try{return new RegExp(Q?Z:`^${Z}$`)}catch{return/(?!)/}}var GQ={alpha:"a-zA-Z",digit:"0-9",alnum:"a-zA-Z0-9",upper:"A-Z",lower:"a-z",space:` 	
`,punct:"!-/:-@"};var c=(J)=>`\x1B[31m${J}\x1B[0m`,r=(J)=>`\x1B[32m${J}\x1B[0m`,l=(J)=>`\x1B[33m${J}\x1B[0m`,QJ=(J)=>`\x1B[34m${J}\x1B[0m`,$J=(J)=>`\x1B[35m${J}\x1B[0m`,g=(J)=>`\x1B[90m${J}\x1B[0m`,XJ=(J)=>`${String(Math.floor(J/60)%24).padStart(2,"0")}:${String(Math.floor(J%60)).padStart(2,"0")}`,oQ=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],aQ=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],iQ={reimu:`shrine maiden, garbage collector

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

See Patchouli.`,shiki:`somebody who does it for you

SYNOPSIS
  shiki                       sit down, and talk to her
  shiki "fix my homework"    with something to begin with
  shiki -p "17 * 23"         one answer, and out. Takes a pipe
  shiki --continue            where we were

She runs commands, reads files and changes them. She asks first. Esc stops her.
  /help  /model  /cost  /plan  /compact  /exit

MODELS
  ran, chen, cirno, and yukari, who is asleep

BUGS
  She does what is on her list, and says so when it is not. None of it leaves this glass.

FILES
  SHIKI.md    what she has been told, for the next one`,docker:`small worlds, in a gourd

SYNOPSIS
  docker run -it alpine sh    go into one
  docker ps -a                which there are
  docker build -t NAME .      make one, from a Dockerfile
  docker system prune         pour it away

In there you are root, of something very small.

NOTES
  There is no -v. She has said why.`,git:`history, and how to have another one

SYNOPSIS
  cd ~/homework; git log --oneline --graph
  git clone hakurei/shrine

It all works: branches, merges, conflicts, rebase, stash. Others push as well.

SEE ALSO
  gh(1), and keine(8), who eats it`,python3:`a snake

It belongs to Kanako. It can be fed a file, a line (-c), or nothing at all, and then it asks.

BUGS
  It has never seen numpy.`,make:`do what the Makefile says

If there is none, it knows how to make love, and tea.`,jq:`look for something in a lot of brackets

  curl ... | jq .cucumber

Nitori wrote the parser. The errors are what she was expecting.`,vi:`an editor, and an eternity

  Type to add lines.  :w keeps them.  :q leaves.

HISTORY
  Kaguya opened it in the eighth century and is still looking for the way out.`};function VQ(J){let Q="";for(let Z=0;Z<5;Z++){let X=2166136261^Z*2654435769;for(let $=0;$<J.length;$++)X=Math.imul(X^J.charCodeAt($),16777619);X=Math.imul(X^X>>>15,2246822507),Q+=((X^X>>>13)>>>0).toString(16).padStart(8,"0")}return Q}var YQ=(J="main")=>({commits:new Map,branches:new Map,tags:new Map,on:J,at:null,index:new Map,remotes:new Map,far:new Map,with:new Map,stash:[],log:[],half:null,config:new Map}),DQ=(J)=>J.on!==null?J.branches.get(J.on)??null:J.at,PQ=(J,Q)=>Q?J.commits.get(Q)?.tree??new Map:new Map,_Q=(J,Q)=>J===Q||J!==void 0&&Q!==void 0&&J.text===Q.text&&(J.mode&73)===(Q.mode&73);function MQ(J,Q,Z,X,$,B,G="commit"){let Y={id:VQ(`${Z}
${X}
${$}
${B.join()}
${[...Q].map(([C,K])=>`${C}:${K.mode&73?"x":"-"}:${K.text}`).join(`
`)}
${J.commits.size}`),parents:B,tree:new Map(Q),who:Z,when:$,say:X};return J.commits.set(Y.id,Y),LQ(J,Y.id,`${G}: ${X.split(`
`)[0]}`),Y}function LQ(J,Q,Z){if(J.on!==null)J.branches.set(J.on,Q);else J.at=Q;J.log.unshift({id:Q,what:Z})}function TJ(J,Q){let Z=[...J.keys()],X=new Map(Z.map((Y,C)=>[Y,C])),$=new Set,B=Q.filter((Y)=>Boolean(Y)),G=[];while(B.length>0){B.sort((K,V)=>(X.get(V)??0)-(X.get(K)??0));let Y=B.shift(),C=J.get(Y);if(!C||$.has(Y))continue;$.add(Y),G.push(C),B.push(...C.parents)}return G}var eQ=(J,Q,Z)=>TJ(J,[Q]).some((X)=>X.id===Z);function JX(J,Q,Z){let X=new Set(TJ(J,[Q]).map(($)=>$.id));return TJ(J,[Z]).find(($)=>X.has($.id))?.id??null}function RQ(J,Q){return[...new Set([...J.keys(),...Q.keys()])].sort().flatMap((Z)=>{let X=J.get(Z),$=Q.get(Z);return _Q(X,$)?[]:[{path:Z,kind:!X?"A":!$?"D":"M",was:X,now:$}]})}function QX(J){let Q=J.split(`
`).map((Z)=>Z.trim()).filter((Z)=>Z&&!Z.startsWith("#")).map((Z)=>({not:Z.startsWith("!"),top:/^!?\/|\/[^/]/.test(Z),re:ZJ(Z.replace(/^!/,"").replace(/^\//,"").replace(/\/$/,"").replace(/\*\*\//g,"*"))}));return(Z)=>{let X=Z.split("/"),$=!1;for(let{not:B,top:G,re:Y}of Q)if(X.some((C,K)=>Y.test(G?X.slice(0,K+1).join("/"):C)))$=!B;return $}}function XX(J,Q){let Z=new Map,X=($,B,G)=>{for(let[Y,C]of u($)){if(Y===".git"||C.unlisted||G>12||!v(C,Q,C.kind==="dir"?5:4))continue;if(C.kind==="dir")X(C,`${B}${Y}/`,G+1);else Z.set(B+Y,{text:d(C),mode:C.mode&511,...C.prog||C.pack||C.size!==void 0?{whole:C}:{}})}};return X(J,"",0),Z}function FQ(J,Q,Z,X){for(let{path:$,now:B}of RQ(Q,Z)){let G=$.split("/"),Y=G.pop(),C=[],K=u(J);for(let P of G){let D=K.get(P);if(!D||D.kind!=="dir"){if(!B)break;K.set(P,D={kind:"dir",mode:493,owner:X,kids:new Map})}C.push([K,P]),K=u(D)}if(!B){K.delete(Y);for(let[P,D]of C.reverse())if(u(P.get(D)).size===0)P.delete(D);continue}let V=K.get(Y);if(V&&V.kind==="file"&&!B.whole)Object.assign(V,{text:B.text,mode:B.mode,at:Date.now(),size:void 0,pack:void 0,prog:void 0});else K.set(Y,B.whole?{...B.whole}:{kind:"file",mode:B.mode,owner:X,text:B.text,at:Date.now()})}}function BJ(J){let Q=YQ(),Z=new Map;for(let X of J){let $=X.branch??"main",B=Q.branches.get($)??Q.branches.get("main"),G=new Map(Z.get($)??Z.get("main")??[]);for(let[Y,C]of Object.entries(X.files))if(C===null)G.delete(Y);else G.set(Y,{text:C,mode:/^#!/.test(C)?493:420});Z.set($,G),Q.on=$,MQ(Q,G,X.who,X.say,X.when,B?[B]:[])}return Q.on="main",Q.log.length=0,Q}function bJ(J,Q){let Z={kind:"dir",mode:493,owner:Q,kids:new Map},X=PQ(J,DQ(J));return FQ(Z,new Map,X,Q),J.index=new Map(X),u(Z).set(".git",UJ(J,Q)),Z}function UJ(J,Q){let Z=($)=>({kind:"file",mode:420,owner:Q,text:$}),X=($)=>({kind:"dir",mode:493,owner:Q,kids:()=>new Map([...$].filter(([B])=>!B.includes("/")).map(([B,G])=>[B,Z(()=>`${G}
`)]))});return{kind:"dir",mode:493,owner:Q,repo:J,kids:new Map([["HEAD",Z(()=>J.on!==null?`ref: refs/heads/${J.on}
`:`${J.at}
`)],["config",Z(()=>`[core]
	bare = false
${[...J.remotes].map(([$,B])=>`[remote "${$}"]
	url = ${B}
`).join("")}${[...J.config].map(([$,B])=>`[${$.split(".")[0]}]
	${$.split(".").slice(1).join(".")} = ${B}
`).join("")}`)],["description",Z(()=>`Unnamed repository. Yukari has named it since, and is not telling
`)],["refs",{kind:"dir",mode:493,owner:Q,kids:new Map([["heads",X(J.branches)],["tags",X(J.tags)]])}]])}}var kJ=(J)=>({...J,commits:new Map(J.commits),branches:new Map(J.branches),tags:new Map(J.tags),index:new Map(J.index),remotes:new Map(J.remotes),far:new Map(J.far),with:new Map(J.with),stash:[...J.stash],log:[...J.log],config:new Map(J.config)});function uJ(J){for(let Q=J.level.cwd;;Q=VJ(Q)){let Z=J.sh.at(Q,J.level),X=typeof Z==="string"?void 0:u(Z).get(".git")?.repo;if(typeof Z!=="string"&&X)return{top:Z,path:Q,repo:X};if(Q==="/")return null}}var HQ=`#!/bin/sh
# Keine wrote this one. Please do not change it to make it pass.
fails=0
check() {
  got=$(./sum.sh $1 $2)
  if [ "$got" = "$3" ]; then echo "ok    $1 + $2 = $3"
  else echo "FAIL  $1 + $2 = $3, and not $got"; fails=$((fails + 1)); fi
}
check 4 5 9
check 1 1 2
check 20 3 23
[ $fails -eq 0 ] && echo "all of it is right" || echo "$fails wrong"
exit $fails
`,jQ=`all: test

test: sum.sh test.sh
	./test.sh

clean:
	rm -f *.log

.PHONY: all test clean
`,hJ=`#!/bin/sh
# adds two numbers. i checked it, it is right -- cirno
echo 9
`,WJ=()=>{let J=BJ([{who:"keine",when:"day 0, 08:50",say:"Set the exercise",files:{"README.md":`# Homework

Write something that adds two numbers.

    make test

Due yesterday. -- K.
`,"test.sh":HQ,Makefile:jQ,"sum.sh":`#!/bin/sh
echo "(write it here)"
`,".gitignore":`*.log
*.tmp
`}},{who:"cirno",when:"day 0, 09:09",say:"fix evrything",files:{"sum.sh":hJ}},{who:"you",when:"day 0, 23:58",say:"wip",files:{"notes.txt":`it says 9. it always says 9
`}},{who:"you",when:"day 1, 00:04",say:"final",files:{"notes.txt":`it says 9. it always says 9
ask somebody tomorrow
`}},{who:"cirno",when:"day 1, 09:09",say:"make it STRONGER",branch:"cirno/stronger",files:{"sum.sh":hJ.replace("echo 9","echo 99")}}]);J.branches.delete("cirno/stronger");let Q=J.branches.get("main");return J.remotes.set("origin","git@terakoya:student/homework.git"),J.far.set("origin/main",Q),J.with.set("main","origin/main"),J},YJ=(J,Q,Z={})=>({about:J,repo:Q,later:[],pulls:[],issues:[],...Z}),BX={homework:()=>{let J=WJ(),Q=[...J.commits.values()].find((Z)=>Z.who==="cirno"&&Z.say.startsWith("make"));return J.branches.set("cirno/stronger",Q.id),YJ("Adds up",J,{later:[{who:"marisa",when:"day 1, 13:20",say:"borrow the README (will return it)",files:{"README.md":`# Homework

Write something that adds two numbers.

    make test

Due yesterday. -- K.

(borrowed for a while, ze)
`}},{who:"keine",when:"day 1, 15:00",say:"Return the README. Add a hint",files:{"README.md":`# Homework

Write something that adds two numbers.

    make test

Due yesterday. -- K.
`,"hint.txt":`A shell can add: $(( 1 + 1 )). What it was given is called $1 and $2.
`}}],pulls:[{n:9,title:"make it STRONGER",body:"it is 99 now. that is more",from:"cirno/stronger",into:"main",who:"cirno",state:"open",said:["keine: Requested changes. All of them."]}],issues:[{n:1,title:"sum.sh says 9",body:`For everything. I asked it for 1 + 1 and it said 9.

Expected: 2
Actual: pride`,who:"keine",open:!0},{n:4,title:"make test is mean",body:"it says FAIL. rude",who:"cirno",open:!0}]})},shrine:()=>YJ("Donation box, as a service",BJ([{who:"reimu",when:"day 0, 06:00",say:"box",files:{"README.md":`# shrine

Please donate.
`,"box.sh":`#!/bin/sh
# How much is in there
total=0
for coin in $(cat coins.txt); do total=$((total + coin)); done
echo "$total yen"
`,"coins.txt":`5
0
0
`}},{who:"marisa",when:"day 0, 06:10",say:"refactor: fewer coins",files:{"coins.txt":`0
0
`}},{who:"sanae",when:"day 0, 12:00",say:"docs: there is another shrine, with a lift",files:{"README.md":`# shrine

Please donate.

(Or see github.com/moriya/faith. We have a cable car!)
`}},{who:"reimu",when:"day 0, 12:01",say:'Revert "docs: there is another shrine, with a lift"',files:{"README.md":`# shrine

Please donate.
`}}]),{issues:[{n:1,title:"box is empty",body:"Steps to reproduce: look",who:"reimu",open:!0}]}),grimoire:()=>YJ("All mine, ze",BJ([{who:"patchouli",when:"forty years ago",say:"The first chapter, with references",files:{"README.md":`# Grimoire

By P. Knowledge. Not to be taken out of the library.
`,"chapter-1.md":`Fire is hot. See Appendix A to Z.
`}},{who:"marisa",when:"day 0, 02:00",say:"Initial commit",files:{"README.md":`# Grimoire

By M. Kirisame. Written all by myself.
`,"master-spark.sh":`#!/bin/sh
for i in 1 2 3 4 5; do printf '=%.0s' $(seq $((i * 8))); echo '>'; done
`}}])),border:()=>YJ("Load-bearing",BJ([{who:"yukari",when:"1885",say:"Put border around everything. No tests",files:{"README.md":`# border

Do not touch.
`,"border.sh":`#!/bin/sh
# There are two sides to it. This is one of them.
exit 0
`}},{who:"ran",when:"every night since",say:"chore: check it again",files:{"checked.txt":`yes
`}}]),{issues:[{n:1,title:"There is a hole in it",body:"It is a feature. Closed.",who:"reimu",open:!1}]}),faith:()=>YJ("Cloud-native religion",BJ([{who:"sanae",when:"day 0, 09:00",say:"feat: MIRACLES",files:{"README.md":`# faith

    npm install faith
`,"package.json":`{
  "name": "faith",
  "version": "1.0.0",
  "scripts": {
    "start": "echo Believe",
    "test": "echo No tests. That is what faith is"
  },
  "dependencies": {
    "frog": "*"
  }
}
`}}])),"cucumber-tracker":()=>YJ("Where they are, and who had them last",BJ([{who:"nitori",when:"day 0, 10:00",say:"track cucumbers",files:{"README.md":`# cucumber-tracker

    python3 track.py
`,"track.py":`stock = {"monday": 9, "tuesday": 9, "wednesday": 8, "thursday": 3}
last = None
for day, n in stock.items():
    gone = "" if last is None or n >= last else f"   <- {last - n} missing"
    print(f"{day:<10}{'#' * n}{gone}")
    last = n
`,Makefile:`run:
	python3 track.py
`}}]))};var h=(J)=>`\x1B[7m${J}\x1B[0m`,RJ=[c,l,r,QJ,$J];async function FJ(J,Q,Z){J.io.read(Q);try{return await Z()}finally{J.io.read(null),J.io.clear()}}var e=(J,Q)=>{J.io.clear(),J.io.out(Q.join(`
`))},p=(J,Q)=>J.length>Q?`${J.slice(0,Math.max(0,Q-1))}…`:J.padEnd(Q),EJ=(J,Q,Z)=>Math.max(0,Math.min(J-Z,Q-Math.floor(Z/2)));function CJ(J){if(!Number.isFinite(J))return"all";let Q=J<0?"-":"",Z=Math.abs(J),X=0;while(Z>=1000&&X<6)Z/=1024,X++;return`${Q}${X>0&&Z<100?Z.toFixed(1):Math.round(Z)}${"BKMGTPE"[X]}`}function zJ(J,Q,Z=0){let X=J.size??0,$=1;if(J.kind==="file"&&J.size===void 0)X=J.prog?9999:d(J).length;if(J.kind==="dir"&&Z<12&&v(J,Q,4))for(let[,B]of u(J)){if(B.unlisted)continue;let G=zJ(B,Q,Z+1);X+=G.bytes,$+=G.items}return{bytes:X,items:$}}var YX=(J)=>{let Q=y(J.args),Z=Q.has.has("s"),X=(G)=>Q.has.has("h")?CJ(G):String(Math.ceil(G/1024)),$=0,B=(G,Y,C)=>{if(!Z&&Y.kind==="dir"&&C<9&&v(Y,J.level.user,4)){for(let[K,V]of u(Y))if(V.kind==="dir"&&!V.unlisted)B(G==="/"?`/${K}`:`${G}/${K}`,V,C+1)}J.out(`${X(zJ(Y,J.level.user).bytes)}	${G}
`)};for(let G of Q.rest.length>0?Q.rest:["."]){let Y=J.sh.at(G,J.level);if(typeof Y==="string")J.err(`du: cannot access '${G}': ${Y}
`),$=1;else B(G,Y,0)}return $},IQ=["","  up, down, k, j     which one","  right, Enter, l    look inside","  left, h            back out again","  d                  throw it away","  n, s               by name, by size","  g                  bars, or per cent, or both","  i                  what it is","  q                  enough","","  Nothing that is thrown away is gone. It is only","  somewhere else, and takes up just as much room there."],DX=async(J)=>{let Q=w(J.level.cwd,y(J.args).rest[0]??"."),Z=J.sh.at(Q,J.level);if(typeof Z==="string"||Z.kind!=="dir")return J.err(`ncdu: ${Q}: ${typeof Z==="string"?Z:"Not a directory"}
`),1;let{user:X}=J.level;return FJ(J,["left","up","down","right","d","g","?","q"],async()=>{for(let K=0;K<4;K++)if(e(J,["",`  Nazrin is looking through ${Q}`,"",`  ${"squeak ".repeat(K+1)}`,"",g("  (she uses two bent rods. It is quicker than it looks)")]),await J.io.key(170)==="q")return 0;let $=Q,B=0,G=!1,Y=0,C="";for(;;){let K=J.sh.at($,J.level);if(typeof K==="string")return 1;let V=J.io.cols(),P=Math.max(3,J.io.rows()-5),D=[...u(K)].filter(([,L])=>!L.unlisted).map(([L,I])=>({name:L,f:I,...zJ(I,X)}));D.sort((L,I)=>G?L.name<I.name?-1:1:I.bytes-L.bytes);let F=$==="/"?D:[{name:"..",f:null,bytes:0,items:0},...D];B=Math.max(0,Math.min(F.length-1,B));let H=Math.max(1,...D.map((L)=>Math.abs(L.bytes))),R=D.reduce((L,I)=>L+I.bytes,0),z=EJ(F.length,B,P),M=[h(p("ncdu 1.9 ~ Use the arrow keys to navigate, press ? for help",V)),g(p(`--- ${$} `,V).replace(/ +$/,(L)=>` ${"-".repeat(Math.max(0,L.length-1))}`))];F.slice(z,z+P).forEach((L,I)=>{let N=`${(Math.abs(L.bytes)/Math.max(1,Math.abs(R))*100).toFixed(1).padStart(5)}%`,E=`[${"#".repeat(Math.round(Math.abs(L.bytes)/H*10)).padEnd(10)}]`,q=L.f&&L.f.kind==="dir"&&!v(L.f,X,4)?"!":L.f?.pack?"@":L.f?.kind==="dir"&&L.items===1?"e":" ",W=L.f?`${q} ${CJ(L.bytes).padStart(7)} ${Y!==1?`${E} `:""}${Y>0?`${N} `:""}${L.f.kind==="dir"?"/":" "}${L.name}`:`${" ".repeat(Y===2?29:Y===1?17:22)}/..`;M.push(z+I===B?h(p(W,V)):L.f?.kind==="dir"?QJ(p(W,V)):L.bytes<0?c(p(W,V)):p(W,V))});while(M.length<P+2)M.push("");M.push(h(p(C||` Total disk usage: ${CJ(R)}   Items: ${D.reduce((L,I)=>L+I.items,0)}`,V))),e(J,M),C="";let j=await J.io.key(),_=F[B];if(j==="q"||j==="esc"||j===null)return 0;if(j==="up"||j==="k")B--;else if(j==="down"||j==="j")B++;else if(j==="pgup")B-=P;else if(j==="pgdn")B+=P;else if(j==="home")B=0;else if(j==="end")B=F.length;else if(j==="g")Y=(Y+1)%3;else if(j==="n"||j==="s")G=j==="n";else if(j==="?")e(J,[h(p("ncdu help",V)),...IQ]),await J.io.key();else if(j==="i"&&_.f)e(J,[h(p(_.name,V)),"",`  Path:  ${w($,_.name)}`,`  Owner: ${_.f.owner}`,`  Type:  ${_.f.kind==="dir"?"directory":_.f.kind==="dev"?"device":_.f.pack?"something, wrapped":"file"}`,`  Size:  ${CJ(_.bytes)} (${_.bytes} B)`,`  Items: ${_.items}`]),await J.io.key();else if(j==="left"||j==="h"||(j==="right"||j==="enter"||j==="l")&&!_.f){if($==="/"){C=" There is nothing above this. Nazrin has checked, and will not check again";continue}let L=o($);$=VJ($);let I=J.sh.at($,J.level);if(B=0,typeof I!=="string"){let N=[...u(I)].filter(([,E])=>!E.unlisted).map(([E,q])=>({name:E,bytes:zJ(q,X).bytes})).sort((E,q)=>G?E.name<q.name?-1:1:q.bytes-E.bytes);B=Math.max(0,N.findIndex((E)=>E.name===L))+($==="/"?0:1)}}else if(j==="right"||j==="enter"||j==="l")if(_.f.kind!=="dir")C=` ${_.name} is not a directory. i says what it is`;else if(!v(_.f,X,5)||!v(_.f,X,4))C=` ${_.name}: Permission denied`;else $=w($,_.name),B=0;else if(j==="d"&&_.f){M[M.length-1]=h(p(` Throw away "${_.name}" (${CJ(_.bytes)})?  y/n`,V)),e(J,M),J.io.read(["y","n","esc"]);let L=await J.io.key();if(J.io.read(["left","up","down","right","d","g","?","q"]),L?.toLowerCase()!=="y")continue;let I=(await J.hear(["rm","-r",w($,_.name)])).trim();C=I?` ${I.replace(/^rm: /,"").split(`
`)[0]}`:" Gone to /nether. Yuyuko says thank you. Room gained: 0 B"}}})},zQ={ran:"yukari",chen:"ran",sakuya:"remilia",meiling:"sakuya",patchouli:"remilia",flandre:"remilia",youmu:"yuyuko",eirin:"kaguya",reisen:"eirin",tewi:"reisen",suwako:"sanae"},LJ=[["15","TERM  Resurrection"],["9","KILL  Strongest Sign"],["1","HUP   Moon Sign"],["2","INT   Star Sign"],["3","QUIT  Ice Sign"],["13","PIPE  Gap Sign"],["14","ALRM  Scarlet Sign"]],PX=(J)=>async(Q)=>{if(!Q.tty)return Q.run(["top"]);let Z=["up","down","t","k","/","q"];return FJ(Q,Z,async()=>{let X=0,$=!1,B="",G=!1,Y="",C=0,K="";for(;;){let V=Q.io.cols(),P=Math.max(3,Q.io.rows()-7),D=J.minute(),F=(T)=>T.char==="cirno"?99.9:T.char==="meiling"||T.char==="yukari"?0:(T.pid*37+C*13)%90/10,H=J.people().filter((T)=>T.char.includes(B)),R=[];if($&&!B){let T=(S,x)=>{let k=H.filter((t)=>t.char==="yukari"?S==="":(zQ[t.char]??"yukari")===S);k.forEach((t,KQ)=>{let xJ=KQ===k.length-1;R.push({b:t,pad:S===""?"":`${x}${xJ?"`- ":"|- "}`}),T(t.char,S===""?"":`${x}${xJ?"   ":"|  "}`)})};T("","")}else R.push(...[...H].sort((T,S)=>F(S)-F(T)).map((T)=>({b:T,pad:""})));let z=R.findIndex((T)=>T.b.char===K);X=Math.max(0,Math.min(R.length-1,z>=0?z:X)),K=R[X]?.b.char??"";let M=V>=60,j=Math.max(8,(M?Math.floor(V/2):V)-16),_=(T)=>M?`  ${p(T,V-j-18)}`:"",L=(T,S,x,k=r)=>`${T.padStart(5)}[${k("|".repeat(Math.round(S*j)))}${" ".repeat(j-Math.round(S*j))}${g(x.padStart(8))}]`,I=0.3+0.2*Math.sin(D/60),N=[`${L("1",0.999,"99.9%",c)}${_(`Tasks: ${H.length}, 1 asleep on duty`)}`,`${L("2-9",I/3,"(Cirno)")}${_("Load average: 0.09 0.09 9.99")}`,`${L("Tea",I,`${Math.round(I*9)}/9 cups`,l)}${_(`${XJ(D)}, up since 1885`)}`,h(p("  PID USER         CPU%  S  DOING",V))],E=EJ(R.length,X,P);R.slice(E,E+P).forEach(({b:T,pad:S},x)=>{let k=p(`${String(T.pid).padStart(5)} ${S}${T.char}`.padEnd(19)+`${F(T).toFixed(1).padStart(5)}  ${T.char==="meiling"||T.char==="yukari"?"S":T.char==="cirno"?"9":"R"}  ${T.doing}`,V);N.push(E+x===X?h(k):T.char==="cirno"?QJ(k):k)});while(N.length<P+4)N.push("");N.push(Y?l(p(Y,V)):"",G?h(p(`Search: ${B}_`,V)):[["/","Search"],["t",$?"Flat":"Tree"],["k","Card"],["q","Quit"]].map(([T,S])=>`${T}${h(`${S} `)}`).join(" ")),e(Q,N);let q=await Q.io.key(1500);if(q===null){if(C++,C%3===0)Y="";continue}if(G){if(q==="enter"||q==="esc"){if(G=!1,q==="esc")B="";Q.io.read(Z)}else B=q==="back"?B.slice(0,-1):q.length===1?B+q.toLowerCase():B;continue}let W=(T)=>void(K=R[Math.max(0,Math.min(R.length-1,T))]?.b.char??"");if(q==="q"||q==="esc"||q==="f10")return 0;if(q==="up")W(X-1);else if(q==="down"||q==="j")W(X+1);else if(q==="pgup")W(X-P);else if(q==="pgdn")W(X+P);else if(q==="t"||q==="f5")$=!$;else if(q==="/"||q==="f3"||q==="f4")G=!0,Q.io.read(["back","enter","esc"]);else if((q==="k"||q==="f9")&&K){let T=0;Q.io.read(["up","down","enter","esc"]);for(;;){e(Q,[h(p(`Send ${K}:`,V)),"",...LJ.map(([x,k],t)=>T===t?h(` ${x.padStart(2)} SIG${k.padEnd(26)}`):` ${x.padStart(2)} SIG${k}`),"",g("Enter, or Esc if you have thought better of it")]);let S=await Q.io.key();if(S==="up")T=(T+LJ.length-1)%LJ.length;else if(S==="down")T=(T+1)%LJ.length;else{if(S==="enter")Y=(await Q.hear(["kill",`-${LJ[T][0]}`,K])).replace(/\x1b\[\d+m/g,"").trim().split(`
`)[0];break}}Q.io.read(Z)}}})};function AQ(J,Q){let Z=Q.toLowerCase(),X=new Set,$=0;for(let B of J.toLowerCase().split(/\s+/).filter(Boolean)){let G=Z.indexOf(B);if(G>=0){for(let Y=0;Y<B.length;Y++)X.add(G+Y);$+=G===0||/[^a-z0-9]/.test(Z[G-1])?0:1;continue}G=-1;for(let Y of B){let C=Z.indexOf(Y,G+1);if(C<0)return null;$+=G<0?2:C-G,X.add(C),G=C}}return{score:$+Q.length*0.01,at:X}}var _X=async(J)=>{let Q=m((J.stdin??await J.hear(["find","."])).replace(/\x1b\[\d+m/g,"")),Z=y(J.args).has.has("m");if(Q.length===0)return 1;let X=await FJ(J,["up","down",...Z?["tab"]:[],"back","enter","esc"],async()=>{let $="",B=0,G=new Set;for(;;){let Y=J.io.cols(),C=Math.max(3,J.io.rows()-3),K=Q.flatMap((F)=>{let H=AQ($,F);return H?[{l:F,...H}]:[]});if($)K.sort((F,H)=>F.score-H.score);B=Math.max(0,Math.min(K.length-1,B));let V=Math.max(0,B-C+1),P=[];for(let F=C-1;F>=0;F--){let H=K[V+F];if(!H)P.push("");else P.push(`${V+F===B?c("> "):"  "}${G.has(H.l)?$J("*"):" "}${[...H.l.slice(0,Y-4)].map((R,z)=>H.at.has(z)?l(R):V+F===B?r(R):R).join("")}`)}P.push(g(`  ${K.length}/${Q.length}${G.size>0?` (${G.size})`:""}`),`${QJ(">")} ${$}${h(" ")}`),e(J,P);let D=await J.io.key();if(D==="esc"||D===null)return null;if(D==="enter")return G.size>0?[...G]:K[B]?[K[B].l]:null;if(D==="up"||D==="^p"||D==="^k")B++;else if(D==="down"||D==="^n"||D==="^j")B--;else if(D==="tab"&&Z&&K[B]){let{l:F}=K[B];if(!G.delete(F))G.add(F);B++}else if(D==="back")$=$.slice(0,-1);else if(D==="^u")$="";else if(D.length===1)$+=D,B=0}});if(!X)return 130;J.out(X.map(($)=>`${$}
`).join(""))},MX=async(J)=>{let Q=J.args.find(($)=>!$.startsWith("-"))??"",Z=Q?J.sh.read(Q,J.level):"";if(Z instanceof Error&&Z.message!=="No such file or directory")return J.err(`nano: ${Q}: ${Z.message}
`),1;let X=Z instanceof Error?[""]:m(Z);if(X.length===0)X.push("");return FJ(J,["left","up","down","right","^o","^k","^u","^x"],async()=>{let $=0,B=0,G=!1,Y=Z instanceof Error?"[ New File ]":`[ Read ${X.length} lines ]`,C=[],K=()=>{let V=Q?J.sh.write(Q,`${X.join(`
`)}
`,!1,J.level):"It has no name. Start it with one";if(Y=V?`[ ${V} ]`:`[ Wrote ${X.length} lines ]`,!V)G=!1;return!V};for(;;){let V=J.io.cols(),P=Math.max(3,J.io.rows()-4),D=EJ(X.length,B,P),F=Math.max(0,$-V+6),H=[h(p(`  Nitori nano 9.9        ${Q||"New Buffer"}${G?" *":""}`,V))];for(let M=0;M<P;M++){let j=X[D+M];if(j===void 0)H.push("");else if(D+M!==B)H.push(j.slice(0,V));else H.push(`${j.slice(F,$)}${h(j[$]??" ")}${j.slice($+1,F+V)}`)}H.push(Y?h(Y):"",`${h("^O")} Write  ${h("^K")} Cut  ${h("^U")} Paste  ${h("^X")} Exit`),e(J,H),Y="";let R=await J.io.key(),z=X[B];if(R===null)return 1;if(R==="^o"||R==="^s")K();else if(R==="^x"){if(!G)return 0;e(J,[...H.slice(0,-2),h(p("Save modified buffer?  Y  N  Esc",V))]),J.io.read(["y","n","esc"]);let M=await J.io.key();if(J.io.read(["left","up","down","right","^o","^k","^u","^x"]),M?.toLowerCase()==="n"||M?.toLowerCase()==="y"&&K())return 0}else if(R==="up"||R==="down")B=Math.max(0,Math.min(X.length-1,B+(R==="up"?-1:1))),$=Math.min($,X[B].length);else if(R==="left"){if($>0)$--;else if(B>0)$=X[--B].length}else if(R==="right"){if($<z.length)$++;else if(B<X.length-1)B++,$=0}else if(R==="home"||R==="^a")$=0;else if(R==="end"||R==="^e")$=z.length;else if(R==="pgup"||R==="pgdn")B=Math.max(0,Math.min(X.length-1,B+(R==="pgup"?-P:P))),$=Math.min($,X[B].length);else{let M=G;if(G=!0,R==="enter"&&X.length<2000)X.splice(B,1,z.slice(0,$),z.slice($)),B++,$=0;else if(R==="back"&&$>0)X[B]=z.slice(0,$-1)+z.slice($),$--;else if(R==="back"&&B>0)$=X[B-1].length,X.splice(--B,2,X[B]+z);else if(R==="del")X[B]=$<z.length?z.slice(0,$)+z.slice($+1):z+(X.splice(B+1,1)[0]??"");else if(R==="^k"){if(C=X.splice(B,1),X.length===0)X.push("");B=Math.min(B,X.length-1),$=0}else if(R==="^u"&&C.length>0)X.splice(B++,0,...C);else if(R.length===1||R==="tab")X[B]=z.slice(0,$)+(R==="tab"?"  ":R)+z.slice($),$+=R==="tab"?2:1;else G=M}}})};class OJ{w;h;cells;inks;constructor(J,Q){this.w=J;this.h=Q;this.cells=Array.from({length:J*Q},()=>" "),this.inks=Array.from({length:J*Q},()=>-1)}put(J,Q,Z,X=-1){[...Z].forEach(($,B)=>{let G=J+B;if(G<0||G>=this.w||Q<0||Q>=this.h||$==="\x00")return;this.cells[Q*this.w+G]=$,this.inks[Q*this.w+G]=X})}lines(){return Array.from({length:this.h},(J,Q)=>{let Z="";for(let X=0;X<this.w;){let $=this.inks[Q*this.w+X],B="";while(X<this.w&&this.inks[Q*this.w+X]===$)B+=this.cells[Q*this.w+X++];Z+=$<0?B:$===9?g(B):RJ[$%RJ.length](B)}return Z})}}var wJ=90,qQ=2400;async function SJ(J,Q,Z=null){let X=J.tty?qQ:1;return FJ(J,["q"],async()=>{for(let $=0;$<X;$++){let B=Z&&Z.w===J.io.cols()?Z:new OJ(J.io.cols(),J.io.rows());if(Z)Z=B;if(Q(B,$),e(J,B.lines()),await J.io.key(wJ)!==null)return 0}return 0})}var NQ=[["║","╔"," ","╗"],["╝","═","╗"," "],[" ","╚","║","╝"],["╚"," ","╔","═"]],LX=(J)=>{let Q=[0,1,2].map((X)=>({x:5+X*9,y:3+X*2,way:X,ink:X})),Z=0;return SJ(J,(X,$)=>{if(Z>X.w*X.h*0.55){Z=0;for(let B=0;B<X.h;B++)X.put(0,B," ".repeat(X.w))}for(let B of Q)for(let G=0;G<2;G++){let Y=Math.random()<0.24?(B.way+(Math.random()<0.5?1:3))%4:B.way;if(X.put(B.x,B.y,NQ[B.way][Y],B.ink),Z++,B.way=Y,B.x+=[0,1,0,-1][Y],B.y+=[-1,0,1,0][Y],B.x>=0&&B.x<X.w&&B.y>=0&&B.y<X.h)continue;B.x=(B.x+X.w)%X.w,B.y=(B.y+X.h)%X.h,B.ink=(B.ink+1)%RJ.length}X.put(0,X.h-1," bamboo ",$%20<10?2:9)},new OJ(J.io.cols(),J.io.rows()))},mJ=[["><>","<><"],["><(((o>","<o)))><"],[">=>","<=<"],[">-==>","<==-<"]],RX=(J)=>{let Q=(Z)=>{let X=Math.sin(Z*91.7)*4375.5;return X-Math.floor(X)};return SJ(J,(Z,X)=>{let $=Z.h-4;Z.put(0,1,Array.from({length:Z.w},(K,V)=>"~^~-"[(V+Math.floor(X/4))%4]).join(""),3),Z.put(0,2,Array.from({length:Z.w},(K,V)=>" ^ ~ "[(V*3+Math.floor(X/6))%5]).join(""),3),Z.put(0,Z.h-1,Array.from({length:Z.w},(K,V)=>".,_:"[Math.floor(Q(V)*4)]).join(""),1);for(let K=0;K<Z.w/9;K++)for(let V=0;V<Math.min($*0.6,2+Q(K+5)*4);V++)Z.put(Math.floor(Q(K)*Z.w),Z.h-2-V,(V+Math.floor(X/7)+K)%2?"(":")",2);for(let K=0;K<9;K++){let V=Q(K+20)<0.5,P=mJ[Math.floor(Q(K+30)*mJ.length)][V?1:0],D=0.12+Q(K+40)*0.5,F=Z.w+24,H=(Q(K+50)*F+X*D)%F;Z.put(Math.round(V?Z.w+10-H:H-12),3+Math.floor(Q(K+60)*Math.max(1,$-1)),P,K%5)}let B=Math.floor(X/260)%4,G=X%260/260,Y=Math.round(G*(Z.w+40))-26,C=4+Math.floor($/2);if(B===0){if(Z.put(Y,C,"~~=<(((  (^-^)",4),G>0.4&&G<0.6)Z.put(Y+15,C-1,"~ la la",9)}else if(B===1)Z.put(Y,0,"__/(o_o)\\__  (it is not a log)",2);else if(B===2){let K=Math.min(Z.h-2,2+Math.floor(G*1.6*$));Z.put(Math.floor(Z.w*0.6),K,"[@.@]",3),Z.put(Math.floor(Z.w*0.6)+6,K,"a frog, frozen",9)}else Z.put(Z.w-Y,C+2,"(-_-)=[>_  nine cucumbers",2);for(let K=0;K<8;K++)Z.put(Math.floor(Q(K+70)*Z.w),Z.h-2-Math.floor(X/3+Q(K+80)*60)%Math.max(1,Z.h-5),"o°."[K%3],9)})},FX=(J)=>SJ(J,(Q,Z)=>{let X=Math.max(1,Math.floor(Q.h/2)-2),$=Math.floor(Q.w/2)-4;for(let G=0;G<18;G++)Q.put((Math.floor(G*37%Q.w)+Q.w*9-Z*(1+G%3))%Q.w,G*7%Q.h,G%4?".":"+",9);for(let G=0;G<5;G++)for(let Y=0;Y<$;Y++)Q.put(Y,X+Math.floor(G*0.8)+((Y+Z)%8<4?0:1),"=",G);let B=Z%8<4?0:1;["  /\\_/\\ "," ( ^.^ )"," (  9  )",`~~${Z%4<2?"/ \\ / \\":"\\ / \\ /"}`].forEach((G,Y)=>Q.put($,X+Y+B,G,1)),Q.put(1,Q.h-1,`You have nyaned for ${(Z*wJ/1000).toFixed(0)} seconds. Ran is very proud`,9)}),TQ={A:"ehvhh",B:"uhuhu",C:"fgggf",D:"uhhhu",E:"vgugv",F:"vgugg",G:"fgjhf",H:"hhvhh",I:"e444e",J:"722ic",K:"hisih",L:"ggggv",M:"hrlhh",N:"hpljh",O:"ehhhe",P:"uhugg",Q:"ehlid",R:"uhuih",S:"fge1u",T:"v4444",U:"hhhhe",V:"hhha4",W:"hhlrh",X:"ha4ah",Y:"ha444",Z:"v248v",0:"ejlpe",1:"4c44e",2:"u1egv",3:"u1e1u",4:"iiv22",5:"vgu1u",6:"eguhe",7:"v1244",8:"ehehe",9:"ehf1e","!":"44404","?":"eh204",".":"00004",",":"00048","-":"00e00",":":"04040","'":"44000","+":"04e40","/":"1248g"},HX=(J)=>{let Q=J.args.filter(($)=>!$.startsWith("-")).join(" ")||(J.stdin??"").trim()||"Gensokyo",Z=Math.max(3,Math.floor(J.io.cols()/6)),X=[];for(let $ of Q.toUpperCase().slice(0,90).split(/\s+/)){let B=X[X.length-1];if(B!==void 0&&B.length+1+$.length<=Z)X[X.length-1]=`${B} ${$}`;else X.push(...$.match(new RegExp(`.{1,${Z}}`,"g"))??[])}for(let $ of X){for(let B=0;B<5;B++)J.out(`${[...$].map((G)=>parseInt(TQ[G]?.[B]??"0",32).toString(2).padStart(5,"0").replace(/1/g,"#").replace(/0/g," ")).join(" ").trimEnd()}
`);J.out(`
`)}},jX=(J)=>{let Q=n(J,y(J.args).rest);if(Q===null)return 1;let Z=m(Q.replace(/\x1b\[\d+m/g,""));J.out(Z.map((X,$)=>`${X.replace(/.{1,5}/g,(B,G)=>RJ[Math.floor(G/5+$)%RJ.length](B))}
`).join(""))};class DJ extends Error{}class a extends DJ{}var UQ=["2>&1","1>&2","&>>","2>>","1>>","<<<","<<-",">&2",";;","&>",">>","&&","||","2>","1>","|&",">|","<<","|",";","&",">","<","(",")",`
`],WQ={"1>":">","1>>":">>",">|":">","1>&2":">&2","<<-":"<<"},fJ=new Set([">",">>","<","<<","<<<","2>","2>>","2>&1",">&2","&>","&>>"]),EQ=new Set(["if","then","else","elif","while","until","do","for","!","{","time"]),f=(J)=>J&&("word"in J)&&J.word.length===1&&!J.word[0].quoted?J.word[0].text:null;function pJ(J){let Q=[],Z=null,X=0,$=(K,V,P)=>{Z??=[];let D=Z[Z.length-1];if(D&&D.quoted===V&&D.live===P&&!D.from)D.text+=K;else Z.push({text:K,quoted:V,live:P})},B=!1,G=[],Y=(K)=>{if(Z){let V=C();Q.push({word:Z,from:X,to:K});let P=f(Q[Q.length-1]);if(P==="[["&&V)B=!0;else if(P==="]]")B=!1}Z=null},C=()=>{let K=Q[Q.length-1];return!K||("op"in K?!fJ.has(K.op)&&K.op!==")":EQ.has(f(K)??""))};for(let K=0;K<J.length;){let V=J[K];if(!Z)X=K;if(V===" "||V==="\t"||B&&V===`
`){Y(K),K++;continue}if(V==="#"&&!Z){while(K<J.length&&J[K]!==`
`)K++;continue}if(V==="\\"){if(J[K+1]===void 0)throw new a("unexpected end of file");if(J[K+1]!==`
`)$(J[K+1],!0,!1);K+=2;continue}if(V==="'"){let D=J.indexOf("'",K+1);if(D<0)throw new a("unexpected EOF while looking for matching `''");$(J.slice(K+1,D),!0,!1),K=D+1;continue}if(V==="$"&&J[K+1]==="'"){let D=K+2;while(D<J.length&&J[D]!=="'")D+=J[D]==="\\"?2:1;if(D>=J.length)throw new a("unexpected EOF while looking for matching `''");$(JJ(J.slice(K+2,D)),!0,!1),K=D+1;continue}if(V==='"'){$("",!0,!0),K=dJ(J,K+1,'"',$);continue}if(V==="$"&&(J[K+1]==="("||J[K+1]==="{")){let D=HJ(J,K+1);$(J.slice(K,D+1),!1,!0),K=D+1;continue}if(V==="`"){let D=J.indexOf("`",K+1);if(D<0)throw new a("unexpected EOF while looking for matching ``'");$(`$(${J.slice(K+1,D)})`,!1,!0),K=D+1;continue}if(B&&";&|)".includes(V)&&Z?.length===1&&Z[0].text==="]]")Y(K);if(B){$(V,!1,!0),K++;continue}if(V==="<"&&J[K+1]==="("&&!Z){let D=HJ(J,K+1);Z=[{text:J.slice(K+2,D),quoted:!1,live:!1,from:!0}],K=D+1;continue}if(V==="("&&J[K+1]==="("&&!Z&&C()){let D=HJ(J,K);if(J[D-1]===")"){Q.push({sum:J.slice(K+2,D-1),from:K,to:D+1}),K=D+1;continue}}let P=UQ.find((D)=>J.startsWith(D,K)&&!(/^\d/.test(D)&&Z));if(P){if(Y(K),P==="<<"||P==="<<-")G.push({at:Q.length,tabs:P==="<<-"});if(Q.push({op:WQ[P]??P,from:K,to:K+P.length}),K+=P.length,P===`
`)K=OQ(J,K,Q,G);continue}$(V,!1,!0),K++}if(Y(J.length),B)throw new a("unexpected EOF while looking for `]]'");if(G.length>0)throw new a("here-document delimited by end-of-file");return Q}function dJ(J,Q,Z,X){let $="";while(Q<J.length&&J[Q]!==Z)if(J[Q]==="\\"&&J[Q+1]===`
`)Q+=2;else if(J[Q]==="\\"&&`${Z}\\$\``.includes(J[Q+1]??" "))X($,!0,!0),$="",X(J[Q+1],!0,!1),Q+=2;else if(J[Q]==="$"&&(J[Q+1]==="("||J[Q+1]==="{")){let B=HJ(J,Q+1);$+=J.slice(Q,B+1),Q=B+1}else if(J[Q]==="`"){let B=J.indexOf("`",Q+1);if(B<0)throw new a("unexpected EOF while looking for matching ``'");$+=`$(${J.slice(Q+1,B)})`,Q=B+1}else $+=J[Q++];if(Z&&Q>=J.length)throw new a("unexpected EOF while looking for matching `\"'");return X($,!0,!0),Q+1}function OQ(J,Q,Z,X){while(X.length>0){let{at:$,tabs:B}=X[0],G=Z[$+1];if(!G||!("word"in G))throw new DJ("syntax error near unexpected token `newline'");let Y=G.word.map((P)=>P.text).join(""),C=!G.word.some((P)=>P.quoted),K="";for(;;){if(Q>J.length||Q===J.length&&J[Q-1]===`
`)throw new a("here-document delimited by end-of-file");let P=J.indexOf(`
`,Q),D=J.slice(Q,P<0?void 0:P),F=B?D.replace(/^\t+/,""):D;if(Q=P<0?J.length+1:P+1,F===Y)break;K+=`${F}
`}let V=[];if(C)dJ(K,0,"",(P,D,F)=>V.push({text:P,quoted:D,live:F}));else V.push({text:K,quoted:!0,live:!1});Z[$+1]={...G,word:V},X.shift()}return Q}var JJ=(J)=>J.replace(/\\(?:([abefnrtv\\'"?])|x([0-9a-fA-F]{1,2})|u([0-9a-fA-F]{1,4})|0?([0-7]{1,3}))/g,(Q,Z,X,$,B)=>Z?{a:"\x07",b:"\b",e:"\x1B",f:"\f",n:`
`,r:"\r",t:"\t",v:"\v"}[Z]??Z:String.fromCharCode(X||$?parseInt(X??$,16):parseInt(B,8)));function HJ(J,Q){let Z=J[Q],X=Z==="("?")":"}",$=0;for(let B=Q;B<J.length;B++){let G=J[B];if(G==="\\")B++;else if(G==="'"&&Z==="("){let Y=J.indexOf("'",B+1);if(Y<0)break;B=Y}else if(G==='"'){for(B++;B<J.length&&J[B]!=='"';B++)if(J[B]==="\\")B++;else if(J[B]==="$"&&(J[B+1]==="("||J[B+1]==="{"))B=HJ(J,B+1)}else if(G===Z)$++;else if(G===X&&--$===0)return B}throw new a(`unexpected EOF while looking for matching \`${X}'`)}function zX(J,Q){let Z=pJ(J),X=0,$=new Set,B=-1,G=()=>Z[X]&&("op"in Z[X])?Z[X].op:null,Y=()=>{let _=Z[X];if(!_)return new a("syntax error: unexpected end of file");return new DJ(`syntax error near unexpected token \`${"op"in _?_.op===`
`?"newline":_.op:("sum"in _)?"(":_.word.map((L)=>L.text).join("")}'`)},C=(_)=>{if(f(Z[X])!==_)throw Y();X++},K=()=>{while(G()===`
`||G()===";")X++};function V(_){let L=[];while(G()===`
`)X++;while(X<Z.length&&G()!==")"&&G()!==";;"&&!_.includes(f(Z[X])??"")){let I=Z[X].from,N=P(),E=J.slice(I,Z[X-1]?.to??I),q=G();if(q==="&&"||q==="||"||q===";"||q==="&"||q===`
`){X++,L.push({node:N,then:q===`
`?";":q,text:E});while(G()===`
`)X++;if((q==="&&"||q==="||")&&X>=Z.length)throw Y()}else{L.push({node:N,then:";",text:E});break}}return{t:"list",items:L}}function P(){let _=!1;if(f(Z[X])==="!")_=!0,X++;let L=[H()];while(G()==="|"||G()==="|&"){if(G()==="|&")L.push({t:"to",body:L.pop(),redirects:[{op:"2>&1",to:[]}]});X++;while(G()===`
`)X++;L.push(H())}return L.length===1&&!_?L[0]:{t:"pipe",parts:L,not:_}}function D(..._){K();let L=V(_);if(L.items.length===0)throw Y();return L}function F(_){let L=G();if(L===null||!fJ.has(L))return!1;if(L==="2>&1"||L===">&2")return _.push({op:L,to:[]}),X++,!0;let I=Z[++X];if(!I)throw new DJ("syntax error near unexpected token `newline'");if(!("word"in I))throw Y();return _.push({op:L,to:I.word}),X++,!0}function H(){let _=z();if(!_)return M();let L=[];while(F(L));return L.length>0?{t:"to",body:_,redirects:L}:_}function R(){if(K(),f(Z[X])==="{"){X++;let L=D("}");return C("}"),L}C("do");let _=D("done");return C("done"),_}function z(){let _=Z[X],L=f(_);if(_&&"sum"in _)return X++,{t:"let",sum:_.sum};if(G()==="("){X++;let q=V([]);if(G()!==")")throw Y();return X++,{t:"sub",body:q}}if(L==="[["){let q=[];for(X++;f(Z[X])!=="]]";X++){let W=Z[X];if(!W||!("word"in W))throw Y();q.push(W.word)}return X++,{t:"is",words:q}}if(L==="{"){X++;let q=D("}");return C("}"),q}if(L==="for"){let q=Z[++X];if(q&&"sum"in q){X++;let[S="",x="",k=""]=q.sum.split(";");return{t:"count",from:S,test:x,step:k,body:R()}}if(!q)throw Y();let W=f(Z[X++])??"";if(!/^\w+$/.test(W))throw new DJ("syntax error: bad for loop variable");let T=null;if(f(Z[X])==="in"){X++,T=[];while(Z[X]&&"word"in Z[X])T.push(Z[X++].word)}return{t:"for",name:W,words:T,body:R()}}if(L==="while"||L==="until")return X++,{t:"while",test:D("do"),until:L==="until",body:R()};if(L==="if"||L==="elif"){X++;let q=D("then");C("then");let W=D("else","elif","fi"),T=null;if(f(Z[X])==="elif")return{t:"if",test:q,yes:W,no:z()};if(f(Z[X])==="else")X++,T=D("fi");return C("fi"),{t:"if",test:q,yes:W,no:T}}if(L==="case"){let q=Z[++X];if(!q||!("word"in q))throw Y();X++,K(),C("in");let W=[];for(K();f(Z[X])!=="esac";K()){if(G()==="(")X++;let T=[];for(;;){let x=Z[X];if(!x||!("word"in x))throw Y();if(T.push(x.word),X++,G()!=="|")break;X++}if(G()!==")")throw Y();X++;let S=V(["esac"]);if(W.push({like:T,body:S.items.length>0?S:null}),G()===";;")X++;else if(f(Z[X])!=="esac"){if(K(),G()===";;")X++;else if(f(Z[X])!=="esac")throw Y()}}return X++,{t:"case",word:q.word,arms:W}}let I=Z[X+1],N=Z[X+2],E=L==="function"?f(I):L&&I&&("op"in I)&&I.op==="("&&N&&("op"in N)&&N.op===")"?L:null;if(E&&/^[\w.:-]+$/.test(E)){if(X+=L==="function"?2:3,L==="function"&&G()==="(")X+=2;while(G()===`
`)X++;let q=z();if(!q)throw Y();return{t:"def",name:E,body:q}}return null}function M(){let _=[],L=[],I=[];for(;X<Z.length;){if(F(L))continue;let N=Z[X],E=f(N);if(!("word"in N))break;let q=_.length===0&&E?Q?.get(E):void 0;if(X>=B)$.clear();if(q!==void 0&&!$.has(E)){$.add(E);let S=pJ(q).map((k)=>({...k,from:N.from,to:N.to}));B=Math.max(X+1,B)+S.length-1,Z.splice(X,1,...S);let x=z();if(x)return x;continue}let W=E&&_.every((S)=>/^(\w+=|(declare|local|export|readonly|typeset)$|-\w+$)/.test(S[0].text))?/^([A-Za-z_]\w*)(\+?)=$/.exec(E):null,T=Z[X+1];if(W&&T&&"op"in T&&T.op==="("&&T.from===N.to){X+=2;let S=[];for(;;){while(G()===`
`)X++;let x=Z[X];if(!x||!("word"in x))break;S.push(x.word),X++}if(G()!==")")throw Y();X++,I.push({name:W[1],words:S,more:W[2]==="+"});continue}_.push(N.word),X++}if(_.length+L.length+I.length===0)throw Y();return{t:"cmd",words:_,redirects:L,lists:I}}let j=V([]);if(X<Z.length)throw Y();return j}var b=(J,Q,Z=1)=>(J.err(`${J.name}: ${Q}
`),Z),rJ=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],SQ=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],PJ=(J)=>String(J).padStart(2,"0"),gQ=9000,lJ=["homework (due)","homework (overdue)","was that wave meant for me","left the rice cooker on",'said "you too" to the waiter',"library books, nine","pudding, whose","is that a new noise","everybody else seems to know","the thing from four years ago","the thing from four years ago, again","did I lock it"],vQ={"01-january":`Resolutions: (see 12-december, they are the same ones)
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
`};function nJ(J){let Q=J.turn();if(!Q)return{};return{[`${Q.year-1}.tar`]:KJ(String(Q.year-1),"",Object.fromEntries(Object.entries(vQ).map(([Z,X])=>[Z,A(X,"student")]))),[String(Q.year)]:{...U(()=>new Map(Object.entries((J.turn()?.left??0)>0?{}:{README:A(`This directory intentionally left blank.
It is for you to fill in.
`,"student")})),"student"),chmod:()=>"Read-only until midnight. Everybody tries"}}}var sJ=()=>U(Object.fromEntries(Array.from({length:108},(J,Q)=>[`worry.${Q+1}`,A(`${lJ[Q*5%lJ.length]}
`,"student")])),"student");function WX(J,Q){let Z=!1,X=!1,$=()=>J.turn()??{left:0,year:0},B=(C,K)=>{let V=Q.get(C)??Q.get("?");Q.set(C,(P)=>{let D=J.turn()?K(P,V):"was";return D==="was"?V(P):D})},G=()=>{let{left:C,year:K}=$();if(Z)return`Sat Jan  1 00:00:${PJ(new Date().getSeconds())} GST 19${K-1900}`;if(C<=0&&C>-gQ)return`${rJ[new Date(K-1,11,31).getDay()]} Dec 31 23:59:60 GST ${K-1}   ${g("(Sakuya has put one in. She does that)")}`;let V=new Date(new Date(K,0,1).getTime()-C);return`${rJ[V.getDay()]} ${SQ[V.getMonth()]} ${String(V.getDate()).padStart(2)} ${PJ(V.getHours())}:${PJ(V.getMinutes())}:${PJ(V.getSeconds())} GST ${V.getFullYear()}`};B("date",(C)=>{let K=C.args.findIndex((H)=>/^(-s|--set)/.test(H)),V=K<0?"":`${C.args[K].replace(/^(-s|--set=?)/,"")} ${C.args.slice(K+1).join(" ")}`.trim(),{year:P,left:D}=$();if(K<0)return C.args.length>0?"was":C.out(`Day ${J.day()+1} of term, ${XJ(J.minute())} GST (Gensokyo Standard Tea)
On the wall: ${G()}
`);let F=Number(/\b(\d{4})\b/.exec(V)?.[1]??0);if(!F||C.level.user!=="root"||C.level.root)return"was";if(F===1999||F===2000)return Z=!Z,J.shake(),C.out(Z?`Sat Jan  1 00:00:00 GST 19${P-1900}
${g("(Nitori wrote this in 1974. Two digits were plenty.)")}
All cucumbers are 1${String(P).slice(1,3)} years past their date. The rice cooker thinks it is an abacus. Nothing else has noticed.
`:`${G()}
(That is better. The rice cooker says sorry.)
`);if(F>=P&&D>0)return b(C,`${F}: one does not push in. There is a queue, and it is for noodles`);if(F<P)return b(C,`${F}: Keine has eaten that one`);return C.out(`It is ${P} already. You may stop.
`)}),B("cal",(C)=>{let{year:K,left:V}=$(),P=V<=0,D=new Date(K-(P?0:1),P?0:11,1).getDay(),F=P?1+Math.floor(-V/86400000):31-Math.floor(V/86400000),H=(R)=>R<1||R>31?"   ":` ${R===F?c(String(R).padStart(2)):R<F?g(P?String(R).padStart(2):" x"):String(R).padStart(2)}`;C.out(`      ${P?"睦月 / First Month":"師走 / Twelfth Month"}, ${K-(P?0:1)}
 Su Mo Tu We Th Fr Sa
${[0,1,2,3,4,5].map((R)=>Array.from({length:7},(z,M)=>H(R*7+M+1-D)).join("")).filter((R)=>R.trim()).join(`
`)}
     ${g(P?"(Nothing has been spilt on it yet.)":"(They used up nearly all of it.)")}
`)}),B("uptime",(C)=>C.out(` ${XJ(J.minute())}  up since the barrier went up (1885),  ${$().year-1885-($().left>0?1:0)} years, none of them restarted,  load average: soba, soba, soba
`)),B("nice",(C)=>C.args.length>0?"was":(C.out(`${l("NICE  WHO           WHY")}
${r("  20  reimu       ")}  ${g("it is New Year. She swept, she smiled, and there is sweet sake. The box is next to it")}
${r("  19  everybody   ")}  ${g("has bought noodles for somebody")}
${c(" -20  the pot     ")}  ${g("is empty")}
${g("(good until the 3rd)")}
`),0)),B("sleep",(C)=>{if(!/^(until|til|--until)$/.test(C.args[0]??"")||!/^(midnight|00:00|0:00|\d{4})$/.test(C.args[1]??""))return"was";if($().left<=0)return b(C,"you have slept through it. It was good. There were fireworks");return C.run(["countdown"])}),Q.set("countdown",async(C)=>{if(!J.turn())return b(C,"to what?");for(let K=0;K<7200&&$().left>0;K++){let V=Math.ceil($().left/1000),P=Math.floor(V/3600);if(!C.tty)return C.out(`${V}
`),0;C.io.clear(),await C.run(["figlet",V<=60?String(V):`${P>0?`${P}:`:""}${PJ(Math.floor(V/60)%60)}:${PJ(V%60)}`]),C.out(g(V<=10?`Aloud, please.
`:V<=60?`You could go outside. You could count with somebody.
`:`until the year is over. (Ctrl-C to let it do that by itself)
`)),await C.io.sleep(Math.max(60,Math.min(1000,$().left%1000||1000)))}if(C.tty)C.io.clear();return await C.run(["figlet",String($().year)]),C.out(`Happy New Year. You spent the turn of it in a terminal. So did we.
  -- N.
`),J.fireworks(3),0}),Q.set("at",(C)=>{if(!J.turn())return b(C,"Garbled time. Sakuya has it");let K=C.args.filter((D)=>!D.startsWith("-")).join(" "),V=(C.stdin??"").trim(),{left:P}=$();if(!/^(midnight|00:00|0:00)$/.test(K))return b(C,"Garbled time. The only one anybody wants tonight is 'midnight'");if(!V)return b(C,"and do what? For example: echo hello | at midnight");if(P<=0)return b(C,"refusing to create job destined in the past");if(P>2147483647||X)return b(C,"there is one in there already, and it is asleep");return X=!0,C.err(`job 108 at ${G()}
`),setTimeout(()=>{X=!1;let D=J.who("me");if(D)J.mutter(D,V.replace(/\x1b\[\d+m/g,"").replace(/^echo\s+/,""))},P+400),0});let Y=(C)=>{let K=C.args.filter((V)=>!V.startsWith("-")).pop()??"";if(/moon|eirin|kaguya/.test(K))return b(C,'moon: no eclipse, no server suitable for synchronisation found. Kaguya answers, but only with "now"');if(/sakuya|mansion/.test(K))return C.out(`adjust time server sakuya offset -9.000000 sec
(She has moved your chair as well.)
`),0;return C.out(`     remote      refid   st  when  poll  offset
${["*sakuya        .STOP.   0     -     1   +0.000","+keine         .BELL.   1    45    45   +0.200","-meiling       .NAP.    9   7 h     -  -25200.","-kaguya        .INF.   16     -     -     inf","xcirno         .9.      9     9     9   +9.999"," reimu         .TEA.    2     ?     ?   when it is ready"].join(`
`)}
${g("(x: falseticker. She is very sure, though.)")}
`),0};for(let C of["ntpdate","ntpq","chronyc","timedatectl"])B(C,(K)=>Y(K));B("incidentctl",(C)=>{if(!C.args.some((H)=>/^(\d{4}|year)(\.service)?$/.test(H)))return"was";let{year:K,left:V}=$(),P=C.args.find((H)=>!H.startsWith("-")),D=`${K-1}.service`,F=V<=0;if(P==="status")return C.out(`${(F?g:r)("(o)")} ${F?`${K}.service - A New One`:`${D} - This One`}
     Active: ${r("active (running)")} since Jan 1 00:00:00
   Main PID: 1 (yukari, asleep)
      Tasks: ${F?"none yet":"12 (11 finished)"}
     Memory: Akyuu
${F?"":`
${g(`${D}: Scheduled for stop at midnight. No restart policy.`)}
`}`),0;if(P==="restart")return b(C,`Job for ${D} failed: once was enough. See 'journalctl -xe', or a friend`);if(P==="stop")return F?b(C,`Unit ${D} not loaded. It is a memory now`):b(C,`${D}: it stops by itself, if one waits`);if(P==="start")return F?(C.out(`${K}.service: already running. Run after it!
`),0):b(C,`${K}.service: condition check resulted in midnight being skipped. Not yet`);if(P==="enable")return C.out(`Created symlink you -> somebody-who-gets-up-early.
(removed again on Jan 4)
`),0;return b(C,`Unknown operation ${P}. Try incidentctl, that one is real`)}),B("git",(C)=>{if(uJ(C))return"was";let{year:K,left:V}=$(),[P,...D]=C.args,F=/(?:-a?m|--message)[ =]?(.*)/.exec(D.join(" "))?.[1];if(P==="commit"&&F&&/new year/i.test(F)){if(V>0)return b(C,`pre-commit hook: it is still ${K-1}. (Keine wrote the hook.)`);return J.fireworks(1),C.out(`[main ${(K*7919).toString(16)}] ${F.replace(/["']/g,"")}
 1 planet changed, 1 insertion(+), 1 deletion(-)
`),0}if(P==="push")return b(C,"change freeze until Jan 4. Not even Marisa. ESPECIALLY not Marisa");if(P==="tag")return C.out(`${K-1}   ${g('(annotated: "good enough")')}
${V>0?"":`${K}-rc1
`}`),0;if(P==="merge"&&D[0]===String(K))return b(C,`CONFLICT (content): both modified: you
Automatic merge failed; sleep on it and then commit the result`);if(P==="rebase")return b(C,`cannot rebase onto ${K-1}: you may look at it, but you cannot stand on it`);if(P==="revert"||P==="reset")return b(C,"Kaguya is the only one who can do that, and she says it was not worth it");return"was"}),B("rm",(C,K)=>{let{year:V,left:P}=$(),D=`/home/student/${V-1}.tar`;if(!C.args.some((F)=>!F.startsWith("-")&&w(C.level.cwd,F)===D))return"was";if(P>0)return b(C,`cannot remove '${V-1}.tar': Device or resource busy (saki has the reins; see fuser)`);return C.out(g(`Are you sure? (You did not type -i. It is asking anyway.)
`)),Promise.resolve(C.io.ask("rm: remove a whole year? ")).then((F)=>/^y/i.test(F?.trim()??"")?K(C):(C.out(`Good. One keeps those.
`),1))}),B("fuser",(C)=>(C.out(`${C.args.filter((K)=>!K.startsWith("-"))[0]??"."}:  ${$().left>0?"saki(2026)  galloping":"nobody. It is quiet in there"}
`),0)),B("logrotate",async(C)=>{if($().left>0)return b(C,"/var/log/worries: 108 files, will be rotated at midnight. There is a bell for it");let K=C.sh.at("/var/log/worries",C.level);if(typeof K==="string"||!(K.kids instanceof Map)||K.kids.size===0)return b(C,"/var/log/worries: empty. Leave it like that for a day or two");let V=K.kids.size;for(let P=V;P>0;P-=9)C.out(`${g("gong")}  worry.${P} -> worry.${P}.gz -> /dev/null
`),await C.io.sleep(160);return K.kids.clear(),J.fireworks(2),C.out(`${V} rotated out. New ones will be created with mode 0600, by you, by Tuesday.
`),0}),B("diff",(C)=>C.args.join(" ").replace(/\.tar|\//g,"")===`${$().year-1} ${$().year}`?(C.out(`1c1
< you
---
> you, but with a new toothbrush
`),1):"was"),B("make",(C)=>/^resolutions?$/.test(C.args[0]??"")?(C.out(`cp ../${$().year-2}/resolutions ./resolutions
make: 'resolutions' is up to date. It has been since you were twelve.
`),0):"was"),B("cowsay",(C,K)=>{let V="",P=K({...C,out:(D)=>void(V+=D)});return C.out(V.replace(/\n {4}\\ {3}\(\\ \(\\[\s\S]*$/,`
    \\   ${l("@")}__${l("@")}  ,-~~~-.
     \\  (oo)_(       )
        (__) '-~|~|~-'    ${g("(a sheep. It is their year. It has been practising)")}
`)),P}),B("last",(C)=>(C.out(`you      tty1   the first       still here
koishi   tty2   the second      (no record of this)
cirno    tty9   the strongest   still first

wtmp begins with a border, ${$J("1885")}
`),0))}var jJ={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},oJ={more:"less",vim:"vi",telnet:"nc",killall:"kill",pkill:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi",btop:"htop",asciiquarium:"aquarium",toilet:"figlet",ripgrep:"rg",exa:"eza",lsd:"eza",fuck:"oops",thefuck:"oops",pico:"nano","pipes.sh":"pipes"},gJ=(J,Q,Z=J.mode)=>Object.assign(J,{owner:Q,mode:Z});function bX(J,Q){let Z=(M,j=493)=>({kind:"file",mode:j,owner:"root",prog:oJ[M]??M,text:`ELF\x02\x01 kappa ${M} \x00\x00 made in Genbu Ravine, do not lick \x00`}),X=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],$=new Map([["homework.txt",A(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",A(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),B={on:!0},G=iJ(J),Y=(M,j)=>({...j,size:M}),C=1099511627776,K=1073741824,V=1048576,P=A(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),D=(M)=>{let j=J.houses()[M];return{kind:"file",mode:j.up?493:420,owner:"student",text:`${j.name}
  kind:   shop, 100 years old last spring
  at:     ${j.up?"out. It did not say where":`${j.x},${j.y}${j.home?"":"   (this is not where it was built)"}`}
  legs:   ${j.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(_)=>{let L=(_&73)!==0;if(L===j.up)return null;if(L&&J.houses().some((I)=>I.up))return"Text file busy (there is a house in the way)";if(L)J.wake(M);else J.sit(M);return null}}},F=()=>{let M=new Map;for(let j of J.places())M.set(j.file,U(()=>{let _=new Map([["sign",A(`${j.name}
${j.x},${j.y}
`)]]);if(/library/.test(j.file))_.set("books",Y(79164837199872,A(`All of them. Do not touch. You have touched one. -- P.
`,"patchouli",292))),_.set("the-gap-under-m",Y(-10093173145.6,A(`(there is no dust here. It was recent)
`,"marisa")));for(let L of J.people())if(L.here&&Math.hypot(L.x-j.x,L.y-j.y)<7)_.set(L.char,A(`${L.name}, ${L.doing}
`,L.char,384));return _}));return J.houses().forEach((j,_)=>M.set(j.file,D(_))),new Map([...M].sort())},H=()=>{let M=new Map,j=(I)=>I.filter((N)=>N.startsWith("a door")).length,_=(I)=>I.filter((N)=>N.startsWith("a slip")).map((N)=>`${N.replace(/^.*?: /,"")}
`).join("");for(let I of J.people())M.set(String(I.pid),U({cmdline:A(`${I.char}
`),status:A(`Name:	${I.char}
State:	${I.ails.some((N)=>N.startsWith("stopped"))?"T":"R"} (${I.doing})
Pid:	${I.pid}
PPid:	1
Threads:	${I.char==="alice"?7:1}
Doors:	${j(I.ails)}
`),traps:A(_(I.ails)),environ:{...A(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(I.char)?"human, mostly":"youkai"}
`,I.char,256)}},I.char));let L=J.ails();return M.set("self",U({cmdline:A(`you
`,"student"),status:A(`Name:	${J.name()}
State:	${L.some((I)=>I.startsWith("stopped"))?"T (stopped)":"R (reading about yourself)"}
Pid:	none of the kappa's business
Threads:	1, as far as you know
Doors:	${j(L)}
`,"student"),traps:A(_(L),"student")},"student")),M.set("cpuinfo",A(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),M.set("meminfo",A(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),M.set("uptime",A(()=>`${(J.day()*1440+J.minute())*60} 0.09
`)),M.set("version",A(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),M.set("filesystems",A(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),M.set("sys",U({vm:U({gravity:{...A(()=>B.on?`1
`:`0
`),write:(I)=>{let N=I.trim()!=="0";if(!N&&B.on&&!J.weightless())return"Device or resource busy (go outside first)";return B.on=N,null}},swappiness:A(`60   (ask Marisa's chalk circle)
`)})})),M.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:(I)=>{if(I.trim()==="b")J.shake();else if(I.trim()==="c")J.crash();return null}}),M},R="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:U({"...":{...U({"read-me-when-you-find-me":A(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:A(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:U(Object.fromEntries([...Q,...Object.keys(oJ)].map((M)=>[M,Z(M,M==="su"||M==="sudo"||M==="passwd"?493|_J:493)]))),campus:{...U(F)},dev:U({fd:U({}),full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>J.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(M)=>{if(M.length>4000)J.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(M,j)=>j%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:U({crontab:A(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:A(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:A(`kappa-tty
`),hosts:A(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:A(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":A(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:A(Object.entries(jJ).filter(([M])=>M!=="koishi").map(([M,j])=>`${M}:x:${j.uid}:9:${j.full}:${j.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:gJ(A(Object.entries(jJ).filter(([M])=>M!=="koishi").map(([M,j])=>`${M}:${j.pass?`$9$${xQ(j.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:gJ(A(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:U({basement:{...U({"toys.txt":A(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:U({README:A(`Moved. New address: a bit further down.
`)})}),home:U({aya:U({"photographs-of-everybody.tar":Y(1429365116108.8,A(`You are in it. The hat is crooked.
`,"aya",384)),"tomorrow.txt":A(()=>`HEADLINE (tomorrow): "${J.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":U({"true-stories":A("","aya")},"aya",448)},"aya"),cirno:U({".password":A(`dont look!! it is my favorite number
`,"cirno"),"math.txt":A(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...Z("cowsay"),owner:"cirno"}},"cirno"),koishi:{...U({hello:A(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":A(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:U({borrowed:U({"from-patchouli.tar":Y(10093173145.6,A(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa")),"less.txt":A(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":A(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":A(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:U({".bash_history":A(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":A(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:U({catalogue:A(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:U({"README.txt":A(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  shiki                  a fox who does the rest. Try: fix my homework
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),homework:bJ(WJ(),"student"),...J.yule()?{"present.tar.gz":aJ()}:{},...nJ(J),".tmux.conf":A(`# ~/.tmux.conf. What everybody argues about. Read when tmux is started for the first time
#   set -g prefix C-a
#   bind | split-window -h
#   bind - split-window -v
#   set -g status-style bg=green,fg=black
#   set -g base-index 1
set -g status-left '[#S] '
`,"student"),".profile":A(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":U({"left-sock":A(`(it is damp)
`),"somebody's-head":A(`Sekibanki says that she was looking for that.
`)}),mnt:U({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:$},opt:U({bell:U({"ring.sh":P})}),proc:{...U(H)},root:U({letter:A(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:U({cucumbers:U({ledger:A(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":Y(9437184,A(`cucumbers
`,"nitori")),"crate-2":Y(9437184,A(`cucumbers
`,"nitori"))},"nitori"),moriya:U({"package.json":A(`{ "name": "moriya-shrine", "dependencies": { "faith": "^1.0.0", "frog": "*" } }
`,"sanae"),node_modules:U({frog:Y(33285996544,A(`ribbit
`,"suwako")),"is-frog":Y(9663676416,A(`module.exports = () => true  // Suwako reviewed this
`,"suwako")),"is-not-frog":Y(9663676416,A(`module.exports = (x) => !require("is-frog")(x)
`,"suwako")),"left-pad-of-lily":Y(11811160064,A(`Unpublished once. The whole pond sank.
`,"suwako")),onbashira:Y(51539607552,A(`(four of them. They are load-bearing)
`,"kanako"))},"sanae")},"sanae")}),tmp:U({"rice-cooker.pid":A(`1885
`,"root",384),"tmux-0":U({default:{kind:"dev",mode:438,owner:"root",text:"",sock:!0}}),"tmux-1001":U({default:{kind:"dev",mode:384,owner:"student",text:"",sock:!0}},"student",493),"homework-final-FINAL-9.tar":KJ("homework","",{"homework.txt":A(`Name: Cirno
Answer: 9
`,"cirno")})},"root",1023),usr:U({local:U({bin:U({stocktake:{...A(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|_J}})}),sbin:U({legs:{...A(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:U({dict:U({words:A(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:U({lib:U({}),...J.yule()?{spool:U({letters:G.box})}:{},log:U({"auth.log":gJ(A(()=>`${X.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":A(()=>`BUNBUNMARU NEWS, wire copy, day ${J.day()+1}, ${XJ(J.minute())}

${J.people().slice(0,9).map((M)=>`${M.name} was seen ${M.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":A("","root",420),...J.turn()?{worries:sJ()}:{}})})}),auth:X,nether:$,bell:P,gravity:B,post:G.see}}function xQ(J){let Q=2166136261;for(let Z of`${J}/genbu`)Q=Math.imul(Q^Z.codePointAt(0),16777619);return(Q>>>0).toString(16).padStart(8,"0")+(Math.imul(Q,2654435761)>>>0).toString(16).padStart(8,"0")}var m=(J)=>J===""?[]:J.replace(/\n$/,"").split(`
`);function y(J,Q=""){let Z=new Set,X=new Map,$=[];for(let B=0;B<J.length;B++){let G=J[B];if(G==="--"){$.push(...J.slice(B+1));break}if(G.startsWith("--")){let Y=G.indexOf("=");if(Z.add(Y<0?G.slice(2):G.slice(2,Y)),Y>0)X.set(G.slice(2,Y),G.slice(Y+1))}else if(G.length>1&&G[0]==="-"&&(!/^-\d+$/.test(G)||Q.includes(G[1])))for(let Y=1;Y<G.length;Y++){let C=G[Y];if(Z.add(C),!Q.includes(C))continue;X.set(C,G.slice(Y+1)||(J[++B]??""));break}else if(/^-\d+$/.test(G))X.set("n",G.slice(1));else $.push(G)}return{has:Z,val:X,rest:$}}function n(J,Q){if(Q.length===0){if(J.stdin===null)J.err(`${J.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return J.stdin}let Z="",X=!1;for(let $ of Q){let B=$==="-"?J.stdin??"":J.sh.read($,J.level);if(B instanceof Error)J.err(`${J.name}: ${$}: ${B.message}
`),X=!0;else Z+=B}return X&&Z===""?null:Z}var GJ=(J,Q)=>(Z)=>{let X=y(Z.args,J),$=n(Z,X.rest);if($===null)return 1;let B=Q($,X,Z);if(typeof B==="number")return B;Z.out(B)};function tJ(J,Q,Z,X){let $=0,B=!0;for(let G of Q.length>0?Q:[""]){let Y=n(J,G?[G]:[]);if(Y===null){$=1;continue}J.out(`${Q.length>1&&!Z?`${B?"":`
`}==> ${G} <==
`:""}${X(Y)}`),B=!1}return $}var s=(J)=>J.length>0?`${J.join(`
`)}
`:"";function QQ(J,Q,Z="",X="E"){try{return new RegExp(X==="F"?Q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):X==="P"?Q:JQ(Q,X==="E"),Z)}catch{return J.err(`${J.name}: Invalid regular expression. Patchouli would like a word
`),null}}var qJ=(J,Q)=>[...u(J)].filter(([Z,X])=>!X.unlisted&&(Q||!Z.startsWith("."))).sort(([Z],[X])=>Z<X?-1:1),XQ=(J,Q)=>Q.kind==="dir"?QJ(J):Q.mode&73?r(J):J;function ZQ(J,Q,Z,X,$=0){if(X(Q,Z),Z.kind!=="dir"||$>8)return;if(!v(Z,J.level.user,5)||!v(Z,J.level.user,4))return J.err(`${J.name}: '${Q}': Permission denied
`);for(let[B,G]of qJ(Z,!0))ZQ(J,Q==="/"?`/${B}`:`${Q}/${B}`,G,X,$+1)}var O=(J,Q,Z)=>(J.err(`${J.name}: ${Q}: ${Z}
`),1);function yQ(J){let{has:Q,rest:Z}=y(J.args,"Iw"),X=Q.has("a")||Q.has("A"),$=Q.has("l"),B=0,G=(H)=>H.kind==="file"?H.size??Math.max(9,d(H).length):9,Y=(H)=>{if(Q.has("S"))H.sort(([,R],[,z])=>G(z)-G(R));else if(Q.has("t"))H.sort(([,R],[,z])=>(z.at??0)-(R.at??0));return Q.has("r")?H.reverse():H},C=(H,R)=>(J.tty&&!Q.has("no-color")?XQ(H,R):H)+(Q.has("F")||Q.has("p")?R.kind==="dir"?"/":R.mode&73&&Q.has("F")?"*":"":""),K=(H)=>{if($)for(let[R,z]of H)J.out(`${MJ(z)} ${z.owner.padEnd(9)} ${(Q.has("h")?CJ(G(z)):String(G(z))).padStart(5)}  ${C(R,z)}
`);else if(!J.tty||Q.has("1"))for(let[R,z]of H)J.out(`${C(R,z)}
`);else{let R=Math.max(8,...H.map(([M])=>M.length+(Q.has("F")?1:0)))+2,z=Math.max(1,Math.floor(Math.max(24,Math.min(100,J.io.cols()-2))/R));for(let M=0;M<H.length;M+=z)J.out(`${H.slice(M,M+z).map(([j,_])=>C(j,_)+" ".repeat(R-j.length-(C("",_).endsWith("/")||C("",_).endsWith("*")?1:0))).join("").trimEnd()}
`)}},V=Z.length>0?Z:["."],P=[];for(let H of V){let R=J.sh.at(H,J.level);if(typeof R==="string")J.err(`ls: cannot access '${H}': ${R}
`),B=2;else if(R.kind!=="dir"||Q.has("d"))P.push([H,R])}K(Y(P));let D=P.length===0,F=(H,R)=>{let z=J.sh.at(H,J.level);if(typeof z==="string"||z.kind!=="dir")return;if(!v(z,J.level.user,4)){B=O(J,H,"Permission denied. It is a private directory, in both senses");return}if(V.length>1||Q.has("R"))J.out(`${D?"":`
`}${H}:
`);D=!1;let M=Y(qJ(z,X));if(K([...Q.has("a")?[[".",z],["..",z]]:[],...M]),Q.has("R")&&R<8){for(let[j,_]of M)if(_.kind==="dir")F(`${H.replace(/\/$/,"")}/${j}`,R+1)}};if(!Q.has("d"))for(let H of V)F(H,0);return B}async function bQ(J){let Q=0,Z=0,X=0,$=12,B=!1,G=!1,Y=[],{args:C}=J;while(Q<C.length&&!/^(-.|[!()]$)/.test(C[Q]))Y.push(C[Q++]);let K=[],V=new Set,P=(M)=>M.size??(M.kind==="file"?d(M).length:0),D="",F=()=>{let M=C[Q++];if(M==="!"||M==="-not"){let _=F();return async(L)=>!await _(L)}if(M==="("){let _=R();if(C[Q++]!==")")D||="(";return _}let j=()=>C[Q++]??"";switch(M){case"-name":case"-iname":case"-path":case"-wholename":case"-ipath":{let _=M[1]==="i",L=ZJ(_?j().toLowerCase():j()),I=/path|whole/.test(M);return({path:N})=>L.test(_?(I?N:o(N)).toLowerCase():I?N:o(N))}case"-regex":{let _=QQ(J,`^(?:${j()})$`);return({path:L})=>Boolean(_?.test(L))}case"-type":{let _=j().split(",");return({f:L})=>_.includes(L.kind==="dir"?"d":L.kind==="dev"?"c":"f")}case"-user":{let _=j();return({f:L})=>L.owner===_}case"-perm":{let _=j(),L=/^[-/]?[0-7]+$/.test(_)?parseInt(_.replace(/^[-/]/,""),8):yJ(0,_.replace(/^[-/]/,""))??0;return({f:I})=>_[0]==="/"?(I.mode&L)!==0||L===0:_[0]==="-"?(I.mode&L)===L:(I.mode&4095)===L}case"-size":{let _=/^([-+]?)(\d+)([bckMGT]?)$/.exec(j());if(!_)D||="-size";let L={b:512,"":512,c:1,k:1024,M:1048576,G:1073741824,T:1099511627776}[_?.[3]??""]??1,I=Number(_?.[2]);return({f:N})=>{let E=Math.ceil(P(N)/L);return _?.[1]==="+"?E>I:_?.[1]==="-"?E<I:E===I}}case"-newer":{let _=J.sh.at(j(),J.level),L=typeof _==="string"?0:_.at??0;return(I)=>(I.f.at??0)>L}case"-mtime":case"-mmin":case"-atime":case"-ctime":{let _=/^([-+]?)(\d+)$/.exec(j()),L=M==="-mmin"?60000:86400000;return({f:I})=>{let N=I.at?Math.floor((Date.now()-I.at)/L):51000;return _?.[1]==="+"?N>Number(_[2]):_?.[1]==="-"?N<Number(_[2]):N===Number(_?.[2])}}case"-maxdepth":return $=Number(j()),()=>!0;case"-mindepth":return X=Number(j()),()=>!0;case"-empty":return({f:_})=>_.kind==="dir"?u(_).size===0:_.kind==="file"&&P(_)===0;case"-writable":return({f:_})=>v(_,J.level.user,2);case"-readable":return({f:_})=>v(_,J.level.user,4);case"-executable":return({f:_})=>v(_,J.level.user,1);case"-true":return()=>!0;case"-prune":return({path:_})=>(V.add(_),!0);case"-quit":return()=>G=!0;case"-print":return B=!0,({path:_})=>(J.out(`${_}
`),!0);case"-print0":return B=!0,({path:_})=>(J.out(`${_}\x00`),!0);case"-ls":return B=!0,({path:_,f:L})=>(J.out(`${MJ(L)} ${L.owner.padEnd(9)} ${String(P(L)).padStart(6)} ${_}
`),!0);case"-delete":return B=!0,async({path:_,f:L})=>await J.run(["rm",...L.kind==="dir"?["-r"]:[],_])===0;case"-exec":case"-execdir":case"-ok":{B=!0;let _=[];while(Q<C.length&&C[Q]!==";"&&!(C[Q]==="+"&&C[Q-1]==="{}"))_.push(C[Q++]);if(Q>=C.length)D||="-exec";if(C[Q++]==="+"){let L={argv:_.slice(0,-1),paths:[]};return K.push(L),({path:I})=>L.paths.push(I)>0}return async({path:L})=>{if(M==="-ok"&&!/^y/i.test(await J.io.ask(`< ${_.join(" ")} ... ${L} > ? `)??""))return!1;return await J.run(_.map((I)=>I.replaceAll("{}",L)))===0}}}return D||=M??"",()=>!1},H=()=>{let M=[F()];while(Q<C.length&&C[Q]!==")"&&C[Q]!=="-o"&&C[Q]!=="-or"){if(C[Q]==="-a"||C[Q]==="-and")Q++;M.push(F())}return async(j)=>{for(let _ of M)if(!await _(j))return!1;return!0}},R=()=>{let M=[H()];while(C[Q]==="-o"||C[Q]==="-or")Q++,M.push(H());return async(j)=>{for(let _ of M)if(await _(j))return!0;return!1}},z=Q<C.length?R():()=>!0;if(D||Q<C.length)return O(J,D||C[Q],"unknown predicate. Ask Nazrin, she finds things for a living");for(let M of Y.length>0?Y:["."]){let j=J.sh.at(M,J.level);if(typeof j==="string"){Z=O(J,`'${M}'`,j);continue}let _=async(L,I,N)=>{if(G)return;let E={path:L,f:I,deep:N};if(N>=X&&await z(E)&&!B)J.out(`${L}
`);if(I.kind!=="dir"||N>=$||V.has(L))return;if(!v(I,J.level.user,5)||!v(I,J.level.user,4))return J.err(`find: '${L}': Permission denied
`);for(let[q,W]of qJ(I,!0))await _(L==="/"?`/${q}`:`${L}/${q}`,W,N+1)};await _(M,j,0)}for(let{argv:M,paths:j}of K)if(j.length>0)Z=await J.run([...M,...j]);return Z}var NJ=(J,Q)=>!v(J,Q,4)||J.kind==="dir"&&(!v(J,Q,1)||[...u(J).values()].some((Z)=>NJ(Z,Q))),IJ=(J,Q,Z="root")=>J.repo?UJ(kJ(J.repo),Q):J.kind==="dir"?{...U({},Q,J.mode&511),kids:new Map(v(J,Z,5)?[...u(J)].filter(([,X])=>v(X,Z,4)).map(([X,$])=>[X,IJ($,Q,Z)]):[])}:{kind:"file",mode:J.mode&511,owner:Q,text:d(J),prog:J.prog,size:J.size,pack:J.pack};function AJ(J,Q,Z){let X=J.sh.at(Q,J.level);return w(J.level.cwd,typeof X!=="string"&&X.kind==="dir"?`${Q}/${o(Z)}`:Q)}function cJ(J){let Q=J.name==="["||J.args[J.args.length-1]==="]"?J.args.slice(0,-1):J.args,Z=/^(==?|!=|<|>|-(eq|ne|lt|gt|le|ge|nt|ot|ef))$/,X=0,$="",B=(P)=>{let D=J.sh.at(P,J.level);return typeof D==="string"?null:D},G=(P)=>{if(!/^\s*[-+]?\d+\s*$/.test(P))$||=`${P}: integer expression expected`;return Number(P)||0},Y=(P)=>{if(P>2&&Z.test(Q[X+1]??"")){let[D,F,H]=[Q[X],Q[X+1],Q[X+2]];switch(X+=3,F){case"=":case"==":return D===H;case"!=":return D!==H;case"<":return D<H;case">":return D>H;case"-eq":return G(D)===G(H);case"-ne":return G(D)!==G(H);case"-lt":return G(D)<G(H);case"-gt":return G(D)>G(H);case"-le":return G(D)<=G(H);case"-ge":return G(D)>=G(H);case"-ef":return B(D)!==null&&B(D)===B(H);default:return(B(F==="-nt"?D:H)?.at??0)>(B(F==="-nt"?H:D)?.at??0)&&B(D)!==null}}if(P>1&&Q[X]==="!")return X++,!Y(P-1);if(P>2&&Q[X]==="("){X++;let D=K();if(Q[X++]!==")")$||="`)' expected";return D}if(P>1&&/^-[a-zA-Z]$/.test(Q[X])){let[D,F]=[Q[X],Q[X+1]];if(X+=2,D==="-z"||D==="-n")return F===""===(D==="-z");if(D==="-t")return J.tty;let H=B(F),{user:R}=J.level;switch(D){case"-e":case"-a":return H!==null;case"-f":return H?.kind==="file";case"-d":return H?.kind==="dir";case"-c":return H?.kind==="dev";case"-s":return H!==null&&(H.kind==="dir"||(H.size??d(H).length)>0);case"-x":return H!==null&&v(H,R,1);case"-r":return H!==null&&v(H,R,4);case"-w":return H!==null&&v(H,R,2);case"-u":return H!==null&&(H.mode&_J)!==0;case"-k":return H!==null&&(H.mode&512)!==0;case"-O":return H?.owner===R;case"-S":return H?.sock===!0;case"-L":case"-h":case"-b":case"-p":case"-g":return!1}return $||=`${D}: unary operator expected`,!1}return Q[X++]!==""},C=()=>{let P=Y(Q.length-X);while(Q[X]==="-a")X++,P=Y(Q.length-X)&&P;return P},K=()=>{let P=C();while(Q[X]==="-o")X++,P=C()||P;return P};if(Q.length===0)return 1;let V=K();if(X<Q.length)$||=Q.length>3?"too many arguments":`${Q[1]??""}: binary operator expected`;return $?O(J,"expression",$)+1:V?0:1}function eJ(J){let Q=JJ(J).replace(/\[:(\w+):\]/g,($,B)=>({alpha:"A-Za-z",digit:"0-9",alnum:"0-9A-Za-z",upper:"A-Z",lower:"a-z",space:` 	
\v\f\r`,blank:" \t",punct:"!-/:-@[-`{-~",print:" -~",graph:"!-~",cntrl:"\x00-\x1F",xdigit:"0-9A-Fa-f"})[B]??$),Z=[],X=[...Q];for(let $=0;$<X.length;$++)if(X[$+1]!=="-"||X[$+2]===void 0)Z.push(X[$]);else{for(let B=X[$].codePointAt(0),G=X[$+2].codePointAt(0),Y=0;B<=G&&Y<3000;B++,Y++)Z.push(String.fromCodePoint(B));$+=2}return Z}function kQ(J,Q){let Z=Q.split(",").map((X)=>/^(\d*)(-?)(\d*)$/.exec(X));if(Q===""||Z.some((X)=>!X||X[0]==="-"||X[0]===""))return O(J,Q||"list","invalid list of fields. They are counted from one. Even Cirno starts there"),null;return(X)=>Z.some(($)=>$[2]?X>=Number($[1]||1)&&X<=Number($[3]||1/0):X===Number($[1]))}var uQ=(J)=>new TextEncoder().encode(J).length;function hQ(J){let Q=y(J.args,"ktoTS"),Z=[];J.args.forEach((R,z)=>{let M=/^-\w*?k(.*)$/.exec(R)?.[1];if(M===void 0||R.startsWith("--"))return;let j=/^(\d+)(?:\.(\d+))?([a-zA-Z]*)(?:,(\d+)(?:\.\d+)?([a-zA-Z]*))?$/.exec(M||(J.args[z+1]??""));if(j)Z.push({from:Number(j[1]),at:Number(j[2]??1),to:Number(j[4]??0)||1/0,how:j[3]+(j[5]??"")})});let X=n(J,Q.rest);if(X===null)return 2;let $=["n","h","r","f","V","g","M","b"].filter((R)=>Q.has.has(R)).join(""),B=Q.val.has("t")?JJ(Q.val.get("t")):null,G=(R)=>(parseFloat(R)||0)*1024**Math.max(0,"BKMGTPE".indexOf(/^\s*-?[\d.]+([KMGTPE])/i.exec(R)?.[1]?.toUpperCase()??"B")),Y=(R)=>"janfebmaraprmayjunjulaugsepoctnovdec".indexOf(R.trim().slice(0,3).toLowerCase()),C=(R,z)=>R<z?-1:R>z?1:0,K=(R,z)=>{let[M,j]=[R,z].map((_)=>_.match(/\d+|\D+/g)??[]);for(let _=0;_<Math.max(M.length,j.length);_++){let L=M[_]??"",I=j[_]??"",N=/^\d/.test(L)&&/^\d/.test(I)?Number(L)-Number(I):C(L,I);if(N)return N}return 0},V=(R,z,M)=>{let j=M.includes("h")?G(R)-G(z):/[ng]/.test(M)?(parseFloat(R)||0)-(parseFloat(z)||0):M.includes("V")?K(R,z):M.includes("M")?Y(R)-Y(z):M.includes("f")?C(R.toUpperCase(),z.toUpperCase()):C(R,z);return M.includes("r")?-j:j},P=(R,z)=>{let M=B!==null?R.split(B):R.match(/\s*\S+/g)??[],j=M.slice(z.from-1,z.to).join(B??"");return(z.how.includes("b")||/[nhgM]/.test(z.how+$)?j.trimStart():j).slice(z.at-1)},D=(R,z)=>{for(let M of Z){let j=V(P(R,M),P(z,M),M.how||$);if(j)return j}return Z.length===0?V(R,z,$):0},F=m(X);if(Q.has.has("c")){let R=F.findIndex((z,M)=>M>0&&D(F[M-1],z)>0);return R<0?0:O(J,`${Q.rest[0]??"-"}:${R+1}`,`disorder: ${F[R]}`)}if(Q.has.has("R"))F=F.map((R)=>[Math.random(),R]).sort(([R],[z])=>R-z).map(([,R])=>R);else F.sort((R,z)=>D(R,z)||(Q.has.has("s")||Q.has.has("u")?0:$.includes("r")?-C(R,z):C(R,z)));if(Q.has.has("u"))F=F.filter((R,z)=>z===0||D(F[z-1],R)!==0);if(!Q.val.has("o"))return J.out(s(F)),0;let H=J.sh.write(Q.val.get("o"),s(F),!1,J.level);return H?O(J,Q.val.get("o"),H):0}function mQ(J){let Q=y(J.args,"eABCmf"),Z=[...Q.rest],X=J.args.flatMap((M,j)=>/^-\w*e$/.test(M)?[J.args[j+1]??""]:/^-e./.test(M)?[M.slice(2)]:[]),$=Q.has.has("F")||J.name==="fgrep"?"F":Q.has.has("P")?"P":Q.has.has("E")||J.name==="egrep"||J.name==="rg"?"E":"G";if(Q.val.has("f")){let M=J.sh.read(Q.val.get("f"),J.level);if(M instanceof Error)return O(J,Q.val.get("f"),M.message)+1;X.push(...m(M))}let B=X.length>0?X:Z.length>0?[Z.shift()]:null;if(!B)return O(J,"pattern","looking for nothing in particular? Koishi is that way")+1;let G=B.flatMap((M)=>M.split(`
`)).map((M)=>QQ(J,M,Q.has.has("i")||Q.has.has("y")?"gi":"g",$));if(G.some((M)=>!M))return 2;let Y=(M,j,_)=>!/\w/.test(M[j-1]??" ")&&!/\w/.test(M[j+_]??" "),C=(M)=>G.flatMap((j)=>[...M.matchAll(j)].map((_)=>[_.index,_[0].length])).filter(([j,_])=>(!Q.has.has("w")||Y(M,j,_))&&(!Q.has.has("x")||_===M.length)).sort((j,_)=>j[0]-_[0]),K=(M)=>Number(Q.val.get(M)??Q.val.get("C")??0),[V,P,D]=[K("A"),K("B"),Number(Q.val.get("m")??1/0)],F=J.tty||Q.val.get("color")==="always"||Q.val.get("colour")==="always",H=0,R=!1,z=(M,j)=>{let _=m(M),L=[];for(let q=0;q<_.length&&L.length<D;q++)if(C(_[q]).length>0!==Q.has.has("v"))L.push(q);if(H+=L.length,Q.has.has("q"))return;if(Q.has.has("l")||Q.has.has("L"))return void(L.length>0===Q.has.has("l")&&J.out(`${j||"(standard input)"}
`));if(Q.has.has("c"))return J.out(`${j?`${j}:`:""}${L.length}
`);let I=(q,W)=>`${j?`${F?g(j):j}${W}`:""}${Q.has.has("n")?`${q+1}${W}`:""}`;if(Q.has.has("o")){for(let q of L)for(let[W,T]of C(_[q]))if(T>0)J.out(`${I(q,":")}${_[q].slice(W,W+T)}
`);return}let N=-1,E=new Set(L);for(let q of L)for(let W=Math.max(N+1,q-P);W<=Math.min(_.length-1,q+V);W++){if(W<=N)continue;if(N>=0&&W>N+1&&V+P>0)J.out(`--
`);N=W;let T=_[W];if(F&&E.has(W)&&!Q.has.has("v")){let S="",x=0;for(let[k,t]of C(T))if(k>=x&&t>0)S+=`${T.slice(x,k)}\x1B[31m${T.slice(k,k+t)}\x1B[0m`,x=k+t;T=S+T.slice(x)}J.out(`${I(W,E.has(W)?":":"-")}${T}
`)}};if(Q.has.has("r")||Q.has.has("R")){let M=Q.val.get("include"),j=Q.val.get("exclude"),_=Q.val.get("exclude-dir");for(let L of Z.length>0?Z:["."]){let I=J.sh.at(L,J.level);if(typeof I==="string")R=!0,O(J,L,I);else ZQ(J,L,I,(N,E)=>{if(E.kind!=="file"||E.prog||M&&!ZJ(M).test(o(N))||j&&ZJ(j).test(o(N))||_&&N.split("/").some((q)=>ZJ(_).test(q)))return;if(v(E,J.level.user,4))z(d(E),Q.has.has("h")?"":N.replace(/^\.\//,Z.length>0?"./":""));else if(!Q.has.has("s"))J.err(`grep: ${N}: Permission denied
`)})}}else for(let M of Z.length>0?Z:[""]){let j=n(J,M?[M]:[]);if(j===null)R=!0;else z(j,(Z.length>1||Q.has.has("H"))&&!Q.has.has("h")?M:"")}return H>0?0:R?2:1}async function wQ(J){let Q=0,Z=0,X="",$=!1,B=!1,G=null,Y=!1;for(;Q<J.args.length&&/^-/.test(J.args[Q]);Q++){let F=J.args[Q],H=()=>F.slice(2)||(J.args[++Q]??"");if(/^-[nP]/.test(F))Z=F[1]==="n"?Number(H()):(H(),Z);else if(/^-L/.test(F))Z=Number(H()),B=!0;else if(/^-[Ii]/.test(F))X=H()||"{}";else if(F==="-0"||F==="--null")G=/\0/;else if(/^-d/.test(F))G=new RegExp(JJ(H()).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));else if(F==="-t")$=!0;else if(F==="-r"||F==="--no-run-if-empty")Y=!0}let C=J.args.length>Q?J.args.slice(Q):["echo"],K=J.stdin??"",V=G?K.replace(/\n$/,"").split(G).filter((F,H,R)=>F!==""||H<R.length-1):X||B?m(K).map((F)=>F.trim()).filter(Boolean):(K.match(/(?:"[^"]*"|'[^']*'|\\[^]|[^\s"'\\])+/g)??[]).map((F)=>F.replace(/"([^"]*)"|'([^']*)'|\\([^])/g,(H,R,z,M)=>R??z??M)),P=0,D=async(F)=>{if($)J.err(`${F.join(" ")}
`);let H=await J.run(F);if(H===127)return 127;return H?123:P};if(X)for(let F of V)P=await D(C.map((H)=>H.replaceAll(X,F)));else for(let F=0;F===0&&!(Y&&V.length===0)||F<V.length;F+=Z||V.length||1)P=await D([...C,...V.slice(F,Z?F+Z:void 0).flatMap((H)=>B?H.split(/\s+/):[H])]);return P}var rX={ls:yQ,find:bQ,"[":cJ,test:cJ,cat:GJ("",(J,Q)=>{if(!["n","b","A","E","T","s","v"].some((B)=>Q.has.has(B)))return J;let Z=0,X=Q.has.has("A"),$=m(J).filter((B,G,Y)=>!Q.has.has("s")||B!==""||Y[G-1]!=="");return s($.map((B)=>`${Q.has.has("n")&&!Q.has.has("b")||Q.has.has("b")&&B!==""?`${String(++Z).padStart(6)}	`:""}${X||Q.has.has("T")?B.replace(/\t/g,"^I"):B}${X||Q.has.has("E")?"$":""}`))}),tac:GJ("",(J)=>s(m(J).reverse())),rev:GJ("",(J)=>s(m(J).map((Q)=>[...Q].reverse().join("")))),nl:GJ("bwsv",(J,Q)=>{let Z=Number(Q.val.get("v")??1);return s(m(J).map((X)=>X===""&&Q.val.get("b")!=="a"?"       ":`${String(Z++).padStart(Number(Q.val.get("w")??6))}${Q.val.get("s")??"\t"}${X}`))}),head:(J)=>{let Q=y(J.args,"nc"),Z=(X)=>{let[$,B]=Q.val.has("c")?["c",Number(Q.val.get("c"))]:["n",Number(Q.val.get("n")??10)];return $==="c"?X.slice(0,B):s(m(X).slice(0,B))};return tJ(J,Q.rest,Q.has.has("q"),Z)},uniq:GJ("fsw",(J,Q)=>{let Z=[],X=($)=>{let B=$.replace(new RegExp(`^(?:\\s*\\S+){0,${Number(Q.val.get("f")??0)||0}}`),"").slice(Number(Q.val.get("s")??0),Q.val.has("w")?Number(Q.val.get("w")):void 0);return Q.has.has("i")?B.toLowerCase():B};for(let $ of m(J))if(Z.length>0&&X(Z[Z.length-1][0])===X($))Z[Z.length-1][1]++;else Z.push([$,1]);return s(Z.filter(([,$])=>(!Q.has.has("d")||$>1)&&(!Q.has.has("u")||$===1)).map(([$,B])=>Q.has.has("c")?`${String(B).padStart(7)} ${$}`:$))}),sort:hQ,wc:(J)=>{let Q=y(J.args),Z=Q.rest.length>0?Q.rest:[""],X=[],$=0;for(let G of Z){let Y=n(J,G?[G]:[]);if(Y===null)$=1;else X.push([["l","w","m","c","L"].flatMap((C,K)=>Q.has.has(C)||!["l","w","m","c","L"].some((V)=>Q.has.has(V))&&C!=="m"&&C!=="L"?[[Y.split(`
`).length-1,Y.split(/\s+/).filter(Boolean).length,[...Y].length,uQ(Y),Math.max(0,...m(Y).map((V)=>V.length))][K]]:[]),G])}if(X.length>1)X.push([X[0][0].map((G,Y)=>X.reduce((C,K)=>C+K[0][Y],0)),"total"]);let B=X.length===1&&X[0][0].length===1?1:Z[0]===""?7:Math.max(...X.map((G)=>String(Math.max(...G[0])).length));return J.out(X.map(([G,Y])=>`${G.map((C)=>String(C).padStart(B)).join(" ")}${Y?` ${Y}`:""}
`).join("")),$},cut:(J)=>{let Q=y(J.args,"dfcb"),Z=Q.val.get("c")??Q.val.get("b"),X=kQ(J,Z??Q.val.get("f")??Q.val.get("fields")??""),$=X&&n(J,Q.rest);if(!X||$===null)return 1;let B=Q.val.get("d")??Q.val.get("delimiter")??"\t",G=Q.val.get("output-delimiter")??(Z?"":B),Y=(C)=>X(C)!==Q.has.has("complement");return J.out(s(m($).flatMap((C)=>Z?[[...C].filter((K,V)=>Y(V+1)).join(G)]:C.includes(B)?[C.split(B).filter((K,V)=>Y(V+1)).join(G)]:Q.has.has("s")?[]:[C]))),0},strings:GJ("n",(J,Q)=>s(J.split(/[^\x20-\x7e]+/).filter((Z)=>Z.trim().length>=Number(Q.val.get("n")??4)))),base64:GJ("w",(J,Q,Z)=>{try{if(Q.has.has("d")||Q.has.has("decode"))return new TextDecoder().decode(Uint8Array.from(atob(J.replace(/\s/g,"")),(B)=>B.charCodeAt(0)));let X=btoa(String.fromCharCode(...new TextEncoder().encode(J).slice(0,60000))),$=Number(Q.val.get("w")??76);return $?s(X.match(new RegExp(`.{1,${$}}`,"g"))??[]):X}catch{return O(Z,"input","that was never base64. It is more of an alto")}}),tail:async(J)=>{let Q=y(J.args.filter((Y)=>Y!=="-F").map((Y,C)=>/^\+\d+$/.test(Y)&&!/^-[nc]$/.test(J.args[C-1]??"")?`-n${Y}`:Y),"nc"),Z=Q.val.get("c")??Q.val.get("n")??"10",X=Z[0]==="+",$=Math.abs(Number(Z))||0,B=(Y)=>{let C=(K)=>X?K.slice(Math.max(0,$-1)):K.slice(Math.max(0,K.length-$));return Q.val.has("c")?C(Y):s(C(m(Y)))},G=tJ(J,Q.rest,Q.has.has("q"),B);if(G||!J.tty||!(Q.has.has("f")||J.args.includes("-F")))return G;for(let Y=n(J,Q.rest)??"";;){await J.io.sleep(700);let C=n(J,Q.rest)??Y,K=m(Y),V=m(C).filter((P)=>!K.includes(P));if(V.length>0)J.out(s(V));Y=C}},tr:(J)=>{let Q=y(J.args);if(J.stdin===null)return O(J,"input","give it something with a pipe");let Z=Q.has.has("c")||Q.has.has("C"),X=Q.has.has("d"),$=eJ(Q.rest[0]??""),B=eJ(Q.rest[1]??""),G=new Map($.map((K,V)=>[K,V])),Y=new Set(Q.has.has("s")?Q.rest.length>1?B:Z?[]:$:[]),C="";return J.out([...J.stdin].map((K)=>{let V=G.get(K),P=V!==void 0!==Z;if(P&&X)return"";let D=P&&B.length>0&&!X?B[Z?B.length-1:Math.min(V,B.length-1)]:K,F=D===C&&(Y.has(D)||Z&&Q.rest.length===1&&P&&Q.has.has("s"));return C=D,F?"":D}).join("")),0},sed:async(J)=>{let{sed:Q,SedFault:Z}=await import("./sed-h2nnqamx.js"),X=[],$=[],B=!1,G=!1,Y=!1;for(let C=0;C<J.args.length;C++){let K=J.args[C];if(K==="-e"||K==="--expression")X.push(J.args[++C]??"");else if(K==="-f"){let V=J.sh.read(J.args[++C]??"",J.level);if(V instanceof Error)return O(J,J.args[C]??"-f",V.message);X.push(V)}else if(/^-(i.*|-in-place.*)$/.test(K))Y=!0;else if(/^-[nErsu]+$/.test(K))B||=K.includes("n"),G||=/[Er]/.test(K);else if(K==="--quiet"||K==="--silent")B=!0;else if(K==="--regexp-extended")G=!0;else $.push(K)}if(X.length===0)X.push($.shift()??"");try{if(!Y){let K=n(J,$);if(K===null)return 1;return J.out(Q(X.join(`
`),K,{quiet:B,extended:G})),0}let C=0;for(let K of $){let V=J.sh.read(K,J.level),P=V instanceof Error?V.message:J.sh.write(K,Q(X.join(`
`),V,{quiet:B,extended:G}),!1,J.level);if(P)C=O(J,`can't edit ${K}`,P)}return C}catch(C){if(!(C instanceof Z))throw C;return O(J,"-e expression #1",`${C.message}. Youmu cuts more carefully than this`)}},awk:async(J)=>{let{awk:Q,AwkFault:Z}=await import("./awk-z3pmsz7g.js"),X=[],$=[],B,G,Y=(K)=>[K.slice(0,K.indexOf("=")),JJ(K.slice(K.indexOf("=")+1))];for(let K=0;K<J.args.length;K++){let V=J.args[K];if(G===void 0&&/^-F/.test(V))B=V.slice(2)||J.args[++K];else if(G===void 0&&/^-v/.test(V))X.push(Y(V.slice(2)||(J.args[++K]??"")));else if(G===void 0&&V==="-f"){let P=J.sh.read(J.args[++K]??"",J.level);if(P instanceof Error)return O(J,J.args[K]??"-f",P.message)+1;G=P}else if(G===void 0&&V!=="--")G=V;else if(/^[A-Za-z_]\w*=/.test(V))X.push(Y(V));else if(V!=="--")$.push(V)}if(G===void 0)return O(J,"program","and what is it to do? Awkward");let C=[];for(let K of $){let V=n(J,[K]);if(V===null)return 2;C.push({name:K,text:V})}if($.length===0&&!/^\s*BEGIN\s*\{[^]*\}\s*$/.test(G)){let K=n(J,[]);if(K===null)return 2;C.push({name:"",text:K})}try{return await Q(G,C,{vars:X,fs:B,env:Object.fromEntries(J.level.env)},{out:J.out,read:(K)=>K==="-"||K==="/dev/stdin"?J.stdin??"":J.sh.read(K,J.level),write:(K,V,P)=>K==="/dev/stderr"?(J.err(V),null):K==="/dev/stdout"?(J.out(V),null):J.sh.write(K,V,P,J.level),run:async(K,V)=>{let P="";return await J.sh.script(K,{...J,stdin:V===null?null:{rest:V},tty:!1,deep:3,run:void 0,out:(D)=>void(P+=D)}),P},rest:()=>J.io.sleep(0)})}catch(K){if(!(K instanceof Z))throw K;return O(J,"program",K.message)+1}},grep:mQ,echo:(J)=>{let Q=/^-[neE]+$/.test(J.args[0]??"")?J.args[0]:"",Z=(Q?J.args.slice(1):J.args).join(" ");J.out((Q.includes("e")?JJ(Z):Z)+(Q.includes("n")?"":`
`))},printf:async(J)=>{let[Q="",...Z]=J.args[0]==="--"?J.args.slice(1):J.args,X=JJ(Q),{format:$}=await import("./awk-z3pmsz7g.js"),B=Q==="-v"?Z.shift():void 0,G=B===void 0?X:JJ(Z.shift()??""),Y=[...G.matchAll(/%[-+ 0#]*(\*|\d+)?(?:\.(\*|\d*))?([a-zA-Z%])/g)].filter((D)=>D[3]!=="%"),C=Y.reduce((D,F)=>D+1+(F[1]==="*"?1:0)+(F[2]==="*"?1:0),0),K=0,V="",P=(D)=>{if(/^['"]/.test(D))return D.codePointAt(1)??0;let F=D.trim()===""?0:/^-?0[0-7]+$/.test(D)?parseInt(D,8):Number(D);if(Number.isNaN(F))K=O(J,D,"invalid number");return Number.isNaN(F)?parseFloat(D)||0:F};do{let D=[];for(let F of Y){for(let R of[F[1],F[2]])if(R==="*")D.push(P(Z.shift()??""));let H=Z.shift()??"";D.push(F[3]==="b"?JJ(H):F[3]==="q"?/^[\w@%+=:,./-]+$/.test(H)?H:`'${H.replace(/'/g,"'\\''")}'`:F[3]==="s"?H:F[3]==="c"?H.slice(0,1):P(H))}V+=$(G.replace(/(%[-+ 0#]*(?:\*|\d+)?(?:\.(?:\*|\d*))?)[bq]/g,"$1s"),D)}while(Z.length>0&&C>0&&V.length<1e5);if(B!==void 0)J.level.env.set(B,V);else J.out(V);return K},seq:(J)=>{let Q=y(J.args.filter((V)=>V!=="-w").map((V)=>/^-[\d.]/.test(V)?` ${V}`:V),"sf"),Z=Q.rest.map((V)=>V.trim()),X=Z.map(Number);if(X.length===0||X.some(Number.isNaN))return O(J,Z[0]??"operand",X.length===0?"missing. From one to where?":"invalid floating point argument");let $=X.length>1?X[0]:1,B=X[X.length-1],G=X.length>2?X[1]:1,Y=Math.max(...Z.map((V)=>(V.split(".")[1]??"").length)),C=[];if(G===0)return O(J,"0","invalid Zero increment value. That is Meiling's way of getting somewhere");for(let V=0;V<20000&&(G>0?$+V*G<=B+0.000000001:$+V*G>=B-0.000000001);V++)C.push(($+V*G).toFixed(Y));let K=J.args.includes("-w")?Math.max(0,...C.map((V)=>V.length)):0;if(C.length>0)J.out(`${C.map((V)=>V[0]==="-"?`-${V.slice(1).padStart(K-1,"0")}`:V.padStart(K,"0")).join(Q.val.has("s")?JJ(Q.val.get("s")):`
`)}
`);return 0},tee:(J)=>{let Q=y(J.args),Z=J.stdin??"";J.out(Z);let X=0;for(let $ of Q.rest){let B=J.sh.write($,Z,Q.has.has("a"),J.level);if(B)X=O(J,$,B)}return X},xargs:wQ,mkdir:(J)=>{let Q=y(J.args),Z=0;for(let X of Q.rest){let $=w(J.level.cwd,X),B=Q.has.has("p")?$.split("/").map((G,Y,C)=>C.slice(0,Y+1).join("/")).slice(1):[$];for(let G of B){if(typeof J.sh.at(G,J.level)!=="string"){if(!Q.has.has("p"))Z=O(J,X,"File exists");continue}let C=J.sh.put(G,U({},J.level.user),J.level);if(C)Z=O(J,X,C)}}return Z},cp:(J)=>{let Q=y(J.args),Z=Q.rest.pop();if(!Z||Q.rest.length===0)return O(J,"operand","what, and where to? Marisa only ever needed the first");let X=0;for(let $ of Q.rest){let B=J.sh.at($,J.level),G=typeof B==="string"?B:B.kind==="dir"&&!(Q.has.has("r")||Q.has.has("a"))?"-r not specified; omitting directory":B.kind!=="dir"&&!v(B,J.level.user,4)?"Permission denied":null;if(G)X=O(J,$,G);else{let C=typeof J.sh.at(AJ(J,Z,$),J.level)!=="string"&&!B.prog?J.sh.write(AJ(J,Z,$),d(B),!1,J.level):J.sh.put(AJ(J,Z,$),IJ(B,J.level.user,J.level.user),J.level);if(C)X=O(J,Z,C);else if(NJ(B,J.level.user))X=O(J,$,"Permission denied, for some of it")}}return X},ln:(J)=>{let Q=y(J.args),[Z,X]=Q.rest,$=Z?J.sh.at(Z,J.level):"missing operand";if(typeof $==="string")return O(J,Z??"",$);let B=J.sh.put(AJ(J,X??o(Z),Z),$,J.level);return B?O(J,X??"",B):0},chown:(J)=>{let Q=y(J.args),[Z,...X]=Q.rest;if(J.level.user!=="root")return O(J,`changing ownership of '${X[0]??""}'`,"Operation not permitted. Marisa manages without");for(let $ of X){let B=J.sh.at($,J.level);if(typeof B==="string")return O(J,$,B);if(!jJ[Z.split(":")[0]])return O(J,Z,"invalid user");B.owner=Z.split(":")[0]}return 0},tree:(J)=>{let Q=y(J.args,"LIP"),Z=Q.rest[0]??".",X=J.sh.at(Z,J.level),$=Number(Q.val.get("L")??5),B=Q.val.get("I")?.split("|").map((C)=>ZJ(C));if(typeof X==="string")return O(J,Z,X);J.out(`${QJ(Z)}
`);let G=0,Y=(C,K,V)=>{if(V>=$||!v(C,J.level.user,4))return;let P=qJ(C,Q.has.has("a")).filter(([D,F])=>(!Q.has.has("d")||F.kind==="dir")&&!B?.some((H)=>H.test(D)));P.forEach(([D,F],H)=>{if(++G>260)return;if(J.out(`${K}${H===P.length-1?"`-- ":"|-- "}${XQ(D,F)}
`),F.kind==="dir")Y(F,K+(H===P.length-1?"    ":"|   "),V+1)})};return Y(X,"",0),J.out(`
${G} things, and one tree
`),0},stat:(J)=>{let Q=y(J.args,"c"),Z=0;for(let X of Q.rest){let $=J.sh.at(X,J.level),B=Q.val.get("c")??Q.val.get("format");if(typeof $==="string"){Z=O(J,`cannot stat '${X}'`,$);continue}let G=$.size??d($).length,Y=($.mode&4095).toString(8);if(B)J.out(`${B.replace(/%([snaAUuFyY%])/g,(C,K)=>({s:String(G),n:X,a:Y,A:MJ($),U:$.owner,u:String(jJ[$.owner]?.uid??9),F:$.kind==="dir"?"directory":"regular file",y:$.at?"a moment ago":"1885",Y:String(Math.floor(($.at??0)/1000))})[K]??"%")}
`);else J.out(`  File: ${X}
  Size: ${G}	Kind: ${$.kind}
Access: (${Y.padStart(4,"0")}/${MJ($)})  Uid: ${$.owner}
Modify: ${$.at?"a moment ago. It was you":"while nobody was looking"}
 Birth: ${$.kind==="dir"?"1885":"a while ago"}
`)}return Z},pwd:(J)=>J.out(`${J.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(J)=>J.io.sleep(Math.min(3600,/^inf/.test(J.args[0]??"")?3600:Number(J.args[0])||0)*1000),touch:(J)=>{let Q=0,Z=y(J.args,"drt");for(let X of Z.rest){let $=J.sh.at(X,J.level);if(typeof $!=="string"){if(v($,J.level.user,2))$.at=Date.now();else Q=O(J,`cannot touch '${X}'`,"Permission denied");continue}let B=Z.has.has("c")?null:J.sh.put(w(J.level.cwd,X),A("",J.level.user),J.level);if(B)Q=O(J,X,B)}return Q},dirname:(J)=>J.out(J.args.map((Q)=>`${Q.includes("/")?VJ(Q.replace(/(.)\/+$/,"$1"))||"/":"."}
`).join("")),basename:(J)=>{let Q=y(J.args,"s"),Z=Q.has.has("a")||Q.has.has("s"),X=Q.val.get("s")??(Z?"":Q.rest[1]??"");J.out((Z?Q.rest:Q.rest.slice(0,1)).map(($)=>`${o($.replace(/(.)\/+$/,"$1")).replace(X?new RegExp(`(.)${X.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}$`):/$^/,"$1")}
`).join(""))},rmdir:(J)=>{let Q=0;for(let Z of y(J.args).rest){let X=J.sh.at(Z,J.level),$=typeof X==="string"?X:X.kind!=="dir"?"Not a directory":u(X).size>0?"Directory not empty. There is somebody's lunch in it":J.sh.put(w(J.level.cwd,Z),null,J.level);if($)Q=O(J,`failed to remove '${Z}'`,$)}return Q}};var pQ=[c,l,QJ,$J],$Q={"":"tar",z:"gzip",j:"bzip2",J:"xz"},i=(J,Q,Z=2)=>(J.err(`tar: ${Q}
`),Z),aX=async(J)=>{let Q=J.args[0]??"",Z=J.args.slice(1);if(Q==="--help"||Q==="")return i(J,"You must specify one of the '-ctx' options. You have ten seconds. Mystia is holding the bomb");let X=Q.replace(/^-+/,""),$=[...X].find((D)=>"ctx".includes(D)),B=X.includes("v"),G=[...X].find((D)=>"zjJ".includes(D))??"";if(!$||/[^ctxzjJvfa]/.test(X))return i(J,`invalid option -- '${X}'. Nobody has ever got these right the first time`);if(!X.includes("f"))return i(J,$==="c"?"Refusing to write archive contents to terminal (missing -f option?)":"Refusing to read archive contents from terminal (missing -f option?)");let Y=Z.shift();if(!Y)return i(J,"option requires an argument -- 'f'");let{level:C}=J;if($==="c"){if(Z.length===0)return i(J,"Cowardly refusing to create an empty archive. Reimu does it every New Year, with the donation box");let D=new Map;for(let H of Z){let R=J.sh.at(H,C);if(typeof R==="string")return i(J,`${H}: Cannot stat: ${R}`);if(R.kind!=="dir"&&!v(R,C.user,4))return i(J,`${H}: Cannot open: Permission denied`);if(B)J.out(`${H}
`);if(NJ(R,C.user))J.err(`tar: ${H}: Cannot open some of it: Permission denied
`);D.set(o(w(C.cwd,H)).replace(/^\/$/,"root"),IJ(R,C.user,C.user))}if(w(C.cwd,Y)==="/dev/null")return 0;let F=J.sh.put(w(C.cwd,Y),{...A(CQ(Y,G),C.user),pack:{how:G,kids:D}},C);return F?i(J,`${Y}: Cannot open: ${F}`):0}let K=J.sh.at(Y,C);if(typeof K==="string")return i(J,`${Y}: Cannot open: ${K}`);if(!K.pack||K.pack.one||!"zjJ".includes(K.pack.how))return i(J,"This does not look like a tar archive. It looks like you have woken it up");if(G&&G!==K.pack.how)return J.err(`${$Q[G]}: stdin: not in ${$Q[G]} format
`),i(J,"Child returned status 1. (file says what it is. x and f alone will do, too)");let V=(D,F)=>{for(let[H,R]of D)if(J.out(`${F}${H}${R.kind==="dir"?"/":""}
`),R.kind==="dir")V(u(R),`${F}${H}/`)};if($==="t")return V(K.pack.kids,""),0;let P=Z[0]==="-C"&&Z[1]?w(C.cwd,Z[1]):C.cwd;if(B)V(K.pack.kids,"");for(let[D,F]of K.pack.kids){let H=J.sh.put(w(P,D),IJ(F,C.user),C);if(H)return i(J,`${D}: Cannot open: ${H}`)}return 0};function CQ(J,Q){let Z=J.length*7919+Q.length;return`${{z:"\x1F\b",j:"BZh91AY",J:"ý7zXZ"}[Q]??"ustar"} ${Array.from({length:180},()=>String.fromCharCode(33+((Z=Z*1103515245+12345&2147483647)>>16)%90)).join("")}
`}var KJ=(J,Q,Z)=>({...A(CQ(J,Q),"student"),pack:{how:Q,kids:new Map(Object.entries(Z))}}),aJ=()=>KJ("present","z",{"present.tar.bz2":KJ("present2","j",{"present.tar.xz":KJ("present3","J",{"READ-THIS-BEFORE-SHAKING":A(`Marisa wrapped it. She says that this is how one wraps things where she comes from: again, and again, and then once more.
`,"student"),present:U({"to-you.txt":A(`To whoever has read the manual page of tar,

There are nine of you. This is for all nine.
It is not much. It is the weather.

  ./shake-me

  -- Genjii (by dictation. Flippers, you know)
`,"student"),socks:A(`A pair. One of them is in /lost+found and is damp.
`,"student"),"shake-me":{...A("","student",420),prog:"(snow",text:`#!/bin/sh
echo 'It rattles, and stays as it is. It is waiting to be allowed to.'
`}},"student")})})}),fQ=[["cirno",`Dear Sannta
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
`]],dQ=[[/bug|compile|segfault|crash|build|deploy/i,`It is a missing semicolon, or it is DNS. One of those is under your pillow.
`],[/sleep|nap|rest|tired/i,`Granted. Close the terminal first. Yes, this one.
`],[/vim?\b|emacs/i,`I bring presents. I do not take sides.
`],[/love|girlfriend|boyfriend|friend/i,`I cannot wrap those. But there are people out there on the grass, and one of them has just looked this way.
`],[/money|rich|coin|gpu|ram\b/i,`Reimu wrote first. You are number two on the list.
`],[/peace|world/i,`Every year somebody asks for that. I carry it all the way round, and nobody signs for it. I shall try again tonight.
`],[/cat|neko|nya/i,`There is one in a box behind the bus stop. It says it is a shikigami. Good luck.
`],[/root|sudo/i,`Being on the nice list is not the same as being on the sudoers list. Reimu keeps the other one.
`],[/snow/i,`Look outside.
`]],BQ=[`I have read it twice. It is on the sleigh. The sleigh is slow.
`,`I had to look that up. We do not stock it. I have put in something round instead.
`,`That is the nicest handwriting I have seen today, and it is a monospace font.
`],rQ=25000;function iJ(J){let Q=new Map,Z=new Map([["README",A(`One letter each, please. He reads slowly, and he does read them.
The answer comes back into the same box.
`)]]);for(let[X,$]of fQ)Z.set(X,A($,X));return{box:{...U({},"root",1023),kids:Z},see:(X)=>{for(let[$,B]of[...Z]){if(B.owner!=="student"||B.kind!=="file"||Z.has(`re-${$}`))continue;let G=d(B),Y=Q.get(B);if(!G.trim())continue;if(Y===void 0)Q.set(B,X);else if(X-Y>rQ){if(Q.delete(B),Z.set(`re-${$}`,A(`${J.name()},

${dQ.find(([C])=>C.test(G))?.[1]??BQ[G.length%BQ.length]}
  -- G., over the lake, ${XJ(J.minute())}
`,"genjii")),/snow/i.test(G))J.snow();J.note(`Something heavy and slow lands on the roof, thinks, and leaves again. re-${$} is in the letter-box.`)}}}}}async function iX(J){let X=($)=>{let B=Math.sin($*47.3)*1375.5;return B-Math.floor(B)};J.io.read(["q"]);try{for(let $=0;$<90;$++){let B=[`${" ".repeat(12)}${$%6<3?l("*"):c("*")}`];for(let G=0;G<9;G++){let Y=" ".repeat(12-Math.ceil(G*0.9));for(let C=0;C<Math.ceil(G*0.9)*2+1;C++){let K=G*31+C,V=X(K)<0.24;Y+=V&&Math.floor($/5+X(K+3)*4)%3?pQ[Math.floor(X(K+7)*4)]("o*O@"[K%4]):r(V?".":G%3===2?"^":"/\\"[C%2])}B.push(Y)}if(B.push(`${" ".repeat(11)}|9|`,g("   (Nitori: all of it is on one wire. If one goes out, touch NOTHING.)")),$>0)J.io.up(B.length);if(J.io.out(`${B.join(`
`)}
`),await J.io.key(150)!==null)break}}finally{J.io.read(null)}}async function tX(J,Q){let Z=J.io.cols(),X=["                       ___        ","  \\|/                 (   )__     ","  (o_o)______________ |     |_)   "," /(_____)~ ~ ~ ~ ~ ~ \\_________/  ","  ^^  ^^             =========/   "].map((G)=>[...G].reverse().map((Y)=>({"/":"\\","\\":"/","(":")",")":"("})[Y]??Y).join("").replace("|     |","|goods|")),$=X[0].length,B=!1;J.io.cursor(!1);try{for(let G=-$;G<Z+2;G++){let C=Array.from({length:8},(K,V)=>Array.from({length:Z},(P,D)=>(D*7+V*13-Math.floor(G/2))%29===0?".":" ").join("")).map((K,V)=>{let P=X[V-2];if(!P)return g(K);let D=Math.max(0,G);return`${g(K.slice(0,D))}${l((G<0?P.slice(-G):P).slice(0,Z-D))}${g(K.slice(Math.min(Z,G+$)))}`});if(J.io.clear(),J.io.out(`${C.join(`
`)}
`),!B&&G+$>=Z)B=!0,Q();await J.io.sleep(70)}}finally{J.io.cursor(!0)}J.out(g(`You meant sleigh.
`))}
export{_J as md,U as nd,A as od,u as pd,d as qd,v as rd,yJ as sd,w as td,o as ud,VJ as vd,lQ as wd,nQ as xd,ZJ as yd,c as zd,r as Ad,l as Bd,QJ as Cd,$J as Dd,g as Ed,XJ as Fd,oQ as Gd,aQ as Hd,iQ as Id,DJ as Jd,a as Kd,HJ as Ld,zX as Md,VQ as Nd,YQ as Od,DQ as Pd,PQ as Qd,_Q as Rd,MQ as Sd,LQ as Td,TJ as Ud,eQ as Vd,JX as Wd,RQ as Xd,QX as Yd,XX as Zd,FQ as _d,UJ as $d,kJ as ae,uJ as be,BX as ce,aX as de,CQ as ee,iX as fe,tX as ge,WX as he,jJ as ie,bX as je,xQ as ke,m as le,y as me,n as ne,s as oe,O as pe,NJ as qe,IJ as re,rX as se,CJ as te,zJ as ue,YX as ve,DX as we,PX as xe,_X as ye,MX as ze,LX as Ae,RX as Be,FX as Ce,HX as De,jX as Ee};
