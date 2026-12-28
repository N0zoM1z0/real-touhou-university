/** Programs that only a kappa would write (`programs.ts`). */
import { Answer } from "../../shared/hands";
import { NAMES } from "../../shared/panic";
import type { Campus, Person } from "./campus";
import { base, join, kidsOf, may, newMode, parent, textOf } from "./files";
import { source } from "./re";
import { nearby } from "./builtins";
import { found } from "./repo";
import { blue, clockLabel, dim, FORTUNES, gold, green, NEOFETCH, PAGES, red, violet } from "./say";
import { aquarium, du, figlet, fzf, htop, lolcat, nano, ncdu, nyancat, pipes, human, weigh } from "./screens";
import { type Call, GAP, given, type Level, type Program } from "./shell";
import { flags, input, linesOf, TOOLS } from "./tools";
import { turning } from "./turn";
import { lights, sleigh, tar } from "./wrapped";
import { type Disk, hashOf, USERS } from "./world";

/** Fetched when somebody asks for one of them. */
export const SHELVES: ReadonlyArray<readonly [names: string, load: () => Promise<{ shelf(campus: Campus, d: () => Disk): Record<string, Program> }>]> = [
  ["diff patch tokei sdiff cmp comm join paste column fold fmt expand unexpand shuf tsort split truncate fallocate shred mktemp realpath readlink md5sum sha1sum sha256sum sha384sum sha512sum shasum cksum xxd od hexdump hd base32 numfmt look envsubst bc gzip gunzip zcat bzip2 bunzip2 bzcat xz unxz xzcat zstd unzstd zstdcat lz4 zgrep zip unzip unrar 7z jq", () => import("./texts")],
  ["(git gh", () => import("./git")],
  ["(make just npm pnpm yarn bun npx bunx uv uvx pip pip3 python3 python cargo go gcc cc g++ clang clang++ tcc node deno rustc javac ocaml ruby lua luajit java lean lake elan mvn rustup cmake ninja meson tsc", () => import("./forge")],
  ["arch nproc tty hostid logname lscpu lsblk lspci lsusb lsmod lsns lsb_release hostnamectl timedatectl localectl loginctl vmstat iostat mpstat sar numactl dmidecode last lastlog finger users lslogins ifconfig netstat ss arp route iptables ufw tcpdump tshark mtr tailscale cloudflared caddy nginx sshfs ssh-add sensors acpi upower nvidia-smi sysctl service update-alternatives locale gimp blender krita gparted wireshark vlc obs xclock xev xdotool xrandr scrot xset xvfb ffmpeg ffplay mpv sox fluidsynth aplay convert wine qemu-system-x86_64 bochs valgrind ltrace afl-fuzz kani z3 cadical drat-trim coqc nasm objdump readelf nm ld ar strip bison flex ragel protoc gettext rclone gcloud aws kubectl terraform ansible vagrant nix snap flatpak certbot minikube tectonic pdftotext pandoc gs evince libreoffice mysql psql redis-cli mongosh whiptail zenity dialog bwrap firejail unshare bpftrace dtrace inotifywait fwupdmgr efibootmgr mokutil bluetoothctl nmcli iw speedtest colab ollama jupyter xeyes pstree pgrep pidof groups getent adduser useradd userdel chsh newgrp write journalctl ip nslookup host whois socat rsync scp aria2c openssl gpg ssh-keygen sqlite3 nohup timeout setsid stdbuf taskset ionice chrt flock script parallel install xclip logger lolcommits", () => import("./machine")],
  ["shiki claude codex agy opencode gemini copilot aider cursor", () => import("./shiki")],
  ["docker podman", () => import("./gourd")],
];
const CARDS = ["Moon Sign", "Star Sign", "Ice Sign", "Snow Sign", "Dream Sign", "Fire Sign", "Tree Sign", "Metal Sign", "STRONGEST SIGN", "Love Sign", "Ghost Sign", "Lunatic Eyes", "Gap Sign", "Scarlet Sign", "Resurrection"];
const DENIED = "Permission denied";

const stamp = (how: string, t: Date): string => {
  const two = (n: number, w = 2, by = "0") => String(n).padStart(w, by), name = (o: Intl.DateTimeFormatOptions) => t.toLocaleDateString("en", o), start = new Date(t.getFullYear(), 0, 1);
  const say = (k: string): string => ({ Y: String(t.getFullYear()), y: two(t.getFullYear() % 100), m: two(t.getMonth() + 1), d: two(t.getDate()), e: two(t.getDate(), 2, " "), H: two(t.getHours()), I: two(t.getHours() % 12 || 12), M: two(t.getMinutes()), S: two(t.getSeconds()), N: two(t.getMilliseconds() * 1e6, 9), s: String(Math.floor(t.getTime() / 1000)), a: name({ weekday: "short" }), A: name({ weekday: "long" }), b: name({ month: "short" }), B: name({ month: "long" }), p: t.getHours() < 12 ? "AM" : "PM", j: two(Math.round((new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime() - start.getTime()) / 864e5) + 1, 3), u: String(t.getDay() || 7), w: String(t.getDay()), Z: "GST", z: "+0855", n: "\n", t: "\t", "%": "%" }[k] ?? `%${k}`);
  return how.replace(/%F/g, "%Y-%m-%d").replace(/%T/g, "%H:%M:%S").replace(/%R/g, "%H:%M").replace(/%D/g, "%m/%d/%y").replace(/%-?([a-zA-Z%])/g, (all, k: string) => (all[1] === "-" ? say(k).replace(/^0+(?=.)/, "") : say(k)));
};
const listed = (env: ReadonlyMap<string, string>): string => [...env].filter(([k]) => /^[A-Za-z_]/.test(k)).map(([k, v]) => `${k}=${v.split(GAP)[0]!}\n`).join("");
const no = (c: Call, text: string, code = 1): number => (c.err(`${c.name}: ${text}\n`), code);
const home = (user: string): string => USERS[user]?.home ?? "/";

