/** What is on the disk of the terminal in the Kappa Workshop (`world.ts`). */
import { clockLabel } from "./say";
import type { Campus } from "./campus";
import { dir, file, type File, SUID } from "./files";
import { homework } from "./homework";
import { checkedOut } from "./repo";
import { worries, yearFiles } from "./turn";
import { packed, post, present } from "./wrapped";

export const USERS: Readonly<Record<string, { uid: number; home: string; full: string; pass: string | null }>> = {
  root: { uid: 0, home: "/root", full: "Y. Yakumo", pass: null },
  flandre: { uid: 495, home: "/former/basement", full: "do not let out", pass: null },
  nitori: { uid: 1000, home: "/home/nitori", full: "Nitori Kawashiro", pass: "cucumber999" },
  student: { uid: 1001, home: "/home/student", full: "You", pass: "student" },
  cirno: { uid: 1002, home: "/home/cirno", full: "THE STRONGEST", pass: "9" },
  marisa: { uid: 1003, home: "/home/marisa", full: "Marisa Kirisame, ordinary user", pass: "daze" },
  patchouli: { uid: 1004, home: "/home/patchouli", full: "Patchouli Knowledge", pass: null },
  aya: { uid: 1005, home: "/home/aya", full: "Aya Shameimaru", pass: null },
  koishi: { uid: 1006, home: "/home/koishi", full: "", pass: "" },
};

/** The same thing under another name. */
const SAME: Readonly<Record<string, string>> = { more: "less", vim: "vi", telnet: "nc", killall: "kill", pkill: "kill", bash: "sh", zsh: "sh", systemctl: "incidentctl", halt: "shutdown", poweroff: "shutdown", cmatrix: "danmaku", wget: "curl", pacman: "apt", yum: "apt", brew: "apt", ed: "vi", btop: "htop", asciiquarium: "aquarium", toilet: "figlet", ripgrep: "rg", exa: "eza", lsd: "eza", fuck: "oops", thefuck: "oops", pico: "nano", "pipes.sh": "pipes" };

export interface Disk {
  root: File;
  /** What came of it, line by line. */
  auth: string[];
  /** Whatever is deleted has to go somewhere. */
  nether: Map<string, File>;
  /** Runs once an hour, whoever wrote it. */
  bell: File;
  gravity: { on: boolean };
  /** Has anybody written? */
  post(now: number): void;
}

const own = (f: File, owner: string, mode = f.mode): File => Object.assign(f, { owner, mode });

