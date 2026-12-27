import { describe, expect, test } from "bun:test";
import { awk, AwkFault, type AwkHost, format } from "../src/client/tty/awk";
import { source } from "../src/client/tty/re";
import { sed, SedFault } from "../src/client/tty/sed";

// What is expected here was said by the real ones: mawk 1.3.4 and GNU sed 4.9. Where awk has a standard and mawk another opinion, it is the standard

const PEOPLE = "alice 30 paris 12.5\nbob 25 london 7\ncarol 41 paris 100\ndave 25 tokyo 3.25\n";

/** A program, what goes in, and all that came out. Files are in a map, and commands say their own name. */
async function run(program: string, text = PEOPLE, o: { vars?: Array<[string, string]>; fs?: string; files?: Record<string, string>; names?: string[]; rest?: () => Promise<void> } = {}) {
  const files = new Map(Object.entries(o.files ?? {})), ran: Array<[string, string | null]> = [];
  let out = "";
  const host: AwkHost = {
    out: (t) => void (out += t),
    read: (f) => files.get(f) ?? new Error("No such file or directory"),
    write: (f, t, append) => (f.startsWith("/root") ? "Permission denied" : (files.set(f, (append ? (files.get(f) ?? "") : "") + t), null)),
    run: async (command, stdin) => {
      ran.push([command, stdin]);
      return stdin === null ? `${command}\nagain\n` : stdin.split("\n").sort().filter(Boolean).map((l) => `${l}\n`).join("");
    },
    rest: o.rest ?? (async () => {}),
  };
  const given = [...(o.names ?? []).map((name) => ({ name, text: files.get(name) ?? "" })), { name: "", text }];
  const code = await awk(program, given, { vars: o.vars ?? [], fs: o.fs, env: { HOME: "/home/renko" } }, host);
  return { out, code, files, ran };
}

