import { describe, expect, test } from "bun:test";
import { compile, jq, JqFault, type Json, many, show } from "../src/client/tty/jq";
import { Snake, SnakeFault, type SnakeHost } from "../src/client/tty/snake";

// What is expected here was said by jq 1.6 and Python 3.11 first. Only the words for a filter that cannot be read are ours.

const LAKE = `{"name":"Cirno","n":7,"friends":[{"name":"Daiyousei","age":14,"team":"blue"},{"name":"Marisa","age":25,"team":"red"},{"name":"Mystia","age":31,"team":"blue"}],"meta":{"tags":["ice","lake"],"none":null}}`;
const line = (v: Json): string => show(v, { compact: true, sorted: false, colour: false });
/** All that comes out, a line each, and the complaint if there was one. */
function said(filter: string, input = LAKE): string {
  const out: string[] = [];
  try {
    for (const v of jq(filter, many(input)[0]!, { who: "Aya" })) out.push(line(v));
  } catch (e) {
    if (!(e instanceof JqFault)) throw e;
    out.push(`! ${e.message}`);
  }
  return out.join("\n");
}

describe("jq", () => {
  const cases: Array<[string, string]> = [
    [".name, .[\"n\"], .meta.none.deeper", '"Cirno"\n7\nnull'],
    [".friends[-1].name, (.friends[:2] | length), .friends[1:][0].age", '"Mystia"\n2\n25'],
    [".friends | map(select(.age > 20) | .name)", '["Marisa","Mystia"]'],
    ['.friends[] | "\\(.name) is \\(.age)"', '"Daiyousei is 14"\n"Marisa is 25"\n"Mystia is 31"'],
    ["[.friends[] | {name, old: (.age >= 30)}] | .[2]", '{"name":"Mystia","old":true}'],
    [".friends | group_by(.team) | map({(.[0].team): length}) | add", '{"blue":2,"red":1}'],
    [".friends | (map(.age) | add / length | floor), max_by(.age).name, (sort_by(-.age) | first.name)", '23\n"Mystia"\n"Mystia"'],
    ["reduce .friends[] as {$name, $age} ({}; .[$name] = $age)", '{"Daiyousei":14,"Marisa":25,"Mystia":31}'],
    ["[foreach (1, 2, 3) as $i (0; . + $i; [$i, .])]", "[[1,1],[2,3],[3,6]]"],
    ["[paths(scalars) | map(tostring) | join(\".\")] | .[:3]", '["name","n","friends.0.name"]'],
    ["del(.friends, .meta) | with_entries(.value |= tostring) | keys", '["n","name"]'],
    [".friends[0].age += 1 | (.friends[] | select(.name == \"Marisa\") | .age) |= . * 2 | [.friends[].age]", "[15,50,31]"],
    ["[1,2,3,4] | (.[1:3] = [9]), del(.[0, 2]), (.[-1] |= -.)", "[1,9,4]\n[2,4]\n[1,2,3,-4]"],
    [".a.b[2] = 1 | .a", '{"b":[null,null,1]}'],
    [".missing // \"none\", (.missing[0]? // 5), (.name | .x?)", '"none"\n5'],
    ["try error({code: 9}) catch .code, (try (.name | keys) catch .)", '9\n"string (\\"Cirno\\") has no keys"'],
    ["def fac: if . <= 1 then 1 else . * (. - 1 | fac) end; [range(6) | fac]", "[1,1,2,6,24,120]"],
    ["def f(g; $x): [g, $x + (10 | g)]; f(. * 2; 1)?, f(1; 2)", "[1,3]"],
    ["label $out | foreach (1, 2, 3, 4) as $i (0; . + $i; if . > 5 then ., break $out else . end)", "1\n3\n6"],
    ["[1 | while(. < 20; . * 3)], (1 | until(. > 20; . * 3))", "[1,3,9]\n27"],
    ["[(1, 2) + (10, 20)], [range(0; 10; 4)], {a: (1, 2)}", '[11,12,21,22]\n[0,4,8]\n{"a":1}\n{"a":2}'],
    ['[3, "a", null, true, [1], {}, false, 1] | sort', '[null,false,true,1,3,"a",[1],{}]'],
    ['{"b": 2, "10": 3, "9": 4} | ., keys', '{"b":2,"10":3,"9":4}\n["10","9","b"]'],
    ["[1e1000, 1e17, 1e-5, 0.1 + 0.2, 3.0, -0, nan], -7 % 3, 7 / 2", "[1.7976931348623157e+308,1e+17,1e-05,0.30000000000000004,3,-0,null]\n-1\n3.5"],
    ['{a: {b: 1}} * {a: {c: 2}}, ("a" * 3), ("x,y" / ","), ([1, 2, 1] - [1])', '{"a":{"b":1,"c":2}}\n"aaa"\n["x","y"]\n[2]'],
    ['"test 12 ab 3" | [scan("[0-9]+")], gsub("(?<d>\\\\d)"; "<\\(.d)>"), sub("t"; "T"), test("AB"; "i")', '["12","3"]\n"test <1><2> ab <3>"\n"Test 12 ab 3"\ntrue'],
    ['"2026-12-27" | capture("(?<y>\\\\d+)-(?<m>\\\\d+)"), [match("2"; "g").offset], split("-")', '{"y":"2026","m":"12"}\n[0,2,6,8]\n["2026","12","27"]'],
    ['["a\\"b", 1, null, true] | @csv, @tsv, @json, @sh', '"\\"a\\"\\"b\\",1,,true"\n"a\\"b\\t1\\t\\ttrue"\n"[\\"a\\\\\\"b\\",1,null,true]"\n"\'a\\"b\' 1 null true"'],
    ['"é&<" | @uri, @html, @base64, (@base64 | @base64d), length, utf8bytelength', '"%C3%A9%26%3C"\n"é&amp;&lt;"\n"w6kmPA=="\n"é&<"\n3\n4'],
    ['[[1, 2], [3]] | flatten, transpose, contains([[1]])', "[1,2,3]\n[[1,3],[2,null]]\ntrue"],
    ['[1, [2]] | walk(if type == "number" then . + 1 else . end), tojson, ("[1]" | fromjson)', '[2,[3]]\n"[1,[2]]"\n[1]'],
    ['$who, ("abab" | indices("ab"), rindex("b")), (0 | todate)', '"Aya"\n[0,2]\n3\n"1970-01-01T00:00:00Z"'],
    ["# nothing but a remark", LAKE],
    // As the manual has it. The jq 1.6 this was compared with thinks otherwise
    ["[limit(4; 1 | repeat(. * 2))]", "[1,2,4,8]"],
    ["[1, 2, 3] | .[] |= empty, [limit(0; 1, 2)], (if false then 1 end)", "[]\n[]\n[1,2,3]"],
    [".name.x", '! Cannot index string with string "x"'],
    [".name[]", '! Cannot iterate over string ("Cirno")'],
    [".friends + 1", '! array ([{"name":"D...) and number (1) cannot be added'],
    ['"x" | tonumber', "! Invalid numeric literal at EOF at line 1, column 1 (while parsing 'x')"],
    ["1 / (0, 1)", "! number (1) and number (0) cannot be divided because the divisor is zero"],
    ["path(1 | .a)", '! Invalid path expression near attempt to access element "a" of 1'],
    ["nonsense(1)", "! nonsense/1 is not defined at <top-level>, line 1"],
    [".a | $b", "! $b is not defined at <top-level>, line 1"],
    ["[1, 2", "! syntax error, unexpected end of filter at <top-level>, line 1"],
  ];
  test.each(cases)("%s", (filter, want) => expect(said(filter)).toBe(want));

  test("a filter that cannot be read says so at once, and one that never ends is lazy, and ends", () => {
    expect(() => compile(".a |", {})).toThrow(JqFault);
    const some: Json[] = [];
    for (const v of jq("repeat(1)", null, {})) if (some.push(v) === 3) break;
    expect(some).toEqual([null, 1, 1]);
    expect(said("def f: 1 + f; f")).toStartWith("! stack overflow");
    // Some millions of steps, and `try` does not catch the end of them
    expect(said("try last(range(1e12)) catch 5")).toStartWith("! this filter would never have ended");
  }, 60_000);

  test("several values in one text, and where a mistake is", () => {
    expect(many(' 1 "a"\n[2]{"b":null} ').map(line)).toEqual(["1", '"a"', "[2]", '{"b":null}']);
    const wrong: Array<[string, string]> = [
      ['{"a":1', "Unfinished JSON term at EOF at line 1, column 6"],
      ["[1,]", "Expected another array element at line 1, column 4"],
      ["{a:1}", "Invalid numeric literal at line 1, column 3"],
      ['{"a":1}\n{"b":tru}', "Invalid literal at line 2, column 9"],
      ['"abc', "Unfinished string at EOF at line 1, column 4"],
      ["]", "Unmatched ']' at line 1, column 1"],
    ];
    for (const [text, why] of wrong) expect(() => many(text)).toThrow(why);
  });

  test("printing: indented, sorted, in colour", () => {
    const v = many('{"b":[1,{}],"a":"x"}')[0]!;
    expect(show(v, { compact: false, sorted: true, colour: false })).toBe('{\n  "a": "x",\n  "b": [\n    1,\n    {}\n  ]\n}');
    expect(show(null, { compact: true, sorted: false, colour: true })).toBe("\x1b[90mnull\x1b[0m");
  });
});