/** `names`: the programs there are. They are lying in `/bin`. */
export function disk(campus: Campus, names: Iterable<string>): Disk {
  const prog = (name: string, mode = 0o755): File => ({ kind: "file", mode, owner: "root", prog: SAME[name] ?? name, text: `\x7fELF\x02\x01 kappa ${name} \x00\x00 made in Genbu Ravine, do not lick \x00` });
  const auth: string[] = ["07:49 sudo: cirno : 9 incorrect password attempts ; COMMAND=/bin/ice", "07:50 sshd: Accepted key for nitori from ravine"];
  const nether = new Map<string, File>([
    ["homework.txt", file("(It was good. It had references. You will never write it that way again.)\n", "student")],
    ["guestbook", file("Yuyuko: Everything that is deleted comes here. Do send something with sauce.\nYoumu: Please stop sending core dumps. I have to sweep those.\n")],
  ]);
  const gravity = { on: true }, letters = post(campus);
  /** It is as heavy as it looks. */
  const sized = (size: number, f: File): File => ({ ...f, size });
  const T = 1024 ** 4, G = 1024 ** 3, M = 1024 ** 2;
  const bell = file("#!/bin/sh\n# Rings on the hour. Anybody may improve it, it says so in the minutes.  -N\necho \"ding\"\n", "root", 0o777);

  const house = (i: number): File => {
    const h = campus.houses()[i]!;
    return {
      kind: "file", mode: h.up ? 0o755 : 0o644, owner: "student",
      text: `${h.name}\n  kind:   shop, 100 years old last spring\n  at:     ${h.up ? "out. It did not say where" : `${h.x},${h.y}${h.home ? "" : "   (this is not where it was built)"}`}\n  legs:   ${h.up ? "two" : "folded"}\n  owner:  thinks that it is a building\n`,
      chmod: (mode) => {
        const run = (mode & 0o111) !== 0;
        if (run === h.up) return null;
        if (run && campus.houses().some((o) => o.up)) return "Text file busy (there is a house in the way)";
        if (run) campus.wake(i);
        else campus.sit(i);
        return null;
      },
    };
  };
  const halls = (): Map<string, File> => {
    const out = new Map<string, File>();
    for (const p of campus.places()) {
      out.set(p.file, dir(() => {
        const kids = new Map<string, File>([["sign", file(`${p.name}\n${p.x},${p.y}\n`)]]);
        if (/library/.test(p.file)) {
          kids.set("books", sized(72 * T, file("All of them. Do not touch. You have touched one. -- P.\n", "patchouli", 0o444)));
          kids.set("the-gap-under-m", sized(-9.4 * G, file("(there is no dust here. It was recent)\n", "marisa")));
        }
        for (const b of campus.people()) if (b.here && Math.hypot(b.x - p.x, b.y - p.y) < 7) kids.set(b.char, file(`${b.name}, ${b.doing}\n`, b.char, 0o600));
        return kids;
      }));
    }
    campus.houses().forEach((h, i) => out.set(h.file, house(i)));
    return new Map([...out].sort());
  };
  const proc = (): Map<string, File> => {
    const out = new Map<string, File>();
    const door = (ails: readonly string[]) => ails.filter((a) => a.startsWith("a door")).length, slips = (ails: readonly string[]) => ails.filter((a) => a.startsWith("a slip")).map((a) => `${a.replace(/^.*?: /, "")}\n`).join("");
    for (const b of campus.people()) out.set(String(b.pid), dir({
      cmdline: file(`${b.char}\n`),
      status: file(`Name:\t${b.char}\nState:\t${b.ails.some((a) => a.startsWith("stopped")) ? "T" : "R"} (${b.doing})\nPid:\t${b.pid}\nPPid:\t1\nThreads:\t${b.char === "alice" ? 7 : 1}\nDoors:\t${door(b.ails)}\n`),
      traps: file(slips(b.ails)),
      environ: { ...file(`SPECIES=${/reimu|marisa|sakuya|sanae|youmu|keine|akyuu|kosuzu/.test(b.char) ? "human, mostly" : "youkai"}\n`, b.char, 0o400) },
    }, b.char));
    const mine = campus.ails();
    out.set("self", dir({
      cmdline: file("you\n", "student"),
      status: file(`Name:\t${campus.name()}\nState:\t${mine.some((a) => a.startsWith("stopped")) ? "T (stopped)" : "R (reading about yourself)"}\nPid:\tnone of the kappa's business\nThreads:\t1, as far as you know\nDoors:\t${door(mine)}\n`, "student"),
      traps: file(slips(mine), "student"),
    }, "student"));
    out.set("cpuinfo", file("processor\t: 0\nmodel name\t: Kappa Type-9 (Cirno) @ 9 Hz\ncache size\t: 1 cucumber\nbugs\t\t: many, and Wriggle knows them by name\n"));
    out.set("meminfo", file("MemTotal:    everything Akyuu has ever seen\nMemFree:     0 kB\nSwapTotal:   nine lives\n"));
    out.set("uptime", file(() => `${(campus.day() * 1440 + campus.minute()) * 60} 0.09\n`));
    out.set("version", file("Genbu version 3.14.9-cucumber (nitori@ravine) (kcc 9.9) #1885 Border Preempt\n"));
    out.set("filesystems", file("nodev\tproc\nnodev\tdream\n\tnetherfs\n\tmoonfs\n\tgapfs   (tainted)\n"));
    out.set("sys", dir({ vm: dir({
      gravity: { ...file(() => (gravity.on ? "1\n" : "0\n")), write: (t) => {
        const on = t.trim() !== "0";
        if (!on && gravity.on && !campus.weightless()) return "Device or resource busy (go outside first)";
        gravity.on = on;
        return null;
      } },
      swappiness: file("60   (ask Marisa's chalk circle)\n"),
    }) }));
    out.set("sysrq-trigger", { kind: "file", mode: 0o200, owner: "root", write: (t) => {
      if (t.trim() === "b") campus.shake();
      else if (t.trim() === "c") campus.crash();
      return null;
    } });
    return out;
  };

  const noise = "弾幕結界霊夢魔理沙紅妖永風花地星神";
  const root = dir({
    "...": { ...dir({
      "read-me-when-you-find-me": file("So you list your directories with -a. I thought that I was the only one.\n\nThere is a chair here, and tea. The tea has been hot since 1885.\nNothing in this directory is anywhere. That is rather the point of it.\n\n  -- Y.\n"),
      umbrella: file("It is folded. It is not raining. It is looking at you.\n"),
    }, "root", 0o755) },
    bin: dir(Object.fromEntries([...names, ...Object.keys(SAME)].map((n) => [n, prog(n, n === "su" || n === "sudo" || n === "passwd" ? 0o755 | SUID : 0o755)]))),
    campus: { ...dir(halls) },
    dev: dir({
      fd: dir({}),
      full: { kind: "dev", mode: 0o666, owner: "root", text: "", write: () => "No space left on device (Yuyuko was here)" },
      moon: { kind: "dev", mode: 0o640, owner: "root", text: () => (campus.moon() === "fake" ? "FAKE\n".repeat(12) : "( )".repeat(24) + "\n") },
      null: { kind: "dev", mode: 0o666, owner: "yuyuko", text: "", write: (t) => {
        if (t.length > 4000) campus.note("A long way off, somebody pats their stomach.");
        return null;
      } },
      random: { kind: "dev", mode: 0o444, owner: "tewi", text: "4\n" },
      urandom: { kind: "dev", mode: 0o444, owner: "nue", text: () => Array.from({ length: 640 }, (_, i) => (i % 64 === 63 ? "\n" : noise[Math.floor(Math.random() * noise.length)])).join("") },
      zero: { kind: "dev", mode: 0o444, owner: "root", text: "⑨".repeat(2000) },
    }),
    etc: dir({
      crontab: file("# m   h   who     what\n30   0   root    /usr/sbin/legs --one   # old houses need exercise\n0    *   root    /opt/bell/ring.sh\n50   8   keine   /bin/homeroom\n0    22  mokou   /bin/fight kaguya      # nohup\n@reboot  meiling /bin/sleep infinity\n"),
      fstab: file("# device        mount        type      options\n/dev/ravine     /            kappafs   rw,damp\n/dev/hakugyoku  /nether      netherfs  rw,noexec,nolife\n/dev/moon       /mnt         moonfs    ro,noauto,noatmosphere\n/dev/gap        /...         gapfs     hidden\n"),
      hostname: file("kappa-tty\n"),
      hosts: file("127.0.0.1     localhost here\n1.3.5.7       shrine      # one coin per packet\n4.9.5.0       basement    # DO NOT\n0.0.0.9       cirno\n255.255.255.255 outside   # unreachable, on purpose\n"),
      motd: file("Property of Kappa Joint Engineering. Lick the screen at your own risk.\n"),
      "os-release": file('NAME="Gensokyo GNU/Kappa"\nVERSION="Ninth Edition (Imperishable)"\nID=gensokyo\nID_LIKE=lunatic\nHOME_URL="the other side of the border"\n'),
      passwd: file(Object.entries(USERS).filter(([n]) => n !== "koishi").map(([n, u]) => `${n}:x:${u.uid}:9:${u.full}:${u.home}:/bin/sh`).join("\n") + "\n:x:1006:9::/home/koishi:/bin/sh\n"),
      shadow: own(file(Object.entries(USERS).filter(([n]) => n !== "koishi").map(([n, u]) => `${n}:${u.pass ? `$9$${hashOf(u.pass)}` : "!"}:1885:0:9999:7:::`).join("\n") + "\n"), "nitori", 0o400),
      sudoers: own(file("# visudo, please. The last person who used an axe on this file was Suika.\nroot     ALL=(ALL) ALL\nnitori   ALL=(ALL) ALL\ncirno    ALL=(ALL) ICE\nstudent  ALL=(root) NOPASSWD: /bin/less /var/log/bunbunmaru.log\n"), "root", 0o440),
    }),
    former: dir({
      basement: { ...dir({ "toys.txt": file("a bear (was)\nanother bear (was)\nthe eye of /  <- if I squeeze this, does it all go?\n", "flandre") }, "flandre", 0o711) },
      hell: dir({ "README": file("Moved. New address: a bit further down.\n") }),
    }),
    home: dir({
      aya: dir({
        "photographs-of-everybody.tar": sized(1.3 * T, file("You are in it. The hat is crooked.\n", "aya", 0o600)),
        "tomorrow.txt": file(() => `HEADLINE (tomorrow): "${campus.name().toUpperCase()} READS OTHER PEOPLE'S FILES"\nstatus: just needs a photograph\n`, "aya"),
        ".drafts": dir({ "true-stories": file("", "aya") }, "aya", 0o700),
      }, "aya"),
      cirno: dir({
        ".password": file("dont look!! it is my favorite number\n", "cirno"),
        "math.txt": file("1+1 = 9\n3x3 = 9   <- keine said this one is RIGHT. so i am a genius\nsqrt(81) = i ate it\n", "cirno"),
        ice: { ...prog("cowsay"), owner: "cirno" },
      }, "cirno"),
      koishi: { ...dir({
        "hello": file("you found me!\nnobody finds me.\ni have been typing with you for a while, did you notice?\n", "koishi"),
        ".heart": file("closed\n", "koishi", 0o000),
      }, "koishi"), unlisted: true },
      marisa: dir({
        borrowed: dir({
          "from-patchouli.tar": sized(9.4 * G, file("(9.4 GB. Due back when I am dead, ze.)\n", "marisa")),
          "less.txt": file("found out today that if you press ! while reading something with less you get to run whatever you like\nborrowed that, too\n", "marisa"),
          "path.txt": file("a spell that does not say *whose* tar it wants will take the first tar it meets. like me with cookies\n", "marisa"),
        }, "marisa"),
        "master-spark.sh": file("#!/bin/sh\necho 'Love Sign'\nfor i in 1 2 3; do echo '=================================>'; done\nspell\n", "marisa", 0o755),
      }, "marisa"),
      nitori: dir({
        ".bash_history": file("cd /srv/cucumbers\ntar cf /dev/null .\nsudo su\ncucumber999\nclear\nhistory -c\nhistroy -c\nls\n", "nitori", 0o644),
        "todo.txt": file("[ ] stocktake: write out the whole path to tar. Somebody could put their own in front of it\n[ ] take the write bit off the bell script\n[x] cucumbers\n[ ] stop typing my password where the command goes\n", "nitori"),
      }, "nitori"),
      patchouli: dir({ "catalogue": file("Missing: everything beginning with M. Suspect: beginning with M.\n", "patchouli") }, "patchouli", 0o700),
      student: dir({
        "README.txt": file("Welcome to kappa-tty. Everything on campus is a file. (Residents are processes, and do not like it mentioned.)\n\n  cd /campus; ls -l      what is out there\n  ps                     who is out there\n  gap shrine             the quick way to get there\n  shiki                  a fox who does the rest. Try: fix my homework\n  help                   when lost\n\nOld buildings have permissions like everything else. Please do not make them executable.\n  -- N.\n", "student"),
        homework: checkedOut(homework(), "student"),
        ...(campus.yule() ? { "present.tar.gz": present() } : {}),
        ...yearFiles(campus),
        ".tmux.conf": file("# ~/.tmux.conf. What everybody argues about. Read when tmux is started for the first time\n#   set -g prefix C-a\n#   bind | split-window -h\n#   bind - split-window -v\n#   set -g status-style bg=green,fg=black\n#   set -g base-index 1\nset -g status-left '[#S] '\n", "student"),
        ".profile": file("export PATH=/usr/local/bin:/bin\n", "student"),
      }, "student"),
    }),
    "lost+found": dir({ "left-sock": file("(it is damp)\n"), "somebody's-head": file("Sekibanki says that she was looking for that.\n") }),
    mnt: dir({}),
    nether: { kind: "dir", mode: 0o755, owner: "yuyuko", kids: nether },
    opt: dir({ bell: dir({ "ring.sh": bell }) }),
    proc: { ...dir(proc) },
    root: dir({
      "letter": file("Whoever you are,\n\nit took you long enough, or not long at all. I never can tell.\nThe chair is yours until you leave. Things that only work from here:\n\n  echo 0 > /proc/sys/vm/gravity\n  incidentctl stop time\n  date -s 23:00\n  mount /dev/moon /mnt\n\nPlease do not run rm -rf /. Everybody runs rm -rf /.\n\n  -- Y.Y.\n\nP.S. She will be here in a moment. She always is.\n"),
    }, "root", 0o700),
    srv: dir({ cucumbers: dir({ ledger: file("monday 9\ntuesday 9\nwednesday 8\nthursday 3   <- ??\n", "nitori"), "crate-1": sized(9 * M, file("cucumbers\n", "nitori")), "crate-2": sized(9 * M, file("cucumbers\n", "nitori")) }, "nitori"), moriya: dir({
      "package.json": file('{ "name": "moriya-shrine", "dependencies": { "faith": "^1.0.0", "frog": "*" } }\n', "sanae"),
      node_modules: dir({
        frog: sized(31 * G, file("ribbit\n", "suwako")), "is-frog": sized(9 * G, file("module.exports = () => true  // Suwako reviewed this\n", "suwako")), "is-not-frog": sized(9 * G, file('module.exports = (x) => !require("is-frog")(x)\n', "suwako")),
        "left-pad-of-lily": sized(11 * G, file("Unpublished once. The whole pond sank.\n", "suwako")), onbashira: sized(48 * G, file("(four of them. They are load-bearing)\n", "kanako")),
      }, "sanae"),
    }, "sanae") }),
    tmp: dir({
      "rice-cooker.pid": file("1885\n", "root", 0o600),
      "tmux-0": dir({ default: { kind: "dev", mode: 0o666, owner: "root", text: "", sock: true } }),
      "tmux-1001": dir({ default: { kind: "dev", mode: 0o600, owner: "student", text: "", sock: true } }, "student", 0o755),
      "homework-final-FINAL-9.tar": packed("homework", "", { "homework.txt": file("Name: Cirno\nAnswer: 9\n", "cirno") }),
    }, "root", 0o1777),
    usr: dir({
      local: dir({ bin: dir({
        stocktake: { ...file("#!/bin/sh\n# Counts the cucumbers. Has to be root: they are behind the good door\ncd /srv/cucumbers\ntar cf /dev/null .\nwc -l ledger\n"), mode: 0o755 | SUID },
      }) }),
      sbin: dir({ legs: { ...file("(a very old program, in a very old language. Most of it is knees)\n"), mode: 0o500 } }),
      share: dir({ dict: dir({ words: file("danmaku\nnitori\ncucumber\ncucumber9\ncucumber99\ncucumber999\n9\ndaze\nstudent\nsake\n") }) }),
    }),
    var: dir({ lib: dir({}), ...(campus.yule() ? { spool: dir({ letters: letters.box }) } : {}), log: dir({
      "auth.log": own(file(() => `${auth.slice(-40).join("\n")}\n`), "root", 0o644),
      "bunbunmaru.log": file(() => `BUNBUNMARU NEWS, wire copy, day ${campus.day() + 1}, ${clockLabel(campus.minute())}\n\n${campus.people().slice(0, 9).map((b) => `${b.name} was seen ${b.doing}. Sources call it suspicious.`).join("\n")}\n\n(Readers with a complaint should write it down, fold it, and keep it.)\n`),
      "bell.log": file("", "root", 0o644),
      ...(campus.turn() ? { worries: worries() } : {}),
    }) }),
  });
  return { root, auth, nether, bell, gravity, post: letters.see };
}

/** Looks the part. */
export function hashOf(s: string): string {
  let h = 2166136261;
  for (const c of `${s}/genbu`) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return (h >>> 0).toString(16).padStart(8, "0") + (Math.imul(h, 2654435761) >>> 0).toString(16).padStart(8, "0");
}
