/** What the machine is, whom it knows, and what else is standing about in the workshop (`machine.ts`). */
import type { Campus } from "./campus";
import { join, kidsOf, textOf } from "./files";
import { blue, clockLabel, dim, gold, green, red, violet } from "./say";
import type { Call, Program } from "./shell";
import { digest } from "./texts";
import { copy, ends, flags, input, linesOf, shut, why } from "./tools";
import { type Disk, hashOf, USERS } from "./world";

/** Those that only ever say one thing. */
const SAYS: Readonly<Record<string, string>> = {
  arch: "kappa9_64", nproc: "9", tty: "/dev/glass", hostid: "18850909", logname: "student",
  lscpu: "Architecture:            kappa9_64\nCPU(s):                  9\n  Model name:            Kappa Type-9 (Cirno)\n  Thread(s) per core:    1, and it wanders\n  CPU max MHz:           0.000009\nCaches:\n  L1:                    1 cucumber\n  L2:                    in Marisa's house\nVulnerabilities:\n  Meltdown:              when it is above zero\n  Spectre:               Yuyuko; Mitigation: snacks\n  Itlb multihit:         danmaku",
  lsblk: "NAME          SIZE TYPE MOUNTPOINTS\nravine          9G disk /\nhakugyoku      inf disk /nether\nmoon          3474K disk \n|-moon1       1737K part (the front. Rabbits)\n`-moon2       1737K part (the back. Also rabbits, armed)\ngap              ? loop /...",
  lspci: "00:00.0 Host bridge: Parsee, Underground Bridge (rev green)\n00:02.0 VGA compatible controller: Rainbow Dragon Cave, Takane TK-9\n00:14.0 USB controller: Kappa Joint Engineering, with an arm on it\n00:1f.3 Audio device: Prismriver Ensemble (three functions, one of them quiet)\n01:00.0 Network controller: Crow Tengu, wingspan 1.6 m",
  lsusb: "Bus 001 Device 001: ID 1885:0001 root hub, slightly open\nBus 001 Device 009: ID 0009:0009 Cirno  Mass Storage (cold)\nBus 001 Device 003: ID 0495:0495 Eyes, somebody's. DO NOT SQUEEZE\nBus 002 Device 002: ID cafe:babe Rice Cooker",
  lsmod: "Module                  Size  Used by\nborder              1885184  1 everything\nyoukai_filter         99999  2 border,shrine\nscarlet               49550  0 [permanent]\nbus_stop               1961  0 (nobody has seen it)\nkoishi                    0  0",
  lsns: "        NS TYPE   NPROCS PID USER   COMMAND\n1885000001 dream       1   1 doremy (all of them)\n1885000002 net         9   1 root   a net. For fish",
  lsb_release: "Distributor ID: Gensokyo\nDescription:    Gensokyo GNU/Kappa, Ninth Edition\nCodename:       imperishable",
  hostnamectl: " Static hostname: kappa-tty\n       Icon name: cucumber\n      Machine ID: 9f9f9f9f9f9f\n         Boot ID: nobody has ever booted it. It was on when it was found\nOperating System: Gensokyo GNU/Kappa\n          Kernel: Genbu 3.14.9-cucumber\n    Architecture: kappa9-64",
  timedatectl: "               Local time: what the bell says\n           Universal time: they have another one, outside\n                Time zone: Asia/Gensokyo (GST, +0855)\nSystem clock synchronized: yes, by Sakuya\n              NTP service: a maid",
  localectl: "   System Locale: LANG=ja_GENSOKYO.KAPPA-8\n       VC Keymap: cucumber", loginctl: "SESSION  UID USER    SEAT\n      1 1001 student  a stool\n      9 1002 cirno    the counter. She was told to get down", vmstat: "procs -----------memory---------- ---swap-- -----io---- -cpu-\n r  b   swpd   free   buff  cache   bi    bo    id wa\n 9  0      0      0    tea  rice     9     9    99  0", iostat: "Device             tps    kB_read/s    kB_wrtn/s\nravine             9.9         damp         damp\nhakugyoku          0.0          inf            0", mpstat: "CPU    %usr   %idle\nall    0.90   99.10   (Komachi)", sar: "Komachi was idle for all of it. So was the disk", numactl: "available: 1 node (0)\nnode 0 has a chair in it", dmidecode: "Base Board Information\n\tManufacturer: Kappa\n\tProduct Name: a table, with a computer on it",
  last: "student  glass        still logged in\nnitori   ravine       09:09 - 09:18  (00:09)\nkoishi                                          \nreboot   system boot  1885\n\nwtmp begins with a border", lastlog: "Username    Latest\nroot        ** Never logged in. She says **\ncirno       today, 9 times", finger: "Login: nitori          Name: Nitori Kawashiro\nPlan:\ncucumbers", users: "nitori student", lslogins: " UID USER     PROC\n   0 root     1  (asleep)\n1001 student  1\n1002 cirno    9",
  ifconfig: "gap0: flags=73<UP,LOOPBACK,EYES>\n        inet 127.0.0.1  here, and also there\n\ncrow0: flags=4163<UP,BROADCAST,GOSSIP>\n        inet 9.9.9.23  broadcast 9.9.9.255\n        RX packets 9999  (all of them about you)", netstat: "Proto Local Address      Foreign Address        State\ntcp   shrine:donations   0.0.0.0:*              LISTEN, and waiting\ntcp   kappa-tty:22       ravine:9999            ESTABLISHED\ntcp   gate:80            meiling:*              TIME_WAIT", ss: "State   Recv-Q  Local Address:Port   Peer Address:Port\nLISTEN  0       shrine:donations     *:*\nLISTEN  0       gate:80              *:*       users:((\"meiling\",asleep))\nESTAB   9       kappa-tty:ssh        ravine:9999", arp: "Address     HWtype  HWaddress           Iface\nshrine      ether   re:im:u0:00:00:00   crow0\nbasement    ether   (incomplete, please leave it so)", route: "Destination  Gateway   Iface\ndefault      border    gap0\nnetherworld  stairs    crow0", iptables: "Chain INPUT (policy DROP)\ntarget  prot  source        destination\nACCEPT  all   shrine        anywhere\nDROP    all   marisa        library     /* has never worked */\nREJECT  all   newspapers    anywhere", ufw: "Status: active\n\nTo            Action   From\n--            ------   ----\n80 (gate)     ALLOW    Anywhere   (she is asleep)\n495           DENY     Anywhere\nlibrary       DENY     Marisa     (she does not read signs)",
  tcpdump: "listening on crow0, link-type FEATHER\n09:09:09.099 IP aya > everybody: NEWS [P.], length 9999\n09:09:09.100 IP everybody > aya: RST\n09:09:09.900 IP ? > you: Flags [.], length 0  (Koishi)\n^C\n3 packets captured, 1 of them unconsciously", tshark: "Capturing on 'crow0'. Wakasagihime waves\n    1 0.000 lake -> you  TCP  a small wave\n    2 0.900 you -> lake  TCP  ACK", mtr: "HOST: kappa-tty        Loss%   Avg\n  1.|-- shrine          0.0%   1.1\n  2.|-- border         49.5%   495\n  3.|-- ???           100.0%   (she is looking back)",
  tailscale: "9.0.0.1   ran        nine tails   active; direct\n9.0.0.2   chen       two tails    active; under the kotatsu\n9.0.0.3   mamizou    one tail     active; it says that it is a printer\n9.0.0.9   kappa-tty  no tail      -", cloudflared: "INF Starting tunnel. Rin has the barrow ready\nINF Connection registered: former-hell, 4 of 4. It is warm down there\nERR there is only one way through this tunnel, and it is with her", caddy: "serving on :443 with automatic HTTPS. The certificate is a leaf, but it is a good leaf", nginx: "nginx: configuration file /etc/gate.conf test is successful. She passed it lying down", sshfs: "fuse: mountpoint is a mountain, and it is not empty", "ssh-add": "Identity added: a key (Kogasa made it)", 
  sensors: "kappa-tty\nCore 0:   +9.0 C  (Cirno is leaning on it)\nCore 1:  +99.0 C  (Utsuho is leaning on it)\nfan1:     9999 RPM  (Aya)", acpi: "Battery 0: Raiko, 99%, does not need you to plug her in any more", upower: "a drum", "nvidia-smi": "+--------------------------------------------+\n| TAKANE-SMI 999.9    Driver: a very small tengu |\n|  0  Rainbow Dragon Cave  9999MiB / 9999MiB |\n|     It is all being used to look at cards  |\n+--------------------------------------------+",
  sysctl: "vm.gravity = 1\nvm.swappiness = 60\nkernel.panic = 0  (nobody here has ever panicked. They have tea)\nnet.ipv4.tcp_congestion_control = kaguya", service: " [ + ]  shrine\n [ - ]  gatekeeper\n [ ? ]  koishi", "update-alternatives": "There is only one alternative in group editor: /bin/vi. Kaguya has not found it", locale: "LANG=ja_GENSOKYO.KAPPA-8\nLC_TIME=whenever", 
  gimp: "This is Alice's. It wants seven windows, and a doll at each", blender: "Blender 9.9. The default cube has been deleted. Yukari has it now, she collects those", krita: "Kitty is asleep on the brush", gparted: "It would like to resize the moon. Reisen says no", wireshark: "Wakasagihime says that it is only a fin", vlc: "It is a traffic cone. Rinnosuke has eleven", obs: "Hatate is live. 0 watching. 1 watching. It was you",
  xclock: "    .-12-.\n   /  |   \\\n  9   o--  3    (Sakuya: it is always this late)\n   \\      /\n    '-6--'", xev: "KeyPress event, serial 9, synthetic NO, keycode 38 (keysym 0x61, a)\nMotionNotify event, somebody behind you", xdotool: "getmouselocation: x:495 y:9, on somebody's skirt. Move it", xrandr: "Screen 0: minimum 9 x 9, current 72 x 24, maximum the sky\nGLASS-1 connected primary", scrot: "Hatate has a better one of you already", xset: "bell: Keine", xvfb: "There is a screen. You cannot see it. Neither can Koishi", 
  ffmpeg: "ffmpeg version 9.9 (Prismriver Ensemble)\n  Stream #0:0: Audio: violin, melancholy\n  Stream #0:1: Audio: trumpet, 9000 kb/s, far too loud\n  Stream #0:2: Audio: keyboard, borrowed\nAt least one output file must be specified. Mystia sings it for you if you leave it out", ffplay: "(It is Mystia. The screen goes dark, and then one is hungry)", mpv: "Playing: a small tune, on a loop. It is in your head now as well", sox: "WARN sox: `sock' has one of a pair. Its other half is in /lost+found", fluidsynth: "loaded SoundFont: kero. Everything is a trumpet now. ZUN has nodded", aplay: "Playing WAVE: a rabbit, falling into a hole", convert: "convert: Byakuren would like a word. It need not be today",
  wine: "wine: Remilia says that this is not wine. It has gone up the wrong side of the glass\n009:err:module:import_dll Library TH06.DLL not found. Marisa", "qemu-system-x86_64": "qemu: could not load kernel 'gensokyo': it is running already, and you are in it", bochs: "It is all rather small in there. Shinmyoumaru likes it", valgrind: "==9== HEAP SUMMARY:\n==9==     in use at exit: 9,999 books in 1 house\n==9== LEAK SUMMARY:\n==9==    definitely lost: 0 books. Borrowed: 9,999\n==9== ERROR SUMMARY: 1 error from 1 context (Marisa)", ltrace: "malloc(9)       = 0x9   // Cirno\nfree(it)        = <unfinished ...>\n+++ exited (Koishi) +++",
  "afl-fuzz": "american fuzzy lop 9.99b (rabbit)\n   total crashes : 9 (1 unique, and it is Tewi)\n   last new path : a hole. Do not follow the rabbit", kani: "VERIFICATION:- SUCCESSFUL\nThe crab at the Sanzu has looked at every way across. Komachi was asleep in all of them", z3: "unknown\n(Satori knows. She says that you did not ask her)", cadical: "c it is a radish\ns SATISFIABLE\nv 9 0", "drat-trim": "s VERIFIED\nc Eiki has read all of it", coqc: "Error: Attempt to save an incomplete proof. The rooster is Kutaka, and she counts", nasm: "nasm: fatal: Tenshi has assembled it already. It was a fault", objdump: "0000000000000009 <cirno>:\n   9:   0f 0b    ud2    ; the strongest instruction", readelf: "ELF Header:\n  Magic:   7f 45 4c 46  (it has pointed ears)\n  Machine: Kappa", nm: "0000000000000009 T strongest\n                 U homework", ld: "ld: unresolved reference to `homework'\nld: a.out: somebody has to have written it", ar: "ar: creating pirates. Minamitsu: ar", strip: "strip: no. Byakuren is standing right there", bison: "bison: a.y: 9 shift/reduce conflicts. It is a large animal, and it goes where it goes", flex: "Yuugi has flexed. The wall is somewhere else now", ragel: "a state machine. Ran draws them on napkins", protoc: "Missing input file. Aunn has sniffed at it, and it is not one of hers", gettext: "Kosuzu can read it without",
  rclone: "Transferred: 0 B / 0 B, 9%, 9 B/s, ETA: when the ferry leaves. It goes to a cloud, and Ichirin wants to know which", gcloud: "ERROR: (gcloud) Unzan does not take commands. He takes requests, and blushes\n\n  gcloud auth login   look him in the eye\n  gcloud compute      ask him to be a fist", aws: "Unable to locate credentials. They fell into the river. It is wide there", kubectl: "NAME              READY   STATUS             RESTARTS\nmeiling-0         0/1     Sleeping           0\nmokou-0           1/1     Running            99999 (just now)\nkaguya-0          1/1     Running            99998", terraform: "Plan: 1 to add (heaven), 0 to change, 1 to destroy (earth).\nTenshi has typed \"yes\" already", ansible: "PLAY [everybody] ***\nAlice pulls a string. ok=6 failed=1 (it was the one with the lance)", vagrant: "It is Mokou. She has nowhere to be", nix: "error: it is reproducible. Kaguya: is that not what I have been saying?", snap: "error: Kokoro has the mask for that one. It is in her other sleeve", flatpak: "error: Suika sat on it", certbot: "Certificate issued to: shrine. It is on paper, and it keeps youkai off", minikube: "Suika has made it small. There was no need to",
  tectonic: "note: Tenshi has started\nnote: the plates are running TeX ...\nnote: writing `thesis.pdf` (9 KiB)\nwarning: the ground is not where you left it", pdftotext: "It is a picture scroll. Kosuzu has read it out: \"beware of the book\"", pandoc: "It turns anything into anything. Mamizou does that as well, with a leaf", gs: "GPL Ghostscript 9.9. She floats in, and asks whether there is anything to eat", evince: "(no pictures in it. Alice closes the book)", libreoffice: "There is an office. It is Eiki's. One does not want to be called to it",
  mysql: "ERROR 2002: Can't connect to local dolphin. There is no sea here", psql: "psql: error: connection refused by Akyuu. Ask her nicely, in person", "redis-cli": "PONG", mongosh: "It is a mango. Meiling had two", whiptail: "+------- Rin --------+\n|  Would you like a  |\n|  ride in the cart? |\n|   <Yes>    <Yes>   |\n+--------------------+", zenity: "(A small window opens. There is somebody in it. It closes)", dialog: "+----------------------------+\n| Satori: You were going to  |\n| press Cancel.              |\n|          <Cancel>          |\n+----------------------------+",
  bwrap: "bwrap: it is wrapped in bubbles. Clownpiece has popped them all", firejail: "Mokou has been in there. There is no jail any more", unshare: "unshare: Marisa: \"I do not know that word\"", "bpftrace": "Attaching 495 probes... they are bats", dtrace: "dtrace: failed to initialize: Hina has turned it round", inotifywait: "Setting up watches. Momiji can see your house from there\nWatches established.\n/home/student/ LOOKED_AT", fwupdmgr: "Devices with no available firmware updates:\n - Rice Cooker (it is perfect)", efibootmgr: "BootCurrent: 0009\nBoot0009* Cirno\nBoot0001* Gensokyo", mokutil: "Mokou: \"What?\"", bluetoothctl: "Agent registered\n[NEW] Device 09:09:09:09:09:09 Tewi's earphones (one ear)", nmcli: "DEVICE  TYPE   STATE      CONNECTION\ncrow0   bird   connected  Bunbunmaru-5G\ngap0    eye    connected  you", iw: "SSID: Bunbunmaru-5G\n\tsignal: -9 dBm (she is on the roof)", speedtest: "Aya: 340 m/s. Download: 9 newspapers/s. Upload: she takes it out of your hands",
  colab: "Connected to a runtime. GPU: Takane has one, and it is at 95 C\nYour session will be thrown out in 9 minutes. The dream was very good, says Doremy", ollama: "NAME           SIZE    MODIFIED\nshiki:fox      9.9 GB  nine tails ago\nshiki:cat      0.9 GB  under the kotatsu\nTo talk to one of them: shiki", jupyter: "[I] The Jupyter Notebook is running at http://jupiter:8888/  Seiga says that it is the wrong planet, and Junko does not laugh", xeyes: "  .-~-.   .-~-.\n ( (o) ) ( (o) )\n  '-~-'   '-~-'\n(Yukari's. They follow the cursor. They were doing that before you asked)",
};