describe("sed", () => {
  const IN = "one two three\nfoo bar foo\n\nhello world 42\n";
  const said: Array<[script: string, text: string, out: string, flags?: string]> = [
    ["s/foo/X/", IN, "one two three\nX bar foo\n\nhello world 42\n"],
    ["s/foo/X/2;s/o/0/2g", IN, "one tw0 three\nfo0 bar X\n\nhello w0rld 42\n"],
    ["/foo/s//X/gp", IN, "X bar X\n", "n"],
    ["2,4p", IN, "foo bar foo\n\nhello world 42\n", "n"],
    ["1~2d", IN, "foo bar foo\nhello world 42\n"],
    ["/ONE/I,/^$/!d", IN, "one two three\nfoo bar foo\n\n"],
    ["/foo/,+1d;$!s/$/;/", IN, "one two three;\nhello world 42\n"],
    ["0,/o/s/o/0/;1!{/^$/d}", IN, "0ne two three\nfoo bar foo\nhello world 42\n"],
    ["s/\\(\\w*\\) \\(\\w*\\)/\\2 \\1/;3,$d", IN, "two one three\nbar foo foo\n"],
    ["s/(\\w+) (\\w+)/\\u\\1 \\U\\2\\E/;q", IN, "One TWO three\n", "E"],
    ["s,/,\\,,g;s|a\\|b|x|", "/usr/a|b\n", ",usr,x\n"],
    ["s/[/]/x/;s/[]]/y/;s/[^]xy]$/z/", "a/b]c\n", "axbyz\n"],
    ["s/x*/-/g", "abc\n", "-a-b-c-\n"],
    ["s/b*/X/g", "abbbc\n", "XaXcX\n"],
    ["s/a+/X/;s/a\\+/Y/", "aa+a+\n", "YXa+\n"],
    ["s/foo|foobar/x/;s/a{2}/<&>/", "foobar aaa\n", "x <aa>a\n", "E"],
    ["s/o/\\n/;s/\\t/T/;s/e/a\\tb/", "o\te\n", "\nTa\tb\n"],
    [":a;N;$!ba;s/\\n/ /g", "a\nb\nc\n", "a b c\n"],
    ["1!G;h;$!d", "a\nb\nc\n", "c\nb\na\n"],
    ["$!N;/^\\(.*\\)\\n\\1$/!P;D", "a\na\nb\nc\nc\n", "a\nb\nc\n"],
    [":a;s/\\B[0-9]\\{3\\}\\>/,&/;ta", "1234567\n", "1,234,567\n"],
    ["n;d", "1\n2\n3\n", "1\n3\n"],
    ["1h;2{x;p;x};$G", "1\n2\n3\n", "1\n1\n2\n3\n1\n"],
    ["1i\\  top\n2c changed\n$a one\\\ntwo", "1\n2\n3\n", "  top\n1\nchanged\n3\none\ntwo\n"],
    ["/2/,$c gone", "1\n2\n3\n", "1\ngone\n"],
    ["y/abc/xyz/;2q", "aabbcc\nb\nc\n", "xxyyzz\ny\n"],
    ["/b/{=;s/b/B/} # so\n2Q", "b\nc\n", "1\nB\n"],
    ["s/x/y/;T;s/$/!/", "x\nz\n", "y!\nz\n"],
    ["p", "a\nb", "a\na\nb\nb"],
    ["#n\n$p", "a\nb\n", "b\n"],
    ["s/日/月/;s/./x/2", "日本\n", "月x\n"],
    ["p", "", ""],
  ];
  for (const [script, text, out, flags = ""] of said) test(script, () => {
    expect(sed(script, text, { quiet: flags.includes("n"), extended: flags.includes("E") })).toBe(out);
  });

  test.each([
    ["k", "char 1: unknown command: `k'"], ["s/a/b", "char 5: unterminated `s' command"], ["s/\\(a/b/", "Unmatched ( or \\("], ["b x", "can't find label for jump to `x'"],
    ["{p", "unmatched `{'"], ["p}", "unexpected `}'"], ["p p", "extra characters after command"], ["y/ab/c/", "different lengths"], ["s/a/\\1/", "invalid reference \\1"], ["3", "missing command"], ["s//x/", "no previous regular expression"],
  ])("does not understand %s, and says so", (script, why) => {
    expect(() => sed(script, "a\n", { quiet: false, extended: false })).toThrow(why);
  });

  test("does not go round for ever", () => {
    for (const s of [":a;ba", "H;:a;G;h;ba"]) expect(() => sed(s, "x\n", { quiet: false, extended: false })).toThrow(SedFault);
  });
});

