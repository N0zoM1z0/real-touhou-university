import"./main-fr39kf37.js";import{Yg as kz}from"./main-cv95vn7z.js";import{hj as xz}from"./main-h8mhye0d.js";import{Dn as vz}from"./main-9b6yfmh6.js";import"./main-v7kvv57x.js";import"./main-fbmdy6t4.js";import"./main-cseqf0c3.js";import"./main-xpryxc5y.js";import"./main-40aphrgv.js";import{pp as yz}from"./main-pdxbwmk6.js";import"./main-z4s2fckh.js";import{Qp as Mz}from"./main-bezyrme6.js";import"./main-wqqtm7mh.js";var l=2048,U=(z,Q="root",X=493)=>({kind:"dir",mode:X,owner:Q,kids:typeof z==="function"?z:new Map(Object.entries(z))}),M=(z,Q="root",X=420)=>({kind:"file",mode:X,owner:Q,text:z}),b=(z)=>typeof z.kids==="function"?z.kids():z.kids??new Map,k=(z)=>typeof z.text==="function"?z.text():z.text??"";function O(z,Q,X){if(Q==="root")return X!==1||z.kind==="dir"||(z.mode&73)!==0;return((z.owner===Q?z.mode>>6:z.mode)&X)!==0}function Kz(z){let Q=(C,Z)=>`${C&4?"r":"-"}${C&2?"w":"-"}${Z?"s":C&1?"x":"-"}`,X=z.kind==="dir"?"d":z.kind==="dev"?"c":"-",$=Q(z.mode,!1);return X+Q(z.mode>>6,(z.mode&2048)!==0)+Q(z.mode>>3,!1)+(z.mode&512?`${$.slice(0,2)}t`:$)}function Jz(z,Q){if(/^[0-7]{3,4}$/.test(Q))return parseInt(Q,8);let X=z;for(let $ of Q.split(",")){let C=/^([ugoa]*)([+=-])([rwxst]*)$/.exec($);if(!C)return null;let Z=C[1]&&!C[1].includes("a")?C[1]:"ugo",K=0;for(let H of Z)for(let q of C[3])K|=q==="s"?H==="u"?2048:0:q==="t"?512:(q==="r"?4:q==="w"?2:1)<<(H==="u"?6:H==="g"?3:0);let Y=[...Z].reduce((H,q)=>H|7<<(q==="u"?6:q==="g"?3:0),0);X=C[2]==="+"?X|K:C[2]==="-"?X&~K:X&~Y|K}return X}function y(z,Q){let X=[];for(let $ of(Q.startsWith("/")?Q:`${z}/${Q}`).split("/")){if($===""||$===".")continue;if($==="..")X.pop();else X.push($)}return`/${X.join("/")}`}var h=(z)=>z.slice(z.lastIndexOf("/")+1)||"/",c=(z)=>z.slice(0,Math.max(1,z.lastIndexOf("/")));function u(z,Q,X){let $=z;for(let C of Q.split("/")){if(!C)continue;if($.kind!=="dir")return"Not a directory";if(!O($,X,1))return"Permission denied";let Z=b($).get(C);if(!Z)return"No such file or directory";$=Z}return $}function Qz(z){return new RegExp(`^${z.replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`)}var v=(z)=>`\x1B[31m${z}\x1B[0m`,x=(z)=>`\x1B[32m${z}\x1B[0m`,r=(z)=>`\x1B[33m${z}\x1B[0m`,o=(z)=>`\x1B[34m${z}\x1B[0m`,t=(z)=>`\x1B[35m${z}\x1B[0m`,g=(z)=>`\x1B[90m${z}\x1B[0m`,p=(z)=>`${String(Math.floor(z/60)%24).padStart(2,"0")}:${String(Math.floor(z%60)).padStart(2,"0")}`,Xz=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],Rz=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],Gz={reimu:`shrine maiden, garbage collector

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

Nobody here has ever been killed by it. One does not die of danmaku.`,gap:`go somewhere without being anywhere in between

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
  Kaguya opened it in the eighth century and is still looking for the way out.`};var s={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},Az={more:"less",vim:"vi",telnet:"nc",killall:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi"},Yz=(z,Q,X=z.mode)=>Object.assign(z,{owner:Q,mode:X});function Lz(z,Q){let X=(W,_=493)=>({kind:"file",mode:_,owner:"root",prog:Az[W]??W,text:`ELF\x02\x01 kappa ${W} \x00\x00 made in Genbu Ravine, do not lick \x00`}),$=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],C=new Map([["homework.txt",M(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",M(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),Z={on:!0},K=M(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),Y=(W)=>{let _=z.houses()[W];return{kind:"file",mode:_.up?493:420,owner:"student",text:`${_.name}
  kind:   shop, 100 years old last spring
  at:     ${_.up?"out. It did not say where":`${_.x},${_.y}${_.home?"":"   (this is not where it was built)"}`}
  legs:   ${_.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(A)=>{let J=(A&73)!==0;if(J===_.up)return null;if(J&&z.houses().some((B)=>B.up))return"Text file busy (there is a house in the way)";if(J)z.wake(W);else z.sit(W);return null}}},H=()=>{let W=new Map;for(let _ of z.places())W.set(_.file,U(()=>{let A=new Map([["sign",M(`${_.name}
${_.x},${_.y}
`)]]);for(let J of z.people())if(J.here&&Math.hypot(J.x-_.x,J.y-_.y)<7)A.set(J.char,M(`${J.name}, ${J.doing}
`,J.char,384));return A}));return z.houses().forEach((_,A)=>W.set(_.file,Y(A))),new Map([...W].sort())},q=()=>{let W=new Map;for(let _ of z.people())W.set(String(_.pid),U({cmdline:M(`${_.char}
`),status:M(`Name:	${_.char}
State:	R (${_.doing})
Pid:	${_.pid}
PPid:	1
Threads:	${_.char==="alice"?7:1}
`),environ:{...M(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(_.char)?"human, mostly":"youkai"}
`,_.char,256)}},_.char));return W.set("cpuinfo",M(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),W.set("meminfo",M(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),W.set("uptime",M(()=>`${(z.day()*1440+z.minute())*60} 0.09
`)),W.set("version",M(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),W.set("filesystems",M(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),W.set("sys",U({vm:U({gravity:{...M(()=>Z.on?`1
`:`0
`),write:(_)=>{let A=_.trim()!=="0";if(!A&&Z.on&&!z.weightless())return"Device or resource busy (go outside first)";return Z.on=A,null}},swappiness:M(`60   (ask Marisa's chalk circle)
`)})})),W.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:(_)=>{if(_.trim()==="b")z.shake();return null}}),W},N="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:U({"...":{...U({"read-me-when-you-find-me":M(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:M(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:U(Object.fromEntries([...Q,...Object.keys(Az)].map((W)=>[W,X(W,W==="su"||W==="sudo"||W==="passwd"?493|l:493)]))),campus:{...U(H)},dev:U({full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>z.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(W)=>{if(W.length>4000)z.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(W,_)=>_%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:U({crontab:M(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:M(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:M(`kappa-tty
`),hosts:M(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:M(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":M(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:M(Object.entries(s).filter(([W])=>W!=="koishi").map(([W,_])=>`${W}:x:${_.uid}:9:${_.full}:${_.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:Yz(M(Object.entries(s).filter(([W])=>W!=="koishi").map(([W,_])=>`${W}:${_.pass?`$9$${Hz(_.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:Yz(M(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:U({basement:{...U({"toys.txt":M(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:U({README:M(`Moved. New address: a bit further down.
`)})}),home:U({aya:U({"tomorrow.txt":M(()=>`HEADLINE (tomorrow): "${z.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":U({"true-stories":M("","aya")},"aya",448)},"aya"),cirno:U({".password":M(`dont look!! it is my favorite number
`,"cirno"),"math.txt":M(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...X("cowsay"),owner:"cirno"}},"cirno"),koishi:{...U({hello:M(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":M(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:U({borrowed:U({"from-patchouli.tar":M(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa"),"less.txt":M(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":M(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":M(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:U({".bash_history":M(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":M(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:U({catalogue:M(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:U({"README.txt":M(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),".profile":M(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":U({"left-sock":M(`(it is damp)
`),"somebody's-head":M(`Sekibanki says that she was looking for that.
`)}),mnt:U({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:C},opt:U({bell:U({"ring.sh":K})}),proc:{...U(q)},root:U({letter:M(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:U({cucumbers:U({ledger:M(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":M(`cucumbers
`,"nitori"),"crate-2":M(`cucumbers
`,"nitori")},"nitori")}),tmp:U({"rice-cooker.pid":M(`1885
`,"root",384)},"root",1023),usr:U({local:U({bin:U({stocktake:{...M(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|l}})}),sbin:U({legs:{...M(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:U({dict:U({words:M(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:U({log:U({"auth.log":Yz(M(()=>`${$.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":M(()=>`BUNBUNMARU NEWS, wire copy, day ${z.day()+1}, ${p(z.minute())}

${z.people().slice(0,9).map((W)=>`${W.name} was seen ${W.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":M("","root",420)})})}),auth:$,nether:C,bell:K,gravity:Z}}function Hz(z){let Q=2166136261;for(let X of`${z}/genbu`)Q=Math.imul(Q^X.codePointAt(0),16777619);return(Q>>>0).toString(16).padStart(8,"0")+(Math.imul(Q,2654435761)>>>0).toString(16).padStart(8,"0")}var S=(z)=>z===""?[]:z.replace(/\n$/,"").split(`
`);function F(z,Q=""){let X=new Set,$=new Map,C=[];for(let Z=0;Z<z.length;Z++){let K=z[Z];if(K==="--"){C.push(...z.slice(Z+1));break}if(K.startsWith("--"))X.add(K.slice(2));else if(K.length>1&&K[0]==="-"&&!/^-\d+$/.test(K))for(let Y=1;Y<K.length;Y++){let H=K[Y];if(X.add(H),!Q.includes(H))continue;$.set(H,K.slice(Y+1)||(z[++Z]??""));break}else if(/^-\d+$/.test(K))$.set("n",K.slice(1));else C.push(K)}return{has:X,val:$,rest:C}}function i(z,Q){if(Q.length===0){if(z.stdin===null)z.err(`${z.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return z.stdin}let X="",$=!1;for(let C of Q){let Z=C==="-"?z.stdin??"":z.sh.read(C,z.level);if(Z instanceof Error)z.err(`${z.name}: ${C}: ${Z.message}
`),$=!0;else X+=Z}return $&&X===""?null:X}var f=(z,Q)=>(X)=>{let $=F(X.args,z),C=i(X,$.rest);if(C===null)return 1;let Z=Q(C,$,X);if(typeof Z==="number")return Z;X.out(Z)},w=(z)=>z.length>0?`${z.join(`
`)}
`:"";function Vz(z,Q,X=""){try{return new RegExp(Q,X)}catch{return z.err(`${z.name}: Invalid regular expression. Patchouli would like a word
`),null}}var qz=(z,Q)=>[...b(z)].filter(([X,$])=>!$.unlisted&&(Q||!X.startsWith("."))).sort(([X],[$])=>X<$?-1:1),Wz=(z,Q)=>Q.kind==="dir"?o(z):Q.mode&73?x(z):z;function _z(z,Q,X,$,C=0){if($(Q,X),X.kind!=="dir"||C>8)return;if(!O(X,z.level.user,5)||!O(X,z.level.user,4))return z.err(`${z.name}: '${Q}': Permission denied
`);for(let[Z,K]of qz(X,!0))_z(z,Q==="/"?`/${Z}`:`${Q}/${Z}`,K,$,C+1)}var T=(z,Q,X)=>(z.err(`${z.name}: ${Q}: ${X}
`),1);function bz(z){let{has:Q,rest:X}=F(z.args),$=Q.has("a")||Q.has("A"),C=Q.has("l"),Z=0,K=(q)=>{if(C)for(let[N,L]of q)z.out(`${Kz(L)} ${L.owner.padEnd(9)} ${String(L.kind==="file"?Math.max(9,k(L).length):9).padStart(5)}  ${z.tty?Wz(N,L):N}
`);else if(!z.tty||Q.has("1"))for(let[N]of q)z.out(`${N}
`);else{let N=Math.max(8,...q.map(([W])=>W.length))+2,L=Math.max(1,Math.floor(58/N));for(let W=0;W<q.length;W+=L)z.out(`${q.slice(W,W+L).map(([_,A])=>Wz(_,A)+" ".repeat(N-_.length)).join("").trimEnd()}
`)}},Y=X.length>0?X:["."],H=[];for(let q of Y){let N=z.sh.at(q,z.level);if(typeof N==="string")z.err(`ls: cannot access '${q}': ${N}
`),Z=2;else if(N.kind!=="dir"||Q.has("d"))H.push([q,N])}K(H);for(let q of Y){let N=z.sh.at(q,z.level);if(typeof N==="string"||N.kind!=="dir"||Q.has("d"))continue;if(!O(N,z.level.user,4)){Z=T(z,q,"Permission denied. It is a private directory, in both senses");continue}if(Y.length>1)z.out(`${q}:
`);K([...Q.has("a")?[[".",N],["..",N]]:[],...qz(N,$)])}return Z}function hz(z){let Q=0,X=[];while(Q<z.args.length&&!/^[-!(]/.test(z.args[Q]))X.push(z.args[Q++]);let $=[];for(;Q<z.args.length;Q++){let C=z.args[Q],Z=z.args[Q+1]??"";if(C==="-name"||C==="-iname")$.push((K)=>Qz(C==="-iname"?Z.toLowerCase():Z).test(C==="-iname"?h(K).toLowerCase():h(K)));else if(C==="-type")$.push((K,Y)=>Z==="d"?Y.kind==="dir":Z==="c"?Y.kind==="dev":Y.kind==="file");else if(C==="-user")$.push((K,Y)=>Y.owner===Z);else if(C==="-perm"){let K=/^[-/]?[0-7]+$/.test(Z)?parseInt(Z.replace(/^[-/]/,""),8):Jz(0,Z.replace(/^[-/]/,""))??0;$.push((Y,H)=>/^[-/]/.test(Z)?(H.mode&K)===K:H.mode===K)}else if(C==="-writable"){$.push((K,Y)=>O(Y,z.level.user,2));continue}else if(C==="-print"||C==="-ls")continue;else return T(z,C,"unknown predicate. Ask Nazrin, she finds things for a living");Q++}for(let C of X.length>0?X:["."]){let Z=z.sh.at(C,z.level);if(typeof Z==="string"){T(z,`'${C}'`,Z);continue}_z(z,C,Z,(K,Y)=>{if($.every((H)=>H(K,Y)))z.out(`${K}
`)})}return 0}var jz=(z,Q)=>z.kind==="dir"?{...U({},Q,z.mode&511),kids:new Map([...b(z)].map(([X,$])=>[X,jz($,Q)]))}:{kind:"file",mode:z.mode&511,owner:Q,text:k(z),prog:z.prog};function Zz(z,Q,X){let $=z.sh.at(Q,z.level);return y(z.level.cwd,typeof $!=="string"&&$.kind==="dir"?`${Q}/${h(X)}`:Q)}function Uz(z){let Q=z.args.filter((q,N)=>!(q==="]"&&N===z.args.length-1)),X=Q[0]==="!";if(X)Q.shift();let $=Q.length===2?z.sh.at(Q[1],z.level):"",C=typeof $!=="string"?$:null,[Z="",K="",Y=""]=Q;return(Q.length===0?!1:Q.length===1?Z!=="":Q.length===2?Z==="-e"?C!==null:Z==="-f"?C?.kind==="file":Z==="-d"?C?.kind==="dir":Z==="-x"?Boolean(C&&O(C,z.level.user,1)):Z==="-r"?Boolean(C&&O(C,z.level.user,4)):Z==="-w"?Boolean(C&&O(C,z.level.user,2)):Z==="-u"?Boolean(C&&C.mode&l):Z==="-z"?K==="":K!=="":K==="="||K==="=="?Z===Y:K==="!="?Z!==Y:K==="-eq"?+Z===+Y:K==="-ne"?+Z!==+Y:K==="-lt"?+Z<+Y:K==="-gt"?+Z>+Y:K==="-le"?+Z<=+Y:K==="-ge"?+Z>=+Y:!1)!==X?0:1}var Pz=(z)=>z.replace(/\\(n|t|\\|e|033|x1b)/g,(Q,X)=>X==="n"?`
`:X==="t"?"\t":X==="\\"?"\\":"\x1B"),Ez=(z)=>[...Pz(z).replace(/(.)-(.)/g,(Q,X,$)=>{let C="";for(let Z=X.charCodeAt(0);Z<=Math.min($.charCodeAt(0),X.charCodeAt(0)+300);Z++)C+=String.fromCharCode(Z);return C})],$z={ls:bz,find:hz,"[":Uz,test:Uz,cat:f("",(z,Q)=>Q.has.has("n")?w(S(z).map((X,$)=>`${String($+1).padStart(4)}  ${X}`)):z),tac:f("",(z)=>w(S(z).reverse())),rev:f("",(z)=>w(S(z).map((Q)=>[...Q].reverse().join("")))),nl:f("",(z)=>w(S(z).map((Q,X)=>`${String(X+1).padStart(4)}  ${Q}`))),head:f("nc",(z,Q)=>Q.val.has("c")?z.slice(0,Number(Q.val.get("c"))):w(S(z).slice(0,Number(Q.val.get("n")??10)))),uniq:f("",(z,Q)=>{let X=[];for(let $ of S(z))if(X[X.length-1]?.[0]===$)X[X.length-1][1]++;else X.push([$,1]);return w(X.filter(([,$])=>!Q.has.has("d")||$>1).map(([$,C])=>Q.has.has("c")?`${String(C).padStart(4)} ${$}`:$))}),sort:f("kt",(z,Q)=>{let X=Math.max(0,parseInt(Q.val.get("k")??"0",10)-1),$=(Z)=>Q.val.has("k")?Z.trim().split(Q.val.get("t")||/\s+/)[X]??"":Z,C=S(z).sort((Z,K)=>Q.has.has("n")?(parseFloat($(Z))||0)-(parseFloat($(K))||0):$(Z)<$(K)?-1:$(Z)>$(K)?1:0);if(Q.has.has("r"))C.reverse();return w(Q.has.has("u")?[...new Set(C)]:C)}),wc:f("",(z,Q)=>{let X=[S(z).length,z.split(/\s+/).filter(Boolean).length,z.length],$=["l","w","c"].map((C,Z)=>Q.has.has(C)?X[Z]:-1).filter((C)=>C>=0);return`${($.length>0?$:X).join(" ")}${Q.rest.length===1?` ${Q.rest[0]}`:""}
`}),cut:f("dfc",(z,Q)=>{let[X,$]=(Q.val.get("f")??Q.val.get("c")??"1").split("-"),C=Number(X||1)-1,Z=$===void 0?C+1:$===""?1/0:Number($);return w(S(z).map((K)=>Q.val.has("c")?K.slice(C,Z):K.split(Q.val.get("d")??"\t").slice(C,Z).join(Q.val.get("d")??"\t")))}),strings:f("",(z)=>w(z.split(/[^\x20-\x7e]+/).filter((Q)=>Q.trim().length>3))),base64:f("",(z,Q,X)=>{try{let $=Q.has.has("d")?Uint8Array.from(atob(z.replace(/\s/g,"")),(C)=>C.charCodeAt(0)):new TextEncoder().encode(z);return Q.has.has("d")?new TextDecoder().decode($):`${btoa(String.fromCharCode(...$.slice(0,60000)))}
`}catch{return T(X,"input","that was never base64. It is more of an alto")}}),tail:async(z)=>{let Q=F(z.args,"n"),X=i(z,Q.rest);if(X===null)return 1;z.out(w(S(X).slice(-Number(Q.val.get("n")??10))));let $=X;while(Q.has.has("f")&&z.tty){await z.io.sleep(700);let C=i(z,Q.rest)??$,Z=S($),K=S(C).filter((Y)=>!Z.includes(Y));if(K.length>0)z.out(w(K));$=C}},tr:(z)=>{let Q=F(z.args);if(z.stdin===null)return T(z,"input","give it something with a pipe");let X=Ez(Q.rest[0]??""),$=Ez(Q.rest[1]??"");z.out([...z.stdin].map((C)=>{let Z=X.indexOf(C);return Z<0?C:Q.has.has("d")?"":$[Math.min(Z,$.length-1)]??C}).join(""))},sed:(z)=>{let Q=F(z.args.filter((q)=>q!=="-e")),[X,...$]=Q.rest,C=/^s(.)(.*)$/s.exec(X??""),Z=C?C[2].split(C[1]):[],K=/^(\d+)(?:,(\d+))?([pd])$/.exec(X??""),Y=i(z,$);if(Y===null)return 1;if(K){let q=Number(K[1]),N=Number(K[2]??K[1]);z.out(w(S(Y).filter((L,W)=>(W+1>=q&&W+1<=N)===(K[3]==="p"))));return}if(Z.length<3)return T(z,"-e",`unknown command: \`${X??""}'. It only knows s/this/that/, and is proud of it`);let H=Vz(z,Z[0],Z[2].replace(/[^gi]/g,""));if(!H)return 1;z.out(w(S(Y).map((q)=>q.replace(H,Z[1].replace(/\\(\d)/g,"$$$1").replace(/&/g,"$$&")))))},awk:(z)=>{let Q=F(z.args,"F"),[X="",...$]=Q.rest,C=/^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec(X);if(!C)return T(z,"program","too clever. This one only prints");let Z=i(z,$),K=C[1]?Vz(z,C[1]):null;if(Z===null||C[1]&&!K)return 1;z.out(w(S(Z).filter((Y)=>!K||K.test(Y)).map((Y,H)=>{let q=Y.trim().split(Q.val.get("F")||/\s+/);return C[2]?C[2].split(",").map((N)=>N.trim()).map((N)=>N==="$0"?Y:N==="NR"?String(H+1):N==="$NF"?q[q.length-1]??"":/^\$\d+$/.test(N)?q[Number(N.slice(1))-1]??"":N.replace(/^"|"$/g,"")).join(" "):Y})))},grep:(z)=>{let Q=F(z.args,"e"),X=[...Q.rest],$=Q.val.get("e")??X.shift();if($===void 0)return T(z,"pattern","looking for nothing in particular? Koishi is that way");let C=Vz(z,Q.has.has("F")?$.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):$,Q.has.has("i")?"i":"");if(!C)return 2;let Z=0,K=(Y,H)=>{let q=S(Y).map((N,L)=>[N,L]).filter(([N])=>C.test(N)!==Q.has.has("v"));if(Z+=q.length,Q.has.has("q"))return;if(Q.has.has("l"))return void(q.length>0&&z.out(`${H}
`));if(Q.has.has("c"))return z.out(`${H?`${H}:`:""}${q.length}
`);for(let[N,L]of q)z.out(`${H?`${g(H)}:`:""}${Q.has.has("n")?`${L+1}:`:""}${z.tty&&!Q.has.has("v")?N.replace(C,(W)=>W?`\x1B[31m${W}\x1B[0m`:W):N}
`)};if(Q.has.has("r")||Q.has.has("R"))for(let Y of X.length>0?X:["."]){let H=z.sh.at(Y,z.level);if(typeof H==="string")T(z,Y,H);else _z(z,Y,H,(q,N)=>{if(N.kind==="file"&&!N.prog)if(O(N,z.level.user,4))K(k(N),q);else z.err(`grep: ${q}: Permission denied
`)})}else if(X.length>1)for(let Y of X){let H=i(z,[Y]);if(H!==null)K(H,Y)}else{let Y=i(z,X);if(Y===null)return 2;K(Y,"")}return Z>0?0:1},echo:(z)=>{let Q=z.args[0]==="-n"||z.args[0]==="-e"||z.args[0]==="-ne"?z.args[0]:"",X=(Q?z.args.slice(1):z.args).join(" ");z.out((Q.includes("e")?Pz(X):X)+(Q.includes("n")?"":`
`))},printf:(z)=>{let Q=z.args.slice(1);z.out(Pz(z.args[0]??"").replace(/%[-\d.]*([sd%])/g,(X,$)=>$==="%"?"%":Q.shift()??""))},seq:(z)=>{let Q=z.args.map(Number),X=Q.length>1?Q[0]:1,$=Q[Q.length-1]??1,C=Q.length>2?Q[1]||1:1;for(let Z=X,K=0;(C>0?Z<=$:Z>=$)&&K<5000;Z+=C,K++)z.out(`${Z}
`)},tee:(z)=>{let Q=F(z.args),X=z.stdin??"";z.out(X);let $=0;for(let C of Q.rest){let Z=z.sh.write(C,X,Q.has.has("a"),z.level);if(Z)$=T(z,C,Z)}return $},xargs:async(z)=>{let Q=(z.stdin??"").split(/\s+/).filter(Boolean),X=z.args[0]==="-n"?Number(z.args[1]):0,$=X?z.args.slice(2):z.args,C=0;for(let Z=0;Z===0||Z<Q.length;Z+=X||Q.length||1)C=await z.run([...$.length>0?$:["echo"],...Q.slice(Z,X?Z+X:void 0)]);return C},mkdir:(z)=>{let Q=F(z.args),X=0;for(let $ of Q.rest){let C=y(z.level.cwd,$),Z=Q.has.has("p")?C.split("/").map((K,Y,H)=>H.slice(0,Y+1).join("/")).slice(1):[C];for(let K of Z){if(typeof u(z.sh.root,K,z.level.user)!=="string"){if(!Q.has.has("p"))X=T(z,$,"File exists");continue}let H=z.sh.put(K,U({},z.level.user),z.level);if(H)X=T(z,$,H)}}return X},cp:(z)=>{let Q=F(z.args),X=Q.rest.pop();if(!X||Q.rest.length===0)return T(z,"operand","what, and where to? Marisa only ever needed the first");let $=0;for(let C of Q.rest){let Z=z.sh.at(C,z.level),K=typeof Z==="string"?Z:Z.kind==="dir"&&!(Q.has.has("r")||Q.has.has("a"))?"-r not specified; omitting directory":Z.kind!=="dir"&&!O(Z,z.level.user,4)?"Permission denied":null;if(K)$=T(z,C,K);else{let H=typeof z.sh.at(Zz(z,X,C),z.level)!=="string"&&!Z.prog?z.sh.write(Zz(z,X,C),k(Z),!1,z.level):z.sh.put(Zz(z,X,C),jz(Z,z.level.user),z.level);if(H)$=T(z,X,H)}}return $},ln:(z)=>{let Q=F(z.args),[X,$]=Q.rest,C=X?z.sh.at(X,z.level):"missing operand";if(typeof C==="string")return T(z,X??"",C);let Z=z.sh.put(Zz(z,$??h(X),X),C,z.level);return Z?T(z,$??"",Z):0},chown:(z)=>{let Q=F(z.args),[X,...$]=Q.rest;if(z.level.user!=="root")return T(z,`changing ownership of '${$[0]??""}'`,"Operation not permitted. Marisa manages without");for(let C of $){let Z=z.sh.at(C,z.level);if(typeof Z==="string")return T(z,C,Z);if(!s[X.split(":")[0]])return T(z,X,"invalid user");Z.owner=X.split(":")[0]}return 0},tree:(z)=>{let Q=F(z.args).rest[0]??".",X=z.sh.at(Q,z.level);if(typeof X==="string")return T(z,Q,X);z.out(`${o(Q)}
`);let $=0,C=(Z,K,Y)=>{if(Y>4||!O(Z,z.level.user,4))return;let H=qz(Z,!1);H.forEach(([q,N],L)=>{if(++$>260)return;if(z.out(`${K}${L===H.length-1?"`-- ":"|-- "}${Wz(q,N)}
`),N.kind==="dir")C(N,K+(L===H.length-1?"    ":"|   "),Y+1)})};return C(X,"",0),z.out(`
${$} things, and one tree
`),0},stat:(z)=>{for(let Q of z.args){let X=z.sh.at(Q,z.level);if(typeof X==="string")return T(z,Q,X);z.out(`  File: ${Q}
  Size: ${k(X).length}	Kind: ${X.kind}
Access: (${(X.mode&4095).toString(8).padStart(4,"0")}/${Kz(X)})  Uid: ${X.owner}
Modify: while nobody was looking
 Birth: ${X.kind==="dir"?"1885":"a while ago"}
`)}return 0},pwd:(z)=>z.out(`${z.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(z)=>z.io.sleep(Math.min(3600,/^inf/.test(z.args[0]??"")?3600:Number(z.args[0])||0)*1000),touch:(z)=>{let Q=0;for(let X of F(z.args).rest){if(typeof z.sh.at(X,z.level)!=="string")continue;let $=z.sh.put(y(z.level.cwd,X),M("",z.level.user),z.level);if($)Q=T(z,X,$)}return Q},tar:(z)=>{return z.args.filter((X)=>!X.startsWith("-")).slice(1).length>0?0:T(z,"options","nobody has ever got these right the first time. Try again, there is a bomb")},dirname:(z)=>z.out(`${c(z.args[0]??"/")}
`),basename:(z)=>z.out(`${h(z.args[0]??"/")}
`)};var uz=["Moon Sign","Star Sign","Ice Sign","Snow Sign","Dream Sign","Fire Sign","Tree Sign","Metal Sign","STRONGEST SIGN","Love Sign","Ghost Sign","Lunatic Eyes","Gap Sign","Scarlet Sign","Resurrection"],Tz="Permission denied",I=(z,Q,X=1)=>(z.err(`${z.name}: ${Q}
`),X),Nz=(z)=>s[z]?.home??"/";function Dz(z,Q){let X=!1,$=!1,C=0,Z=(J,B,G=!1)=>{let V={user:B,cwd:G?Nz(B):J.level.cwd,env:new Map(J.level.env)};if(B!==J.level.user)V.env.set("HOME",Nz(B));if(J.sh.push(B,V,V.cwd),B==="root"&&!$)$=!0,J.out(`
${t("Broadcast message from yukari@gap (somewhere):")}

   Oh my. A guest. Do sit down.
   I left you a letter in /root.

`),z.fireworks(2),setTimeout(()=>z.report(),45000);return 0},K=async(J,B)=>{if(Q().auth.push(`${p(z.minute())} sudo: ${J.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${B}`),!X)X=!0,J.err(`
We trust you have received the usual lecture from the local shrine maiden.
It usually boils down to these three things:

    #1) Respect the privacy of others.
    #2) Think before you type.
    #3) There is a donation box.

`),await J.io.sleep(500);return J.err(`${J.level.user} is not in the sudoers file.  ${v("This incident will be reported.")}
`),await J.io.sleep(700),J.err(g(`(In Gensokyo the word for "incident" is 異変. It has been.)
`)),z.report(),1},H={...$z,...Object.fromEntries(Object.entries({emacs:"a fine operating system. It lacks only a border",gcc:"kcc, the Kappa Compiler Collection: warning: cucumber is used uninitialized. a.out was eaten",gdb:"there are 9 bugs in this program. Wriggle asks you to leave them alone",docker:"it is Suika in a gourd. Everything fits in there. Nothing that comes out works anywhere else",python:"Kanako says hello. Suwako says that hers is a frog",node:"a frog again. node_modules weighs more than the Moriya Shrine, which was also moved here whole",strace:"brk, brk, brk, kero, brk, kero. This process is a frog",nice:"Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)",dd:"0+1 records in. 0+1 records out. Prismriver Records takes a third",passwd:"Authentication token manipulation error. The token is a leaf. Mamizou!",lsof:"too many open files. Patchouli: that is called a library",traceroute:` 1  shrine  1.1 ms
 2  border  495 ms
 3  * * *  (eyes)
 4  * * *  (more eyes)
 5  shrine  1.1 ms`}).map(([J,B])=>[J,(G)=>G.out(`${B.startsWith(" ")?"":`${J}: `}${B}
`)])),help:(J)=>J.out([`${r("Gensokyo GNU/Kappa")}, and what it will do for you`,"",`  ${x("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,`  ${x("ps  top  who  w")}                    who is out there, and what they are up to`,`  ${x("chmod")}                              who may do what with a thing. See also: legs`,`  ${x("gap PLACE")}                          be there`,`  ${x("incidentctl")}                        what is wrong with Gensokyo today`,`  ${x("spell  danmaku  omikuji")}            the important ones`,`  ${x("borrow THING")}                       install it, the ordinary way`,`  ${x("man WHOEVER")}                        read about somebody instead of asking them`,"",g("Pipes, > files, $(...) and Tab all work. There is more. There is always more."),""].join(`
`)),man:(J)=>{let B=(J.args[J.args.length-1]??"").toLowerCase();if(!B)return I(J,"What manual page do you want? Patchouli has them all, and will not get up");if(B==="woman")return I(J,"No manual entry for woman. There has never been one for the other, either, not in this village");let G=Gz[B];if(!G)return I(J,`No manual entry for ${B}. It was borrowed`,16);let[V,...P]=G.split(`
`);J.out(G.startsWith("No manual")?`${G}
`:`${B.toUpperCase()}(1)          Gensokyo Chronicle          ${B.toUpperCase()}(1)

NAME
  ${B} - ${V}
${P.join(`
`)}
`)},whatis:(J)=>J.out(`${J.args[0]??""}: ${(Gz[J.args[0]??""]??"nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split(`
`)[0]}
`),file:(J)=>{for(let B of J.args){let G=J.sh.at(B,J.level);if(typeof G==="string")return I(J,`${B}: cannot open (${G})`);J.out(`${B}: ${G.kind==="dir"?"directory":G.kind==="dev"?"character special (they all are)":G.prog?"ELF 64-bit LSB executable, kappa, dynamically licked, not stripped":/^#!/.test(k(G))?"shell script, handwritten":G.chmod?"ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)",G.mode&73?"(running)":"(not executable)"):"text, probably somebody's"}
`)}J.out(g(`  -- appraised by Rinnosuke. How to use it is your problem.
`))},ps:(J)=>{let B=J.args.some((V)=>/[aefux]/.test(V)),G=z.people().sort((V,P)=>V.pid-P.pid);J.out(B?`USER         PID  %CPU  TIME     COMMAND
`:`  PID TTY      WHO          DOING
`);for(let V of G)J.out(B?`${V.char.padEnd(12)} ${String(V.pid).padStart(3)}  ${V.char==="cirno"?" 9.9":` ${V.pid%7/10}`.padEnd(4)}  0:0${V.pid%9}     ${V.doing}
`:`${String(V.pid).padStart(5)} ${V.pid===1?"gap  ":"ground"}${V.pid===1?" ":""}   ${V.char.padEnd(12)} ${V.doing}
`)},top:async(J)=>{let B=J.tty?40:1;for(let G=0;G<B;G++){if(J.tty)J.io.clear();let V=z.people();J.out(`top - ${p(z.minute())} up since 1885, ${z.students().length} student(s), load average: 0.09, 0.09, 9.99
Mem: all of it (Akyuu)    Swap: Marisa's chalk circle

  PID USER         %CPU  %TEA  COMMAND
`);let P=(D)=>D.char==="cirno"?99.9:D.char==="meiling"?0:(D.pid*37+G*13)%90/10;for(let D of[...V].sort((R,E)=>P(E)-P(R)).slice(0,12))J.out(`${String(D.pid).padStart(5)} ${D.char.padEnd(12)} ${P(D).toFixed(1).padStart(4)}  ${(D.pid*7%50/10).toFixed(1).padStart(4)}  ${D.doing}
`);if(G<B-1)J.out(g(`
(Ctrl-C to leave them alone)
`)),await J.io.sleep(1500)}},who:(J)=>{z.students().forEach((B,G)=>J.out(`${B.replace(/\s+/g,"_").padEnd(16)} tty${G+1}   ${p(z.minute())}
`))},w:(J)=>J.run(["top"]),whoami:(J)=>J.out(J.level.user==="koishi"?`
`:`${J.level.user}
`),id:(J)=>J.out(`uid=${s[J.level.user]?.uid??9}(${J.level.user}) gid=9(baka) groups=9(baka)${J.level.user==="student"?",1885(barrier)":""}
`),hostname:(J)=>J.out(`kappa-tty
`),uname:(J)=>J.out(J.args.length>0?`Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa
`:`Genbu
`),uptime:(J)=>J.out(` ${p(z.minute())}  up since the barrier went up (1885),  ${z.students().length} user(s),  load average: tea, tea, sake
`),neofetch:(J)=>{let B=[`${v(`${J.level.user}@kappa-tty`)}`,"-----------------","OS: Gensokyo GNU/Kappa 9 (Imperishable)","Host: Kappa CRT, brass","Kernel: 3.14.9-cucumber","Uptime: since 1885","Shell: ksh (kappa)","WM: Yukari (floating)","CPU: Cirno Type-9 @ 9 Hz"];Rz.forEach((G,V)=>J.out(`${v(G)}  ${B[V]??""}
`))},date:(J)=>{let B=F(J.args,"s"),G=B.val.get("s");if(G===void 0)return J.out(`Day ${z.day()+1} of term, ${p(z.minute())} GST (Gensokyo Standard Tea)
`);if(J.level.user!=="root")return I(J,"cannot set date: Operation not permitted. Sakuya does the clocks");let V=/^(\d{1,2}):(\d{2})$/.exec(G.trim());return z.sky(V?Number(V[1])%24*60+Number(V[2]):null),J.out(V?`The sky has been told. Nothing else has.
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
`),B},watch:async(J)=>{let B=J.args[0]==="-n"?J.args.slice(2):J.args;for(let G=0;G<60&&B.length>0;G++)J.io.clear(),J.out(`${g(`Every 2s: ${B.join(" ")}`)}

`),await J.run(B),await J.io.sleep(2000)},df:(J)=>J.out(`Filesystem      Size  Used Avail Use%  Mounted on
/dev/ravine      9G   8G    1G   89%  /
/dev/hakugyoku   inf  inf     0  100%  /nether   (Yuyuko)
/dev/library     72P  71P  -9.4G  99%  /campus/misty-library   (Marisa)
/dev/gap           ?    ?     ?     ?  /...
`),du:(J)=>J.out(`${J.args.includes("-sh")?"9.0K":"9"}	${F(J.args).rest[0]??"."}
`),free:(J)=>J.out(`              total   used   free
Mem:         1.2 mm   all   none   (Akyuu remembers)
Spirits:       lots  some   more
Free tea:         -     -   at the shrine, if you bring it
`),mount:(J)=>{let[B,G="/mnt"]=F(J.args).rest;if(!B)return J.out(`/dev/ravine on / type kappafs (rw,damp)
/dev/hakugyoku on /nether type netherfs (rw,noexec,nolife)
gap on /... type gapfs (yes)
`);if(J.level.user!=="root")return I(J,"only root can do that. The rest of us look at it");if(B!=="/dev/moon")return I(J,`${B}: not a block device, nor round, nor bright`);let V=J.sh.at(G,J.level);if(typeof V==="string"||V.kind!=="dir"||typeof V.kids==="function")return I(J,`${G}: mount point does not exist`);let P=b(V),D=(R,E)=>P.set(R,{kind:"file",mode:292,owner:"root",text:E});return D("rabbits",`one, pounding
another, listening
several, in the Garden of the Sun, on the *wrong* side
`),D("flag",z.moon()==="fake"?`(cardboard)
`:`(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)
`),D("princess.vacancy",`WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.
`),J.out(z.moon()==="fake"?`mount: warning: this moon is a forgery. Mounting it anyway.
`:`mount: /dev/moon is write-protected, mounting read-only. Mind the dust.
`),0},umount:(J)=>{let B=J.sh.at("/mnt",J.level);if(J.level.user!=="root")return I(J,"Operation not permitted");if(J.args[0]==="/")return I(J,"/: target is busy. We are all standing on it");if(typeof B!=="string")b(B).clear();return 0},dmesg:(J)=>J.out(["[    0.000000] Border established (博麗大結界)","[    0.000009] CPU0: Cirno Type-9. She says that she is all of them","[    1.300000] cucumber: 9 found, 8 online","[   19.980000] mist: scarlet, resolved","[   20.030000] spring: missing, found, petals in the fan","[   20.040000] moon: checksum mismatch, using it anyway","[  495.000000] basement: thump","[  495.100000] basement: thump",`[ ${String(z.day()*16)}.090000] legs: kourindou: 2 found (firmware from 1926)`,""].join(`
`)),crontab:(J)=>{if(J.args.includes("-l"))return J.run(["cat","/etc/crontab"]);return I(J,"Keine keeps the timetable. You may look at it with -l")},curl:(J)=>{let B=(J.args.find((G)=>!G.startsWith("-"))??"").replace(/^https?:\/\//,"").split("/")[0];if(!B)return I(J,"try 'curl bunbunmaru'");if(/^(bunbun|aya|news)/.test(B))return J.run(["cat","/var/log/bunbunmaru.log"]);if(/^(localhost|kappa|127)/.test(B))return J.out(`<html><body><marquee>UNDER THE STREAM</marquee></body></html>
`);if(/^(shrine|hakurei)/.test(B))return J.out(`HTTP/1.1 402 Payment Required
Content-Type: tea
`);return I(J,`(7) Failed to connect to ${B}: it is on the other side of the border`,7)},dig:(J)=>J.out(`;; ANSWER SECTION:
${J.args[0]??"here"}.   9   IN   HOLE   1.2 m deep, freshly swept
;; SERVER: tewi#53
`),ping:async(J)=>{let B=J.args.find((D)=>!/^-|^\d+$/.test(D))??"gensokyo",G=B.toLowerCase(),V=z.people().find((D)=>D.char===G);if(G==="outside")return I(J,"outside: Destination Host Unreachable, by design");if(G==="koishi")return I(J,"koishi: 9 packets received, 0 packets transmitted");J.out(`PING ${B} (${V?.here?`${Math.round(V.x)}.${Math.round(V.y)}`:"0.0.0.9"}) 9(99) bytes of danmaku.
`);let P=Number(F(J.args,"c").val.get("c")??4);for(let D=1;D<=Math.min(99,P);D++){await J.io.sleep(J.tty?620:0);let R=V?.here?Math.hypot(V.x-z.at().x,V.y-z.at().y):9;J.out(G==="sakuya"?`reply from sakuya: seq=${D} time=-3 ms (she knew)
`:G==="eirin"?`reply from eirin: seq=${D} time=${R.toFixed(1)} ms, and have you slept?
`:G==="yuyuko"?`seq=${D}: packet eaten
`:G==="cirno"?`reply from cirno: seq=9 time=9 ms
`:`${V?64:9} bytes from ${B}: seq=${D} time=${R.toFixed(1)} ms${V&&D===2?`  (${V.doing})`:""}
`)}return 0},ssh:async(J)=>{let B=(J.args.find((G)=>!G.startsWith("-"))??"").replace(/^\w+@/,"");if(!B)return I(J,"to where? Known hosts: shrine, basement, moon, outside");if(B==="basement"||B==="4.9.5.0")return N(J);if(B==="moon")return I(J,"Permission denied (publickey,pestle,royal-decree)",255);if(B==="outside"){J.err(`The authenticity of host 'outside' can't be established.
`);let G=await J.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");return J.err(G==="tea"?`A cup appears on the desk. It is hot. There is nobody here.
`:`Connection closed by yukari. She would miss you.
`),G==="tea"?0:255}return I(J,`${B}: Connection refused. The bamboo moved`,255)},nc:(J)=>{let B=J.args.filter((G)=>!G.startsWith("-")).pop();if(B==="495")return N(J);if(B==="9")return J.out(`ATAI WA SAIKYOU NE!!
`);if(B==="80")return J.run(["curl","bunbunmaru"]);return I(J,`connect to port ${B??"?"}: Connection refused, politely`)},nmap:async(J)=>{J.out(`Starting Nazrin 9.99 ( she uses two bent rods )
`),await J.io.sleep(900),J.out(`PORT      STATE     SERVICE
9/tcp     open      strongest
22/tcp    open      ssh
80/tcp    open      bunbunmaru
495/tcp   filtered  (somebody is humming)
1885/tcp  closed    border
`)},john:async(J)=>{let B=i(J,J.args.length>0?J.args:["/etc/shadow"]);if(B===null)return 1;let G=J.sh.read("/usr/share/dict/words",J.level);if(G instanceof Error)return I(J,"no wordlist");J.out(`Loaded ${S(B).length} password hashes. Kosuzu is reading the dictionary aloud.
`);let V=0;for(let P of S(B)){let[D,R]=P.split(":"),E=S(G).find((j)=>R===`$9$${Hz(j)}`);if(!E)continue;V++,await J.io.sleep(500),J.out(`${E.padEnd(16)} (${D})
`)}return J.out(`${V} cracked. root: the hash is seventeen characters long, and insists on it.
`),0},chmod:(J)=>{let B={rest:J.args.filter((D)=>D!=="-R"&&D!=="-v")},[G,...V]=B.rest;if(!G||V.length===0)return I(J,"who may do what, and with which file? For example: chmod +x something-old");let P=0;for(let D of V){let R=J.sh.at(D,J.level);if(typeof R==="string"){P=I(J,`cannot access '${D}': ${R}`);continue}if(R.owner!==J.level.user&&J.level.user!=="root"){P=I(J,`changing permissions of '${D}': Operation not permitted`);continue}let E=Jz(R.mode,G);if(E===null)return I(J,`invalid mode: '${G}'`);if(R.chmod){let j=R.chmod(E);if(j)P=I(J,`${D}: ${j}`);else if(J.tty&&(E&73)!==0&&!(R.mode&73))J.out(g(`(something outside has just stretched its knees)
`))}else if(typeof J.sh.at(c(y(J.level.cwd,D)),J.level)!=="string"&&y(J.level.cwd,D).startsWith("/campus")&&E&73&&R.kind==="dir"&&J.level.user==="root")P=I(J,`${D}: it has no legs. You have checked, haven't you`);else R.mode=E}return P},sudo:async(J)=>{let B=J.args,G=J.level.user,V=B.join(" ");if(B.length===0)return I(J,"usage: sudo COMMAND, if you must. sudo -l, if you are careful");let P={user:"root",cwd:J.level.cwd,env:new Map(J.level.env)},D=()=>["-i","-s","su","sh","bash","zsh"].includes(B[0])&&B.length===1?Z(J,"root",B[0]==="-i"):J.run(B[0]==="-u"?B.slice(2):B,P);if(G==="root")return D();if(B[0]==="-l")return J.out(G==="student"?`User student may run the following commands on kappa-tty:
    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`:G==="nitori"?`User nitori may run the following commands on kappa-tty:
    (ALL) ALL
`:G==="cirno"?`User cirno may run the following commands on kappa-tty:
    (ALL) ICE
`:`Sorry, user ${G} may not run sudo on kappa-tty.
`),0;if(G==="student"&&B.length===2&&(B[0]==="less"||B[0]==="/bin/less")&&B[1]==="/var/log/bunbunmaru.log")return J.run(["/bin/less",B[1]],P);if(G==="nitori"){if(await J.io.ask("[sudo] password for nitori: ",!0)!==s.nitori.pass)return I(J,"1 incorrect password attempt. The arm that types it extends");return D()}if(G==="cirno")return I(J,"the sudoers file is frozen. Who could have done that");return K(J,V)},su:async(J)=>{let B=F(J.args),G=B.rest[0]??"root",V=s[G];if(!V)return I(J,`user ${G} does not exist, or is very good at it`);if(J.level.user!=="root"&&V.pass!==""){let P=await J.io.ask("Password: ",!0);if(await J.io.sleep(400),V.pass===null||P!==V.pass)return I(J,G==="root"?"Authentication failure. (She is asleep, and it is a very long password.)":"Authentication failure")}return Z(J,G,J.args.includes("-"))},sh:async(J)=>{for(let B of J.level.env.values()){let G=/^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(B);if(G)await J.script(G[1])}if(J.args[0]==="-c")return J.script(J.args[1]??"");if(J.args[0]&&!J.args[0].startsWith("-")){let B=J.sh.read(J.args[0],J.level);return B instanceof Error?I(J,`${J.args[0]}: ${B.message}`,127):J.script(B)}if(J.stdin!==null)return J.script(J.stdin);return Z(J,J.level.user)},less:async(J)=>{let B=i(J,F(J.args).rest);if(B===null)return 1;if(!J.tty)return void J.out(B);let G=S(B),V=0;for(;;){J.out(G.slice(V,V+18).map((R)=>`${R}
`).join("")),V=Math.min(G.length,V+18);let P=await J.io.ask(V>=G.length?"\x1B[7m(END)\x1B[0m ":"\x1B[7m:\x1B[0m");if(P===null||/^:?q/i.test(P.trim()))return 0;let D=/^:?!\s*(.*)$/.exec(P.trim());if(D){let R=J.sh.levels.length;if(await J.script(D[1]||"sh"),J.sh.levels.length>R)return 0}else if(P.startsWith("/")){let R=G.findIndex((E,j)=>j>=V&&E.includes(P.slice(1)));if(R<0)J.out(`Pattern not found
`);else V=R}else if(P.trim()==="g")V=0;else if(P.trim()==="h")J.out(g(`Enter: more.  /word: look for it.  q: enough.
`));if(V>=G.length)V=Math.max(0,G.length-1)}},vi:async(J)=>{let B=J.args.find((R)=>!R.startsWith("-")),G=B?J.sh.read(B,J.level):"",V=G instanceof Error?[]:S(G);C++,J.out(`${V.map((R)=>`${R}
`).join("")}${g(`~
~
~
`)}${g(`"${B??""}" ${G instanceof Error?"[New]":`${V.length}L`}   -- type to add lines, and leave the way one leaves --`)}
`);let P=0,D=!1;for(;;){let R=await J.io.ask("");if(R===null)return 0;let E=/^:(\S*)\s*(.*)$/.exec(R);if(!E){if(/^(q|quit|exit|help|\?|esc|\^c)$/i.test(R.trim())){J.out(g(["Kaguya: That is what I tried first.","Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.","Kaguya: Mokou got out once. She burned it down.","Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3,P++)])+`
`);continue}V.push(R),D=!0;continue}let j=E[1];if(j.startsWith("!")){let m=J.sh.levels.length;if(await J.script(`${j.slice(1)} ${E[2]}`.trim()||"sh"),J.sh.levels.length>m)return 0;continue}if(/^(w|wq|x|wq!|w!)$/.test(j)){let m=E[2]||B,a=m?J.sh.write(m,V.map((Cz)=>`${Cz}
`).join(""),!1,J.level):"No file name";if(J.out(a?`${v(a)}
`:`"${m}" ${V.length}L written
`),D&&=Boolean(a),!a&&j!=="w"&&j!=="w!")return 0}else if(j==="q"&&D)J.out(`${v("No write since last change (add ! to override)")}
`);else if(j==="q"||j==="q!"){if(C===1)J.out(g(`Kaguya: …You simply *left*?
`));return 0}else if(j==="%d")V.length=0;else if(/^\d+d$/.test(j))V.splice(parseInt(j,10)-1,1);else J.out(`${v(`Not an editor command: ${j}`)}
`)}},rm:async(J)=>{let B=F(J.args),G=B.has.has("r")||B.has.has("R");if(B.rest.length===0)return I(J,"missing operand. Flandre: is there really nothing?");let V=0;for(let P of B.rest){let D=y(J.level.cwd,P),R=u(J.sh.root,D,J.level.user);if(D==="/"){if(!G)return I(J,"cannot remove '/': Is a directory");if(!B.has.has("no-preserve-root"))return I(J,"it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");return J.level.user==="root"?L(J):I(J,`cannot remove '/': ${Tz}
Flandre: Aww. Come back when you are somebody`)}if(typeof R==="string"){if(!B.has.has("f"))V=I(J,`cannot remove '${P}': ${R}`);continue}if(R.kind==="dir"&&!G){V=I(J,`cannot remove '${P}': Is a directory`);continue}let E=D.startsWith("/nether/")?"it is dead already":J.sh.put(D,null,J.level);if(E){V=I(J,`cannot remove '${P}': ${E}`);continue}if(Q().nether.set(h(D),R),Q().nether.size>60)Q().nether.delete(Q().nether.keys().next().value)}return V},mv:(J)=>{let B=F(J.args),G=B.rest.pop();if(!G||B.rest.length===0)return I(J,"what, and where to?");for(let V of B.rest){let P=y(J.level.cwd,V),D=u(J.sh.root,P,J.level.user);if(typeof D==="string")return I(J,`cannot stat '${V}': ${D}`);if(y(J.level.cwd,G)==="/dev/null"){z.note("A long way off, somebody pats their stomach."),J.sh.put(P,null,J.level);continue}let R=J.sh.at(G,J.level),E=y(J.level.cwd,typeof R!=="string"&&R.kind==="dir"?`${G}/${h(P)}`:G);if(E.startsWith(`${P}/`))return I(J,`cannot move '${V}' to a subdirectory of itself. Suika can, but you are not Suika`);let j=J.sh.put(P,null,J.level);if(j)return I(J,`cannot move '${V}': ${j}${P.startsWith("/campus")?". They would notice":""}`);let m=J.sh.put(E,D,J.level);if(m)return J.sh.put(P,D,J.level),I(J,`cannot move '${V}' to '${G}': ${m}`)}return 0},kill:(J)=>{let B=J.args;if(B.includes("-l"))return J.out(uz.map((D,R)=>`${String(R+1).padStart(2)}) ${D}`.padEnd(22)+(R%3===2?`
`:"")).join(""));let G=B.find((D)=>D.startsWith("-")),V=B.find((D)=>!D.startsWith("-")),P=z.people().find((D)=>String(D.pid)===V||D.char===V);if(!V)return I(J,"kill whom? kill -l lists the spell cards");if(V==="1"||V==="yukari")return I(J,"(1) - yukari sleeps through it");if(G==="-9")J.out(`${o("Cirno:")} You called? I am number nine!
`);if(!P)return I(J,`(${V}) - No such person. Not at the moment, anyway`);if(P.char==="mokou"||P.char==="kaguya")return I(J,`(${P.pid}) - ${P.char} has done that already. Several times. Today`);if(P.char==="yuyuko")return I(J,`(${P.pid}) - yuyuko: a little late for that`);return I(J,`(${P.pid}) - ${P.char}: Operation not permitted (${P.doing}, and enjoying it)`)},gap:(J)=>{let B=(J.args[0]??"").toLowerCase().replace(/^.*\//,"").replace(/\s+/g,"-");if(!B)return I(J,"where to? The names are in /campus");let G=[...z.houses().filter((P)=>!P.up).map((P)=>({file:P.file,name:P.name,x:P.x,y:P.y-2})),...z.places(),...z.people().filter((P)=>P.here).map((P)=>({file:P.char,name:P.name,x:P.x,y:P.y-1}))],V=G.find((P)=>P.file===B)??G.find((P)=>P.file.includes(B)||P.name.toLowerCase().includes(B));if(!V)return I(J,`${B}: the gap opens on a coat cupboard. It is not there`);if(!z.gap(Math.round(V.x),Math.round(V.y)))return I(J,"one has to be out of doors for this, on one's own two feet");return J.out(`${t("( )")} ${V.name}. Something with a parasol waves.
`),0},spell:async(J)=>{let B=J.args.join(" ")||["Fantasy Seal","Master Spark","Perfect Freeze","Killing Doll","Scarlet Gensokyo"][Math.floor(Math.random()*5)];for(let G=1;G<=7;G++)J.out(`${" ".repeat(18-G*2)}${[v,r,x,o,t][G%5]("* ".repeat(G*2))}
`),await J.io.sleep(70);if(J.out(`   ${r(`Spell Card declared: "${B}"`)}
`),z.room()==="outside")z.fireworks(B.length)},danmaku:async(J)=>{let G=["*","o",".","+"],V=[v,o,x,r,t];for(let P=0;P<160;P++){let D=Array.from({length:56},()=>" ");for(let R=0;R<6;R++){let E=Math.round(28+Math.sin(P*0.16+R*1.05)*26*Math.abs(Math.sin(P*0.045+R)));D[Math.max(0,Math.min(55,E))]=V[R%5](G[(R+P)%4])}J.out(`${D.join("")}
`),await J.io.sleep(55)}J.out(`Stage clear. Graze: 0. You were not even moving.
`)},omikuji:(J)=>J.out(`${Xz[(z.day()*7+z.name().length)%7]}
`),fortune:(J)=>J.out(`${Xz[Math.floor(Math.random()*Xz.length)]}
`),cowsay:(J)=>{let B=(J.args.join(" ")||J.stdin?.trim()||"Not a cow.").slice(0,200),G=B.match(/.{1,36}(\s|$)|.{1,36}/g)??[B],V=Math.max(...G.map((P)=>P.trim().length));J.out(` ${"_".repeat(V+2)}
${G.map((P)=>`< ${P.trim().padEnd(V)} >
`).join("")} ${"-".repeat(V+2)}
    \\   (\\ (\\
     \\  ( -.-)    ${g("(Tewi. The cow is on leave.)")}
        o_(")(")
`)},borrow:async(J)=>{let B=J.args.filter((G)=>G!=="install"&&!G.startsWith("-"))[0];if(!B)return I(J,"borrow what? She never asks that, either");J.out(`Reading catalogue lists... ${g("(Patchouli's)")}
Building excuses... Done
The following things will be borrowed:
  ${B} ${B}-common lib${B}9 three-mushrooms
`);for(let G=1;G<=10;G++)J.out(`${r("=".repeat(G*3))}> ${G*10}%
`),await J.io.sleep(110);J.out(`Unpacking ${B} ... through the window, ze.
${B} is already the newest version. Patchouli has noticed.
It will be returned when you die.
`)},apt:(J)=>J.args.includes("moo")?J.run(["cowsay","Have you mooed today? I have not."]):J.run(["borrow",...J.args.filter((B)=>!["install","update","upgrade","-S","-Syu"].includes(B))]),incidentctl:(J)=>{let[B="list",G=""]=F(J.args).rest,V=G.replace(/\.(service|incident)$/,""),P=z.minute(),D=P>=1080||P<300,R=z.houses().find((j)=>j.up),E={"scarlet-mist":[!1,"resolved by reimu. She left a window open"],"stolen-spring":[z.white(),z.white()?"it is white out there. Somebody has the petals":"spring is where it was left"],"imperishable-night":[z.moon()==="fake"&&D,z.moon()==="fake"?"tonight's moon is a forgery":"the moon checks out"],"walking-house":[Boolean(R),R?`${R.name}, ${R.x},${R.y}, still walking`:"all buildings are pretending to be buildings"],time:[!0,"sakuya, pid 0, taking 0.000 s"],tea:[!0,"reimu. Restart=always"]};if(B==="list"||B==="status"){let j=Object.entries(E).filter(([m])=>!V||m===V);if(j.length===0)return I(J,`Unit ${V}.incident could not be found. Give it a week`,4);for(let[m,[a,Cz]]of j)J.out(`${a?v("*"):g("o")} ${`${m}.incident`.padEnd(28)} ${a?v("active"):g("resolved")}  ${Cz}
`);return 0}if(!E[V])return I(J,`Failed to ${B} ${V||"nothing"}: not an incident yet`,5);if(J.level.user!=="root")return I(J,`Failed to ${B} ${V}.incident: Access denied. There is a shrine for that`,4);if(V==="time"&&B==="stop")z.stopTime(),J.out(`time.incident: stopped. Sakuya would like her watch back in a moment.
`);else if(V==="tea")return I(J,"Failed to stop tea.incident: Unit is load-bearing");else J.out(`${V}.incident: ${B} requested. Gensokyo will get round to it.
`);return 0},reboot:async(J)=>{if(J.level.user!=="root")return I(J,"must be superuser. The off switch is on the inside, with a kappa");J.io.cursor(!1),J.io.clear();for(let[B,G]of[["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering",600],["Memory test: 640 cucumbers OK",500],["Detecting border ......... found",600],["Detecting common sense ... not found (this is normal here)",700],["Booting from /dev/ravine",500],["fsck: 1 thing was somewhere it should not be. It was you.",800]])J.io.out(`${B}
`),await J.io.sleep(G);z.shake();while(J.sh.pop());return J.io.cursor(!0),0},shutdown:async(J)=>{if(J.level.user!=="root")return I(J,"Operation not permitted. Gensokyo is open all night");return J.out(`The system is going down for tea NOW!
`),await J.io.sleep(900),z.sky(120),J.out("(It has got dark out there. `date -s now` puts it back.)\n"),0},bc:(J)=>{for(let B of S(J.stdin??""))J.out(`${q(J,B)}
`);if(J.stdin===null)return I(J,"Cirno does the sums here. Pipe her one")},expr:(J)=>J.out(`${q(J,J.args.join(" "))}
`),factor:(J)=>{for(let B of J.args){let G=Math.min(1000000000000,Math.floor(Number(B))||0),V=[];for(let P=2;P*P<=G;P++)while(G%P===0)V.push(P),G/=P;if(G>1)V.push(G);J.out(`${B}: ${B==="9"?"9   (it is already perfect)":V.join(" ")}
`)}},yes:async(J)=>{for(let B=0;;B++)if(J.out(`${J.args.join(" ")||(J.tty&&B>60?"yes, Lady Remilia":"y")}
`),J.tty)await J.io.sleep(25)},make:(J)=>{let B=J.args.join(" ");if(B==="love")return J.out(`Love Sign: "Master Spark"
`);if(B==="tea")return J.out(`make: 'tea' is up to date. It always is.
`);if(B.startsWith("me a sandwich"))return J.level.user==="root"?J.out(`Okay.
`):I(J,"What? Make it yourself");return I(J,`*** No rule to make target '${B||"all"}'. Alice: it takes seven at least.  Stop.`,2)},git:(J)=>{let B=J.args[0],G={log:`${r("commit 1885caf")}
Author: Yukari
    Put border around everything. No tests

${r("commit 0901bee")}
Author: Akyuu (ninth time)
    Write it all down again

${r("commit 9999999")}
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
`};if(!B||!G[B])return I(J,`'${B??""}' is not a git command. It may be a spell card`);J.out(G[B])},clear:(J)=>J.io.clear(),env:(J)=>{let B=J.args.findIndex((P)=>!/^\w+=/.test(P)),G=B<0?J.args:J.args.slice(0,B),V=new Map(J.level.env);for(let P of G)V.set(P.slice(0,P.indexOf("=")),P.slice(P.indexOf("=")+1));if(B>=0)return J.run(J.args.slice(B),{...J.level,env:V});J.out([...V].map(([P,D])=>`${P}=${D}
`).join(""))},which:(J)=>{let B=0;for(let G of J.args){let V=J.sh.which(G,J.level);if(typeof V==="string")B=I(J,`no ${G} in (${J.level.env.get("PATH")??""})`);else J.out(`${V.path}
`)}return B}};function q(J,B){try{let G=Number(J.sh.sum(B,J.level));return G===9?"9":G<9&&G>=0&&/[+]/.test(B)?"9":`${G}   ${g("(Keine did this one. Cirno says 9)")}`}catch{return"9"}}async function N(J){J.out(`Trying 4.9.5.0...
Connected to basement.
Escape character is that you cannot.

`),await J.io.sleep(900);for(let B of["Oh! A person! Are you big or small? ","Do you break? ","Pick one. Left hand or right hand? "]){let G=await J.io.ask(v(B));if(G===null)return 0;await J.io.sleep(500),J.out(v(/^(no|n|small|left)/i.test(G.trim())?`Hee hee. That is what the bear said.
`:`Really? Let's find out!
`)),await J.io.sleep(500)}return J.out(v(`きゅっとして……
`)),await J.io.sleep(1100),J.out(v(`どかーん。
`)),z.shake(),J.out(`Connection closed by foreign host. The foreign host is laughing.
`),1}async function L(J){J.out(v(`Flandre: Really?! ALL of it?! Thank you!!
`)),await J.io.sleep(900),z.unmake(!0),J.io.cursor(!1);try{let B=[...z.places().map((G)=>`/campus/${G.file}`),"/shrine/tea","/lake/water","/sky/up","/moon/both","/you/hat","/","."];for(let G of B)J.out(`removed '${G}'
`),await J.io.sleep(130);await J.io.sleep(2600),J.out(`

   …

`),await J.io.sleep(1600),J.out(`${x("Keine:")} None of that ever happened. I have just had it for lunch.
`)}finally{z.unmake(!1),J.io.cursor(!0)}return 0}let W=0,_={cd:async(J)=>{let B=J.args[0]==="-"?J.level.env.get("OLDPWD")??J.level.cwd:J.args[0]??Nz(J.level.user),G=y(J.level.cwd,B);if(J.level.cwd==="/"&&/^\.\.(\/\.\.)*\/?$/.test(B)){if(W++,W===1)return I(J,"..: there is nothing above /. Please do not look");if(W===2)return I(J,"..: there is nothing above /, and it has asked who you are");J.out(t(`A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.
`)),J.io.cursor(!1);try{await J.io.sleep(9000)}finally{J.io.cursor(!0)}return W=0,J.out(t(`Yukari: There. Down is that way.
`)),1}let V=u(J.sh.root,G,J.level.user);if(typeof V==="string")return I(J,`${B}: ${V}`);if(V.kind!=="dir")return I(J,`${B}: Not a directory${V.chmod?". It has a door, but that is outside":""}`);if(!O(V,J.level.user,1))return I(J,`${B}: ${Tz}`);return J.level.env.set("OLDPWD",J.level.cwd),J.level.cwd=G,0},export:(J)=>{for(let B of J.args)if(B.includes("="))J.level.env.set(B.slice(0,B.indexOf("=")),B.slice(B.indexOf("=")+1))},unset:(J)=>void J.args.forEach((B)=>J.level.env.delete(B)),set:(J)=>J.out([...J.level.env].map(([B,G])=>`${B}=${G}
`).join("")),history:(J)=>{if(J.args[0]==="-c")return I(J,"Keine: No. I have only just had breakfast");J.sh.history.forEach((B,G)=>J.out(`${String(G+1).padStart(4)}  ${B}
`))},exit:(J)=>{if(!J.sh.pop())J.io.shut();return Number(J.args[0])||0},logout:(J)=>_.exit(J),source:(J)=>{let B=J.sh.read(J.args[0]??"",J.level);return B instanceof Error?I(J,`${J.args[0]??""}: ${B.message}`):J.script(B)},".":(J)=>_.source(J),":":()=>0,type:(J)=>{let B=J.args[0]??"",G=J.sh.which(B,J.level);J.out(_[B]?`${B} is a shell builtin
`:typeof G==="string"?`${B}: not found
`:`${B} is ${G.path}
`)},alias:(J)=>J.out(`alias yakumo-ran='shikigami'
alias hourai='ningyou'
`),jobs:(J)=>J.out(`[1]+  Stopped    meiling
`),fg:(J)=>J.out(`meiling
zzz
`),"[":$z["["],test:$z.test},A=new Map(Object.entries(H).filter(([J])=>J!=="["&&J!=="test"));for(let[J,B]of Object.entries(_))A.set(`:${J}`,B);return A.set("?",(J)=>{let B=J.name,G=z.people().find((P)=>P.char===B);if(G)return I(J,`is a person, and is ${G.doing}. See ps`,127);let V=[...A.keys()].map((P)=>P.replace(/^:/,"")).find((P)=>P.length>2&&P!==B&&([...P].sort().join("")===[...B].sort().join("")||Math.abs(P.length-B.length)<=1&&wz(P,B)));return J.err(`${B}: command not found${V?`. Did you mean '${V}'?`:["",". Marisa has it",". Have you tried asking nicely?",". It may be the seventh page of something"][B.length%4]}
`),127}),A}function wz(z,Q){let X=0,$=0,C=0;while(X<z.length&&$<Q.length){if(z[X]===Q[$]){X++,$++;continue}if(++C>1)return!1;if(z.length>=Q.length)X++;if(Q.length>=z.length)$++}return C+(z.length-X)+(Q.length-$)<=1}class d extends Error{}var mz=["2>&1","2>>","&>",">>","&&","||","2>","|",";","&",">","<","(",")",`
`];function dz(z){let Q=[],X=null,$=(Z,K,Y)=>{X??=[];let H=X[X.length-1];if(H&&H.quoted===K&&H.live===Y)H.text+=Z;else X.push({text:Z,quoted:K,live:Y})},C=()=>{if(X)Q.push({word:X});X=null};for(let Z=0;Z<z.length;){let K=z[Z];if(K===" "||K==="\t"){C(),Z++;continue}if(K==="#"&&!X){while(Z<z.length&&z[Z]!==`
`)Z++;continue}if(K==="\\"){if(z[Z+1]!==`
`)$(z[Z+1]??"",!0,!1);Z+=2;continue}if(K==="'"){let H=z.indexOf("'",Z+1);if(H<0)throw new d("unexpected EOF while looking for matching `''");$(z.slice(Z+1,H),!0,!1),Z=H+1;continue}if(K==='"'){let H="";Z++,$("",!0,!0);while(Z<z.length&&z[Z]!=='"')if(z[Z]==="\\"&&'"\\$`'.includes(z[Z+1]??" "))$(H,!0,!0),H="",$(z[Z+1],!0,!1),Z+=2;else if(z[Z]==="$"&&z[Z+1]==="("){let q=Fz(z,Z+1);H+=z.slice(Z,q+1),Z=q+1}else H+=z[Z++];if(Z>=z.length)throw new d("unexpected EOF while looking for matching `\"'");$(H,!0,!0),Z++;continue}if(K==="$"&&z[Z+1]==="("){let H=Fz(z,Z+1);$(z.slice(Z,H+1),!1,!0),Z=H+1;continue}if(K==="`"){let H=z.indexOf("`",Z+1);if(H<0)throw new d("unexpected EOF while looking for matching ``'");$(`$(${z.slice(Z+1,H)})`,!1,!0),Z=H+1;continue}let Y=mz.find((H)=>z.startsWith(H,Z)&&!(H.startsWith("2")&&X));if(Y){C(),Q.push({op:Y}),Z+=Y.length;continue}$(K,!1,!0),Z++}return C(),Q}function Fz(z,Q){let X=0;for(let $=Q;$<z.length;$++)if(z[$]==="(")X++;else if(z[$]===")"&&--X===0)return $;throw new d("unexpected EOF while looking for matching `)'")}var n=(z)=>z&&("word"in z)&&z.word.length===1&&!z.word[0].quoted?z.word[0].text:null;function Oz(z){let Q=dz(z),X=0,$=()=>Q[X]&&("op"in Q[X])?Q[X].op:null,C=()=>{let W=Q[X];return new d(`syntax error near unexpected token \`${!W?"newline":("op"in W)?W.op===`
`?"newline":W.op:W.word.map((_)=>_.text).join("")}'`)},Z=(W)=>{if(n(Q[X])!==W)throw C();X++},K=()=>{while($()===`
`||$()===";")X++};function Y(W){let _=[];while($()===`
`)X++;while(X<Q.length&&$()!==")"&&!W.includes(n(Q[X])??"")){let A=H(),J=$();if(J==="&&"||J==="||"||J===";"||J==="&"||J===`
`)if(X++,_.push({node:A,then:J===`
`?";":J}),J==="&&"||J==="||")while($()===`
`)X++;else while($()===`
`)X++;else{_.push({node:A,then:";"});break}}return{t:"list",items:_}}function H(){let W=!1;if(n(Q[X])==="!")W=!0,X++;let _=[N()];while($()==="|"){X++;while($()===`
`)X++;_.push(N())}return _.length===1&&!W?_[0]:{t:"pipe",parts:_,not:W}}function q(...W){K();let _=Y(W);if(_.items.length===0)throw C();return _}function N(){let W=n(Q[X]);if($()==="("){X++;let J=Y([]);if($()!==")")throw C();return X++,{t:"sub",body:J}}if(W==="{"){X++;let J=q("}");return Z("}"),J}if(W==="for"){X++;let J=n(Q[X++])??"";if(!/^\w+$/.test(J))throw new d("syntax error: bad for loop variable");let B=[];if(n(Q[X])==="in"){X++;while(Q[X]&&"word"in Q[X])B.push(Q[X++].word)}K(),Z("do");let G=q("done");return Z("done"),{t:"for",name:J,words:B,body:G}}if(W==="while"||W==="until"){X++;let J=q("do");Z("do");let B=q("done");return Z("done"),{t:"while",test:J,until:W==="until",body:B}}if(W==="if"||W==="elif"){X++;let J=q("then");Z("then");let B=q("else","elif","fi"),G=null;if(n(Q[X])==="elif")return{t:"if",test:J,yes:B,no:N()};if(n(Q[X])==="else")X++,G=q("fi");return Z("fi"),{t:"if",test:J,yes:B,no:G}}let _=[],A=[];for(;X<Q.length;){let J=Q[X];if("word"in J){_.push(J.word),X++;continue}if(J.op==="2>&1"){A.push({op:"2>&1",to:[]}),X++;continue}if(J.op!==">"&&J.op!==">>"&&J.op!=="<"&&J.op!=="2>"&&J.op!=="2>>"&&J.op!=="&>")break;let B=Q[X+1];if(!B||!("word"in B))throw X++,C();A.push({op:J.op,to:B.word}),X+=2}if(_.length+A.length===0)throw C();return{t:"cmd",words:_,redirects:A}}let L=Y([]);if(X<Q.length)throw C();return L}class zz extends Error{}class e extends Error{}var rz=new Set(["su","sudo","passwd"]),Bz=120000,Sz=400;class Iz{root;programs;io;levels;history=[];code=0;ran=0;constructor(z,Q,X,$,C,Z){this.root=z;this.programs=Q;this.io=X;this.levels=[{user:$,cwd:C,env:new Map(Object.entries(Z))}]}get level(){return this.levels[this.levels.length-1]}push(z,Q=this.level,X=Q.cwd){let $=new Map(Q.env);$.set("USER",z),this.levels.push({user:z,cwd:X,env:$})}pop(){if(this.levels.length===1)return!1;return this.levels.pop(),!0}at(z,Q=this.level){return u(this.root,y(Q.cwd,z),Q.user)}read(z,Q){let X=this.at(z,Q);if(typeof X==="string")return Error(X);if(X.kind==="dir")return Error("Is a directory");if(!O(X,Q.user,4))return Error("Permission denied");return k(X)}write(z,Q,X,$){let C=y($.cwd,z),Z=u(this.root,C,$.user);if(typeof Z!=="string"){if(Z.kind==="dir")return"Is a directory";if(!O(Z,$.user,2))return"Permission denied";if(Z.write)return Z.write(Q,X);return Z.text=((X?k(Z):"")+Q).slice(-Bz),null}return Z==="No such file or directory"?this.put(C,{kind:"file",mode:420,owner:$.user,text:Q},$):Z}put(z,Q,X){let $=u(this.root,c(z),X.user);if(typeof $==="string")return $;if($.kind!=="dir")return"Not a directory";if(!O($,X.user,2))return"Permission denied";if(typeof $.kids==="function")return"Read-only file system";let C=b($),Z=C.get(h(z));if(Z&&$.mode&512&&Z.owner!==X.user&&X.user!=="root")return"Operation not permitted";if(Q)C.set(h(z),Q);else C.delete(h(z));return null}which(z,Q){if(z.includes("/")){let X=this.at(z,Q);return typeof X==="string"?X:{path:y(Q.cwd,z),file:X}}for(let X of(Q.env.get("PATH")??"").split(":")){let $=y(Q.cwd,`${X||"."}/${z}`),C=u(this.root,$,Q.user);if(typeof C!=="string"&&C.kind==="file"&&O(C,Q.user,1))return{path:$,file:C}}return"command not found"}async dollars(z,Q){let X="";for(let $=0;$<z.length;){if(z[$]!=="$"){X+=z[$++];continue}if(z[$+1]==="("){let K=0,Y=$+1;for(;Y<z.length;Y++)if(z[Y]==="(")K++;else if(z[Y]===")"&&--K===0)break;let H=z.slice($+2,Y);$=Y+1;let q=/^\((.*)\)$/s.exec(H);if(q){X+=this.sum(q[1],Q.level);continue}let N="";await this.script(H,{...Q,level:{...Q.level,env:new Map(Q.level.env)},tty:!1,out:(L)=>{if(N+=L,N.length>Bz)throw new e},deep:Q.deep+1}),X+=N.replace(/\n+$/,"");continue}let C=/^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(z.slice($));if(!C){X+=z[$++];continue}let Z=C[1]??C[2];X+=Z==="?"?String(this.code):Z==="$"?"1789":Z==="!"?"":Z==="RANDOM"?String(Math.floor(Math.random()*32768)):Z==="PWD"?Q.level.cwd:Q.level.env.get(Z)??"",$+=C[0].length}return X}sum(z,Q){let X=z.replace(/\$?([A-Za-z_]\w*)/g,(H,q)=>Q.env.get(q)??"0").replace(/\s+/g,""),$=0,C=()=>{if(X[$]==="-")return $++,-C();if(X[$]==="("){$++;let q=K();return $++,q}let H=/^\d+/.exec(X.slice($));if(!H)throw new d(`${z}: syntax error: operand expected`);return $+=H[0].length,Number(H[0])},Z=()=>{let H=C();while("*/%".includes(X[$]||" ")){let q=X[$++],N=C();if(q!=="*"&&N===0)throw new d('division by 0 (error token is "0")');H=q==="*"?H*N:q==="/"?Math.trunc(H/N):H%N}return H},K=()=>{let H=Z();while("+-".includes(X[$]||" "))H=X[$++]==="+"?H+Z():H-Z();return H},Y=K();if($<X.length)throw new d(`${z}: syntax error in expression`);return String(Y)}async expand(z,Q){let{level:X}=Q,$=[],C=[],Z=!1;for(let[K,Y]of z.entries()){let H=Y.text;if(K===0&&!Y.quoted&&/^~(?=\/|$)/.test(H))H=(X.env.get("HOME")??"/")+H.slice(1);let q=Y.live&&H.includes("$");if(q)H=await this.dollars(H,Q);if(Y.quoted||!q){$.push({text:H,quoted:Y.quoted}),Z||=Y.quoted||H!=="";continue}H.split(/\s+/).forEach((L,W)=>{if(W>0&&($.length>0||Z))C.push($),$=[],Z=!1;if(L)$.push({text:L,quoted:!1}),Z=!0})}if(Z)C.push($);return C.flatMap((K)=>{let Y=K.map((q)=>q.text).join("");if(!K.some((q)=>!q.quoted&&/[*?]/.test(q.text)))return[Y];let H=this.matching(Y,X);return H.length>0?H:[Y]})}matching(z,Q){let X=z.split("/").filter((C,Z)=>C||Z===0),$=X[0]===""?["/"]:[""];for(let C of X[0]===""?X.slice(1):X){let Z=[];for(let K of $){if(!/[*?]/.test(C)){if(typeof this.at(K+C||".",Q)!=="string")Z.push(`${K}${C}/`);continue}let Y=this.at(K||".",Q),H=Qz(C);if(typeof Y==="string"||Y.kind!=="dir"||!O(Y,Q.user,4))continue;for(let[q,N]of[...b(Y)].sort())if(H.test(q)&&!N.unlisted&&(C.startsWith(".")||!q.startsWith(".")))Z.push(`${K}${q}/`)}$=Z}return $.map((C)=>C.slice(0,-1))}async line(z){let{io:Q}=this;this.ran=0;let X=($)=>Q.out($);if(/^\s*(\S+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(z)){X(`sh: fork: Suika got there first. There is one of her in every process
`),this.code=254;return}try{await this.script(z,{level:this.level,stdin:null,out:X,err:X,tty:!0,deep:0})}catch($){if(!($ instanceof zz))throw $;Q.out(`^C
`),this.code=130}}async script(z,Q){if(Q.deep>12)return Q.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),this.code=1;try{return await this.run(Oz(z),Q)}catch(X){if(X instanceof d)return Q.err(`sh: ${X.message}
`),this.code=2;if(X instanceof e)return this.code=141;throw X}}async run(z,Q){if(++this.ran%40===0)await this.io.sleep(0);if(this.io.stopped())throw new zz;switch(z.t){case"list":{let X=!1;for(let{node:$,then:C}of z.items){if(!X)await this.run($,Q);X=C==="&&"?this.code!==0:C==="||"?this.code===0:!1}return this.code}case"sub":return this.run(z.body,{...Q,level:{...Q.level,env:new Map(Q.level.env)}});case"for":{let X=(await Promise.all(z.words.map(($)=>this.expand($,Q)))).flat();for(let $ of X.slice(0,Sz))Q.level.env.set(z.name,$),await this.run(z.body,Q);return this.code}case"while":for(let X=0;X<Sz;X++){if(await this.run(z.test,Q)===0===z.until)return this.code=0;await this.run(z.body,Q),await this.io.sleep(12)}return Q.err(`sh: that is enough of that
`),this.code=1;case"if":if(await this.run(z.test,Q)===0)return this.run(z.yes,Q);return z.no?this.run(z.no,Q):this.code=0;case"pipe":{let X=Q.stdin;for(let[$,C]of z.parts.entries()){if($===z.parts.length-1){await this.run(C,{...Q,stdin:X});break}let Z="";try{await this.run(C,{...Q,level:{...Q.level,env:new Map(Q.level.env)},stdin:X,tty:!1,out:(K)=>{if(Z+=K,Z.length>Bz)throw new e}})}catch(K){if(!(K instanceof e))throw K}X=Z}if(z.not)this.code=this.code===0?1:0;return this.code}case"cmd":return this.code=await this.command(z.words,z.redirects,Q)}}async command(z,Q,X){let $=new Map,C=0;for(;C<z.length;C++){let W=z[C],_=W[0].quoted?null:/^([A-Za-z_]\w*)=/.exec(W[0].text);if(!_)break;let A=[{...W[0],text:W[0].text.slice(_[0].length)},...W.slice(1)];$.set(_[1],(await this.expand(A,X)).join(" "))}let Z=[];for(let W of z.slice(C))Z.push(...await this.expand(W,X));let{stdin:K,out:Y,err:H,tty:q}=X,N=[];for(let W of Q){if(W.op==="2>&1"){H=Y;continue}let _=(await this.expand(W.to,X)).join(" ");if(W.op==="<"){let V=this.read(_,X.level);if(V instanceof Error)return X.err(`sh: ${_}: ${V.message}
`),1;K=V;continue}let A=this.at(_,X.level),J=typeof A!=="string"?A.kind==="dir"?"Is a directory":O(A,X.level.user,2)?null:"Permission denied":null;if(J)return X.err(`sh: ${_}: ${J}
`),1;let B={path:_,append:W.op.endsWith(">>"),text:""};N.push(B);let G=(V)=>{if(B.text+=V,B.text.length>Bz)throw new e};if(W.op!=="2>"&&W.op!=="2>>")Y=G,q=!1;if(W.op.startsWith("2")||W.op==="&>")H=G}let L=0;try{if(Z.length===0)for(let[W,_]of $)X.level.env.set(W,_);else{let W=new Map([...$.keys()].map((_)=>[_,X.level.env.get(_)]));for(let[_,A]of $)X.level.env.set(_,A);try{L=await this.exec(Z,{...X,stdin:K,out:Y,err:H,tty:q})}finally{for(let[_,A]of W)if(A===void 0)X.level.env.delete(_);else X.level.env.set(_,A)}}}catch(W){if(!(W instanceof e)||N.length===0)throw W;L=1}for(let W of N){let _=this.write(W.path,W.text,W.append,X.level);if(!_)continue;X.err(`sh: ${W.path}: ${_}
`),L=1}return L}async exec(z,Q){if(Q.deep>24)return Q.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),1;let[X,...$]=z,C=(q,N)=>q({name:h(X),args:$,stdin:Q.stdin,out:Q.out,err:Q.err,tty:Q.tty,level:N,sh:this,io:this.io,run:(L,W=N)=>this.exec(L,{...Q,level:W,deep:Q.deep+1}),script:(L,W=N)=>this.script(L,{...Q,level:W,deep:Q.deep+1})}),Z=this.programs.get(`:${X}`);if(Z)return await C(Z,Q.level)??0;let K=this.which(X,Q.level);if(typeof K==="string"){if(K!=="command not found")Q.err(`sh: ${X}: ${K}
`);else return await C(this.programs.get("?"),Q.level)??127;return K==="Permission denied"?126:127}if(K.file.kind==="dir")return Q.err(`sh: ${X}: Is a directory
`),126;if(!O(K.file,Q.level.user,1))return Q.err(`sh: ${X}: Permission denied
`),126;let Y=K.file.mode&l&&!rz.has(K.file.prog??"")?{...Q.level,user:K.file.owner,env:new Map(Q.level.env)}:Q.level;if(K.file.prog){let q=this.programs.get(K.file.prog);return q?await C(q,Y)??0:127}let H=new Map(Y.env);return $.forEach((q,N)=>H.set(String(N+1),q)),H.set("0",X).set("#",String($.length)).set("@",$.join(" ")),this.script(k(K.file),{...Q,level:{...Y,env:H},deep:Q.deep+1})}recall(z){let Q=!0,X=z.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g,($,C,Z)=>{let K=this.history,Y=Z==="!"?K[K.length-1]:/^-/.test(Z)?K[K.length+Number(Z)]:/^\d/.test(Z)?K[Number(Z)-1]:[...K].reverse().find((H)=>H.startsWith(Z));if(Y===void 0)Q=!1;return C+(Y??"")});return Q?X:null}complete(z){let Q=Math.max(z.lastIndexOf(" "),z.lastIndexOf("|"),z.lastIndexOf(";"),z.lastIndexOf(">"))+1,X=z.slice(Q),$=/(^|[|;&(]\s*|sudo\s+)$/.test(z.slice(0,Q).trimStart()),{level:C}=this;if($&&!X.includes("/")){let H=new Set([...this.programs.keys()].filter((q)=>q.startsWith(":")).map((q)=>q.slice(1)));for(let q of(C.env.get("PATH")??"").split(":")){let N=this.at(q,C);if(typeof N!=="string"){for(let[L,W]of b(N))if(!W.unlisted)H.add(L)}}return{from:Q,options:[...H].filter((q)=>/^\w/.test(q)&&q.startsWith(X)).sort()}}let Z=X.lastIndexOf("/")+1,K=X.slice(Z),Y=this.at(X.slice(0,Z).replace(/^~/,C.env.get("HOME")??"/")||".",C);if(typeof Y==="string"||Y.kind!=="dir"||!O(Y,C.user,4))return{from:Q,options:[]};return{from:Q,options:[...b(Y)].filter(([H,q])=>!q.unlisted&&H.startsWith(K)&&(K.startsWith(".")||!H.startsWith("."))).map(([H,q])=>X.slice(0,Z)+H+(q.kind==="dir"?"/":"")).sort()}}}var pz=`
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
`,fz=600,iz=4000,sz=90000,gz={meiling:"guarding the gate, eyes closed",yukari:"init. asleep",patchouli:"reading, not moving",sakuya:"already finished",cirno:"being the strongest",yuyuko:"looking for lunch",suwako:"sitting like a frog",kaguya:"not having gone outside",mokou:"looking for Kaguya",rinnosuke:"minding the shop, wherever it is",nitori:"not looking at your screen",aya:"writing this down",akyuu:"remembering",ran:"doing the sums for two",reimu:"sweeping, or about to",marisa:"borrowing something",keine:"correcting history",eirin:"measuring a dose",remilia:"waiting for sunset",flandre:"looking for something that does not break",alice:"sewing, seven threads",youmu:"cutting things in half",reisen:"carrying the medicine",sanae:"advertising a god",kosuzu:"reading what she should not",mystia:"singing, frying",chen:"up a tree",wriggle:"counting cicadas"},nz=(z)=>z.toLowerCase().replace(/['()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");class az{l;root=document.createElement("div");glass=document.createElement("div");prompt=document.createElement("span");input=document.createElement("input");shell;line=null;paint="";busy=!1;stop=!1;wake=null;answer=null;back=0;draft="";tabbed="";seek="";hour=-1;skyUntil=0;bell;constructor(z){this.l=z;let Q=document.createElement("style");Q.textContent=pz,document.head.append(Q);let{root:X,glass:$,prompt:C,input:Z}=this;X.id="tty",X.setAttribute("role","region"),X.setAttribute("aria-label","Terminal");let K=document.createElement("b");K.textContent="kappa-tty";let Y=document.createElement("button");Y.type="button",Y.textContent="×",Y.setAttribute("aria-label","Close the terminal"),Y.onclick=()=>this.hide(),$.className="glass",$.setAttribute("aria-live","polite");for(let[A,J]of Object.entries({autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":"Command","data-1p-ignore":"","data-lpignore":"true"}))Z.setAttribute(A,J);let H=document.createElement("label");H.append(C,Z),$.append(H);let q=document.createElement("div");q.className="keys";for(let[A,J]of[["Tab",()=>this.tab()],["↑",()=>this.older(1)],["↓",()=>this.older(-1)],["|",()=>this.type("|")],["/",()=>this.type("/")],["-",()=>this.type("-")],["^C",()=>this.interrupt()]]){let B=document.createElement("button");B.type="button",B.textContent=A,B.onpointerdown=(G)=>{G.preventDefault(),J()},q.append(B)}X.append(K,Y,$,q),document.body.append(X),X.addEventListener("keydown",(A)=>{if(A.stopPropagation(),A.target===Z)this.key(A)});for(let A of["pointerdown","pointerup","click","wheel","touchstart","touchmove"])X.addEventListener(A,(J)=>J.stopPropagation(),{passive:!0});$.addEventListener("click",()=>{if(!String(getSelection()??""))Z.focus({preventScroll:!0})}),window.addEventListener("pointerdown",(A)=>{if(!X.contains(A.target))Z.blur()},!0),window.addEventListener("beforeunload",(A)=>{if(document.activeElement===Z&&Z.value)A.preventDefault()});let N=this.campus(),L=Lz(N,[...Dz(N,()=>L).keys()].filter((A)=>/^\w/.test(A))),{host:W}=z;this.shell=new Iz(L.root,Dz(N,()=>L),this.io(),"student","/home/student",{HOME:"/home/student",USER:"student",PATH:"/usr/local/bin:/bin",SHELL:"/bin/sh",TERM:"kappa-256color",LANG:"ja_GS.UTF-9",EDITOR:"vi"}),this.bell={script:()=>k(L.bell),root:L.root};let _=u(L.root,"/home/student","root");if(typeof _!=="string")b(_).set(".bash_history",M(()=>`${this.shell.history.join(`
`)}
`,"student",384));this.shell.level.env.set("LOGNAME",W.myName().replace(/\s+/g,"_").toLowerCase()),this.print(`${r("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9
${g(`${p(W.minute())}, day ${W.day()+1}. Last login: before you were born, from the bottom of the lake`)}

Everything out there is a file. Type ${x("help")} if that worries you.

`),this.ready(),setInterval(()=>this.minute(),1000)}toggle(){if(this.root.classList.contains("on"))this.hide();else this.show()}show(){if(!this.root.classList.contains("on"))Mz("shutter");this.root.classList.add("on"),this.input.focus({preventScroll:!0}),this.down(),this.say(1)}hide(){if(!this.root.classList.contains("on"))return;this.root.classList.remove("on"),this.input.blur(),this.say(2)}saidAt=0;say(z,Q){let{host:X}=this.l;if(z===1)this.saidAt=performance.now();X.send({k:"tty",x:Math.round(X.me.x),y:Math.round(X.me.y),a:z,to:Q})}minute(){let{host:z}=this.l,Q=performance.now();if(this.root.classList.contains("on")&&Q-this.saidAt>=iz)this.say(1);if(this.skyUntil&&Q>this.skyUntil)this.skyUntil=0,z.sky(null);let X=Math.floor(z.minute()/60);if(X===this.hour)return;let $=this.hour<0;if(this.hour=X,$)return;let{code:C}=this.shell,Z="",K=(Y)=>void(Z=(Z+Y).slice(-2000));this.shell.script(this.bell.script(),{level:{user:"root",cwd:"/",env:new Map([["PATH","/bin"],["USER","root"],["HOME","/root"]])},stdin:"",out:K,err:K,tty:!1,deep:0}).catch(()=>{}).then(()=>{this.shell.code=C;let Y=u(this.bell.root,"/var/log/bell.log","root");if(typeof Y!=="string")Y.text=(k(Y)+`${p(z.minute())} ${Z}`).slice(-4000)})}key(z){if(z.isComposing)return;let{input:Q}=this,X=z.key.toLowerCase();if(z.key!=="Tab")this.tabbed="";if(z.ctrlKey&&!z.altKey&&!z.metaKey){let $=Q.selectionStart??0;if(X==="c"&&(String(getSelection()??"")||Q.selectionStart!==Q.selectionEnd))return;if(X==="c")this.interrupt();else if(X==="d"){if(Q.value)return;if(this.answer)this.reply(null);else if(!this.busy)this.enter("exit")}else if(X==="l")this.clear();else if(X==="a")Q.setSelectionRange(0,0);else if(X==="e")Q.setSelectionRange(Q.value.length,Q.value.length);else if(X==="u")this.put(Q.value.slice($),0);else if(X==="k")this.put(Q.value.slice(0,$),$);else if(X==="r"){this.seek||=Q.value;let C=this.shell.history,Z=C.length-this.back-1;while(Z>=0&&!C[Z].includes(this.seek))Z--;if(Z>=0)this.back=C.length-Z,this.put(C[Z])}else return;if(X!=="r")this.seek="";z.preventDefault();return}if(this.seek="",z.key==="Enter"){let $=Q.value;if(this.put(""),this.answer)this.reply($);else if(!this.busy)this.enter($)}else if(z.key==="Tab")this.tab();else if(z.key==="ArrowUp")this.older(1);else if(z.key==="ArrowDown")this.older(-1);else if(z.key==="PageUp"||z.key==="PageDown")this.glass.scrollBy(0,this.glass.clientHeight*(z.key==="PageUp"?-0.8:0.8));else if(z.key==="Escape")Q.blur();else if(z.key==="`"&&!Q.value&&!this.busy)this.hide();else return;z.preventDefault()}put(z,Q=z.length){this.input.value=z,this.input.setSelectionRange(Q,Q)}type(z){let{input:Q}=this,X=Q.selectionStart??Q.value.length;this.put(Q.value.slice(0,X)+z+Q.value.slice(Q.selectionEnd??X),X+z.length)}interrupt(){if(this.busy){this.stop=!0,this.reply(null),this.wake?.();return}this.print(`${this.prompt.textContent}${this.input.value}^C
`),this.put(""),this.back=0}older(z){if(this.busy)return;let{history:Q}=this.shell;if(this.back===0)this.draft=this.input.value;this.back=Math.max(0,Math.min(Q.length,this.back+z)),this.put(this.back===0?this.draft:Q[Q.length-this.back])}tab(){if(this.busy)return;let{input:z}=this,Q=z.value.slice(0,z.selectionStart??void 0),X=z.value.slice(Q.length),{from:$,options:C}=this.shell.complete(Q);if(C.length===0)return;let Z=C[0];for(let Y of C)while(!Y.startsWith(Z))Z=Z.slice(0,-1);let K=Q.slice(0,$)+Z+(C.length===1&&!Z.endsWith("/")?" ":"");if(K!==Q)this.put(K+X,K.length);else if(this.tabbed===Q)this.print(`${this.prompt.textContent}${Q}
${C.slice(0,60).map((Y)=>Y.replace(/(.)\/$/,"$1").replace(/^.*\//,"")).join("  ")}
`);this.tabbed=K}async enter(z){let{shell:Q}=this;this.print(`${this.prompt.textContent}${z}
`),this.back=0;let X=z.includes("!")?Q.recall(z):z;if(X===null)return this.print(`sh: ${z.trim()}: event not found. Keine has looked
`);if(X!==z)this.print(`${X}
`);if(!X.trim())return;if(Q.history[Q.history.length-1]!==X)Q.history.push(X);if(Q.history.length%14===9)Q.history.push("echo hello");this.busy=!0,this.stop=!1,this.prompt.textContent="";try{await Q.line(X)}catch{this.print(`sh: Segmentation fault (core dumped). Youmu is on her way with a broom
`)}this.busy=!1,this.ready()}ready(){let{user:z,cwd:Q,env:X}=this.shell.level,$=X.get("HOME")??"/";if(this.line?.textContent)this.line=null;this.root.classList.remove("taken"),this.input.classList.remove("hush"),this.prompt.textContent=`${z}@kappa-tty:${Q===$||$!=="/"&&Q.startsWith(`${$}/`)?`~${Q.slice($.length)}`:Q}${z==="root"?"#":"$"} `,this.down()}reply(z){let Q=this.answer;this.answer=null,Q?.(z)}down(){this.glass.scrollTop=this.glass.scrollHeight}clear(){while(this.glass.childElementCount>1)this.glass.firstElementChild.remove();this.line=null}print(z){let Q=document.createDocumentFragment(),X=this.glass.lastElementChild;z.replace(/\r/g,"").split(`
`).forEach(($,C,Z)=>{if(C>0){if(!this.line)this.newLine(Q);this.line=null}if($&&C===Z.length-1&&!$.replace(/\x1b\[[\d;]*m/g,""))this.fill(document.createElement("div"),$);else if($||C<Z.length-1){if(!this.line)this.newLine(Q);this.fill(this.line,$)}}),this.glass.insertBefore(Q,X);while(this.glass.childElementCount>fz)this.glass.firstElementChild.remove();this.down()}newLine(z){this.line=document.createElement("div"),z.append(this.line)}fill(z,Q){Q.split(/\x1b\[([\d;]*)m/).forEach((X,$)=>{if($%2===1){let K=X.split(";").pop();this.paint=/^(7|3[1-5]|90)$/.test(K)?`c${K}`:"";return}let C=X.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"·");if(!C)return;let Z=document.createElement("span");Z.className=this.paint,Z.textContent=C,z.append(Z)})}io(){return{out:(z)=>this.print(z),clear:()=>this.clear(),cursor:(z)=>this.root.classList.toggle("taken",!z),stopped:()=>this.stop,shut:()=>{this.clear(),this.hide()},sleep:(z)=>new Promise((Q,X)=>{let $=()=>{if(clearTimeout(C),this.wake=null,this.stop)X(new zz);else Q()},C=setTimeout($,z);this.wake=$}),ask:(z,Q=!1)=>new Promise((X,$)=>{this.prompt.replaceChildren(),this.fill(this.prompt,z),this.paint="",this.input.classList.toggle("hush",Q),this.down(),this.answer=(C)=>{let Z=this.prompt.textContent??"";if(this.prompt.replaceChildren(),this.input.classList.remove("hush"),this.stop)return $(new zz);this.print(`${Z}${Q||C===null?"":C}
`),X(C)}})}}campus(){let{l:z}=this,{host:Q}=z,X=()=>Q.clockSec(performance.now()),$=()=>Q.room()==="outside",C=[...Q.places()].map((Z)=>({file:nz(Z.name),name:Z.name,x:Z.x,y:Z.y}));return{name:()=>Q.myName(),room:()=>Q.room(),at:()=>Q.me,people:()=>{let Z=new Map;for(let Y of Q.entities().values()){let H=Y.isNpc?Q.skins[Y.skinIdx]:void 0;if(!H||H.id==="koishi"||Z.has(H.id))continue;let q=Y.talking?"talking to somebody":Y.vehicle?"riding about":gz[H.id]??(Y.sitting?"sitting down":Y.moving?"walking somewhere":"standing about");Z.set(H.id,{pid:0,char:H.id,name:H.name,x:Y.x,y:Y.y,doing:q,here:$()})}let K=[];return Q.skins.forEach((Y,H)=>{if(Y.id==="koishi"||K.some((q)=>q.char===Y.id))return;K.push({...Z.get(Y.id)??{char:Y.id,name:Y.name,x:0,y:0,doing:gz[Y.id]??"out of sight",here:!1},pid:Y.id==="yukari"?1:9+H*9})}),K},students:()=>[Q.myName(),...[...Q.entities().values()].filter((Z)=>!Z.isNpc).map((Z)=>Z.name)],day:()=>Q.day(),minute:()=>Q.minute(),moon:()=>yz(X())?"fake":vz(X()),white:()=>xz(X())!==null,places:()=>C,houses:()=>{let Z=Q.houses();return kz.map((K,Y)=>({file:K.file,name:K.name,x:Z.at[Y].x,y:Z.at[Y].y,home:Z.isHome(Y),up:Z.up[Y]}))},wake:(Z)=>this.say(3,Z),sit:(Z)=>this.say(4,Z),report:()=>this.say(5),gap:(Z,K)=>{if(!Q.free()||!Q.onFoot()||!Q.elsewhere(Z,K))return!1;return Mz("gap"),!0},fireworks:(Z)=>{if($())for(let K=0;K<3;K++)setTimeout(()=>Q.fireworks(Q.me.x+(K-1)*3,Q.me.y+2,(Z+K)%5),K*260)},shake:()=>Q.shake(10,900),stopTime:()=>Q.stopTime(),weightless:()=>{if(!Q.free())return!1;z.float(0,14000,46);for(let Z of Q.entities().values())if(Math.hypot(Z.x-Q.me.x,Z.y-Q.me.y)<18)z.float(Z.id,11000+Z.id%7*600,24+Z.id%5*9);return!0},unmake:(Z)=>Q.vanish("tty",Z?new Set(Q.things().map((K)=>K.id)):null),sky:(Z)=>{Q.sky(Z),this.skyUntil=Z===null?0:performance.now()+sz},note:(Z)=>Q.toast(Z,4200)}}}export{az as Window};
