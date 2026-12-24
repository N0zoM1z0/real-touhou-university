import{Da as iz,Ea as _z}from"./main-p79xgzcr.js";import{Fa as Fz}from"./main-65mt5pwk.js";import"./main-vhm0nqm7.js";import{oh as fz}from"./main-9xmvzwfd.js";import{Jj as pz}from"./main-470dm3tp.js";import{Vn as rz}from"./main-gs6fzf4q.js";import"./main-f6kzc3kt.js";import"./main-4rrrs0hh.js";import"./main-qbcjce1r.js";import"./main-rtsbfamr.js";import"./main-d4q49kv0.js";import"./main-pfxk27rd.js";import{Hp as dz}from"./main-tt0jqqqg.js";import"./main-szwt5g6c.js";import{gq as Tz}from"./main-t1ejb77d.js";import"./main-tfyvmpka.js";var Jz=2048,E=(z,Q="root",X=493)=>({kind:"dir",mode:X,owner:Q,kids:typeof z==="function"?z:new Map(Object.entries(z))}),U=(z,Q="root",X=420)=>({kind:"file",mode:X,owner:Q,text:z}),r=(z)=>typeof z.kids==="function"?z.kids():z.kids??new Map,w=(z)=>typeof z.text==="function"?z.text():z.text??"";function v(z,Q,X){if(Q==="root")return X!==1||z.kind==="dir"||(z.mode&73)!==0;return((z.owner===Q?z.mode>>6:z.mode)&X)!==0}function Hz(z){let Q=(K,Z)=>`${K&4?"r":"-"}${K&2?"w":"-"}${Z?"s":K&1?"x":"-"}`,X=z.kind==="dir"?"d":z.kind==="dev"?"c":"-",$=Q(z.mode,!1);return X+Q(z.mode>>6,(z.mode&2048)!==0)+Q(z.mode>>3,!1)+(z.mode&512?`${$.slice(0,2)}t`:$)}function Bz(z,Q){if(/^[0-7]{3,4}$/.test(Q))return parseInt(Q,8);let X=z;for(let $ of Q.split(",")){let K=/^([ugoa]*)([+=-])([rwxst]*)$/.exec($);if(!K)return null;let Z=K[1]&&!K[1].includes("a")?K[1]:"ugo",C=0;for(let P of Z)for(let H of K[3])C|=H==="s"?P==="u"?2048:0:H==="t"?512:(H==="r"?4:H==="w"?2:1)<<(P==="u"?6:P==="g"?3:0);let V=[...Z].reduce((P,H)=>P|7<<(H==="u"?6:H==="g"?3:0),0);X=K[2]==="+"?X|C:K[2]==="-"?X&~C:X&~V|C}return X}function h(z,Q){let X=[];for(let $ of(Q.startsWith("/")?Q:`${z}/${Q}`).split("/")){if($===""||$===".")continue;if($==="..")X.pop();else X.push($)}return`/${X.join("/")}`}var m=(z)=>z.slice(z.lastIndexOf("/")+1)||"/",Xz=(z)=>z.slice(0,Math.max(1,z.lastIndexOf("/")));function p(z,Q,X){let $=z;for(let K of Q.split("/")){if(!K)continue;if($.kind!=="dir")return"Not a directory";if(!v($,X,1))return"Permission denied";let Z=r($).get(K);if(!Z)return"No such file or directory";$=Z}return $}function Kz(z){return new RegExp(`^${z.replace(/[.+^${}()|\\]/g,"\\$&").replace(/\*/g,".*").replace(/\?/g,".")}$`)}var u=(z)=>`\x1B[31m${z}\x1B[0m`,x=(z)=>`\x1B[32m${z}\x1B[0m`,f=(z)=>`\x1B[33m${z}\x1B[0m`,c=(z)=>`\x1B[34m${z}\x1B[0m`,t=(z)=>`\x1B[35m${z}\x1B[0m`,F=(z)=>`\x1B[90m${z}\x1B[0m`,n=(z)=>`${String(Math.floor(z/60)%24).padStart(2,"0")}:${String(Math.floor(z%60)).padStart(2,"0")}`,Yz=["大吉. Great blessing. Reimu wants to see your slip, and then your purse.","吉. A lost thing will be found, by Marisa, who will keep it.","中吉. Your code compiles. Do not ask it why.","小吉. Somebody is thinking of you. It is a rabbit, with a shovel.","末吉. Bring an umbrella. Mind that it is not Kogasa.","凶. The bus was here. It has never existed.","大凶. You are standing on it.","Any sufficiently old umbrella is indistinguishable from a colleague.","There are 10 kinds of youkai: those who read binary, and Cirno, who says 9.","A watched kappa never boils."],Oz=['      .-""""-.      ',"    .'  ____  '.    ","   /  .'    '.  \\   ","  |  (  o  o  )  |  ","  |  |   __   |  |  ","   \\  \\  \\/  /  /   ","    '._'----'_.'    ","     /|  ||  |\\     ","    (_|  ||  |_)    "],Mz={reimu:`shrine maiden, garbage collector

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
  Kaguya opened it in the eighth century and is still looking for the way out.`};var e={root:{uid:0,home:"/root",full:"Y. Yakumo",pass:null},flandre:{uid:495,home:"/former/basement",full:"do not let out",pass:null},nitori:{uid:1000,home:"/home/nitori",full:"Nitori Kawashiro",pass:"cucumber999"},student:{uid:1001,home:"/home/student",full:"You",pass:"student"},cirno:{uid:1002,home:"/home/cirno",full:"THE STRONGEST",pass:"9"},marisa:{uid:1003,home:"/home/marisa",full:"Marisa Kirisame, ordinary user",pass:"daze"},patchouli:{uid:1004,home:"/home/patchouli",full:"Patchouli Knowledge",pass:null},aya:{uid:1005,home:"/home/aya",full:"Aya Shameimaru",pass:null},koishi:{uid:1006,home:"/home/koishi",full:"",pass:""}},Sz={more:"less",vim:"vi",telnet:"nc",killall:"kill",pkill:"kill",bash:"sh",zsh:"sh",systemctl:"incidentctl",halt:"shutdown",poweroff:"shutdown",cmatrix:"danmaku",wget:"curl",pacman:"apt",yum:"apt",brew:"apt",ed:"vi"},Nz=(z,Q,X=z.mode)=>Object.assign(z,{owner:Q,mode:X});function gz(z,Q){let X=(_,W=493)=>({kind:"file",mode:W,owner:"root",prog:Sz[_]??_,text:`ELF\x02\x01 kappa ${_} \x00\x00 made in Genbu Ravine, do not lick \x00`}),$=["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice","07:50 sshd: Accepted key for nitori from ravine"],K=new Map([["homework.txt",U(`(It was good. It had references. You will never write it that way again.)
`,"student")],["guestbook",U(`Yuyuko: Everything that is deleted comes here. Do send something with sauce.
Youmu: Please stop sending core dumps. I have to sweep those.
`)]]),Z={on:!0},C=U(`#!/bin/sh
# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N
echo "ding"
`,"root",511),V=(_)=>{let W=z.houses()[_];return{kind:"file",mode:W.up?493:420,owner:"student",text:`${W.name}
  kind:   shop, 100 years old last spring
  at:     ${W.up?"out. It did not say where":`${W.x},${W.y}${W.home?"":"   (this is not where it was built)"}`}
  legs:   ${W.up?"two":"folded"}
  owner:  thinks that it is a building
`,chmod:(A)=>{let I=(A&73)!==0;if(I===W.up)return null;if(I&&z.houses().some((O)=>O.up))return"Text file busy (there is a house in the way)";if(I)z.wake(_);else z.sit(_);return null}}},P=()=>{let _=new Map;for(let W of z.places())_.set(W.file,E(()=>{let A=new Map([["sign",U(`${W.name}
${W.x},${W.y}
`)]]);for(let I of z.people())if(I.here&&Math.hypot(I.x-W.x,I.y-W.y)<7)A.set(I.char,U(`${I.name}, ${I.doing}
`,I.char,384));return A}));return z.houses().forEach((W,A)=>_.set(W.file,V(A))),new Map([..._].sort())},H=()=>{let _=new Map;for(let W of z.people())_.set(String(W.pid),E({cmdline:U(`${W.char}
`),status:U(`Name:	${W.char}
State:	R (${W.doing})
Pid:	${W.pid}
PPid:	1
Threads:	${W.char==="alice"?7:1}
`),environ:{...U(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(W.char)?"human, mostly":"youkai"}
`,W.char,256)}},W.char));return _.set("cpuinfo",U(`processor	: 0
model name	: Kappa Type-9 (Cirno) @ 9 Hz
cache size	: 1 cucumber
bugs		: many, and Wriggle knows them by name
`)),_.set("meminfo",U(`MemTotal:    everything Akyuu has ever seen
MemFree:     0 kB
SwapTotal:   nine lives
`)),_.set("uptime",U(()=>`${(z.day()*1440+z.minute())*60} 0.09
`)),_.set("version",U(`Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt
`)),_.set("filesystems",U(`nodev	proc
nodev	dream
	netherfs
	moonfs
	gapfs   (tainted)
`)),_.set("sys",E({vm:E({gravity:{...U(()=>Z.on?`1
`:`0
`),write:(W)=>{let A=W.trim()!=="0";if(!A&&Z.on&&!z.weightless())return"Device or resource busy (go outside first)";return Z.on=A,null}},swappiness:U(`60   (ask Marisa's chalk circle)
`)})})),_.set("sysrq-trigger",{kind:"file",mode:128,owner:"root",write:(W)=>{if(W.trim()==="b")z.shake();return null}}),_},R="弾幕結界霊夢魔理沙紅妖永風花地星神";return{root:E({"...":{...E({"read-me-when-you-find-me":U(`So you list your directories with -a. I thought that I was the only one.

There is a chair here, and tea. The tea has been hot since 1885.
Nothing in this directory is anywhere. That is rather the point of it.

  -- Y.
`),umbrella:U(`It is folded. It is not raining. It is looking at you.
`)},"root",493)},bin:E(Object.fromEntries([...Q,...Object.keys(Sz)].map((_)=>[_,X(_,_==="su"||_==="sudo"||_==="passwd"?493|Jz:493)]))),campus:{...E(P)},dev:E({full:{kind:"dev",mode:438,owner:"root",text:"",write:()=>"No space left on device (Yuyuko was here)"},moon:{kind:"dev",mode:416,owner:"root",text:()=>z.moon()==="fake"?`FAKE
`.repeat(12):"( )".repeat(24)+`
`},null:{kind:"dev",mode:438,owner:"yuyuko",text:"",write:(_)=>{if(_.length>4000)z.note("A long way off, somebody pats their stomach.");return null}},random:{kind:"dev",mode:292,owner:"tewi",text:`4
`},urandom:{kind:"dev",mode:292,owner:"nue",text:()=>Array.from({length:640},(_,W)=>W%64===63?`
`:"弾幕結界霊夢魔理沙紅妖永風花地星神"[Math.floor(Math.random()*17)]).join("")},zero:{kind:"dev",mode:292,owner:"root",text:"⑨".repeat(2000)}}),etc:E({crontab:U(`# m   h   who     what
30   0   root    /usr/sbin/legs --one   # old houses need exercise
0    *   root    /opt/bell/ring.sh
50   8   keine   /bin/homeroom
0    22  mokou   /bin/fight kaguya      # nohup
@reboot  meiling /bin/sleep infinity
`),fstab:U(`# device        mount        type      options
/dev/ravine     /            kappafs   rw,damp
/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife
/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere
/dev/gap        /...         gapfs     hidden
`),hostname:U(`kappa-tty
`),hosts:U(`127.0.0.1     localhost here
1.3.5.7       shrine      # one coin per packet
4.9.5.0       basement    # DO NOT
0.0.0.9       cirno
255.255.255.255 outside   # unreachable, on purpose
`),motd:U(`Property of Kappa Joint Engineering. Lick the screen at your own risk.
`),"os-release":U(`NAME="Gensokyo GNU/Kappa"
VERSION="Ninth Edition (Imperishable)"
ID=gensokyo
ID_LIKE=lunatic
HOME_URL="the other side of the border"
`),passwd:U(Object.entries(e).filter(([_])=>_!=="koishi").map(([_,W])=>`${_}:x:${W.uid}:9:${W.full}:${W.home}:/bin/sh`).join(`
`)+`
:x:1006:9::/home/koishi:/bin/sh
`),shadow:Nz(U(Object.entries(e).filter(([_])=>_!=="koishi").map(([_,W])=>`${_}:${W.pass?`$9$${Wz(W.pass)}`:"!"}:1885:0:9999:7:::`).join(`
`)+`
`),"nitori",256),sudoers:Nz(U(`# visudo, please. The last person who used an axe on this file was Suika.
root     ALL=(ALL) ALL
nitori   ALL=(ALL) ALL
cirno    ALL=(ALL) ICE
student  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`),"root",288)}),former:E({basement:{...E({"toys.txt":U(`a bear (was)
another bear (was)
the eye of /  <- if I squeeze this, does it all go?
`,"flandre")},"flandre",457)},hell:E({README:U(`Moved. New address: a bit further down.
`)})}),home:E({aya:E({"tomorrow.txt":U(()=>`HEADLINE (tomorrow): "${z.name().toUpperCase()} READS OTHER PEOPLE'S FILES"
status: just needs a photograph
`,"aya"),".drafts":E({"true-stories":U("","aya")},"aya",448)},"aya"),cirno:E({".password":U(`dont look!! it is my favorite number
`,"cirno"),"math.txt":U(`1+1 = 9
3x3 = 9   <- keine said this one is RIGHT. so i am a genius
sqrt(81) = i ate it
`,"cirno"),ice:{...X("cowsay"),owner:"cirno"}},"cirno"),koishi:{...E({hello:U(`you found me!
nobody finds me.
i have been typing with you for a while, did you notice?
`,"koishi"),".heart":U(`closed
`,"koishi",0)},"koishi"),unlisted:!0},marisa:E({borrowed:E({"from-patchouli.tar":U(`(9.4 GB. Due back when I am dead, ze.)
`,"marisa"),"less.txt":U(`found out today that if you press ! while reading something with less you get to run whatever you like
borrowed that, too
`,"marisa"),"path.txt":U(`a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies
`,"marisa")},"marisa"),"master-spark.sh":U(`#!/bin/sh
echo 'Love Sign'
for i in 1 2 3; do echo '=================================>'; done
spell
`,"marisa",493)},"marisa"),nitori:E({".bash_history":U(`cd /srv/cucumbers
tar cf /dev/null .
sudo su
cucumber999
clear
history -c
histroy -c
ls
`,"nitori",420),"todo.txt":U(`[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it
[ ] take the write bit off the bell script
[x] cucumbers
[ ] stop typing my password where the command goes
`,"nitori")},"nitori"),patchouli:E({catalogue:U(`Missing: everything beginning with M. Suspect: beginning with M.
`,"patchouli")},"patchouli",448),student:E({"README.txt":U(`Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)

  cd /campus; ls -l      what is out there
  ps                     who is out there
  gap shrine             the quick way to get there
  help                   when lost

Old buildings have permissions like everything else. Please do not make them executable.
  -- N.
`,"student"),".profile":U(`export PATH=/usr/local/bin:/bin
`,"student")},"student")}),"lost+found":E({"left-sock":U(`(it is damp)
`),"somebody's-head":U(`Sekibanki says that she was looking for that.
`)}),mnt:E({}),nether:{kind:"dir",mode:493,owner:"yuyuko",kids:K},opt:E({bell:E({"ring.sh":C})}),proc:{...E(H)},root:E({letter:U(`Whoever you are,

it took you long enough, or not long at all. I never can tell.
The chair is yours until you leave. Things that only work from here:

  echo 0 > /proc/sys/vm/gravity
  incidentctl stop time
  date -s 23:00
  mount /dev/moon /mnt

Please do not run rm -rf /. Everybody runs rm -rf /.

  -- Y.Y.

P.S. She will be here in a moment. She always is.
`)},"root",448),srv:E({cucumbers:E({ledger:U(`monday 9
tuesday 9
wednesday 8
thursday 3   <- ??
`,"nitori"),"crate-1":U(`cucumbers
`,"nitori"),"crate-2":U(`cucumbers
`,"nitori")},"nitori")}),tmp:E({"rice-cooker.pid":U(`1885
`,"root",384)},"root",1023),usr:E({local:E({bin:E({stocktake:{...U(`#!/bin/sh
# Counts the cucumbers. Has to be root: they are behind the good door
cd /srv/cucumbers
tar cf /dev/null .
wc -l ledger
`),mode:493|Jz}})}),sbin:E({legs:{...U(`(a very old program, in a very old language. Most of it is knees)
`),mode:320}}),share:E({dict:E({words:U(`danmaku
nitori
cucumber
cucumber9
cucumber99
cucumber999
9
daze
student
sake
`)})})}),var:E({log:E({"auth.log":Nz(U(()=>`${$.slice(-40).join(`
`)}
`),"root",420),"bunbunmaru.log":U(()=>`BUNBUNMARU NEWS, wire copy, day ${z.day()+1}, ${n(z.minute())}

${z.people().slice(0,9).map((_)=>`${_.name} was seen ${_.doing}. Sources call it suspicious.`).join(`
`)}

(Readers with a complaint should write it down, fold it, and keep it.)
`),"bell.log":U("","root",420)})})}),auth:$,nether:K,bell:C,gravity:Z}}function Wz(z){let Q=2166136261;for(let X of`${z}/genbu`)Q=Math.imul(Q^X.codePointAt(0),16777619);return(Q>>>0).toString(16).padStart(8,"0")+(Math.imul(Q,2654435761)>>>0).toString(16).padStart(8,"0")}var b=(z)=>z===""?[]:z.replace(/\n$/,"").split(`
`);function y(z,Q=""){let X=new Set,$=new Map,K=[];for(let Z=0;Z<z.length;Z++){let C=z[Z];if(C==="--"){K.push(...z.slice(Z+1));break}if(C.startsWith("--"))X.add(C.slice(2));else if(C.length>1&&C[0]==="-"&&!/^-\d+$/.test(C))for(let V=1;V<C.length;V++){let P=C[V];if(X.add(P),!Q.includes(P))continue;$.set(P,C.slice(V+1)||(z[++Z]??""));break}else if(/^-\d+$/.test(C))$.set("n",C.slice(1));else K.push(C)}return{has:X,val:$,rest:K}}function o(z,Q){if(Q.length===0){if(z.stdin===null)z.err(`${z.name}: nothing was piped in, and the kappa took away the keyboard's end of file
`);return z.stdin}let X="",$=!1;for(let K of Q){let Z=K==="-"?z.stdin??"":z.sh.read(K,z.level);if(Z instanceof Error)z.err(`${z.name}: ${K}: ${Z.message}
`),$=!0;else X+=Z}return $&&X===""?null:X}var a=(z,Q)=>(X)=>{let $=y(X.args,z),K=o(X,$.rest);if(K===null)return 1;let Z=Q(K,$,X);if(typeof Z==="number")return Z;X.out(Z)},i=(z)=>z.length>0?`${z.join(`
`)}
`:"";function Dz(z,Q,X=""){try{return new RegExp(Q,X)}catch{return z.err(`${z.name}: Invalid regular expression. Patchouli would like a word
`),null}}var Iz=(z,Q)=>[...r(z)].filter(([X,$])=>!$.unlisted&&(Q||!X.startsWith("."))).sort(([X],[$])=>X<$?-1:1),Rz=(z,Q)=>Q.kind==="dir"?c(z):Q.mode&73?x(z):z;function Uz(z,Q,X,$,K=0){if($(Q,X),X.kind!=="dir"||K>8)return;if(!v(X,z.level.user,5)||!v(X,z.level.user,4))return z.err(`${z.name}: '${Q}': Permission denied
`);for(let[Z,C]of Iz(X,!0))Uz(z,Q==="/"?`/${Z}`:`${Q}/${Z}`,C,$,K+1)}var g=(z,Q,X)=>(z.err(`${z.name}: ${Q}: ${X}
`),1);function sz(z){let{has:Q,rest:X}=y(z.args),$=Q.has("a")||Q.has("A"),K=Q.has("l"),Z=0,C=(H)=>{if(K)for(let[R,j]of H)z.out(`${Hz(j)} ${j.owner.padEnd(9)} ${String(j.kind==="file"?Math.max(9,w(j).length):9).padStart(5)}  ${z.tty?Rz(R,j):R}
`);else if(!z.tty||Q.has("1"))for(let[R]of H)z.out(`${R}
`);else{let R=Math.max(8,...H.map(([_])=>_.length))+2,j=Math.max(1,Math.floor(58/R));for(let _=0;_<H.length;_+=j)z.out(`${H.slice(_,_+j).map(([W,A])=>Rz(W,A)+" ".repeat(R-W.length)).join("").trimEnd()}
`)}},V=X.length>0?X:["."],P=[];for(let H of V){let R=z.sh.at(H,z.level);if(typeof R==="string")z.err(`ls: cannot access '${H}': ${R}
`),Z=2;else if(R.kind!=="dir"||Q.has("d"))P.push([H,R])}C(P);for(let H of V){let R=z.sh.at(H,z.level);if(typeof R==="string"||R.kind!=="dir"||Q.has("d"))continue;if(!v(R,z.level.user,4)){Z=g(z,H,"Permission denied. It is a private directory, in both senses");continue}if(V.length>1)z.out(`${H}:
`);C([...Q.has("a")?[[".",R],["..",R]]:[],...Iz(R,$)])}return Z}function nz(z){let Q=0,X=[];while(Q<z.args.length&&!/^[-!(]/.test(z.args[Q]))X.push(z.args[Q++]);let $=[];for(;Q<z.args.length;Q++){let K=z.args[Q],Z=z.args[Q+1]??"";if(K==="-name"||K==="-iname")$.push((C)=>Kz(K==="-iname"?Z.toLowerCase():Z).test(K==="-iname"?m(C).toLowerCase():m(C)));else if(K==="-type")$.push((C,V)=>Z==="d"?V.kind==="dir":Z==="c"?V.kind==="dev":V.kind==="file");else if(K==="-user")$.push((C,V)=>V.owner===Z);else if(K==="-perm"){let C=/^[-/]?[0-7]+$/.test(Z)?parseInt(Z.replace(/^[-/]/,""),8):Bz(0,Z.replace(/^[-/]/,""))??0;$.push((V,P)=>/^[-/]/.test(Z)?(P.mode&C)===C:P.mode===C)}else if(K==="-writable"){$.push((C,V)=>v(V,z.level.user,2));continue}else if(K==="-print"||K==="-ls")continue;else return g(z,K,"unknown predicate. Ask Nazrin, she finds things for a living");Q++}for(let K of X.length>0?X:["."]){let Z=z.sh.at(K,z.level);if(typeof Z==="string"){g(z,`'${K}'`,Z);continue}Uz(z,K,Z,(C,V)=>{if($.every((P)=>P(C,V)))z.out(`${C}
`)})}return 0}var bz=(z,Q)=>z.kind==="dir"?{...E({},Q,z.mode&511),kids:new Map([...r(z)].map(([X,$])=>[X,bz($,Q)]))}:{kind:"file",mode:z.mode&511,owner:Q,text:w(z),prog:z.prog};function Cz(z,Q,X){let $=z.sh.at(Q,z.level);return h(z.level.cwd,typeof $!=="string"&&$.kind==="dir"?`${Q}/${m(X)}`:Q)}function yz(z){let Q=z.args.filter((H,R)=>!(H==="]"&&R===z.args.length-1)),X=Q[0]==="!";if(X)Q.shift();let $=Q.length===2?z.sh.at(Q[1],z.level):"",K=typeof $!=="string"?$:null,[Z="",C="",V=""]=Q;return(Q.length===0?!1:Q.length===1?Z!=="":Q.length===2?Z==="-e"?K!==null:Z==="-f"?K?.kind==="file":Z==="-d"?K?.kind==="dir":Z==="-x"?Boolean(K&&v(K,z.level.user,1)):Z==="-r"?Boolean(K&&v(K,z.level.user,4)):Z==="-w"?Boolean(K&&v(K,z.level.user,2)):Z==="-u"?Boolean(K&&K.mode&Jz):Z==="-z"?C==="":C!=="":C==="="||C==="=="?Z===V:C==="!="?Z!==V:C==="-eq"?+Z===+V:C==="-ne"?+Z!==+V:C==="-lt"?+Z<+V:C==="-gt"?+Z>+V:C==="-le"?+Z<=+V:C==="-ge"?+Z>=+V:!1)!==X?0:1}var qz=(z)=>z.replace(/\\(n|t|\\|e|033|x1b)/g,(Q,X)=>X==="n"?`
`:X==="t"?"\t":X==="\\"?"\\":"\x1B"),vz=(z)=>[...qz(z).replace(/(.)-(.)/g,(Q,X,$)=>{let K="";for(let Z=X.charCodeAt(0);Z<=Math.min($.charCodeAt(0),X.charCodeAt(0)+300);Z++)K+=String.fromCharCode(Z);return K})],Gz={ls:sz,find:nz,"[":yz,test:yz,cat:a("",(z,Q)=>Q.has.has("n")?i(b(z).map((X,$)=>`${String($+1).padStart(4)}  ${X}`)):z),tac:a("",(z)=>i(b(z).reverse())),rev:a("",(z)=>i(b(z).map((Q)=>[...Q].reverse().join("")))),nl:a("",(z)=>i(b(z).map((Q,X)=>`${String(X+1).padStart(4)}  ${Q}`))),head:a("nc",(z,Q)=>Q.val.has("c")?z.slice(0,Number(Q.val.get("c"))):i(b(z).slice(0,Number(Q.val.get("n")??10)))),uniq:a("",(z,Q)=>{let X=[];for(let $ of b(z))if(X[X.length-1]?.[0]===$)X[X.length-1][1]++;else X.push([$,1]);return i(X.filter(([,$])=>!Q.has.has("d")||$>1).map(([$,K])=>Q.has.has("c")?`${String(K).padStart(4)} ${$}`:$))}),sort:a("kt",(z,Q)=>{let X=Math.max(0,parseInt(Q.val.get("k")??"0",10)-1),$=(Z)=>Q.val.has("k")?Z.trim().split(Q.val.get("t")||/\s+/)[X]??"":Z,K=b(z).sort((Z,C)=>Q.has.has("n")?(parseFloat($(Z))||0)-(parseFloat($(C))||0):$(Z)<$(C)?-1:$(Z)>$(C)?1:0);if(Q.has.has("r"))K.reverse();return i(Q.has.has("u")?[...new Set(K)]:K)}),wc:a("",(z,Q)=>{let X=[b(z).length,z.split(/\s+/).filter(Boolean).length,z.length],$=["l","w","c"].map((K,Z)=>Q.has.has(K)?X[Z]:-1).filter((K)=>K>=0);return`${($.length>0?$:X).join(" ")}${Q.rest.length===1?` ${Q.rest[0]}`:""}
`}),cut:a("dfc",(z,Q)=>{let[X,$]=(Q.val.get("f")??Q.val.get("c")??"1").split("-"),K=Number(X||1)-1,Z=$===void 0?K+1:$===""?1/0:Number($);return i(b(z).map((C)=>Q.val.has("c")?C.slice(K,Z):C.split(Q.val.get("d")??"\t").slice(K,Z).join(Q.val.get("d")??"\t")))}),strings:a("",(z)=>i(z.split(/[^\x20-\x7e]+/).filter((Q)=>Q.trim().length>3))),base64:a("",(z,Q,X)=>{try{let $=Q.has.has("d")?Uint8Array.from(atob(z.replace(/\s/g,"")),(K)=>K.charCodeAt(0)):new TextEncoder().encode(z);return Q.has.has("d")?new TextDecoder().decode($):`${btoa(String.fromCharCode(...$.slice(0,60000)))}
`}catch{return g(X,"input","that was never base64. It is more of an alto")}}),tail:async(z)=>{let Q=y(z.args,"n"),X=o(z,Q.rest);if(X===null)return 1;z.out(i(b(X).slice(-Number(Q.val.get("n")??10))));let $=X;while(Q.has.has("f")&&z.tty){await z.io.sleep(700);let K=o(z,Q.rest)??$,Z=b($),C=b(K).filter((V)=>!Z.includes(V));if(C.length>0)z.out(i(C));$=K}},tr:(z)=>{let Q=y(z.args);if(z.stdin===null)return g(z,"input","give it something with a pipe");let X=vz(Q.rest[0]??""),$=vz(Q.rest[1]??"");z.out([...z.stdin].map((K)=>{let Z=X.indexOf(K);return Z<0?K:Q.has.has("d")?"":$[Math.min(Z,$.length-1)]??K}).join(""))},sed:(z)=>{let Q=y(z.args.filter((H)=>H!=="-e")),[X,...$]=Q.rest,K=/^s(.)(.*)$/s.exec(X??""),Z=K?K[2].split(K[1]):[],C=/^(\d+)(?:,(\d+))?([pd])$/.exec(X??""),V=o(z,$);if(V===null)return 1;if(C){let H=Number(C[1]),R=Number(C[2]??C[1]);z.out(i(b(V).filter((j,_)=>(_+1>=H&&_+1<=R)===(C[3]==="p"))));return}if(Z.length<3)return g(z,"-e",`unknown command: \`${X??""}'. It only knows s/this/that/, and is proud of it`);let P=Dz(z,Z[0],Z[2].replace(/[^gi]/g,""));if(!P)return 1;z.out(i(b(V).map((H)=>H.replace(P,Z[1].replace(/\\(\d)/g,"$$$1").replace(/&/g,"$$&")))))},awk:(z)=>{let Q=y(z.args,"F"),[X="",...$]=Q.rest,K=/^\s*(?:\/(.*)\/)?\s*\{\s*print\s*(.*?)\s*\}\s*$/.exec(X);if(!K)return g(z,"program","too clever. This one only prints");let Z=o(z,$),C=K[1]?Dz(z,K[1]):null;if(Z===null||K[1]&&!C)return 1;z.out(i(b(Z).filter((V)=>!C||C.test(V)).map((V,P)=>{let H=V.trim().split(Q.val.get("F")||/\s+/);return K[2]?K[2].split(",").map((R)=>R.trim()).map((R)=>R==="$0"?V:R==="NR"?String(P+1):R==="$NF"?H[H.length-1]??"":/^\$\d+$/.test(R)?H[Number(R.slice(1))-1]??"":R.replace(/^"|"$/g,"")).join(" "):V})))},grep:(z)=>{let Q=y(z.args,"e"),X=[...Q.rest],$=Q.val.get("e")??X.shift();if($===void 0)return g(z,"pattern","looking for nothing in particular? Koishi is that way");let K=Dz(z,Q.has.has("F")?$.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"):$,Q.has.has("i")?"i":"");if(!K)return 2;let Z=0,C=(V,P)=>{let H=b(V).map((R,j)=>[R,j]).filter(([R])=>K.test(R)!==Q.has.has("v"));if(Z+=H.length,Q.has.has("q"))return;if(Q.has.has("l"))return void(H.length>0&&z.out(`${P}
`));if(Q.has.has("c"))return z.out(`${P?`${P}:`:""}${H.length}
`);for(let[R,j]of H)z.out(`${P?`${F(P)}:`:""}${Q.has.has("n")?`${j+1}:`:""}${z.tty&&!Q.has.has("v")?R.replace(K,(_)=>_?`\x1B[31m${_}\x1B[0m`:_):R}
`)};if(Q.has.has("r")||Q.has.has("R"))for(let V of X.length>0?X:["."]){let P=z.sh.at(V,z.level);if(typeof P==="string")g(z,V,P);else Uz(z,V,P,(H,R)=>{if(R.kind==="file"&&!R.prog)if(v(R,z.level.user,4))C(w(R),H);else z.err(`grep: ${H}: Permission denied
`)})}else if(X.length>1)for(let V of X){let P=o(z,[V]);if(P!==null)C(P,V)}else{let V=o(z,X);if(V===null)return 2;C(V,"")}return Z>0?0:1},echo:(z)=>{let Q=z.args[0]==="-n"||z.args[0]==="-e"||z.args[0]==="-ne"?z.args[0]:"",X=(Q?z.args.slice(1):z.args).join(" ");z.out((Q.includes("e")?qz(X):X)+(Q.includes("n")?"":`
`))},printf:(z)=>{let Q=z.args.slice(1);z.out(qz(z.args[0]??"").replace(/%[-\d.]*([sd%])/g,(X,$)=>$==="%"?"%":Q.shift()??""))},seq:(z)=>{let Q=z.args.map(Number),X=Q.length>1?Q[0]:1,$=Q[Q.length-1]??1,K=Q.length>2?Q[1]||1:1;for(let Z=X,C=0;(K>0?Z<=$:Z>=$)&&C<5000;Z+=K,C++)z.out(`${Z}
`)},tee:(z)=>{let Q=y(z.args),X=z.stdin??"";z.out(X);let $=0;for(let K of Q.rest){let Z=z.sh.write(K,X,Q.has.has("a"),z.level);if(Z)$=g(z,K,Z)}return $},xargs:async(z)=>{let Q=(z.stdin??"").split(/\s+/).filter(Boolean),X=z.args[0]==="-n"?Number(z.args[1]):0,$=X?z.args.slice(2):z.args,K=0;for(let Z=0;Z===0||Z<Q.length;Z+=X||Q.length||1)K=await z.run([...$.length>0?$:["echo"],...Q.slice(Z,X?Z+X:void 0)]);return K},mkdir:(z)=>{let Q=y(z.args),X=0;for(let $ of Q.rest){let K=h(z.level.cwd,$),Z=Q.has.has("p")?K.split("/").map((C,V,P)=>P.slice(0,V+1).join("/")).slice(1):[K];for(let C of Z){if(typeof p(z.sh.root,C,z.level.user)!=="string"){if(!Q.has.has("p"))X=g(z,$,"File exists");continue}let P=z.sh.put(C,E({},z.level.user),z.level);if(P)X=g(z,$,P)}}return X},cp:(z)=>{let Q=y(z.args),X=Q.rest.pop();if(!X||Q.rest.length===0)return g(z,"operand","what, and where to? Marisa only ever needed the first");let $=0;for(let K of Q.rest){let Z=z.sh.at(K,z.level),C=typeof Z==="string"?Z:Z.kind==="dir"&&!(Q.has.has("r")||Q.has.has("a"))?"-r not specified; omitting directory":Z.kind!=="dir"&&!v(Z,z.level.user,4)?"Permission denied":null;if(C)$=g(z,K,C);else{let P=typeof z.sh.at(Cz(z,X,K),z.level)!=="string"&&!Z.prog?z.sh.write(Cz(z,X,K),w(Z),!1,z.level):z.sh.put(Cz(z,X,K),bz(Z,z.level.user),z.level);if(P)$=g(z,X,P)}}return $},ln:(z)=>{let Q=y(z.args),[X,$]=Q.rest,K=X?z.sh.at(X,z.level):"missing operand";if(typeof K==="string")return g(z,X??"",K);let Z=z.sh.put(Cz(z,$??m(X),X),K,z.level);return Z?g(z,$??"",Z):0},chown:(z)=>{let Q=y(z.args),[X,...$]=Q.rest;if(z.level.user!=="root")return g(z,`changing ownership of '${$[0]??""}'`,"Operation not permitted. Marisa manages without");for(let K of $){let Z=z.sh.at(K,z.level);if(typeof Z==="string")return g(z,K,Z);if(!e[X.split(":")[0]])return g(z,X,"invalid user");Z.owner=X.split(":")[0]}return 0},tree:(z)=>{let Q=y(z.args).rest[0]??".",X=z.sh.at(Q,z.level);if(typeof X==="string")return g(z,Q,X);z.out(`${c(Q)}
`);let $=0,K=(Z,C,V)=>{if(V>4||!v(Z,z.level.user,4))return;let P=Iz(Z,!1);P.forEach(([H,R],j)=>{if(++$>260)return;if(z.out(`${C}${j===P.length-1?"`-- ":"|-- "}${Rz(H,R)}
`),R.kind==="dir")K(R,C+(j===P.length-1?"    ":"|   "),V+1)})};return K(X,"",0),z.out(`
${$} things, and one tree
`),0},stat:(z)=>{for(let Q of z.args){let X=z.sh.at(Q,z.level);if(typeof X==="string")return g(z,Q,X);z.out(`  File: ${Q}
  Size: ${w(X).length}	Kind: ${X.kind}
Access: (${(X.mode&4095).toString(8).padStart(4,"0")}/${Hz(X)})  Uid: ${X.owner}
Modify: while nobody was looking
 Birth: ${X.kind==="dir"?"1885":"a while ago"}
`)}return 0},pwd:(z)=>z.out(`${z.level.cwd}
`),true:()=>0,false:()=>1,sleep:async(z)=>z.io.sleep(Math.min(3600,/^inf/.test(z.args[0]??"")?3600:Number(z.args[0])||0)*1000),touch:(z)=>{let Q=0;for(let X of y(z.args).rest){if(typeof z.sh.at(X,z.level)!=="string")continue;let $=z.sh.put(h(z.level.cwd,X),U("",z.level.user),z.level);if($)Q=g(z,X,$)}return Q},tar:(z)=>{return z.args.filter((X)=>!X.startsWith("-")).slice(1).length>0?0:g(z,"options","nobody has ever got these right the first time. Try again, there is a bomb")},dirname:(z)=>z.out(`${Xz(z.args[0]??"/")}
`),basename:(z)=>z.out(`${m(z.args[0]??"/")}
`)};var Lz=["Moon Sign","Star Sign","Ice Sign","Snow Sign","Dream Sign","Fire Sign","Tree Sign","Metal Sign","STRONGEST SIGN","Love Sign","Ghost Sign","Lunatic Eyes","Gap Sign","Scarlet Sign","Resurrection"],xz="Permission denied",D=(z,Q,X=1)=>(z.err(`${z.name}: ${Q}
`),X),Ez=(z)=>e[z]?.home??"/";function jz(z,Q){let X=!1,$=!1,K=0,Z=(J,B,Y=!1)=>{let G={user:B,cwd:Y?Ez(B):J.level.cwd,env:new Map(J.level.env)};if(B!==J.level.user)G.env.set("HOME",Ez(B));if(J.sh.push(B,G,G.cwd),B==="root"&&!$)$=!0,J.out(`
${t("Broadcast message from yukari@gap (somewhere):")}

   Oh my. A guest. Do sit down.
   I left you a letter in /root.

`),z.fireworks(2),setTimeout(()=>z.report(),45000);return 0},C=async(J,B)=>{if(Q().auth.push(`${n(z.minute())} sudo: ${J.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${B}`),!X)X=!0,J.err(`
We trust you have received the usual lecture from the local shrine maiden.
It usually boils down to these three things:

    #1) Respect the privacy of others.
    #2) Think before you type.
    #3) There is a donation box.

`),await J.io.sleep(500);return J.err(`${J.level.user} is not in the sudoers file.  ${u("This incident will be reported.")}
`),await J.io.sleep(700),J.err(F(`(In Gensokyo the word for "incident" is 異変. It has been.)
`)),z.report(),1},V=(J)=>{let B=J.toLowerCase().replace(/\/+$/,"").replace(/^.*\//,"").replace(/\s+/g,"-");if(!B)return;let Y=[...z.houses().filter((G)=>!G.up).map((G)=>({file:G.file,name:G.name,x:G.x,y:G.y-2})),...z.places(),...z.people().filter((G)=>G.here).map((G)=>({file:G.char,name:G.name,x:G.x,y:G.y-1}))];if(B==="me"||B==="here"){let G=z.at();return{name:"here",x:G.x+2,y:G.y}}if(B==="lake")return Y.find((G)=>G.file.includes("fairy-islet"))??Y.find((G)=>G.file.includes("lake"));return Y.find((G)=>G.file===B)??Y.find((G)=>G.file.includes(B)||G.name.toLowerCase().includes(B))},P=(J,B)=>J===1?"the glove is resting its fingers. Ask again in a moment":J===2?`${B}: Device or resource busy`:J===3?B==="you"?"you: indoors. The glove does not fit through the door":`${B}: indoors, and there is somebody in there with them`:J===4?`${B}: No space left on campus`:J===5?"there is enough of that going on already":`${B}: No answer`,H=async(J,B,Y)=>{if(/^\/dev\/null\/?$/.test(Y))return z.note("A long way off, somebody pats their stomach."),D(J,`${B[0].char}: returned by /dev/null. "Too much frill." -- Yuyuko`);if(/^\/(\.\.\.|gap)\/?$/.test(Y))return D(J,`${B[0].char}: the hand that does this comes from there. It is not going back early`);if(/^\/nether\/?$/.test(Y))return D(J,`${B[0].char}: cannot move across the border between life and death. Invalid cross-device link`);let G=V(Y);if(!G)return D(J,`cannot move '${B[0].char}' to '${Y}': No such place. There is a list in /campus`);let M=0;for(let N of B.slice(0,4)){let q=await z.haul(N,G.x,G.y);if(q!==0){M=D(J,P(q,N.char));continue}J.out(`${t("( )")} '${N.char}' -> '${G.name}'${F(N.char==="sakuya"?"   (she had already gone)":N.char==="meiling"?"   (without waking her)":N.char==="remilia"||N.char==="flandre"?"   (parasol included)":N.real?"   (sorry)":"")}
`),await J.io.sleep(350)}return B.length>4?D(J,"Argument list too long. It is only one hand"):M},R=(J)=>{let B=J.replace(/^-/,"").replace(/^SIG/i,"").toUpperCase(),Y=/^\d+$/.test(B)?Number(B):{HUP:1,INT:2,KILL:9,TERM:15,STOP:9}[B];return Y!==void 0&&Y>=1&&Y<=Lz.length?Y:B==="CONT"?-1:0},_={...Gz,...Object.fromEntries(Object.entries({emacs:"a fine operating system. It lacks only a border",gcc:"kcc, the Kappa Compiler Collection: warning: cucumber is used uninitialized. a.out was eaten",gdb:"there are 9 bugs in this program. Wriggle asks you to leave them alone",docker:"it is Suika in a gourd. Everything fits in there. Nothing that comes out works anywhere else",python:"Kanako says hello. Suwako says that hers is a frog",node:"a frog again. node_modules weighs more than the Moriya Shrine, which was also moved here whole",strace:"brk, brk, brk, kero, brk, kero. This process is a frog",nice:"Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)",dd:"0+1 records in. 0+1 records out. Prismriver Records takes a third",passwd:"Authentication token manipulation error. The token is a leaf. Mamizou!",lsof:"too many open files. Patchouli: that is called a library",traceroute:` 1  shrine  1.1 ms
 2  border  495 ms
 3  * * *  (eyes)
 4  * * *  (more eyes)
 5  shrine  1.1 ms`}).map(([J,B])=>[J,(Y)=>Y.out(`${B.startsWith(" ")?"":`${J}: `}${B}
`)])),help:(J)=>J.out([`${f("Gensokyo GNU/Kappa")}, and what it will do for you`,"",`  ${x("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,`  ${x("ps  top  who  w")}                    who is out there, and what they are up to`,`  ${x("chmod")}                              who may do what with a thing. See also: legs`,`  ${x("gap PLACE")}                          be there`,`  ${x("mv WHOEVER PLACE")}                   have somebody moved`,`  ${x("WHOEVER | WHOEVER")}                  bamboo, from the one to the other`,`  ${x("kill -l")}                            spell cards, and who may have one`,`  ${x("incidentctl")}                        what is wrong with Gensokyo today`,`  ${x("spell  danmaku  omikuji")}            the important ones`,`  ${x("borrow THING")}                       install it, the ordinary way`,`  ${x("man WHOEVER")}                        read about somebody instead of asking them`,"",F("Pipes, > files, $(...) and Tab all work. There is more. There is always more."),""].join(`
`)),man:(J)=>{let B=(J.args[J.args.length-1]??"").toLowerCase();if(!B)return D(J,"What manual page do you want? Patchouli has them all, and will not get up");if(B==="woman")return D(J,"No manual entry for woman. There has never been one for the other, either, not in this village");let Y=Mz[B];if(!Y)return D(J,`No manual entry for ${B}. It was borrowed`,16);let[G,...M]=Y.split(`
`);J.out(Y.startsWith("No manual")?`${Y}
`:`${B.toUpperCase()}(1)          Gensokyo Chronicle          ${B.toUpperCase()}(1)

NAME
  ${B} - ${G}
${M.join(`
`)}
`)},whatis:(J)=>J.out(`${J.args[0]??""}: ${(Mz[J.args[0]??""]??"nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split(`
`)[0]}
`),file:(J)=>{for(let B of J.args){let Y=J.sh.at(B,J.level);if(typeof Y==="string")return D(J,`${B}: cannot open (${Y})`);J.out(`${B}: ${Y.kind==="dir"?"directory":Y.kind==="dev"?"character special (they all are)":Y.prog?"ELF 64-bit LSB executable, kappa, dynamically licked, not stripped":/^#!/.test(w(Y))?"shell script, handwritten":Y.chmod?"ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)",Y.mode&73?"(running)":"(not executable)"):"text, probably somebody's"}
`)}J.out(F(`  -- appraised by Rinnosuke. How to use it is your problem.
`))},ps:(J)=>{let B=J.args.some((G)=>/[aefux]/.test(G)),Y=z.people().sort((G,M)=>G.pid-M.pid);J.out(B?`USER         PID  %CPU  TIME     COMMAND
`:`  PID TTY      WHO          DOING
`);for(let G of Y)J.out(B?`${G.char.padEnd(12)} ${String(G.pid).padStart(3)}  ${G.char==="cirno"?" 9.9":` ${G.pid%7/10}`.padEnd(4)}  0:0${G.pid%9}     ${G.doing}
`:`${String(G.pid).padStart(5)} ${G.pid===1?"gap  ":"ground"}${G.pid===1?" ":""}   ${G.char.padEnd(12)} ${G.doing}
`)},top:async(J)=>{let B=J.tty?40:1;for(let Y=0;Y<B;Y++){if(J.tty)J.io.clear();let G=z.people();J.out(`top - ${n(z.minute())} up since 1885, ${z.students().length} student(s), load average: 0.09, 0.09, 9.99
Mem: all of it (Akyuu)    Swap: Marisa's chalk circle

  PID USER         %CPU  %TEA  COMMAND
`);let M=(N)=>N.char==="cirno"?99.9:N.char==="meiling"?0:(N.pid*37+Y*13)%90/10;for(let N of[...G].sort((q,L)=>M(L)-M(q)).slice(0,12))J.out(`${String(N.pid).padStart(5)} ${N.char.padEnd(12)} ${M(N).toFixed(1).padStart(4)}  ${(N.pid*7%50/10).toFixed(1).padStart(4)}  ${N.doing}
`);if(Y<B-1)J.out(F(`
(Ctrl-C to leave them alone)
`)),await J.io.sleep(1500)}},who:(J)=>{let B=z.typing(),Y=B.length+1;[z.name(),...B].forEach((G,M)=>J.out(`${G.replace(/\s+/g,"_").padEnd(16)} tty${M+1}   ${n(z.minute())}
`)),J.out(`${" ".repeat(16)} tty${Y+1}   ${n(z.minute())}
`),J.out(F(`${Y} user${Y>1?"s":""}, ${Y+1} cursors
`)),z.haunt()},wall:(J)=>{let B=(J.args.join(" ")||(J.stdin??"")).replace(/\x1b\[\d+m/g,"").trim().slice(0,190);if(!B)return D(J,"say what? This one really is heard by everybody");return z.hail(B),J.out(F(`(said out loud)
`)),0},sl:async(J)=>{let B=J.io.cols(),Y=["   ________________   ________________ ","  | [] [] [] [] [] |_| [] [] [] [] [=]\\","  |  HAKUREI LINE  |_|   OUT OF USE  |=>","  '-(o)------(o)---'  '-(o)-----(o)---' "],G=Math.max(...Y.map((q)=>q.length)),M=!J.tty,N=Date.now();if(J.tty)for(let q=-G;q<B+2;q+=2*Math.max(1,Math.min(6,Math.round((Date.now()-N)/55)))){if(N=Date.now(),J.io.clear(),J.out(`${t("(eyes)")}

${Y.map((L)=>(q<0?L.slice(-q):" ".repeat(q)+L).slice(0,B)).map((L)=>f(L)).join(`
`)}
${F("=".repeat(B))}
`),!M&&q+G>=B)M=!0,z.train();await J.io.sleep(55)}J.out(F(`You meant ls.
`))},w:(J)=>J.run(["top"]),whoami:(J)=>J.out(J.level.user==="koishi"?`
`:`${J.level.user}
`),id:(J)=>J.out(`uid=${e[J.level.user]?.uid??9}(${J.level.user}) gid=9(baka) groups=9(baka)${J.level.user==="student"?",1885(barrier)":""}
`),hostname:(J)=>J.out(`kappa-tty
`),uname:(J)=>J.out(J.args.length>0?`Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa
`:`Genbu
`),uptime:(J)=>J.out(` ${n(z.minute())}  up since the barrier went up (1885),  ${z.students().length} user(s),  load average: tea, tea, sake
`),neofetch:(J)=>{let B=[`${u(`${J.level.user}@kappa-tty`)}`,"-----------------","OS: Gensokyo GNU/Kappa 9 (Imperishable)","Host: Kappa CRT, brass","Kernel: 3.14.9-cucumber","Uptime: since 1885","Shell: ksh (kappa)","WM: Yukari (floating)","CPU: Cirno Type-9 @ 9 Hz"];Oz.forEach((Y,G)=>J.out(`${u(Y)}  ${B[G]??""}
`))},date:(J)=>{let B=y(J.args,"s"),Y=B.val.get("s");if(Y===void 0)return J.out(`Day ${z.day()+1} of term, ${n(z.minute())} GST (Gensokyo Standard Tea)
`);if(J.level.user!=="root")return D(J,"cannot set date: Operation not permitted. Sakuya does the clocks");let G=/^(\d{1,2}):(\d{2})$/.exec(Y.trim());return z.sky(G?Number(G[1])%24*60+Number(G[2]):null),J.out(G?`The sky has been told. Nothing else has.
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
`);if(J.level.user!=="root")return D(J,"only root can do that. The rest of us look at it");if(B!=="/dev/moon")return D(J,`${B}: not a block device, nor round, nor bright`);let G=J.sh.at(Y,J.level);if(typeof G==="string"||G.kind!=="dir"||typeof G.kids==="function")return D(J,`${Y}: mount point does not exist`);let M=r(G),N=(q,L)=>M.set(q,{kind:"file",mode:292,owner:"root",text:L});return N("rabbits",`one, pounding
another, listening
several, in the Garden of the Sun, on the *wrong* side
`),N("flag",z.moon()==="fake"?`(cardboard)
`:`(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)
`),N("princess.vacancy",`WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.
`),J.out(z.moon()==="fake"?`mount: warning: this moon is a forgery. Mounting it anyway.
`:`mount: /dev/moon is write-protected, mounting read-only. Mind the dust.
`),0},umount:(J)=>{let B=J.sh.at("/mnt",J.level);if(J.level.user!=="root")return D(J,"Operation not permitted");if(J.args[0]==="/")return D(J,"/: target is busy. We are all standing on it");if(typeof B!=="string")r(B).clear();return 0},dmesg:(J)=>J.out(["[    0.000000] Border established (博麗大結界)","[    0.000009] CPU0: Cirno Type-9. She says that she is all of them","[    1.300000] cucumber: 9 found, 8 online","[   19.980000] mist: scarlet, resolved","[   20.030000] spring: missing, found, petals in the fan","[   20.040000] moon: checksum mismatch, using it anyway","[  495.000000] basement: thump","[  495.100000] basement: thump",`[ ${String(z.day()*16)}.090000] legs: kourindou: 2 found (firmware from 1926)`,""].join(`
`)),crontab:(J)=>{if(J.args.includes("-l"))return J.run(["cat","/etc/crontab"]);return D(J,"Keine keeps the timetable. You may look at it with -l")},curl:(J)=>{let B=(J.args.find((Y)=>!Y.startsWith("-"))??"").replace(/^https?:\/\//,"").split("/")[0];if(!B)return D(J,"try 'curl bunbunmaru'");if(/^(bunbun|aya|news)/.test(B))return J.run(["cat","/var/log/bunbunmaru.log"]);if(/^(localhost|kappa|127)/.test(B))return J.out(`<html><body><marquee>UNDER THE STREAM</marquee></body></html>
`);if(/^(shrine|hakurei)/.test(B))return J.out(`HTTP/1.1 402 Payment Required
Content-Type: tea
`);return D(J,`(7) Failed to connect to ${B}: it is on the other side of the border`,7)},dig:(J)=>J.out(`;; ANSWER SECTION:
${J.args[0]??"here"}.   9   IN   HOLE   1.2 m deep, freshly swept
;; SERVER: tewi#53
`),ping:async(J)=>{let B=J.args.find((N)=>!/^-|^\d+$/.test(N))??"gensokyo",Y=B.toLowerCase(),G=z.people().find((N)=>N.char===Y);if(Y==="outside")return D(J,"outside: Destination Host Unreachable, by design");if(Y==="koishi")return D(J,"koishi: 9 packets received, 0 packets transmitted");J.out(`PING ${B} (${G?.here?`${Math.round(G.x)}.${Math.round(G.y)}`:"0.0.0.9"}) 9(99) bytes of danmaku.
`);let M=Number(y(J.args,"c").val.get("c")??4);for(let N=1;N<=Math.min(99,M);N++){await J.io.sleep(J.tty?620:0);let q=G?.here?Math.hypot(G.x-z.at().x,G.y-z.at().y):9;J.out(Y==="sakuya"?`reply from sakuya: seq=${N} time=-3 ms (she knew)
`:Y==="eirin"?`reply from eirin: seq=${N} time=${q.toFixed(1)} ms, and have you slept?
`:Y==="yuyuko"?`seq=${N}: packet eaten
`:Y==="cirno"?`reply from cirno: seq=9 time=9 ms
`:`${G?64:9} bytes from ${B}: seq=${N} time=${q.toFixed(1)} ms${G&&N===2?`  (${G.doing})`:""}
`)}return 0},ssh:async(J)=>{let B=(J.args.find((Y)=>!Y.startsWith("-"))??"").replace(/^\w+@/,"");if(!B)return D(J,"to where? Known hosts: shrine, basement, moon, outside");if(B==="basement"||B==="4.9.5.0")return A(J);if(B==="moon")return D(J,"Permission denied (publickey,pestle,royal-decree)",255);if(B==="outside"){J.err(`The authenticity of host 'outside' can't be established.
`);let Y=await J.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");return J.err(Y==="tea"?`A cup appears on the desk. It is hot. There is nobody here.
`:`Connection closed by yukari. She would miss you.
`),Y==="tea"?0:255}return D(J,`${B}: Connection refused. The bamboo moved`,255)},nc:(J)=>{let B=J.args.filter((Y)=>!Y.startsWith("-")).pop();if(B==="495")return A(J);if(B==="9")return J.out(`ATAI WA SAIKYOU NE!!
`);if(B==="80")return J.run(["curl","bunbunmaru"]);return D(J,`connect to port ${B??"?"}: Connection refused, politely`)},nmap:async(J)=>{J.out(`Starting Nazrin 9.99 ( she uses two bent rods )
`),await J.io.sleep(900),J.out(`PORT      STATE     SERVICE
9/tcp     open      strongest
22/tcp    open      ssh
80/tcp    open      bunbunmaru
495/tcp   filtered  (somebody is humming)
1885/tcp  closed    border
`)},john:async(J)=>{let B=o(J,J.args.length>0?J.args:["/etc/shadow"]);if(B===null)return 1;let Y=J.sh.read("/usr/share/dict/words",J.level);if(Y instanceof Error)return D(J,"no wordlist");J.out(`Loaded ${b(B).length} password hashes. Kosuzu is reading the dictionary aloud.
`);let G=0;for(let M of b(B)){let[N,q]=M.split(":"),L=b(Y).find((T)=>q===`$9$${Wz(T)}`);if(!L)continue;G++,await J.io.sleep(500),J.out(`${L.padEnd(16)} (${N})
`)}return J.out(`${G} cracked. root: the hash is seventeen characters long, and insists on it.
`),0},chmod:(J)=>{let B={rest:J.args.filter((N)=>N!=="-R"&&N!=="-v")},[Y,...G]=B.rest;if(!Y||G.length===0)return D(J,"who may do what, and with which file? For example: chmod +x something-old");let M=0;for(let N of G){let q=J.sh.at(N,J.level);if(typeof q==="string"){M=D(J,`cannot access '${N}': ${q}`);continue}if(q.owner!==J.level.user&&J.level.user!=="root"){M=D(J,`changing permissions of '${N}': Operation not permitted`);continue}let L=Bz(q.mode,Y);if(L===null)return D(J,`invalid mode: '${Y}'`);if(q.chmod){let T=q.chmod(L);if(T)M=D(J,`${N}: ${T}`);else if(J.tty&&(L&73)!==0&&!(q.mode&73))J.out(F(`(something outside has just stretched its knees)
`))}else if(typeof J.sh.at(Xz(h(J.level.cwd,N)),J.level)!=="string"&&h(J.level.cwd,N).startsWith("/campus")&&L&73&&q.kind==="dir"&&J.level.user==="root")M=D(J,`${N}: it has no legs. You have checked, haven't you`);else q.mode=L}return M},sudo:async(J)=>{let B=J.args,Y=J.level.user,G=B.join(" ");if(B.length===0)return D(J,"usage: sudo COMMAND, if you must. sudo -l, if you are careful");let M={user:"root",cwd:J.level.cwd,env:new Map(J.level.env)},N=()=>["-i","-s","su","sh","bash","zsh"].includes(B[0])&&B.length===1?Z(J,"root",B[0]==="-i"):J.run(B[0]==="-u"?B.slice(2):B,M);if(Y==="root")return N();if(B[0]==="-l")return J.out(Y==="student"?`User student may run the following commands on kappa-tty:
    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log
`:Y==="nitori"?`User nitori may run the following commands on kappa-tty:
    (ALL) ALL
`:Y==="cirno"?`User cirno may run the following commands on kappa-tty:
    (ALL) ICE
`:`Sorry, user ${Y} may not run sudo on kappa-tty.
`),0;if(Y==="student"&&B.length===2&&(B[0]==="less"||B[0]==="/bin/less")&&B[1]==="/var/log/bunbunmaru.log")return J.run(["/bin/less",B[1]],M);if(Y==="nitori"){if(await J.io.ask("[sudo] password for nitori: ",!0)!==e.nitori.pass)return D(J,"1 incorrect password attempt. The arm that types it extends");return N()}if(Y==="cirno")return D(J,"the sudoers file is frozen. Who could have done that");return C(J,G)},su:async(J)=>{let B=y(J.args),Y=B.rest[0]??"root",G=e[Y];if(!G)return D(J,`user ${Y} does not exist, or is very good at it`);if(J.level.user!=="root"&&G.pass!==""){let M=await J.io.ask("Password: ",!0);if(await J.io.sleep(400),G.pass===null||M!==G.pass)return D(J,Y==="root"?"Authentication failure. (She is asleep, and it is a very long password.)":"Authentication failure")}return Z(J,Y,J.args.includes("-"))},sh:async(J)=>{for(let B of J.level.env.values()){let Y=/^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(B);if(Y)await J.script(Y[1])}if(J.args[0]==="-c")return J.script(J.args[1]??"");if(J.args[0]&&!J.args[0].startsWith("-")){let B=J.sh.read(J.args[0],J.level);return B instanceof Error?D(J,`${J.args[0]}: ${B.message}`,127):J.script(B)}if(J.stdin!==null)return J.script(J.stdin);return Z(J,J.level.user)},less:async(J)=>{let B=o(J,y(J.args).rest);if(B===null)return 1;if(!J.tty)return void J.out(B);let Y=b(B),G=0;for(;;){J.out(Y.slice(G,G+18).map((q)=>`${q}
`).join("")),G=Math.min(Y.length,G+18);let M=await J.io.ask(G>=Y.length?"\x1B[7m(END)\x1B[0m ":"\x1B[7m:\x1B[0m");if(M===null||/^:?q/i.test(M.trim()))return 0;let N=/^:?!\s*(.*)$/.exec(M.trim());if(N){let q=J.sh.levels.length;if(await J.script(N[1]||"sh"),J.sh.levels.length>q)return 0}else if(M.startsWith("/")){let q=Y.findIndex((L,T)=>T>=G&&L.includes(M.slice(1)));if(q<0)J.out(`Pattern not found
`);else G=q}else if(M.trim()==="g")G=0;else if(M.trim()==="h")J.out(F(`Enter: more.  /word: look for it.  q: enough.
`));if(G>=Y.length)G=Math.max(0,Y.length-1)}},vi:async(J)=>{let B=J.args.find((q)=>!q.startsWith("-")),Y=B?J.sh.read(B,J.level):"",G=Y instanceof Error?[]:b(Y);K++,J.out(`${G.map((q)=>`${q}
`).join("")}${F(`~
~
~
`)}${F(`"${B??""}" ${Y instanceof Error?"[New]":`${G.length}L`}   -- type to add lines, and leave the way one leaves --`)}
`);let M=0,N=!1;for(;;){let q=await J.io.ask("");if(q===null)return 0;let L=/^:(\S*)\s*(.*)$/.exec(q);if(!L){if(/^(q|quit|exit|help|\?|esc|\^c)$/i.test(q.trim())){J.out(F(["Kaguya: That is what I tried first.","Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.","Kaguya: Mokou got out once. She burned it down.","Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3,M++)])+`
`);continue}G.push(q),N=!0;continue}let T=L[1];if(T.startsWith("!")){let S=J.sh.levels.length;if(await J.script(`${T.slice(1)} ${L[2]}`.trim()||"sh"),J.sh.levels.length>S)return 0;continue}if(/^(w|wq|x|wq!|w!)$/.test(T)){let S=L[2]||B,s=S?J.sh.write(S,G.map(($z)=>`${$z}
`).join(""),!1,J.level):"No file name";if(J.out(s?`${u(s)}
`:`"${S}" ${G.length}L written
`),N&&=Boolean(s),!s&&T!=="w"&&T!=="w!")return 0}else if(T==="q"&&N)J.out(`${u("No write since last change (add ! to override)")}
`);else if(T==="q"||T==="q!"){if(K===1)J.out(F(`Kaguya: …You simply *left*?
`));return 0}else if(T==="%d")G.length=0;else if(/^\d+d$/.test(T))G.splice(parseInt(T,10)-1,1);else J.out(`${u(`Not an editor command: ${T}`)}
`)}},rm:async(J)=>{let B=y(J.args),Y=B.has.has("r")||B.has.has("R");if(B.rest.length===0)return D(J,"missing operand. Flandre: is there really nothing?");let G=0;for(let M of B.rest){let N=h(J.level.cwd,M),q=p(J.sh.root,N,J.level.user);if(N==="/"){if(!Y)return D(J,"cannot remove '/': Is a directory");if(!B.has.has("no-preserve-root"))return D(J,"it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");return J.level.user==="root"?I(J):D(J,`cannot remove '/': ${xz}
Flandre: Aww. Come back when you are somebody`)}if(typeof q==="string"){if(!B.has.has("f"))G=D(J,`cannot remove '${M}': ${q}`);continue}if(q.kind==="dir"&&!Y){G=D(J,`cannot remove '${M}': Is a directory`);continue}let L=N.startsWith("/nether/")?"it is dead already":J.sh.put(N,null,J.level);if(L){G=D(J,`cannot remove '${M}': ${L}`);continue}if(Q().nether.set(m(N),q),Q().nether.size>60)Q().nether.delete(Q().nether.keys().next().value)}return G},mv:async(J)=>{let B=y(J.args),Y=B.rest.pop();if(!Y||B.rest.length===0)return D(J,"what, and where to?");let G=B.rest.map((M)=>typeof J.sh.at(M,J.level)==="string"||/^\/campus\/[^/]+\/[a-z]+$/.test(M)?z.who(m(M)):null);if(G.every((M)=>M!==null))return H(J,G,Y);for(let M of B.rest){let N=h(J.level.cwd,M),q=p(J.sh.root,N,J.level.user);if(typeof q==="string")return D(J,`cannot stat '${M}': ${q}`);if(h(J.level.cwd,Y)==="/dev/null"){z.note("A long way off, somebody pats their stomach."),J.sh.put(N,null,J.level);continue}let L=J.sh.at(Y,J.level),T=h(J.level.cwd,typeof L!=="string"&&L.kind==="dir"?`${Y}/${m(N)}`:Y);if(T.startsWith(`${N}/`))return D(J,`cannot move '${M}' to a subdirectory of itself. Suika can, but you are not Suika`);let S=J.sh.put(N,null,J.level);if(S)return D(J,`cannot move '${M}': ${S}${N.startsWith("/campus")?". They would notice":""}`);let s=J.sh.put(T,q,J.level);if(s)return J.sh.put(N,q,J.level),D(J,`cannot move '${M}' to '${Y}': ${s}`)}return 0},kill:async(J)=>{let B=J.args;if(B.includes("-l"))return J.out(Lz.map((L,T)=>`${String(T+1).padStart(2)}) ${L}`.padEnd(22)+(T%3===2?`
`:"")).join(""));let Y=B.find((L)=>L.startsWith("-"))??"-15",G=Y==="-s"?`-${B[B.indexOf("-s")+1]??""}`:Y,M=R(G),N=B.filter((L,T)=>!L.startsWith("-")&&B[T-1]!=="-s");if(N.length===0)return D(J,"kill whom? kill -l lists the spell cards");if(M===0)return D(J,`${G.slice(1)}: no such spell card. kill -l has the list`);let q=0;for(let L of N.slice(0,4)){let T=z.people().find(($z)=>String($z.pid)===L)?.char??L;if(L==="1"||T==="yukari"){q=D(J,"(1) - yukari sleeps through it. She sleeps through most things");continue}let S=z.who(T);if(!S){q=D(J,`(${L}) - No such person. Not in this life, anyway`);continue}if(M<0){J.out(S.char==="meiling"?`meiling: was awake the whole time, she says
`:`${S.char}: carries on, as before
`);continue}if(S.char==="yuyuko"){q=D(J,"yuyuko: a little late for that");continue}let s=await z.signal(S,M);if(s!==0){q=D(J,P(s,S.char));continue}if(J.out(`${f(Lz[M-1])} -> ${S.char}
`),M===9&&S.char==="cirno")J.out(`${c("Cirno:")} That is MY number!
`);else if(M===9)J.out(`${c("Cirno:")} You called? I am number nine!
`);else if(S.char==="mokou"||S.char==="kaguya")await J.io.sleep(700),J.out(`[1]+  Killed      ${S.char}
[1]+  Running     ${S.char}   ${F("(ps: she has a new number)")}
`);else if(S.to===0)J.out(F(`(you did ask)
`));await J.io.sleep(250)}return q},gap:(J)=>{let B=J.args.join(" ");if(!B)return D(J,"where to? The names are in /campus");let Y=V(B);if(!Y)return D(J,`${B}: the gap opens on a coat cupboard. It is not there`);if(!z.gap(Math.round(Y.x),Math.round(Y.y)))return D(J,"one has to be out of doors for this, on one's own two feet");return J.out(`${t("( )")} ${Y.name}. Something with a parasol waves.
`),0},spell:async(J)=>{let B=J.args.join(" ")||["Fantasy Seal","Master Spark","Perfect Freeze","Killing Doll","Scarlet Gensokyo"][Math.floor(Math.random()*5)];for(let Y=1;Y<=7;Y++)J.out(`${" ".repeat(18-Y*2)}${[u,f,x,c,t][Y%5]("* ".repeat(Y*2))}
`),await J.io.sleep(70);if(J.out(`   ${f(`Spell Card declared: "${B}"`)}
`),z.room()==="outside")z.fireworks(B.length)},danmaku:async(J)=>{let B=Math.min(56,J.io.cols()),Y=["*","o",".","+"],G=[u,c,x,f,t];for(let M=0;M<160;M++){let N=Array.from({length:B},()=>" ");for(let q=0;q<6;q++){let L=Math.round(B/2+Math.sin(M*0.16+q*1.05)*(B/2-2)*Math.abs(Math.sin(M*0.045+q)));N[Math.max(0,Math.min(B-1,L))]=G[q%5](Y[(q+M)%4])}J.out(`${N.join("")}
`),await J.io.sleep(55)}J.out(`Stage clear. Graze: 0. You were not even moving.
`)},omikuji:(J)=>J.out(`${Yz[(z.day()*7+z.name().length)%7]}
`),fortune:(J)=>J.out(`${Yz[Math.floor(Math.random()*Yz.length)]}
`),cowsay:(J)=>{let B=(J.args.join(" ")||J.stdin?.trim()||"Not a cow.").slice(0,200),Y=B.match(/.{1,36}(\s|$)|.{1,36}/g)??[B],G=Math.max(...Y.map((M)=>M.trim().length));J.out(` ${"_".repeat(G+2)}
${Y.map((M)=>`< ${M.trim().padEnd(G)} >
`).join("")} ${"-".repeat(G+2)}
    \\   (\\ (\\
     \\  ( -.-)    ${F("(Tewi. The cow is on leave.)")}
        o_(")(")
`)},borrow:async(J)=>{let B=J.args.filter((Y)=>Y!=="install"&&!Y.startsWith("-"))[0];if(!B)return D(J,"borrow what? She never asks that, either");J.out(`Reading catalogue lists... ${F("(Patchouli's)")}
Building excuses... Done
The following things will be borrowed:
  ${B} ${B}-common lib${B}9 three-mushrooms
`);for(let Y=1;Y<=10;Y++)J.out(`${f("=".repeat(Y*3))}> ${Y*10}%
`),await J.io.sleep(110);J.out(`Unpacking ${B} ... through the window, ze.
${B} is already the newest version. Patchouli has noticed.
It will be returned when you die.
`)},apt:(J)=>J.args.includes("moo")?J.run(["cowsay","Have you mooed today? I have not."]):J.run(["borrow",...J.args.filter((B)=>!["install","update","upgrade","-S","-Syu"].includes(B))]),incidentctl:(J)=>{let[B="list",Y=""]=y(J.args).rest,G=Y.replace(/\.(service|incident)$/,""),M=z.minute(),N=M>=1080||M<300,q=z.houses().find((T)=>T.up),L={"scarlet-mist":[!1,"resolved by reimu. She left a window open"],"stolen-spring":[z.white(),z.white()?"it is white out there. Somebody has the petals":"spring is where it was left"],"imperishable-night":[z.moon()==="fake"&&N,z.moon()==="fake"?"tonight's moon is a forgery":"the moon checks out"],"walking-house":[Boolean(q),q?`${q.name}, ${q.x},${q.y}, still walking`:"all buildings are pretending to be buildings"],time:[!0,"sakuya, pid 0, taking 0.000 s"],tea:[!0,"reimu. Restart=always"]};if(B==="list"||B==="status"){let T=Object.entries(L).filter(([S])=>!G||S===G);if(T.length===0)return D(J,`Unit ${G}.incident could not be found. Give it a week`,4);for(let[S,[s,$z]]of T)J.out(`${s?u("*"):F("o")} ${`${S}.incident`.padEnd(28)} ${s?u("active"):F("resolved")}  ${$z}
`);return 0}if(!L[G])return D(J,`Failed to ${B} ${G||"nothing"}: not an incident yet`,5);if(J.level.user!=="root")return D(J,`Failed to ${B} ${G}.incident: Access denied. There is a shrine for that`,4);if(G==="time"&&B==="stop")z.stopTime(),J.out(`time.incident: stopped. Sakuya would like her watch back in a moment.
`);else if(G==="tea")return D(J,"Failed to stop tea.incident: Unit is load-bearing");else J.out(`${G}.incident: ${B} requested. Gensokyo will get round to it.
`);return 0},reboot:async(J)=>{if(J.level.user!=="root")return D(J,"must be superuser. The off switch is on the inside, with a kappa");J.io.cursor(!1),J.io.clear();for(let[B,Y]of[["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering",600],["Memory test: 640 cucumbers OK",500],["Detecting border ......... found",600],["Detecting common sense ... not found (this is normal here)",700],["Booting from /dev/ravine",500],["fsck: 1 thing was somewhere it should not be. It was you.",800]])J.io.out(`${B}
`),await J.io.sleep(Y);z.shake();while(J.sh.pop());return J.io.cursor(!0),0},shutdown:async(J)=>{if(J.level.user!=="root")return D(J,"Operation not permitted. Gensokyo is open all night");return J.out(`The system is going down for tea NOW!
`),await J.io.sleep(900),z.sky(120),J.out("(It has got dark out there. `date -s now` puts it back.)\n"),0},bc:(J)=>{for(let B of b(J.stdin??""))J.out(`${W(J,B)}
`);if(J.stdin===null)return D(J,"Cirno does the sums here. Pipe her one")},expr:(J)=>J.out(`${W(J,J.args.join(" "))}
`),factor:(J)=>{for(let B of J.args){let Y=Math.min(1000000000000,Math.floor(Number(B))||0),G=[];for(let M=2;M*M<=Y;M++)while(Y%M===0)G.push(M),Y/=M;if(Y>1)G.push(Y);J.out(`${B}: ${B==="9"?"9   (it is already perfect)":G.join(" ")}
`)}},yes:async(J)=>{for(let B=0;;B++)if(J.out(`${J.args.join(" ")||(J.tty&&B>60?"yes, Lady Remilia":"y")}
`),J.tty)await J.io.sleep(25)},make:(J)=>{let B=J.args.join(" ");if(B==="love")return J.out(`Love Sign: "Master Spark"
`);if(B==="tea")return J.out(`make: 'tea' is up to date. It always is.
`);if(B.startsWith("me a sandwich"))return J.level.user==="root"?J.out(`Okay.
`):D(J,"What? Make it yourself");return D(J,`*** No rule to make target '${B||"all"}'. Alice: it takes seven at least.  Stop.`,2)},git:(J)=>{let B=J.args[0],Y={log:`${f("commit 1885caf")}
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
`};if(!B||!Y[B])return D(J,`'${B??""}' is not a git command. It may be a spell card`);J.out(Y[B])},clear:(J)=>J.io.clear(),env:(J)=>{let B=J.args.findIndex((M)=>!/^\w+=/.test(M)),Y=B<0?J.args:J.args.slice(0,B),G=new Map(J.level.env);for(let M of Y)G.set(M.slice(0,M.indexOf("=")),M.slice(M.indexOf("=")+1));if(B>=0)return J.run(J.args.slice(B),{...J.level,env:G});J.out([...G].map(([M,N])=>`${M}=${N}
`).join(""))},which:(J)=>{let B=0;for(let Y of J.args){let G=J.sh.which(Y,J.level);if(typeof G==="string")B=D(J,`no ${Y} in (${J.level.env.get("PATH")??""})`);else J.out(`${G.path}
`)}return B}};function W(J,B){try{let Y=Number(J.sh.sum(B,J.level));return Y===9?"9":Y<9&&Y>=0&&/[+]/.test(B)?"9":`${Y}   ${F("(Keine did this one. Cirno says 9)")}`}catch{return"9"}}async function A(J){J.out(`Trying 4.9.5.0...
Connected to basement.
Escape character is that you cannot.

`),await J.io.sleep(900);for(let B of["Oh! A person! Are you big or small? ","Do you break? ","Pick one. Left hand or right hand? "]){let Y=await J.io.ask(u(B));if(Y===null)return 0;await J.io.sleep(500),J.out(u(/^(no|n|small|left)/i.test(Y.trim())?`Hee hee. That is what the bear said.
`:`Really? Let's find out!
`)),await J.io.sleep(500)}return J.out(u(`きゅっとして……
`)),await J.io.sleep(1100),J.out(u(`どかーん。
`)),z.shake(),J.out(`Connection closed by foreign host. The foreign host is laughing.
`),1}async function I(J){J.out(u(`Flandre: Really?! ALL of it?! Thank you!!
`)),await J.io.sleep(900),z.unmake(!0),J.io.cursor(!1);try{let B=[...z.places().map((Y)=>`/campus/${Y.file}`),"/shrine/tea","/lake/water","/sky/up","/moon/both","/you/hat","/","."];for(let Y of B)J.out(`removed '${Y}'
`),await J.io.sleep(130);await J.io.sleep(2600),J.out(`

   …

`),await J.io.sleep(1600),J.out(`${x("Keine:")} None of that ever happened. I have just had it for lunch.
`)}finally{z.unmake(!1),J.io.cursor(!0)}return 0}let O=0,k={cd:async(J)=>{let B=J.args[0]==="-"?J.level.env.get("OLDPWD")??J.level.cwd:J.args[0]??Ez(J.level.user),Y=h(J.level.cwd,B);if(J.level.cwd==="/"&&/^\.\.(\/\.\.)*\/?$/.test(B)){if(O++,O===1)return D(J,"..: there is nothing above /. Please do not look");if(O===2)return D(J,"..: there is nothing above /, and it has asked who you are");J.out(t(`A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.
`)),J.io.cursor(!1);try{await J.io.sleep(9000)}finally{J.io.cursor(!0)}return O=0,J.out(t(`Yukari: There. Down is that way.
`)),1}let G=p(J.sh.root,Y,J.level.user);if(typeof G==="string")return D(J,`${B}: ${G}`);if(G.kind!=="dir")return D(J,`${B}: Not a directory${G.chmod?". It has a door, but that is outside":""}`);if(!v(G,J.level.user,1))return D(J,`${B}: ${xz}`);return J.level.env.set("OLDPWD",J.level.cwd),J.level.cwd=Y,0},export:(J)=>{for(let B of J.args)if(B.includes("="))J.level.env.set(B.slice(0,B.indexOf("=")),B.slice(B.indexOf("=")+1))},unset:(J)=>void J.args.forEach((B)=>J.level.env.delete(B)),set:(J)=>J.out([...J.level.env].map(([B,Y])=>`${B}=${Y}
`).join("")),history:(J)=>{if(J.args[0]==="-c")return D(J,"Keine: No. I have only just had breakfast");J.sh.history.forEach((B,Y)=>J.out(`${String(Y+1).padStart(4)}  ${B}
`))},exit:(J)=>{if(!J.sh.pop())J.io.shut();return Number(J.args[0])||0},logout:(J)=>k.exit(J),source:(J)=>{let B=J.sh.read(J.args[0]??"",J.level);return B instanceof Error?D(J,`${J.args[0]??""}: ${B.message}`):J.script(B)},".":(J)=>k.source(J),":":()=>0,type:(J)=>{let B=J.args[0]??"",Y=J.sh.which(B,J.level);J.out(k[B]?`${B} is a shell builtin
`:typeof Y==="string"?`${B}: not found
`:`${B} is ${Y.path}
`)},alias:(J)=>J.out(`alias yakumo-ran='shikigami'
alias hourai='ningyou'
`),jobs:(J)=>J.out(`[1]+  Stopped    meiling
`),fg:(J)=>J.out(`meiling
zzz
`),"[":Gz["["],test:Gz.test},d=new Map(Object.entries(_).filter(([J])=>J!=="["&&J!=="test"));for(let[J,B]of Object.entries(k))d.set(`:${J}`,B);return d.set("|",async(J)=>{let B=J.args.map((Y)=>z.who(Y));if(!B.every((Y)=>Y!==null))return;for(let Y=0;Y+1<B.length&&Y<3;Y++){let[G,M]=[B[Y],B[Y+1]];if(G.to===M.to)return D({...J,name:"sh"},`${G.char}: input file is output file. She would only meet herself`);let N=await z.pipe(G,M);if(N!==0)return D({...J,name:"sh"},P(N,`${G.char} | ${M.char}`));J.out(`${x("=(O)")} ${G.char} ${x("====")} ${M.char}
`),await J.io.sleep(400)}return J.out(F(`(bamboo, open at both ends. Anybody may use it while it lasts)
`)),0}),d.set(":(",async(J)=>{let B=await z.fork();if(B!==0)return D({...J,name:"sh"},B===5?"fork: she is still picking herself up":`fork: ${P(B,"you")}`);for(let Y=1;Y<=64;Y*=2)J.out(`sh: fork: ${Y} Suika${Y>1?"s":""}
`),await J.io.sleep(700);J.out(`${f("Suika:")} hic. Which one of me asked?
sh: fork: retry: Resource temporarily drunk
`)}),d.set("?",(J)=>{let B=J.name,Y=z.people().find((N)=>N.char===B),G=z.who(B);if(G&&J.stdin?.trim())return z.mutter(G,J.stdin.replace(/\x1b\[\d+m/g,"").trim()),0;if(Y)return D(J,`is a person, and is ${Y.doing}. See ps`,127);let M=[...d.keys()].map((N)=>N.replace(/^:/,"")).find((N)=>N.length>2&&N!==B&&([...N].sort().join("")===[...B].sort().join("")||Math.abs(N.length-B.length)<=1&&az(N,B)));return J.err(`${B}: command not found${M?`. Did you mean '${M}'?`:["",". Marisa has it",". Have you tried asking nicely?",". It may be the seventh page of something"][B.length%4]}
`),127}),d}function az(z,Q){let X=0,$=0,K=0;while(X<z.length&&$<Q.length){if(z[X]===Q[$]){X++,$++;continue}if(++K>1)return!1;if(z.length>=Q.length)X++;if(Q.length>=z.length)$++}return K+(z.length-X)+(Q.length-$)<=1}class l extends Error{}var oz=["2>&1","2>>","&>",">>","&&","||","2>","|",";","&",">","<","(",")",`
`];function tz(z){let Q=[],X=null,$=(Z,C,V)=>{X??=[];let P=X[X.length-1];if(P&&P.quoted===C&&P.live===V)P.text+=Z;else X.push({text:Z,quoted:C,live:V})},K=()=>{if(X)Q.push({word:X});X=null};for(let Z=0;Z<z.length;){let C=z[Z];if(C===" "||C==="\t"){K(),Z++;continue}if(C==="#"&&!X){while(Z<z.length&&z[Z]!==`
`)Z++;continue}if(C==="\\"){if(z[Z+1]!==`
`)$(z[Z+1]??"",!0,!1);Z+=2;continue}if(C==="'"){let P=z.indexOf("'",Z+1);if(P<0)throw new l("unexpected EOF while looking for matching `''");$(z.slice(Z+1,P),!0,!1),Z=P+1;continue}if(C==='"'){let P="";Z++,$("",!0,!0);while(Z<z.length&&z[Z]!=='"')if(z[Z]==="\\"&&'"\\$`'.includes(z[Z+1]??" "))$(P,!0,!0),P="",$(z[Z+1],!0,!1),Z+=2;else if(z[Z]==="$"&&z[Z+1]==="("){let H=kz(z,Z+1);P+=z.slice(Z,H+1),Z=H+1}else P+=z[Z++];if(Z>=z.length)throw new l("unexpected EOF while looking for matching `\"'");$(P,!0,!0),Z++;continue}if(C==="$"&&z[Z+1]==="("){let P=kz(z,Z+1);$(z.slice(Z,P+1),!1,!0),Z=P+1;continue}if(C==="`"){let P=z.indexOf("`",Z+1);if(P<0)throw new l("unexpected EOF while looking for matching ``'");$(`$(${z.slice(Z+1,P)})`,!1,!0),Z=P+1;continue}let V=oz.find((P)=>z.startsWith(P,Z)&&!(P.startsWith("2")&&X));if(V){K(),Q.push({op:V}),Z+=V.length;continue}$(C,!1,!0),Z++}return K(),Q}function kz(z,Q){let X=0;for(let $=Q;$<z.length;$++)if(z[$]==="(")X++;else if(z[$]===")"&&--X===0)return $;throw new l("unexpected EOF while looking for matching `)'")}var zz=(z)=>z&&("word"in z)&&z.word.length===1&&!z.word[0].quoted?z.word[0].text:null;function hz(z){let Q=tz(z),X=0,$=()=>Q[X]&&("op"in Q[X])?Q[X].op:null,K=()=>{let _=Q[X];return new l(`syntax error near unexpected token \`${!_?"newline":("op"in _)?_.op===`
`?"newline":_.op:_.word.map((W)=>W.text).join("")}'`)},Z=(_)=>{if(zz(Q[X])!==_)throw K();X++},C=()=>{while($()===`
`||$()===";")X++};function V(_){let W=[];while($()===`
`)X++;while(X<Q.length&&$()!==")"&&!_.includes(zz(Q[X])??"")){let A=P(),I=$();if(I==="&&"||I==="||"||I===";"||I==="&"||I===`
`)if(X++,W.push({node:A,then:I===`
`?";":I}),I==="&&"||I==="||")while($()===`
`)X++;else while($()===`
`)X++;else{W.push({node:A,then:";"});break}}return{t:"list",items:W}}function P(){let _=!1;if(zz(Q[X])==="!")_=!0,X++;let W=[R()];while($()==="|"){X++;while($()===`
`)X++;W.push(R())}return W.length===1&&!_?W[0]:{t:"pipe",parts:W,not:_}}function H(..._){C();let W=V(_);if(W.items.length===0)throw K();return W}function R(){let _=zz(Q[X]);if($()==="("){X++;let I=V([]);if($()!==")")throw K();return X++,{t:"sub",body:I}}if(_==="{"){X++;let I=H("}");return Z("}"),I}if(_==="for"){X++;let I=zz(Q[X++])??"";if(!/^\w+$/.test(I))throw new l("syntax error: bad for loop variable");let O=[];if(zz(Q[X])==="in"){X++;while(Q[X]&&"word"in Q[X])O.push(Q[X++].word)}C(),Z("do");let k=H("done");return Z("done"),{t:"for",name:I,words:O,body:k}}if(_==="while"||_==="until"){X++;let I=H("do");Z("do");let O=H("done");return Z("done"),{t:"while",test:I,until:_==="until",body:O}}if(_==="if"||_==="elif"){X++;let I=H("then");Z("then");let O=H("else","elif","fi"),k=null;if(zz(Q[X])==="elif")return{t:"if",test:I,yes:O,no:R()};if(zz(Q[X])==="else")X++,k=H("fi");return Z("fi"),{t:"if",test:I,yes:O,no:k}}let W=[],A=[];for(;X<Q.length;){let I=Q[X];if("word"in I){W.push(I.word),X++;continue}if(I.op==="2>&1"){A.push({op:"2>&1",to:[]}),X++;continue}if(I.op!==">"&&I.op!==">>"&&I.op!=="<"&&I.op!=="2>"&&I.op!=="2>>"&&I.op!=="&>")break;let O=Q[X+1];if(!O||!("word"in O))throw X++,K();A.push({op:I.op,to:O.word}),X+=2}if(W.length+A.length===0)throw K();return{t:"cmd",words:W,redirects:A}}let j=V([]);if(X<Q.length)throw K();return j}class Zz extends Error{}class Qz extends Error{}var ez=new Set(["su","sudo","passwd"]),Vz=120000,uz=400;class Az{root;programs;io;levels;history=[];code=0;ran=0;constructor(z,Q,X,$,K,Z){this.root=z;this.programs=Q;this.io=X;this.levels=[{user:$,cwd:K,env:new Map(Object.entries(Z))}]}get level(){return this.levels[this.levels.length-1]}push(z,Q=this.level,X=Q.cwd){let $=new Map(Q.env);$.set("USER",z),this.levels.push({user:z,cwd:X,env:$})}pop(){if(this.levels.length===1)return!1;return this.levels.pop(),!0}at(z,Q=this.level){return p(this.root,h(Q.cwd,z),Q.user)}read(z,Q){let X=this.at(z,Q);if(typeof X==="string")return Error(X);if(X.kind==="dir")return Error("Is a directory");if(!v(X,Q.user,4))return Error("Permission denied");return w(X)}write(z,Q,X,$){let K=h($.cwd,z),Z=p(this.root,K,$.user);if(typeof Z!=="string"){if(Z.kind==="dir")return"Is a directory";if(!v(Z,$.user,2))return"Permission denied";if(Z.write)return Z.write(Q,X);return Z.text=((X?w(Z):"")+Q).slice(-Vz),null}return Z==="No such file or directory"?this.put(K,{kind:"file",mode:420,owner:$.user,text:Q},$):Z}put(z,Q,X){let $=p(this.root,Xz(z),X.user);if(typeof $==="string")return $;if($.kind!=="dir")return"Not a directory";if(!v($,X.user,2))return"Permission denied";if(typeof $.kids==="function")return"Read-only file system";let K=r($),Z=K.get(m(z));if(Z&&$.mode&512&&Z.owner!==X.user&&X.user!=="root")return"Operation not permitted";if(Q)K.set(m(z),Q);else K.delete(m(z));return null}which(z,Q){if(z.includes("/")){let X=this.at(z,Q);return typeof X==="string"?X:{path:h(Q.cwd,z),file:X}}for(let X of(Q.env.get("PATH")??"").split(":")){let $=h(Q.cwd,`${X||"."}/${z}`),K=p(this.root,$,Q.user);if(typeof K!=="string"&&K.kind==="file"&&v(K,Q.user,1))return{path:$,file:K}}return"command not found"}async dollars(z,Q){let X="";for(let $=0;$<z.length;){if(z[$]!=="$"){X+=z[$++];continue}if(z[$+1]==="("){let C=0,V=$+1;for(;V<z.length;V++)if(z[V]==="(")C++;else if(z[V]===")"&&--C===0)break;let P=z.slice($+2,V);$=V+1;let H=/^\((.*)\)$/s.exec(P);if(H){X+=this.sum(H[1],Q.level);continue}let R="";await this.script(P,{...Q,level:{...Q.level,env:new Map(Q.level.env)},tty:!1,out:(j)=>{if(R+=j,R.length>Vz)throw new Qz},deep:Q.deep+1}),X+=R.replace(/\n+$/,"");continue}let K=/^\$(?:\{(\w+|[?$#!])\}|(\w+|[?$#!]))/.exec(z.slice($));if(!K){X+=z[$++];continue}let Z=K[1]??K[2];X+=Z==="?"?String(this.code):Z==="$"?"1789":Z==="!"?"":Z==="RANDOM"?String(Math.floor(Math.random()*32768)):Z==="PWD"?Q.level.cwd:Q.level.env.get(Z)??"",$+=K[0].length}return X}sum(z,Q){let X=z.replace(/\$?([A-Za-z_]\w*)/g,(P,H)=>Q.env.get(H)??"0").replace(/\s+/g,""),$=0,K=()=>{if(X[$]==="-")return $++,-K();if(X[$]==="("){$++;let H=C();return $++,H}let P=/^\d+/.exec(X.slice($));if(!P)throw new l(`${z}: syntax error: operand expected`);return $+=P[0].length,Number(P[0])},Z=()=>{let P=K();while("*/%".includes(X[$]||" ")){let H=X[$++],R=K();if(H!=="*"&&R===0)throw new l('division by 0 (error token is "0")');P=H==="*"?P*R:H==="/"?Math.trunc(P/R):P%R}return P},C=()=>{let P=Z();while("+-".includes(X[$]||" "))P=X[$++]==="+"?P+Z():P-Z();return P},V=C();if($<X.length)throw new l(`${z}: syntax error in expression`);return String(V)}async expand(z,Q){let{level:X}=Q,$=[],K=[],Z=!1;for(let[C,V]of z.entries()){let P=V.text;if(C===0&&!V.quoted&&/^~(?=\/|$)/.test(P))P=(X.env.get("HOME")??"/")+P.slice(1);let H=V.live&&P.includes("$");if(H)P=await this.dollars(P,Q);if(V.quoted||!H){$.push({text:P,quoted:V.quoted}),Z||=V.quoted||P!=="";continue}P.split(/\s+/).forEach((j,_)=>{if(_>0&&($.length>0||Z))K.push($),$=[],Z=!1;if(j)$.push({text:j,quoted:!1}),Z=!0})}if(Z)K.push($);return K.flatMap((C)=>{let V=C.map((H)=>H.text).join("");if(!C.some((H)=>!H.quoted&&/[*?]/.test(H.text)))return[V];let P=this.matching(V,X);return P.length>0?P:[V]})}matching(z,Q){let X=z.split("/").filter((K,Z)=>K||Z===0),$=X[0]===""?["/"]:[""];for(let K of X[0]===""?X.slice(1):X){let Z=[];for(let C of $){if(!/[*?]/.test(K)){if(typeof this.at(C+K||".",Q)!=="string")Z.push(`${C}${K}/`);continue}let V=this.at(C||".",Q),P=Kz(K);if(typeof V==="string"||V.kind!=="dir"||!v(V,Q.user,4))continue;for(let[H,R]of[...r(V)].sort())if(P.test(H)&&!R.unlisted&&(K.startsWith(".")||!H.startsWith(".")))Z.push(`${C}${H}/`)}$=Z}return $.map((K)=>K.slice(0,-1))}async line(z){let{io:Q}=this;this.ran=0;let X=($)=>Q.out($);try{if(/(?:^|;)\s*([^\s;]+)\s*\(\)\s*\{\s*\1\s*\|\s*\1\s*&\s*\}\s*;\s*\1\s*$/.test(z)){await this.programs.get(":(")?.(this.call(":",[],{level:this.level,stdin:null,out:X,err:X,tty:!0,deep:0},this.level)),this.code=254;return}await this.script(z,{level:this.level,stdin:null,out:X,err:X,tty:!0,deep:0})}catch($){if(!($ instanceof Zz))throw $;Q.out(`^C
`),this.code=130}}async script(z,Q){if(Q.deep>12)return Q.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),this.code=1;try{return await this.run(hz(z),Q)}catch(X){if(X instanceof l)return Q.err(`sh: ${X.message}
`),this.code=2;if(X instanceof Qz)return this.code=141;throw X}}async run(z,Q){if(++this.ran%40===0)await this.io.sleep(0);if(this.io.stopped())throw new Zz;switch(z.t){case"list":{let X=!1;for(let{node:$,then:K}of z.items){if(!X)await this.run($,Q);X=K==="&&"?this.code!==0:K==="||"?this.code===0:!1}return this.code}case"sub":return this.run(z.body,{...Q,level:{...Q.level,env:new Map(Q.level.env)}});case"for":{let X=(await Promise.all(z.words.map(($)=>this.expand($,Q)))).flat();for(let $ of X.slice(0,uz))Q.level.env.set(z.name,$),await this.run(z.body,Q);return this.code}case"while":for(let X=0;X<uz;X++){if(await this.run(z.test,Q)===0===z.until)return this.code=0;await this.run(z.body,Q),await this.io.sleep(12)}return Q.err(`sh: that is enough of that
`),this.code=1;case"if":if(await this.run(z.test,Q)===0)return this.run(z.yes,Q);return z.no?this.run(z.no,Q):this.code=0;case"pipe":{let X=z.parts.map((Z)=>Z.t==="cmd"&&Z.redirects.length===0&&Z.words.length===1&&Z.words[0].length===1?Z.words[0][0].text:""),$=X.every((Z)=>Z&&typeof this.which(Z,Q.level)==="string")?await this.programs.get("|")?.(this.call("|",X,Q,Q.level)):void 0;if(typeof $==="number")return this.code=$;let K=Q.stdin;for(let[Z,C]of z.parts.entries()){if(Z===z.parts.length-1){await this.run(C,{...Q,stdin:K});break}let V="";try{await this.run(C,{...Q,level:{...Q.level,env:new Map(Q.level.env)},stdin:K,tty:!1,out:(P)=>{if(V+=P,V.length>Vz)throw new Qz}})}catch(P){if(!(P instanceof Qz))throw P}K=V}if(z.not)this.code=this.code===0?1:0;return this.code}case"cmd":return this.code=await this.command(z.words,z.redirects,Q)}}async command(z,Q,X){let $=new Map,K=0;for(;K<z.length;K++){let _=z[K],W=_[0].quoted?null:/^([A-Za-z_]\w*)=/.exec(_[0].text);if(!W)break;let A=[{..._[0],text:_[0].text.slice(W[0].length)},..._.slice(1)];$.set(W[1],(await this.expand(A,X)).join(" "))}let Z=[];for(let _ of z.slice(K))Z.push(...await this.expand(_,X));let{stdin:C,out:V,err:P,tty:H}=X,R=[];for(let _ of Q){if(_.op==="2>&1"){P=V;continue}let W=(await this.expand(_.to,X)).join(" ");if(_.op==="<"){let d=this.read(W,X.level);if(d instanceof Error)return X.err(`sh: ${W}: ${d.message}
`),1;C=d;continue}let A=this.at(W,X.level),I=typeof A!=="string"?A.kind==="dir"?"Is a directory":v(A,X.level.user,2)?null:"Permission denied":null;if(I)return X.err(`sh: ${W}: ${I}
`),1;let O={path:W,append:_.op.endsWith(">>"),text:""};R.push(O);let k=(d)=>{if(O.text+=d,O.text.length>Vz)throw new Qz};if(_.op!=="2>"&&_.op!=="2>>")V=k,H=!1;if(_.op.startsWith("2")||_.op==="&>")P=k}let j=0;try{if(Z.length===0)for(let[_,W]of $)X.level.env.set(_,W);else{let _=new Map([...$.keys()].map((W)=>[W,X.level.env.get(W)]));for(let[W,A]of $)X.level.env.set(W,A);try{j=await this.exec(Z,{...X,stdin:C,out:V,err:P,tty:H})}finally{for(let[W,A]of _)if(A===void 0)X.level.env.delete(W);else X.level.env.set(W,A)}}}catch(_){if(!(_ instanceof Qz)||R.length===0)throw _;j=1}for(let _ of R){let W=this.write(_.path,_.text,_.append,X.level);if(!W)continue;X.err(`sh: ${_.path}: ${W}
`),j=1}return j}call(z,Q,X,$){return{name:z,args:Q,stdin:X.stdin,out:X.out,err:X.err,tty:X.tty,level:$,sh:this,io:this.io,run:(K,Z=$)=>this.exec(K,{...X,level:Z,deep:X.deep+1}),script:(K,Z=$)=>this.script(K,{...X,level:Z,deep:X.deep+1})}}async exec(z,Q){if(Q.deep>24)return Q.err(`sh: maximum nesting level exceeded. It is turtles, and then it is Genjii
`),1;let[X,...$]=z,K=(H,R)=>H(this.call(m(X),$,Q,R)),Z=this.programs.get(`:${X}`);if(Z)return await K(Z,Q.level)??0;let C=this.which(X,Q.level);if(typeof C==="string"){if(C!=="command not found")Q.err(`sh: ${X}: ${C}
`);else return await K(this.programs.get("?"),Q.level)??127;return C==="Permission denied"?126:127}if(C.file.kind==="dir")return Q.err(`sh: ${X}: Is a directory
`),126;if(!v(C.file,Q.level.user,1))return Q.err(`sh: ${X}: Permission denied
`),126;let V=C.file.mode&Jz&&!ez.has(C.file.prog??"")?{...Q.level,user:C.file.owner,env:new Map(Q.level.env)}:Q.level;if(C.file.prog){let H=this.programs.get(C.file.prog);return H?await K(H,V)??0:127}let P=new Map(V.env);return $.forEach((H,R)=>P.set(String(R+1),H)),P.set("0",X).set("#",String($.length)).set("@",$.join(" ")),this.script(w(C.file),{...Q,level:{...V,env:P},deep:Q.deep+1})}recall(z){let Q=!0,X=z.replace(/(^|\s)!(!|\d+|-\d+|[A-Za-z]\w*)/g,($,K,Z)=>{let C=this.history,V=Z==="!"?C[C.length-1]:/^-/.test(Z)?C[C.length+Number(Z)]:/^\d/.test(Z)?C[Number(Z)-1]:[...C].reverse().find((P)=>P.startsWith(Z));if(V===void 0)Q=!1;return K+(V??"")});return Q?X:null}complete(z){let Q=Math.max(z.lastIndexOf(" "),z.lastIndexOf("|"),z.lastIndexOf(";"),z.lastIndexOf(">"))+1,X=z.slice(Q),$=/(^|[|;&(]\s*|sudo\s+)$/.test(z.slice(0,Q).trimStart()),{level:K}=this;if($&&!X.includes("/")){let P=new Set([...this.programs.keys()].filter((H)=>H.startsWith(":")).map((H)=>H.slice(1)));for(let H of(K.env.get("PATH")??"").split(":")){let R=this.at(H,K);if(typeof R!=="string"){for(let[j,_]of r(R))if(!_.unlisted)P.add(j)}}return{from:Q,options:[...P].filter((H)=>/^\w/.test(H)&&H.startsWith(X)).sort()}}let Z=X.lastIndexOf("/")+1,C=X.slice(Z),V=this.at(X.slice(0,Z).replace(/^~/,K.env.get("HOME")??"/")||".",K);if(typeof V==="string"||V.kind!=="dir"||!v(V,K.user,4))return{from:Q,options:[]};return{from:Q,options:[...r(V)].filter(([P,H])=>!H.unlisted&&P.startsWith(C)&&(C.startsWith(".")||!P.startsWith("."))).map(([P,H])=>X.slice(0,Z)+P+(H.kind==="dir"?"/":"")).sort()}}}var cz=`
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
`,zJ=600,JJ=4000,QJ=90000,wz={meiling:"guarding the gate, eyes closed",yukari:"init. asleep",patchouli:"reading, not moving",sakuya:"already finished",cirno:"being the strongest",yuyuko:"looking for lunch",suwako:"sitting like a frog",kaguya:"not having gone outside",mokou:"looking for Kaguya",rinnosuke:"minding the shop, wherever it is",nitori:"not looking at your screen",aya:"writing this down",akyuu:"remembering",ran:"doing the sums for two",reimu:"sweeping, or about to",marisa:"borrowing something",keine:"correcting history",eirin:"measuring a dose",remilia:"waiting for sunset",flandre:"looking for something that does not break",alice:"sewing, seven threads",youmu:"cutting things in half",reisen:"carrying the medicine",sanae:"advertising a god",kosuzu:"reading what she should not",mystia:"singing, frying",chen:"up a tree",wriggle:"counting cicadas"},XJ=["ls /home/koishi","cat /home/koishi/hello","cd /home/koishi","who is behind you","echo hello","mv me closer","man koishi","gap somewhere nice","ps | grep me"],mz=[" (are you still there?)"," # that is a nice thing to type"," && look behind you"," please"," # I like this part"," | hug"],Pz=(z)=>z.toLowerCase().replace(/['()]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");class ZJ{l;typing;root=document.createElement("div");glass=document.createElement("div");prompt=document.createElement("span");input=document.createElement("input");shell;line=null;paint="";busy=!1;stop=!1;wake=null;answer=null;back=0;draft="";tabbed="";seek="";hour=-1;skyUntil=0;bell;constructor(z,Q){this.l=z;this.typing=Q;let X=document.createElement("style");X.textContent=cz,document.head.append(X);let{root:$,glass:K,prompt:Z,input:C}=this;$.id="tty",$.setAttribute("role","region"),$.setAttribute("aria-label","Terminal");let V=document.createElement("b");V.textContent="kappa-tty";let P=document.createElement("button");P.type="button",P.textContent="×",P.setAttribute("aria-label","Close the terminal"),P.onclick=()=>this.hide(),K.className="glass",K.setAttribute("aria-live","polite");for(let[I,O]of Object.entries({autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"send","aria-label":"Command","data-1p-ignore":"","data-lpignore":"true"}))C.setAttribute(I,O);let H=document.createElement("label");H.append(Z,C),K.append(H);let R=document.createElement("div");R.className="keys";for(let[I,O]of[["Tab",()=>this.tab()],["↑",()=>this.older(1)],["↓",()=>this.older(-1)],["|",()=>this.type("|")],["/",()=>this.type("/")],["-",()=>this.type("-")],["^C",()=>this.interrupt()]]){let k=document.createElement("button");k.type="button",k.textContent=I,k.onpointerdown=(d)=>{d.preventDefault(),O()},R.append(k)}$.append(V,P,K,R),document.body.append($),$.addEventListener("keydown",(I)=>{if(I.stopPropagation(),I.target===C)this.key(I)});for(let I of["pointerdown","pointerup","click","wheel","touchstart","touchmove"])$.addEventListener(I,(O)=>O.stopPropagation(),{passive:!0});K.addEventListener("click",()=>{if(!String(getSelection()??""))C.focus({preventScroll:!0})}),window.addEventListener("pointerdown",(I)=>{if(!$.contains(I.target))C.blur()},!0),window.addEventListener("beforeunload",(I)=>{if(document.activeElement===C&&C.value)I.preventDefault()});let j=this.campus(),_=gz(j,[...jz(j,()=>_).keys()].filter((I)=>/^\w/.test(I))),{host:W}=z;this.shell=new Az(_.root,jz(j,()=>_),this.io(),"student","/home/student",{HOME:"/home/student",USER:"student",PATH:"/usr/local/bin:/bin",SHELL:"/bin/sh",TERM:"kappa-256color",LANG:"ja_GS.UTF-9",EDITOR:"vi"}),this.bell={script:()=>w(_.bell),root:_.root};let A=p(_.root,"/home/student","root");if(typeof A!=="string")r(A).set(".bash_history",U(()=>`${this.shell.history.join(`
`)}
`,"student",384));this.shell.level.env.set("LOGNAME",W.myName().replace(/\s+/g,"_").toLowerCase()),this.print(`${f("Gensokyo GNU/Kappa 9 (Imperishable)")}  kappa-tty  tty9
${F(`${n(W.minute())}, day ${W.day()+1}. Last login: before you were born, from the bottom of the lake`)}

Everything out there is a file. Type ${x("help")} if that worries you.

`),this.ready(),setInterval(()=>this.minute(),1000)}toggle(){if(this.root.classList.contains("on"))this.hide();else this.show()}show(){if(!this.root.classList.contains("on"))Tz("shutter");this.root.classList.add("on"),this.input.focus({preventScroll:!0}),this.down(),this.say(1)}hide(){if(!this.root.classList.contains("on"))return;this.root.classList.remove("on"),this.input.blur(),this.say(2)}saidAt=0;say(z,Q){let{host:X}=this.l;if(z===1)this.saidAt=performance.now();X.send({k:"tty",x:Math.round(X.me.x),y:Math.round(X.me.y),a:z,to:Q})}minute(){let{host:z}=this.l,Q=performance.now();if(this.ghost(Q),this.root.classList.contains("on")&&Q-this.saidAt>=JJ)this.say(1);if(this.skyUntil&&Q>this.skyUntil)this.skyUntil=0,z.sky(null);let X=Math.floor(z.minute()/60);if(X===this.hour)return;let $=this.hour<0;if(this.hour=X,$)return;let{code:K}=this.shell,Z="",C=(V)=>void(Z=(Z+V).slice(-2000));this.shell.script(this.bell.script(),{level:{user:"root",cwd:"/",env:new Map([["PATH","/bin"],["USER","root"],["HOME","/root"]])},stdin:"",out:C,err:C,tty:!1,deep:0}).catch(()=>{}).then(()=>{this.shell.code=K;let V=p(this.bell.root,"/var/log/bell.log","root");if(typeof V!=="string")V.text=(w(V)+`${n(z.minute())} ${Z}`).slice(-4000)})}key(z){if(z.isComposing)return;this.touchedAt=performance.now();let{input:Q}=this,X=z.key.toLowerCase();if(z.key!=="Tab")this.tabbed="";if(z.ctrlKey&&!z.altKey&&!z.metaKey){let $=Q.selectionStart??0;if(X==="c"&&(String(getSelection()??"")||Q.selectionStart!==Q.selectionEnd))return;if(X==="c")this.interrupt();else if(X==="d"){if(Q.value)return;if(this.answer)this.reply(null);else if(!this.busy)this.enter("exit")}else if(X==="l")this.clear();else if(X==="a")Q.setSelectionRange(0,0);else if(X==="e")Q.setSelectionRange(Q.value.length,Q.value.length);else if(X==="u")this.put(Q.value.slice($),0);else if(X==="k")this.put(Q.value.slice(0,$),$);else if(X==="r"){this.seek||=Q.value;let K=this.shell.history,Z=K.length-this.back-1;while(Z>=0&&!K[Z].includes(this.seek))Z--;if(Z>=0)this.back=K.length-Z,this.put(K[Z])}else return;if(X!=="r")this.seek="";z.preventDefault();return}if(this.seek="",z.key==="Enter"){this.ghosted=!1;let $=Q.value;if(this.put(""),this.answer)this.reply($);else if(!this.busy)this.enter($)}else if(z.key==="Tab")this.tab();else if(z.key==="ArrowUp")this.older(1);else if(z.key==="ArrowDown")this.older(-1);else if(z.key==="PageUp"||z.key==="PageDown")this.glass.scrollBy(0,this.glass.clientHeight*(z.key==="PageUp"?-0.8:0.8));else if(z.key==="Escape")Q.blur();else if(z.key==="`"&&!Q.value&&!this.busy)this.hide();else return;z.preventDefault()}put(z,Q=z.length){this.input.value=z,this.input.setSelectionRange(Q,Q)}type(z){let{input:Q}=this,X=Q.selectionStart??Q.value.length;this.put(Q.value.slice(0,X)+z+Q.value.slice(Q.selectionEnd??X),X+z.length)}interrupt(){if(this.busy){this.stop=!0,this.reply(null),this.wake?.();return}this.print(`${this.prompt.textContent}${this.input.value}^C
`),this.put(""),this.back=0}older(z){if(this.busy)return;let{history:Q}=this.shell;if(this.back===0)this.draft=this.input.value;this.back=Math.max(0,Math.min(Q.length,this.back+z)),this.put(this.back===0?this.draft:Q[Q.length-this.back])}tab(){if(this.busy)return;let{input:z}=this,Q=z.value.slice(0,z.selectionStart??void 0),X=z.value.slice(Q.length),{from:$,options:K}=this.shell.complete(Q);if(K.length===0)return;let Z=K[0];for(let V of K)while(!V.startsWith(Z))Z=Z.slice(0,-1);let C=Q.slice(0,$)+Z+(K.length===1&&!Z.endsWith("/")?" ":"");if(C!==Q)this.put(C+X,C.length);else if(this.tabbed===Q)this.print(`${this.prompt.textContent}${Q}
${K.slice(0,60).map((V)=>V.replace(/(.)\/$/,"$1").replace(/^.*\//,"")).join("  ")}
`);this.tabbed=C}async enter(z){let{shell:Q}=this;this.print(`${this.prompt.textContent}${z}
`),this.back=0;let X=z.includes("!")?Q.recall(z):z;if(X===null)return this.print(`sh: ${z.trim()}: event not found. Keine has looked
`);if(X!==z)this.print(`${X}
`);if(!X.trim())return;if(Q.history[Q.history.length-1]!==X)Q.history.push(X);if(Q.history.length%14===9)Q.history.push("echo hello");this.busy=!0,this.stop=!1,this.prompt.textContent="";try{await Q.line(X)}catch{this.print(`sh: Segmentation fault (core dumped). Youmu is on her way with a broom
`)}this.busy=!1,this.ready()}ready(){let{user:z,cwd:Q,env:X}=this.shell.level,$=X.get("HOME")??"/";if(this.line?.textContent)this.line=null;this.root.classList.remove("taken"),this.input.classList.remove("hush"),this.prompt.textContent=`${z}@kappa-tty:${Q===$||$!=="/"&&Q.startsWith(`${$}/`)?`~${Q.slice($.length)}`:Q}${z==="root"?"#":"$"} `,this.down()}reply(z){let Q=this.answer;this.answer=null,Q?.(z)}down(){this.glass.scrollTop=this.glass.scrollHeight}clear(){while(this.glass.childElementCount>1)this.glass.firstElementChild.remove();this.line=null}print(z){let Q=document.createDocumentFragment(),X=this.glass.lastElementChild;z.replace(/\r/g,"").split(`
`).forEach(($,K,Z)=>{if(K>0){if(!this.line)this.newLine(Q);this.line=null}if($&&K===Z.length-1&&!$.replace(/\x1b\[[\d;]*m/g,""))this.fill(document.createElement("div"),$);else if($||K<Z.length-1){if(!this.line)this.newLine(Q);this.fill(this.line,$)}}),this.glass.insertBefore(Q,X);while(this.glass.childElementCount>zJ)this.glass.firstElementChild.remove();this.down()}newLine(z){this.line=document.createElement("div"),z.append(this.line)}fill(z,Q){Q.split(/\x1b\[([\d;]*)m/).forEach((X,$)=>{if($%2===1){let C=X.split(";").pop();this.paint=/^(7|3[1-5]|90)$/.test(C)?`c${C}`:"";return}let K=X.replace(/[\x00-\x08\x0b-\x1f\x7f]/g,"·");if(!K)return;let Z=document.createElement("span");Z.className=this.paint,Z.textContent=K,z.append(Z)})}io(){return{out:(z)=>this.print(z),clear:()=>this.clear(),cols:()=>{let z=document.createElement("span");z.textContent="0".repeat(20),this.glass.append(z);let Q=z.getBoundingClientRect().width/20;return z.remove(),Math.max(20,Math.floor((this.glass.clientWidth-20)/(Q||8)))},cursor:(z)=>this.root.classList.toggle("taken",!z),stopped:()=>this.stop,shut:()=>{this.clear(),this.hide()},sleep:(z)=>new Promise((Q,X)=>{let $=()=>{if(clearTimeout(K),this.wake=null,this.stop)X(new Zz);else Q()},K=setTimeout($,z);this.wake=$}),ask:(z,Q=!1)=>new Promise((X,$)=>{this.prompt.replaceChildren(),this.fill(this.prompt,z),this.paint="",this.input.classList.toggle("hush",Q),this.down(),this.answer=(K)=>{let Z=this.prompt.textContent??"";if(this.prompt.replaceChildren(),this.input.classList.remove("hush"),this.stop)return $(new Zz);this.print(`${Z}${Q||K===null?"":K}
`),X(K)}})}}haunted=!1;touchedAt=0;ghosted=!1;ghost(z){let{input:Q}=this;if(!this.haunted||this.busy||this.ghosted||document.activeElement!==Q||Q.value.trim().length<2||z-this.touchedAt<2600)return;if(this.ghosted=!0,Math.random()<0.55)return;let X=Q.value,$=XJ.find((C)=>C.startsWith(X)&&C!==X)?.slice(X.length)??mz[Math.floor(Math.random()*mz.length)],K=0,Z=()=>{if(Q.value!==X+$.slice(0,K)||K>=$.length)return;this.put(X+$.slice(0,++K)),setTimeout(Z,90+Math.random()*130)};Z()}order(z,Q,X,$){let{host:K}=this.l,Z=new Promise((C)=>{_z.push(C),setTimeout(()=>{let V=_z.indexOf(C);if(V>=0)_z.splice(V,1);C(6)},3000)});return K.send({k:"hand",x:Math.round(K.me.x),y:Math.round(K.me.y),a:z,to:Q,tx:X,ty:$}),Z}who(z){let{host:Q}=this.l,X=Pz(z);if(!X)return null;if(X==="me"||X==="myself"||X===Pz(Q.myName()))return{to:0,char:"you",name:Q.myName(),real:!0};let $=Q.skins.findIndex((K)=>K.id===X);if($>=0)return X==="koishi"?null:{to:Fz($),char:X,name:Q.skins[$].name,real:!1};for(let K of Q.entities().values())if(!K.isNpc&&Pz(K.name)===X)return{to:K.id,char:X,name:K.name,real:!0};return null}campus(){let{l:z}=this,{host:Q}=z,X=()=>Q.clockSec(performance.now()),$=()=>Q.room()==="outside",K=[...Q.places()].map((Z)=>({file:Pz(Z.name),name:Z.name,x:Z.x,y:Z.y}));return{name:()=>Q.myName(),room:()=>Q.room(),at:()=>Q.me,people:()=>{let Z=new Map;for(let V of Q.entities().values()){let P=V.isNpc?Q.skins[V.skinIdx]:void 0;if(!P||P.id==="koishi"||Z.has(P.id))continue;let H=V.talking?"talking to somebody":V.vehicle?"riding about":wz[P.id]??(V.sitting?"sitting down":V.moving?"walking somewhere":"standing about");Z.set(P.id,{pid:0,char:P.id,name:P.name,x:V.x,y:V.y,doing:H,here:$()})}let C=[];return Q.skins.forEach((V,P)=>{if(V.id==="koishi"||C.some((H)=>H.char===V.id))return;C.push({...Z.get(V.id)??{char:V.id,name:V.name,x:0,y:0,doing:wz[V.id]??"out of sight",here:!1},pid:V.id==="yukari"?1:iz(P)})}),C},students:()=>[Q.myName(),...[...Q.entities().values()].filter((Z)=>!Z.isNpc).map((Z)=>Z.name)],day:()=>Q.day(),minute:()=>Q.minute(),moon:()=>dz(X())?"fake":rz(X()),white:()=>pz(X())!==null,places:()=>K,houses:()=>{let Z=Q.houses();return fz.map((C,V)=>({file:C.file,name:C.name,x:Z.at[V].x,y:Z.at[V].y,home:Z.isHome(V),up:Z.up[V]}))},wake:(Z)=>this.say(3,Z),sit:(Z)=>this.say(4,Z),report:()=>this.say(5),gap:(Z,C)=>{if(!Q.free()||!Q.onFoot()||!Q.elsewhere(Z,C))return!1;return Tz("gap"),!0},fireworks:(Z)=>{if($())for(let C=0;C<3;C++)setTimeout(()=>Q.fireworks(Q.me.x+(C-1)*3,Q.me.y+2,(Z+C)%5),C*260)},shake:()=>Q.shake(10,900),stopTime:()=>Q.stopTime(),weightless:()=>{if(!Q.free())return!1;z.float(0,14000,46);for(let Z of Q.entities().values())if(Math.hypot(Z.x-Q.me.x,Z.y-Q.me.y)<18)z.float(Z.id,11000+Z.id%7*600,24+Z.id%5*9);return!0},unmake:(Z)=>Q.vanish("tty",Z?new Set(Q.things().map((C)=>C.id)):null),sky:(Z)=>{Q.sky(Z),this.skyUntil=Z===null?0:performance.now()+QJ},note:(Z)=>Q.toast(Z,4200),who:(Z)=>this.who(Z),haul:(Z,C,V)=>this.order(1,Z.to,Math.round(C),Math.round(V)),pipe:(Z,C)=>this.order(2,Z.to,C.to),signal:(Z,C)=>this.order(4,Z.to,C),fork:()=>this.order(5),train:()=>this.order(6),mutter:(Z,C)=>{let V=C.length>150?`${C.slice(0,149)}…`:C;if(Z.to===0)return Q.say(V,5200);for(let P of Q.entities().values())if(Z.real?P.id===Z.to:P.isNpc&&Fz(P.skinIdx)===Z.to)P.chatText=V,P.chatUntil=performance.now()+5200},hail:(Z)=>Q.hail(Z),typing:()=>[...this.typing()].flatMap((Z)=>Z===0?[]:Q.nameOf(Z)??[]),haunt:()=>void(this.haunted=!0)}}}export{ZJ as Window};