/** Everything on the screen, and then the last line of the traceback with its number. */
async function ran(text: string, typed: string[] = [], files: Record<string, string> = {}): Promise<string> {
  let out = "";
  const host: SnakeHost = {
    out: (t) => void (out += t), ask: async (p) => ((out += p), typed.shift() ?? null), rest: async () => {},
    read: (f) => files[f] ?? new Error("No such file or directory"), write: (f, t, more) => ((files[f] = (more ? (files[f] ?? "") : "") + t), null),
  };
  try {
    await new Snake(host, ["game.py", "9"]).run(text);
  } catch (e) {
    if (!(e instanceof SnakeFault)) throw e;
    out += `${e.line}! ${e.message}`;
  }
  return out;
}

describe("a small Python", () => {
  const values: Array<[string, string]> = [
    ["2 ** 100, 7 // -2, -7 % 3, 7 / 2, -7.5 // 2, 2 ** -1", "(1267650600228229401496703205376, -4, 2, 3.5, -4.0, 0.5)"],
    ["0.1 + 0.2, 1e16, 1e-5, 3.0, 10 ** 25 / 10 ** 5, round(2.5), round(2.675, 2)", "(0.30000000000000004, 1e+16, 1e-05, 3.0, 1e+20, 2, 2.67)"],
    ["True + 1, 1 == 1.0, 1 < 2 < 3, not [], 0 or 'x', None is None", "(2, True, True, True, 'x', True)"],
    ["'abcdef'[::-1], 'abc'[-1], [1, 2, 3][1:], (1,) * 2, range(10)[2:5]", "('fedcba', 'c', [2, 3], (1, 1), range(2, 5))"],
    ["[x * y for x in range(3) for y in range(3) if x != y], {x: x ** 2 for x in range(3)}, {3, 1, 2}", "([0, 0, 0, 2, 0, 2], {0: 0, 1: 1, 2: 4}, {1, 2, 3})"],
    ["f'{3.14159:.2f}|{42:05d}|{1234567:,}|{\"a\":^5}|{255:#x}|{0.5:.0%}|{5=}|{\"q\"!r}'", "\"3.14|00042|1,234,567|  a  |0xff|50%|5=5|'q'\""],
    ["'%s is %d, %.1f%% %5s|%-4d|' % ('x', 9, 2.5, 'r', 7), '{0}{1}{0} {n:>4}'.format('a', 'b', n=1)", "('x is 9, 2.5%     r|7   |', 'aba    1')"],
    ["' a b '.split(), 'a,b'.split(','), '-'.join('abc'), 'hello'.replace('l', 'L', 1), 'x'.zfill(3), 'hi there'.title()", "(['a', 'b'], ['a', 'b'], 'a-b-c', 'heLlo', '00x', 'Hi There')"],
    ["sorted('bca', reverse=True), sorted(['bb', 'a'], key=len), max({'a': 3, 'b': 5}.items(), key=lambda p: p[1])", "(['c', 'b', 'a'], ['a', 'bb'], ('b', 5))"],
    ["list(zip('ab', [1, 2])), list(enumerate('a', 1)), list(map(str, [1])), sum(x for x in range(5)), divmod(-7, 2)", "([('a', 1), ('b', 2)], [(1, 'a')], ['1'], 10, (-4, 1))"],
    ["{1, 2} & {2}, {1} | {2}, {'a': 1}.get('b', 0), {'a': 1}.items(), {**{'a': 1}, 'b': 2}, [*'ab']", "({2}, {1, 2}, 0, dict_items([('a', 1)]), {'a': 1, 'b': 2}, ['a', 'b'])"],
    ["int('ff', 16), int(-3.9), float('1e3'), chr(12354), ord('a'), hex(255), bin(5), pow(2, 10, 1000)", "(255, -3, 1000.0, 'あ', 97, '0xff', '0b101', 24)"],
    ["(lambda *a, k=1, **r: (a, k, r))(1, 2, z=3), 5 if 0 else 6, len('😀日本')", "(((1, 2), 1, {'z': 3}), 6, 3)"],
  ];
  test.each(values)("%s", async (text, want) => expect(await ran(`print(repr((${text})))`)).toBe(`${want}\n`));

  const faults: Array<[string, string]> = [
    ["print(x)", "NameError: name 'x' is not defined"],
    ["1 / 0", "ZeroDivisionError: division by zero"],
    ["'a' + 1", 'TypeError: can only concatenate str (not "int") to str'],
    ["1 + 'a'", "TypeError: unsupported operand type(s) for +: 'int' and 'str'"],
    ["[1][5]", "IndexError: list index out of range"],
    ["{}['k']", "KeyError: 'k'"],
    ["int('x')", "ValueError: invalid literal for int() with base 10: 'x'"],
    ["''.nope", "AttributeError: 'str' object has no attribute 'nope'"],
    ["(lambda x: x)()", "TypeError: <lambda>() missing 1 required positional argument: 'x'"],
    ["a, b = 1, 2, 3", "ValueError: too many values to unpack (expected 2)"],
    ["assert 1 > 2, 'no'", "AssertionError: no"],
    ["raise ValueError", "ValueError"],
    ["import nowhere.at_all", "ModuleNotFoundError: No module named 'nowhere'"],
    ["open('gone.txt')", "FileNotFoundError: [Errno 2] No such file or directory: 'gone.txt'"],
    ["def f(n): return f(n + 1)\nf(0)", "RecursionError: maximum recursion depth exceeded"],
    ["exec('1')", "NameError: name 'exec' is not defined"],
    ["print('a'", "SyntaxError: '(' was never closed"],
    ["if True\n  pass", "SyntaxError: expected ':'"],
    ["if True:\npass", "IndentationError: expected an indented block after 'if' statement on line 1"],
    ["x = 'abc", "SyntaxError: unterminated string literal (detected at line 1)"],
    ["import sys\nsys.exit(3)", "SystemExit: 3"],
  ];
  test.each(faults)("%s", async (text, want) => expect((await ran(text)).replace(/^\d+! /, "")).toBe(want));

  const programs: Array<[string, string, string]> = [
    ["loops", "for i in range(1, 6):\n    if i == 2: continue\n    if i == 5: break\n    print(i, end=' ')\nelse:\n    print('no')\nwhile i:\n    i -= 1\nelse:\n    print('done', i)", "1 3 4 done 0\n"],
    ["functions", "def outer():\n    n = 0\n    def up(by=1, *rest, **more):\n        nonlocal n\n        n += by + len(rest) + len(more)\n        return n\n    return up\nf = outer()\nf(); f(2, 0, z=1)\nprint(f())", "6\n"],
    ["classes", "class A:\n    def __init__(self, n): self.n = n\n    def hi(self): return f'A{self.n}'\n    def __repr__(self): return f'<{self.hi()}>'\n    def __add__(self, o): return A(self.n + o.n)\nclass B(A):\n    def hi(self): return 'B' + super().hi()\nprint(B(1), [B(2)], A(1) + B(3), isinstance(B(1), A))\nA(1).zz", "<BA1> [<BA2>] <A4> True\n9! AttributeError: 'A' object has no attribute 'zz'"],
    ["exceptions", "class Cold(Exception): pass\ndef f():\n    try:\n        raise Cold('brr', 9)\n    except (KeyError, Cold) as e:\n        print(e, repr(e))\n        return 1\n    finally:\n        print('finally')\nprint(f())\ntry: pass\nexcept Exception: pass\nelse: print('else')\ntry: 1 / 0\nexcept ArithmeticError: raise Cold", "('brr', 9) Cold('brr', 9)\nfinally\n1\nelse\n15! Cold"],
    ["generators", "def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\nfor x in fib():\n    if x > 20: break\n    print(x, end=' ')\ng = (x * x for x in range(3))\nprint(next(g), list(g), next(g, 'over'))", "0 1 1 2 3 5 8 13 0 [1, 4] over\n"],
    ["unpacking", "a, *b = [1, 2, 3]\n(x, y), z = (4, 5), 6\na, z = z, a\nl = [1, 2, 3, 4]\nl[1:3] = ['x']\ndel l[0]\nl += (9,)\nprint(a, b, x, y, z, l)", "6 [2, 3] 4 5 1 ['x', 4, 9]\n"],
    ["modules", "import math, sys\nfrom collections import Counter, defaultdict\nfrom functools import lru_cache\nfrom itertools import product\n@lru_cache(None)\ndef f(n): return n if n < 2 else f(n - 1) + f(n - 2)\nd = defaultdict(list)\nd['a'].append(1)\nprint(math.pi, math.floor(2.5), math.sqrt(9), sys.argv, f(80), Counter('aab'), d, len(list(product('ab', repeat=3))))", "3.141592653589793 2 3.0 ['game.py', '9'] 23416728348467685 Counter({'a': 2, 'b': 1}) defaultdict(<class 'list'>, {'a': [1]}) 8\n"],
    ["files", "with open('a.txt', 'w') as f:\n    f.write('one\\ntwo\\n')\nwith open('a.txt', 'a') as f: f.write('three')\nfor l in open('a.txt'): print(l.strip().upper())\nprint(open('a.txt').read().count('\\n'))", "ONE\nTWO\nTHREE\n2\n"],
    ["questions", "n = int(input('How many? '))\nfor _ in range(n): print(input()[::-1])\ninput('more? ')", "How many? olleh\neyb\nmore? 3! EOFError: EOF when reading a line"],
    ["where", "def f(x):\n    return x + 1\nprint('a')\nf('b')", 'a\n2! TypeError: can only concatenate str (not "int") to str'],
  ];
  test.each(programs)("%s", async (_, text, want) => expect(await ran(text, ["2", "hello", "bye"])).toBe(want));

  test("the prompt waits for the end of a block, and says what an expression is", async () => {
    let out = "";
    const py = new Snake({ out: (t) => void (out += t), ask: async () => null, rest: async () => {}, read: () => new Error("no"), write: () => null }, [""]);
    const typed: Array<[string, string, string]> = [
      ["1 + 1", "done", "2\n"], ["_ * 2, 'a'", "done", "(4, 'a')\n"], ["None", "done", ""], ["f(", "more", ""], ["'''a", "more", ""],
      ["def f(x):", "more", ""], ["def f(x):\n    return x", "more", ""], ["def f(x):\n    return x\n", "done", ""], ["f(\n3)", "done", "3\n"],
      ["class A:\n  def m(self):", "more", ""], ["for i in range(2): i", "more", ""], ["for i in range(2): i\n", "done", "0\n1\n"], ["# nothing", "done", ""],
    ];
    for (const [text, state, want] of typed) {
      out = "";
      expect([text, await py.enter(text), out]).toEqual([text, state as "more", want]);
    }
    await expect(py.enter("1 +")).rejects.toThrow("SyntaxError: invalid syntax");
    await expect(py.enter("if 1:\nx")).rejects.toThrow("IndentationError");
  });

  test("whoever is waiting can stop it, and no except can keep them", async () => {
    class Enough extends Error {}
    let n = 0;
    const host: SnakeHost = { out: () => {}, ask: async () => null, read: () => "", write: () => null, rest: async () => {
      if (++n > 3) throw new Enough();
    } };
    await expect(new Snake(host, []).run("while True:\n    try:\n        while True: pass\n    except BaseException: pass\n    finally: pass")).rejects.toThrow(Enough);
  });
});
