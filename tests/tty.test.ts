import { describe, expect, test } from "bun:test";
import type { Campus } from "../src/client/tty/campus";
import { newMode } from "../src/client/tty/files";
import { programs } from "../src/client/tty/programs";
import { type Io, Shell, Stop } from "../src/client/tty/shell";
import { parse, SyntaxFault } from "../src/client/tty/syntax";
import { disk } from "../src/client/tty/world";

/** A terminal with nobody in front of it. `keys` are what they would have answered. */
function tty(keys: Array<string | null> = []) {
  const did: string[] = [];
  const houses = [
    { file: "kourindou", name: "Kourindou", x: -7, y: -20, home: true, up: false },
    { file: "izakaya", name: "The Night Sparrow", x: -7, y: -11, home: true, up: false },
  ];
  const campus: Campus = {
    name: () => "Renko", room: () => "outside", at: () => ({ x: 0, y: 0 }),
    people: () => [
      { pid: 9, char: "reimu", name: "Reimu Hakurei", x: 1, y: 1, doing: "standing about", here: true },
      { pid: 18, char: "cirno", name: "Cirno", x: 9, y: 1, doing: "being the strongest", here: true },
    ],
    students: () => ["Renko"], day: () => 1, minute: () => 600, moon: () => "plain", white: () => false,
    places: () => [{ file: "misty-lake-library", name: "Misty Lake Library", x: 10, y: 2 }],
    houses: () => houses,
    wake: (i) => void (did.push(`wake ${i}`), (houses[i]!.up = true)),
    sit: (i) => void (did.push(`sit ${i}`), (houses[i]!.up = false)),
    report: () => void did.push("report"),
    gap: (x, y) => did.push(`gap ${x},${y}`) > 0,
    fireworks: () => {}, shake: () => {}, stopTime: () => {}, weightless: () => did.push("float") > 0,
    unmake: (on) => void did.push(`unmake ${on}`), sky: () => {}, note: () => {},
  };
  let said = "", stop = false, shut = false;
  const io: Io = {
    out: (t) => void (said += t), clear: () => {}, cursor: () => {}, stopped: () => stop, shut: () => void (shut = true),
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