describe("awk", () => {
  const said: Array<[program: string, out: string, text?: string, fs?: string]> = [
    ["{print $1, $NF}", "alice 12.5\nbob 7\ncarol 100\ndave 3.25\n"],
    ["$2 > 26 && !/bob/ {print NR\": \"$1}", "1: alice\n3: carol\n"],
    ["{s += $4} END {print s, s/NR; printf \"%.2f\\n\", s/NR}", "122.75 30.6875\n30.69\n"],
    ["NR==2,/carol/{print $1}", "bob\ncarol\n"],
    ["!seen[$0]++", "a\nb\n", "a\na\nb\na\n"],
    ["{c[$3]++} END{for(k in c) print k, c[k]}", "paris 2\nlondon 1\ntokyo 1\n"],
    ["{for(i=NF;i>0;i--) printf \"%s%s\", $i, (i>1?OFS:ORS)}", "c b a\n", "a b c\n"],
    ["{$2=\"\"; print; print NF; $5=\"e\"; print; NF=2; print; $0=\"x y\"; print $2}", "a  c\n3\na  c  e\na \ny\n", "a b c\n"],
    ["BEGIN{FS=OFS=\":\"}{$2=\"*\"}1", "root:*:0\n", "root:x:0\n"],
    ["{print $2; print NF}", "b\n3\n", "a|b|c\n", "|"],
    ["{print $2}", "value\n", "key  =  value\n", " *= *"],
    ["BEGIN{RS=\"\";FS=\"\\n\"}{print NR, $1, NF}", "1 a 2\n2 c 1\n", "a\nb\n\n\nc\n"],
    ["BEGIN{print 2^3^2, -2^2, 7%3, -7%3, 1 - 1 - 1, 2**3, !0 + 1}", "512 -4 1 -1 -1 8 2\n"],
    ["BEGIN{x=1; print x++, x, ++x, x--, --x; print x+=2, x; a=b=3; print a b}", "1 2 3 3 1\n3 3\n33\n"],
    ["BEGIN{print 0.1+0.2, 1/3, 1000000, 2^53, 1e-5, 100000*100000}", "0.3 0.333333 1000000 9007199254740992 1e-05 10000000000\n"],
    ["BEGIN{print x+0, \"[\" x \"]\", x==0, x==\"\", length(x)}", "0 [] 1 1 0\n"],
    ["{print ($1<$2), ($1<\"9\"), ($1==10), ($1==\"10\")}", "0 1 1 0\n1 0 0 0\n", "10.0 9\nabc b\n"],
    ["BEGIN{print \"3x\"+1, \"10\"<\"9\", 10<9, 1 \" \" 2+1}", "4 1 0 1 3\n"],
    ["BEGIN{print substr(\"hello\",2,3), substr(\"hello\",0,3), index(\"hello\",\"lo\"), toupper(\"ab\") tolower(\"CD\"), length(\"日本\")}", "ell he 4 ABcd 2\n"],
    ["BEGIN{n=split(\"2026-12-27\",d,\"-\"); print n, d[3]\"/\"d[2]; print split(\"a1b22c\",d,/[0-9]+/) d[3]; print split(\"\",d), length(d)}", "3 27/12\n3c\n0 0\n"],
    ["{n=gsub(/[aeiou]/,\"<&>\"); print n, $0; sub(\"<\",\"\\\\&\"); print}", "2 b<o>by<e>\nb&o>by<e>\n", "bobye\n"],
    ["{gsub(/x*/,\"-\")}1", "-a-b-\n", "ab\n"],
    ["{gsub(/b*/,\"X\",$1); gsub(/^c/,\"d\",$2)}1", "XaXcX dcc\n", "abbbc ccc\n"],
    ["BEGIN{print gensub(/(a)(b)/,\"\\\\2\\\\1\",\"g\",\"abab\"), gensub(/a/,\"[&]\",2,\"aaa\")}", "baba a[a]a\n"],
    ["BEGIN{print match(\"foobar\",/o+/), RSTART, RLENGTH, match(\"x\",/y/), RLENGTH; print \"a.b\" ~ \"a\\\\.b\", \"ab\" ~ /^b/, \"/\" ~ /[/]/}", "2 2 2 0 -1\n1 0 1\n"],
    ["BEGIN{a[1,2]=3; if((1,2) in a) for(k in a){split(k,p,SUBSEP); print p[1] \"-\" p[2]}; delete a[1,2]; print length(a), (1 in a)}", "1-2\n0 0\n"],
    ["function f(n){return n<=1?1:n*f(n-1)} BEGIN{print f(5), f(20)}", "120 2432902008176640000\n"],
    ["function g(a,i){a[\"z\"]=i; i=9} function h(q){g(q,1)} BEGIN{h(w); i=2; g(w,i+1); print i, w[\"z\"]}", "2 3\n"],
    ["function d(n){return n==0?0:1+d(n-1)}\nBEGIN{print d(5000)}", "5000\n"],
    ["BEGIN{while(1){if(++i==2)continue; if(i>4)break; print i}; do print i--; while(i>3)}", "1\n3\n4\n5\n4\n"],
    ["NR==1{next} $1==\"dave\"{exit} {print $1} END{print NR}", "bob\ncarol\n4\n"],
    ["{getline; print $1; getline x; print x, NR}", "b\nc 3\n", "a\nb\nc\n"],
    ["BEGIN{while((getline l)>0) n++; print n}", "4\n"],
    ["BEGIN { # so\n  if (0)\n    print 1\n  else\n    print 2,\n      3 ; x = 1 &&\n 0; print x }", "2 3\n0\n"],
    ["BEGIN { if (a == 0 && b = 3) print b; print 1==1 ? \"y\" : \"n\"; print (1,2)\n print(1)(2) }", "3\ny\n1 2\n12\n"],
    ["BEGIN{printf \"%s %d\\n\", \"a\\tb\\\\\\101\", \"12abc\"; print ENVIRON[\"HOME\"]; CONVFMT=\"%.2f\"; x=3.14159 \"\"; print x}", "a\tb\\A 12\n/home/renko\n3.14\n"],
    ["{printf \"%c\", $1}", "A日", "65\n日本\n"],
  ];
  for (const [program, out, text, fs] of said) test(program, async () => {
    expect((await run(program, text, { fs })).out).toBe(out);
  });

  test("files, their names, and what is set between them", async () => {
    const o = { files: { a: "1 x\n2 y\n", b: "3,z\n" }, names: ["a", "FS=,", "b"], vars: [["v", "\\t|"]] as Array<[string, string]> };
    expect((await run("{print FILENAME, FNR, NR, $2 v}", "", o)).out).toBe("a 1 1 x\t|\na 2 2 y\t|\nb 1 3 z\t|\n");
    expect((await run("BEGIN{ARGV[1]=\"\"; ARGV[3]=\"a\"} FNR==2{nextfile} {print}", "", o)).out).toBe("1 x\n");
    expect((await run("{print v, $0}", "in\n", { names: ["v=7"] })).out).toBe("7 in\n");
  });

  test("reads and writes on the side", async () => {
    const r = await run("NR==1{print \"new\" > \"f\"; print \"more\" > \"f\"; print \"end\" >> \"g\"; close(\"f\"); while((getline l < \"f\")>0) print \"<\" l; print (getline l < \"nope\")}", "a\n", { files: { f: "old\n", g: "old\n" } });
    expect(r.out).toBe("<new\n<more\n-1\n");
    expect([r.files.get("f"), r.files.get("g")]).toEqual(["new\nmore\n", "old\nend\n"]);
    const p = await run("{print $1 | \"sort\"} END{close(\"sort\"); print \"done\"; \"da\" \"te\" | getline d; print d; print system(\"ls\"); print 1 | \"wc\"}", "b\na\n");
    expect(p.out).toBe("a\nb\ndone\ndate\nls\nagain\n0\n1\n");
    expect(p.ran).toEqual([["sort", "b\na\n"], ["date", null], ["ls", null], ["wc", "1\n"]]);
  });

  test("how it went", async () => {
    expect((await run("NR==2{exit 4} END{print \"end\"}")).code).toBe(4);
    expect((await run("BEGIN{exit 3} END{exit}")).code).toBe(3);
    expect((await run("1")).code).toBe(0);
  });

  test.each([
    ["BEGIN{print a{", "syntax error at or near {"], ["{print $1", "syntax error at or near the end"], ["BEGIN{\nf(1)}", "function f never defined"], ["BEGIN{print \"abc}", "runaway string constant"], ["/(/", "Unmatched ("],
    ["BEGIN{x[1]=1; x=2}", "can't use array x as a scalar"], ["BEGIN{$(-1)=2}", "negative field index"], ["BEGIN{return}", "return outside function body"], ["BEGIN{print > \"/root/x\"}", "Permission denied"], ["function f(n){return f(n+1)} BEGIN{f(1)}", "calls itself"], ["BEGIN{x=\"a\"; while(1) x=x x}", "out of memory"],
  ])("does not understand %s, and says so", async (program, why) => {
    const e = await run(program).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(AwkFault);
    expect((e as Error).message).toContain(why);
  });

  test("can be stopped, whatever it is doing", async () => {
    class Enough extends Error {}
    for (const p of ["BEGIN{while(1);}", "BEGIN{for(;;){}}", "BEGIN{do x++; while(1)}", "function f(){} BEGIN{for(;;) f()}"]) {
      let n = 0;
      const rest = async () => {
        if (++n > 3) throw new Enough();
      };
      expect(await run(p, "", { rest }).catch((x: unknown) => x)).toBeInstanceOf(Enough);
    }
  });
});

