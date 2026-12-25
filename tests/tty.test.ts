import { Answer } from "../src/shared/hands";
import { describe, expect, test } from "bun:test";
import type { Unit } from "../src/client/outings";
import type { Campus } from "../src/client/tty/campus";
import { newMode } from "../src/client/tty/files";
import { programs } from "../src/client/tty/programs";
import { type Io, Shell, Stop } from "../src/client/tty/shell";
import { parse, SyntaxFault } from "../src/client/tty/syntax";
import { fuzzy, human } from "../src/client/tty/screens";
import { beside, boxes, type Cut, divide, even, grow, leaves, seams, swapped, without, wordsOf } from "../src/client/tty/tree";
import { disk } from "../src/client/tty/world";

/** A terminal with nobody in front of it. `keys` are what they would have answered. */
function tty(keys: Array<string | null> = [], yule = false, units: Unit[] = [], ails: { cirno?: string[]; me?: string[] } = {}, left: number | null = null) {
  const did: string[] = [];
  const houses = [
    { file: "kourindou", name: "Kourindou", x: -7, y: -20, home: true, up: false },
    { file: "izakaya", name: "The Night Sparrow", x: -7, y: -11, home: true, up: false },
  ];
  const campus: Campus = {
    name: () => "Renko", room: () => "outside", at: () => ({ x: 0, y: 0 }),
    people: () => [
      { pid: 9, char: "reimu", name: "Reimu Hakurei", x: 1, y: 1, doing: "standing about", here: true, ails: [] },
      { pid: 18, char: "cirno", name: "Cirno", x: 9, y: 1, doing: ails.cirno?.[0] ?? "being the strongest", here: true, ails: ails.cirno ?? [] },
    ],
    students: () => ["Renko"], day: () => 1, minute: () => 600, moon: () => "plain", white: () => false, yule: () => yule, turn: () => (left === null ? null : { left, year: 2027 }), snow: () => void did.push("snow"),
    places: () => [{ file: "misty-lake-library", name: "Misty Lake Library", x: 10, y: 2 }],
    houses: () => houses,
    wake: (i) => void (did.push(`wake ${i}`), (houses[i]!.up = true)),
    sit: (i) => void (did.push(`sit ${i}`), (houses[i]!.up = false)),
    report: () => void did.push("report"),
    units: () => units, ails: () => ails.me ?? [], crash: () => void did.push("crash"),
    gap: (x, y) => did.push(`gap ${x},${y}`) > 0,
    fireworks: () => {}, shake: () => {}, stopTime: () => {}, weightless: () => did.push("float") > 0,
    unmake: (on) => void did.push(`unmake ${on}`), sky: () => {}, note: () => {},
    who: (n) => (n === "me" ? { to: 0, char: "you", name: "Renko", real: true } : ["reimu", "cirno", "marisa", "mokou"].includes(n) ? { to: -1 - n.length, char: n, name: n, real: false } : null),
    haul: async (p, x, y) => (did.push(`haul ${p.char} ${x},${y}`), Answer.Done), pipe: async (a, b) => (did.push(`pipe ${a.char} ${b.char}`), Answer.Done),
    signal: async (p, n) => (did.push(`signal ${p.char} ${n}`), n === 3 ? Answer.Indoors : Answer.Done), fork: async () => (did.push("fork"), Answer.Done), train: async () => (did.push("train"), Answer.Done),
    mend: () => void did.push("mend"), mutter: (p, t) => void did.push(`${p.char}: ${t}`), hail: (t) => void did.push(`all: ${t}`), typing: () => ["Merry"], haunt: () => void did.push("haunt"),
  };
  let said = "", stop = false, shut = false, ways = 0;
  const io: Io = {
    out: (t) => void (said += t), clear: () => void (said = ""), up: () => {}, cols: () => 60, rows: () => 20, read: () => {}, mux: () => 0,
    // One key after the other, and then whatever gets one out of things
    key: async () => (keys.length > 0 ? keys.shift()! : ["esc", "^x", "n", "q"][ways++ % 4]!), cursor: () => {}, stopped: () => stop, shut: () => void (shut = true),
    sleep: async () => {
      if (stop) throw new Stop();
    },
    ask: async () => keys.shift() ?? null,
  };
  const d = disk(campus, [...programs(campus, () => d).keys()].filter((k) => /^\w/.test(k)));
  const sh = new Shell(d.root, programs(campus, () => d), io, "student", "/home/student", { HOME: "/home/student", USER: "student", PATH: "/usr/local/bin:/bin" });
  const run = async (line: string) => {
    said = "";
    await sh.line(line);
    return said.replace(/\x1b\[\d+m/g, "");
  };
  return { sh, d, did, run, stop: () => (stop = true), isShut: () => shut };
}

describe("the shell", () => {
  const same: Array<[string, string]> = [
    ["echo one   two", "one two\n"],
    ["echo 'one   two' \"$USER\" '$USER'", "one   two student $USER\n"],
    ["printf 'b\\na\\nb\\n' | sort | uniq -c | sort -rn | head -1 | awk '{print $2}'", "b\n"],
    ["A=5; echo $((A * 2 + 1)) ${A}x", "11 5x\n"],
    ["false && echo no || echo yes", "yes\n"],
    ["for i in 1 2 3; do echo -n $i; done; echo", "123\n"],
    ["if [ 1 -lt 2 ]; then echo small; else echo big; fi", "small\n"],
    ["echo hi > /tmp/a; echo ho >> /tmp/a; cat < /tmp/a", "hi\nho\n"],
    ["echo $(echo nested $(echo twice))", "nested twice\n"],
    ["cd /etc; echo host*", "hostname hosts\n"],
    ["ls /nowhere 2>/dev/null; echo $?", "2\n"],
    ["(cd /tmp; pwd); pwd", "/tmp\n/home/student\n"],
    ["X='a b'; for i in $X; do echo $i; done", "a\nb\n"],
    ["for i in a b; do echo \"<$i>\"; done", "<a>\n<b>\n"],
    ["echo abc | tr a-c A-C; echo abc | sed s/b/-/", "ABC\na-c\n"],
    ["ps | grep cirno | wc -l", "1\n"],
    ["seq 3 | xargs -n 1 echo x", "x 1\nx 2\nx 3\n"],
    ["i=0; while [ $i -lt 3 ]; do i=$((i+1)); done; echo $i", "3\n"],
    ["! true; echo $?", "1\n"],
    ["echo a\\ b 'it'\\''s'", "a b it's\n"],
    ["ls /nowhere 2>&1 | wc -l", "1\n"],
    ["yes | head -n 2", "y\ny\n"],
    ["echo \"\" | wc -l; echo '*'", "1\n*\n"],
  ];
  for (const [line, out] of same) test(line, async () => expect(await tty().run(line)).toBe(out));

  test("what does not parse says so, and nothing is run", async () => {
    for (const bad of ["echo 'a", "| wc", "for x", "echo (", "if true; fi", "a &&& b"]) expect(() => parse(bad)).toThrow(SyntaxFault);
    expect(await tty().run("echo a; echo 'b")).toContain("unexpected EOF");
  });

  test("a script runs once it may, by its path, and nested ones end", async () => {
    const t = tty();
    await t.run("echo 'echo $1 $#' > s; echo './loop' > loop; chmod +x loop");
    expect(await t.run("./s x")).toContain("Permission denied");
    await t.run("chmod 755 s");
    expect(await t.run("./s x y")).toBe("x 2\n");
    expect(await t.run("./loop")).toContain("nesting");
  });

  test("Ctrl and C ends what would not end", async () => {
    const t = tty();
    const over = t.run("while true; do sleep 1; done");
    t.stop();
    expect(await over).toContain("^C");
    expect(t.sh.code).toBe(130);
  });

  test("history comes back, and Tab knows the rest", async () => {
    const { sh } = tty();
    sh.history.push("echo one", "ls /tmp");
    expect(sh.recall("!!")).toBe("ls /tmp");
    expect(sh.recall("sudo !e")).toBe("sudo echo one");
    expect(sh.recall("!7")).toBeNull();
    expect(sh.complete("cat /etc/hostn")).toEqual({ from: 4, options: ["/etc/hostname"] });
    expect(sh.complete("chm").options).toEqual(["chmod"]);
    expect(sh.complete("ls /cam").options).toEqual(["/campus/"]);
  });

  test("modes", () => {
    expect(newMode(0o644, "+x")).toBe(0o755);
    expect(newMode(0o755, "a-x")).toBe(0o644);
    expect(newMode(0o755, "u+s")).toBe(0o4755);
    expect(newMode(0o755, "go=r")).toBe(0o744);
    expect(newMode(0, "what")).toBeNull();
  });
});

describe("glass, in pieces", () => {
  const one: Cut<string> = { leaf: "a" };
  test("a cut is a cut, and closing one gives the room back", () => {
    const n = divide(divide(one, "a", true, "b"), "b", false, "c");
    expect(leaves(n)).toEqual(["a", "b", "c"]);
    expect(boxes(n).get("c")).toEqual({ x: 0.5, y: 0.5, w: 0.5, h: 0.5 });
    expect(seams(n).length).toBe(2);
    expect(boxes(without(n, "a")!).get("b")).toEqual({ x: 0, y: 0, w: 1, h: 0.5 });
    expect(without(one, "a")).toBeNull();
    expect(leaves(swapped(n, "a", "c"))).toEqual(["c", "b", "a"]);
  });
  test("the arrows go to who is there, and round the edge", () => {
    const n = divide(divide(one, "a", true, "b"), "b", false, "c");
    expect(beside(n, "a", "right")).toBe("b");
    expect(beside(n, "c", "up")).toBe("b");
    expect(beside(n, "b", "left")).toBe("a");
    expect(beside(n, "b", "right")).toBe("a");
    expect(beside(one, "a", "up")).toBeNull();
  });
  test("whatever is done to them, they fill the glass and nobody is lost", () => {
    let n = one;
    for (let i = 0; i < 8; i++) n = divide(n, leaves(n)[(i * 3) % leaves(n).length]!, i % 2 === 0, String(i));
    for (const w of ["left", "up", "right", "down", "down", "left"] as const) for (const p of leaves(n)) grow(n, p, w);
    for (const m of [n, even(leaves(n), true), even(leaves(n), false), even(leaves(n), true, true)]) {
      const all = [...boxes(m).values()];
      expect(all.length).toBe(9);
      expect(all.reduce((s, b) => s + b.w * b.h, 0)).toBeCloseTo(1);
      for (const b of all) expect(Math.min(b.w, b.h)).toBeGreaterThan(0.001);
    }
  });
  test("a line of its settings", () => {
    expect(wordsOf(`bind '"' split-window -v # top`)).toEqual(["bind", '"', "split-window", "-v"]);
    expect(wordsOf('set -g status-left "#S > "')).toEqual(["set", "-g", "status-left", "#S > "]);
    expect(wordsOf("# nothing")).toEqual([]);
  });
});

describe("the whole glass", () => {
  test("sizes, and letters in that order", () => {
    expect([9, 1536, -9.4 * 1024 ** 3, 72 * 1024 ** 4].map(human)).toEqual(["9B", "1.5K", "-9.4G", "72.0T"]);
    expect(fuzzy("kgy", "kaguya")).not.toBeNull();
    expect(fuzzy("yk", "kaguya")).toBeNull();
    expect(fuzzy("mar", "marisa")!.score).toBeLessThan(fuzzy("mar", "meiling at the gate of remilia")!.score);
  });
  test("ncdu throws away what one points at, and it is somewhere else afterwards", async () => {
    const t = tty([null, null, null, null, "down", "d", "y", "q"]);
    await t.run("mkdir /tmp/x; echo hello > /tmp/x/big; cd /tmp/x; ncdu");
    expect(await t.run("ls /tmp/x")).toBe("");
    expect(await t.run("cat /nether/big")).toBe("hello\n");
    expect(await t.run("du -sh /srv/moriya/node_modules")).toBe("108G\t/srv/moriya/node_modules\n");
    expect(await t.run("du -h /srv/moriya | sort -h | head -1")).toContain("G");
  });
  test("fzf hands on what was chosen, and nothing if nothing was", async () => {
    expect(await tty(["m", "a", "enter"]).run("printf 'cirno\\nmarisa\\nreimu\\n' | fzf | cat")).toBe("marisa\n");
    expect(await tty(["esc"]).run("printf 'a\\nb\\n' | fzf || echo $?")).toBe("130\n");
  });
  test("nano keeps what was typed", async () => {
    const t = tty([..."hello", "enter", ..."you", "left", "back", "^o", "^x"]);
    await t.run("nano /tmp/n");
    expect(await t.run("cat /tmp/n")).toBe("hello\nyu\n");
  });
  test("tar goes in and out, and minds its letters", async () => {
    const t = tty();
    await t.run("cd /tmp; mkdir d; echo hi > d/f; tar czf d.tgz d; rm -r d");
    expect(await t.run("tar tzf d.tgz")).toBe("d/\nd/f\n");
    expect(await t.run("tar xjf d.tgz")).toContain("not in bzip2 format");
    expect(await t.run("tar xzf d.tgz && cat d/f")).toBe("hi\n");
    expect(await t.run("tar -xzvf /etc/motd")).toContain("does not look like");
  });
  test("whoever counts from nought counts on eight fingers", async () => {
    expect(await tty().run("echo $((010 + 1)) $((0))")).toBe("9 0\n");
    expect(await tty().run("echo $((09))")).toContain("too great for base");
  });
  test("a slip of the fingers", async () => {
    const t = tty(["", "n"]);
    t.sh.history.push("ecoh ok", "oops");
    expect(await t.run("oops")).toContain("ok\n");
    t.sh.history.push("echo fine", "oops");
    expect(await t.run("oops")).toContain("nothing to be sorry for");
  });
  test("three days a year it is all still a terminal", async () => {
    const t = tty([], true), all = [...t.sh.programs.keys()].filter((k) => /^\w/.test(k) && !["yes", "tail", "watch"].includes(k));
    for (const p of all) expect(await t.run(p)).not.toMatch(/undefined|NaN/);
    // Everything that lies about can be opened
    const u = tty([], true);
    await u.run("tar xzf present.tar.gz; tar xjf present.tar.bz2; tar xJf present.tar.xz; chmod +x present/shake-me; ./present/shake-me");
    expect(u.did).toContain("snow");
    await u.run("echo snow, please > /var/spool/letters/me");
    u.d.post(0);
    u.d.post(60_000);
    expect(await u.run("cat /var/spool/letters/re-me")).toContain("Look outside");
  });
});

describe("the disk", () => {
  test("a house gets up when it may be run, one at a time, and sits down again", async () => {
    const t = tty();
    await t.run("cd /campus; chmod +x kourindou");
    expect(await t.run("chmod +x izakaya")).toContain("busy");
    await t.run("chmod -x kourindou");
    expect(t.did).toEqual(["wake 0", "sit 0"]);
    expect(await t.run("chmod +x misty-lake-library")).toContain("not permitted");
  });

  test("whoever is not a sudoer is reported", async () => {
    const t = tty();
    expect(await t.run("sudo ls")).toContain("This incident will be reported");
    expect(t.did).toEqual(["report"]);
    expect(await t.run("cat /etc/shadow")).toContain("Permission denied");
    expect(await t.run("ls /root")).toContain("ermission denied");
    expect(await t.run("rm -rf /")).toContain("dangerous");
    expect(await t.run("echo x > /etc/passwd")).toContain("Permission denied");
  });

  test("a gap leads to places and to people", async () => {
    const t = tty();
    await t.run("gap library; gap cirno");
    expect(t.did).toEqual(["gap 10,2", "gap 9,0"]);
  });

  test("people are moved by name, and files still are files", async () => {
    const t = tty();
    await t.run("mv cirno me misty-lake-library; echo a > f; mv f g; cat g");
    expect(t.did).toEqual(["haul cirno 10,2", "haul you 10,2"]);
    expect(await t.run("mv cirno nowhere-at-all")).toContain("No such place");
    // A file by that name comes first
    await t.run("echo x > marisa; mv marisa /tmp; ls /tmp");
    expect(t.did.length).toBe(2);
  });

  test("names laid end to end are bamboo, and anything else is a pipe", async () => {
    const t = tty();
    await t.run("marisa | cirno | me");
    expect(t.did).toEqual(["pipe marisa cirno", "pipe cirno you"]);
    expect(await t.run("cirno | cirno")).toContain("herself");
    expect(await t.run("echo hi | cat")).toBe("hi\n");
    await t.run("echo hi there | reimu");
    expect(t.did.at(-1)).toBe("reimu: hi there");
  });

  test("signals have names and numbers, and people have numbers too", async () => {
    const t = tty();
    await t.run("kill cirno; kill -9 18; kill -KILL reimu; kill -s INT mokou");
    expect(t.did).toEqual(["signal cirno 15", "signal cirno 9", "signal reimu 9", "signal mokou 2"]);
    expect(await t.run("kill -77 cirno")).toContain("no such spell card");
    expect(await t.run("kill 1")).toContain("yukari");
    // And if the campus says no, so does the terminal
    expect(await t.run("kill -3 reimu || echo no")).toMatch(/somebody in there[^]*no\n$/);
  });

  test("the one that everybody knows, the one that everybody mistypes, and one more cursor than there should be", async () => {
    const t = tty();
    expect(await t.run(":(){ :|:& };:")).toContain("64 Suikas");
    await t.run("sl");
    expect(await t.run("who")).toContain("2 users, 3 cursors");
    await t.run("fortune | cat > f; wall < f");
    expect(t.did.slice(0, 3)).toEqual(["fork", "train", "haunt"]);
    expect(t.did[3]).toStartWith("all: ");
  });

  test("the last exit shuts it", async () => {
    const t = tty();
    await t.run("sh");
    await t.run("exit");
    expect(t.isShut()).toBe(false);
    await t.run("exit");
    expect(t.isShut()).toBe(true);
  });

  /** The holes are there on purpose. Nobody is to be told where, so this says only that they are still open. */
  test("it is not quite as shut as it looks", async () => {
    const ways: Array<[string[], Array<string | null>]> = [
      [["sudo less /var/log/bunbunmaru.log"], ["!sh"]],
      [["echo sh > /tmp/tar; chmod +x /tmp/tar", "PATH=/tmp:$PATH stocktake"], []],
      [["su nitori", "sudo -i"], ["cucumber999", "cucumber999"]],
      [["chmod u+s /nowhere; ls"], []],
    ];
    const got: string[] = [];
    for (const [lines, keys] of ways) {
      const t = tty(keys);
      for (const l of lines) await t.run(l);
      got.push((await t.run("whoami")).trim());
    }
    expect(got).toEqual(["root", "root", "root", "student"]);
  });

  test("every program can be run with nothing, and with nonsense, and comes back", async () => {
    const t = tty(), all = [...t.sh.programs.keys()].filter((k) => /^\w/.test(k) && !["yes", "tail", "watch"].includes(k));
    for (const p of all) for (const args of ["", " --what 9 /etc", " /etc/motd"]) {
      const out = await t.run(`${p}${args}`);
      expect(out).not.toContain("undefined");
      expect(out).not.toContain("NaN");
      while (t.sh.pop());
    }
  });

  test("nothing that is typed is ever evaluated, or sent", async () => {
    for await (const f of new Bun.Glob("src/client/tty/*.ts").scan(".")) {
      const text = await Bun.file(f).text();
      expect(text).not.toMatch(/\beval\(|new Function|innerHTML|fetch\(/);
    }
  });
});

describe("what goes on outside", () => {
  test("is a unit while it goes on, and is in the kernel log", async () => {
    const quiet = tty();
    expect(await quiet.run("incidentctl")).not.toContain("one-cup-of-tea");
    const t = tty([], false, [{ name: "one-cup-of-tea", text: "4 of 9 dependencies satisfied" }]);
    expect(await t.run("incidentctl")).toContain("* one-cup-of-tea.incident      active  4 of 9");
    expect(await t.run("dmesg | tail -1")).toContain("one-cup-of-tea: 4 of 9");
  });

  test("when all of it has stopped, services have an order, and somebody has to go there", async () => {
    const parts = [1, 2, 3, 4, 5].map((x) => ({ x, y: -x }));
    const t = tty([], false, [{ name: "gensokyo", text: "asleep", parts, running: 1 }]);
    const l = await t.run("incidentctl list");
    expect(l).toMatch(/o ground\.service +resolved  running/);
    expect(l).toMatch(/gravity\.service +active  stopped\. Nothing is in its way\. It is at 2,-2/);
    expect(l).toContain("Waiting for sun");
    expect(await t.run("incidentctl start sun")).toContain("gravity.service is not running");
    expect(await t.run("incidentctl start gravity")).toContain("The hand has to be at 2,-2");
    expect(await t.run("incidentctl start ground")).toContain("already running");
    expect(await t.run("dmesg")).toContain("1 of 4 started again");
    expect(await tty().run("incidentctl start sun")).toContain("not an incident yet");
  });

  test("people can be looked at from the inside", async () => {
    const t = tty([], false, [{ name: "red-carpet", text: "unrolled", guesses: [6, 2] }], { cirno: ["stopped by a red knife", "a slip on the back: When the bus hoots, hop"], me: ["a door in the back, ajar"] });
    expect(await t.run("ps | grep cirno")).toContain("stopped by a red knife");
    expect(await t.run("grep State /proc/18/status")).toBe("State:\tT (stopped by a red knife)\n");
    expect(await t.run("cat /proc/18/traps")).toBe("When the bus hoots, hop\n");
    expect(await t.run("strace -p cirno")).toContain("rt_sigaction(the bus hoots, hop) = 0");
    expect(await t.run("gdb -p 18")).toContain("cirno_on_an_ordinary_day");
    expect(await t.run("gdb reimu")).toContain("will not hold still");
    expect(await t.run("lsof | wc -l")).toMatch(/3/);
    expect(await t.run("grep Doors /proc/self/status")).toBe("Doors:\t1\n");
    expect(await t.run("perf stat")).toContain("25.0% of all corners");
    expect(await tty().run("perf stat")).toContain("nobody is being predicted");
  });

  test("and one key does more than it should", async () => {
    const t = tty();
    await t.run("echo c > /proc/sysrq-trigger");
    expect(t.did).toEqual([]);
    await t.run("su -c 'true'");
    t.sh.push("root", { user: "root", cwd: "/", env: new Map([["PATH", "/bin"]]) }, "/");
    await t.run("echo c > /proc/sysrq-trigger");
    expect(t.did).toEqual(["crash"]);
  });
});

describe("the last days of December", () => {
  const eve = (left: number, keys: string[] = []) => tty(keys, false, [], {}, left);

  test("are not there in June", async () => {
    const t = tty();
    expect(await t.run("ls ~")).not.toContain("2026");
    for (const n of ["countdown", "at", "fuser", "logrotate", "ntpq"]) expect(await t.run(n)).toContain("command not found");
    expect(await t.run("cal")).toContain("Cirno");
  });

  test("have a calendar, and a clock with one second too many", async () => {
    expect(await eve(20_000).run("date")).toContain("Thu Dec 31 23:59:40 GST 2026");
    expect(await eve(-3000).run("date")).toContain("23:59:60");
    expect(await eve(-60_000).run("date")).toContain("Fri Jan  1 00:01:00 GST 2027");
    expect((await eve(20_000).run("cal")).trimEnd().split("\n").at(-2)).toContain("31");
    expect(await eve(-60_000).run("cal")).toContain("2027");
  });

  test("do not let go of the old year, nor of the new one", async () => {
    const t = eve(60_000), u = eve(-60_000, ["n"]), v = eve(-60_000, ["y"]);
    expect(await t.run("rm 2026.tar")).toContain("busy");
    expect(await t.run("ls 2027; tar xf 2026.tar; cat 09-september")).toBe("9\n");
    expect(await u.run("cat 2027/README")).toContain("blank");
    await u.run("rm 2026.tar");
    expect(await u.run("ls")).toContain("2026.tar");
    await v.run("rm 2026.tar");
    expect(await v.run("ls")).not.toContain("2026.tar");
  });

  test("rotate a hundred and eight worries, once it is time", async () => {
    expect(await eve(60_000).run("logrotate; ls /var/log/worries | wc -l")).toContain("108\n");
    expect(await eve(-60_000).run("logrotate; ls /var/log/worries | wc -l")).toMatch(/\n\s*0\n$/);
  });

  test("leave the ordinary commands alone", async () => {
    const t = eve(60_000), june = tty();
    for (const line of ["git log", "git status", "systemctl", "incidentctl list", "make", "sleep 1", "nice -n 5 ls /etc", "rm nothing", "date -s 23:00", "tar tf 2026.tar | wc -l"].slice(0, 9)) expect(await t.run(line)).toBe(await june.run(line));
    expect(await t.run("tar tf 2026.tar | wc -l")).toMatch(/12/);
    expect(await t.run("git push")).toContain("freeze");
    expect(await t.run("systemctl restart 2026")).toContain("once was enough");
    expect(await t.run("echo moo | cowsay")).toContain("a sheep");
    expect(await t.run("sleep until tomorrow; countdown | cat")).toContain("60");
  });

  test("run every program without falling over", async () => {
    for (const left of [60_000, -60_000]) {
      const t = eve(left);
      for (const k of [...t.sh.programs.keys()].filter((n) => /^\w/.test(n) && !["yes", "tail", "watch", "countdown"].includes(n))) expect(await t.run(k)).not.toContain("undefined");
    }
  });
});
