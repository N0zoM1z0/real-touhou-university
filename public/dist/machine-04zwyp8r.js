import{ld as m}from"./main-e4awmr06.js";import{Bd as b,Cd as u,Dd as K,Ed as w,Fd as x,Gd as h,Hd as N,ke as i,me as f,ne as j,oe as R,pe as r,qe as A,rd as y,re as P,sd as I,se as e,te as d,vd as Y}from"./main-vsyp5nkv.js";import"./main-vy8cccjz.js";import"./main-chk8drea.js";var p={arch:"kappa9_64",nproc:"9",tty:"/dev/glass",hostid:"18850909",logname:"student",lscpu:`Architecture:            kappa9_64
CPU(s):                  9
  Model name:            Kappa Type-9 (Cirno)
  Thread(s) per core:    1, and it wanders
  CPU max MHz:           0.000009
Caches:
  L1:                    1 cucumber
  L2:                    in Marisa's house
Vulnerabilities:
  Meltdown:              when it is above zero
  Spectre:               Yuyuko; Mitigation: snacks
  Itlb multihit:         danmaku`,lsblk:`NAME          SIZE TYPE MOUNTPOINTS
ravine          9G disk /
hakugyoku      inf disk /nether
moon          3474K disk 
|-moon1       1737K part (the front. Rabbits)
\`-moon2       1737K part (the back. Also rabbits, armed)
gap              ? loop /...`,lspci:`00:00.0 Host bridge: Parsee, Underground Bridge (rev green)
00:02.0 VGA compatible controller: Rainbow Dragon Cave, Takane TK-9
00:14.0 USB controller: Kappa Joint Engineering, with an arm on it
00:1f.3 Audio device: Prismriver Ensemble (three functions, one of them quiet)
01:00.0 Network controller: Crow Tengu, wingspan 1.6 m`,lsusb:`Bus 001 Device 001: ID 1885:0001 root hub, slightly open
Bus 001 Device 009: ID 0009:0009 Cirno  Mass Storage (cold)
Bus 001 Device 003: ID 0495:0495 Eyes, somebody's. DO NOT SQUEEZE
Bus 002 Device 002: ID cafe:babe Rice Cooker`,lsmod:`Module                  Size  Used by
border              1885184  1 everything
youkai_filter         99999  2 border,shrine
scarlet               49550  0 [permanent]
bus_stop               1961  0 (nobody has seen it)
koishi                    0  0`,lsns:`        NS TYPE   NPROCS PID USER   COMMAND
1885000001 dream       1   1 doremy (all of them)
1885000002 net         9   1 root   a net. For fish`,lsb_release:`Distributor ID: Gensokyo
Description:    Gensokyo GNU/Kappa, Ninth Edition
Codename:       imperishable`,hostnamectl:` Static hostname: kappa-tty
       Icon name: cucumber
      Machine ID: 9f9f9f9f9f9f
         Boot ID: nobody has ever booted it. It was on when it was found
Operating System: Gensokyo GNU/Kappa
          Kernel: Genbu 3.14.9-cucumber
    Architecture: kappa9-64`,timedatectl:`               Local time: what the bell says
           Universal time: they have another one, outside
                Time zone: Asia/Gensokyo (GST, +0855)
System clock synchronized: yes, by Sakuya
              NTP service: a maid`,localectl:`   System Locale: LANG=ja_GENSOKYO.KAPPA-8
       VC Keymap: cucumber`,loginctl:`SESSION  UID USER    SEAT
      1 1001 student  a stool
      9 1002 cirno    the counter. She was told to get down`,vmstat:`procs -----------memory---------- ---swap-- -----io---- -cpu-
 r  b   swpd   free   buff  cache   bi    bo    id wa
 9  0      0      0    tea  rice     9     9    99  0`,iostat:`Device             tps    kB_read/s    kB_wrtn/s
ravine             9.9         damp         damp
hakugyoku          0.0          inf            0`,mpstat:`CPU    %usr   %idle
all    0.90   99.10   (Komachi)`,sar:"Komachi was idle for all of it. So was the disk",numactl:`available: 1 node (0)
node 0 has a chair in it`,dmidecode:`Base Board Information
	Manufacturer: Kappa
	Product Name: a table, with a computer on it`,last:`student  glass        still logged in
nitori   ravine       09:09 - 09:18  (00:09)
koishi                                          
reboot   system boot  1885

wtmp begins with a border`,lastlog:`Username    Latest
root        ** Never logged in. She says **
cirno       today, 9 times`,finger:`Login: nitori          Name: Nitori Kawashiro
Plan:
cucumbers`,users:"nitori student",lslogins:` UID USER     PROC
   0 root     1  (asleep)
1001 student  1
1002 cirno    9`,ifconfig:`gap0: flags=73<UP,LOOPBACK,EYES>
        inet 127.0.0.1  here, and also there

crow0: flags=4163<UP,BROADCAST,GOSSIP>
        inet 9.9.9.23  broadcast 9.9.9.255
        RX packets 9999  (all of them about you)`,netstat:`Proto Local Address      Foreign Address        State
tcp   shrine:donations   0.0.0.0:*              LISTEN, and waiting
tcp   kappa-tty:22       ravine:9999            ESTABLISHED
tcp   gate:80            meiling:*              TIME_WAIT`,ss:`State   Recv-Q  Local Address:Port   Peer Address:Port
LISTEN  0       shrine:donations     *:*
LISTEN  0       gate:80              *:*       users:(("meiling",asleep))
ESTAB   9       kappa-tty:ssh        ravine:9999`,arp:`Address     HWtype  HWaddress           Iface
shrine      ether   re:im:u0:00:00:00   crow0
basement    ether   (incomplete, please leave it so)`,route:`Destination  Gateway   Iface
default      border    gap0
netherworld  stairs    crow0`,iptables:`Chain INPUT (policy DROP)
target  prot  source        destination
ACCEPT  all   shrine        anywhere
DROP    all   marisa        library     /* has never worked */
REJECT  all   newspapers    anywhere`,ufw:`Status: active

To            Action   From
--            ------   ----
80 (gate)     ALLOW    Anywhere   (she is asleep)
495           DENY     Anywhere
library       DENY     Marisa     (she does not read signs)`,tcpdump:`listening on crow0, link-type FEATHER
09:09:09.099 IP aya > everybody: NEWS [P.], length 9999
09:09:09.100 IP everybody > aya: RST
09:09:09.900 IP ? > you: Flags [.], length 0  (Koishi)
^C
3 packets captured, 1 of them unconsciously`,tshark:`Capturing on 'crow0'. Wakasagihime waves
    1 0.000 lake -> you  TCP  a small wave
    2 0.900 you -> lake  TCP  ACK`,mtr:`HOST: kappa-tty        Loss%   Avg
  1.|-- shrine          0.0%   1.1
  2.|-- border         49.5%   495
  3.|-- ???           100.0%   (she is looking back)`,tailscale:`9.0.0.1   ran        nine tails   active; direct
9.0.0.2   chen       two tails    active; under the kotatsu
9.0.0.3   mamizou    one tail     active; it says that it is a printer
9.0.0.9   kappa-tty  no tail      -`,cloudflared:`INF Starting tunnel. Rin has the barrow ready
INF Connection registered: former-hell, 4 of 4. It is warm down there
ERR there is only one way through this tunnel, and it is with her`,caddy:"serving on :443 with automatic HTTPS. The certificate is a leaf, but it is a good leaf",nginx:"nginx: configuration file /etc/gate.conf test is successful. She passed it lying down",sshfs:"fuse: mountpoint is a mountain, and it is not empty","ssh-add":"Identity added: a key (Kogasa made it)",sensors:`kappa-tty
Core 0:   +9.0 C  (Cirno is leaning on it)
Core 1:  +99.0 C  (Utsuho is leaning on it)
fan1:     9999 RPM  (Aya)`,acpi:"Battery 0: Raiko, 99%, does not need you to plug her in any more",upower:"a drum","nvidia-smi":`+--------------------------------------------+
| TAKANE-SMI 999.9    Driver: a very small tengu |
|  0  Rainbow Dragon Cave  9999MiB / 9999MiB |
|     It is all being used to look at cards  |
+--------------------------------------------+`,sysctl:`vm.gravity = 1
vm.swappiness = 60
kernel.panic = 0  (nobody here has ever panicked. They have tea)
net.ipv4.tcp_congestion_control = kaguya`,service:` [ + ]  shrine
 [ - ]  gatekeeper
 [ ? ]  koishi`,"update-alternatives":"There is only one alternative in group editor: /bin/vi. Kaguya has not found it",locale:`LANG=ja_GENSOKYO.KAPPA-8
LC_TIME=whenever`,gimp:"This is Alice's. It wants seven windows, and a doll at each",blender:"Blender 9.9. The default cube has been deleted. Yukari has it now, she collects those",krita:"Kitty is asleep on the brush",gparted:"It would like to resize the moon. Reisen says no",wireshark:"Wakasagihime says that it is only a fin",vlc:"It is a traffic cone. Rinnosuke has eleven",obs:"Hatate is live. 0 watching. 1 watching. It was you",xclock:`    .-12-.
   /  |   \\
  9   o--  3    (Sakuya: it is always this late)
   \\      /
    '-6--'`,xev:`KeyPress event, serial 9, synthetic NO, keycode 38 (keysym 0x61, a)
MotionNotify event, somebody behind you`,xdotool:"getmouselocation: x:495 y:9, on somebody's skirt. Move it",xrandr:`Screen 0: minimum 9 x 9, current 72 x 24, maximum the sky
GLASS-1 connected primary`,scrot:"Hatate has a better one of you already",xset:"bell: Keine",xvfb:"There is a screen. You cannot see it. Neither can Koishi",ffmpeg:`ffmpeg version 9.9 (Prismriver Ensemble)
  Stream #0:0: Audio: violin, melancholy
  Stream #0:1: Audio: trumpet, 9000 kb/s, far too loud
  Stream #0:2: Audio: keyboard, borrowed
At least one output file must be specified. Mystia sings it for you if you leave it out`,ffplay:"(It is Mystia. The screen goes dark, and then one is hungry)",mpv:"Playing: a small tune, on a loop. It is in your head now as well",sox:"WARN sox: `sock' has one of a pair. Its other half is in /lost+found",fluidsynth:"loaded SoundFont: kero. Everything is a trumpet now. ZUN has nodded",aplay:"Playing WAVE: a rabbit, falling into a hole",convert:"convert: Byakuren would like a word. It need not be today",wine:`wine: Remilia says that this is not wine. It has gone up the wrong side of the glass
009:err:module:import_dll Library TH06.DLL not found. Marisa`,"qemu-system-x86_64":"qemu: could not load kernel 'gensokyo': it is running already, and you are in it",bochs:"It is all rather small in there. Shinmyoumaru likes it",valgrind:`==9== HEAP SUMMARY:
==9==     in use at exit: 9,999 books in 1 house
==9== LEAK SUMMARY:
==9==    definitely lost: 0 books. Borrowed: 9,999
==9== ERROR SUMMARY: 1 error from 1 context (Marisa)`,ltrace:`malloc(9)       = 0x9   // Cirno
free(it)        = <unfinished ...>
+++ exited (Koishi) +++`,"afl-fuzz":`american fuzzy lop 9.99b (rabbit)
   total crashes : 9 (1 unique, and it is Tewi)
   last new path : a hole. Do not follow the rabbit`,kani:`VERIFICATION:- SUCCESSFUL
The crab at the Sanzu has looked at every way across. Komachi was asleep in all of them`,z3:`unknown
(Satori knows. She says that you did not ask her)`,cadical:`c it is a radish
s SATISFIABLE
v 9 0`,"drat-trim":`s VERIFIED
c Eiki has read all of it`,coqc:"Error: Attempt to save an incomplete proof. The rooster is Kutaka, and she counts",nasm:"nasm: fatal: Tenshi has assembled it already. It was a fault",objdump:`0000000000000009 <cirno>:
   9:   0f 0b    ud2    ; the strongest instruction`,readelf:`ELF Header:
  Magic:   7f 45 4c 46  (it has pointed ears)
  Machine: Kappa`,nm:`0000000000000009 T strongest
                 U homework`,ld:"ld: unresolved reference to `homework'\nld: a.out: somebody has to have written it",ar:"ar: creating pirates. Minamitsu: ar",strip:"strip: no. Byakuren is standing right there",bison:"bison: a.y: 9 shift/reduce conflicts. It is a large animal, and it goes where it goes",flex:"Yuugi has flexed. The wall is somewhere else now",ragel:"a state machine. Ran draws them on napkins",protoc:"Missing input file. Aunn has sniffed at it, and it is not one of hers",gettext:"Kosuzu can read it without",rclone:"Transferred: 0 B / 0 B, 9%, 9 B/s, ETA: when the ferry leaves. It goes to a cloud, and Ichirin wants to know which",gcloud:`ERROR: (gcloud) Unzan does not take commands. He takes requests, and blushes

  gcloud auth login   look him in the eye
  gcloud compute      ask him to be a fist`,aws:"Unable to locate credentials. They fell into the river. It is wide there",kubectl:`NAME              READY   STATUS             RESTARTS
meiling-0         0/1     Sleeping           0
mokou-0           1/1     Running            99999 (just now)
kaguya-0          1/1     Running            99998`,terraform:`Plan: 1 to add (heaven), 0 to change, 1 to destroy (earth).
Tenshi has typed "yes" already`,ansible:`PLAY [everybody] ***
Alice pulls a string. ok=6 failed=1 (it was the one with the lance)`,vagrant:"It is Mokou. She has nowhere to be",nix:"error: it is reproducible. Kaguya: is that not what I have been saying?",snap:"error: Kokoro has the mask for that one. It is in her other sleeve",flatpak:"error: Suika sat on it",certbot:"Certificate issued to: shrine. It is on paper, and it keeps youkai off",minikube:"Suika has made it small. There was no need to",tectonic:`note: Tenshi has started
note: the plates are running TeX ...
note: writing \`thesis.pdf\` (9 KiB)
warning: the ground is not where you left it`,pdftotext:'It is a picture scroll. Kosuzu has read it out: "beware of the book"',pandoc:"It turns anything into anything. Mamizou does that as well, with a leaf",gs:"GPL Ghostscript 9.9. She floats in, and asks whether there is anything to eat",evince:"(no pictures in it. Alice closes the book)",libreoffice:"There is an office. It is Eiki's. One does not want to be called to it",mysql:"ERROR 2002: Can't connect to local dolphin. There is no sea here",psql:"psql: error: connection refused by Akyuu. Ask her nicely, in person","redis-cli":"PONG",mongosh:"It is a mango. Meiling had two",whiptail:`+------- Rin --------+
|  Would you like a  |
|  ride in the cart? |
|   <Yes>    <Yes>   |
+--------------------+`,zenity:"(A small window opens. There is somebody in it. It closes)",dialog:`+----------------------------+
| Satori: You were going to  |
| press Cancel.              |
|          <Cancel>          |
+----------------------------+`,bwrap:"bwrap: it is wrapped in bubbles. Clownpiece has popped them all",firejail:"Mokou has been in there. There is no jail any more",unshare:'unshare: Marisa: "I do not know that word"',bpftrace:"Attaching 495 probes... they are bats",dtrace:"dtrace: failed to initialize: Hina has turned it round",inotifywait:`Setting up watches. Momiji can see your house from there
Watches established.
/home/student/ LOOKED_AT`,fwupdmgr:`Devices with no available firmware updates:
 - Rice Cooker (it is perfect)`,efibootmgr:`BootCurrent: 0009
Boot0009* Cirno
Boot0001* Gensokyo`,mokutil:'Mokou: "What?"',bluetoothctl:`Agent registered
[NEW] Device 09:09:09:09:09:09 Tewi's earphones (one ear)`,nmcli:`DEVICE  TYPE   STATE      CONNECTION
crow0   bird   connected  Bunbunmaru-5G
gap0    eye    connected  you`,iw:`SSID: Bunbunmaru-5G
	signal: -9 dBm (she is on the roof)`,speedtest:"Aya: 340 m/s. Download: 9 newspapers/s. Upload: she takes it out of your hands",colab:`Connected to a runtime. GPU: Takane has one, and it is at 95 C
Your session will be thrown out in 9 minutes. The dream was very good, says Doremy`,ollama:`NAME           SIZE    MODIFIED
shiki:fox      9.9 GB  nine tails ago
shiki:cat      0.9 GB  under the kotatsu
To talk to one of them: shiki`,jupyter:"[I] The Jupyter Notebook is running at http://jupiter:8888/  Seiga says that it is the wrong planet, and Junko does not laugh",xeyes:`  .-~-.   .-~-.
 ( (o) ) ( (o) )
  '-~-'   '-~-'
(Yukari's. They follow the cursor. They were doing that before you asked)`},L={yukari:["ran"],ran:["chen"],remilia:["sakuya","meiling","patchouli","flandre"],patchouli:["koakuma"],yuyuko:["youmu"],kaguya:["eirin"],eirin:["reisen","tewi"],satori:["koishi","rin","utsuho"],kanako:["sanae","suwako"],byakuren:["nazrin","shou","ichirin","minamitsu"],miko:["futo","tojiko"]},c=(U,S)=>{let O=(z)=>U.people().filter((B)=>B.char.includes(z.toLowerCase())||B.doing.toLowerCase().includes(z.toLowerCase())),q=(z)=>(B)=>{let C=R(B.args,"u"),J=O(C.rest[0]??"").sort((G,H)=>G.pid-H.pid);if(!C.rest[0])return P(B,"pattern","no matching criteria specified. That would be everybody")+1;if(J.length>0)B.out(z?`${J.map((G)=>G.pid).join(" ")}
`:C.has.has("c")?`${J.length}
`:J.map((G)=>`${G.pid}${C.has.has("l")||C.has.has("a")?` ${G.char}${C.has.has("a")?`  ${G.doing}`:""}`:""}
`).join(""));return J.length>0?0:1},n=(z)=>{let B=z.sh.read("/etc/hosts",z.level),C=new Map;for(let J of B instanceof Error?[]:j(B)){let[G,...H]=J.replace(/#.*$/,"").trim().split(/\s+/);for(let D of H)C.set(D,G)}return C},g=(z)=>{let B=R(z.args).rest[0]??"",C=n(z).get(B);if(!B)return P(z,"name","whose?");if(!C)return z.out(`** server can't find ${B}: NXDOMAIN. Rinnosuke would know the name, and what it is for
`),1;return z.out(z.name==="host"?`${B} has address ${C}
`:`Server:		akyuu
Address:	brush

Name:	${B}
Address: ${C}
`),0},v=async(z)=>{let B=R(z.args,"eP"),C=B.rest.pop(),J=[...B.rest,C??""].some((D)=>/^[\w@.-]+:/.test(D));if(!C||B.rest.length===0)return P(z,"operand","what, and where to?");if(J)return z.out(`${B.rest.join(" ")}   ${C==="outside:"?"0%":"100%"}    9KB   9.9KB/s   00:00
`),P(z,"border","Aya flew off with it. It will be in tomorrow's paper, and not where you sent it");let G=0,H=0;for(let D of B.rest){let F=z.sh.at(D,z.level),Q=/\/$/.test(D);if(typeof F==="string"||e(F,z.level.user)){H=P(z,D,typeof F==="string"?F:"Permission denied");continue}if(F.kind==="dir"&&!B.has.has("a")&&!B.has.has("r")){z.out(`skipping directory ${D}
`);continue}if(F.kind==="dir"||/\/$/.test(C))await z.run(["mkdir","-p",C]);let $=z.sh.at(C,z.level),X=typeof $!=="string"&&$.kind==="dir"?C:null;for(let[_,T]of F.kind==="dir"&&Q?[...y(F)]:[[Y("/",D).split("/").pop(),F]]){let Z=X===null?C:`${X}/${_}`,E=z.sh.at(Z,z.level);if(typeof E!=="string"&&T.kind==="file"&&E.kind==="file"&&I(E)===I(T))continue;let W=B.has.has("n")?null:z.sh.put(Y(z.level.cwd,Z),d(T,z.level.user),z.level);if(W)return P(z,Z,W);if(G++,B.has.has("v"))z.out(`${_}${T.kind==="dir"?"/":""}
`)}}if(B.has.has("v"))z.out(`
sent ${G*99} bytes  received 9 bytes. Whatever was there already has been left in peace
`);return H};return{...Object.fromEntries(Object.entries(p).map(([z,B])=>[z,(C)=>C.out(`${B}
`)])),pstree:(z)=>{let B=new Map(U.people().map((F)=>[F.char,F])),C=new Set(Object.values(L).flat()),J=[],G=z.args.some((F)=>F.includes("p")),H=(F,Q,$,X)=>{let _=(L[F]??[]).filter((T)=>B.has(T));J.push(`${Q}${X?"":$?"`-":"|-"}${F}${G?`(${B.get(F)?.pid??1})`:""}`),_.forEach((T,Z)=>H(T,`${Q}${X?"":$?"  ":"| "}`,Z===_.length-1,!1))};J.push("gensokyo");let D=[...B.keys()].filter((F)=>!C.has(F)||!Object.entries(L).some(([Q,$])=>B.has(Q)&&$.includes(F))).sort();return D.forEach((F,Q)=>H(F,"",Q===D.length-1,!1)),z.out(A(J)),0},pgrep:q(!1),pidof:q(!0),groups:(z)=>z.out(`baka tea-drinkers
`),getent:(z)=>{let B=z.sh.read(`/etc/${z.args[0]??""}`,z.level),C=B instanceof Error?[]:j(B).filter((J)=>!z.args[1]||J.split(/[:\s]+/).includes(z.args[1]));return z.out(A(C)),C.length>0?0:2},adduser:(z)=>P(z,z.args[0]??"somebody","Only Yukari brings people in. She does not ask them first"),useradd:(z)=>P(z,"Permission denied","Only Yukari brings people in"),userdel:(z)=>P(z,"Permission denied","that is Keine's lunch"),chsh:(z)=>P(z,"shell","it is that of a turtle. Genjii would mind"),newgrp:(z)=>P(z,"group","there is only the one, and it is ⑨"),write:(z)=>z.args[0]&&i[z.args[0]]?(z.out(`${z.args[0]} has messages disabled. Try saying it out there
`),1):P(z,z.args[0]??"","is not logged in"),journalctl:(z)=>{let B=R(z.args,"un"),C=B.val.get("u")?.replace(/\.service$/,""),J=Number(B.val.get("n")??24),G=N(U.minute()),H=[...S().auth.map((D)=>D.replace(/^(\S+)/,"day $1").replace(/^day /,"")),...U.units().map((D)=>`${G} incidentd: ${D.name}: ${D.text}`),...U.people().slice(0,12).map((D)=>`${G} ${D.char}[${D.pid}]: ${D.doing}`)].filter((D)=>!C||D.includes(C));return z.out(H.length>0?`${A(H.slice(-J))}${B.has.has("f")?h(`(and so on. Aya writes the rest)
`):""}`:`-- No entries --  (Keine)
`),0},ip:(z)=>{let B=z.args.find((J)=>!J.startsWith("-"))??"",C=/^a/.test(B)?`1: gap0: <LOOPBACK,EYES,UP> mtu 1885
    inet ${K("127.0.0.1")}/8 scope here
2: crow0: <BROADCAST,GOSSIP,UP> mtu 9999
    link/feather aa:ya:00:00:00:09
    inet ${K("9.9.9.23")}/24 scope village
`:/^r/.test(B)?`default via border dev gap0
9.9.9.0/24 dev crow0 scope village
`:/^l/.test(B)?`1: gap0: <LOOPBACK,EYES,UP>
2: crow0: <BROADCAST,GOSSIP,UP>
`:/^n/.test(B)?`9.9.9.1 dev crow0 lladdr re:im:u0 REACHABLE, if there is tea
`:"";return C?(z.out(C),0):P(z,"OBJECT","address, link, route or neigh")},nslookup:g,host:g,whois:(z)=>{let B=O(z.args[0]??"")[0];return B&&z.args[0]?(z.out(`% Hieda Registry, ninth edition

person:   ${B.name}
nic-hdl:  ${B.pid}
status:   ${B.doing}
abuse-c:  Hakurei Shrine

% Written by hand. Please do not query in bulk
`),0):z.run(["man",z.args[0]??"akyuu"])},socat:(z)=>P(z,"address","TWO addresses. One end here, and one end there. Yukari was doing this before it had a name"),rsync:v,scp:v,aria2c:(z)=>z.run(["curl","-O",...z.args.filter((B)=>!B.startsWith("-"))]),openssl:async(z)=>{let[B="",...C]=z.args,J=R(C,"n"),G=(H)=>Array.from({length:Math.min(999,H)},()=>Math.floor(Math.random()*256));if(B==="rand"){let H=G(Number(J.rest[0]??16)||16);return z.out(J.has.has("hex")||C.includes("-hex")?`${H.map((D)=>D.toString(16).padStart(2,"0")).join("")}
`:`${btoa(String.fromCharCode(...H))}
`),0}if(B==="version")return z.out(`OpenSSL 9.9.9 (Eirin wrote it. It is stronger than it needs to be)
`),0;if(B==="dgst"||/^(md5|sha\d+)$/.test(B)){let H=/md5|sha\d+/.exec(B==="dgst"?C.join(" "):B)?.[0]??"sha256",D=C.filter((Q)=>!Q.startsWith("-")),F=r(z,D);return F===null?1:(z.out(`${H.toUpperCase()}(${D[0]??"stdin"})= ${await m(H,F)}
`),0)}return P(z,B||"command","rand, dgst or version. Eirin keeps the rest in the locked cupboard")},gpg:(z)=>z.args.some((B)=>/^(-c|--symmetric|-e|--encrypt)$/.test(B))?P(z,"encryption failed","Satori has read it already"):(z.out(`/home/student/.gnupg/pubring.kbx
---------------------------------
pub   fox9999 18850909 [SC]
uid   [ultimate] Ran Yakumo
sub   cat0900 (Chen. Do not trust her with fish)
`),0),"ssh-keygen":async(z)=>{let B=R(z.args,"tfNCb"),C=B.val.get("f")??`${z.level.env.get("HOME")??""}/.ssh/id_${B.val.get("t")??"ed25519"}`;if(typeof z.sh.at(C,z.level)!=="string")return P(z,C,"already exists. Kogasa put a lot of work into that one");let J=f(`${C}${Math.random()}`),H=await z.run(["mkdir","-p",Y(Y(z.level.cwd,C),"..")])?"No such directory":z.sh.write(C,`-----BEGIN KAPPA PRIVATE KEY-----
(it is a cucumber. Do not show it to anybody)
-----END KAPPA PRIVATE KEY-----
`,!1,z.level)??z.sh.write(`${C}.pub`,`ssh-ed25519 ${J}${J} student@kappa-tty
`,!1,z.level);if(H)return P(z,C,H);return await z.run(["chmod","600",C]),z.out(`Your identification has been saved in ${C}
The key's randomart image is:
+--[KOGASA 256]--+
|      .-~-.     |
|     / o   \\    |
|    '~~~|~~~'   |
|        |  <3   |
|        J       |
+----[UMBRELLA]--+
`),0},sqlite3:async(z)=>{let B={spellcards:[["name","owner","seconds"],["Fantasy Seal","reimu","60"],["Master Spark","marisa","55"],["Perfect Freeze","cirno","9"],["Private Square","sakuya","0"]],cucumbers:[["day","n"],["monday","9"],["tuesday","9"],["wednesday","8"],["thursday","3"]]},C=(G)=>{let H=G.trim().replace(/;$/,""),D=/^select\s+(.+?)\s+from\s+(\w+)(?:\s+where\s+(\w+)\s*(=|<|>|!=)\s*'?([^']*?)'?)?(?:\s+order\s+by\s+(\w+)(\s+desc)?)?(?:\s+limit\s+(\d+))?$/i.exec(H);if(H===".tables")return`${Object.keys(B).join("  ")}
`;if(H===".schema")return Object.entries(B).map(([M,[V]])=>`CREATE TABLE ${M}(${V.join(", ")});
`).join("");if(!H||H===".help")return`.tables   .schema   .quit   SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT ...
`;if(/^(drop|delete)/i.test(H))return`Error: attempt to write a readonly database. Akyuu is holding on to it
`;if(!D)return`Error: near "${H.split(/\s+/)[0]}": syntax error. Akyuu only answers SELECT
`;let[F,...Q]=B[D[2].toLowerCase()]??[];if(!F)return`Error: no such table: ${D[2]}
`;let $=(M)=>F.indexOf(M),X=(M,V)=>M[$(V)]??"",_=(M,V)=>Number.isNaN(Number(M))||Number.isNaN(Number(V))?M<V?-1:M>V?1:0:Number(M)-Number(V),T=Q.filter((M)=>!D[3]||(D[4]==="="?_(X(M,D[3]),D[5])===0:D[4]==="!="?_(X(M,D[3]),D[5])!==0:D[4]==="<"?_(X(M,D[3]),D[5])<0:_(X(M,D[3]),D[5])>0));if(D[6])T=[...T].sort((M,V)=>_(X(M,D[6]),X(V,D[6]))*(D[7]?-1:1));if(D[8])T=T.slice(0,Number(D[8]));if(/^count\(\*\)$/i.test(D[1]))return`${T.length}
`;let Z=/^(sum|max|min|avg)\((\w+)\)$/i.exec(D[1]),E=Z?T.map((M)=>Number(X(M,Z[2]))):[];if(Z)return`${/sum/i.test(Z[1])?E.reduce((M,V)=>M+V,0):/avg/i.test(Z[1])?E.reduce((M,V)=>M+V,0)/E.length:/max/i.test(Z[1])?Math.max(...E):Math.min(...E)}
`;let W=D[1].trim()==="*"?F:D[1].split(",").map((M)=>M.trim()),k=W.find((M)=>$(M)<0);return k?`Error: no such column: ${k}
`:A(T.map((M)=>W.map((V)=>X(M,V)).join("|")))},J=z.args.filter((G)=>!G.startsWith("-")).slice(1).join(" ")||z.stdin;if(J)return z.out(J.split(";").filter((G)=>G.trim()).map(C).join("")),0;z.out(`SQLite version 9.99.9, written by hand (Akyuu)
Enter ".help" for usage hints. There are .tables
`);for(;;){let G=await z.io.ask("sqlite> ");if(G===null||/^\.(quit|exit|q)$/.test(G.trim()))return 0;z.out(C(G))}},nohup:(z)=>z.args.length>0?(z.err(`nohup: ignoring input. It will go on after you have left. Mokou does
`),z.run(z.args)):P(z,"operand","missing"),timeout:async(z)=>{let[B="",...C]=z.args.filter((F,Q)=>!(Q===0&&F.startsWith("-"))),J=Number(/^[\d.]+/.exec(B)?.[0]??NaN)*({m:60000,h:3600000}[B.slice(-1)]??1000);if(Number.isNaN(J)||C.length===0)return P(z,B||"operand","invalid time interval. Sakuya sells better ones")+124;let G=!1,H=Object.assign(Object.create(z.io),{sleep:async(F)=>{let Q=Math.max(0,D-Date.now());if(await z.io.sleep(Math.min(F,Q)),F>=Q)throw G=!0,Error("timeout")}}),D=Date.now()+J;try{let F=z.sh.which(C[0],z.level),Q=typeof F==="string"?void 0:z.sh.programs.get(F.file.prog??"");return Q?await Q({...z,name:C[0],args:C.slice(1),io:H})??0:await z.run(C)}catch(F){if(G)return 124;throw F}},setsid:(z)=>z.run(z.args),stdbuf:(z)=>z.run(z.args.filter((B)=>!/^-[ioe]/.test(B))),taskset:(z)=>z.run(z.args.slice(z.args[0]==="-c"?2:1)),ionice:(z)=>z.run(z.args.slice(z.args.findIndex((B)=>!/^-|^\d$/.test(B)))),chrt:(z)=>z.run(z.args.slice(2)),flock:(z)=>z.run(z.args.slice(1)),script:(z)=>(z.out(`Script started, file is typescript. Aya: "I have it all anyway"
`),0),parallel:(z)=>z.run(["xargs","-n1",...z.args]),install:async(z)=>{let B=R(z.args,"mog"),C=B.rest[B.rest.length-1]??"";if(B.has.has("d"))return z.run(["mkdir","-p",...B.rest]);return await z.run(["cp",...B.rest])||z.run(["chmod",B.val.get("m")??"755",C])},xclip:(z)=>{if(z.args.includes("-o"))return z.run(["cat","/tmp/.clip"]);let C=z.sh.write("/tmp/.clip",z.stdin??"",!1,z.level);return C?P(z,"clipboard",C):0},logger:(z)=>(S().auth.push(`${N(U.minute())} ${z.level.user}: ${z.args.filter((B)=>!B.startsWith("-")).join(" ").slice(0,200)}`),0),lolcommits:(z)=>(z.out(`${x("Hatate")}: ${w("got it.")} ${u("smile")} ${b("next time")}
`),0)}};export{c as shelf};