test("printf, as C would have it", () => {
  const said: Array<[string, Array<string | number>, string]> = [
    ["%5.2f|%-5d|%05d|%+d|% d", [3.14159, 42, -42, 42, 42], " 3.14|42   |-0042|+42| 42"],
    ["%x|%X|%#x|%o|%#o|%u", [255, 255, 255, 8, 8, -1], "ff|FF|0xff|10|010|18446744073709551615"],
    ["%e|%G|%g|%g|%g|%#.3g", [12345.678, 1e-10, 1e10, 0.0001, 1234567, 1], "1.234568e+04|1E-10|1e+10|0.0001|1.23457e+06|1.00"],
    ["%.0f %.0f %.0f %.1f %.2f", [0.5, 1.5, 2.5, 0.25, 1.005], "0 2 2 0.2 1.00"],
    ["%*d|%-*d|%.*f|%.3d", [5, 42, 5, 42, 2, 3.14159, 5], "   42|42   |3.14|005"],
    ["%.3s|%-6s|%6s|%c%c|%5c", ["abcdef", "ab", "ab", "xyz", 72, "y"], "abc|ab    |    ab|xH|    y"],
    ["%d%% %i %s %s", ["12abc", -3.9, 0.1234567, 1e6], "12% -3 0.123457 1000000"],
    ["%.2f %f %5s|%s|%d", [-0.001, 1e22, "inf"], "-0.00 10000000000000000000000.000000   inf||0"],
    ["%z 100%% %", [], "%z 100% %"],
  ];
  for (const [f, args, out] of said) expect(format(f, args)).toBe(out);
});

