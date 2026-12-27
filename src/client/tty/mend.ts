/** What a fox knows about other people's code (`mend.ts`): which mistakes there are, and what one writes when one is asked to write something. Nothing in here guesses. If it is not on the list, it says so. */

export interface Cure {
  text: string;
  why: string;
}
/** `check 4 5 9`, and `FAIL 1 + 1 = 2`. What goes in, and what is wanted. */
export function wanted(text: string): Array<{ of: number[]; want: number }> {
  return [...text.matchAll(/^\s*(?:check|assert_eq|expect)\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)\s*$/gm)].map((m) => ({ of: [Number(m[1]), Number(m[2])], want: Number(m[3]) }));
}
const SUMS: ReadonlyArray<readonly [text: string, name: string, f: (a: number, b: number) => number]> = [
  ["$1 + $2", "adds them", (a, b) => a + b], ["$1 - $2", "takes the second from the first", (a, b) => a - b], ["$1 * $2", "multiplies them", (a, b) => a * b],
  ["$1 / $2", "divides them", (a, b) => Math.trunc(a / b)], ["$1 % $2", "keeps what is left over", (a, b) => a % b], ["$1 ** $2", "raises the one to the other", (a, b) => a ** b],
];
/** The only sum that agrees with all of them. */
export const inferred = (l: ReturnType<typeof wanted>) => (l.length < 2 ? undefined : SUMS.find(([, , f]) => l.every(({ of, want }) => f(of[0]!, of[1]!) === want)));

/** How many letters are wrong. Two that have changed places count once. */
export function off(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + Number(a[i - 1] !== b[j - 1]));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i]![j] = Math.min(d[i]![j]!, d[i - 2]![j - 2]! + 1);
  }
  return d[a.length]![b.length]!;
}
export const nearest = (word: string, all: Iterable<string>): string | undefined => [...new Set(all)].filter((w) => w !== word && w.length > 1).map((w) => [off(word, w), w] as const).filter(([n, w]) => n <= (Math.min(w.length, word.length) > 4 ? 2 : 1)).sort((a, b) => a[0] - b[0])[0]?.[1];

const PYTHON = "print range len input int str float list dict set sum min max sorted enumerate zip map filter open abs round reversed isinstance".split(" ");
const swap = (text: string, n: number, f: (l: string) => string): string => text.split("\n").map((l, i) => (i === n - 1 ? f(l) : l)).join("\n");
const word = (w: string): RegExp => new RegExp(`(?<![\\w.])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\w)`, "g");