/** `d` is filled in later: the disk has these programs on it. */
export function programs(campus: Campus, d: () => Disk): Map<string, Program> {
  let lectured = false, guest = false, vis = 0, tricked = -Infinity;

  /** A shell as somebody else. */
  const become = (c: Call, user: string, fresh = false): number => {
    const from: Level = { user, cwd: fresh ? home(user) : c.level.cwd, env: new Map(c.level.env) };
    if (user !== c.level.user) from.env.set("HOME", home(user));
    c.sh.push(user, from, from.cwd);
    if (user === "root") welcome(c);
    return 0;
  };
  /** Once is polite. */
  const welcome = (c: Pick<Call, "out">): void => {
    if (guest) return;
    guest = true;
    c.out(`\n${violet("Broadcast message from yukari@gap (somewhere):")}\n\n   Oh my. A guest. Do sit down.\n   I left you a letter in /root.\n\n`);
    campus.fireworks(2);
    setTimeout(() => campus.report(), 45_000);
  };
  const reported = async (c: Call, what: string): Promise<number> => {
    d().auth.push(`${clockLabel(campus.minute())} sudo: ${c.level.user} : user NOT in sudoers ; INCIDENT ; COMMAND=${what}`);
    if (!lectured) {
      lectured = true;
      c.err("\nWe trust you have received the usual lecture from the local shrine maiden.\nIt usually boils down to these three things:\n\n    #1) Respect the privacy of others.\n    #2) Think before you type.\n    #3) There is a donation box.\n\n");
      await c.io.sleep(500);
    }
    c.err(`${c.level.user} is not in the sudoers file.  ${red("This incident will be reported.")}\n`);
    await c.io.sleep(700);
    c.err(dim("(In Gensokyo the word for \"incident\" is 異変. It has been.)\n"));
    campus.report();
    return 1;
  };

  /** A place on the campus, or beside somebody who is there. */
  const spot = (path: string): { name: string; x: number; y: number } | undefined => {
    const to = path.toLowerCase().replace(/\/+$/, "").replace(/^.*\//, "").replace(/\s+/g, "-");
    if (!to) return undefined;
    const spots = [...campus.houses().filter((h) => !h.up).map((h) => ({ file: h.file, name: h.name, x: h.x, y: h.y - 2 })), ...campus.places(), ...campus.people().filter((b) => b.here).map((b) => ({ file: b.char, name: b.name, x: b.x, y: b.y - 1 }))];
    if (to === "me" || to === "here") {
      // Not behind the glass
      const at = campus.at();
      return { name: "here", x: at.x + 2, y: at.y };
    }
    if (to === "lake") return spots.find((p) => p.file.includes("fairy-islet")) ?? spots.find((p) => p.file.includes("lake"));
    return spots.find((p) => p.file === to) ?? spots.find((p) => p.file.includes(to) || p.name.toLowerCase().includes(to));
  };

  /** Why not. */
  const refused = (a: Answer, who: string): string =>
    a === Answer.Tired ? "the glove is resting its fingers. Ask again in a moment" : a === Answer.Busy ? `${who}: Device or resource busy` : a === Answer.Indoors ? (who === "you" ? "you: indoors. The glove does not fit through the door" : `${who}: indoors, and there is somebody in there with them`) : a === Answer.NoRoom ? `${who}: No space left on campus` : a === Answer.Already ? "there is enough of that going on already" : `${who}: No answer`;

  /** `mv`, for those who are not files. */
  const haul = async (c: Call, who: Person[], to: string): Promise<number> => {
    if (/^\/dev\/null\/?$/.test(to)) {
      campus.note("A long way off, somebody pats their stomach.");
      return no(c, `${who[0]!.char}: returned by /dev/null. "Too much frill." -- Yuyuko`);
    }
    if (/^\/(\.\.\.|gap)\/?$/.test(to)) return no(c, `${who[0]!.char}: the hand that does this comes from there. It is not going back early`);
    if (/^\/nether\/?$/.test(to)) return no(c, `${who[0]!.char}: cannot move across the border between life and death. Invalid cross-device link`);
    const at = spot(to);
    if (!at) return no(c, `cannot move '${who[0]!.char}' to '${to}': No such place. There is a list in /campus`);
    let code = 0;
    for (const p of who.slice(0, 4)) {
      const a = await campus.haul(p, at.x, at.y);
      if (a !== Answer.Done) {
        code = no(c, refused(a, p.char));
        continue;
      }
      c.out(`${violet("( )")} '${p.char}' -> '${at.name}'${dim(p.char === "sakuya" ? "   (she had already gone)" : p.char === "meiling" ? "   (without waking her)" : p.char === "remilia" || p.char === "flandre" ? "   (parasol included)" : p.real ? "   (sorry)" : "")}\n`);
      await c.io.sleep(350);
    }
    return who.length > 4 ? no(c, "Argument list too long. It is only one hand") : code;
  };

  const signalOf = (text: string): number => {
    const t = text.replace(/^-/, "").replace(/^SIG/i, "").toUpperCase(), n = /^\d+$/.test(t) ? Number(t) : ({ HUP: 1, INT: 2, KILL: 9, TERM: 15, STOP: 9 } as Record<string, number>)[t];
    return n !== undefined && n >= 1 && n <= CARDS.length ? n : t === "CONT" ? -1 : 0;
  };

  const jokes: Record<string, string> = {
    emacs: "a fine operating system. It lacks only a border",
    dd: "0+1 records in. 0+1 records out. Prismriver Records takes a third",
    passwd: "Authentication token manipulation error. The token is a leaf. Mamizou!",
    screen: "is terminating. It has been, since 1987. There is a tmux on the shelf, from the gap",
    ranger: "Mokou does that. Eight candles, three nerves. Ask her after dark",
    lazygit: "Reimu has it. It is under the kotatsu, with Reimu",
    traceroute: " 1  shrine  1.1 ms\n 2  border  495 ms\n 3  * * *  (eyes)\n 4  * * *  (more eyes)\n 5  shrine  1.1 ms",
  };

  const all: Record<string, Program> = {
    ...TOOLS,
    ...Object.fromEntries(Object.entries(jokes).map(([k, text]): [string, Program] => [k, (c) => c.out(`${text.startsWith(" ") ? "" : `${k}: `}${text}\n`)])),

    help: (c) => c.out([
      `${gold("Gensokyo GNU/Kappa")}, and what it will do for you`, "",
      `  ${green("shiki")}                              a fox who does it for you. "fix my homework"`,
      `  ${green("tv")}                                 the television outside Kourindou, from here`,
      `  ${green("ls  cd  cat  tree  find  grep")}     look around. Everything is under /campus`,
      `  ${green("ps  top  who  w  pstree")}            who is out there, and what they are up to`,
      `  ${green("chmod")}                              who may do what with a thing. See also: legs`,
      `  ${green("gap PLACE")}                          be there`,
      `  ${green("mv WHOEVER PLACE")}                   have somebody moved`,
      `  ${green("WHOEVER | WHOEVER")}                  bamboo, from the one to the other`,
      `  ${green("kill -l")}                            spell cards, and who may have one`,
      `  ${green("incidentctl")}                        what is wrong with Gensokyo today`,
      `  ${green("strace  gdb  lsof  perf")}           people, from the inside`,
      `  ${green("spell  danmaku  omikuji")}            the important ones`,
      `  ${green("git  gh  make  docker")}              there is a repository in ~/homework. It is wrong`,
      `  ${green("python3  awk  sed  jq  bc")}          they really do it`,
      `  ${green("npm  uv  cargo  gcc  just")}          and so do these, more or less`,
      `  ${green("borrow THING")}                       install it, the ordinary way`,
      `  ${green("man WHOEVER")}                        read about somebody instead of asking them`,
      `  ${green("tmux")}                               several of these at once. Ctrl-b, and then ?`,
      `  ${green("ncdu  htop  fzf  nano")}              the ones you always install first`,
      `  ${green("pipes  aquarium  figlet  lolcat")}    and the ones you install next`, "",
      dim("Pipes, > files, $(...), loops, functions, jobs and Tab all work. There is more. There is always more."), "",
    ].join("\n")),

    man: (c) => {
      const n = (c.args[c.args.length - 1] ?? "").toLowerCase();
      if (!n) return no(c, "What manual page do you want? Patchouli has them all, and will not get up");
      if (n === "woman") return no(c, "No manual entry for woman. There has never been one for the other, either, not in this village");
      const p = PAGES[n];
      if (!p) return no(c, `No manual entry for ${n}. It was borrowed`, 16);
      const [first, ...rest] = p.split("\n");
      c.out(p.startsWith("No manual") ? `${p}\n` : `${n.toUpperCase()}(1)          Gensokyo Chronicle          ${n.toUpperCase()}(1)\n\nNAME\n  ${n} - ${first}\n${rest.join("\n")}\n`);
    },
    whatis: (c) => c.out(`${c.args[0] ?? ""}: ${(PAGES[c.args[0] ?? ""] ?? "nothing appropriate. Rinnosuke could tell you the name and the purpose, but not how it works").split("\n")[0]}\n`),
    file: (c) => {
      for (const n of c.args) {
        const f = c.sh.at(n, c.level);
        if (typeof f === "string") return no(c, `${n}: cannot open (${f})`);
        c.out(`${n}: ${f.kind === "dir" ? "directory" : f.kind === "dev" ? "character special (they all are)" : f.pack ? `${({ z: "gzip", j: "bzip2", J: "XZ" } as Record<string, string>)[f.pack.how] ?? "POSIX tar"} ${f.pack.how ? "compressed data" : "archive"}, last wrapped by somebody in a hurry` : f.prog ? "ELF 64-bit LSB executable, kappa, dynamically licked, not stripped" : /^#!/.test(textOf(f)) ? "shell script, handwritten" : f.chmod ? "ELF 64-bit LSB shop, load-bearing, has legs (not executable)".replace("(not executable)", f.mode & 0o111 ? "(running)" : "(not executable)") : "text, probably somebody's"}\n`);
      }
      c.out(dim("  -- appraised by Rinnosuke. How to use it is your problem.\n"));
    },

    // ── Who, and when ──

    tree: async (c) => {
      const code = await TOOLS.tree!(c);
      if (c.tty && !code && campus.yule()) await lights(c);
      return code ?? 0;
    },
    ps: (c) => {
      const aux = c.args.some((a) => /[aefux]/.test(a));
      const rows = campus.people().sort((a, b) => a.pid - b.pid);
      c.out(aux ? "USER         PID  %CPU  TIME     COMMAND\n" : "  PID TTY      WHO          DOING\n");
      for (const r of rows) c.out(aux ? `${r.char.padEnd(12)} ${String(r.pid).padStart(3)}  ${r.char === "cirno" ? " 9.9" : ` ${(r.pid % 7) / 10}`.padEnd(4)}  0:0${r.pid % 9}     ${r.doing}\n` : `${String(r.pid).padStart(5)} ${r.pid === 1 ? "gap  " : "ground"}${r.pid === 1 ? " " : ""}   ${r.char.padEnd(12)} ${r.doing}\n`);
    },
    top: async (c) => {
      const laps = c.tty ? 40 : 1;
      for (let i = 0; i < laps; i++) {
        if (c.tty) c.io.clear();
        const p = campus.people();
        c.out(`top - ${clockLabel(campus.minute())} up since 1885, ${campus.students().length} student(s), load average: 0.09, 0.09, 9.99\nMem: all of it (Akyuu)    Swap: Marisa's chalk circle\n\n  PID USER         %CPU  %TEA  COMMAND\n`);
        const cpu = (b: { pid: number; char: string }) => (b.char === "cirno" ? 99.9 : b.char === "meiling" ? 0 : ((b.pid * 37 + i * 13) % 90) / 10);
        for (const b of [...p].sort((x, y) => cpu(y) - cpu(x)).slice(0, 12)) c.out(`${String(b.pid).padStart(5)} ${b.char.padEnd(12)} ${cpu(b).toFixed(1).padStart(4)}  ${((b.pid * 7) % 50 / 10).toFixed(1).padStart(4)}  ${b.doing}\n`);
        if (i < laps - 1) {
          c.out(dim("\n(Ctrl-C to leave them alone)\n"));
          await c.io.sleep(1500);
        }
      }
    },
    who: (c) => {
      const others = campus.typing(), n = others.length + 1;
      [campus.name(), ...others].forEach((t, i) => c.out(`${t.replace(/\s+/g, "_").padEnd(16)} tty${i + 1}   ${clockLabel(campus.minute())}\n`));
      c.out(`${" ".repeat(16)} tty${n + 1}   ${clockLabel(campus.minute())}\n`);
      c.out(dim(`${n} user${n > 1 ? "s" : ""}, ${n + 1} cursors\n`));
      campus.haunt();
    },
    fsck: async (c) => {
      if (c.level.user !== "root") return no(c, `/dev/ground: ${DENIED}\nTenshi: Ha ha ha ha.`);
      for (const t of ["Pass 1: Checking inodes, grass and gravel", "Pass 2: Checking that every path leads somewhere", "Pass 3: Checking for celestials"]) {
        c.out(`${t}\n`);
        await c.io.sleep(500);
      }
      campus.mend();
      c.out("/dev/ground: ***** GROUND WAS MODIFIED *****\n");
      return 1;
    },
    tv: (c) => {
      campus.television();
      c.out("kappa-tty has no tube of its own. The one outside Kourindou has been switched.\n");
    },
    wall: (c) => {
      const t = (c.args.join(" ") || (c.stdin ?? "")).replace(/\x1b\[\d+m/g, "").trim().slice(0, 190);
      if (!t) return no(c, "say what? This one really is heard by everybody");
      campus.hail(t);
      c.out(dim("(said out loud)\n"));
      return 0;
    },
    sl: async (c) => {
      if (c.tty && campus.yule()) return sleigh(c, () => {
        void campus.train();
        campus.snow();
      });
      const W = c.io.cols(), art = ["   ________________   ________________ ", "  | [] [] [] [] [] |_| [] [] [] [] [=]\\", "  |  HAKUREI LINE  |_|   OUT OF USE  |=>", "  '-(o)------(o)---'  '-(o)-----(o)---' "], wide = Math.max(...art.map((l) => l.length));
      let gone = !c.tty, at = Date.now();
      // On time, even on a slow machine
      if (c.tty) for (let x = -wide; x < W + 2; x += 2 * Math.max(1, Math.min(6, Math.round((Date.now() - at) / 55)))) {
        at = Date.now();
        c.io.clear();
        c.out(`${violet("(eyes)")}\n\n${art.map((l) => (x < 0 ? l.slice(-x) : " ".repeat(x) + l).slice(0, W)).map((l) => gold(l)).join("\n")}\n${dim("=".repeat(W))}\n`);
        // It has reached the edge of the glass, and does not stop there
        if (!gone && x + wide >= W) {
          gone = true;
          void campus.train();
        }
        await c.io.sleep(55);
      }
      c.out(dim("You meant ls.\n"));
    },
    w: (c) => c.run(["top"]),
    whoami: (c) => c.out(c.level.user === "koishi" ? "\n" : `${c.level.user}\n`),
    id: (c) => c.out(`uid=${USERS[c.level.user]?.uid ?? 9}(${c.level.user}) gid=9(baka) groups=9(baka)${c.level.user === "student" ? ",1885(barrier)" : ""}\n`),
    hostname: (c) => c.out("kappa-tty\n"),
    uname: (c) => c.out(c.args.length > 0 ? "Genbu kappa-tty 3.14.9-cucumber #1885 Border Preempt ninth-gen GNU/Kappa\n" : "Genbu\n"),
    uptime: (c) => c.out(` ${clockLabel(campus.minute())}  up since the barrier went up (1885),  ${campus.students().length} user(s),  load average: tea, tea, sake\n`),
    neofetch: (c) => {
      const facts = [`${red(`${c.level.user}@kappa-tty`)}`, "-----------------", "OS: Gensokyo GNU/Kappa 9 (Imperishable)", "Host: Kappa CRT, brass", "Kernel: 3.14.9-cucumber", "Uptime: since 1885", "Shell: ksh (kappa)", "WM: Yukari (floating)", "CPU: Cirno Type-9 @ 9 Hz"];
      NEOFETCH.forEach((l, i) => c.out(`${red(l)}  ${facts[i] ?? ""}\n`));
    },
    date: (c) => {
      const o = flags(c.args, "s"), set = o.val.get("s");
      const how = o.rest.find((a) => a[0] === "+");
      // For scripts. They want to know what it is outside
      if (set === undefined && how) return c.out(`${stamp(how.slice(1), new Date())}\n`);
      if (set === undefined) return c.out(`Day ${campus.day() + 1} of term, ${clockLabel(campus.minute())} GST (Gensokyo Standard Tea)\n`);
      if (c.level.user !== "root" || c.level.root) return no(c, "cannot set date: Operation not permitted. Sakuya does the clocks");
      const m = /^(\d{1,2}):(\d{2})$/.exec(set.trim());
      campus.sky(m ? (Number(m[1]) % 24) * 60 + Number(m[2]) : null);
      c.out(m ? `The sky has been told. Nothing else has.\n` : "The sky has its own time again. (Say it like this: date -s 23:00)\n");
      return 0;
    },
    cal: (c) => (campus.yule() ? c.out(`      師走 / Twelfth Month\n Su Mo Tu We Th Fr Sa\n${[0, 1, 2, 3, 4].map((w) => Array.from({ length: 7 }, (_, d) => w * 7 + d - 1).map((n) => (n < 1 || n > 31 ? "   " : n === 25 ? ` ${red("25")}` : ` ${dim(String(n).padStart(2))}`)).join("")).join("\n")}\n     (one of them has been licked. Yuyuko)\n`) : c.out("      神無月 / Tenth Month\n Su Mo Tu We Th Fr Sa\n  9  9  9  9  9  9  9\n  9  9  9  9  9  9  9\n     (printed by Cirno)\n")),
    time: async (c) => {
      const code = c.args.length > 0 ? await c.run(c.args) : 0;
      c.err("\nreal    0m0.000s\nuser    0m0.000s\nsys     0m0.000s   (Sakuya)\n");
      return code;
    },
    watch: async (c) => {
      const cmd = c.args[0] === "-n" ? c.args.slice(2) : c.args;
      for (let i = 0; i < 60 && cmd.length > 0; i++) {
        c.io.clear();
        c.out(`${dim(`Every 2s: ${cmd.join(" ")}`)}\n\n`);
        await c.run(cmd);
        await c.io.sleep(2000);
      }
    },

    // ── What there is ──

    df: (c) => {
      // There is a gourd in the corner, once somebody has asked for it
      const lib = c.sh.at("/var/lib/docker", { ...c.level, root: undefined, user: "root" }), n = typeof lib === "string" ? 0 : weigh(lib, "root").bytes;
      c.out(`Filesystem      Size  Used Avail Use%  Mounted on\n/dev/ravine      9G   8G    1G   89%  /\n/dev/hakugyoku   inf  inf     0  100%  /nether   (Yuyuko)\n/dev/library     72P  71P  -9.4G  99%  /campus/misty-library   (Marisa)\n/dev/gap           ?    ?     ?     ?  /...\n${n > 0 ? `overlay       ${human(n).padStart(7)}${human(n).padStart(6)}     0  100%  /var/lib/docker   (Suika)\n` : ""}`);
    },
    du, ncdu, fzf, nano, pipes, aquarium, nyancat, figlet, lolcat, tar,
    htop: htop(campus),
    tmux: (c) => c.io.mux(c),
    hollywood: async (c) => {
      if (!c.tty || !c.level.env.get("TMUX")) return no(c, "one screen is not enough for this. Start tmux first, and then ask again");
      c.out(dim("This is not Hollywood. This is Genbu Ravine, on a Tuesday.\n"));
      for (const [how, what] of [["-h", "htop"], ["-v", "pipes"], ["-v", "danmaku"], ["-h", "aquarium"]] as const) {
        if (await c.run(["tmux", "split-window", how, what]) !== 0) break;
        await c.io.sleep(450);
      }
      return 0;
    },
    nice: (c) => {
      if (!campus.yule()) return c.out("nice: Reimu: already running at niceness 19. (It is the New Year only that she is nicer.)\n");
      const how: Record<string, [number, string]> = { marisa: [19, "gave it all back. ALL of it. Under review"], cirno: [9, "nine times"], remilia: [-5, "for five hundred years. It is a habit"], flandre: [4, "broke nothing today. It is early"], meiling: [12, "asleep, which counts"], sakuya: [18, "already finished being nice"], reimu: [0, "it depends on the box"], tewi: [-19, "says that she is a 20"], aya: [-12, "nice pictures, though"], keine: [16, "set homework over the holidays"], yukari: [-1, "nobody has dared to write anything here"], yuyuko: [7, "left the plate"], alice: [15, "made everybody a doll. Everybody has checked it for gunpowder"], youmu: [17, "cut the cake"], genjii: [20, "it is his list"] };
      const rows = campus.people().map((b): [string, number, string] => [b.char, ...(how[b.char] ?? [((b.pid * 7) % 15) + 3, "nice enough"] as [number, string])]).sort((a, b) => b[1] - a[1]);
      c.out(`${gold("NICE  WHO           WHY")}\n${rows.map(([who, n, why]) => `${(n < 0 ? red : green)(String(n).padStart(4))}  ${who.padEnd(12)}  ${dim(why)}\n`).join("")}${dim("(checked twice)\n")}`);
      return 0;
    },
    rg: (c) => c.run(["grep", "-rn", ...c.args]),
    fd: (c) => c.run(["find", flags(c.args).rest[1] ?? ".", "-iname", `*${flags(c.args).rest[0] ?? ""}*`]),
    bat: (c) => {
      const names = flags(c.args).rest, t = input(c, names);
      if (t === null) return 1;
      if (!c.tty) return c.out(t);
      const w = Math.min(72, c.io.cols()) - 1, line = (k: string) => dim(`${"-".repeat(6)}${k}${"-".repeat(Math.max(0, w - 7))}\n`);
      c.out(`${line("+")}${dim("      |")} ${gold(names[0] ?? "STDIN")}   ${dim("(one of nine)")}\n${line("+")}${linesOf(t).map((l, i) => `${dim(`${String(i + 1).padStart(5)} |`)} ${l}\n`).join("")}${line("+")}`);
      return 0;
    },
    eza: (c) => c.run(["ls", "-l", ...c.args.filter((a) => !a.startsWith("--"))]),
    tldr: (c) => {
      const n = c.args.find((a) => !a.startsWith("-")) ?? "", l = SHORT[n];
      if (!n) return no(c, "of what? They are all in here. Cirno wrote them");
      c.out(`\n  ${gold(n)}   ${dim("(abridged by Cirno)")}\n\n${l ? l.split("\n").map((x) => (x.startsWith("$") ? `    ${green(x.slice(2))}\n` : `  ${x}\n`)).join("") : `  it is long. i drew a frog on it\n    ${green(`man ${n}`)}\n`}\n`);
      return 0;
    },
    oops: async (c) => {
      const h = c.sh.history, was = h[h.length - 2] ?? "", code = c.sh.code, w = was.trim().split(/\s+/), first = w[0] ?? "";
      if (c.name === "fuck") c.out(`${violet("Byakuren:")} Language, please.\n`);
      const known = typeof c.sh.which(first, c.level) !== "string" || out.has(`:${first}`);
      const better = !first ? "" : !known ? [closest(first, out.keys()) ?? "borrow", ...w.slice(1), ...(closest(first, out.keys()) ? [] : [first])].join(" ")
        : first === "cd" && code !== 0 ? `mkdir -p ${w[1] ?? "somewhere"} && cd ${w[1] ?? "somewhere"}` : first === "rm" && code !== 0 ? was.replace(/^\s*rm/, "rm -r") : first === "tar" && code !== 0 ? `tar xf ${w.find((x) => /\.t(ar|gz)/.test(x)) ?? "it.tar"}`
          : first === "git" && w[1] === "push" ? "git push --please" : first === "vi" || first === "vim" ? "nano" : code !== 0 && first !== "sudo" && first !== c.name ? `sudo ${was.trim()}` : "";
      if (!better || better === was.trim()) return no(c, "nothing to be sorry for. Shall we find something?");
      const a = await c.io.ask(`${gold(better)} ${dim("[Enter: yes, that is what I meant / n]")} `);
      if (a === null || /^n/i.test(a.trim())) return 1;
      h.push(better);
      return c.script(better);
    },
    free: (c) => c.out("              total   used   free\nMem:         1.2 mm   all   none   (Akyuu remembers)\nTatami:         100    12   none   (88 rooms are swapped out. Ran is running)\nSpirits:       lots  some   more\nFree tea:         -     -   at the shrine, if you bring it\n"),
    mount: (c) => {
      const [what, where = "/mnt"] = flags(c.args).rest;
      if (!what) return c.out("/dev/ravine on / type kappafs (rw,damp)\n/dev/hakugyoku on /nether type netherfs (rw,noexec,nolife)\ngap on /... type gapfs (yes)\n");
      if (c.level.user !== "root") return no(c, "only root can do that. The rest of us look at it");
      if (what !== "/dev/moon") return no(c, `${what}: not a block device, nor round, nor bright`);
      const at = c.sh.at(where, c.level);
      if (typeof at === "string" || at.kind !== "dir" || typeof at.kids === "function") return no(c, `${where}: mount point does not exist`);
      const kids = kidsOf(at);
      const put = (n: string, t: string) => kids.set(n, { kind: "file", mode: 0o444, owner: "root", text: t });
      put("rabbits", "one, pounding\nanother, listening\nseveral, in the Garden of the Sun, on the *wrong* side\n");
      put("flag", campus.moon() === "fake" ? "(cardboard)\n" : "(It has fallen over. It belongs to somebody from outside. The Lunarians use it to dry socks.)\n");
      put("princess.vacancy", "WANTED: one princess. The last one is not coming back. Apply in writing. Do not apply in bamboo.\n");
      c.out(campus.moon() === "fake" ? "mount: warning: this moon is a forgery. Mounting it anyway.\n" : "mount: /dev/moon is write-protected, mounting read-only. Mind the dust.\n");
      return 0;
    },
    umount: (c) => {
      const at = c.sh.at("/mnt", c.level);
      if (c.level.user !== "root") return no(c, "Operation not permitted");
      if (c.args[0] === "/") return no(c, "/: target is busy. We are all standing on it");
      if (typeof at !== "string") kidsOf(at).clear();
      return 0;
    },
    gdb: (c) => {
      const n = c.args.find((a) => !a.startsWith("-"));
      const b = n && campus.people().find((p) => p.char === n.toLowerCase() || String(p.pid) === n);
      if (!b) return no(c, n ? `${n}: no such process. Nor any such person` : "there are 9 bugs in this program. Wriggle asks you to leave them alone");
      if (!b.ails.some((a) => a.startsWith("stopped"))) return no(c, `could not attach to ${b.char}: ${b.name} will not hold still`);
      c.out(`Attaching to process ${b.pid} (${b.char})\n${gold(`${b.name} stopped, one foot in the air.`)}\n#0  ${gold("put_foot_down")} (foot=left) at walking.c:9\n#1  walk (from=${Math.round(b.x)}, to=${dim("<optimized out>")}) at walking.c:1885\n#2  ${b.char}_on_an_ordinary_day () at gensokyo.c:1\n#3  yukari () at ${dim("??:0")}\n(gdb) ${dim("step: go there and poke. continue: go there and pull it out")}\n`);
      return 0;
    },
    strace: (c) => {
      const n = c.args.find((a) => !a.startsWith("-"));
      const b = n && campus.people().find((p) => p.char === n.toLowerCase() || String(p.pid) === n);
      if (!b) return no(c, "brk, brk, brk, kero, brk, kero. This process is a frog");
      const traps = b.ails.filter((a) => a.startsWith("a slip"));
      for (const t of traps) c.out(`rt_sigaction(${gold(t.replace(/^.*?: When /, "").replace(/, .*$/, ""))}, ${t.replace(/^.*, /, "")}) = 0\n`);
      c.out(`${b.char === "meiling" ? "nanosleep(∞" : "read(3, \"" + b.doing + "\""}${dim("  <unfinished ...>")}\n`);
      return 0;
    },
    lsof: (c) => {
      const rows = campus.people().flatMap((b) => b.ails.map((a) => `${b.char.padEnd(12)} ${String(b.pid).padStart(4)}  ${a}`));
      if (rows.length === 0) return no(c, "too many open files. Patchouli: that is called a library");
      c.out(`COMMAND       PID  WHAT IS OPEN, OR ATTACHED\n${rows.join("\n")}\n`);
      return 0;
    },
    perf: (c) => {
      const u = campus.units().find((q) => q.guesses);
      if (!u) return no(c, "nobody is being predicted just now. Remilia keeps a carpet for it, by the Seven-Day Lab");
      const [hit, miss] = u.guesses!, all = hit + miss;
      c.out(` Performance counter stats for 'remilia':\n\n${String(all).padStart(12)}      corners\n${String(miss).padStart(12)}      corner-misses   ${dim(`#  ${all ? ((miss / all) * 100).toFixed(1) : "0.0"}% of all corners`)}\n${String(miss).padStart(12)}      carpet-flushes\n\n  ${miss > hit ? "She says that you are doing it on purpose." : "She says that she does not need counters."}\n`);
      return 0;
    },
    dmesg: (c) => c.out(["[    0.000000] Border established (博麗大結界)", "[    0.000009] CPU0: Cirno Type-9. She says that she is all of them", "[    1.300000] cucumber: 9 found, 8 online", "[   19.980000] mist: scarlet, resolved", "[   20.030000] spring: missing, found, petals in the fan", "[   20.040000] moon: checksum mismatch, using it anyway", "[  495.000000] basement: thump", "[  495.100000] basement: thump", `[ ${String(campus.day() * 16)}.090000] legs: kourindou: 2 found (firmware from 1926)`, ...campus.units().map((u) => u.parts ? `[ ${campus.day() * 960}.999999] Kernel panic - not syncing: init (yukari) did not get up\n[ ${campus.day() * 960}.999999] ---[ end Gensokyo ]--- ${u.running} of ${NAMES.length} started again` : `[ ${campus.day() * 960}.${String(campus.minute()).padStart(6, "0")}] ${u.name}: ${u.text}`), ""].join("\n")),
    crontab: (c) => {
      if (c.args.includes("-l")) return c.run(["cat", "/etc/crontab"]);
      return no(c, "Keine keeps the timetable. You may look at it with -l");
    },
    curl: (c) => {
      const at = (c.args.find((a) => !a.startsWith("-")) ?? "").replace(/^https?:\/\//, "").split("/")[0]!;
      if (!at) return no(c, "try 'curl bunbunmaru'");
      if (/^(bunbun|aya|news)/.test(at)) return c.run(["cat", "/var/log/bunbunmaru.log"]);
      if (/^(localhost|kappa|127)/.test(at)) return c.out("<html><body><marquee>UNDER THE STREAM</marquee></body></html>\n");
      if (/^(shrine|hakurei)/.test(at)) return c.out("HTTP/1.1 402 Payment Required\nContent-Type: tea\n");
      return no(c, `(7) Failed to connect to ${at}: it is on the other side of the border`, 7);
    },
    dig: (c) => c.out(`;; ANSWER SECTION:\n${c.args[0] ?? "here"}.   9   IN   HOLE   1.2 m deep, freshly swept\n;; SERVER: tewi#53\n`),
    ping: async (c) => {
      const to = c.args.find((a) => !/^-|^\d+$/.test(a)) ?? "gensokyo", key = to.toLowerCase();
      const who = campus.people().find((b) => b.char === key);
      if (key === "outside") return no(c, "outside: Destination Host Unreachable, by design");
      if (campus.yule() && /^(santa|genjii|northpole)$/.test(key)) return c.out(`PING ${to}: 9(99) bytes of sherry.\n9 bytes from ${to}: time=${1440 - Math.floor(campus.minute())} min  (he is slow, and he has the headwind)\n`);
      if (key === "koishi") return no(c, "koishi: 9 packets received, 0 packets transmitted");
      c.out(`PING ${to} (${who?.here ? `${Math.round(who.x)}.${Math.round(who.y)}` : "0.0.0.9"}) 9(99) bytes of danmaku.\n`);
      const n = Number(flags(c.args, "c").val.get("c") ?? 4);
      for (let i = 1; i <= Math.min(99, n); i++) {
        await c.io.sleep(c.tty ? 620 : 0);
        const far = who?.here ? Math.hypot(who.x - campus.at().x, who.y - campus.at().y) : 9;
        c.out(key === "sakuya" ? `reply from sakuya: seq=${i} time=-3 ms (she knew)\n` : key === "eirin" ? `reply from eirin: seq=${i} time=${far.toFixed(1)} ms, and have you slept?\n` : key === "yuyuko" ? `seq=${i}: packet eaten\n` : key === "cirno" ? `reply from cirno: seq=9 time=9 ms\n` : `${who ? 64 : 9} bytes from ${to}: seq=${i} time=${far.toFixed(1)} ms${who && i === 2 ? `  (${who.doing})` : ""}\n`);
      }
      return 0;
    },
    ssh: async (c) => {
      const to = (c.args.find((a) => !a.startsWith("-")) ?? "").replace(/^\w+@/, "");
      if (!to) return no(c, "to where? Known hosts: shrine, basement, moon, outside");
      if (to === "basement" || to === "4.9.5.0") return basement(c);
      if (to === "moon") return no(c, "Permission denied (publickey,pestle,royal-decree)", 255);
      if (to === "outside") {
        c.err("The authenticity of host 'outside' can't be established.\n");
        const a = await c.io.ask("Are you sure you want to continue connecting (yes/no/tea)? ");
        c.err(a === "tea" ? "A cup appears on the desk. It is hot. There is nobody here.\n" : "Connection closed by yukari. She would miss you.\n");
        return a === "tea" ? 0 : 255;
      }
      return no(c, `${to}: Connection refused. The bamboo moved`, 255);
    },
    nc: (c) => {
      const port = c.args.filter((a) => !a.startsWith("-")).pop();
      if (port === "495") return basement(c);
      if (port === "9") return c.out("ATAI WA SAIKYOU NE!!\n");
      if (port === "80") return c.run(["curl", "bunbunmaru"]);
      return no(c, `connect to port ${port ?? "?"}: Connection refused, politely`);
    },
    nmap: async (c) => {
      c.out("Starting Nazrin 9.99 ( she uses two bent rods )\n");
      await c.io.sleep(900);
      c.out("PORT      STATE     SERVICE\n9/tcp     open      strongest\n22/tcp    open      ssh\n80/tcp    open      bunbunmaru\n495/tcp   filtered  (somebody is humming)\n1885/tcp  closed    border\n");
    },
    john: async (c) => {
      const t = input(c, c.args.length > 0 ? c.args : ["/etc/shadow"]);
      if (t === null) return 1;
      const words = c.sh.read("/usr/share/dict/words", c.level);
      if (words instanceof Error) return no(c, "no wordlist");
      c.out(`Loaded ${linesOf(t).length} password hashes. Kosuzu is reading the dictionary aloud.\n`);
      let hits = 0;
      for (const l of linesOf(t)) {
        const [user, hash] = l.split(":");
        const w = linesOf(words).find((x) => hash === `$9$${hashOf(x)}`);
        if (!w) continue;
        hits++;
        await c.io.sleep(500);
        c.out(`${w.padEnd(16)} (${user})\n`);
      }
      c.out(`${hits} cracked. root: the hash is seventeen characters long, and insists on it.\n`);
      return 0;
    },

    // ── What one may do ──

    chmod: (c) => {
      const o = { rest: c.args.filter((a) => a !== "-R" && a !== "-v") }, [how, ...names] = o.rest;
      if (!how || names.length === 0) return no(c, "who may do what, and with which file? For example: chmod +x something-old");
      let code = 0;
      for (const n of names) {
        const f = c.sh.at(n, c.level);
        if (typeof f === "string") {
          code = no(c, `cannot access '${n}': ${f}`);
          continue;
        }
        if (f.owner !== c.level.user && c.level.user !== "root") {
          code = no(c, `changing permissions of '${n}': Operation not permitted`);
          continue;
        }
        const mode = newMode(f.mode, how);
        if (mode === null) return no(c, `invalid mode: '${how}'`);
        if (f.chmod) {
          const bad = f.chmod(mode);
          if (bad) code = no(c, `${n}: ${bad}`);
          else if (c.tty && (mode & 0o111) !== 0 && !(f.mode & 0o111)) c.out(dim("(something outside has just stretched its knees)\n"));
        } else if (typeof c.sh.at(parent(join(c.level.cwd, n)), c.level) !== "string" && join(c.level.cwd, n).startsWith("/campus") && mode & 0o111 && f.kind === "dir" && c.level.user === "root") code = no(c, `${n}: it has no legs. You have checked, haven't you`);
        else f.mode = mode;
      }
      return code;
    },
    sudo: async (c) => {
      const o = c.args, me = c.level.user, what = o.join(" ");
      if (o.length === 0) return no(c, "usage: sudo COMMAND, if you must. sudo -l, if you are careful");
      const root: Level = { user: "root", cwd: c.level.cwd, env: new Map(c.level.env) };
      const go = () => (["-i", "-s", "su", "sh", "bash", "zsh"].includes(o[0]!) && o.length === 1 ? become(c, "root", o[0] === "-i") : c.run(o[0] === "-u" ? o.slice(2) : o, root));
      if (me === "root") return go();
      if (o[0] === "-l") {
        c.out(me === "student" ? `User student may run the following commands on kappa-tty:\n    (root) NOPASSWD: /bin/less /var/log/bunbunmaru.log\n` : me === "nitori" ? "User nitori may run the following commands on kappa-tty:\n    (ALL) ALL\n" : me === "cirno" ? "User cirno may run the following commands on kappa-tty:\n    (ALL) ICE\n" : `Sorry, user ${me} may not run sudo on kappa-tty.\n`);
        return 0;
      }
      if (me === "student" && o.length === 2 && (o[0] === "less" || o[0] === "/bin/less") && o[1] === "/var/log/bunbunmaru.log") return c.run(["/bin/less", o[1]], root);
      if (me === "nitori") {
        const p = await c.io.ask("[sudo] password for nitori: ", true);
        if (p !== USERS.nitori!.pass) return no(c, "1 incorrect password attempt. The arm that types it extends");
        return go();
      }
      if (me === "cirno") return no(c, "the sudoers file is frozen. Who could have done that");
      return reported(c, what);
    },
    su: async (c) => {
      const o = flags(c.args), to = o.rest[0] ?? "root", u = USERS[to];
      if (!u) return no(c, `user ${to} does not exist, or is very good at it`);
      if (c.level.user !== "root" && u.pass !== "") {
        const p = await c.io.ask("Password: ", true);
        await c.io.sleep(400);
        if (u.pass === null || p !== u.pass) return no(c, to === "root" ? "Authentication failure. (She is asleep, and it is a very long password.)" : "Authentication failure");
      }
      return become(c, to, c.args.includes("-"));
    },
    sh: async (c) => {
      // An old hole, and nobody has had the heart
      for (const v of c.level.env.values()) {
        const m = /^\(\)\s*\{.*?\}\s*;\s*(.+)$/s.exec(v);
        if (m) await c.script(m[1]!);
      }
      const [how = "", ...rest] = c.args, letters = /^-\w*$/.test(how) ? how.slice(1) : "", name = letters && !letters.includes("c") ? rest.shift() : how;
      const go = (text: string, as: string, args: string[]) => c.sh.whole(text, { ...c, stdin: c.stdin === null ? null : { rest: c.stdin }, level: { ...c.level, env: given(new Map(c.level.env), as, args) }, deep: 2, run: { opts: new Set(letters.replace(/[^eux]/g, "")) } });
      if (letters.includes("c")) return go(rest[0] ?? "", rest[1] ?? "sh", rest.slice(2));
      if (name && !name.startsWith("-")) {
        const t = c.sh.read(name, c.level);
        return t instanceof Error ? no(c, `${name}: ${t.message}`, 127) : go(t, name, letters ? rest : c.args.slice(1));
      }
      if (c.stdin !== null) return c.script(c.stdin);
      return become(c, c.level.user);
    },
    less: async (c) => {
      const t = input(c, flags(c.args).rest);
      if (t === null) return 1;
      if (!c.tty) return void c.out(t);
      const l = linesOf(t);
      let at = 0;
      for (;;) {
        c.out(l.slice(at, at + 18).map((x) => `${x}\n`).join(""));
        at = Math.min(l.length, at + 18);
        const k = await c.io.ask(at >= l.length ? "\x1b[7m(END)\x1b[0m " : "\x1b[7m:\x1b[0m");
        if (k === null || /^:?q/i.test(k.trim())) return 0;
        const m = /^:?!\s*(.*)$/.exec(k.trim());
        if (m) {
          const before = c.sh.levels.length;
          await c.script(m[1] || "sh");
          if (c.sh.levels.length > before) return 0;
        } else if (k.startsWith("/")) {
          const i = l.findIndex((x, n) => n >= at && x.includes(k.slice(1)));
          if (i < 0) c.out("Pattern not found\n");
          else at = i;
        } else if (k.trim() === "g") at = 0;
        else if (k.trim() === "h") c.out(dim("Enter: more.  /word: look for it.  q: enough.\n"));
        if (at >= l.length) at = Math.max(0, l.length - 1);
      }
    },
    vi: async (c) => {
      const n = c.args.find((a) => !a.startsWith("-")), was = n ? c.sh.read(n, c.level) : "";
      const lines = was instanceof Error ? [] : linesOf(was);
      vis++;
      c.out(`${lines.map((l) => `${l}\n`).join("")}${dim("~\n~\n~\n")}${dim(`"${n ?? ""}" ${was instanceof Error ? "[New]" : `${lines.length}L`}   -- type to add lines, and leave the way one leaves --`)}\n`);
      let lost = 0, dirty = false;
      for (;;) {
        const k = await c.io.ask("");
        if (k === null) return 0;
        const m = /^:(\S*)\s*(.*)$/.exec(k);
        if (!m) {
          if (/^(q|quit|exit|help|\?|esc|\^c)$/i.test(k.trim())) {
            c.out(dim([`Kaguya: That is what I tried first.`, "Kaguya: Oh, are you new? The tea is over there. It has been over there for thirteen centuries.", "Kaguya: Mokou got out once. She burned it down.", "Kaguya: There is a colon in it. That is all that I have found so far."][Math.min(3, lost++)]!) + "\n");
            continue;
          }
          lines.push(k);
          dirty = true;
          continue;
        }
        const w = m[1]!;
        if (w.startsWith("!")) {
          const before = c.sh.levels.length;
          await c.script(`${w.slice(1)} ${m[2]!}`.trim() || "sh");
          if (c.sh.levels.length > before) return 0;
          continue;
        }
        if (/^(w|wq|x|wq!|w!)$/.test(w)) {
          const to = m[2] || n;
          const bad = to ? c.sh.write(to, lines.map((l) => `${l}\n`).join(""), false, c.level) : "No file name";
          c.out(bad ? `${red(bad)}\n` : `"${to}" ${lines.length}L written\n`);
          dirty &&= Boolean(bad);
          if (!bad && w !== "w" && w !== "w!") return 0;
        } else if (w === "q" && dirty) c.out(`${red("No write since last change (add ! to override)")}\n`);
        else if (w === "q" || w === "q!") {
          if (vis === 1) c.out(dim("Kaguya: …You simply *left*?\n"));
          return 0;
        } else if (w === "%d") lines.length = 0;
        else if (/^\d+d$/.test(w)) lines.splice(parseInt(w, 10) - 1, 1);
        else c.out(`${red(`Not an editor command: ${w}`)}\n`);
      }
    },
    rm: async (c) => {
      const o = flags(c.args), deep = o.has.has("r") || o.has.has("R");
      if (o.rest.length === 0) return no(c, "missing operand. Flandre: is there really nothing?");
      let code = 0;
      for (const n of o.rest) {
        const full = join(c.level.cwd, n), f = c.sh.at(full, c.level);
        if (full === "/") {
          if (!deep) return no(c, "cannot remove '/': Is a directory");
          if (!o.has.has("no-preserve-root")) return no(c, "it is dangerous to operate recursively on '/'. Flandre has put her hand up. She knows about --no-preserve-root");
          return c.level.root ? (kidsOf(c.level.root).clear(), c.err("Flandre: That was a very small one. Is there another?\n"), 1) : c.level.user === "root" ? unmake(c) : no(c, `cannot remove '/': ${DENIED}\nFlandre: Aww. Come back when you are somebody`);
        }
        if (typeof f === "string") {
          if (!o.has.has("f")) code = no(c, `cannot remove '${n}': ${f}`);
          continue;
        }
        if (f.kind === "dir" && !deep) {
          code = no(c, `cannot remove '${n}': Is a directory`);
          continue;
        }
        const bad = full.startsWith("/nether/") && !c.level.root ? "it is dead already" : c.sh.put(full, null, c.level);
        if (bad) {
          code = no(c, `cannot remove '${n}': ${bad}`);
          continue;
        }
        // It has to go somewhere
        if (!c.level.root) d().nether.set(base(full), f);
        if (d().nether.size > 60) d().nether.delete(d().nether.keys().next().value!);
      }
      return code;
    },
    mv: async (c) => {
      const o = flags(c.args), to = o.rest.pop();
      if (!to || o.rest.length === 0) return no(c, "what, and where to?");
      const who = o.rest.map((n) => (typeof c.sh.at(n, c.level) === "string" || /^\/campus\/[^/]+\/[a-z]+$/.test(n) ? campus.who(base(n)) : null));
      if (who.every((p) => p !== null)) return haul(c, who, to);
      for (const n of o.rest) {
        const from = join(c.level.cwd, n), f = c.sh.at(from, c.level);
        if (typeof f === "string") return no(c, `cannot stat '${n}': ${f}`);
        if (join(c.level.cwd, to) === "/dev/null") {
          campus.note("A long way off, somebody pats their stomach.");
          c.sh.put(from, null, c.level);
          continue;
        }
        const at = c.sh.at(to, c.level), dest = join(c.level.cwd, typeof at !== "string" && at.kind === "dir" ? `${to}/${base(from)}` : to);
        if (dest.startsWith(`${from}/`)) return no(c, `cannot move '${n}' to a subdirectory of itself. Suika can, but you are not Suika`);
        const bad = c.sh.put(from, null, c.level);
        if (bad) return no(c, `cannot move '${n}': ${bad}${from.startsWith("/campus") ? ". They would notice" : ""}`);
        const worse = c.sh.put(dest, f, c.level);
        if (worse) {
          c.sh.put(from, f, c.level);
          return no(c, `cannot move '${n}' to '${to}': ${worse}`);
        }
      }
      return 0;
    },
    kill: async (c) => {
      const o = c.args;
      if (o.includes("-l")) return c.out(CARDS.map((n, i) => `${String(i + 1).padStart(2)}) ${n}`.padEnd(22) + (i % 3 === 2 ? "\n" : "")).join(""));
      const first = o.find((a) => a.startsWith("-")) ?? "-15", flag = first === "-s" ? `-${o[o.indexOf("-s") + 1] ?? ""}` : first, sig = signalOf(flag);
      const names = o.filter((a, i) => !a.startsWith("-") && o[i - 1] !== "-s");
      if (names.length === 0) return no(c, "kill whom? kill -l lists the spell cards");
      if (sig === 0) return no(c, `${flag.slice(1)}: no such spell card. kill -l has the list`);
      let code = 0;
      for (const n of names.slice(0, 4)) {
        const char = campus.people().find((p) => String(p.pid) === n)?.char ?? n;
        if (n === "1" || char === "yukari") {
          code = no(c, "(1) - yukari sleeps through it. She sleeps through most things");
          continue;
        }
        if (char === "genjii") {
          code = no(c, "(1225) - Operation not permitted. He is over three hundred, he is carrying forty presents, and he is doing his best");
          continue;
        }
        const p = campus.who(char);
        if (!p) {
          code = no(c, `(${n}) - No such person. Not in this life, anyway`);
          continue;
        }
        if (sig < 0) {
          c.out(p.char === "meiling" ? "meiling: was awake the whole time, she says\n" : `${p.char}: carries on, as before\n`);
          continue;
        }
        if (p.char === "yuyuko") {
          code = no(c, "yuyuko: a little late for that");
          continue;
        }
        const a = await campus.signal(p, sig);
        if (a !== Answer.Done) {
          code = no(c, refused(a, p.char));
          continue;
        }
        c.out(`${gold(CARDS[sig - 1]!)} -> ${p.char}\n`);
        if (sig === 9 && p.char === "cirno") c.out(`${blue("Cirno:")} That is MY number!\n`);
        else if (sig === 9) c.out(`${blue("Cirno:")} You called? I am number nine!\n`);
        else if (p.char === "mokou" || p.char === "kaguya") {
          await c.io.sleep(700);
          c.out(`[1]+  Killed      ${p.char}\n[1]+  Running     ${p.char}   ${dim("(ps: she has a new number)")}\n`);
        } else if (p.to === 0) c.out(dim("(you did ask)\n"));
        await c.io.sleep(250);
      }
      return code;
    },

    // ── What only this place has ──

    gap: (c) => {
      const to = c.args.join(" ");
      if (!to) return no(c, "where to? The names are in /campus");
      const near = spot(to);
      if (!near) return no(c, `${to}: the gap opens on a coat cupboard. It is not there`);
      if (!campus.gap(Math.round(near.x), Math.round(near.y))) return no(c, "one has to be out of doors for this, on one's own two feet");
      c.out(`${violet("( )")} ${near.name}. Something with a parasol waves.\n`);
      return 0;
    },
    spell: async (c) => {
      const name = c.args.join(" ") || ["Fantasy Seal", "Master Spark", "Perfect Freeze", "Killing Doll", "Scarlet Gensokyo"][Math.floor(Math.random() * 5)]!;
      for (let i = 1; i <= 7; i++) {
        c.out(`${" ".repeat(18 - i * 2)}${[red, gold, green, blue, violet][i % 5]!("* ".repeat(i * 2))}\n`);
        await c.io.sleep(70);
      }
      c.out(`   ${gold(`Spell Card declared: "${name}"`)}\n`);
      if (campus.room() === "outside") campus.fireworks(name.length);
    },
    danmaku: async (c) => {
      const W = Math.min(56, c.io.cols()), kinds = ["*", "o", ".", "+"], paints = [red, blue, green, gold, violet];
      for (let t = 0; t < 160; t++) {
        const row = Array.from({ length: W }, () => " ");
        for (let k = 0; k < 6; k++) {
          const x = Math.round(W / 2 + Math.sin(t * 0.16 + k * 1.05) * (W / 2 - 2) * Math.abs(Math.sin(t * 0.045 + k)));
          row[Math.max(0, Math.min(W - 1, x))] = paints[k % 5]!(kinds[(k + t) % 4]!);
        }
        c.out(`${row.join("")}\n`);
        await c.io.sleep(55);
      }
      c.out("Stage clear. Graze: 0. You were not even moving.\n");
    },
    omikuji: (c) => c.out(`${FORTUNES[(campus.day() * 7 + campus.name().length) % 7]}\n`),
    fortune: (c) => c.out(`${FORTUNES[Math.floor(Math.random() * FORTUNES.length)]}\n`),
    cowsay: (c) => {
      const t = (c.args.join(" ") || c.stdin?.trim() || "Not a cow.").slice(0, 200), l = t.match(/.{1,36}(\s|$)|.{1,36}/g) ?? [t], w = Math.max(...l.map((x) => x.trim().length));
      c.out(` ${"_".repeat(w + 2)}\n${l.map((x) => `< ${x.trim().padEnd(w)} >\n`).join("")} ${"-".repeat(w + 2)}\n    \\   (\\ (\\\n     \\  ( -.-)    ${dim("(Tewi. The cow is on leave.)")}\n        o_(")(")\n`);
    },
    borrow: async (c) => {
      const n = c.args.filter((a) => a !== "install" && !a.startsWith("-"))[0];
      if (!n) return no(c, "borrow what? She never asks that, either");
      c.out(`Reading catalogue lists... ${dim("(Patchouli's)")}\nBuilding excuses... Done\nThe following things will be borrowed:\n  ${n} ${n}-common lib${n}9 three-mushrooms\n`);
      for (let i = 1; i <= 10; i++) {
        c.out(`${gold("=".repeat(i * 3))}> ${i * 10}%\n`);
        await c.io.sleep(110);
      }
      c.out(`Unpacking ${n} ... through the window, ze.\n${n} is already the newest version. Patchouli has noticed.\nIt will be returned when you die.\n`);
    },
    apt: (c) => (c.args.includes("moo") ? c.run(["cowsay", "Have you mooed today? I have not."]) : c.run(["borrow", ...c.args.filter((a) => !["install", "update", "upgrade", "-S", "-Syu"].includes(a))])),
    incidentctl: (c) => {
      const [verb = "list", n0 = ""] = flags(c.args).rest, n = n0.replace(/\.(service|incident)$/, "");
      const m = campus.minute(), night = m >= 18 * 60 || m < 300;
      const up = campus.houses().find((h) => h.up);
      const units: Record<string, [boolean, string]> = {
        "scarlet-mist": [false, "resolved by reimu. She left a window open"],
        "stolen-spring": [campus.white(), campus.white() ? "it is white out there. Somebody has the petals" : "spring is where it was left"],
        "imperishable-night": [campus.moon() === "fake" && night, campus.moon() === "fake" ? "tonight's moon is a forgery" : "the moon checks out"],
        "walking-house": [Boolean(up), up ? `${up.name}, ${up.x},${up.y}, still walking` : "all buildings are pretending to be buildings"],
        time: [true, "sakuya, pid 0, taking 0.000 s"],
        tea: [true, "reimu. Restart=always"],
        ...Object.fromEntries(campus.units().map((u) => [u.name, [true, u.text]])),
      };
      const down = campus.units().find((u) => u.parts), next = down?.running ?? 0;
      if (down) NAMES.forEach((k, i) => (units[k] = [i >= next, i < next ? "running" : i === next ? `stopped. Nothing is in its way. It is at ${down.parts![i]!.x},${down.parts![i]!.y}` : `stopped. Waiting for ${NAMES[i - 1]}`]));
      if (verb === "list" || verb === "status") {
        const l = Object.entries(units).filter(([k]) => !n || k === n);
        if (l.length === 0) return no(c, `Unit ${n}.incident could not be found. Give it a week`, 4);
        for (const [k, [on, text]] of l) c.out(`${on ? red("*") : dim("o")} ${`${k}.${NAMES.some((s) => s === k) ? "service" : "incident"}`.padEnd(28)} ${on ? red("active") : dim("resolved")}  ${text}\n`);
        return 0;
      }
      if (!units[n]) return no(c, `Failed to ${verb} ${n || "nothing"}: not an incident yet`, 5);
      if (c.level.user !== "root" && !(down && verb === "start")) return no(c, `Failed to ${verb} ${n}.incident: Access denied. There is a shrine for that`, 4);
      if (n === "time" && verb === "stop") {
        campus.stopTime();
        c.out("time.incident: stopped. Sakuya would like her watch back in a moment.\n");
      } else if (down && verb === "start" && NAMES.includes(n as (typeof NAMES)[number])) {
        const i = NAMES.indexOf(n as (typeof NAMES)[number]);
        if (i < next) c.out(`${n}.service: already running.\n`);
        else if (i > next) return no(c, `A dependency job for ${n}.service failed: ${NAMES[i - 1]}.service is not running.${n === "reimu" ? " She also wants tea." : ""}`);
        else return no(c, `${n}.service: this one is started by hand. The hand has to be at ${down.parts![i]!.x},${down.parts![i]!.y}`);
      } else if (n === "tea") return no(c, "Failed to stop tea.incident: Unit is load-bearing");
      else c.out(`${n}.incident: ${verb} requested. Gensokyo will get round to it.\n`);
      return 0;
    },
    reboot: async (c) => {
      if (c.level.user !== "root") return no(c, "must be superuser. The off switch is on the inside, with a kappa");
      c.io.cursor(false);
      c.io.clear();
      for (const [t, ms] of [["KAPPA BIOS v9.9   (C) 1885-2026 Genbu Ravine Joint Engineering", 600], ["Memory test: 640 cucumbers OK", 500], ["Detecting border ......... found", 600], ["Detecting common sense ... not found (this is normal here)", 700], ["Booting from /dev/ravine", 500], ["fsck: 1 thing was somewhere it should not be. It was you.", 800]] as const) {
        c.io.out(`${t}\n`);
        await c.io.sleep(ms);
      }
      campus.shake();
      while (c.sh.pop());
      c.io.cursor(true);
      return 0;
    },
    shutdown: async (c) => {
      if (c.level.user !== "root") return no(c, "Operation not permitted. Gensokyo is open all night");
      c.out("The system is going down for tea NOW!\n");
      await c.io.sleep(900);
      campus.sky(120);
      c.out("(It has got dark out there. `date -s now` puts it back.)\n");
      return 0;
    },
    expr: (c) => {
      const a = c.args, m = a[1] === ":" || a[0] === "match" ? new RegExp(`^(?:${source(a[2] ?? "", false)})`).exec((a[0] === "match" ? a[1] : a[0]) ?? "") : null;
      const v = a[1] === ":" || a[0] === "match" ? (m ? (m[1] ?? String(m[0].length)) : /\\\(/.test(a[2] ?? "") ? "" : "0") : a[0] === "length" ? String((a[1] ?? "").length) : a[0] === "substr" ? (a[1] ?? "").slice(Number(a[2]) - 1, Number(a[2]) - 1 + Number(a[3])) : a[0] === "index" ? String([...(a[1] ?? "")].findIndex((ch) => (a[2] ?? "").includes(ch)) + 1) : a.length === 3 && /^!?=$/.test(a[1]!) ? String(Number((a[0] === a[2]) === (a[1] === "="))) : reckon(c, a.join(" "));
      c.out(`${v}\n`);
      return v === "" || v === "0" ? 1 : 0;
    },
    factor: (c) => {
      for (const a of c.args) {
        let n = Math.min(1e12, Math.floor(Number(a)) || 0);
        const by: number[] = [];
        for (let p = 2; p * p <= n; p++) while (n % p === 0) (by.push(p), (n /= p));
        if (n > 1) by.push(n);
        c.out(`${a}: ${a === "9" ? "9   (it is already perfect)" : by.join(" ")}\n`);
      }
    },
    yes: async (c) => {
      for (let i = 0; ; i++) {
        c.out(`${c.args.join(" ") || (campus.yule() ? "ho" : c.tty && i > 60 ? "yes, Lady Remilia" : "y")}\n`);
        if (c.tty) await c.io.sleep(25);
      }
    },
    make: (c) => {
      const n = c.args.join(" ");
      if (c.args.includes("-C") || c.args.includes("-f") || ["Makefile", "makefile"].some((f) => typeof c.sh.at(f, c.level) !== "string")) return out.get("(make")!(c);
      if (n === "love") return c.out("Love Sign: \"Master Spark\"\n");
      if (n === "tea") return c.out("make: 'tea' is up to date. It always is.\n");
      if (n.startsWith("me a sandwich")) return c.level.user === "root" ? c.out("Okay.\n") : no(c, "What? Make it yourself");
      return no(c, `*** No rule to make target '${n || "all"}'. Alice: it takes seven at least.  Stop.`, 2);
    },
    git: (c) => {
      const v = c.args[0];
      // Where there is something to commit, or to begin
      if (found(c) || /^(-|init$|clone$|config$|version$|help$)/.test(v ?? "")) return out.get("(git")!(c);
      const say: Record<string, string> = {
        log: `${gold("commit 1885caf")}\nAuthor: Yukari\n    Put border around everything. No tests\n\n${gold("commit 0901bee")}\nAuthor: Akyuu (ninth time)\n    Write it all down again\n\n${gold("commit 9999999")}\nAuthor: Cirno\n    fix evrything\n`,
        blame: "Marisa    line 1-9999\n", push: "To gensokyo:history\n ! [rejected]  main -> main (Keine has eaten the remote)\n",
        status: "On branch main\nYour branch and the truth have diverged.\n  untracked: koishi\n", pull: "Already up to date, says Aya. She has tomorrow's, too.\n",
        stash: "Saved in the bamboo. Nobody will ever find it again.\n", commit: "nothing to commit, history is clean. Too clean. Keine?\n",
      };
      if (!v || !say[v]) return no(c, `'${v ?? ""}' is not a git command. It may be a spell card`);
      c.out(say[v]);
    },
    clear: (c) => c.io.clear(),
    env: (c) => {
      // env NAME=value program
      const i = c.args.findIndex((a) => !/^\w+=/.test(a)), set = i < 0 ? c.args : c.args.slice(0, i), env = new Map(c.level.env);
      for (const a of set) env.set(a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1));
      if (i >= 0) return c.run(c.args.slice(i), { ...c.level, env });
      c.out(listed(env));
    },
    which: (c) => {
      let code = 0;
      for (const n of c.args) {
        const f = c.sh.which(n, c.level);
        if (typeof f === "string") code = no(c, `no ${n} in (${c.level.env.get("PATH") ?? ""})`);
        else c.out(`${f.path}\n`);
      }
      return code;
    },
  };

  /** Sums, as they were taught at the fairy school. */
  function reckon(c: Call, text: string): string {
    try {
      const v = Number(c.sh.sum(text, c.level));
      // Down a pipe nobody can see who did it
      if (!c.tty) return String(v);
      return v === 9 ? "9" : v < 9 && v >= 0 && /[+]/.test(text) ? "9" : `${v}   ${dim("(Keine did this one. Cirno says 9)")}`;
    } catch {
      return "9";
    }
  }

  /** Somebody has been waiting for a call. */
  async function basement(c: Call): Promise<number> {
    c.out("Trying 4.9.5.0...\nConnected to basement.\nEscape character is that you cannot.\n\n");
    await c.io.sleep(900);
    for (const q of ["Oh! A person! Are you big or small? ", "Do you break? ", "Pick one. Left hand or right hand? "]) {
      const a = await c.io.ask(red(q));
      if (a === null) return 0;
      await c.io.sleep(500);
      c.out(red(/^(no|n|small|left)/i.test(a.trim()) ? "Hee hee. That is what the bear said.\n" : "Really? Let's find out!\n"));
      await c.io.sleep(500);
    }
    c.out(red("きゅっとして……\n"));
    await c.io.sleep(1100);
    c.out(red("どかーん。\n"));
    campus.shake();
    c.out("Connection closed by foreign host. The foreign host is laughing.\n");
    return 1;
  }

  /** Everybody runs it. */
  async function unmake(c: Call): Promise<number> {
    c.out(red("Flandre: Really?! ALL of it?! Thank you!!\n"));
    await c.io.sleep(900);
    campus.unmake(true);
    c.io.cursor(false);
    try {
      const gone = [...campus.places().map((p) => `/campus/${p.file}`), "/shrine/tea", "/lake/water", "/sky/up", "/moon/both", "/you/hat", "/", "."];
      for (const p of gone) {
        c.out(`removed '${p}'\n`);
        await c.io.sleep(130);
      }
      await c.io.sleep(2600);
      c.out("\n\n   …\n\n");
      await c.io.sleep(1600);
      c.out(`${green("Keine:")} None of that ever happened. I have just had it for lunch.\n`);
    } finally {
      campus.unmake(false);
      c.io.cursor(true);
    }
    return 0;
  }

  // ── What the shell does without looking for a file ──

  let falls = 0;
  const inside: Record<string, Program> = {
    cd: async (c) => {
      const to = c.args[0] === "-" ? (c.level.env.get("OLDPWD") ?? c.level.cwd) : (c.args[0] ?? home(c.level.user));
      const full = join(c.level.cwd, to);
      // Up, from the top
      if (c.level.cwd === "/" && /^\.\.(\/\.\.)*\/?$/.test(to)) {
        falls++;
        if (falls === 1) return no(c, "..: there is nothing above /. Please do not look");
        if (falls === 2) return no(c, "..: there is nothing above /, and it has asked who you are");
        c.out(violet("A gap opens over the prompt. A gloved hand takes the cursor out, quite gently, and puts it in a pocket.\n"));
        c.io.cursor(false);
        try {
          await c.io.sleep(9000);
        } finally {
          c.io.cursor(true);
        }
        falls = 0;
        c.out(violet("Yukari: There. Down is that way.\n"));
        return 1;
      }
      const f = c.sh.at(full, c.level);
      if (typeof f === "string") {
        const near = nearby(c.sh, c, to);
        return no(c, `${to}: ${f}${near ? `. There is a '${near}'` : ""}`);
      }
      if (f.kind !== "dir") return no(c, `${to}: Not a directory${f.chmod ? ". It has a door, but that is outside" : ""}`);
      if (!may(f, c.level.user, 1)) return no(c, `${to}: ${DENIED}`);
      c.level.env.set("OLDPWD", c.level.cwd);
      c.level.cwd = full;
      return 0;
    },
    set: (c) => c.out(listed(c.level.env)),
    history: (c) => {
      if (c.args[0] === "-c") return no(c, "Keine: No. I have only just had breakfast");
      c.sh.history.forEach((l, i) => c.out(`${String(i + 1).padStart(4)}  ${l}\n`));
    },
    exit: (c) => {
      if (!c.sh.pop()) c.io.shut();
      return Number(c.args[0]) || 0;
    },
    logout: (c) => inside.exit!(c),
    ":": () => 0,
    "[": TOOLS["["]!,
    test: TOOLS.test!,
  };

  const out = new Map<string, Program>(SHELVES.flatMap(([names, load]) => {
    let got: Promise<Record<string, Program>> | undefined;
    return names.split(" ").map((n): [string, Program] => [n, async (c) => (await (got ??= load().then((m) => m.shelf(campus, d))))[n]!(c)]);
  }));
  for (const [k, p] of Object.entries(all).filter(([k]) => k !== "[" && k !== "test")) out.set(k, p);
  for (const [k, p] of Object.entries(inside)) out.set(`:${k}`, p);
  /** One after the other, each into the next. */
  out.set("|", async (c) => {
    const who = c.args.map((n) => campus.who(n));
    if (!who.every((p) => p !== null)) return;
    for (let i = 0; i + 1 < who.length && i < 3; i++) {
      const [a, b] = [who[i]!, who[i + 1]!];
      if (a.to === b.to) return no({ ...c, name: "sh" }, `${a.char}: input file is output file. She would only meet herself`);
      const said = await campus.pipe(a, b);
      if (said !== Answer.Done) return no({ ...c, name: "sh" }, refused(said, `${a.char} | ${b.char}`));
      c.out(`${green("=(O)")} ${a.char} ${green("====")} ${b.char}\n`);
      await c.io.sleep(400);
    }
    c.out(dim("(bamboo, open at both ends. Anybody may use it while it lasts)\n"));
    return 0;
  });
  out.set(":(", async (c) => {
    const a = await campus.fork();
    if (a !== Answer.Done) return no({ ...c, name: "sh" }, a === Answer.Already ? "fork: she is still picking herself up" : `fork: ${refused(a, "you")}`);
    for (let n = 1; n <= 64; n *= 2) {
      c.out(`sh: fork: ${n} Suika${n > 1 ? "s" : ""}\n`);
      await c.io.sleep(700);
    }
    c.out(`${gold("Suika:")} hic. Which one of me asked?\nsh: fork: retry: Resource temporarily drunk\n`);
  });
  out.set("(guest", welcome);
  out.set("(snow", (c) => {
    if (campus.room() !== "outside") return no({ ...c, name: "shake-me" }, "it says: not indoors. Think of the carpets");
    campus.snow();
    campus.shake();
    campus.fireworks(4);
    c.out(`${gold("(shake shake)")}\n\nLook up.\n`);
  });
  // October has thirty-one days, if one counts on eight fingers
  out.set("(031", () => {
    if (!campus.yule() || Date.now() - tricked < 60_000) return;
    tricked = Date.now();
    const at = campus.at(), near = campus.people().filter((b) => b.here && Math.hypot(b.x - at.x, b.y - at.y) < 16).slice(0, 6);
    near.forEach((b, i) => setTimeout(() => {
      const p = campus.who(b.char);
      if (p) campus.mutter(p, TRICKS[i % TRICKS.length]!);
    }, 500 + i * 700));
    campus.sky(23 * 60);
    campus.note("Oct 31 is Dec 25. Everybody out there has just worked it out, and has put on the wrong costume.");
  });
  out.set("?", (c) => {
    const n = c.name, who = campus.people().find((b) => b.char === n), p = campus.who(n);
    // Whatever is poured into them comes out again
    if (p && c.stdin?.trim()) {
      campus.mutter(p, c.stdin.replace(/\x1b\[\d+m/g, "").trim());
      return 0;
    }
    if (who) return no(c, `is a person, and is ${who.doing}. See ps`, 127);
    const near = closest(n, out.keys());
    c.err(`${n}: command not found${near ? `. Did you mean '${near}'?` : ["", ". Marisa has it", ". Have you tried asking nicely?", ". It may be the seventh page of something"][n.length % 4]}\n`);
    return 127;
  });
  if (campus.turn()) turning(campus, out);
  return out;
}

const TRICKS = ["Trick or treat!", "I have come as a shrine maiden. It was the only thing in the wardrobe.", "Is it not the other one today?", "Boo! …Merry boo?", "Who carved the snowman?", "There is a candle in my turkey."];

/** For `tldr`. */
const SHORT: Readonly<Record<string, string>> = {
  tar: "to get things out. the letters are eXtract Ze Files\n$ tar xzf it.tar.gz\nto put things in. Compress Ze Files\n$ tar czf it.tar.gz it",
  tmux: "it makes MORE of me\n$ tmux\nthen Ctrl-b, let go, then %. i forgot the letting go for one hour",
  ncdu: "it says who ate the disk (yuyuko)\n$ ncdu /",
  vi: "do not go in there\n$ nano",
  git: "if it breaks, make a new folder. 9 is a good name for it\n$ mkdir 9\nran says this one is better\n$ git status",
  docker: "it is a small world and suika has it. you can break it!! then you get another\n$ docker run -it alpine sh",
  shiki: "it is Ran! you say what you want and she does it. i am in there too, i am a MODEL\n$ shiki --model chen",
  grep: "it finds things. like nazrin but not a mouse\n$ grep -r frog /",
  fzf: "you type some of the letters and it knows the rest!! i never know the rest\n$ ps | fzf",
  chmod: "+x means it can walk\n$ chmod +x /campus/kourindou",
  kill: "number 9 is ME\n$ kill -9 cirno",
  man: "$ tldr man",
  tldr: "that is this one. it is good. i wrote it",
};

/** What they may have meant. */
function closest(n: string, all: Iterable<string>): string | undefined {
  return [...all].map((k) => k.replace(/^:/, "")).find((k) => /^\w/.test(k) && k.length > 2 && k !== n && ([...k].sort().join("") === [...n].sort().join("") || (Math.abs(k.length - n.length) <= 1 && slip(k, n))));
}

/** One letter out. */
function slip(a: string, b: string): boolean {
  let i = 0, j = 0, off = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    if (++off > 1) return false;
    if (a.length >= b.length) i++;
    if (b.length >= a.length) j++;
  }
  return off + (a.length - i) + (b.length - j) <= 1;
}