test("patterns, from one dialect to the other", () => {
  const has = (re: string, text: string, extended: boolean) => new RegExp(source(text, extended)).exec(re)?.[0];
  const said: Array<[pattern: string, extended: boolean, text: string, found: string | undefined]> = [
    ["a+b", false, "aab a+b", "a+b"], ["a+b", true, "aab a+b", "aab"], ["*a", false, "b*a", "*a"], ["\\(^a\\)\\|b$", false, "xb", "b"], ["a^b$c", false, "a^b$c", "a^b$c"],
    ["a\\{2,\\}", false, "baaa", "aaa"], ["a{,2}b", true, "aaab", "aab"], ["a{x", true, "a{x", "a{x"], ["[]a]+", true, "x]a]", "]a]"], ["[^]a]", true, "]ab", "b"], ["[\\.]", false, "\\", "\\"], ["[a-c-]*", false, "a-d", "a-"],
    ["[[:upper:][:digit:]_]+", true, "abC4_d", "C4_"], ["\\<b\\w*\\>", false, "ab bc", "bc"], ["(.)\\1", true, "abba", "bb"], ["a*?b", true, "aab", "aab"], [".", false, "\n", "\n"], ["cat|category", true, "category", "category"], ["a/b-c", true, "a/b-c", "a/b-c"],
  ];
  for (const [pattern, extended, text, found] of said) expect([pattern, has(text, pattern, extended)]).toEqual([pattern, found]);
  for (const bad of ["(", ")", "[a", "a\\", "[b-a]", "[[:cat:]]", "\\1", "a{2,1}"]) expect(() => source(bad, true)).toThrow();
});