/** `said`: what came of running it. `tests`: whatever knows what is right. `known`: the commands there are. */
export function cure(name: string, text: string, said: string, tests = "", known: Iterable<string> = []): Cure | null {
  const done = (t: string, why: string): Cure | null => (t === text ? null : { text: t, why });
  if (/\.json$/.test(name)) return done(text.replace(/,(\s*[}\]])/g, "$1"), "There was a comma after the last thing in the list. JSON does not forgive that. Nor does Lady Yukari");
  if (/\.py$/.test(name) || /^#!.*python/.test(text)) {
    const n = Number([...said.matchAll(/line (\d+)/g)].pop()?.[1] ?? 0), at = text.split("\n")[n - 1] ?? "", lost = /name '(\w+)' is not defined/.exec(said)?.[1];
    if (lost) {
      const near = nearest(lost, [...PYTHON, ...[...text.matchAll(/(?:\bdef\s+|\bfor\s+|\bimport\s+|^\s*)([A-Za-z_]\w*)(?=\s*(?:=[^=]|\(|\s+in\b|$))/gm)].map((m) => m[1]!)]);
      return near ? done(text.replace(word(lost), near), `\`${lost}\` does not exist. \`${near}\` does. It is one paw away on the keyboard`) : null;
    }
    if (/IndentationError|expected an indented block/.test(said)) {
      const l = text.split("\n"), i = l.findIndex((x, k) => /:\s*(#.*)?$/.test(x) && l[k + 1]?.trim() && /^\s*/.exec(l[k + 1]!)![0].length <= /^\s*/.exec(x)![0].length);
      return i < 0 ? null : done(swap(text, i + 2, (x) => `${/^\s*/.exec(l[i]!)![0]}    ${x.trim()}`), "What is inside something has to stand further in. It is the same with foxes and shrines");
    }
    if (/SyntaxError/.test(said)) {
      if (/^\s*(if|elif|else|for|while|def|class|try|except|finally|with)\b[^:]*$/.test(at)) return done(swap(text, n, (l) => (/^\s*(if|elif|while)\b[^=!<>]*[^=!<>]=[^=]/.test(l) ? l.replace(/([^=!<>])=([^=])/, "$1==$2") : l).trimEnd() + ":"), "There was no colon at the end of that line");
      if (/^\s*(if|elif|while)\b.*[^=!<>]=[^=]/.test(at)) return done(swap(text, n, (l) => l.replace(/([^=!<>])=([^=])/, "$1==$2")), "One `=` tells it something, two ask it something. This was meant to be a question");
      const less = (at.match(/\(/g)?.length ?? 0) - (at.match(/\)/g)?.length ?? 0);
      if (less > 0) return done(swap(text, n, (l) => l.trimEnd() + ")".repeat(less)), "A bracket was opened, and nobody closed it. That is how gaps happen");
    }
    if (/list index out of range/.test(said)) return done(text.replace(/range\(len\((\w+)\)\s*\+\s*1\)/g, "range(len($1))").replace(/range\(1,\s*len\((\w+)\)\s*\+\s*1\)/g, "range(len($1))"), "It went one further than there is. Off by one. I have nine tails, I know how that happens");
    if (/can only concatenate str/.test(said)) return done(swap(text, n, (l) => l.replace(/((["'])(?:(?!\2).)*\2\s*\+\s*)(?!str\()([A-Za-z_][\w.]*(?:\((?:[^()]|\([^()]*\))*\)|\[[^\]]*\])?)(?![\w(])/g, "$1str($3)")), "A number and a word do not add up until the number says that it is a word");
    return null;
  }
  if (/\.sh$/.test(name) || /^#!.*sh\b/.test(text)) {
    const lost = /sh: ([\w.-]+): (?:command )?not found|^([\w-]+): command not found/m.exec(said), who = lost?.[1] ?? lost?.[2];
    if (who && word(who).test(text)) {
      const near = nearest(who, known);
      if (near) return done(text.replace(word(who), near), `There is no \`${who}\`. There is \`${near}\``);
    }
    const count = (re: RegExp) => text.replace(/#.*$/gm, "").match(re)?.length ?? 0;
    if (/syntax error|unexpected end/i.test(said)) for (const [a, b] of [[/(?:^|[;\s])if\s/g, "fi"], [/(?:^|[;\s])do(?=\s|$)/gm, "done"], [/(?:^|[;\s])case\s/g, "esac"]] as const) if (count(a) > count(new RegExp(`(?:^|[;\\s])${b}(?=[;\\s]|$)`, "gm"))) return done(`${text.trimEnd()}\n${b}\n`, `Something was begun and never ended. It wanted a \`${b}\``);
    const sum = inferred(wanted(tests)), l = text.split("\n"), i = l.map((x) => /^\s*echo\s+("?-?\d+"?|\$\(\(.*\)\)|"\$\(\(.*\)\)")\s*$/.test(x)).lastIndexOf(true);
    if (sum && i >= 0) return done(swap(text, i + 1, (x) => `${/^\s*/.exec(x)![0]}echo $((${sum[0]}))`), /echo\s+"?-?\d/.test(l[i]!) ? `It did not look at what it was given. It says ${/-?\d+/.exec(l[i]!)![0]} to everybody. From the tests I can tell that it ${sum[1]}` : `The sum was the wrong one. All of the tests agree if it ${sum[1]}`);
  }
  return null;
}

export interface Work {
  name: string;
  text: string;
  /** How one finds out whether it does anything. */
  run?: string;
}
const EXT: Readonly<Record<string, string>> = { python: "py", py: "py", shell: "sh", bash: "sh", sh: "sh", c: "c", rust: "rs", go: "go", golang: "go", javascript: "js", js: "js", node: "js", java: "java", ruby: "rb", lua: "lua", lean: "lean" };
const HELLO: Readonly<Record<string, readonly [text: string, run: string]>> = {
  py: ['print("Hello, Gensokyo!")\n', "python3 @"], sh: ['#!/bin/sh\necho "Hello, Gensokyo!"\n', "sh @"], c: ['#include <stdio.h>\n\nint main(void) {\n    printf("Hello, Gensokyo!\\n");\n    return 0;\n}\n', "gcc @ -o hello && ./hello"],
  rs: ['fn main() {\n    println!("Hello, Gensokyo!");\n}\n', "rustc @ -o hello && ./hello"], go: ['package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, Gensokyo!")\n}\n', "go run @"], js: ['console.log("Hello, Gensokyo!");\n', "node @"],
  java: ['public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, Gensokyo!");\n    }\n}\n', "java @"], rb: ['puts "Hello, Gensokyo!"\n', "ruby @"], lua: ['print("Hello, Gensokyo!")\n', "lua @"], lean: ['def main : IO Unit := do\n  IO.println "Hello, Gensokyo!"\n', "lean @"],
};
const PY: ReadonlyArray<readonly [RegExp, string, string]> = [
  [/fizz\s*buzz/i, "fizzbuzz", 'for n in range(1, 31):\n    word = ("Fizz" if n % 3 == 0 else "") + ("Buzz" if n % 5 == 0 else "")\n    print(word or n)\n'],
  [/prime|素数/i, "primes", "def primes(limit):\n    sieve = [True] * (limit + 1)\n    for n in range(2, limit + 1):\n        if sieve[n]:\n            yield n\n            for m in range(n * n, limit + 1, n):\n                sieve[m] = False\n\n\nprint(*primes(99))\n"],
  [/fib/i, "fibonacci", "def fibonacci(count):\n    a, b = 0, 1\n    for _ in range(count):\n        yield a\n        a, b = b, a + b\n\n\nprint(*fibonacci(20))\n"],
  [/factorial|階乗/i, "factorial", "def factorial(n):\n    return 1 if n < 2 else n * factorial(n - 1)\n\n\nfor n in range(1, 10):\n    print(f\"{n}! = {factorial(n)}\")\n"],
  [/\bsort/i, "sort", "def sort(items):\n    \"\"\"Quick. The first one stands still, and everybody else goes to one side of it.\"\"\"\n    if len(items) < 2:\n        return items\n    first, *rest = items\n    return sort([x for x in rest if x < first]) + [first] + sort([x for x in rest if x >= first])\n\n\nprint(sort([9, 4, 9, 5, 1, 8, 8, 5]))\n"],
  [/hanoi|tower/i, "hanoi", "def move(n, a, b, c):\n    if n == 0:\n        return 0\n    return move(n - 1, a, c, b) + 1 + move(n - 1, c, b, a)\n\n\nfor n in range(1, 10):\n    print(f\"{n} pagodas: {move(n, 'left', 'right', 'middle')} moves\")\n"],
  [/danmaku|bullet|弾幕/i, "danmaku", "from math import cos, sin, pi\n\nsize = 21\nsky = [[\" \"] * size for _ in range(size)]\nfor arm in range(5):\n    for r in range(1, 10):\n        angle = 2 * pi * arm / 5 + r / 4\n        sky[round(10 + r * sin(angle))][round(10 + r * cos(angle))] = \"*\"\nsky[10][10] = \"@\"\nfor row in sky:\n    print(\" \".join(row).rstrip())\n"],
  [/calculator|\bsum\b|add(s|ing)?\s+(two|numbers)|足し算/i, "add", "import sys\n\nnumbers = [int(a) for a in sys.argv[1:]] or [1, 1]\nprint(\" + \".join(map(str, numbers)), \"=\", sum(numbers))\n"],
  [/guess|game|ゲーム/i, "guess", "import random\n\nsecret = random.randint(1, 99)\nprint(\"I am thinking of a number from 1 to 99. It is not 9.\")\nfor turn in range(1, 8):\n    try:\n        guess = int(input(\"> \"))\n    except (ValueError, EOFError):\n        break\n    if guess == secret:\n        print(f\"Yes. In {turn}.\")\n        break\n    print(\"higher\" if guess < secret else \"lower\")\nelse:\n    print(f\"It was {secret}.\")\n"],
];
const PROSE: ReadonlyArray<readonly [RegExp, string, string]> = [
  [/haiku|俳句|poem|詩/i, "haiku.txt", "nine tails, one abacus\nthe border holds until dawn\nshe is still asleep\n"],
  [/apolog|sorry|excuse|謝罪|言い訳/i, "apology.txt", "Dear Miss Kamishirasawa,\n\nI am sorry that my homework is late. It was finished. Then somebody ate the\npart of history in which I had finished it. I do not wish to say who.\n\nPlease find it attached next week.\n\n  (dictated to a fox)\n"],
  [/thesis|essay|report|論文|レポート|作文/i, "essay.md", "# On Borders\n\n## 1. Introduction\n\nThere are borders. This essay is on one side of one.\n\n## 2. Method\n\nWe looked at it. It looked back.\n\n## 3. Results\n\n| Side | Things on it |\n| :--- | :--- |\n| This | tea |\n| That | also tea, but in cans |\n\n## 4. Conclusion\n\nMore research is needed, and somebody to pay for it. (Reimu, personal communication.)\n"],
  [/shopping|買い物/i, "shopping.txt", "fried tofu\nfried tofu\nfish (for Chen)\nfried tofu\n"],
  [/cv|resume|履歴書/i, "cv.md", "# You\n\n- **Now:** a student, on paper\n- **Before that:** outside\n- **Skills:** has met a fox and stayed polite\n- **References:** a shrine maiden (she will ask for a donation first)\n"],
];

/** What it is that they want, and what one would call it. Null: nobody has taught me that one. */
export function written(ask: string, here: readonly string[] = []): Work | null {
  const lang = /\b(?:in|using|as)\s+(\w+)|\b(python|bash|shell|rust|golang|javascript|java|ruby|lua|lean)\b|\b(c|go|js|py|sh)\b(?=\s+(?:program|script|file|code))|(\w+)\s*で/i.exec(ask), given = /(?:^|[\s`"'(])([\w./-]+\.(\w{1,5}))\b/.exec(ask), ext = given && Object.values(EXT).includes(given[2]!) ? given[2]! : EXT[(lang?.[1] ?? lang?.[2] ?? lang?.[3] ?? lang?.[4] ?? "").toLowerCase()];
  const as = (name: string, text: string, run?: string): Work => {
    const n = given?.[1] ?? name;
    return { name: n, text, ...(run ? { run: run.replace("@", n) } : {}) };
  };
  if (/hello|こんにちは/i.test(ask) && !/readme/i.test(ask)) {
    const e = ext ?? "py", [text, run] = HELLO[e]!;
    return as(e === "java" ? "Hello.java" : `hello.${e}`, text, run);
  }
  for (const [re, name, text] of PY) if (re.test(ask)) {
    if (ext === "sh" && name === "fizzbuzz") return as("fizzbuzz.sh", '#!/bin/sh\nfor n in $(seq 1 30); do\n  word=""\n  [ $((n % 3)) -eq 0 ] && word="Fizz"\n  [ $((n % 5)) -eq 0 ] && word="${word}Buzz"\n  echo "${word:-$n}"\ndone\n', "sh @");
    return ext && ext !== "py" ? null : as(`${name}.py`, text, /input\(/.test(text) ? undefined : "python3 @");
  }
  for (const [re, name, text] of PROSE) if (re.test(ask)) return as(name, text);
  if (/readme/i.test(ask)) return as("README.md", `# ${here[0] ?? "This"}\n\nA directory. It has ${here.length > 1 ? here.slice(1).map((n) => `\`${n}\``).join(", ") : "nothing"} in it.\n\n${here.includes("Makefile") ? "    make\n\n" : ""}## Contributing\n\nPlease do. There is a box.\n`);
  if (/docker\s*file/i.test(ask)) return as("Dockerfile", "FROM alpine\nWORKDIR /app\nCOPY . .\nCMD [\"ls\", \"-l\"]\n", "docker build -t app .");
  if (/make\s*file/i.test(ask)) return as("Makefile", `all: test\n\ntest:\n\t${here.includes("test.sh") ? "./test.sh" : "@echo 'nothing to test yet'"}\n\n.PHONY: all test\n`, "make");
  if (/git\s*ignore/i.test(ask)) return as(".gitignore", "*.log\n*.tmp\n.venv/\nnode_modules/\ntarget/\n# and whatever Marisa left here\n");
  return null;
}

/** What it is, for somebody who has not read it. No name: it came through a pipe. */
export function told(name: string, text: string): string {
  const l = text.split("\n").filter((x) => x.trim()), kind = /\.(\w+)$/.exec(name)?.[1] ?? "", code = /^(sh|py|c|rs|go|js|ts|java|rb|lua)$/.test(kind) || text.startsWith("#!"), first = l.find((x) => /^\s*(#[^!]|\/\/|--)/.test(x))?.replace(/^\s*(#+|\/\/|--)\s*/, "");
  const does = [...text.matchAll(/^\s*(?:def|function|fn|func)\s+(\w+)|^\s*(\w+)\s*\(\)\s*\{/gm)].map((m) => `\`${m[1] ?? m[2]}\``), says: string[] = [];
  const it = name ? `\`${name}\`` : "What you gave me";
  if (l.length === 0) return `${it} is empty. I have read it twice, to be sure.`;
  says.push(`${it} has ${l.length} line${l.length === 1 ? "" : "s"}${code ? " of code" : ""} in it.`);
  if (code) {
    if (first) says.push(`It says of itself: "${first.slice(0, 90)}".`);
    if (does.length > 0) says.push(`It defines ${does.slice(0, 5).join(", ")}.`);
    if (/\b(for|while)\b/.test(text)) says.push("It goes round in a loop.");
    if (/\$1|argv|args/.test(text)) says.push("It looks at what it is given.");
    else if (/^\s*echo\s+-?\d+\s*$/m.test(text)) says.push(`Whatever one asks it, it says ${/^\s*echo\s+(-?\d+)\s*$/m.exec(text)![1]}. I would not call that a calculation.`);
    if (/TODO|FIXME/.test(text)) says.push("Somebody meant to come back to it, and has not.");
  } else says.push(`It begins: "${l[0]!.trim().slice(0, 90)}"${l.length > 1 ? `, and ends: "${l[l.length - 1]!.trim().slice(0, 90)}"` : ""}.`);
  return says.join(" ");
}