const KIN: Readonly<Record<string, readonly string[]>> = { yukari: ["ran"], ran: ["chen"], remilia: ["sakuya", "meiling", "patchouli", "flandre"], patchouli: ["koakuma"], yuyuko: ["youmu"], kaguya: ["eirin"], eirin: ["reisen", "tewi"], satori: ["koishi", "rin", "utsuho"], kanako: ["sanae", "suwako"], byakuren: ["nazrin", "shou", "ichirin", "minamitsu"], miko: ["futo", "tojiko"] };

export const shelf = (campus: Campus, d: () => Disk): Record<string, Program> => {
  const somebody = (n: string) => campus.people().filter((p) => p.char.includes(n.toLowerCase()) || p.doing.toLowerCase().includes(n.toLowerCase()));
  const found = (list: boolean): Program => (c) => {
    const o = flags(c.args, "u"), l = somebody(o.rest[0] ?? "").sort((a, b) => a.pid - b.pid);
    if (!o.rest[0]) return why(c, "pattern", "no matching criteria specified. That would be everybody") + 1;
    if (l.length > 0) c.out(list ? `${l.map((p) => p.pid).join(" ")}\n` : o.has.has("c") ? `${l.length}\n` : l.map((p) => `${p.pid}${o.has.has("l") || o.has.has("a") ? ` ${p.char}${o.has.has("a") ? `  ${p.doing}` : ""}` : ""}\n`).join(""));
    return l.length > 0 ? 0 : 1;
  };
  const hosts = (c: Call): Map<string, string> => {
    const t = c.sh.read("/etc/hosts", c.level), out = new Map<string, string>();
    for (const l of t instanceof Error ? [] : linesOf(t)) {
      const [ip, ...names] = l.replace(/#.*$/, "").trim().split(/\s+/);
      for (const n of names) out.set(n, ip!);
    }
    return out;
  };
  const lookup: Program = (c) => {
    const n = flags(c.args).rest[0] ?? "", ip = hosts(c).get(n);
    if (!n) return why(c, "name", "whose?");
    if (!ip) return c.out(`** server can't find ${n}: NXDOMAIN. Rinnosuke would know the name, and what it is for\n`), 1;
    c.out(c.name === "host" ? `${n} has address ${ip}\n` : `Server:\t\takyuu\nAddress:\tbrush\n\nName:\t${n}\nAddress: ${ip}\n`);
    return 0;
  };
  const carry: Program = async (c) => {
    const o = flags(c.args, "eP"), to = o.rest.pop(), far = [...o.rest, to ?? ""].some((x) => /^[\w@.-]+:/.test(x));
    if (!to || o.rest.length === 0) return why(c, "operand", "what, and where to?");
    if (far) {
      c.out(`${o.rest.join(" ")}   ${to === "outside:" ? "0%" : "100%"}    9KB   9.9KB/s   00:00\n`);
      return why(c, "border", "Aya flew off with it. It will be in tomorrow's paper, and not where you sent it");
    }
    let n = 0, code = 0;
    for (const x of o.rest) {
      const f = c.sh.at(x, c.level), all = /\/$/.test(x);
      if (typeof f === "string" || shut(f, c.level.user)) {
        code = why(c, x, typeof f === "string" ? f : "Permission denied");
        continue;
      }
      if (f.kind === "dir" && !o.has.has("a") && !o.has.has("r")) {
        c.out(`skipping directory ${x}\n`);
        continue;
      }
      if (f.kind === "dir" || /\/$/.test(to)) await c.run(["mkdir", "-p", to]);
      const there = c.sh.at(to, c.level), into = typeof there !== "string" && there.kind === "dir" ? to : null;
      for (const [k, v] of f.kind === "dir" && all ? [...kidsOf(f)] : [[join("/", x).split("/").pop()!, f] as const]) {
        const at = into === null ? to : `${into}/${k}`, was = c.sh.at(at, c.level);
        if (typeof was !== "string" && v.kind === "file" && was.kind === "file" && textOf(was) === textOf(v)) continue;
        const bad = o.has.has("n") ? null : c.sh.put(join(c.level.cwd, at), copy(v, c.level.user), c.level);
        if (bad) return why(c, at, bad);
        n++;
        if (o.has.has("v")) c.out(`${k}${v.kind === "dir" ? "/" : ""}\n`);
      }
    }
    if (o.has.has("v")) c.out(`\nsent ${n * 99} bytes  received 9 bytes. Whatever was there already has been left in peace\n`);
    return code;
  };
  return {
    ...Object.fromEntries(Object.entries(SAYS).map(([k, t]): [string, Program] => [k, (c) => c.out(`${t}\n`)])),
    // ── Who ──
    pstree: (c) => {
      const all = new Map(campus.people().map((p) => [p.char, p])), under = new Set(Object.values(KIN).flat()), rows: string[] = [], pids = c.args.some((a) => a.includes("p"));
      const go = (n: string, pad: string, last: boolean, top: boolean): void => {
        const kids = (KIN[n] ?? []).filter((k) => all.has(k));
        rows.push(`${pad}${top ? "" : last ? "`-" : "|-"}${n}${pids ? `(${all.get(n)?.pid ?? 1})` : ""}`);
        kids.forEach((k, i) => go(k, `${pad}${top ? "" : last ? "  " : "| "}`, i === kids.length - 1, false));
      };
      rows.push("gensokyo");
      const tops = [...all.keys()].filter((n) => !under.has(n) || !Object.entries(KIN).some(([p, k]) => all.has(p) && k.includes(n))).sort();
      tops.forEach((n, i) => go(n, "", i === tops.length - 1, false));
      c.out(ends(rows));
      return 0;
    },
    pgrep: found(false), pidof: found(true),
    groups: (c) => c.out("baka tea-drinkers\n"),
    getent: (c) => {
      const t = c.sh.read(`/etc/${c.args[0] ?? ""}`, c.level), l = t instanceof Error ? [] : linesOf(t).filter((x) => !c.args[1] || x.split(/[:\s]+/).includes(c.args[1]));
      c.out(ends(l));
      return l.length > 0 ? 0 : 2;
    },
    adduser: (c) => why(c, c.args[0] ?? "somebody", "Only Yukari brings people in. She does not ask them first"), useradd: (c) => why(c, "Permission denied", "Only Yukari brings people in"), userdel: (c) => why(c, "Permission denied", "that is Keine's lunch"), chsh: (c) => why(c, "shell", "it is that of a turtle. Genjii would mind"), newgrp: (c) => why(c, "group", "there is only the one, and it is ⑨"),
    write: (c) => (c.args[0] && USERS[c.args[0]] ? (c.out(`${c.args[0]} has messages disabled. Try saying it out there\n`), 1) : why(c, c.args[0] ?? "", "is not logged in")),
    // ── What has happened ──
    journalctl: (c) => {
      const o = flags(c.args, "un"), u = o.val.get("u")?.replace(/\.service$/, ""), n = Number(o.val.get("n") ?? 24), at = clockLabel(campus.minute());
      const l = [...d().auth.map((x) => x.replace(/^(\S+)/, "day $1").replace(/^day /, "")), ...campus.units().map((x) => `${at} incidentd: ${x.name}: ${x.text}`), ...campus.people().slice(0, 12).map((p) => `${at} ${p.char}[${p.pid}]: ${p.doing}`)].filter((x) => !u || x.includes(u));
      c.out(l.length > 0 ? `${ends(l.slice(-n))}${o.has.has("f") ? dim("(and so on. Aya writes the rest)\n") : ""}` : "-- No entries --  (Keine)\n");
      return 0;
    },
    // ── Elsewhere ──
    ip: (c) => {
      const v = c.args.find((a) => !a.startsWith("-")) ?? "";
      const t = /^a/.test(v) ? `1: gap0: <LOOPBACK,EYES,UP> mtu 1885\n    inet ${gold("127.0.0.1")}/8 scope here\n2: crow0: <BROADCAST,GOSSIP,UP> mtu 9999\n    link/feather aa:ya:00:00:00:09\n    inet ${gold("9.9.9.23")}/24 scope village\n` : /^r/.test(v) ? "default via border dev gap0\n9.9.9.0/24 dev crow0 scope village\n" : /^l/.test(v) ? "1: gap0: <LOOPBACK,EYES,UP>\n2: crow0: <BROADCAST,GOSSIP,UP>\n" : /^n/.test(v) ? "9.9.9.1 dev crow0 lladdr re:im:u0 REACHABLE, if there is tea\n" : "";
      return t ? (c.out(t), 0) : why(c, "OBJECT", "address, link, route or neigh");
    },
    nslookup: lookup, host: lookup,
    whois: (c) => {
      const p = somebody(c.args[0] ?? "")[0];
      return p && c.args[0] ? (c.out(`% Hieda Registry, ninth edition\n\nperson:   ${p.name}\nnic-hdl:  ${p.pid}\nstatus:   ${p.doing}\nabuse-c:  Hakurei Shrine\n\n% Written by hand. Please do not query in bulk\n`), 0) : c.run(["man", c.args[0] ?? "akyuu"]);
    },
    socat: (c) => why(c, "address", "TWO addresses. One end here, and one end there. Yukari was doing this before it had a name"),
    rsync: carry, scp: carry,
    aria2c: (c) => c.run(["curl", "-O", ...c.args.filter((a) => !a.startsWith("-"))]),
    // ── What is kept, and from whom ──
    openssl: async (c) => {
      const [v = "", ...a] = c.args, o = flags(a, "n"), pick = (n: number) => Array.from({ length: Math.min(999, n) }, () => Math.floor(Math.random() * 256));
      if (v === "rand") {
        const b = pick(Number(o.rest[0] ?? 16) || 16);
        return c.out(o.has.has("hex") || a.includes("-hex") ? `${b.map((x) => x.toString(16).padStart(2, "0")).join("")}\n` : `${btoa(String.fromCharCode(...b))}\n`), 0;
      }
      if (v === "version") return c.out("OpenSSL 9.9.9 (Eirin wrote it. It is stronger than it needs to be)\n"), 0;
      if (v === "dgst" || /^(md5|sha\d+)$/.test(v)) {
        const kind = /md5|sha\d+/.exec(v === "dgst" ? a.join(" ") : v)?.[0] ?? "sha256", rest = a.filter((x) => !x.startsWith("-")), t = input(c, rest);
        return t === null ? 1 : (c.out(`${kind.toUpperCase()}(${rest[0] ?? "stdin"})= ${await digest(kind, t)}\n`), 0);
      }
      return why(c, v || "command", "rand, dgst or version. Eirin keeps the rest in the locked cupboard");
    },
    gpg: (c) => (c.args.some((a) => /^(-c|--symmetric|-e|--encrypt)$/.test(a)) ? why(c, "encryption failed", "Satori has read it already") : (c.out("/home/student/.gnupg/pubring.kbx\n---------------------------------\npub   fox9999 18850909 [SC]\nuid   [ultimate] Ran Yakumo\nsub   cat0900 (Chen. Do not trust her with fish)\n"), 0)),
    "ssh-keygen": async (c) => {
      const o = flags(c.args, "tfNCb"), at = o.val.get("f") ?? `${c.level.env.get("HOME") ?? ""}/.ssh/id_${o.val.get("t") ?? "ed25519"}`;
      if (typeof c.sh.at(at, c.level) !== "string") return why(c, at, "already exists. Kogasa put a lot of work into that one");
      const id = hashOf(`${at}${Math.random()}`), code = await c.run(["mkdir", "-p", join(join(c.level.cwd, at), "..")]);
      const bad = code ? "No such directory" : (c.sh.write(at, "-----BEGIN KAPPA PRIVATE KEY-----\n(it is a cucumber. Do not show it to anybody)\n-----END KAPPA PRIVATE KEY-----\n", false, c.level) ?? c.sh.write(`${at}.pub`, `ssh-ed25519 ${id}${id} student@kappa-tty\n`, false, c.level));
      if (bad) return why(c, at, bad);
      await c.run(["chmod", "600", at]);
      c.out(`Your identification has been saved in ${at}\nThe key's randomart image is:\n+--[KOGASA 256]--+\n|      .-~-.     |\n|     / o   \\    |\n|    '~~~|~~~'   |\n|        |  <3   |\n|        J       |\n+----[UMBRELLA]--+\n`);
      return 0;
    },
    sqlite3: async (c) => {
      const all: Record<string, string[][]> = { spellcards: [["name", "owner", "seconds"], ["Fantasy Seal", "reimu", "60"], ["Master Spark", "marisa", "55"], ["Perfect Freeze", "cirno", "9"], ["Private Square", "sakuya", "0"]], cucumbers: [["day", "n"], ["monday", "9"], ["tuesday", "9"], ["wednesday", "8"], ["thursday", "3"]] };
      const ask = (q0: string): string => {
        const q = q0.trim().replace(/;$/, ""), m = /^select\s+(.+?)\s+from\s+(\w+)(?:\s+where\s+(\w+)\s*(=|<|>|!=)\s*'?([^']*?)'?)?(?:\s+order\s+by\s+(\w+)(\s+desc)?)?(?:\s+limit\s+(\d+))?$/i.exec(q);
        if (q === ".tables") return `${Object.keys(all).join("  ")}\n`;
        if (q === ".schema") return Object.entries(all).map(([k, [h]]) => `CREATE TABLE ${k}(${h!.join(", ")});\n`).join("");
        if (!q || q === ".help") return ".tables   .schema   .quit   SELECT ... FROM ... WHERE ... ORDER BY ... LIMIT ...\n";
        if (/^(drop|delete)/i.test(q)) return "Error: attempt to write a readonly database. Akyuu is holding on to it\n";
        if (!m) return `Error: near "${q.split(/\s+/)[0]}": syntax error. Akyuu only answers SELECT\n`;
        const [h, ...rows] = all[m[2]!.toLowerCase()] ?? [];
        if (!h) return `Error: no such table: ${m[2]}\n`;
        const at = (n: string) => h.indexOf(n), of = (r: string[], n: string) => r[at(n)] ?? "", less = (a: string, b: string) => (Number.isNaN(Number(a)) || Number.isNaN(Number(b)) ? (a < b ? -1 : a > b ? 1 : 0) : Number(a) - Number(b));
        let l = rows.filter((r) => !m[3] || (m[4] === "=" ? less(of(r, m[3]), m[5]!) === 0 : m[4] === "!=" ? less(of(r, m[3]), m[5]!) !== 0 : m[4] === "<" ? less(of(r, m[3]), m[5]!) < 0 : less(of(r, m[3]), m[5]!) > 0));
        if (m[6]) l = [...l].sort((a, b) => less(of(a, m[6]!), of(b, m[6]!)) * (m[7] ? -1 : 1));
        if (m[8]) l = l.slice(0, Number(m[8]));
        if (/^count\(\*\)$/i.test(m[1]!)) return `${l.length}\n`;
        const sum = /^(sum|max|min|avg)\((\w+)\)$/i.exec(m[1]!), v = sum ? l.map((r) => Number(of(r, sum[2]!))) : [];
        if (sum) return `${/sum/i.test(sum[1]!) ? v.reduce((a, b) => a + b, 0) : /avg/i.test(sum[1]!) ? v.reduce((a, b) => a + b, 0) / v.length : /max/i.test(sum[1]!) ? Math.max(...v) : Math.min(...v)}\n`;
        const cols = m[1]!.trim() === "*" ? h : m[1]!.split(",").map((x) => x.trim());
        const odd = cols.find((n) => at(n) < 0);
        return odd ? `Error: no such column: ${odd}\n` : ends(l.map((r) => cols.map((n) => of(r, n)).join("|")));
      };
      const q = c.args.filter((a) => !a.startsWith("-")).slice(1).join(" ") || c.stdin;
      if (q) return c.out(q.split(";").filter((x) => x.trim()).map(ask).join("")), 0;
      c.out("SQLite version 9.99.9, written by hand (Akyuu)\nEnter \".help\" for usage hints. There are .tables\n");
      for (;;) {
        const l = await c.io.ask("sqlite> ");
        if (l === null || /^\.(quit|exit|q)$/.test(l.trim())) return 0;
        c.out(ask(l));
      }
    },
    // ── And the rest ──
    nohup: (c) => (c.args.length > 0 ? (c.err("nohup: ignoring input. It will go on after you have left. Mokou does\n"), c.run(c.args)) : why(c, "operand", "missing")),
    timeout: async (c) => {
      const [t = "", ...a] = c.args.filter((x, i) => !(i === 0 && x.startsWith("-"))), ms = Number(/^[\d.]+/.exec(t)?.[0] ?? NaN) * ({ m: 60_000, h: 3_600_000 }[t.slice(-1)] ?? 1000);
      if (Number.isNaN(ms) || a.length === 0) return why(c, t || "operand", "invalid time interval. Sakuya sells better ones") + 124;
      let over = false;
      const io = Object.assign(Object.create(c.io) as Call["io"], { sleep: async (n: number) => {
        const left = Math.max(0, end - Date.now());
        await c.io.sleep(Math.min(n, left));
        if (n >= left) {
          over = true;
          throw new Error("timeout");
        }
      } }), end = Date.now() + ms;
      try {
        const p = c.sh.which(a[0]!, c.level), prog = typeof p === "string" ? undefined : c.sh.programs.get(p.file.prog ?? "");
        return prog ? ((await prog({ ...c, name: a[0]!, args: a.slice(1), io })) ?? 0) : await c.run(a);
      } catch (e) {
        if (over) return 124;
        throw e;
      }
    },
    setsid: (c) => c.run(c.args), stdbuf: (c) => c.run(c.args.filter((a) => !/^-[ioe]/.test(a))), taskset: (c) => c.run(c.args.slice(c.args[0] === "-c" ? 2 : 1)), ionice: (c) => c.run(c.args.slice(c.args.findIndex((a) => !/^-|^\d$/.test(a)))), chrt: (c) => c.run(c.args.slice(2)), flock: (c) => c.run(c.args.slice(1)), script: (c) => (c.out("Script started, file is typescript. Aya: \"I have it all anyway\"\n"), 0), parallel: (c) => c.run(["xargs", "-n1", ...c.args]),
    install: async (c) => {
      const o = flags(c.args, "mog"), to = o.rest[o.rest.length - 1] ?? "";
      if (o.has.has("d")) return c.run(["mkdir", "-p", ...o.rest]);
      return (await c.run(["cp", ...o.rest])) || c.run(["chmod", o.val.get("m") ?? "755", to]);
    },
    xclip: (c) => {
      const at = "/tmp/.clip";
      if (c.args.includes("-o")) return c.run(["cat", at]);
      const bad = c.sh.write(at, c.stdin ?? "", false, c.level);
      return bad ? why(c, "clipboard", bad) : 0;
    },
    logger: (c) => (d().auth.push(`${clockLabel(campus.minute())} ${c.level.user}: ${c.args.filter((a) => !a.startsWith("-")).join(" ").slice(0, 200)}`), 0),
    lolcommits: (c) => (c.out(`${violet("Hatate")}: ${blue("got it.")} ${green("smile")} ${red("next time")}\n`), 0),
  };
};
