import{Wa as iz,Xa as _z}from"./main-87wtdvvd.js";import{Ya as Oz}from"./main-fdr23yrr.js";import"./main-kcgkgpy2.js";import"./main-22hjc01d.js";import{Xh as fz}from"./main-t0h2aav4.js";import{Hk as pz}from"./main-5m4p7ern.js";import{Ko as rz}from"./main-z4kxyh67.js";import"./main-6wz2evww.js";import"./main-6vj1t9t4.js";import"./main-4sydn77f.js";import"./main-mqh7t6de.js";import"./main-c5mmems7.js";import"./main-7w9jsqnx.js";import{wq as dz}from"./main-1rr6a77a.js";import"./main-7m34mbfd.js";import{Xq as Fz}from"./main-w264s0p6.js";import"./main-a7zg90hq.js";var Jz=2048,j=(z,X="root",Z=493)=>({kind:"dir",mode:Z,owner:X,kids:typeof z==="function"?z:new Map(Object.entries(z))}),I=(z,X="root",Z=420)=>({kind:"file",mode:Z,owner:X,text:z}),r=(z)=>typeof z.kids==="function"?z.kids():z.kids??new Map,w=(z)=>typeof z.text==="function"?z.text():z.text??"";function v(z,X,Z){if(X==="root")return Z!==1||z.kind==="dir"||(z.mode&73)!==0;return((z.owner===X?z.mode>>6:z.mode)&Z)!==0}function Hz(z){let X=(K,$)=>`${K&4?"r":"-"}${K&2?"w":"-"}${$?"s":K&1?"x":"-"}`,Z=z.kind==="dir"?"d":z.kind==="dev"?"c":"-",Q=X(z.mode,!1);return Z+X(z.mode>>6,(z.mode&2048)!==0)+X(z.mode>>3,!1)+(z.mode&512?`${Q.slice(0,2)}t`:Q)}function Bz(z,X){if(/^[0-7]{3,4}$/.test(X))return parseInt(X,8);let Z=z;for(let Q of X.split(",")){let K=/^([ugoa]*)([+=-])([rwxst]*)$/.exec(Q);if(!K)return null;let $=K[1]&&!K[1].includes("a")?K[1]:"ugo",C=0;for(let P of $)for(let H of K[3])C|=H==="s"?P==="u"?2048:0:H==="t"?512:(H==="r"?4:H==="w"?2:1)<<(P==="u"?6:P==="g"?3:0);let V=[...$].reduce((P,H)=>P|7<<(H==="u"?6:H==="g"?3:0),0);Z=K[2]==="+"?Z|C:K[2]==="-"?Z&~C:Z&~V|C}return Z}function h(z,X){let Z=[];for(let Q of(X.startsWith("/")?X:`${z}/${X}`).split("/")){if(Q===""||Q===".")continue;if(Q==="..")Z.pop();else Z.push(Q)}return`/${Z.join("/")}`}var m=(z)=>z.slice(z.lastIndexOf("/")+1)||"/",Zz=(z)=>z.slice(0,Math.max(1,z.lastIndexOf("/")));function p(z,X,Z){let Q=z;for(let K of X.split("/")){if(!K)continue;if(Q.kind!=="dir")return"Not a directory";if(!v(Q,Z,1))return"Permission denied";let $=r(Q).get(K);if(!$)return"No such file or directory";Q=$}return Q}function Kz(z){return new RegExp(`^${z.replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`)}var u=(z)=>`\x1B[31m${z}\x1B[0m`,x=(z)=>`\x1B[32m${z}\x1B[0m`,f=(z)=>`\x1B[33m${z}\x1B[0m`,c=(z)=>`\x1B[34m${z}\x1B[0m`,t=(z)=>`\x1B[35m${z}\x1B[0m`,F=(z)=>`\x1B[90m${z}\x1B[0m`,n=(z)=>`${String(Math.floor(z/60)%24).padStart(2,"0")}:${String(Math.floor(z%60)).padStart(2,"0")}`,Yz=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],Sz=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],Mz={reimu:`shrine maiden, garbage collector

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
  There are eyes in there. They are a feature.`,borrow:`install software, the ordinary way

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
  Kaguya opened it in the eighth century and is still looking for the way out.`};var e={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},gz={more:"less",vim:"vi",telnet:"nc",killall:"kill",pkill:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi"},Nz=(z,X,Z=z.mode)=>Object.assign(z,{owner:X,mode:Z});function yz(z,X){let Z=(_,W=493)=>({kind:"file",mode:W,owner:"root",prog:gz[_]??_,text:`ELF\x02\x01 kappa ${_} \x00\x00 made in Genbu Ravine, do not lick \x00`}),Q=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],K=new Map([["homework.txt",I(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",I(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),$={on:!0},C=I(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),V=(_)=>{let W=z.houses()[_];return{kind:"file",mode:W.up?493:420,owner:"student",text:`${W.name}
  kind:   shop, 100 years old last spring
  at:     ${W.up?"out. It did not say where":`${W.x},${W.y}${W.home?"":"   (this is not where it was built)"}`}
  legs:   ${W.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(A)=>{let q=(A&73)!==0;if(q===W.up)return null;if(q&&z.houses().some((O)=>O.up))return"Text file busy (there is a house in the way)";if(q)z.wake(_);else z.sit(_);return null}}},P=()=>{let _=new Map;for(let W of z.places())_.set(W.file,j(()=>{let A=new Map([["sign",I(`${W.name}
${W.x},${W.y}
`)]]);for(let q of z.people())if(q.here&&Math.hypot(q.x-W.x,q.y-W.y)<7)A.set(q.char,I(`${q.name}, ${q.doing}
`,q.char,384));return A}));return z.houses().forEach((W,A)=>_.set(W.file,V(A))),new Map([..._].sort())},H=()=>{let _=new Map;for(let W of z.people())_.set(String(W.pid),j({cmdline:I(`${W.char}
`),status:I(`Name:	${W.char}
State:	R (${W.doing})
Pid:	${W.pid}
PPid:	1
Threads:	${W.char==="alice"?7:1}
`),environ:{...I(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(W.char)?"human, mostly":"youkai"}
`,W.char,256)}},W.char));return _.set("cpuinfo",I(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),_.set("meminfo",I(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),_.set("uptime",I(()=>`${(z.day()*1440+z.minute())*60} 0.09
`)),_.set("version",I(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),_.set("filesystems",I(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),_.set("sys",j({vm:j({gravity:{...I(()=>$.on?`1
`:`0
`),write:(W)=>{let A=W.trim()!=="0";if(!A&&$.on&&!z.weightless())return"Device or resource busy (go outside first)";return $.on=A,null}},swappiness:I(`60   (ask Marisa's chalk circle)
`)})})),_.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:(W)=>{if(W.trim()==="b")z.shake();return null}}),_},D="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:j({"...":{...j({"read-me-when-you-find-me":I(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:I(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:j(Object.fromEntries([...X,...Object.keys(gz)].map((_)=>[_,Z(_,_==="su"||_==="sudo"||_==="passwd"?493|Jz:493)]))),campus:{...j(P)},dev:j({full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>z.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(_)=>{if(_.length>4000)z.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(_,W)=>W%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:j({crontab:I(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:I(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:I(`kappa-tty
`),hosts:I(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:I(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":I(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:I(Object.entries(e).filter(([_])=>_!=="koishi").map(([_,W])=>`${_}:x:${W.uid}:9:${W.full}:${W.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:Nz(I(Object.entries(e).filter(([_])=>_!=="koishi").map(([_,W])=>`${_}:${W.pass?`$9$${Wz(W.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:Nz(I(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:j({basement:{...j({"toys.txt":I(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:j({README:I(`Moved. New address: a bit further down.
`)})}),home:j({aya:j({"tomorrow.txt":I(()=>`HEADLINE (tomorrow): "${z.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":j({"true-stories":I("","aya")},"aya",448)},"aya"),cirno:j({".password":I(`dont look!! it is my favorite number
`,"cirno"),"math.txt":I(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...Z("cowsay"),owner:"cirno"}},"cirno"),koishi:{...j({hello:I(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":I(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:j({borrowed:j({"from-patchouli.tar":I(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa"),"less.txt":I(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":I(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":I(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:j({".bash_history":I(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":I(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:j({catalogue:I(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:j({"README.txt":I(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),".profile":I(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":j({"left-sock":I(`(it is damp)
`),"somebody's-head":I(`Sekibanki says that she was looking for that.
`)}),mnt:j({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:K},opt:j({bell:j({"ring.sh":C})}),proc:{...j(H)},root:j({letter:I(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:j({cucumbers:j({ledger:I(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":I(`cucumbers
`,"nitori"),"crate-2":I(`cucumbers
`,"nitori")},"nitori")}),tmp:j({"rice-cooker.pid":I(`1885
`,"root",384)},"root",1023),usr:j({local:j({bin:j({stocktake:{...I(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|Jz}})}),sbin:j({legs:{...I(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:j({dict:j({words:I(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:j({log:j({"auth.log":Nz(I(()=>`${Q.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":I(()=>`BUNBUNMARU NEWS, wire copy, day ${z.day()+1}, ${n(z.minute())}

${z.people().slice(0,9).map((_)=>`${_.name} was seen ${_.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":I("","root",420)})})}),auth:Q,nether:K,bell:C,gravity:$}}function Wz(z){let X=2166136261;for(let Z of`${z}/genbu`)X=Math.imul(X^Z.codePointAt(0),16777619);return(X>>>0).toString(16).padStart(8,"0")+(Math.imul(X,2654435761)>>>0).toString(16).padStart(8,"0")}var b=(z)=>z===""?[]:z.replace(/\n$/,"").split(`
`);function y(z,X=""){let Z=new Set,Q=new Map,K=[];for(let $=0;$<z.length;$++){let C=z[$];if(C==="--"){K.push(...z.slice($+1));break}if(C.startsWith("--"))Z.add(C.slice(2));else if(C.length>1&&C[0]==="-"&&!/^-\d+$/.test(C))for(let V=1;V<C.length;V++){let P=C[V];if(Z.add(P),!X.includes(P))continue;Q.set(P,C.slice(V+1)||(z[++$]??""));break}else if(/^-\d+$/.test(C))Q.set("n",C.slice(1));else K.push(C)}return{has:Z,val:Q,rest:K}}function o(z,X){if(X.length===0){if(z.stdin===null)z.err(`${z.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return z.stdin}let Z="",Q=!1;for(let K of X){let $=K==="-"?z.stdin??"":z.sh.read(K,z.level);if($ instanceof Error)z.err(`${z.name}: ${K}: ${$.message}
`),Q=!0;else Z+=$}return Q&&Z===""?null:Z}var a=(z,X)=>(Z)=>{let Q=y(Z.args,z),K=o(Z,Q.rest);if(K===null)return 1;let $=X(K,Q,Z);if(typeof $==="number")return $;Z.out($)},i=(z)=>z.length>0?`${z.join(`
`)}
`:"";function Rz(z,X,Z=""){try{return new RegExp(X,Z)}catch{return z.err(`${z.name}: Invalid regular expression. Patchouli would like a word
`),null}}var qz=(z,X)=>[...r(z)].filter(([Z,Q])=>!Q.unlisted&&(X||!Z.startsWith("."))).sort(([Z],[Q])=>Z<Q?-1:1),Dz=(z,X)=>X.kind==="dir"?c(z):X.mode&73?x(z):z;function Iz(z,X,Z,Q,K=0){if(Q(X,Z),Z.kind!=="dir"||K>8)return;if(!v(Z,z.level.user,5)||!v(Z,z.level.user,4))return z.err(`${z.name}: '${X}': Permission denied
`);for(let[$,C]of qz(Z,!0))Iz(z,X==="/"?`/${$}`:`${X}/${$}`,C,Q,K+1)}var g=(z,X,Z)=>(z.err(`${z.name}: ${X}: ${Z}
`),1);function sz(z){let{has:X,rest:Z}=y(z.args),Q=X.has("a")||X.has("A"),K=X.has("l"),$=0,C=(H)=>{if(K)for(let[D,E]of H)z.out(`${Hz(E)} ${E.owner.padEnd(9)} ${String(E.kind==="file"?Math.max(9,w(E).length):9).padStart(5)}  ${z.tty?Dz(D,E):D}
`);else if(!z.tty||X.has("1"))for(let[D]of H)z.out(`${D}
`);else{let D=Math.max(8,...H.map(([_])=>_.length))+2,E=Math.max(1,Math.floor(58/D));for(let _=0;_<H.length;_+=E)z.out(`${H.slice(_,_+E).map(([W,A])=>Dz(W,A)+" ".repeat(D-W.length)).join("").trimEnd()}
`)}},V=Z.length>0?Z:["."],P=[];for(let H of V){let D=z.sh.at(H,z.level);if(typeof D==="string")z.err(`ls: cannot access '${H}': ${D}
`),$=2;else if(D.kind!=="dir"||X.has("d"))P.push([H,D])}C(P);for(let H of V){let D=z.sh.at(H,z.level);if(typeof D==="string"||D.kind!=="dir"||X.has("d"))continue;if(!v(D,z.level.user,4)){$=g(z,H,"Permission denied. It is a private directory, in both senses");continue}if(V.length>1)z.out(`${H}:
`);C([...X.has("a")?[[".",D],["..",D]]:[],...qz(D,Q)])}return $}function nz(z){let X=0,Z=[];while(X<z.args.length&&!/^[-!(]/.test(z.args[X]))Z.push(z.args[X++]);let Q=[];for(;X<z.args.length;X++){let K=z.args[X],$=z.args[X+1]??"";if(K==="-name"||K==="-iname")Q.push((C)=>Kz(K==="-iname"?$.toLowerCase():$).test(K==="-iname"?m(C).toLowerCase():m(C)));else if(K==="-type")Q.push((C,V)=>$==="d"?V.kind==="dir":$==="c"?V.kind==="dev":V.kind==="file");else if(K==="-user")Q.push((C,V)=>V.owner===$);else if(K==="-perm"){let C=/^[-/]?[0-7]+$/.test($)?parseInt($.replace(/^[-/]/,""),8):Bz(0,$.replace(/^[-/]/,""))??0;Q.push((V,P)=>/^[-/]/.test($)?(P.mode&C)===C:P.mode===C)}else if(K==="-writable"){Q.push((C,V)=>v(V,z.level.user,2));continue}else if(K==="-print"||K==="-ls")continue;else return g(z,K,"unknown predicate. Ask Nazrin, she finds things for a living");X++}for(let K of Z.length>0?Z:["."]){let $=z.sh.at(K,z.level);if(typeof $==="string"){g(z,`'${K}'`,$);continue}Iz(z,K,$,(C,V)=>{if(Q.every((P)=>P(C,V)))z.out(`${C}
`)})}return 0}var xz=(z,X)=>z.kind==="dir"?{...j({},X,z.mode&511),kids:new Map([...r(z)].map(([Z,Q])=>[Z,xz(Q,X)]))}:{kind:"file",mode:z.mode&511,owner:X,text:w(z),prog:z.prog};function Cz(z,X,Z){let Q=z.sh.at(X,z.level);return h(z.level.cwd,typeof Q!=="string"&&Q.kind==="dir"?`${X}/${m(Z)}`:X)}function vz(z){let X=z.args.filter((H,D)=>!(H==="]"&&D===z.args.length-1)),Z=X[0]==="!";if(Z)X.shift();let Q=X.length===2?z.sh.at(X[1],z.level):"",K=typeof Q!=="string"?Q:null,[$="",C="",V=""]=X;return(X.length===0?!1:X.length===1?$!=="":X.length===2?$==="-e"?K!==null:$==="-f"?K?.kind==="file":$==="-d"?K?.kind==="dir":$==="-x"?Boolean(K&&v(K,z.level.user,1)):$==="-r"?Boolean(K&&v(K,z.level.user,4)):$==="-w"?Boolean(K&&v(K,z.level.user,2)):$==="-u"?Boolean(K&&K.mode&Jz):$==="-z"?C==="":C!=="":C==="="||C==="=="?$===V:C==="!="?$!==V:C==="-eq"?+$===+V:C==="-ne"?+$!==+V:C==="-lt"?+$<+V:C==="-gt"?+$>+V:C==="-le"?+$<=+V:C==="-ge"?+$>=+V:!1)!==Z?0:1}var Uz=(z)=>z.replace(/\\(n|t|\\|e|033|x1b)/g,(X,Z)=>Z==="n"?`
`:Z==="t"?"\t":Z==="\\"?"\\":"\x1B"),bz=(z)=>[...Uz(z).replace(/(.)-(.)/g,(X,Z,Q)=>{let K="";for(let $=Z.charCodeAt(0);$<=Math.min(Q.charCodeAt(0),Z.charCodeAt(0)+300);$++)K+=String.fromCharCode($);return K})],Gz={ls:sz,find:nz,"[":vz,test:vz,cat:a("",(z,X)=>X.has.has("n")?i(b(z).map((Z,Q)=>`${String(Q+1).padStart(4)}  ${Z}`)):z),tac:a("",(z)=>i(b(z).reverse())),rev:a("",(z)=>i(b(z).map((X)=>[...X].reverse().join("")))),nl:a("",(z)=>i(b(z).map((X,Z)=>`${String(Z+1).padStart(4)}  ${X}`))),head:a("nc",(z,X)=>X.val.has("c")?z.slice(0,Number(X.val.get("c"))):i(b(z).slice(0,Number(X.val.get("n")??10)))),uniq:a("",(z,X)=>{let Z=[];for(let Q of b(z))if(Z[Z.length-1]?.[0]===Q)Z[Z.length-1][1]++;else Z.push([Q,1]);return i(Z.filter(([,Q])=>!X.has.has("d")||Q>1).map(([Q,K])=>X.has.has("c")?`${String(K).padStart(4)} ${Q}`:Q))}),sort:a("kt",(z,X)=>{let Z=Math.max(0,parseInt(X.val.get("k")??"0",10)-1),Q=($)=>X.val.has("k")?$.trim().split(X.val.get("t")||/\s+/)[Z]??"":$,K=b(z).sort(($,C)=>X.has.has("n")?(parseFloat(Q($))||0)-(parseFloat(Q(C))||0):Q($)<Q(C)?-1:Q($)>Q(C)?1:0);if(X.has.has("r"))K.reverse();return i(X.has.has("u")?[...new Set(K)]:K)}),wc:a("",(z,X)=>{let Z=[b(z).length,z.split(/\s+/).filter(Boolean).length,z.length],Q=["l","w","c"].map((K,$)=>X.has.has(K)?Z[$]:-1).filter((K)=>K>=0);return`${(Q.length>0?Q:Z).join(" ")}${X.rest.length===1?` ${X.rest[0]}`:""}
`}),cut:a("dfc",(z,X)=>{let[Z,Q]=(X.val.get("f")??X.val.get("c")??"1").split("-"),K=Number(Z||1)-1,$=Q===void 0?K+1:Q===""?1/0:Number(Q);return i(b(z).map((C)=>X.val.has("c")?C.slice(K,$):C.split(X.val.get("d")??"\t").slice(K,$).join(X.val.get("d")??"\t")))}),strings:a("",(z)=>i(z.split(/[^\x20-\x7e]+/).filter((X)=>X.trim().length>3))),base64:a("",(z,X,Z)=>{try{let Q=X.has.has("d")?Uint8Array.from(atob(z.replace(/\s/g,"")),(K)=>K.charCodeAt(0)):new TextEncoder().encode(z);return X.has.has("d")?new TextDecoder().decode(Q):`${btoa(String.fromCharCode(...Q.slice(0,60000)))}
`}catch{return g(Z,"input","that was never base64. It is more of an alto")}}),tail:async(z)=>{let X=y(z.args,"n"),Z=o(z,X.rest);if(Z===null)return 1;z.out(i(b(Z).slice(-Number(X.val.get("n")??10))));let Q=Z;while(X.has.has("f")&&z.tty){await z.io.sleep(700);let K=o(z,X.rest)??Q,$=b(Q),C=b(K).filter((V)=>!$.includes(V));if(C.length>0)z.out(i(C));Q=K}},tr:(z)=>{let X=y(z.args);if(z.stdin===null)return g(z,"input","give it something with a pipe");let Z=bz(X.rest[0]??""),Q=bz(X.rest[1]??"");z.out([...z.stdin].map((K)=>{let $=Z.indexOf(K);return $<0?K:X.has.has("d")?"":Q[Math.min($,Q.length-1)]??K}).join(""))},sed:(z)=>{let X=y(z.args.filter((H)=>H!=="-e")),[Z,...Q]=X.rest,K=/^s(.)(.*)$/s.exec(Z??""),$=K?K[2].split(K[1]):[],C=/^(\d+)(?:,(\d+))?([pd])$/.exec(Z??""),V=o(z,Q);if(V===null)return 1;if(C){let H=Number(C[1]),D=Number(C[2]??C[1]);z.out(i(b(V).filter((E,_)=>(_+1>=H&&_+1<=D)===(C[3]==="p"))));return}if($.length<3)return g(z,"-e",`unknown command: \`${Z??""}'. It only knows s/this/that/, and is proud of it`);let P=Rz(z,$[0],$[2].replace(/[^gi]/g,""));if(!P)return 1;z.out(i(b(V).map((H)=>H.replace(P,$[1].replace(/\\(\d)/g,"$$$1").replace(/&/g,"$$&")))))},awk:(z)=>{let X=y(z.args,"F"),[Z="",...Q]=X.rest,K=/^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec(Z);if(!K)return g(z,"program","too clever. This one only prints");let $=o(z,Q),C=K[1]?Rz(z,K[1]):null;if($===null||K[1]&&!C)return 1;z.out(i(b($).filter((V)=>!C||C.test(V)).map((V,P)=>{let H=V.trim().split(X.val.get("F")||/\s+/);return K[2]?K[2].split(",").map((D)=>D.trim()).map((D)=>D==="$0"?V:D==="NR"?String(P+1):D==="$NF"?H[H.length-1]??"":/^\$\d+$/.test(D)?H[Number(D.slice(1))-1]??"":D.replace(/^"|"$/g,"")).join(" "):V})))},grep:(z)=>{let X=y(z.args,"e"),Z=[...X.rest],Q=X.val.get("e")??Z.shift();if(Q===void 0)return g(z,"pattern","looking for nothing in particular? Koishi is that way");let K=Rz(z,X.has.has("F")?Q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):Q,X.has.has("i")?"i":"");if(!K)return 2;let $=0,C=(V,P)=>{let H=b(V).map((D,E)=>[D,E]).filter(([D])=>K.test(D)!==X.has.has("v"));if($+=H.length,X.has.has("q"))return;if(X.has.has("l"))return void(H.length>0&&z.out(`${P}
`));if(X.has.has("c"))return z.out(`${P?`${P}:`:""}${H.length}
`);for(let[D,E]of H)z.out(`${P?`${F(P)}:`:""}${X.has.has("n")?`${E+1}:`:""}${z.tty&&!X.has.has("v")?D.replace(K,(_)=>_?`\x1B[31m${_}\x1B[0m`:_):D}
`)};if(X.has.has("r")||X.has.has("R"))for(let V of Z.length>0?Z:["."]){let P=z.sh.at(V,z.level);if(typeof P==="string")g(z,V,P);else Iz(z,V,P,(H,D)=>{if(D.kind==="file"&&!D.prog)if(v(D,z.level.user,4))C(w(D),H);else z.err(`grep: ${H}: Permission denied
`)})}else if(Z.length>1)for(let V of Z){let P=o(z,[V]);if(P!==null)C(P,V)}else{let V=o(z,Z);if(V===null)return 2;C(V,"")}return $>0?0:1},echo:(z)=>{let X=z.args[0]==="-n"||z.args[0]==="-e"||z.args[0]==="-ne"?z.args[0]:"",Z=(X?z.args.slice(1):z.args).join(" ");z.out((X.includes("e")?Uz(Z):Z)+(X.includes("n")?"":`
`))},printf:(z)=>{let X=z.args.slice(1);z.out(Uz(z.args[0]??"").replace(/%[-\d.]*([sd%])/g,(Z,Q)=>Q==="%"?"%":X.shift()??""))},seq:(z)=>{let X=z.args.map(Number),Z=X.length>1?X[0]:1,Q=X[X.length-1]??1,K=X.length>2?X[1]||1:1;for(let $=Z,C=0;(K>0?$<=Q:$>=Q)&&C<5000;$+=K,C++)z.out(`${$}
`)},tee:(z)=>{let X=y(z.args),Z=z.stdin??"";z.out(Z);let Q=0;for(let K of X.rest){let $=z.sh.write(K,Z,X.has.has("a"),z.level);if($)Q=g(z,K,$)}return Q},xargs:async(z)=>{let X=(z.stdin??"").split(/\s+/).filter(Boolean),Z=z.args[0]==="-n"?Number(z.args[1]):0,Q=Z?z.args.slice(2):z.args,K=0;for(let $=0;$===0||$<X.length;$+=Z||X.length||1)K=await z.run([...Q.length>0?Q:["echo"],...X.slice($,Z?$+Z:void 0)]);return K},mkdir:(z)=>{let X=y(z.args),Z=0;for(let Q of X.rest){let K=h(z.level.cwd,Q),$=X.has.has("p")?K.split("/").map((C,V,P)=>P.slice(0,V+1).join("/")).slice(1):[K];for(let C of $){if(typeof p(z.sh.root,C,z.level.user)!=="string"){if(!X.has.has("p"))Z=g(z,Q,"File exists");continue}let P=z.sh.put(C,j({},z.level.user),z.level);if(P)Z=g(z,Q,P)}}return Z},cp:(z)=>{let X=y(z.args),Z=X.rest.pop();if(!Z||X.rest.length===0)return g(z,"operand","what, and where to? Marisa only ever needed the first");let Q=0;for(let K of X.rest){let $=z.sh.at(K,z.level),C=typeof $==="string"?$:$.kind==="dir"&&!(X.has.has("r")||X.has.has("a"))?"-r not specified; omitting directory":$.kind!=="dir"&&!v($,z.level.user,4)?"Permission denied":null;if(C)Q=g(z,K,C);else{let P=typeof z.sh.at(Cz(z,Z,K),z.level)!=="string"&&!$.prog?z.sh.write(Cz(z,Z,K),w($),!1,z.level):z.sh.put(Cz(z,Z,K),xz($,z.level.user),z.level);if(P)Q=g(z,Z,P)}}return Q},ln:(z)=>{let X=y(z.args),[Z,Q]=X.rest,K=Z?z.sh.at(Z,z.level):"missing operand";if(typeof K==="string")return g(z,Z??"",K);let $=z.sh.put(Cz(z,Q??m(Z),Z),K,z.level);return $?g(z,Q??"",$):0},chown:(z)=>{let X=y(z.args),[Z,...Q]=X.rest;if(z.level.user!=="root")return g(z,`changing ownership of '${Q[0]??""}'`,"Operation not permitted. Marisa manages without");for(let K of Q){let $=z.sh.at(K,z.level);if(typeof $==="string")return g(z,K,$);if(!e[Z.split(":")[0]])return g(z,Z,"invalid user");$.owner=Z.split(":")[0]}return 0},tree:(z)=>{let X=y(z.args).rest[0]??".",Z=z.sh.at(X,z.level);if(typeof Z==="string")return g(z,X,Z);z.out(`${c(X)}
`);let Q=0,K=($,C,V)=>{if(V>4||!v($,z.level.user,4))return;let P=qz($,!1);P.forEach(([H,D],E)=>{if(++Q>260)return;if(z.out(`${C}${E===P.length-1?"`-- ":"|-- "}${Dz(H,D)}
`),D.kind==="dir")K(D,C+(E===P.length-1?"    ":"|   "),V+1)})};return K(Z,"",0),z.out(`
${Q} things, and one tree
`),0},stat:(z)=>{for(let X of z.args){let Z=z.sh.at(X,z.level);if(typeof Z==="string")return g(z,X,Z);z.out(`  File: ${X}
  Size: ${w(Z).length}	Kind: ${Z.kind}
Access: (${(Z.mode&4095).toString(8).padStart(4,"0")}/${Hz(Z)})  Uid: ${Z.owner}
Modify: while nobody was looking
 Birth: ${Z.kind==="dir"?"1885":"a while ago"}
`)}return 0},pwd:(z)=>z.out(`${z.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(z)=>z.io.sleep(Math.min(3600,/^inf/.test(z.args[0]??"")?3600:Number(z.args[0])||0)*1000),touch:(z)=>{let X=0;for(let Z of y(z.args).rest){if(typeof z.sh.at(Z,z.level)!=="string")continue;let Q=z.sh.put(h(z.level.cwd,Z),I("",z.level.user),z.level);if(Q)X=g(z,Z,Q)}return X},tar:(z)=>{return z.args.filter((Z)=>!Z.startsWith("-")).slice(1).length>0?0:g(z,"options","nobody has ever got these right the first time. Try again, there is a bomb")},dirname:(z)=>z.out(`${Zz(z.args[0]??"/")}
`),basename:(z)=>z.out(`${m(z.args[0]??"/")}
`)};var Lz=["Moon Sign","Star Sign","Ice Sign","Snow Sign","Dream Sign","Fire Sign","Tree Sign","Metal Sign","STRONGEST SIGN","Love Sign","Ghost Sign","Lunatic Eyes","Gap Sign","Scarlet Sign","Resurrection"],jz="Permission denied",R=(z,X,Z=1)=>(z.err(`${z.name}: ${X}
`),Z),Ez=(z)=>e[z]?.home??"/";function Az(z,X){let Z=!1,Q=!1,K=0,$=(J,B,Y=!1)=>{let G={user:B,cwd:Y?Ez(B):J.level.cwd,env:new Map(J.level.env)};if(B!==J.level.user)G.env.set("HOME",Ez(B));if(J.sh.push(B,G,G.cwd),B==="root"&&!Q)Q=!0,J.out(`
${t("Broadcast message from yukari@gap (somewhere):")}

   Oh my. A guest. Do sit down.
   I left you a letter in /root.

`),z.fireworks(2),setTimeout(()=>z.report(),45000);return 0},C=async(J,B)=>{if(X().auth.push(`${n(z.minute())} sudo: ${J.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${B}`),!Z)Z=!0,J.err(`
We trust you have received the usual lecture from the local shrine maiden.
It usually boils down to these three things:

    #1) Respect the privacy of others.
    #2) Think before you type.
    #3) There is a donation box.

`),await J.io.sleep(500);return J.err(`${J.level.user} is not in the sudoers file.  ${u("This incident will be reported.")}
`),await J.io.sleep(700),J.err(F(`(In Gensokyo the word for "incident" is 異変. It has been.)
`)),z.report(),1},V=(J)=>{let B=J.toLowerCase().replace(/\/+$/,"").replace(/^.*\//,"").replace(/\s+/g,"-");if(!B)return;let Y=[...z.houses().filter((G)=>!G.up).map((G)=>({file:G.file,name:G.name,x:G.x,y:G.y-2})),...z.places(),...z.people().filter((G)=>G.here).map((G)=>({file:G.char,name:G.name,x:G.x,y:G.y-1}))];if(B==="me"||B==="here"){let G=z.at();return{name:"here",x:G.x+2,y:G.y}}if(B==="lake")return Y.find((G)=>G.file.includes("fairy-islet"))??Y.find((G)=>G.file.includes("lake"));return Y.find((G)=>G.file===B)??Y.find((G)=>G.file.includes(B)||G.name.toLowerCase().includes(B))},P=(J,B)=>J===1?"the glove is resting its fingers. Ask again in a moment":J===2?`${B}: Device or resource busy`:J===3?B==="you"?"you: indoors. The glove does not fit through the door":`${B}: indoors, and there is somebody in there with them`:J===4?`${B}: No space left on campus`:J===5?"there is enough of that going on already":`${B}: No answer`,H=async(J,B,Y)=>{if(/^\/dev\/null\/?$/.test(Y))return z.note("A long way off, somebody pats their stomach."),R(J,`${B[0].char}: returned by /dev/null. "Too much frill." -- Yuyuko`);if(/^\/(\.\.\.|gap)\/?$/.test(Y))return R(J,`${B[0].char}: the hand that does this comes from there. It is not going back early`);if(/^\/nether\/?$/.test(Y))return R(J,`${B[0].char}: cannot move across the border between life and death. Invalid cross-device link`);let G=V(Y);if(!G)return R(J,`cannot move '${B[0].char}' to '${Y}': No such place. There is a list in /campus`);let M=0;for(let N of B.slice(0,4)){let U=await z.haul(N,G.x,G.y);if(U!==0){M=R(J,P(U,N.char));continue}J.out(`${t("( )")} '${N.char}' -> '${G.name}'${F(N.char==="sakuya"?"   (she had already gone)":N.char==="meiling"?"   (without waking her)":N.char==="remilia"||N.char==="flandre"?"   (parasol included)":N.real?"   (sorry)":"")}
`),await J.io.sleep(350)}return B.length>4?R(J,"Argument list too long. It is only one hand"):M},D=(J)=>{let B=J.replace(/^-/,"").replace(/^SIG/i,"").toUpperCase(),Y=/^\d+$/.test(B)?Number(B):{HUP:1,INT:2,KILL:9,TERM:15,STOP:9}[B];return Y!==void 0&&Y>=1&&Y<=Lz.length?Y:B==="CONT"?-1:0},_={...Gz,...Object.fromEntries(Object.entries({emacs:"a fine operating system. It lacks only a border",gcc:"kcc, the Kappa Compiler Collection: warning: cucumber is used uninitialized. a.out was eaten",gdb:"there are 9 bugs in this program. Wriggle asks you to leave them alone",docker:"it is Suika in a gourd. Everything fits in there. Nothing that comes out works anywhere else",python:"Kanako says hello. Suwako says that hers is a frog",node:"a frog again. node_modules weighs more than the Moriya Shrine, which was also moved here whole",strace:"brk, brk, brk, kero, brk, kero. This process is a frog",nice:"Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)",dd:"0+1 records in. 0+1 records out. Prismriver Records takes a third",passwd:"Authentication token manipulation error. The token is a leaf. Mamizou!",lsof:"too many open files. Patchouli: that is called a library",traceroute:` 1  shrine  1.1 ms
 2  border  495 ms
 3  * * *  (eyes)
 4  * * *  (more eyes)
 5  shrine  1.1 ms`}).map(([J,B])=>[J,(Y)=>Y.out(`${B.startsWith(" ")?"":`${J}: `}${B}
`)])),help:(J)=>J.out([`${f("Gensokyo GNU/Kappa")}, and what it will do for you`,"",`  ${x("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,`  ${x("ps  top  who  w")}                    who is out there, and what they are up to`,`  ${x("chmod")}                              who may do what with a thing. See also: legs`,`  ${x("gap PLACE")}                          be there`,`  ${x("mv WHOEVER PLACE")}                   have somebody moved`,`  ${x("WHOEVER | WHOEVER")}                  bamboo, from the one to the other`,`  ${x("kill -l")}                            spell cards, and who may have one`,`  ${x("incidentctl")}                        what is wrong with Gensokyo today`,`  ${x("spell  danmaku  omikuji")}            the important ones`,`  ${x("borrow THING")}                       install it, the ordinary way`,`  ${x("man WHOEVER")}                        read about somebody instead of asking them`,"",F("Pipes, > files, $(...) and Tab all work. There is more. There is always more."),""].join(`
`)),man:(J)=>{let B=(J.args[J.args.length-1]??"").toLowerCase();if(!B)return R(J,"What manual page do you want? Patchouli has them all, and will not get up");if(B==="woman")return R(J,"No manual entry for woman. There has never been one for the other, either, not in this village");let Y=Mz[B];if(!Y)return R(J,`No manual entry for ${B}. It was borrowed`,16);let[G,...M]=Y.split(`
`);J.out(Y.startsWith("No manual")?`${Y}
`:`${B.toUpperCase()}(1)          Gensokyo Chronicle          ${B.toUpperCase()}(1)

NAME
  ${B} - ${G}
${M.join(`
`)}
`)},whatis:(J)=>J.out(`${J.args[0]??""}: ${(Mz[J.args[0]??""]??"nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split(`
`)[0]}
`),file:(J)=>{for(let B of J.args){let Y=J.sh.at(B,J.level);if(typeof Y==="string")return R(J,`${B}: cannot open (${Y})`);J.out(`${B}: ${Y.kind==="dir"?"directory":Y.kind==="dev"?"character special (they all are)":Y.prog?"ELF 64-bit LSB executable, kappa, dynamically licked, not stripped":/^#!/.test(w(Y))?"shell script, handwritten":Y.chmod?"ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)",Y.mode&73?"(running)":"(not executable)"):"text, probably somebody's"}
`)}J.out(F(`  -- appraised by Rinnosuke. How to use it is your problem.
`))},ps:(J)=>{let B=J.args.some((G)=>/[aefux]/.test(G)),Y=z.people().sort((G,M)=>G.pid-M.pid);J.out(B?`USER         PID  %CPU  TIME     COMMAND
`:`  PID TTY      WHO          DOING
`);for(let G of Y)J.out(B?`${G.char.padEnd(12)} ${String(G.pid).padStart(3)}  ${G.char==="cirno"?" 9.9":` ${G.pid%7/10}`.padEnd(4)}  0:0${G.pid%9}     ${G.doing}
`:`${String(G.pid).padStart(5)} ${G.pid===1?"gap  ":"ground"}${G.pid===1?" ":""}   ${G.char.padEnd(12)} ${G.doing}
`)},top:async(J)=>{let B=J.tty?40:1;for(let Y=0;Y<B;Y++){if(J.tty)J.io.clear();let G=z.people();J.out(`top - ${n(z.minute())} up since 1885, ${z.students().length} student(s), load average: 0.09, 0.09, 9.99
Mem: all of it (Akyuu)    Swap: Marisa's chalk circle

  PID USER         %CPU  %TEA  COMMAND
`);let M=(N)=>N.char==="cirno"?99.9:N.char==="meiling"?0:(N.pid*37+Y*13)%90/10;for(let N of[...G].sort((U,L)=>M(L)-M(U)).slice(0,12))J.out(`${String(N.pid).padStart(5)} ${N.char.padEnd(12)} ${M(N).toFixed(1).padStart(4)}  ${(N.pid*7%50/10).toFixed(1).padStart(4)}  ${N.doing}
`);if(Y<B-1)J.out(F(`
(Ctrl-C to leave them alone)
`)),await J.io.sleep(1500)}},who:(J)=>{let B=z.typing(),Y=B.length+1;[z.name(),...B].forEach((G,M)=>J.out(`${G.replace(/\s+/g,"_").padEnd(16)} tty${M+1}   ${n(z.minute())}
`)),J.out(`${" ".repeat(16)} tty${Y+1}   ${n(z.minute())}
`),J.out(F(`${Y} user${Y>1?"s":""}, ${Y+1} cursors
`)),z.haunt()},fsck:async(J)=>{if(J.level.user!=="root")return R(J,`/dev/ground: ${jz}
Tenshi: Ha ha ha ha.`);for(let B of["Pass 1: Checking inodes, grass and gravel","Pass 2: Checking that every path leads somewhere","Pass 3: Checking for celestials"])J.out(`${B}
`),await J.io.sleep(500);return z.mend(),J.out(`/dev/ground: ***** GROUND WAS MODIFIED *****
`),1},wall:(J)=>{let B=(J.args.join(" ")||(J.stdin??"")).replace(/\x1b\[\d+m/g,"").trim().slice(0,190);if(!B)return R(J,"say what? This one really is heard by everybody");return z.hail(B),J.out(F(`(said out loud)
`)),0},sl:async(J)=>{let B=J.io.cols(),Y=["   ________________   ________________ ","  | [] [] [] [] [] |_| [] [] [] [] [=]\\","  |  HAKUREI LINE  |_|   OUT OF USE  |=>","  '-(o)------(o)---'  '-(o)-----(o)---' "],G=Math.max(...Y.map((U)=>U.length)),M=!J.tty,N=Date.now();if(J.tty)for(let U=-G;U<B+2;U+=2*Math.max(1,Math.min(6,Math.round((Date.now()-N)/55)))){if(N=Date.now(),J.io.clear(),J.out(`${t("(eyes)")}

${Y.map((L)=>(U<0?L.slice(-U):" ".repeat(U)+L).slice(0,B)).map((L)=>f(L)).join(`
`)}
${F("=".repeat(B))}
`),!M&&U+G>=B)M=!0,z.train();await J.io.sleep(55)}J.out(F(`You meant ls.
`))},w:(J)=>J.run(["top"]),whoami:(J)=>J.out(J.level.user==="koishi"?`
`:`${J.level.user}
`),id:(J)=>J.out(`uid=${e[J.level.user]?.uid??9}(${J.level.user}) gid=9(baka) groups=9(baka)${J.level.user==="student"?",1885(barrier)":""}
`),hostname:(J)=>J.out(`kappa-tty
`),uname:(J)=>J.out(J.args.length>0?`Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa
`:`Genbu
`),uptime:(J)=>J.out(` ${n(z.minute())}  up since the barrier went up (1885),  ${z.students().length} user(s),  load average: tea, tea, sake
`),neofetch:(J)=>{let B=[`${u(`${J.level.user}@kappa-tty`)}`,"-----------------","OS: Gensokyo GNU/Kappa 9 (Imperishable)","Host: Kappa CRT, brass","Kernel: 3.14.9-cucumber","Uptime: since 1885","Shell: ksh (kappa)","WM: Yukari (floating)","CPU: Cirno Type-9 @ 9 Hz"];Sz.forEach((Y,G)=>J.out(`${u(Y)}  ${B[G]??""}
`))},date:(J)=>{let B=y(J.args,"s"),Y=B.val.get("s");if(Y===void 0)return J.out(`Day ${z.day()+1} of term, ${n(z.minute())} GST (Gensokyo Standard Tea)
`);if(J.level.user!=="root")return R(J,"cannot set date: Operation not permitted. Sakuya does the clocks");let G=/^(\d{1,2}):(\d{2})$/.exec(Y.trim());return z.sky(G?Number(G[1])%24*60+Number(G[2]):null),J.out(G?`The sky has been told. Nothing else has.
`:`The sky has its own time again. (Say it like this: date -s 23:00)
`),0},cal:(J)=>J.out(`      神無月 / Tenth Month
 Su Mo Tu We Th Fr Sa
  9  9  9  9  9  9  9
  9  9  9  9  9  9  9
     (printed by Cirno)
`),time:async(J)=>{let B=J.args.length>0?await J.run(J.args):0;return J.err(`
real    0m0.000s
user    0m0.000s
sys     0m0.000s   (Sakuya)
`),B},watch:async(J)=>{let B=J.args[0]==="-n"?J.args.slice(2):J.args;for(let Y=0;Y<60&&B.length>0;Y++)J.io.clear(),J.out(`${F(`Every 2s: ${B.join(" ")}`)}

`),await J.run(B),await J.io.sleep(2000)},df:(J)=>J.out(`Filesystem      Size  Used Avail Use%  Mounted on
/dev/ravine      9G   8G    1G   89%  /
/dev/hakugyoku   inf  inf     0  100%  /nether   (Yuyuko)
/dev/library     72P  71P  -9.4G  99%  /campus/misty-library   (Marisa)
/dev/gap           ?    ?     ?     ?  /...
`),du:(J)=>J.out(`${J.args.includes("-sh")?"9.0K":"9"}	${y(J.args).rest[0]??"."}
`),free:(J)=>J.out(`              total   used   free
Mem:         1.2 mm   all   none   (Akyuu remembers)
Spirits:       lots  some   more
Free tea:         -     -   at the shrine, if you bring it
`),mount:(J)=>{let[B,Y="/mnt"]=y(J.args).rest;if(!B)return J.out(`/dev/ravine on / type kappafs (rw,damp)
/dev/hakugyoku on /nether type netherfs (rw,noexec,nolife)
gap on /... type gapfs (yes)
`);if(J.level.user!=="root")return R(J,"only root can do that. The rest of us look at it");if(B!=="/dev/moon")return R(J,`${B}: not a block device, nor round, nor bright`);let G=J.sh.at(Y,J.level);if(typeof G==="string"||G.kind!=="dir"||typeof G.kids==="function")return R(J,`${Y}: mount point does not exist`);let M=r(G),N=(U,L)=>M.set(U,{kind:"file",mode:292,owner:"root",text:L});return N("rabbits",`one, pounding
another, listening
several, in the Garden of the Sun, on the *wrong* side
`),N("flag",z.moon()==="fake"?`(cardboard)
`:`(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)
`),N("princess.vacancy",`WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.
`),J.out(z.moon()==="fake"?`mount: warning: this moon is a forgery. Mounting it anyway.
`:`mount: /dev/moon is write-protected, mounting read-only. Mind the dust.
`),0},umount:(J)=>{let B=J.sh.at("/mnt",J.level);if(J.level.user!=="root")return R(J,"Operation not permitted");if(J.args[0]==="/")return R(J,"/: target is busy. We are all standing on it");if(typeof B!=="string")r(B).clear();return 0},dmesg:(J)=>J.out(["[    0.000000] Border established (博麗大結界)","[    0.000009] CPU0: Cirno Type-9. She says that she is all of them","[    1.300000] cucumber: 9 found, 8 online","[   19.980000] mist: scarlet, resolved","[   20.030000] spring: missing, found, petals in the fan","[   20.040000] moon: checksum mismatch, using it anyway","[  495.000000] basement: thump","[  495.100000] basement: thump",`[ ${String(z.day()*16)}.090000] legs: kourindou: 2 found (firmware from 1926)`,""].join(`
`)),crontab:(J)=>{if(J.args.includes("-l"))return J.run(["cat","/etc/crontab"]);return R(J,"Keine keeps the timetable. You may look at it with -l")},curl:(J)=>{let B=(J.args.find((Y)=>!Y.startsWith("-"))??"").replace(/^https?:\/\//,"").split("/")[0];if(!B)return R(J,"try 'curl bunbunmaru'");if(/^(bunbun|aya|news)/.test(B))return J.run(["cat","/var/log/bunbunmaru.log"]);if(/^(localhost|kappa|127)/.test(B))return J.out(`<html><body><marquee>UNDER THE STREAM</marquee></body></html>
`);if(/^(shrine|hakurei)/.test(B))return J.out(`HTTP/1.1 402 Payment Required
Content-Type: tea
`);return R(J,`(7) Failed to connect to ${B}: it is on the other side of the border`,7)},dig:(J)=>J.out(`;; ANSWER SECTION:
${J.args[0]??"here"}.   9   IN   HOLE   1.2 m deep, freshly swept
;; SERVER: tewi#53
`),ping:async(J)=>{let B=J.args.find((N)=>!/^-|^\d+$/.test(N))??"gensokyo",Y=B.toLowerCase(),G=z.people().find((N)=>N.char===Y);if(Y==="outside")return R(J,"outside: Destination Host Unreachable, by design");if(Y==="koishi")return R(J,"koishi: 9 packets received, 0 packets transmitted");J.out(`PING ${B} (${G?.here?`${Math.round(G.x)}.${Math.round(G.y)}`:"0.0.0.9"}) 9(99) bytes of danmaku.
`);let M=Number(y(J.args,"c").val.get("c")??4);for(let N=1;N<=Math.min(99,M);N++){await J.io.sleep(J.tty?620:0);let U=G?.here?Math.hypot(G.x-z.at().x,G.y-z.at().y):9;J.out(Y==="sakuya"?`reply from sakuya: seq=${N} time=-3 ms (she knew)
`:Y==="eirin"?`reply from eirin: seq=${N} time=${U.toFixed(1)} ms, and have you slept?
`:Y==="yuyuko"?`seq=${N}: packet eaten
`:Y==="cirno"?`reply from cirno: seq=9 time=9 ms
`:`${G?64:9} bytes from ${B}: seq=${N} time=${U.toFixed(1)} ms${G&&N===2?`  (${G.doing})`:""}
`)}return 0},ssh:async(J)=>{let B=(J.args.find((Y)=>!Y.startsWith("-"))??"").replace(/^\w+@/,"");if(!B)return R(J,"to where? Known hosts: shrine, basement, moon, outside");if(B==="basement"||B==="4.9.5.0")return A(J);if(B==="moon")return R(J,"Permission denied (publickey,pestle,royal-decree)",255);if(B==="outside"){J.err(`The authenticity of host 'outside' can't be established.
`);let Y=await J.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");return J.err(Y==="tea"?`A cup appears on the desk. It is hot. There is nobody here.
`:`Connection closed by yukari. She would miss you.
`),Y==="tea"?0:255}return R(J,`${B}: Connection refused. The bamboo moved`,255)},nc:(J)=>{let B=J.args.filter((Y)=>!Y.startsWith("-")).pop();if(B==="495")return A(J);if(B==="9")return J.out(`ATAI WA SAIKYOU NE!!
`);if(B==="80")return J.run(["curl","bunbunmaru"]);return R(J,`connect to port ${B??"?"}: Connection refused, politely`)},nmap:async(J)=>{J.out(`Starting Nazrin 9.99 ( she uses two bent rods )
`),await J.io.sleep(900),J.out(`PORT      STATE     SERVICE
9/tcp     open      strongest
22/tcp    open      ssh
80/tcp    open      bunbunmaru
495/tcp   filtered  (somebody is humming)
1885/tcp  closed    border
`)},john:async(J)=>{let B=o(J,J.args.length>0?J.args:["/etc/shadow"]);if(B===null)return 1;let Y=J.sh.read("/usr/share/dict/words",J.level);if(Y instanceof Error)return R(J,"no wordlist");J.out(`Loaded ${b(B).length} password hashes. Kosuzu is reading the dictionary aloud.
`);let G=0;for(let M of b(B)){let[N,U]=M.split(":"),L=b(Y).find((T)=>U===`$9$${Wz(T)}`);if(!L)continue;G++,await J.io.sleep(500),J.out(`${L.padEnd(16)} (${N})
`)}return J.out(`${G} cracked. root: the hash is seventeen characters long, and insists on it.
`),0},chmod:(J)=>{let B={rest:J.args.filter((N)=>N!=="-R"&&N!=="-v")},[Y,...G]=B.rest;if(!Y||G.length===0)return R(J,"who may do what, and with which file? For example: chmod +x something-old");let M=0;for(let N of G){let U=J.sh.at(N,J.level);if(typeof U==="string"){M=R(J,`cannot access '${N}': ${U}`);continue}if(U.owner!==J.level.user&&J.level.user!=="root"){M=R(J,`changing permissions of '${N}': Operation not permitted`);continue}let L=Bz(U.mode,Y);if(L===null)return R(J,`invalid mode: '${Y}'`);if(U.chmod){let T=U.chmod(L);if(T)M=R(J,`${N}: ${T}`);else if(J.tty&&(L&73)!==0&&!(U.mode&73))J.out(F(`(something outside has just stretched its knees)
`))}else if(typeof J.sh.at(Zz(h(J.level.cwd,N)),J.level)!=="string"&&h(J.level.cwd,N).startsWith("/campus")&&L&73&&U.kind==="dir"&&J.level.user==="root")M=R(J,`${N}: it has no legs. You have checked, haven't you`);else U.mode=L}return M},sudo:async(J)=>{let B=J.args,Y=J.level.user,G=B.join(" ");if(B.length===0)return R(J,"usage: sudo COMMAND, if you must. sudo -l, if you are careful");let M={user:"root",cwd:J.level.cwd,env:new Map(J.level.env)},N=()=>["-i","-s","su","sh","bash","zsh"].includes(B[0])&&B.length===1?$(J,"root",B[0]==="-i"):J.run(B[0]==="-u"?B.slice(2):B,M);if(Y==="root")return N();if(B[0]==="-l")return J.out(Y==="student"?`User student may run the following commands on kappa-tty:
    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`:Y==="nitori"?`User nitori may run the following commands on kappa-tty:
    (ALL) ALL
`:Y==="cirno"?`User cirno may run the following commands on kappa-tty:
    (ALL) ICE
`:`Sorry, user ${Y} may not run sudo on kappa-tty.
`),0;if(Y==="student"&&B.length===2&&(B[0]==="less"||B[0]==="/bin/less")&&B[1]==="/var/log/bunbunmaru.log")return J.run(["/bin/less",B[1]],M);if(Y==="nitori"){if(await J.io.ask("[sudo] password for nitori: ",!0)!==e.nitori.pass)return R(J,"1 incorrect password attempt. The arm that types it extends");return N()}if(Y==="cirno")return R(J,"the sudoers file is frozen. Who could have done that");return C(J,G)},su:async(J)=>{let B=y(J.args),Y=B.rest[0]??"root",G=e[Y];if(!G)return R(J,`user ${Y} does not exist, or is very good at it`);if(J.level.user!=="root"&&G.pass!==""){let M=await J.io.ask("Password: ",!0);if(await J.io.sleep(400),G.pass===null||M!==G.pass)return R(J,Y==="root"?"Authentication failure. (She is asleep, and it is a very long password.)":"Authentication failure")}return $(J,Y,J.args.includes("-"))},sh:async(J)=>{for(let B of J.level.env.values()){let Y=/^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(B);if(Y)await J.script(Y[1])}if(J.args[0]==="-c")return J.script(J.args[1]??"");if(J.args[0]&&!J.args[0].startsWith("-")){let B=J.sh.read(J.args[0],J.level);return B instanceof Error?R(J,`${J.args[0]}: ${B.message}`,127):J.script(B)}if(J.stdin!==null)return J.script(J.stdin);return $(J,J.level.user)},less:async(J)=>{let B=o(J,y(J.args).rest);if(B===null)return 1;if(!J.tty)return void J.out(B);let Y=b(B),G=0;for(;;){J.out(Y.slice(G,G+18).map((U)=>`${U}
`).join("")),G=Math.min(Y.length,G+18);let M=await J.io.ask(G>=Y.length?"\x1B[7m(END)\x1B[0m ":"\x1B[7m:\x1B[0m");if(M===null||/^:?q/i.test(M.trim()))return 0;let N=/^:?!\s*(.*)$/.exec(M.trim());if(N){let U=J.sh.levels.length;if(await J.script(N[1]||"sh"),J.sh.levels.length>U)return 0}else if(M.startsWith("/")){let U=Y.findIndex((L,T)=>T>=G&&L.includes(M.slice(1)));if(U<0)J.out(`Pattern not found
`);else G=U}else if(M.trim()==="g")G=0;else if(M.trim()==="h")J.out(F(`Enter: more.  /word: look for it.  q: enough.
`));if(G>=Y.length)G=Math.max(0,Y.length-1)}},vi:async(J)=>{let B=J.args.find((U)=>!U.startsWith("-")),Y=B?J.sh.read(B,J.level):"",G=Y instanceof Error?[]:b(Y);K++,J.out(`${G.map((U)=>`${U}
`).join("")}${F(`~
~
~
`)}${F(`"${B??""}" ${Y instanceof Error?"[New]":`${G.length}L`}   -- type to add lines, and leave the way one leaves --`)}
`);let M=0,N=!1;for(;;){let U=await J.io.ask("");if(U===null)return 0;let L=/^:(\S*)\s*(.*)$/.exec(U);if(!L){if(/^(q|quit|exit|help|\?|esc|\^c)$/i.test(U.trim())){J.out(F(["Kaguya: That is what I tried first.","Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.","Kaguya: Mokou got out once. She burned it down.","Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3,M++)])+`
`);continue}G.push(U),N=!0;continue}let T=L[1];if(T.startsWith("!")){let S=J.sh.levels.length;if(await J.script(`${T.slice(1)} ${L[2]}`.trim()||"sh"),J.sh.levels.length>S)return 0;continue}if(/^(w|wq|x|wq!|w!)$/.test(T)){let S=L[2]||B,s=S?J.sh.write(S,G.map((Qz)=>`${Qz}
`).join(""),!1,J.level):"No file name";if(J.out(s?`${u(s)}
`:`"${S}" ${G.length}L written
`),N&&=Boolean(s),!s&&T!=="w"&&T!=="w!")return 0}else if(T==="q"&&N)J.out(`${u("No write since last change (add ! to override)")}
`);else if(T==="q"||T==="q!"){if(K===1)J.out(F(`Kaguya: …You simply *left*?
`));return 0}else if(T==="%d")G.length=0;else if(/^\d+d$/.test(T))G.splice(parseInt(T,10)-1,1);else J.out(`${u(`Not an editor command: ${T}`)}
`)}},rm:async(J)=>{let B=y(J.args),Y=B.has.has("r")||B.has.has("R");if(B.rest.length===0)return R(J,"missing operand. Flandre: is there really nothing?");let G=0;for(let M of B.rest){let N=h(J.level.cwd,M),U=p(J.sh.root,N,J.level.user);if(N==="/"){if(!Y)return R(J,"cannot remove '/': Is a directory");if(!B.has.has("no-preserve-root"))return R(J,"it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");return J.level.user==="root"?q(J):R(J,`cannot remove '/': ${jz}
Flandre: Aww. Come back when you are somebody`)}if(typeof U==="string"){if(!B.has.has("f"))G=R(J,`cannot remove '${M}': ${U}`);continue}if(U.kind==="dir"&&!Y){G=R(J,`cannot remove '${M}': Is a directory`);continue}let L=N.startsWith("/nether/")?"it is dead already":J.sh.put(N,null,J.level);if(L){G=R(J,`cannot remove '${M}': ${L}`);continue}if(X().nether.set(m(N),U),X().nether.size>60)X().nether.delete(X().nether.keys().next().value)}return G},mv:async(J)=>{let B=y(J.args),Y=B.rest.pop();if(!Y||B.rest.length===0)return R(J,"what, and where to?");let G=B.rest.map((M)=>typeof J.sh.at(M,J.level)==="string"||/^\/campus\/[^/]+\/[a-z]+$/.test(M)?z.who(m(M)):null);if(G.every((M)=>M!==null))return H(J,G,Y);for(let M of B.rest){let N=h(J.level.cwd,M),U=p(J.sh.root,N,J.level.user);if(typeof U==="string")return R(J,`cannot stat '${M}': ${U}`);if(h(J.level.cwd,Y)==="/dev/null"){z.note("A long way off, somebody pats their stomach."),J.sh.put(N,null,J.level);continue}let L=J.sh.at(Y,J.level),T=h(J.level.cwd,typeof L!=="string"&&L.kind==="dir"?`${Y}/${m(N)}`:Y);if(T.startsWith(`${N}/`))return R(J,`cannot move '${M}' to a subdirectory of itself. Suika can, but you are not Suika`);let S=J.sh.put(N,null,J.level);if(S)return R(J,`cannot move '${M}': ${S}${N.startsWith("/campus")?". They would notice":""}`);let s=J.sh.put(T,U,J.level);if(s)return J.sh.put(N,U,J.level),R(J,`cannot move '${M}' to '${Y}': ${s}`)}return 0},kill:async(J)=>{let B=J.args;if(B.includes("-l"))return J.out(Lz.map((L,T)=>`${String(T+1).padStart(2)}) ${L}`.padEnd(22)+(T%3===2?`
`:"")).join(""));let Y=B.find((L)=>L.startsWith("-"))??"-15",G=Y==="-s"?`-${B[B.indexOf("-s")+1]??""}`:Y,M=D(G),N=B.filter((L,T)=>!L.startsWith("-")&&B[T-1]!=="-s");if(N.length===0)return R(J,"kill whom? kill -l lists the spell cards");if(M===0)return R(J,`${G.slice(1)}: no such spell card. kill -l has the list`);let U=0;for(let L of N.slice(0,4)){let T=z.people().find((Qz)=>String(Qz.pid)===L)?.char??L;if(L==="1"||T==="yukari"){U=R(J,"(1) - yukari sleeps through it. She sleeps through most things");continue}let S=z.who(T);if(!S){U=R(J,`(${L}) - No such person. Not in this life, anyway`);continue}if(M<0){J.out(S.char==="meiling"?`meiling: was awake the whole time, she says
`:`${S.char}: carries on, as before
`);continue}if(S.char==="yuyuko"){U=R(J,"yuyuko: a little late for that");continue}let s=await z.signal(S,M);if(s!==0){U=R(J,P(s,S.char));continue}if(J.out(`${f(Lz[M-1])} -> ${S.char}
`),M===9&&S.char==="cirno")J.out(`${c("Cirno:")} That is MY number!
`);else if(M===9)J.out(`${c("Cirno:")} You called? I am number nine!
`);else if(S.char==="mokou"||S.char==="kaguya")await J.io.sleep(700),J.out(`[1]+  Killed      ${S.char}
[1]+  Running     ${S.char}   ${F("(ps: she has a new number)")}
`);else if(S.to===0)J.out(F(`(you did ask)
`));await J.io.sleep(250)}return U},gap:(J)=>{let B=J.args.join(" ");if(!B)return R(J,"where to? The names are in /campus");let Y=V(B);if(!Y)return R(J,`${B}: the gap opens on a coat cupboard. It is not there`);if(!z.gap(Math.round(Y.x),Math.round(Y.y)))return R(J,"one has to be out of doors for this, on one's own two feet");return J.out(`${t("( )")} ${Y.name}. Something with a parasol waves.
`),0},spell:async(J)=>{let B=J.args.join(" ")||["Fantasy Seal","Master Spark","Perfect Freeze","Killing Doll","Scarlet Gensokyo"][Math.floor(Math.random()*5)];for(let Y=1;Y<=7;Y++)J.out(`${" ".repeat(18-Y*2)}${[u,f,x,c,t][Y%5]("* ".repeat(Y*2))}
`),await J.io.sleep(70);if(J.out(`   ${f(`Spell Card declared: "${B}"`)}
`),z.room()==="outside")z.fireworks(B.length)},danmaku:async(J)=>{let B=Math.min(56,J.io.cols()),Y=["*","o",".","+"],G=[u,c,x,f,t];for(let M=0;M<160;M++){let N=Array.from({length:B},()=>" ");for(let U=0;U<6;U++){let L=Math.round(B/2+Math.sin(M*0.16+U*1.05)*(B/2-2)*Math.abs(Math.sin(M*0.045+U)));N[Math.max(0,Math.min(B-1,L))]=G[U%5](Y[(U+M)%4])}J.out(`${N.join("")}
`),await J.io.sleep(55)}J.out(`Stage clear. Graze: 0. You were not even moving.
`)},omikuji:(J)=>J.out(`${Yz[(z.day()*7+z.name().length)%7]}
`),fortune:(J)=>J.out(`${Yz[Math.floor(Math.random()*Yz.length)]}
`),cowsay:(J)=>{let B=(J.args.join(" ")||J.stdin?.trim()||"Not a cow.").slice(0,200),Y=B.match(/.{1,36}(\s|$)|.{1,36}/g)??[B],G=Math.max(...Y.map((M)=>M.trim().length));J.out(` ${"_".repeat(G+2)}
${Y.map((M)=>`< ${M.trim().padEnd(G)} >
`).join("")} ${"-".repeat(G+2)}
    \\   (\\ (\\
     \\  ( -.-)    ${F("(Tewi. The cow is on leave.)")}
        o_(")(")
`)},borrow:async(J)=>{let B=J.args.filter((Y)=>Y!=="install"&&!Y.startsWith("-"))[0];if(!B)return R(J,"borrow what? She never asks that, either");J.out(`Reading catalogue lists... ${F("(Patchouli's)")}
Building excuses... Done
The following things will be borrowed:
  ${B} ${B}-common lib${B}9 three-mushrooms
`);for(let Y=1;Y<=10;Y++)J.out(`${f("=".repeat(Y*3))}> ${Y*10}%
`),await J.io.sleep(110);J.out(`Unpacking ${B} ... through the window, ze.
${B} is already the newest version. Patchouli has noticed.
It will be returned when you die.
`)},apt:(J)=>J.args.includes("moo")?J.run(["cowsay","Have you mooed today? I have not."]):J.run(["borrow",...J.args.filter((B)=>!["install","update","upgrade","-S","-Syu"].includes(B))]),incidentctl:(J)=>{let[B="list",Y=""]=y(J.args).rest,G=Y.replace(/\.(service|incident)$/,""),M=z.minute(),N=M>=1080||M<300,U=z.houses().find((T)=>T.up),L={"scarlet-mist":[!1,"resolved by reimu. She left a window open"],"stolen-spring":[z.white(),z.white()?"it is white out there. Somebody has the petals":"spring is where it was left"],"imperishable-night":[z.moon()==="fake"&&N,z.moon()==="fake"?"tonight's moon is a forgery":"the moon checks out"],"walking-house":[Boolean(U),U?`${U.name}, ${U.x},${U.y}, still walking`:"all buildings are pretending to be buildings"],time:[!0,"sakuya, pid 0, taking 0.000 s"],tea:[!0,"reimu. Restart=always"]};if(B==="list"||B==="status"){let T=Object.entries(L).filter(([S])=>!G||S===G);if(T.length===0)return R(J,`Unit ${G}.incident could not be found. Give it a week`,4);for(let[S,[s,Qz]]of T)J.out(`${s?u("*"):F("o")} ${`${S}.incident`.padEnd(28)} ${s?u("active"):F("resolved")}  ${Qz}
`);return 0}if(!L[G])return R(J,`Failed to ${B} ${G||"nothing"}: not an incident yet`,5);if(J.level.user!=="root")return R(J,`Failed to ${B} ${G}.incident: Access denied. There is a shrine for that`,4);if(G==="time"&&B==="stop")z.stopTime(),J.out(`time.incident: stopped. Sakuya would like her watch back in a moment.
`);else if(G==="tea")return R(J,"Failed to stop tea.incident: Unit is load-bearing");else J.out(`${G}.incident: ${B} requested. Gensokyo will get round to it.
`);return 0},reboot:async(J)=>{if(J.level.user!=="root")return R(J,"must be superuser. The off switch is on the inside, with a kappa");J.io.cursor(!1),J.io.clear();for(let[B,Y]of[["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering",600],["Memory test: 640 cucumbers OK",500],["Detecting border ......... found",600],["Detecting common sense ... not found (this is normal here)",700],["Booting from /dev/ravine",500],["fsck: 1 thing was somewhere it should not be. It was you.",800]])J.io.out(`${B}
`),await J.io.sleep(Y);z.shake();while(J.sh.pop());return J.io.cursor(!0),0},shutdown:async(J)=>{if(J.level.user!=="root")return R(J,"Operation not permitted. Gensokyo is open all night");return J.out(`The system is going down for tea NOW!
`),await J.io.sleep(900),z.sky(120),J.out("(It has got dark out there. `date -s now` puts it back.)\n"),0},bc:(J)=>{for(let B of b(J.stdin??""))J.out(`${W(J,B)}
`);if(J.stdin===null)return R(J,"Cirno does the sums here. Pipe her one")},expr:(J)=>J.out(`${W(J,J.args.join(" "))}
`),factor:(J)=>{for(let B of J.args){let Y=Math.min(1000000000000,Math.floor(Number(B))||0),G=[];for(let M=2;M*M<=Y;M++)while(Y%M===0)G.push(M),Y/=M;if(Y>1)G.push(Y);J.out(`${B}: ${B==="9"?"9   (it is already perfect)":G.join(" ")}
`)}},yes:async(J)=>{for(let B=0;;B++)if(J.out(`${J.args.join(" ")||(J.tty&&B>60?"yes, Lady Remilia":"y")}
`),J.tty)await J.io.sleep(25)},make:(J)=>{let B=J.args.join(" ");if(B==="love")return J.out(`Love Sign: "Master Spark"
`);if(B==="tea")return J.out(`make: 'tea' is up to date. It always is.
`);if(B.startsWith("me a sandwich"))return J.level.user==="root"?J.out(`Okay.
`):R(J,"What? Make it yourself");return R(J,`*** No rule to make target '${B||"all"}'. Alice: it takes seven at least.  Stop.`,2)},git:(J)=>{let B=J.args[0],Y={log:`${f("commit 1885caf")}
Author: Yukari
    Put border around everything. No tests

${f("commit 0901bee")}
Author: Akyuu (ninth time)
    Write it all down again

${f("commit 9999999")}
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
`};if(!B||!Y[B])return R(J,`'${B??""}' is not a git command. It may be a spell card`);J.out(Y[B])},clear:(J)=>J.io.clear(),env:(J)=>{let B=J.args.findIndex((M)=>!/^\w+=/.test(M)),Y=B<0?J.args:J.args.slice(0,B),G=new Map(J.level.env);for(let M of Y)G.set(M.slice(0,M.indexOf("=")),M.slice(M.indexOf("=")+1));if(B>=0)return J.run(J.args.slice(B),{...J.level,env:G});J.out([...G].map(([M,N])=>`${M}=${N}
`).join(""))},which:(J)=>{let B=0;for(let Y of J.args){let G=J.sh.which(Y,J.level);if(typeof G==="string")B=R(J,`no ${Y} in (${J.level.env.get("PATH")??""})`);else J.out(`${G.path}
`)}return B}};function W(J,B){try{let Y=Number(J.sh.sum(B,J.level));return Y===9?"9":Y<9&&Y>=0&&/[+]/.test(B)?"9":`${Y}   ${F("(Keine did this one. Cirno says 9)")}`}catch{return"9"}}async function A(J){J.out(`Trying 4.9.5.0...
Connected to basement.
Escape character is that you cannot.

`),await J.io.sleep(900);for(let B of["Oh! A person! Are you big or small? ","Do you break? ","Pick one. Left hand or right hand? "]){let Y=await J.io.ask(u(B));if(Y===null)return 0;await J.io.sleep(500),J.out(u(/^(no|n|small|left)/i.test(Y.trim())?`Hee hee. That is what the bear said.
`:`Really? Let's find out!
`)),await J.io.sleep(500)}return J.out(u(`きゅっとして……
`)),await J.io.sleep(1100),J.out(u(`どかーん。
`)),z.shake(),J.out(`Connection closed by foreign host. The foreign host is laughing.
`),1}async function q(J){J.out(u(`Flandre: Really?! ALL of it?! Thank you!!
`)),await J.io.sleep(900),z.unmake(!0),J.io.cursor(!1);try{let B=[...z.places().map((Y)=>`/campus/${Y.file}`),"/shrine/tea","/lake/water","/sky/up","/moon/both","/you/hat","/","."];for(let Y of B)J.out(`removed '${Y}'
`),await J.io.sleep(130);await J.io.sleep(2600),J.out(`

   …

`),await J.io.sleep(1600),J.out(`${x("Keine:")} None of that ever happened. I have just had it for lunch.
`)}finally{z.unmake(!1),J.io.cursor(!0)}return 0}let O=0,k={cd:async(J)=>{let B=J.args[0]==="-"?J.level.env.get("OLDPWD")??J.level.cwd:J.args[0]??Ez(J.level.user),Y=h(J.level.cwd,B);if(J.level.cwd==="/"&&/^\.\.(\/\.\.)*\/?$/.test(B)){if(O++,O===1)return R(J,"..: there is nothing above /. Please do not look");if(O===2)return R(J,"..: there is nothing above /, and it has asked who you are");J.out(t(`A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.
`)),J.io.cursor(!1);try{await J.io.sleep(9000)}finally{J.io.cursor(!0)}return O=0,J.out(t(`Yukari: There. Down is that way.
`)),1}let G=p(J.sh.root,Y,J.level.user);if(typeof G==="string")return R(J,`${B}: ${G}`);if(G.kind!=="dir")return R(J,`${B}: Not a directory${G.chmod?". It has a door, but that is outside":""}`);if(!v(G,J.level.user,1))return R(J,`${B}: ${jz}`);return J.level.env.set("OLDPWD",J.level.cwd),J.level.cwd=Y,0},export:(J)=>{for(let B of J.args)if(B.includes("="))J.level.env.set(B.slice(0,B.indexOf("=")),B.slice(B.indexOf("=")+1))},unset:(J)=>void J.args.forEach((B)=>J.level.env.delete(B)),set:(J)=>J.out([...J.level.env].map(([B,Y])=>`${B}=${Y}
`).join("")),history:(J)=>{if(J.args[0]==="-c")return R(J,"Keine: No. I have only just had breakfast");J.sh.history.forEach((B,Y)=>J.out(`${String(Y+1).padStart(4)}  ${B}
`))},exit:(J)=>{if(!J.sh.pop())J.io.shut();return Number(J.args[0])||0},logout:(J)=>k.exit(J),source:(J)=>{let B=J.sh.read(J.args[0]??"",J.level);return B instanceof Error?R(J,`${J.args[0]??""}: ${B.message}`):J.script(B)},".":(J)=>k.source(J),":":()=>0,type:(J)=>{let B=J.args[0]??"",Y=J.sh.which(B,J.level);J.out(k[B]?`${B} is a shell builtin
`:typeof Y==="string"?`${B}: not found
`:`${B} is ${Y.path}
`)},alias:(J)=>J.out(`alias yakumo-ran='shikigami'
alias hourai='ningyou'
`),jobs:(J)=>J.out(`[1]+  Stopped    meiling
`),fg:(J)=>J.out(`meiling
zzz
`),"[":Gz["["],test:Gz.test},d=new Map(Object.entries(_).filter(([J])=>J!=="["&&J!=="test"));for(let[J,B]of Object.entries(k))d.set(`:${J}`,B);return d.set("|",async(J)=>{let B=J.args.map((Y)=>z.who(Y));if(!B.every((Y)=>Y!==null))return;for(let Y=0;Y+1<B.length&&Y<3;Y++){let[G,M]=[B[Y],B[Y+1]];if(G.to===M.to)return R({...J,name:"sh"},`${G.char}: input file is output file. She would only meet herself`);let N=await z.pipe(G,M);if(N!==0)return R({...J,name:"sh"},P(N,`${G.char} | ${M.char}`));J.out(`${x("=(O)")} ${G.char} ${x("====")} ${M.char}
`),await J.io.sleep(400)}return J.out(F(`(bamboo, open at both ends. Anybody may use it while it lasts)
`)),0}),d.set(":(",async(J)=>{let B=await z.fork();if(B!==0)return R({...J,name:"sh"},B===5?"fork: she is still picking herself up":`fork: ${P(B,"you")}`);for(let Y=1;Y<=64;Y*=2)J.out(`sh: fork: ${Y} Suika${Y>1?"s":""}
`),await J.io.sleep(700);J.out(`${f("Suika:")} hic. Which one of me asked?
sh: fork: retry: Resource temporarily drunk
`)}),d.set("?",(J)=>{let B=J.name,Y=z.people().find((N)=>N.char===B),G=z.who(B);if(G&&J.stdin?.trim())return z.mutter(G,J.stdin.replace(/\x1b\[\d+m/g,"").trim()),0;if(Y)return R(J,`is a person, and is ${Y.doing}. See ps`,127);let M=[...d.keys()].map((N)=>N.replace(/^:/,"")).find((N)=>N.length>2&&N!==B&&([...N].sort().join("")===[...B].sort().join("")||Math.abs(N.length-B.length)<=1&&az(N,B)));return J.err(`${B}: command not found${M?`. Did you mean '${M}'?`:["",". Marisa has it",". Have you tried asking nicely?",". It may be the seventh page of something"][B.length%4]}
`),127}),d}function az(z,X){let Z=0,Q=0,K=0;while(Z<z.length&&Q<X.length){if(z[Z]===X[Q]){Z++,Q++;continue}if(++K>1)return!1;if(z.length>=X.length)Z++;if(X.length>=z.length)Q++}return K+(z.length-Z)+(X.length-Q)<=1}class l extends Error{}var oz=["2>&1","2>>","&>",">>","&&","||","2>","|",";","&",">","<","(",")",`
`];function tz(z){let X=[],Z=null,Q=($,C,V)=>{Z??=[];let P=Z[Z.length-1];if(P&&P.quoted===C&&P.live===V)P.text+=$;else Z.push({text:$,quoted:C,live:V})},K=()=>{if(Z)X.push({word:Z});Z=null};for(let $=0;$<z.length;){let C=z[$];if(C===" "||C==="\t"){K(),$++;continue}if(C==="#"&&!Z){while($<z.length&&z[$]!==`
`)$++;continue}if(C==="\\"){if(z[$+1]!==`
`)Q(z[$+1]??"",!0,!1);$+=2;continue}if(C==="'"){let P=z.indexOf("'",$+1);if(P<0)throw new l("unexpected EOF while looking for matching `''");Q(z.slice($+1,P),!0,!1),$=P+1;continue}if(C==='"'){let P="";$++,Q("",!0,!0);while($<z.length&&z[$]!=='"')if(z[$]==="\\"&&'"\\$`'.includes(z[$+1]??" "))Q(P,!0,!0),P="",Q(z[$+1],!0,!1),$+=2;else if(z[$]==="$"&&z[$+1]==="("){let H=kz(z,$+1);P+=z.slice($,H+1),$=H+1}else P+=z[$++];if($>=z.length)throw new l("unexpected EOF while looking for matching `\"'");Q(P,!0,!0),$++;continue}if(C==="$"&&z[$+1]==="("){let P=kz(z,$+1);Q(z.slice($,P+1),!1,!0),$=P+1;continue}if(C==="`"){let P=z.indexOf("`",$+1);if(P<0)throw new l("unexpected EOF while looking for matching ``'");Q(`$(${z.slice($+1,P)})`,!1,!0),$=P+1;continue}let V=oz.find((P)=>z.startsWith(P,$)&&!(P.startsWith("2")&&Z));if(V){K(),X.push({op:V}),$+=V.length;continue}Q(C,!1,!0),$++}return K(),X}function kz(z,X){let Z=0;for(let Q=X;Q<z.length;Q++)if(z[Q]==="(")Z++;else if(z[Q]===")"&&--Z===0)return Q;throw new l("unexpected EOF while looking for matching `)'")}var zz=(z)=>z&&("word"in z)&&z.word.length===1&&!z.word[0].quoted?z.word[0].text:null;function hz(z){let X=tz(z),Z=0,Q=()=>X[Z]&&("op"in X[Z])?X[Z].op:null,K=()=>{let _=X[Z];return new l(`syntax error near unexpected token \`${!_?"newline":("op"in _)?_.op===`
`?"newline":_.op:_.word.map((W)=>W.text).join("")}'`)},$=(_)=>{if(zz(X[Z])!==_)throw K();Z++},C=()=>{while(Q()===`
`||Q()===";")Z++};function V(_){let W=[];while(Q()===`
`)Z++;while(Z<X.length&&Q()!==")"&&!_.includes(zz(X[Z])??"")){let A=P(),q=Q();if(q==="&&"||q==="||"||q===";"||q==="&"||q===`
`)if(Z++,W.push({node:A,then:q===`
`?";":q}),q==="&&"||q==="||")while(Q()===`
`)Z++;else while(Q()===`
`)Z++;else{W.push({node:A,then:";"});break}}return{t:"list",items:W}}function P(){let _=!1;if(zz(X[Z])==="!")_=!0,Z++;let W=[D()];while(Q()==="|"){Z++;while(Q()===`
`)Z++;W.push(D())}return W.length===1&&!_?W[0]:{t:"pipe",parts:W,not:_}}function H(..._){C();let W=V(_);if(W.items.length===0)throw K();return W}function D(){let _=zz(X[Z]);if(Q()==="("){Z++;let q=V([]);if(Q()!==")")throw K();return Z++,{t:"sub",body:q}}if(_==="{"){Z++;let q=H("}");return $("}"),q}if(_==="for"){Z++;let q=zz(X[Z++])??"";if(!/^\w+$/.test(q))throw new l("syntax error: bad for loop variable");let O=[];if(zz(X[Z])==="in"){Z++;while(X[Z]&&"word"in X[Z])O.push(X[Z++].word)}C(),$("do");let k=H("done");return $("done"),{t:"for",name:q,words:O,body:k}}if(_==="while"||_==="until"){Z++;let q=H("do");$("do");let O=H("done");return $("done"),{t:"while",test:q,until:_==="until",body:O}}if(_==="if"||_==="elif"){Z++;let q=H("then");$("then");let O=H("else","elif","fi"),k=null;if(zz(X[Z])==="elif")return{t:"if",test:q,yes:O,no:D()};if(zz(X[Z])==="else")Z++,k=H("fi");return $("fi"),{t:"if",test:q,yes:O,no:k}}let W=[],A=[];for(;Z<X.length;){let q=X[Z];if("word"in q){W.push(q.word),Z++;continue}if(q.op==="2>&1"){A.push({op:"2>&1",to:[]}),Z++;continue}if(q.op!==">"&&q.op!==">>"&&q.op!=="<"&&q.op!=="2>"&&q.op!=="2>>"&&q.op!=="&>")break;let O=X[Z+1];if(!O||!("word"in O))throw Z++,K();A.push({op:q.op,to:O.word}),Z+=2}if(W.length+A.length===0)throw K();return{t:"cmd",words:W,redirects:A}}let E=V([]);if(Z<X.length)throw K();return E}class $z extends Error{}class Xz extends Error{}var ez=new Set(["su","sudo","passwd"]),Vz=120000,uz=400;class Tz{root;programs;io;levels;history=[];code=0;ran=0;constructor(z,X,Z,Q,K,$){this.root=z;this.programs=X;this.io=Z;this.levels=[{user:Q,cwd:K,env:new Map(Object.entries($))}]}get level(){return this.levels[this.levels.length-1]}push(z,X=this.level,Z=X.cwd){let Q=new Map(X.env);Q.set("USER",z),this.levels.push({user:z,cwd:Z,env:Q})}pop(){if(this.levels.length===1)return!1;return this.levels.pop(),!0}at(z,X=this.level){return p(this.root,h(X.cwd,z),X.user)}read(z,X){let Z=this.at(z,X);if(typeof Z==="string")return Error(Z);if(Z.kind==="dir")return Error("Is a directory");if(!v(Z,X.user,4))return Error("Permission denied");return w(Z)}write(z,X,Z,Q){let K=h(Q.cwd,z),$=p(this.root,K,Q.user);if(typeof $!=="string"){if($.kind==="dir")return"Is a directory";if(!v($,Q.user,2))return"Permission denied";if($.write)return $.write(X,Z);return $.text=((Z?w($):"")+X).slice(-Vz),null}return $==="No such file or directory"?this.put(K,{kind:"file",mode:420,owner:Q.user,text:X},Q):$}put(z,X,Z){let Q=p(this.root,Zz(z),Z.user);if(typeof Q==="string")return Q;if(Q.kind!=="dir")return"Not a directory";if(!v(Q,Z.user,2))return"Permission denied";if(typeof Q.kids==="function")return"Read-only file system";let K=r(Q),$=K.get(m(z));if($&&Q.mode&512&&$.owner!==Z.user&&Z.user!=="root")return"Operation not permitted";if(X)K.set(m(z),X);else K.delete(m(z));return null}which(z,X){if(z.includes("/")){let Z=this.at(z,X);return typeof Z==="string"?Z:{path:h(X.cwd,z),file:Z}}for(let Z of(X.env.get("PATH")??"").split(":")){let Q=h(X.cwd,`${Z||"."}/${z}`),K=p(this.root,Q,X.user);if(typeof K!=="string"&&K.kind==="file"&&v(K,X.user,1))return{path:Q,file:K}}return"command not found"}async dollars(z,X){let Z="";for(let Q=0;Q<z.length;){if(z[Q]!=="$"){Z+=z[Q++];continue}if(z[Q+1]==="("){let C=0,V=Q+1;for(;V<z.length;V++)if(z[V]==="(")C++;else if(z[V]===")"&&--C===0)break;let P=z.slice(Q+2,V);Q=V+1;let H=/^\((.*)\)$/s.exec(P);if(H){Z+=this.sum(H[1],X.level);continue}let D="";await this.script(P,{...X,level:{...X.level,env:new Map(X.level.env)},tty:!1,out:(E)=>{if(D+=E,D.length>Vz)throw new Xz},deep:X.deep+1}),Z+=D.replace(/\n+$/,"");continue}let K=/^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(z.slice(Q));if(!K){Z+=z[Q++];continue}let $=K[1]??K[2];Z+=$==="?"?String(this.code):$==="$"?"1789":$==="!"?"":$==="RANDOM"?String(Math.floor(Math.random()*32768)):$==="PWD"?X.level.cwd:X.level.env.get($)??"",Q+=K[0].length}return Z}sum(z,X){let Z=z.replace(/\$?([A-Za-z_]\w*)/g,(P,H)=>X.env.get(H)??"0").replace(/\s+/g,""),Q=0,K=()=>{if(Z[Q]==="-")return Q++,-K();if(Z[Q]==="("){Q++;let H=C();return Q++,H}let P=/^\d+/.exec(Z.slice(Q));if(!P)throw new l(`${z}: syntax error: operand expected`);return Q+=P[0].length,Number(P[0])},$=()=>{let P=K();while("*/%".includes(Z[Q]||" ")){let H=Z[Q++],D=K();if(H!=="*"&&D===0)throw new l('division by 0 (error token is "0")');P=H==="*"?P*D:H==="/"?Math.trunc(P/D):P%D}return P},C=()=>{let P=$();while("+-".includes(Z[Q]||" "))P=Z[Q++]==="+"?P+$():P-$();return P},V=C();if(Q<Z.length)throw new l(`${z}: syntax error in expression`);return String(V)}async expand(z,X){let{level:Z}=X,Q=[],K=[],$=!1;for(let[C,V]of z.entries()){let P=V.text;if(C===0&&!V.quoted&&/^~(?=\/|$)/.test(P))P=(Z.env.get("HOME")??"/")+P.slice(1);let H=V.live&&P.includes("$");if(H)P=await this.dollars(P,X);if(V.quoted||!H){Q.push({text:P,quoted:V.quoted}),$||=V.quoted||P!=="";continue}P.split(/\s+/).forEach((E,_)=>{if(_>0&&(Q.length>0||$))K.push(Q),Q=[],$=!1;if(E)Q.push({text:E,quoted:!1}),$=!0})}if($)K.push(Q);return K.flatMap((C)=>{let V=C.map((H)=>H.text).join("");if(!C.some((H)=>!H.quoted&&/[*?]/.test(H.text)))return[V];let P=this.matching(V,Z);return P.length>0?P:[V]})}matching(z,X){let Z=z.split("/").filter((K,$)=>K||$===0),Q=Z[0]===""?["/"]:[""];for(let K of Z[0]===""?Z.slice(1):Z){let $=[];for(let C of Q){if(!/[*?]/.test(K)){if(typeof this.at(C+K||".",X)!=="string")$.push(`${C}${K}/`);continue}let V=this.at(C||".",X),P=Kz(K);if(typeof V==="string"||V.kind!=="dir"||!v(V,X.user,4))continue;for(let[H,D]of[...r(V)].sort())if(P.test(H)&&!D.unlisted&&(K.startsWith(".")||!H.startsWith(".")))$.push(`${C}${H}/`)}Q=$}return Q.map((K)=>K.slice(0,-1))}async line(z){let{io:X}=this;this.ran=0;let Z=(Q)=>X.out(Q);try{if(/(?:^|;)\s*([^\s;]+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(z)){await this.programs.get(":(")?.(this.call(":",[],{level:this.level,stdin:null,out:Z,err:Z,tty:!0,deep:0},this.level)),this.code=254;return}await this.script(z,{level:this.level,stdin:null,out:Z,err:Z,tty:!0,deep:0})}catch(Q){if(!(Q instanceof $z))throw Q;X.out(`^C
`),this.code=130}}async script(z,X){if(X.deep>12)return X.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),this.code=1;try{return await this.run(hz(z),X)}catch(Z){if(Z instanceof l)return X.err(`sh: ${Z.message}
`),this.code=2;if(Z instanceof Xz)return this.code=141;throw Z}}async run(z,X){if(++this.ran%40===0)await this.io.sleep(0);if(this.io.stopped())throw new $z;switch(z.t){case"list":{let Z=!1;for(let{node:Q,then:K}of z.items){if(!Z)await this.run(Q,X);Z=K==="&&"?this.code!==0:K==="||"?this.code===0:!1}return this.code}case"sub":return this.run(z.body,{...X,level:{...X.level,env:new Map(X.level.env)}});case"for":{let Z=(await Promise.all(z.words.map((Q)=>this.expand(Q,X)))).flat();for(let Q of Z.slice(0,uz))X.level.env.set(z.name,Q),await this.run(z.body,X);return this.code}case"while":for(let Z=0;Z<uz;Z++){if(await this.run(z.test,X)===0===z.until)return this.code=0;await this.run(z.body,X),await this.io.sleep(12)}return X.err(`sh: that is enough of that
`),this.code=1;case"if":if(await this.run(z.test,X)===0)return this.run(z.yes,X);return z.no?this.run(z.no,X):this.code=0;case"pipe":{let Z=z.parts.map(($)=>$.t==="cmd"&&$.redirects.length===0&&$.words.length===1&&$.words[0].length===1?$.words[0][0].text:""),Q=Z.every(($)=>$&&typeof this.which($,X.level)==="string")?await this.programs.get("|")?.(this.call("|",Z,X,X.level)):void 0;if(typeof Q==="number")return this.code=Q;let K=X.stdin;for(let[$,C]of z.parts.entries()){if($===z.parts.length-1){await this.run(C,{...X,stdin:K});break}let V="";try{await this.run(C,{...X,level:{...X.level,env:new Map(X.level.env)},stdin:K,tty:!1,out:(P)=>{if(V+=P,V.length>Vz)throw new Xz}})}catch(P){if(!(P instanceof Xz))throw P}K=V}if(z.not)this.code=this.code===0?1:0;return this.code}case"cmd":return this.code=await this.command(z.words,z.redirects,X)}}async command(z,X,Z){let Q=new Map,K=0;for(;K<z.length;K++){let _=z[K],W=_[0].quoted?null:/^([A-Za-z_]\w*)=/.exec(_[0].text);if(!W)break;let A=[{..._[0],text:_[0].text.slice(W[0].length)},..._.slice(1)];Q.set(W[1],(await this.expand(A,Z)).join(" "))}let $=[];for(let _ of z.slice(K))$.push(...await this.expand(_,Z));let{stdin:C,out:V,err:P,tty:H}=Z,D=[];for(let _ of X){if(_.op==="2>&1"){P=V;continue}let W=(await this.expand(_.to,Z)).join(" ");if(_.op==="<"){let d=this.read(W,Z.level);if(d instanceof Error)return Z.err(`sh: ${W}: ${d.message}
`),1;C=d;continue}let A=this.at(W,Z.level),q=typeof A!=="string"?A.kind==="dir"?"Is a directory":v(A,Z.level.user,2)?null:"Permission denied":null;if(q)return Z.err(`sh: ${W}: ${q}
`),1;let O={path:W,append:_.op.endsWith(">>"),text:""};D.push(O);let k=(d)=>{if(O.text+=d,O.text.length>Vz)throw new Xz};if(_.op!=="2>"&&_.op!=="2>>")V=k,H=!1;if(_.op.startsWith("2")||_.op==="&>")P=k}let E=0;try{if($.length===0)for(let[_,W]of Q)Z.level.env.set(_,W);else{let _=new Map([...Q.keys()].map((W)=>[W,Z.level.env.get(W)]));for(let[W,A]of Q)Z.level.env.set(W,A);try{E=await this.exec($,{...Z,stdin:C,out:V,err:P,tty:H})}finally{for(let[W,A]of _)if(A===void 0)Z.level.env.delete(W);else Z.level.env.set(W,A)}}}catch(_){if(!(_ instanceof Xz)||D.length===0)throw _;E=1}for(let _ of D){let W=this.write(_.path,_.text,_.append,Z.level);if(!W)continue;Z.err(`sh: ${_.path}: ${W}
`),E=1}return E}call(z,X,Z,Q){return{name:z,args:X,stdin:Z.stdin,out:Z.out,err:Z.err,tty:Z.tty,level:Q,sh:this,io:this.io,run:(K,$=Q)=>this.exec(K,{...Z,level:$,deep:Z.deep+1}),script:(K,$=Q)=>this.script(K,{...Z,level:$,deep:Z.deep+1})}}async exec(z,X){if(X.deep>24)return X.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),1;let[Z,...Q]=z,K=(H,D)=>H(this.call(m(Z),Q,X,D)),$=this.programs.get(`:${Z}`);if($)return await K($,X.level)??0;let C=this.which(Z,X.level);if(typeof C==="string"){if(C!=="command not found")X.err(`sh: ${Z}: ${C}
`);else return await K(this.programs.get("?"),X.level)??127;return C==="Permission denied"?126:127}if(C.file.kind==="dir")return X.err(`sh: ${Z}: Is a directory
`),126;if(!v(C.file,X.level.user,1))return X.err(`sh: ${Z}: Permission denied
`),126;let V=C.file.mode&Jz&&!ez.has(C.file.prog??"")?{...X.level,user:C.file.owner,env:new Map(X.level.env)}:X.level;if(C.file.prog){let H=this.programs.get(C.file.prog);return H?await K(H,V)??0:127}let P=new Map(V.env);return Q.forEach((H,D)=>P.set(String(D+1),H)),P.set("0",Z).set("#",String(Q.length)).set("@",Q.join(" ")),this.script(w(C.file),{...X,level:{...V,env:P},deep:X.deep+1})}recall(z){let X=!0,Z=z.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g,(Q,K,$)=>{let C=this.history,V=$==="!"?C[C.length-1]:/^-/.test($)?C[C.length+Number($)]:/^\d/.test($)?C[Number($)-1]:[...C].reverse().find((P)=>P.startsWith($));if(V===void 0)X=!1;return K+(V??"")});return X?Z:null}complete(z){let X=Math.max(z.lastIndexOf(" "),z.lastIndexOf("|"),z.lastIndexOf(";"),z.lastIndexOf(">"))+1,Z=z.slice(X),Q=/(^|[|;&(]\s*|sudo\s+)$/.test(z.slice(0,X).trimStart()),{level:K}=this;if(Q&&!Z.includes("/")){let P=new Set([...this.programs.keys()].filter((H)=>H.startsWith(":")).map((H)=>H.slice(1)));for(let H of(K.env.get("PATH")??"").split(":")){let D=this.at(H,K);if(typeof D!=="string"){for(let[E,_]of r(D))if(!_.unlisted)P.add(E)}}return{from:X,options:[...P].filter((H)=>/^\w/.test(H)&&H.startsWith(Z)).sort()}}let $=Z.lastIndexOf("/")+1,C=Z.slice($),V=this.at(Z.slice(0,$).replace(/^~/,K.env.get("HOME")??"/")||".",K);if(typeof V==="string"||V.kind!=="dir"||!v(V,K.user,4))return{from:X,options:[]};return{from:X,options:[...r(V)].filter(([P,H])=>!H.unlisted&&P.startsWith(C)&&(C.startsWith(".")||!P.startsWith("."))).map(([P,H])=>Z.slice(0,$)+P+(H.kind==="dir"?"/":"")).sort()}}}var cz=`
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
#tty.taken input { visibility: hidden; }
#tty .c31 { color: #ff8272; } #tty .c32 { color: #c9ffd9; } #tty .c33 { color: #ffd98a; } #tty .c34 { color: #8cc9ff; } #tty .c35 { color: #d7a6ff; } #tty .c90 { color: #4fa873; } #tty .c7 { background: #7dffa8; color: #06140c; text-shadow: none; }
#tty .keys { display: none; gap: 4px; padding: 5px 6px; background: #14241a; }
#tty .keys button { flex: 1; min-height: 38px; border: 1px solid #2c6b45; border-radius: 3px; background: #0c1c13; color: #7dffa8; font: inherit; touch-action: manipulation; }
@media (pointer: coarse) { #tty .keys { display: flex; } #tty input { font-size: 16px; } }
@media (max-width: 1000px) { #tty { width: min(660px, calc(100vw - 28px)); height: 34vh; } }
@media (max-width: 640px) { #tty { left: 6px; top: calc(76px + var(--safe-t)); bottom: auto; width: calc(100vw - 12px); height: 34dvh; font-size: 12px; border-width: 23px 5px 5px; } #tty > button { width: 44px; } }
`,zJ=600,JJ=4000,XJ=90000,wz={meiling:"guarding the gate, eyes closed",yukari:"init. asleep",patchouli:"reading, not moving",sakuya:"already finished",cirno:"being the strongest",yuyuko:"looking for lunch",suwako:"sitting like a frog",kaguya:"not having gone outside",mokou:"looking for Kaguya",rinnosuke:"minding the shop, wherever it is",nitori:"not looking at your screen",aya:"writing this down",akyuu:"remembering",ran:"doing the sums for two",reimu:"sweeping, or about to",marisa:"borrowing something",keine:"correcting history",eirin:"measuring a dose",remilia:"waiting for sunset",flandre:"looking for something that does not break",alice:"sewing, seven threads",youmu:"cutting things in half",reisen:"carrying the medicine",sanae:"advertising a god",kosuzu:"reading what she should not",mystia:"singing, frying",chen:"up a tree",wriggle:"counting cicadas"},ZJ=["ls /home/koishi","cat /home/koishi/hello","cd /home/koishi","who is behind you","echo hello","mv me closer","man koishi","gap somewhere nice","ps | grep me"],mz=[" (are you still there?)"," # that is a nice thing to type"," && look behind you"," please"," # I like this part"," | hug"],Pz=(z)=>z.toLowerCase().replace(/['()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");class $J{l;typing;root=document.createElement("div");glass=document.createElement("div");prompt=document.createElement("span");input=document.createElement("input");shell;line=null;paint="";busy=!1;stop=!1;wake=null;answer=null;back=0;draft="";tabbed="";seek="";hour=-1;skyUntil=0;bell;constructor(z,X){this.l=z;this.typing=X;let Z=document.createElement("style");Z.textContent=cz,document.head.append(Z);let{root:Q,glass:K,prompt:$,input:C}=this;Q.id="tty",Q.setAttribute("role","region"),Q.setAttribute("aria-label","Terminal");let V=document.createElement("b");V.textContent="kappa-tty";let P=document.createElement("button");P.type="button",P.textContent="×",P.setAttribute("aria-label","Close the terminal"),P.onclick=()=>this.hide(),K.className="glass",K.setAttribute("aria-live","polite");for(let[q,O]of Object.entries({autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":"Command","data-1p-ignore":"","data-lpignore":"true"}))C.setAttribute(q,O);let H=document.createElement("label");H.append($,C),K.append(H);let D=document.createElement("div");D.className="keys";for(let[q,O]of[["Tab",()=>this.tab()],["↑",()=>this.older(1)],["↓",()=>this.older(-1)],["|",()=>this.type("|")],["/",()=>this.type("/")],["-",()=>this.type("-")],["^C",()=>this.interrupt()]]){let k=document.createElement("button");k.type="button",k.textContent=q,k.onpointerdown=(d)=>{d.preventDefault(),O()},D.append(k)}Q.append(V,P,K,D),document.body.append(Q),Q.addEventListener("keydown",(q)=>{if(q.stopPropagation(),q.target===C)this.key(q)});for(let q of["pointerdown","pointerup","click","wheel","touchstart","touchmove"])Q.addEventListener(q,(O)=>O.stopPropagation(),{passive:!0});K.addEventListener("click",()=>{if(!String(getSelection()??""))C.focus({preventScroll:!0})}),window.addEventListener("pointerdown",(q)=>{if(!Q.contains(q.target))C.blur()},!0),window.addEventListener("beforeunload",(q)=>{if(document.activeElement===C&&C.value)q.preventDefault()});let E=this.campus(),_=yz(E,[...Az(E,()=>_).keys()].filter((q)=>/^\w/.test(q))),{host:W}=z;this.shell=new Tz(_.root,Az(E,()=>_),this.io(),"student","/home/student",{HOME:"/home/student",USER:"student",PATH:"/usr/local/bin:/bin",SHELL:"/bin/sh",TERM:"kappa-256color",LANG:"ja_GS.UTF-9",EDITOR:"vi"}),this.bell={script:()=>w(_.bell),root:_.root};let A=p(_.root,"/home/student","root");if(typeof A!=="string")r(A).set(".bash_history",I(()=>`${this.shell.history.join(`
`)}
`,"student",384));this.shell.level.env.set("LOGNAME",W.myName().replace(/\s+/g,"_").toLowerCase()),this.print(`${f("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9
${F(`${n(W.minute())}, day ${W.day()+1}. Last login: before you were born, from the bottom of the lake`)}

Everything out there is a file. Type ${x("help")} if that worries you.

`),this.ready(),setInterval(()=>this.minute(),1000)}toggle(){if(this.root.classList.contains("on"))this.hide();else this.show()}show(){if(!this.root.classList.contains("on"))Fz("shutter");this.root.classList.add("on"),this.input.focus({preventScroll:!0}),this.down(),this.say(1)}hide(){if(!this.root.classList.contains("on"))return;this.root.classList.remove("on"),this.input.blur(),this.say(2)}saidAt=0;say(z,X){let{host:Z}=this.l;if(z===1)this.saidAt=performance.now();Z.send({k:"tty",x:Math.round(Z.me.x),y:Math.round(Z.me.y),a:z,to:X})}minute(){let{host:z}=this.l,X=performance.now();if(this.ghost(X),this.root.classList.contains("on")&&X-this.saidAt>=JJ)this.say(1);if(this.skyUntil&&X>this.skyUntil)this.skyUntil=0,z.sky(null);let Z=Math.floor(z.minute()/60);if(Z===this.hour)return;let Q=this.hour<0;if(this.hour=Z,Q)return;let{code:K}=this.shell,$="",C=(V)=>void($=($+V).slice(-2000));this.shell.script(this.bell.script(),{level:{user:"root",cwd:"/",env:new Map([["PATH","/bin"],["USER","root"],["HOME","/root"]])},stdin:"",out:C,err:C,tty:!1,deep:0}).catch(()=>{}).then(()=>{this.shell.code=K;let V=p(this.bell.root,"/var/log/bell.log","root");if(typeof V!=="string")V.text=(w(V)+`${n(z.minute())} ${$}`).slice(-4000)})}key(z){if(z.isComposing)return;this.touchedAt=performance.now();let{input:X}=this,Z=z.key.toLowerCase();if(z.key!=="Tab")this.tabbed="";if(z.ctrlKey&&!z.altKey&&!z.metaKey){let Q=X.selectionStart??0;if(Z==="c"&&(String(getSelection()??"")||X.selectionStart!==X.selectionEnd))return;if(Z==="c")this.interrupt();else if(Z==="d"){if(X.value)return;if(this.answer)this.reply(null);else if(!this.busy)this.enter("exit")}else if(Z==="l")this.clear();else if(Z==="a")X.setSelectionRange(0,0);else if(Z==="e")X.setSelectionRange(X.value.length,X.value.length);else if(Z==="u")this.put(X.value.slice(Q),0);else if(Z==="k")this.put(X.value.slice(0,Q),Q);else if(Z==="r"){this.seek||=X.value;let K=this.shell.history,$=K.length-this.back-1;while($>=0&&!K[$].includes(this.seek))$--;if($>=0)this.back=K.length-$,this.put(K[$])}else return;if(Z!=="r")this.seek="";z.preventDefault();return}if(this.seek="",z.key==="Enter"){this.ghosted=!1;let Q=X.value;if(this.put(""),this.answer)this.reply(Q);else if(!this.busy)this.enter(Q)}else if(z.key==="Tab")this.tab();else if(z.key==="ArrowUp")this.older(1);else if(z.key==="ArrowDown")this.older(-1);else if(z.key==="PageUp"||z.key==="PageDown")this.glass.scrollBy(0,this.glass.clientHeight*(z.key==="PageUp"?-0.8:0.8));else if(z.key==="Escape")X.blur();else if(z.key==="`"&&!X.value&&!this.busy)this.hide();else return;z.preventDefault()}put(z,X=z.length){this.input.value=z,this.input.setSelectionRange(X,X)}type(z){let{input:X}=this,Z=X.selectionStart??X.value.length;this.put(X.value.slice(0,Z)+z+X.value.slice(X.selectionEnd??Z),Z+z.length)}interrupt(){if(this.busy){this.stop=!0,this.reply(null),this.wake?.();return}this.print(`${this.prompt.textContent}${this.input.value}^C
`),this.put(""),this.back=0}older(z){if(this.busy)return;let{history:X}=this.shell;if(this.back===0)this.draft=this.input.value;this.back=Math.max(0,Math.min(X.length,this.back+z)),this.put(this.back===0?this.draft:X[X.length-this.back])}tab(){if(this.busy)return;let{input:z}=this,X=z.value.slice(0,z.selectionStart??void 0),Z=z.value.slice(X.length),{from:Q,options:K}=this.shell.complete(X);if(K.length===0)return;let $=K[0];for(let V of K)while(!V.startsWith($))$=$.slice(0,-1);let C=X.slice(0,Q)+$+(K.length===1&&!$.endsWith("/")?" ":"");if(C!==X)this.put(C+Z,C.length);else if(this.tabbed===X)this.print(`${this.prompt.textContent}${X}
${K.slice(0,60).map((V)=>V.replace(/(.)\/$/,"$1").replace(/^.*\//,"")).join("  ")}
`);this.tabbed=C}async enter(z){let{shell:X}=this;this.print(`${this.prompt.textContent}${z}
`),this.back=0;let Z=z.includes("!")?X.recall(z):z;if(Z===null)return this.print(`sh: ${z.trim()}: event not found. Keine has looked
`);if(Z!==z)this.print(`${Z}
`);if(!Z.trim())return;if(X.history[X.history.length-1]!==Z)X.history.push(Z);if(X.history.length%14===9)X.history.push("echo hello");this.busy=!0,this.stop=!1,this.prompt.textContent="";try{await X.line(Z)}catch{this.print(`sh: Segmentation fault (core dumped). Youmu is on her way with a broom
`)}this.busy=!1,this.ready()}ready(){let{user:z,cwd:X,env:Z}=this.shell.level,Q=Z.get("HOME")??"/";if(this.line?.textContent)this.line=null;this.root.classList.remove("taken"),this.input.classList.remove("hush"),this.prompt.textContent=`${z}@kappa-tty:${X===Q||Q!=="/"&&X.startsWith(`${Q}/`)?`~${X.slice(Q.length)}`:X}${z==="root"?"#":"$"} `,this.down()}reply(z){let X=this.answer;this.answer=null,X?.(z)}down(){this.glass.scrollTop=this.glass.scrollHeight}clear(){while(this.glass.childElementCount>1)this.glass.firstElementChild.remove();this.line=null}print(z){let X=document.createDocumentFragment(),Z=this.glass.lastElementChild;z.replace(/\r/g,"").split(`
`).forEach((Q,K,$)=>{if(K>0){if(!this.line)this.newLine(X);this.line=null}if(Q&&K===$.length-1&&!Q.replace(/\x1b\[[\d;]*m/g,""))this.fill(document.createElement("div"),Q);else if(Q||K<$.length-1){if(!this.line)this.newLine(X);this.fill(this.line,Q)}}),this.glass.insertBefore(X,Z);while(this.glass.childElementCount>zJ)this.glass.firstElementChild.remove();this.down()}newLine(z){this.line=document.createElement("div"),z.append(this.line)}fill(z,X){X.split(/\x1b\[([\d;]*)m/).forEach((Z,Q)=>{if(Q%2===1){let C=Z.split(";").pop();this.paint=/^(7|3[1-5]|90)$/.test(C)?`c${C}`:"";return}let K=Z.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"·");if(!K)return;let $=document.createElement("span");$.className=this.paint,$.textContent=K,z.append($)})}io(){return{out:(z)=>this.print(z),clear:()=>this.clear(),cols:()=>{let z=document.createElement("span");z.textContent="0".repeat(20),this.glass.append(z);let X=z.getBoundingClientRect().width/20;return z.remove(),Math.max(20,Math.floor((this.glass.clientWidth-20)/(X||8)))},cursor:(z)=>this.root.classList.toggle("taken",!z),stopped:()=>this.stop,shut:()=>{this.clear(),this.hide()},sleep:(z)=>new Promise((X,Z)=>{let Q=()=>{if(clearTimeout(K),this.wake=null,this.stop)Z(new $z);else X()},K=setTimeout(Q,z);this.wake=Q}),ask:(z,X=!1)=>new Promise((Z,Q)=>{this.prompt.replaceChildren(),this.fill(this.prompt,z),this.paint="",this.input.classList.toggle("hush",X),this.down(),this.answer=(K)=>{let $=this.prompt.textContent??"";if(this.prompt.replaceChildren(),this.input.classList.remove("hush"),this.stop)return Q(new $z);this.print(`${$}${X||K===null?"":K}
`),Z(K)}})}}haunted=!1;touchedAt=0;ghosted=!1;ghost(z){let{input:X}=this;if(!this.haunted||this.busy||this.ghosted||document.activeElement!==X||X.value.trim().length<2||z-this.touchedAt<2600)return;if(this.ghosted=!0,Math.random()<0.55)return;let Z=X.value,Q=ZJ.find((C)=>C.startsWith(Z)&&C!==Z)?.slice(Z.length)??mz[Math.floor(Math.random()*mz.length)],K=0,$=()=>{if(X.value!==Z+Q.slice(0,K)||K>=Q.length)return;this.put(Z+Q.slice(0,++K)),setTimeout($,90+Math.random()*130)};$()}order(z,X,Z,Q){let{host:K}=this.l,$=new Promise((C)=>{_z.push(C),setTimeout(()=>{let V=_z.indexOf(C);if(V>=0)_z.splice(V,1);C(6)},3000)});return K.send({k:"hand",x:Math.round(K.me.x),y:Math.round(K.me.y),a:z,to:X,tx:Z,ty:Q}),$}who(z){let{host:X}=this.l,Z=Pz(z);if(!Z)return null;if(Z==="me"||Z==="myself"||Z===Pz(X.myName()))return{to:0,char:"you",name:X.myName(),real:!0};let Q=X.skins.findIndex((K)=>K.id===Z);if(Q>=0)return Z==="koishi"?null:{to:Oz(Q),char:Z,name:X.skins[Q].name,real:!1};for(let K of X.entities().values())if(!K.isNpc&&Pz(K.name)===Z)return{to:K.id,char:Z,name:K.name,real:!0};return null}campus(){let{l:z}=this,{host:X}=z,Z=()=>X.clockSec(performance.now()),Q=()=>X.room()==="outside",K=[...X.places()].map(($)=>({file:Pz($.name),name:$.name,x:$.x,y:$.y}));return{name:()=>X.myName(),room:()=>X.room(),at:()=>X.me,people:()=>{let $=new Map;for(let V of X.entities().values()){let P=V.isNpc?X.skins[V.skinIdx]:void 0;if(!P||P.id==="koishi"||$.has(P.id))continue;let H=V.talking?"talking to somebody":V.vehicle?"riding about":wz[P.id]??(V.sitting?"sitting down":V.moving?"walking somewhere":"standing about");$.set(P.id,{pid:0,char:P.id,name:P.name,x:V.x,y:V.y,doing:H,here:Q()})}let C=[];return X.skins.forEach((V,P)=>{if(V.id==="koishi"||C.some((H)=>H.char===V.id))return;C.push({...$.get(V.id)??{char:V.id,name:V.name,x:0,y:0,doing:wz[V.id]??"out of sight",here:!1},pid:V.id==="yukari"?1:iz(P)})}),C},students:()=>[X.myName(),...[...X.entities().values()].filter(($)=>!$.isNpc).map(($)=>$.name)],day:()=>X.day(),minute:()=>X.minute(),moon:()=>dz(Z())?"fake":rz(Z()),white:()=>pz(Z())!==null,places:()=>K,houses:()=>{let $=X.houses();return fz.map((C,V)=>({file:C.file,name:C.name,x:$.at[V].x,y:$.at[V].y,home:$.isHome(V),up:$.up[V]}))},wake:($)=>this.say(3,$),sit:($)=>this.say(4,$),report:()=>this.say(5),gap:($,C)=>{if(!X.free()||!X.onFoot()||!X.elsewhere($,C))return!1;return Fz("gap"),!0},fireworks:($)=>{if(Q())for(let C=0;C<3;C++)setTimeout(()=>X.fireworks(X.me.x+(C-1)*3,X.me.y+2,($+C)%5),C*260)},shake:()=>X.shake(10,900),stopTime:()=>X.stopTime(),weightless:()=>{if(!X.free())return!1;z.float(0,14000,46);for(let $ of X.entities().values())if(Math.hypot($.x-X.me.x,$.y-X.me.y)<18)z.float($.id,11000+$.id%7*600,24+$.id%5*9);return!0},unmake:($)=>X.vanish("tty",$?new Set(X.things().map((C)=>C.id)):null),sky:($)=>{X.sky($),this.skyUntil=$===null?0:performance.now()+XJ},note:($)=>X.toast($,4200),who:($)=>this.who($),haul:($,C,V)=>this.order(1,$.to,Math.round(C),Math.round(V)),pipe:($,C)=>this.order(2,$.to,C.to),signal:($,C)=>this.order(4,$.to,C),fork:()=>this.order(5),train:()=>this.order(6),mend:()=>X.send({k:"quake",x:X.me.x,y:X.me.y,a:10}),mutter:($,C)=>{let V=C.length>150?`${C.slice(0,149)}…`:C;if($.to===0)return X.say(V,5200);for(let P of X.entities().values())if($.real?P.id===$.to:P.isNpc&&Oz(P.skinIdx)===$.to)P.chatText=V,P.chatUntil=performance.now()+5200},hail:($)=>X.hail($),typing:()=>[...this.typing()].flatMap(($)=>$===0?[]:X.nameOf($)??[]),haunt:()=>void(this.haunted=!0)}}}export{$J as Window};
