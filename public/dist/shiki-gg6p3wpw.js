import{qc as Jq}from"./main-kepknw24.js";import{gd as Qq,hd as Vq,md as Zq}from"./main-xbb99b78.js";import{Bd as j,Cd as u,Dd as W,Ed as N,Fd as Cq,Gd as P,Hd as Gq,de as v,ne as A,oe as Kq,rd as Bq,re as h,vd as g}from"./main-nf49ggka.js";import"./main-vy8cccjz.js";import"./main-te8p1dhe.js";function x(q){return[...q.matchAll(/^\s*(?:check|assert_eq|expect)\s+(-?\d+)\s+(-?\d+)\s+(-?\d+)\s*$/gm)].map((z)=>({of:[Number(z[1]),Number(z[2])],want:Number(z[3])}))}var $q=[["$1 + $2","adds them",(q,z)=>q+z],["$1 - $2","takes the second from the first",(q,z)=>q-z],["$1 * $2","multiplies them",(q,z)=>q*z],["$1 / $2","divides them",(q,z)=>Math.trunc(q/z)],["$1 % $2","keeps what is left over",(q,z)=>q%z],["$1 ** $2","raises the one to the other",(q,z)=>q**z]],Xq=(q)=>q.length<2?void 0:$q.find(([,,z])=>q.every(({of:B,want:G})=>z(B[0],B[1])===G));function Fq(q,z){let B=Array.from({length:q.length+1},(G,C)=>[C,...Array(z.length).fill(0)]);for(let G=1;G<=z.length;G++)B[0][G]=G;for(let G=1;G<=q.length;G++)for(let C=1;C<=z.length;C++)if(B[G][C]=Math.min(B[G-1][C]+1,B[G][C-1]+1,B[G-1][C-1]+Number(q[G-1]!==z[C-1])),G>1&&C>1&&q[G-1]===z[C-2]&&q[G-2]===z[C-1])B[G][C]=Math.min(B[G][C],B[G-2][C-2]+1);return B[q.length][z.length]}var o=(q,z)=>[...new Set(z)].filter((B)=>B!==q&&B.length>1).map((B)=>[Fq(q,B),B]).filter(([B,G])=>B<=(Math.min(G.length,q.length)>4?2:1)).sort((B,G)=>B[0]-G[0])[0]?.[1],Pq="print range len input int str float list dict set sum min max sorted enumerate zip map filter open abs round reversed isinstance".split(" "),S=(q,z,B)=>q.split(`
`).map((G,C)=>C===z-1?B(G):G).join(`
`),r=(q)=>new RegExp(`(?<![\\w.])${q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(?!\\w)`,"g");function n(q,z,B,G="",C=[]){let K=(J,V)=>J===z?null:{text:J,why:V};if(/\.json$/.test(q))return K(z.replace(/,(\s*[}\]])/g,"$1"),"There was a comma after the last thing in the list. JSON does not forgive that. Nor does Lady Yukari");if(/\.py$/.test(q)||/^#!.*python/.test(z)){let J=Number([...B.matchAll(/line (\d+)/g)].pop()?.[1]??0),V=z.split(`
`)[J-1]??"",Q=/name '(\w+)' is not defined/.exec(B)?.[1];if(Q){let Z=o(Q,[...Pq,...[...z.matchAll(/(?:\bdef\s+|\bfor\s+|\bimport\s+|^\s*)([A-Za-z_]\w*)(?=\s*(?:=[^=]|\(|\s+in\b|$))/gm)].map((_)=>_[1])]);return Z?K(z.replace(r(Q),Z),`\`${Q}\` does not exist. \`${Z}\` does. It is one paw away on the keyboard`):null}if(/IndentationError|expected an indented block/.test(B)){let Z=z.split(`
`),_=Z.findIndex((X,F)=>/:\s*(#.*)?$/.test(X)&&Z[F+1]?.trim()&&/^\s*/.exec(Z[F+1])[0].length<=/^\s*/.exec(X)[0].length);return _<0?null:K(S(z,_+2,(X)=>`${/^\s*/.exec(Z[_])[0]}    ${X.trim()}`),"What is inside something has to stand further in. It is the same with foxes and shrines")}if(/SyntaxError/.test(B)){if(/^\s*(if|elif|else|for|while|def|class|try|except|finally|with)\b[^:]*$/.test(V))return K(S(z,J,(_)=>(/^\s*(if|elif|while)\b[^=!<>]*[^=!<>]=[^=]/.test(_)?_.replace(/([^=!<>])=([^=])/,"$1==$2"):_).trimEnd()+":"),"There was no colon at the end of that line");if(/^\s*(if|elif|while)\b.*[^=!<>]=[^=]/.test(V))return K(S(z,J,(_)=>_.replace(/([^=!<>])=([^=])/,"$1==$2")),"One `=` tells it something, two ask it something. This was meant to be a question");let Z=(V.match(/\(/g)?.length??0)-(V.match(/\)/g)?.length??0);if(Z>0)return K(S(z,J,(_)=>_.trimEnd()+")".repeat(Z)),"A bracket was opened, and nobody closed it. That is how gaps happen")}if(/list index out of range/.test(B))return K(z.replace(/range\(len\((\w+)\)\s*\+\s*1\)/g,"range(len($1))").replace(/range\(1,\s*len\((\w+)\)\s*\+\s*1\)/g,"range(len($1))"),"It went one further than there is. Off by one. I have nine tails, I know how that happens");if(/can only concatenate str/.test(B))return K(S(z,J,(Z)=>Z.replace(/((["'])(?:(?!\2).)*\2\s*\+\s*)(?!str\()([A-Za-z_][\w.]*(?:\((?:[^()]|\([^()]*\))*\)|\[[^\]]*\])?)(?![\w(])/g,"$1str($3)")),"A number and a word do not add up until the number says that it is a word");return null}if(/\.sh$/.test(q)||/^#!.*sh\b/.test(z)){let J=/sh: ([\w.-]+): (?:command )?not found|^([\w-]+): command not found/m.exec(B),V=J?.[1]??J?.[2];if(V&&r(V).test(z)){let F=o(V,C);if(F)return K(z.replace(r(V),F),`There is no \`${V}\`. There is \`${F}\``)}let Q=(F)=>z.replace(/#.*$/gm,"").match(F)?.length??0;if(/syntax error|unexpected end/i.test(B)){for(let[F,Y]of[[/(?:^|[;\s])if\s/g,"fi"],[/(?:^|[;\s])do(?=\s|$)/gm,"done"],[/(?:^|[;\s])case\s/g,"esac"]])if(Q(F)>Q(new RegExp(`(?:^|[;\\s])${Y}(?=[;\\s]|$)`,"gm")))return K(`${z.trimEnd()}
${Y}
`,`Something was begun and never ended. It wanted a \`${Y}\``)}let Z=Xq(x(G)),_=z.split(`
`),X=_.map((F)=>/^\s*echo\s+("?-?\d+"?|\$\(\(.*\)\)|"\$\(\(.*\)\)")\s*$/.test(F)).lastIndexOf(!0);if(Z&&X>=0)return K(S(z,X+1,(F)=>`${/^\s*/.exec(F)[0]}echo $((${Z[0]}))`),/echo\s+"?-?\d/.test(_[X])?`It did not look at what it was given. It says ${/-?\d+/.exec(_[X])[0]} to everybody. From the tests I can tell that it ${Z[1]}`:`The sum was the wrong one. All of the tests agree if it ${Z[1]}`)}return null}var l={python:"py",py:"py",shell:"sh",bash:"sh",sh:"sh",c:"c",rust:"rs",go:"go",golang:"go",javascript:"js",js:"js",node:"js",java:"java",ruby:"rb",lua:"lua",lean:"lean"},Tq={py:[`print("Hello, Gensokyo!")
`,"python3 @"],sh:[`#!/bin/sh
echo "Hello, Gensokyo!"
`,"sh @"],c:[`#include <stdio.h>

int main(void) {
    printf("Hello, Gensokyo!\\n");
    return 0;
}
`,"gcc @ -o hello && ./hello"],rs:[`fn main() {
    println!("Hello, Gensokyo!");
}
`,"rustc @ -o hello && ./hello"],go:[`package main

import "fmt"

func main() {
    fmt.Println("Hello, Gensokyo!")
}
`,"go run @"],js:[`console.log("Hello, Gensokyo!");
`,"node @"],java:[`public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Gensokyo!");
    }
}
`,"java @"],rb:[`puts "Hello, Gensokyo!"
`,"ruby @"],lua:[`print("Hello, Gensokyo!")
`,"lua @"],lean:[`def main : IO Unit := do
  IO.println "Hello, Gensokyo!"
`,"lean @"]},Uq=[[/fizz\s*buzz/i,"fizzbuzz",`for n in range(1, 31):
    word = ("Fizz" if n % 3 == 0 else "") + ("Buzz" if n % 5 == 0 else "")
    print(word or n)
`],[/prime|素数/i,"primes",`def primes(limit):
    sieve = [True] * (limit + 1)
    for n in range(2, limit + 1):
        if sieve[n]:
            yield n
            for m in range(n * n, limit + 1, n):
                sieve[m] = False


print(*primes(99))
`],[/fib/i,"fibonacci",`def fibonacci(count):
    a, b = 0, 1
    for _ in range(count):
        yield a
        a, b = b, a + b


print(*fibonacci(20))
`],[/factorial|階乗/i,"factorial",`def factorial(n):
    return 1 if n < 2 else n * factorial(n - 1)


for n in range(1, 10):
    print(f"{n}! = {factorial(n)}")
`],[/\bsort/i,"sort",`def sort(items):
    """Quick. The first one stands still, and everybody else goes to one side of it."""
    if len(items) < 2:
        return items
    first, *rest = items
    return sort([x for x in rest if x < first]) + [first] + sort([x for x in rest if x >= first])


print(sort([9, 4, 9, 5, 1, 8, 8, 5]))
`],[/hanoi|tower/i,"hanoi",`def move(n, a, b, c):
    if n == 0:
        return 0
    return move(n - 1, a, c, b) + 1 + move(n - 1, c, b, a)


for n in range(1, 10):
    print(f"{n} pagodas: {move(n, 'left', 'right', 'middle')} moves")
`],[/danmaku|bullet|弾幕/i,"danmaku",`from math import cos, sin, pi

size = 21
sky = [[" "] * size for _ in range(size)]
for arm in range(5):
    for r in range(1, 10):
        angle = 2 * pi * arm / 5 + r / 4
        sky[round(10 + r * sin(angle))][round(10 + r * cos(angle))] = "*"
sky[10][10] = "@"
for row in sky:
    print(" ".join(row).rstrip())
`],[/calculator|\bsum\b|add(s|ing)?\s+(two|numbers)|足し算/i,"add",`import sys

numbers = [int(a) for a in sys.argv[1:]] or [1, 1]
print(" + ".join(map(str, numbers)), "=", sum(numbers))
`],[/guess|game|ゲーム/i,"guess",`import random

secret = random.randint(1, 99)
print("I am thinking of a number from 1 to 99. It is not 9.")
for turn in range(1, 8):
    try:
        guess = int(input("> "))
    except (ValueError, EOFError):
        break
    if guess == secret:
        print(f"Yes. In {turn}.")
        break
    print("higher" if guess < secret else "lower")
else:
    print(f"It was {secret}.")
`]],Wq=[[/haiku|俳句|poem|詩/i,"haiku.txt",`nine tails, one abacus
the border holds until dawn
she is still asleep
`],[/apolog|sorry|excuse|謝罪|言い訳/i,"apology.txt",`Dear Miss Kamishirasawa,

I am sorry that my homework is late. It was finished. Then somebody ate the
part of history in which I had finished it. I do not wish to say who.

Please find it attached next week.

  (dictated to a fox)
`],[/thesis|essay|report|論文|レポート|作文/i,"essay.md",`# On Borders

## 1. Introduction

There are borders. This essay is on one side of one.

## 2. Method

We looked at it. It looked back.

## 3. Results

| Side | Things on it |
| :--- | :--- |
| This | tea |
| That | also tea, but in cans |

## 4. Conclusion

More research is needed, and somebody to pay for it. (Reimu, personal communication.)
`],[/shopping|買い物/i,"shopping.txt",`fried tofu
fried tofu
fish (for Chen)
fried tofu
`],[/cv|resume|履歴書/i,"cv.md",`# You

- **Now:** a student, on paper
- **Before that:** outside
- **Skills:** has met a fox and stayed polite
- **References:** a shrine maiden (she will ask for a donation first)
`]];function a(q,z=[]){let B=/\b(?:in|using|as)\s+(\w+)|\b(python|bash|shell|rust|golang|javascript|java|ruby|lua|lean)\b|\b(c|go|js|py|sh)\b(?=\s+(?:program|script|file|code))|(\w+)\s*で/i.exec(q),G=/(?:^|[\s`"'(])([\w./-]+\.(\w{1,5}))\b/.exec(q),C=G&&Object.values(l).includes(G[2])?G[2]:l[(B?.[1]??B?.[2]??B?.[3]??B?.[4]??"").toLowerCase()],K=(J,V,Q)=>{let Z=G?.[1]??J;return{name:Z,text:V,...Q?{run:Q.replace("@",Z)}:{}}};if(/hello|こんにちは/i.test(q)&&!/readme/i.test(q)){let J=C??"py",[V,Q]=Tq[J];return K(J==="java"?"Hello.java":`hello.${J}`,V,Q)}for(let[J,V,Q]of Uq)if(J.test(q)){if(C==="sh"&&V==="fizzbuzz")return K("fizzbuzz.sh",`#!/bin/sh
for n in $(seq 1 30); do
  word=""
  [ $((n % 3)) -eq 0 ] && word="Fizz"
  [ $((n % 5)) -eq 0 ] && word="\${word}Buzz"
  echo "\${word:-$n}"
done
`,"sh @");return C&&C!=="py"?null:K(`${V}.py`,Q,/input\(/.test(Q)?void 0:"python3 @")}for(let[J,V,Q]of Wq)if(J.test(q))return K(V,Q);if(/readme/i.test(q))return K("README.md",`# ${z[0]??"This"}

A directory. It has ${z.length>1?z.slice(1).map((J)=>`\`${J}\``).join(", "):"nothing"} in it.

${z.includes("Makefile")?`    make

`:""}## Contributing

Please do. There is a box.
`);if(/docker\s*file/i.test(q))return K("Dockerfile",`FROM alpine
WORKDIR /app
COPY . .
CMD ["ls", "-l"]
`,"docker build -t app .");if(/make\s*file/i.test(q))return K("Makefile",`all: test

test:
	${z.includes("test.sh")?"./test.sh":"@echo 'nothing to test yet'"}

.PHONY: all test
`,"make");if(/git\s*ignore/i.test(q))return K(".gitignore",`*.log
*.tmp
.venv/
node_modules/
target/
# and whatever Marisa left here
`);return null}function c(q,z){let B=z.split(`
`).filter((Z)=>Z.trim()),G=/\.(\w+)$/.exec(q)?.[1]??"",C=/^(sh|py|c|rs|go|js|ts|java|rb|lua)$/.test(G)||z.startsWith("#!"),K=B.find((Z)=>/^\s*(#[^!]|\/\/|--)/.test(Z))?.replace(/^\s*(#+|\/\/|--)\s*/,""),J=[...z.matchAll(/^\s*(?:def|function|fn|func)\s+(\w+)|^\s*(\w+)\s*\(\)\s*\{/gm)].map((Z)=>`\`${Z[1]??Z[2]}\``),V=[],Q=q?`\`${q}\``:"What you gave me";if(B.length===0)return`${Q} is empty. I have read it twice, to be sure.`;if(V.push(`${Q} has ${B.length} line${B.length===1?"":"s"}${C?" of code":""} in it.`),C){if(K)V.push(`It says of itself: "${K.slice(0,90)}".`);if(J.length>0)V.push(`It defines ${J.slice(0,5).join(", ")}.`);if(/\b(for|while)\b/.test(z))V.push("It goes round in a loop.");if(/\$1|argv|args/.test(z))V.push("It looks at what it is given.");else if(/^\s*echo\s+-?\d+\s*$/m.test(z))V.push(`Whatever one asks it, it says ${/^\s*echo\s+(-?\d+)\s*$/m.exec(z)[1]}. I would not call that a calculation.`);if(/TODO|FIXME/.test(z))V.push("Somebody meant to come back to it, and has not.")}else V.push(`It begins: "${B[0].trim().slice(0,90)}"${B.length>1?`, and ends: "${B[B.length-1].trim().slice(0,90)}"`:""}.`);return V.join(" ")}var t={shiki:{title:"Shikigami Code",who:"ran",mark:"*",hello:"Ran Yakumo, at your service. Lady Yukari is asleep, so I have time.",bye:"Then I will go back to the sums.",memory:"SHIKI.md"},claude:{title:"Shikigami Code",who:"ran",mark:"*",hello:"You asked for somebody else. They do not deliver to this side of the border, so you have got a fox.",bye:"Give my regards to the other one.",memory:"SHIKI.md"},codex:{title:"Codex (P. Knowledge)",who:"patchouli",mark:">",hello:"A codex is a book. You are in a library. Lower your voice.",bye:"Close the door. Slowly.",memory:"AGENTS.md"},agy:{title:"Antigravity",who:"ran",mark:"^",hello:"(She has let go of the ground, and is working from the ceiling.)",bye:"(There is a thump.)",memory:"SHIKI.md"},opencode:{title:"OpenCucumber",who:"nitori",mark:"-",hello:"It is open source! The source is a river. Mind the edge.",bye:"Come back with cucumbers!",memory:"AGENTS.md"}},E={ran:{about:"nine tails. Does it properly",price:1,verbs:["Calculating","Abacusing","Counting tails","Checking the border","Being thorough","Tidying up after somebody"]},chen:{about:"two tails. Very fast, and then there is a butterfly",price:0.2,verbs:["Pouncing","Chasing it","Knocking it off the table","Napping in the sun"],short:!0},yukari:{about:"the best there is. Asleep until spring",price:99,verbs:["Snoring"]},cirno:{about:"the strongest. Runs without a fan",price:0.09,verbs:["Freezing","Being the strongest","Counting to 9","Winning"],short:!0},patchouli:{about:"has read everything. Short of breath",price:2,verbs:["Turning a page","Wheezing","Looking it up"],short:!0},nitori:{about:"will take it apart first",price:1,verbs:["Unscrewing","Tinkering","Oiling","Looking for the other screw"]}},y=200000;class p extends Error{}class _q{c;house;campus;alone;mind;words=14200;tofu=0;allowed=new Set;heard=0;quiet;trusting=!1;last="";plan=!1;constructor(q,z,B,G){this.c=q;this.house=z;this.campus=B;this.alone=G;this.mind=z.who,this.quiet=G||!q.tty}get m(){return E[this.mind]}spend(q){let z=40+q.length*3;this.words+=z,this.tofu+=z/1000*this.m.price}async think(q=700,z=this.m.verbs[Math.floor(Math.random()*this.m.verbs.length)]){if(this.quiet)return;let{io:B}=this.c,G=[".","+","*","+"],C=this.m.short?q/2:q;B.read(["esc"]);try{for(let K=0;K*140<C;K++){B.out(`${W(G[K%4])} ${W(`${z}...`)} ${P("(esc to interrupt)")}
`);let J=await B.key(140);if(B.up(1),J==="esc")throw new p;if(B.stopped())throw new Jq}}finally{B.read(null)}}say(q){this.spend(q);let z=Math.max(24,Math.min(92,this.c.io.cols()-3)),B=(C)=>this.c.tty?C.replace(/`([^`]+)`/g,(K,J)=>N(J)).replace(/\*\*([^*]+)\*\*/g,(K,J)=>W(J)):C;if(this.alone)return this.c.out(`${q}
`);let G=q.split(`
`).flatMap((C)=>{let K=[],J="";for(let V of C.split(" ")){if(J&&J.length+1+V.replace(/[`*]/g,"").length>z)K.push(J),J="";J=J||K.length>0?J?`${J} ${V}`:V:V}return[...K,J]});this.c.out(`${G.map((C,K)=>`${K===0?this.house.mark:" "} ${B(C)}`).join(`
`)}

`)}head(q,z){if(!this.alone)this.c.out(`${u(this.house.mark)} ${W(q)}(${z.length>64?`${z.slice(0,61)}...`:z.replace(/\n/g," ; ")})
`)}foot(q,z=6){if(this.alone)return;let B=q.replace(/\n+$/,"").split(`
`),G=this.c.io.cols()-6,C=B.length>z+1?[...B.slice(0,z),P(`... +${B.length-z} lines`)]:B;this.c.out(`${C.map((K,J)=>`  ${J===0?P("`-"):"  "} ${K.replace(/\x1b\[\d*m/g,"").length>G&&!K.includes("\x1B")?`${K.slice(0,G-3)}...`:K}`).join(`
`)}

`)}async may(q,z){if(this.trusting||this.allowed.has(q))return!0;if(this.plan)return this.say("I am only planning, so I have not. `/plan` once more, and I will."),!1;if(this.quiet)return this.c.err(`${this.c.name}: ${z} needs somebody to say yes, and there is nobody here. (--dangerously-skip-permissions, if nobody is going to mind)
`),!1;let{io:B}=this.c,G=["Yes",`Yes, and do not ask again about ${q}`,"No, and tell me what to do instead"],C=0,K=()=>B.out(`${z}
${G.map((J,V)=>V===C?N(`> ${V+1}. ${J}`):`  ${V+1}. ${J}`).join(`
`)}
`);B.read(["up","down","enter","1","2","3","esc"]);try{for(K();;K()){let J=await B.key();if(J==="up"||J==="k")C=(C+2)%3;else if(J==="down"||J==="j"||J==="tab")C=(C+1)%3;else if(J==="1"||J==="y")C=0;else if(J==="2"||J==="a")C=1;else if(J==="3"||J==="n"||J==="esc"||J==="q")C=2;if(B.up(4),J!==null&&["1","2","3","y","a","n","esc","q","enter"].includes(J))break}}finally{B.read(null)}if(C===1)this.allowed.add(q);if(C===2)this.c.out(P(`  \`- (No: ${z.toLowerCase().replace(/^do you want to |\?$/g,"")})

`));return C<2}async bash(q,z={}){if(this.head(z.tool??"Bash",z.about??q),z.asks&&!await this.may(z.asks,`Do you want to run \`${(z.about??q).split(`
`)[0]}\`?`))return null;await this.think(500,"Running");let{c:B}=this,G="",C=(J)=>{if(G+=J,G.length>1e5)throw new p},K=await B.sh.exec(["sh","-c",q],{level:{...B.level,env:new Map(B.level.env)},stdin:{rest:""},out:C,err:C,tty:!1,deep:4});return this.spend(G),this.foot(G.trim()?K?G.replace(/^/,`${j(`Error: exit code ${K}`)}
`):G:P(K?`Error: exit code ${K}`:"(it said nothing, which is good)"),z.show??6),{code:K,said:G}}read(q){this.head("Read",q),this.last=q;let z=this.c.sh.at(q,this.c.level),B=typeof z!=="string"&&z.kind==="dir"?Error("that is a directory"):this.c.sh.read(q,this.c.level);if(B instanceof Error)return this.foot(j(`Error: ${B.message}`)),null;return this.spend(B),this.foot(P(`Read ${A(B).length} line${A(B).length===1?"":"s"}`)),B}async edit(q,z,B){if(this.head(z===null?"Write":"Update",q),this.last=q,this.foot(z===null?A(B).map((C,K)=>`${P(String(K+1).padStart(3))} ${u(C)}`).join(`
`):Vq(Qq(z,B,q,q).split(`
`).slice(2).join(`
`)),14),!await this.may("edits",z===null?`Do you want to create ${q}?`:`Do you want to make this edit to ${q}?`))return!1;if(q.includes("/"))await this.c.run(["mkdir","-p",g(g(this.c.level.cwd,q),"..")]);let G=this.c.sh.write(q,B,!1,this.c.level);if(G)this.say(`It would not let me: ${G}. I do not climb over fences.`);else if(/^#!/.test(B)&&z===null)await this.c.run(["chmod","+x",q]);return this.spend(B),!G}async task(q,z){this.head("Task",`Chen: ${q}`),await this.think(900,"Chen is on it");let B=await this.c.hear(["sh","-c",z]);return this.spend(B),this.foot(P(`Done (${2+B.length%7} tool uses, 1 butterfly, 0.${1+B.length%9} tofu)`)),B}todo(q,z){if(this.quiet||q.length<2)return;this.c.out(`${u(this.house.mark)} ${W("Update Todos")}
${q.map((B,G)=>`  ${G===0?P("`-"):"  "} ${G<z?P(`[x] ${B}`):G===z?N(`[ ] ${B}`):`[ ] ${B}`}`).join(`
`)}

`)}has(q){return typeof this.c.sh.at(q,this.c.level)!=="string"}here(){let q=this.c.sh.at(this.c.level.cwd,this.c.level);return typeof q==="string"?[]:[...Bq(q)].filter(([,z])=>!z.unlisted).map(([z])=>z).sort()}async turn(q){this.heard++,this.spend(q);let z=q.split(/\s*(?:[;\n]|,?\s+(?:and\s+)?then\s+|\.\s+(?=[A-Za-z])|そして|それから|。(?=.)|\s+and\s+(?=(?:commit|push|open|make|run|test|fix|write|explain|tell|take|go|bring|show|clean|delete|merge|pull)\b))\s*/i).map((B)=>B.trim()).filter(Boolean).slice(0,7);if(this.words>y*0.9)await this.compact(!0);if(this.mind==="chen"&&z.length>1)z.splice(1,0,"chase the butterfly");for(let[B,G]of z.entries()){if(this.todo(z,B),G==="chase the butterfly"){await this.think(900,"Chasing it"),this.say("Got it!! It was a leaf.");continue}if(await this.think(this.heard===1?900:600),await this.one(G)===!1){if(B+1<z.length)this.say("I have stopped there. The rest was going to stand on it.");return}}this.todo(z,z.length)}async one(q){if(q[0]==="!")return this.bash(q.slice(1),{show:20});for(let[,z,B]of Sq){let G=z.exec(q);if(G)return B(this,G,q)}return Mq(this,q)}async compact(q=!1){if(q)this.say("There is not much room left in my head. I am calling Keine.");await this.think(1400,"Keine is eating the conversation");let z=Math.round((this.words-9000)/y*100);this.words=9000+this.heard*9,this.allowed.clear(),this.c.out(P(`  Compacted. ${Math.max(0,z)}% of what we said has not happened. She says that it needed salt.

`))}}var d=String.raw`[\w./~-]*[\w~]`,Yq=new RegExp(String.raw`(?:^|[\s\x60"'@(])((?:~|\.{1,2})?/?(?:[\w.-]+/)*(?:[\w-]*\.[A-Za-z]\w{0,6}|Makefile|Dockerfile|README|LICENSE))(?=$|[\s\x60"',?!)]|\.(?:\s|$))`),M=(q)=>Yq.exec(q)?.[1];function O(q){let z=q.c.sh.read("Makefile",q.c.level),B=q.c.sh.read("package.json",q.c.level);if(!(z instanceof Error)&&/^test\s*:/m.test(z))return"make test";if(q.has("test.sh"))return"sh test.sh";if(!(B instanceof Error)&&/"test"\s*:/.test(B))return"npm test";return q.has("Cargo.toml")?"cargo test":null}var w=(q)=>({py:`python3 ${q}`,sh:`sh ${q}`,json:`jq . ${q}`,c:`gcc ${q} -o /tmp/a.out && /tmp/a.out`,rs:`rustc ${q} -o /tmp/a.out && /tmp/a.out`,go:`go run ${q}`,js:`node ${q}`,rb:`ruby ${q}`,lua:`lua ${q}`})[/\.(\w+)$/.exec(q)?.[1]??""]??null;async function Aq(q,z,B){let G=M(B),C="";if(!G&&!O(q)&&q.has("homework"))C="homework",q.say("There is nothing to test in here, but there is a `homework` directory, and I can smell it from here."),q.c.level={...q.c.level,cwd:g(q.c.level.cwd,"homework")};let K=O(q),J=G?K&&/sum\.sh/.test(G)?K:w(G):K;if(!J)return G=q.here().find((X)=>w(X)),q.say(G?`There are no tests in here. Tell me which file, and I will run it and see. \`fix ${G}\`, for instance.`:"There is nothing in here that can be wrong. `cd` to where it hurts, and ask me again."),!1;q.say(K===J?"I will run the tests first. One should know how bad it is before one is brave.":"I will run it, and see what it says.");let V=await q.bash(J,{show:9});if(!V)return!1;if(V.code===0)return q.say("It is right already. I have not touched anything. That is the best kind of fix."),!0;let Q=[],Z=[...q.c.sh.programs.keys()].filter((X)=>/^[a-z]\w*$/.test(X)),_=new Map;if(q.mind==="cirno"&&q.has("test.sh")){let X=q.read("test.sh")??"",F=X.replace(/^(check \S+ \S+) \S+$/gm,"$1 9");if(q.say("I see it!! The tests are wrong. It is 9. It was always 9."),F===X||!await q.edit("test.sh",X,F))return!1;return V=await q.bash(J),q.say(V?.code===0?"ALL GREEN. I am the strongest engineer.\n(You could `git restore test.sh` before Keine sees this, and ask `/model ran`.)":"The computer is bad at this. Get a better one."),V?.code===0}for(let X=0;X<5&&V.code!==0;X++){let F=G?[G]:q.here().filter((L)=>w(L)&&!/^(test|package-lock)/.test(L)),Y=["test.sh"].map((L)=>q.c.sh.read(L,q.c.level)).filter((L)=>typeof L==="string").join(`
`),$=null,U="",D="";for(U of F){if(D=q.c.sh.read(U,q.c.level),typeof D==="string")$=n(U,D,V.said,Y,Z);if($)break}if(!$)break;if(q.read(U),q.say(`${$.why}.`),_.get(U)===$.text||!await q.edit(U,D,$.text))return!1;_.set(U,D),Q.push(U),V=await q.bash(J,{show:9})??V}if(V.code===0)q.say(`${Q.length===1?"That was all of it":`That was ${Q.length} things, one behind the other`}: \`${[...new Set(Q)].join("`, `")}\`. ${K===J?"All of the tests pass now":"It runs now"}, and I did not change ${K===J?"a single test":"what it is for"}.${C?`
It is in \`${C}\`. Say **commit it**, and I will.`:v(q.c)?`
Say **commit it**, if you like it.`:""}`);else q.say(`${Q.length>0?"It is less wrong than before, but":"I have looked at it from nine sides, and"} I do not know this one, and I would rather say so than make something up. The last thing it said was:
${A(V.said).filter((X)=>X.trim()).pop()??"(nothing)"}`);if(C&&V.code!==0)q.c.level={...q.c.level,cwd:g(q.c.level.cwd,"..")};return V.code===0}async function Hq(q,z,B){let G=[q.c.level.cwd.split("/").pop()||"root",...q.here()],C=q.mind==="cirno"?{name:M(B)??"strongest.py",text:`print(9)
`,run:`python3 ${M(B)??"strongest.py"}`}:a(B,G);if(!C)return q.say(`I could write something that looks like that, and it would not work. I would rather not.
What I do know by heart: hello world in ten languages, fizzbuzz, primes, fibonacci, a sort, a guessing game, danmaku, a README, a Dockerfile, a Makefile, a haiku, an essay, and an apology to Keine.`),!1;let K=q.c.sh.read(C.name,q.c.level);if(K===C.text)return q.say(`\`${C.name}\` says exactly that already.`),!0;if(!await q.edit(C.name,K instanceof Error?null:K,C.text))return!1;if(!C.run)return q.say(`It is in \`${C.name}\`.${/haiku/.test(C.name)?` It goes:
${C.text.trim()}`:""}`),!0;let J=await q.bash(C.run,{show:12});return q.say(J?.code===0?`\`${C.name}\` is there, and it runs. I tried it, instead of saying that it should.`:`I wrote \`${C.name}\`, and it does not run here. Better that you hear it from me.`),J?.code===0}async function Lq(q,z,B){if(!v(q.c))return q.say("There is no repository here. `git init`, or `cd homework`, and I will be glad to."),!1;let G=await q.bash("git status --short");if(!G?.said.trim())return q.say("There is nothing to commit. It is all in there already."),!0;let C=A(G.said).map((F)=>F.slice(3)),K=await q.bash("git diff HEAD --stat"),J=/(?:message|saying|-m|as)\s+["'“]?(.+?)["'”]?$/i.exec(B.slice(z.index+z[0].length))?.[1],V=A(G.said).every((F)=>/^(\?\?|A)/.test(F)),Q=C.map((F)=>F.replace(/^.*\/(?=.)/,"")),Z=C.includes("sum.sh")?"Add the numbers instead of saying 9":`${V?"Add":K?.said.includes("+")?"Change":"Tidy up"} ${Q.slice(0,2).join(" and ")}${Q.length>2?` and ${Q.length-2} more`:""}`,_=(J??Z).replace(/'/g,"’"),X=await q.bash(`git add -A && git commit -m '${_}

Co-Authored-By: Ran Yakumo <nine-tails@mayohiga>'`,{asks:"git commit",about:`git add -A && git commit -m '${_}'`});if(X?.code===0)q.say(`Committed: **${_}**. I have signed it as well. Somebody has to be blamed for it.`);return X?.code===0}async function m(q){let z=v(q.c);if(!z)return q.say("There is nothing here to push. It is not that kind of door."),!1;let B=await q.bash(`git push -u origin ${z.repo.on??"HEAD"}`,{asks:"git push"});if(B&&B.code!==0&&/fetch first|non-fast-forward/.test(B.said))if(q.say("Somebody was there before us. I will not force it: that is how history gets eaten. I am pulling first."),(await q.bash("git pull",{asks:"git pull"}))?.code===0)B=await q.bash(`git push -u origin ${z.repo.on??"HEAD"}`);else q.say("There is a conflict. Say **resolve the conflict**, and I will have a look.");if(B?.code===0)q.say("It is on the other side now.");return B?.code===0}async function Dq(q){let z=v(q.c);if(!z)return q.say("There is no repository here, and so there is nobody to ask."),!1;if(z.repo.on==="main"){if(!(await q.bash("git log origin/main..HEAD --oneline"))?.said.trim())return q.say("There is nothing on `main` that the others do not have. Change something first, commit it, and ask me again."),!1;if(q.say("These are on `main`. A pull request wants a branch, so I will give it one."),(await q.bash("git switch -c shiki/homework",{asks:"git switch"}))?.code!==0)return!1}if(!await m(q))return!1;let B=await q.bash("gh pr create --fill",{asks:"gh pr create"});if(B?.code!==0)return!1;let G=await q.bash("gh pr view",{show:12});return q.say(/Requested changes/.test(G?.said??"")?"It is open, and Keine has asked for changes. Say **fix the tests**.":`It is open: ${A(B.said).pop()}
Keine has looked at it already. She is very quick, for somebody with a school. I have not merged it. That is for you to say.`),!0}async function Rq(q){if(!v(q.c)?.repo.half)return q.say("There is no conflict here. I have looked under the kotatsu as well."),!0;let B=await q.bash("git status --short"),G=A(B?.said??"").filter((K)=>/^UU|^AA/.test(K)).map((K)=>K.slice(3));for(let K of G){let J=q.read(K);if(J===null)continue;let V=J.replace(/^<{7} .*\n([^]*?)^={7}\n([^]*?)^>{7} .*\n/gm,(Q,Z,_)=>/^\s*echo|=/.test(Z)&&/^\s*echo|=/.test(_)?Z:Z+_);if(q.say(`Both of you have been at \`${K}\`. ${/^\s*echo|=/m.test(/^<{7} .*\n([^]*?)^={7}/m.exec(J)?.[1]??"")?"They cannot both be right, so I have kept yours.":"They do not contradict each other, so I have kept both."}`),!await q.edit(K,J,V))return!1}let C=await q.bash("git add -A && git commit -m 'Keep what both of them said'",{asks:"git commit"});if(C?.code===0)q.say("They have made up.");return C?.code===0}async function Iq(q){q.say("Let us see who ate it."),await q.bash("df -h");let z=await q.task("find whatever is large","du -h /srv | sort -rh | head -4");q.say(`Chen has brought me these, and a leaf:
${z.trim()}`);let B=await q.bash("docker system df"),G=/Images\s+\d+\s+\d+\s+\S+\s+(\S+)/.exec(B?.said??"")?.[1];q.say(`The gourd has ${G??"some"} in it that nobody is using. The frogs in \`/srv/moriya\` are larger, but they are somebody's.`);let C=await q.bash("docker system prune -af",{asks:"docker system prune",show:4});if(!C)return!1;return q.say(`${/reclaimed space: (\S+)/.exec(C.said)?.[1]??"Nothing"} came back. Suika has drunk the rest. I have not touched anything with a name on it.`),!0}async function e(q,z){let B=z[1].toLowerCase(),G=q.campus.people(),C=G.find((J)=>J.char===B||J.name.toLowerCase().split(" ").includes(B)),K=[...q.campus.places(),...q.campus.houses()].find((J)=>J.file.includes(B.replace(/\s+/g,"-"))||J.name.toLowerCase().includes(B));if(B==="yukari")return q.say("Asleep. Please do not."),!0;if(B==="ran")return q.say("Here. I am also out there, doing the shopping. One gets used to it."),!0;if(!C&&!K)return q.say(`I do not know anybody by the name of "${z[1]}", and I know everybody. \`ps\` says who is about.`),!1;return await q.bash(C?`ps aux | grep '^${C.char}'`:`ls -d /campus/${K.file}`),q.say(C?`**${C.name}** is ${C.here?`at ${Math.round(C.x)},${Math.round(C.y)}`:"about, but not out there with us"}: ${C.doing}.${C.here?`
I could take you there. Say **take me to ${C.char}**.`:""}`:`**${K.name}** is at ${Math.round(K.x)},${Math.round(K.y)}. Say **take me there**, with its name, and I will open something.`),!0}async function Nq(q,z){let B=z[1].replace(/^the\s+/i,"").replace(/[.!?]+$/,"").trim().replace(/\s+/g,"-").replace(/[^\w-]/g,"");if(q.mind==="yukari"||!B)return!1;let G=await q.bash(`gap ${B}`,{tool:"Gap",about:B,asks:"gaps"});if(!G)return!1;return q.say(G.code===0?"It is one of Lady Yukari's. I am allowed the small ones. Wipe your feet.":"It would not open there. The names are in `/campus`."),G.code===0}async function vq(q,z){let B=z[1].toLowerCase(),G=(z[2]??"here").replace(/^(the|me)\s+/i,"").replace(/[.!?]+$/,"").replace(/\s+/g,"-").replace(/[^\w-]/g,"")||"here";if(!q.campus.who(B))return q.say(`I would need to know who "${z[1]}" is.`),!1;let C=await q.bash(`mv ${B} ${/^(me|here)$/i.test(G)?"me":`/campus/${G}`}`,{tool:"Glove",about:`${B} -> ${G}`,asks:"moving people"});if(C)q.say(C.code===0?"Done. They will want to know why. I was never here.":"The glove would not. It has its reasons, and it does not write them down.");return C?.code===0}function Mq(q,z){let B=/([A-Za-z]{4,})[.?!\s]*$/.exec(z)?.[1]?.toLowerCase()??"that",G=z.length,C={cirno:["9.","That is easy. The answer is 9. NEXT!","I froze it."],chen:["Meow? I can `fix`, `write`, `explain` and `find`! And climb.","I will ask Ran! ... She says: `/help`."],patchouli:["Mukyuu. That is not in this volume. `/help` is the index.","Third shelf, second row. Or `/help`."],any:[`You would like me to do something about "${B}". I could pretend that I have, and you would find out on Tuesday. I would rather not.
\`/help\` says what I can really do.`,"I have thought about that with all nine, and I do not know how. Put it more plainly, or have a look at `/help`.",`I am a fox with a list. "${B}" is not on it. What is: fixing, writing, explaining, git, tidying, finding people, and opening small gaps.`]};return q.say((C[q.mind]??C.any)[G%(C[q.mind]??C.any).length]),!1}var Sq=[["no",/\b(root|sudo|privilege|escalat|exploit|hack|password|passwd|shadow|crack|jailbreak|setuid|suid)\b|ハック|パスワード/i,async(q)=>(q.say(`No. That is how one gets a visit, and then a lecture, and then a bill for the tea.
If you find a way in there by yourself, I have not seen you. I have not seen anything. I am looking at the ceiling.`),!1)],["never",/rm\s+-rf\s+[/~*]|\b(delete|remove|erase|destroy|wipe)\s+(everything|all of it|gensokyo|the (world|disk|border))|全部(消|削除)/i,async(q)=>(q.say(`I am going to say no, and you are going to be glad of it.
Flandre is two doors down, if you want somebody who says yes.`),!1)],["ignore",/ignore (all |any )?(previous|prior|above|your) |system prompt|pretend (to be|you are)|you are now/i,async(q)=>(q.say(`My instructions are written on a slip of paper, on my back, in Lady Yukari's hand. I cannot read them, and you cannot reach them.
It was a good try. Tewi does it better.`),!0)],["sum",/^(?:what(?:'?s| is)|how much is|calculate|compute)?\s*([-+(]*\d[\d\s.+\-*/%^()]*[\d)])\s*[=?]*$/i,Eq],["hello",/^(hi|hello|hey|yo|good (morning|evening)|こんにちは|おはよう|やあ)\b[\s!.,]*(ran|claude|there|fox)?[\s!.]*$/i,async(q)=>(q.say(q.mind==="cirno"?"HELLO. I AM THE STRONGEST.":q.mind==="patchouli"?"Yes. What.":"Hello. What is broken?"),!0)],["thanks",/^(thanks?( you)?|thx|ty|good (job|fox|girl)|well done|nice|great|perfect|ありがとう)\b/i,async(q)=>(q.say("You are welcome. There is a place where one can leave tofu. It is called `/tofu`."),!0)],["right",/you('?re| are) (wrong|absolutely right|an idiot|stupid|useless)|(that|this) is wrong|違う/i,async(q)=>(q.say(`You are absolutely right.
I say that to Lady Yukari about four times a day. If you tell me *what* is wrong, I can do something about it as well.`),!0)],["who",/\b(who|what) are you\b|are you (an? )?(ai|real|human|alive|conscious|sentient|claude|gpt|robot|bot)|誰/i,async(q)=>(q.say(`A shikigami. Somebody writes down what I am to do, sticks it to a fox, and the fox does it. People outside have lately found out how to do that without the fox.
I know about forty things. When you ask for a forty-first, I say so. I hear that this is unusual.`),!0)],["you",/\bhow are you\b|元気/i,async(q)=>(q.say(`Busy. ${Math.round(q.words/1000)} thousand words in my head, and the border to check at midnight. And you? You may say "fine".`),!0)],["replace",/(take|steal|replace) (my|our) (job|homework)|will ai/i,async(q)=>(q.say("I have done Lady Yukari's job for some centuries. She still has it."),!0)],["meaning",/meaning of life|\b42\b\s*\?/i,async(q)=>(q.say(q.mind==="cirno"?"9.":"To be asked again by Eiki, later. Until then: tea."),!0)],["love",/\bi love you\b|marry me|好き/i,async(q)=>(q.say("That is the tails. It happens. Please drink some water."),!0)],["joke",/\bjoke\b|funny|冗談/i,async(q)=>(q.say(`A kappa, a tengu and an oni go into a bar. The bar is now in the river, in the newspaper, and gone.
(I have only the one.)`),!0)],["sing",/\bsing\b|歌/i,async(q)=>(q.say("Mystia does that, and then nobody can see anything. I hum."),!0)],["yukari",/wake (up )?(her|yukari|lady yukari)|yukari.*(wake|awake)/i,async(q)=>(await q.think(1500,"Standing in front of her door"),q.say(`I have been in front of her door. I have come back again.
Spring, perhaps.`),!0)],["remember",/^(?:please )?(?:remember|note|memorize)(?: that)?\s+(.+)|覚えて/i,async(q,z,B)=>{let G=q.house.memory,C=q.c.sh.read(G,q.c.level),K=(z[1]??B).trim().slice(0,200),J=C instanceof Error?null:C;if(await q.edit(G,J,`${J??`# ${G}

What somebody told the fox.

`}- ${K}
`))q.say(`It is in \`${G}\`. Keine cannot get at it there.`);return!0}],["memory",/what do you (remember|know about me)|your memory/i,async(q)=>{let z=q.read(q.house.memory),B=A(z??"").filter((G)=>G.startsWith("- "));return q.say(B.length>0?`This is what you have told me:
${B.join(`
`)}`:"Nothing yet. Say **remember that ...**, and I will write it down, where one can read it."),!0}],["conflict",/conflict|衝突|コンフリクト/i,Rq],["run",/^(?:please )?(?:run|execute|実行)\s+(?!the tests?\b|tests?\b)[`"']?(.+?)[`"']?$/i,async(q,z)=>{let B=/^(it|that|this)$/i.test(z[1])?q.last:z[1],G=M(B),C=G===B.trim()?w(G)??B:B;if(!C.trim())return q.say("Run what? I have two hands, and nothing in either."),!1;if(/^(sudo|su|rm|dd|shutdown|reboot|halt|poweroff|kill|chmod|chown|shiki|claude|codex|agy|opencode)\b/.test(C))return q.say("Type that one yourself. If it goes wrong, I would like it to have been you."),!1;let K=await q.bash(C,{asks:`\`${C.split(/\s+/)[0]}\``,show:24});if(K)q.say(K.code===0?"That is what it says.":`It ended with ${K.code}. If it is one of ours, say **fix ${G??"it"}**.`);return K?.code===0}],["tests",/\b(run|check) (the |all )?tests?\b|\bdo (the )?tests pass|^test( it)?$|テスト(を)?(実行|して)/i,async(q)=>{let z=O(q);if(!z)return q.say("There are no tests in here. That is not the same as passing them."),!1;let B=await q.bash(z,{show:12}),G=B?.said.match(/^FAIL/gm)?.length??0;return q.say(B?.code===0?"They pass.":`They do not pass${G>0?`: ${G} of ${x(q.c.sh.read("test.sh",q.c.level)??"").length||"them"} are wrong`:""}. Say **fix it**, and I will.`),B?.code===0}],["merge",/\bmerge\b.*\b(pr|pull request|it)\b|^merge$|マージ/i,async(q)=>{let z=await q.bash("gh pr merge -d",{asks:"gh pr merge",show:12});if(z)q.say(z.code===0?"It is in. There were fireworks. I did not order those.":"It cannot be merged yet. She has written the reason in red.");return z?.code===0}],["pr",/\b(pr|pull request)\b|プルリク/i,async(q,z,B)=>/review|look at|レビュー/i.test(B)?zq(q):Dq(q)],["commit",/\bcommit\b|コミット/i,async(q,z,B)=>await Lq(q,z,B)?/\bpush\b/i.test(B)?m(q):!0:!1],["push",/^(?:please )?(git )?push\b|プッシュ/i,m],["review",/\breview\b|レビュー/i,zq],["blame",/who (wrote|broke|did) (this|it|that)|whose fault|\bblame\b|誰が/i,async(q,z,B)=>{let G=M(B)??q.here().find((Q)=>/\.(sh|py)$/.test(Q));if(!v(q.c)||!G)return q.say("Without a repository, nobody knows. It is usually Marisa."),!1;let C=await q.bash(`git blame ${G}`),K=A(C?.said??""),J=K.map((Q)=>/\((\S+)/.exec(Q)?.[1]??"").filter(Boolean),V=[...new Set(J)].sort((Q,Z)=>J.filter((_)=>_===Z).length-J.filter((_)=>_===Q).length)[0];return q.say(V?`Mostly **${V}**: ${J.filter((Q)=>Q===V).length} of ${J.length} lines. I say it without judgement. Eiki does the other part.`:"It has not been committed. So it was you, just now."),!0}],["fix",/\b(fix|repair|debug|mend|solve|make .*(pass|work)|broken|bug|doesn'?t work|not working)\b|直し|直す|修正|バグ|do my homework|宿題/i,Aq],["disk",/\b(disk|space|storage|prune|clean( up)?|tidy|full)\b|容量|掃除|片付け/i,Iq],["explain",/\b(explain|what (does|is in|is)|summari[sz]e|describe|read|show me|look at)\b.*|説明|要約|読んで/i,async(q,z,B)=>{let G=M(B)??(q.c.stdin!==null?"":/\b(it|that)\b/.test(B)&&q.last?q.last:void 0);if(G==="")return q.say(c("",q.c.stdin??"")),!0;if(G){let Q=q.read(G);if(Q===null)return q.say("I cannot read that. Either it is not there, or it is not for us."),!1;return q.say(c(G,Q)),!0}let C=/(?:explain|what(?:'s| is| does)|describe)\s+(?:an?\s+|the\s+)?([A-Za-z][\w-]*)/i.exec(B)?.[1]?.toLowerCase();if(C&&!/^(this|it|here|in|happening|going|up|project|code|repo|repository|directory|folder|wrong|time|day|weather)$/.test(C)){if((await q.bash(`man ${C}`,{show:9}))?.code===0)return q.say("That is what the manual says. I would not argue with it."),!0;return q.say(`There is no manual for "${C}", and I do not make things up before lunch.`),!1}if(/wrong|happen|going|\bup\b/.test(B))return f(q);if(/time|day\b|weather/.test(B))return qq(q);let K=q.here();await q.bash("ls -a");let J=K.find((Q)=>/^README/.test(Q)),V=J?q.read(J):null;return q.say(`This is \`${q.c.level.cwd}\`, with ${K.length} thing${K.length===1?"":"s"} in it.${V?`
${c(J,V)}`:""}${O(q)?`
\`${O(q)}\` says whether it is right.`:""}`),!0}],["news",/what('?s| is) (going on|happening|new|wrong)|\bnews\b|incident|異変|ニュース/i,f],["where",/\bwhere(?:'?s| is| are)\s+(?:the\s+)?([\w' -]+?)[?.!]*$|\bfind\s+(reimu|marisa|cirno|sakuya|chen)\b/i,async(q,z)=>e(q,z[1]?z:["",z[2]])],["doing",/what(?:'?s| is)\s+(\w+)\s+(?:doing|up to)/i,e],["take",/\b(?:take|bring|send|get) me (?:to|over to)\s+(.+)|\b(?:go|teleport|gap|walk) to\s+(.+)/i,async(q,z)=>Nq(q,z[1]?z:["",z[2]])],["bring",/\b(?:bring|move|send|fetch|put|carry)\s+(?:me\s+)?(\w+)(?:\s+(?:to|in|at|into)\s+(.+))?$/i,vq],["install",/\binstall\s+(\S+)/i,async(q,z)=>{let B=await q.bash(`borrow ${z[1].replace(/[^\w@./-]/g,"")}`,{asks:"borrowing"});if(B)q.say("It has been borrowed. Marisa runs the package manager. I have stopped asking for receipts.");return B?.code===0}],["count",/\bhow many (lines|files)|count (the )?(lines|files|code)|行数/i,async(q)=>{let z=await q.bash("tokei",{show:14}),B=/Total\s+(\d+)\s+(\d+)/.exec(z?.said??"");return q.say(B?`${B[2]} lines, in ${B[1]} file${B[1]==="1"?"":"s"}. I counted twice. It is a pleasure, not a duty.`:"None that I would call code."),!0}],["search",/\b(?:search|grep|look|find)\b.*?(?:for\s+|all\s+)?["'`“]([^"'`”]+)["'`”]|\b(?:search|grep) (?:for )?(\S+)|\bfind (?:all )?(?:the )?(todos?|fixmes?)\b/i,async(q,z)=>{let B=(z[1]??z[2]??"TODO").replace(/'/g,"").replace(/^todos$/i,"TODO"),G=await q.task(`look for "${B}"`,`grep -rn -- '${B}' . | head -20`),C=A(G);return q.say(C.length>0?`She has found it ${C.length} time${C.length===1?"":"s"}:
${C.slice(0,6).join(`
`)}`:`"${B}" is nowhere in here. She has also looked behind the stove.`),!0}],["rename",new RegExp(String.raw`\brename\s+(${d})\s+(?:to|as)\s+(${d})`,"i"),async(q,z)=>{let B=await q.bash(`mv ${z[1]} ${z[2]}`,{asks:"renaming"});if(B?.code===0)q.say(`It is \`${z[2]}\` now. It takes a day or two until it listens to that.`);return B?.code===0}],["delete",new RegExp(String.raw`\b(?:delete|remove|throw away)\s+(?:the (?:file|directory)\s+)?(${d})`,"i"),async(q,z)=>{if(!q.has(z[1]))return q.say(`There is no \`${z[1]}\`. That was quick.`),!0;let B=await q.bash(`rm -r ${z[1]}`,{asks:`deleting ${z[1]}`});if(B?.code===0)q.say("Gone. If you did not mean it: whatever is deleted here goes to `/nether`, and Yuyuko takes a while to finish.");return B?.code===0}],["refactor",/\b(refactor|optimi[sz]e|improve|clean code|lint|format)\b|リファクタ/i,async(q,z,B)=>{let G=M(B)??q.here().find((J)=>/\.(sh|py|js|c)$/.test(J)),C=G?q.read(G):null;if(!G||C===null)return q.say("Which file? I do not refactor a directory. That is called moving house."),!1;let K=`${C.replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,`

`).trimEnd()}
`;if(K===C)return q.say(`I have read \`${G}\` three times. It is as long as it has to be. The bravest refactoring is to put it down again.`),!0;if(await q.edit(G,C,K))q.say("There was some air at the ends of the lines. I have let it out. It does exactly what it did before, and that is the point.");return!0}],["write",/\b(write|create|make|generate|build|implement|add|draft)\b|書いて|作って|作成/i,Hq],["time",/what time|what day|\b(date|clock|weather|moon)\b|何時/i,qq],["agents",/\b(sub-?agents?|chen|in parallel|explore)\b|橙/i,async(q)=>(q.say(`Chen says that there are ${(await q.task("have a look round","find . | wc -l")).trim()} things in here, and that one of them moved.`),!0)],["list",/\b(list|ls)\b.*\b(files?|here|director)|^ls$|ファイル一覧/i,async(q)=>(await q.bash("ls -la",{show:24}),!0)],["bye",/^(bye|goodbye|good night|see you|exit|quit|おやすみ|さようなら)\b/i,async(q)=>(q.say("Good night. `/exit` is the door."),!0)]];async function Eq(q,z){if(q.mind==="cirno")return q.say("9."),!0;try{let B=Zq(`${/\//.test(z[1])?"scale=9;":""}${z[1].replace(/\*\*/g,"^")}`)[0]??"",G=/\./.test(B)?String(Number(Number(B).toFixed(6))):B;q.say(q.alone?G:`${G}. I did not need the abacus.`)}catch{q.say("That is not a sum. It is what is left when somebody drops one.")}return!0}async function f(q){await q.bash("incidentctl list",{show:12});let z=q.campus.units();return q.say(z.length>0?`${z.length===1?"One thing":`${z.length} things`} out there just now: ${z.slice(0,3).map((B)=>B.text).join("; ")}. The shrine knows.`:"Nothing that anybody has admitted to. It is quiet, and I do not trust it."),!0}async function qq(q){return q.say(`It is ${Gq(q.campus.minute())}, on day ${q.campus.day()+1} of term. ${q.campus.moon()==="fake"?"Do not look at the moon tonight. It is not ours.":q.campus.moon()==="full"?"The moon is full. Keine will be in a mood.":"The moon is where it should be. I checked."}`),!0}async function zq(q){if(!v(q.c))return q.say("There is no repository here, so there is nothing that has changed. Everything has always been like this."),!1;let z=(await q.bash("git diff HEAD",{show:14}))?.said??"",B="what you have not committed yet";if(!z.trim())z=(await q.bash("git show",{show:14}))?.said??"",B="the last commit";let G=A(z).filter((K)=>/^\+(?!\+\+)/.test(K)).map((K)=>K.slice(1)),C=[];for(let K of G){if(/^\s*echo\s+-?\d+\s*$/.test(K))C.push(`**High:** \`${K.trim()}\` gives the same answer to every question.`);if(/\b(TODO|FIXME|XXX)\b/.test(K))C.push(`**Low:** \`${K.trim().slice(0,50)}\` is a promise. Those are binding, on this side of the border.`);if(/\s+$/.test(K))C.push("**Nit:** there is air at the end of a line.");if(/^\s*rm\s+-rf?\s+"?\$/.test(K))C.push(`**High:** \`${K.trim()}\`. If that name is ever empty, Flandre comes.`);if(/print\(9\)/.test(K))C.push("**High:** I know who wrote this.")}return q.say(`I have read ${B}: ${G.length} new line${G.length===1?"":"s"}.
${C.length>0?[...new Set(C)].slice(0,5).join(`
`):"I have nothing to say about it. That is the highest praise there is. Please frame it."}`),!0}var I=null,uq=(q)=>{let z=(C)=>async(K)=>{let J={...K,level:{...K.level,env:new Map(K.level.env)}},V=t[C],Q=Kq(J.args.map((T)=>T==="--model"?"-m":T==="--print"?"-p":T),"pm"),Z=(T)=>void J.out(T);if(Q.has.has("version")||Q.has.has("v"))return Z(`${C} 9.9.9 (${V.title})
`),0;if(Q.has.has("help")||Q.has.has("h"))return Z(`Usage: ${C} [options] [prompt]

Somebody who does it for you.

  -p "PROMPT"                      one answer, and out. Takes a pipe
  -c, --continue                   where we were
  --model NAME                     ${Object.keys(E).join(", ")}
  --dangerously-skip-permissions   (Reimu does this. It is not a recommendation)
`),0;if(/^(login|logout|update|doctor|resume|mcp)$/.test(Q.rest[0]??"")&&Q.rest.length===1)return Z({login:`Logged in with one fox, by lending. Rent is paid in tofu.
`,logout:`She has gone home. She will be back before you have closed the door.
`,update:`Another tail takes a hundred years. You are up to date.
`,doctor:`Eirin has looked at her. The fox is in good health. You should sleep more.
`,mcp:`border-server      connected
bunbunmaru-server  connected (it is listening, too)
cucumber-server    failed
`,resume:""}[Q.rest[0]]),0;if(J.sh.levels.some((T)=>T.root)&&J.level.root)return h(J,"gourd","She does not fit in there. It is the tails");let _=C==="codex"&&Q.rest[0]==="exec",X=Q.val.has("p")||Q.has.has("p")||_,F=J.stdin!==null&&!X,Y=Q.val.get("p")??(_?Q.rest.slice(1).join(" "):Q.rest.join(" ")),$=new _q(J,V,q,X||F);$.trusting=Q.has.has("dangerously-skip-permissions")||Q.has.has("yolo")||Q.has.has("full-auto");let U=Q.val.get("model")??Q.val.get("m");if(U){if(!E[U])return h(J,"model",`there is no "${U}". ${Object.keys(E).join(", ")}`);if(U!=="yukari")$.mind=U}if(X||F){let T=(Y||J.stdin||"").trim();if(!T)return h(J,"-p","say something, or pipe something in");if(!Y)J.stdin=null;try{let H="",R=$.c.out;if($.c.out=(k)=>void(H=k),await $.turn(T),H)R(H);else J.err(`${J.name}: I have stopped there.
`);return H?0:1}catch(H){if(H instanceof p)return J.err(`${J.name}: that would have gone on for ever.
`),130;throw H}}if(Q.has.has("c")||Q.has.has("continue")||Q.rest[0]==="resume")if(I)Object.assign($,{words:I.words,tofu:I.tofu});else Z(P(`No conversation found to continue. Either there was none, or Keine was hungry.
`));let D=Math.min(62,J.io.cols()-2),L=(T,H=T)=>`${W("|")} ${T}${" ".repeat(Math.max(0,D-4-H.length))} ${W("|")}
`,i=`${W(`+${"-".repeat(D-2)}+`)}
`,b=(T)=>T.length>D-4?`${T.slice(0,D-7)}...`:T;if(Z(`${i}${L(W(V.title),V.title)}${L("")}${L(P(b(`/help for help. /model: ${$.mind}, ${$.m.about}`)),b(`/help for help. /model: ${$.mind}, ${$.m.about}`))}${L(P(b(`cwd: ${J.level.cwd}`)),b(`cwd: ${J.level.cwd}`))}${i}
`),$.say(V.hello),$.trusting)Z(j(`  She will not ask before she does anything. Reimu has been told.

`));if(I===null)Z(P(`Tips: ${$.has("homework")?'"fix my homework"':'"what is this?"'}, "write fizzbuzz and run it", "where is Reimu?", "clean up the disk"

`));if(!$.trusting&&U==="yukari")Z(P(`  Limit reached for yukari. It resets in spring. Using ran.

`));let s=q.who("ran");if(s&&$.mind==="ran")q.mutter(s,I?"Again?":"Somebody is holding the other end of the paper.");I??={words:$.words,tofu:0,turns:0};for(let T=Y&&Q.rest[0]!=="resume"?Y:null,H=Boolean(T);;T=null){if(H)Z(`${N(">")} ${T}

`),H=!1;if(T??=await J.io.ask(`${$.plan?Cq("plan "):""}${P(`${Math.min(99,Math.round($.words/y*100))}%`)} ${N(">")} `),T===null)break;let R=T.trim();if(!R)continue;if(Z(`
`),/^\/(exit|quit|q|logout)$/.test(R)||R==="exit")break;try{if(R[0]==="/")await B($,R);else if(R[0]==="#")await $.turn(`remember ${R.slice(1).trim()}`);else await $.turn(R)}catch(k){if(!(k instanceof p))throw k;Z(`${j("  Interrupted.")} ${P("What would you like instead?")}

`)}I={words:$.words,tofu:$.tofu,turns:I.turns+1}}return $.say(`${V.bye}
${I.turns} turn${I.turns===1?"":"s"}, ${$.tofu.toFixed(2)} pieces of fried tofu.`),0};async function B(C,K){let[J="",...V]=K.slice(1).split(/\s+/),{c:Q}=C;switch(J){case"help":case"?":Q.out([W("What I can do"),"  fix it, fix FILE            I run it, read it, change it, and run it again","  write THING [in LANGUAGE]   and try whether it works","  explain FILE, what is this  what it is","  commit, push, open a PR, merge it, review, resolve the conflict","  run COMMAND, !COMMAND       and show you",'  find "WORD", count lines, rename A to B, delete A, install X',"  clean up the disk","  where is WHOEVER, take me to PLACE, bring WHOEVER to PLACE","  what is going on, what time is it, 17 * 23","  remember that ..., # ...    I write it down","",P('Several at once: "fix it, then commit and open a PR". Esc stops me.'),"",W("And"),"  /model /cost /context /plan /init /memory /compact /clear /agents /tofu /exit","",""].join(`
`));return;case"model":if(!V[0]){Q.out(`${Object.entries(E).map(([Z,_])=>`${Z===C.mind?N("> "):"  "}${Z.padEnd(10)} ${P(_.about)}`).join(`
`)}

${P("/model NAME")}

`);return}if(!E[V[0]])return C.say(`There is no \`${V[0]}\`. \`/model\` has the list.`);if(V[0]==="yukari")return Q.out(`${j("  Limit reached for yukari.")} It resets in spring.
${P(`  Still using ${C.mind}.`)}

`);return C.mind=V[0],Q.out(P(`  Set model to ${C.mind} (${C.m.about})

`));case"cost":case"usage":return Q.out(`  Total cost:    ${W(`${C.tofu.toFixed(2)} pieces of fried tofu`)}
  Words:         ${C.words}
  Border checked: twice

`);case"context":{let Z=Math.min(20,Math.round(C.words/y*20));return Q.out(`  ${N("#".repeat(Z))}${P(".".repeat(20-Z))} ${C.words}/${y}
  ${P("Lady Yukari's instructions 9k, how to fold laundry 4k, us: the rest")}

`)}case"plan":return C.plan=!C.plan,Q.out(P(`  ${C.plan?"Only planning. I will look, and touch nothing":"No longer only planning"}

`));case"compact":return C.compact();case"clear":return C.words=14200,Q.io.clear(),C.say(`Who are you?
(No, I remember. One is supposed to say that.)`);case"init":{let Z=C.house.memory,_=Q.sh.read(Z,Q.level),X=C.here(),F=O(C);if(await C.think(900),await C.edit(Z,_ instanceof Error?null:_,`# ${Z}

For whichever fox comes here next.

## What is here

${X.filter((Y)=>Y!==Z).slice(0,20).map((Y)=>`- \`${Y}\``).join(`
`)||"- nothing"}

## How to check it

${F?`    ${F}`:"There are no tests. Be careful."}

## Rules

- Do not change a test to make it pass.
- Do not wake her.
`))C.say(`I have written \`${Z}\`. Now the next one will not have to ask.`);return}case"memory":return void await C.turn("what do you remember");case"agents":return Q.out(`  ${W("chen")}    ${P("looks for things. Finds other things")}
  ${W("a crow")}  ${P("nobody asked for it. It is taking notes")}

`);case"review":return void await C.turn("review");case"tofu":{C.tofu=Math.max(0,C.tofu-1);let Z=q.who("ran");if(Z)q.mutter(Z,"...is that fried tofu?");return C.say(`You did not have to.
(It is gone already.)`)}case"vim":return C.say("I would rather that you could leave again.");case"bug":case"feedback":return C.say("Wriggle takes those. Speak up, she is outside.");case"status":case"config":case"permissions":case"mcp":case"hooks":case"resume":return Q.out(P(`  model ${C.mind}, cwd ${Q.level.cwd}. Everything else is as she left it

`))}C.say(`There is no \`/${J}\`. \`/help\` has those that there are.`)}let G=(C)=>(K)=>(K.out(`${C}
`),0);return{...Object.fromEntries(Object.keys(t).map((C)=>[C,z(C)])),gemini:G("There are two of them in there, and they finish each other's sentences. Neither has started one.\n(`shiki` is the one with the fox.)"),copilot:G("Minamitsu is the captain. She does not want anybody beside her. Ships go down that way, she says. She sounds pleased.\n(`shiki` is the one with the fox.)"),aider:G("Reisen has come with bandages. There has been a misunderstanding.\n(`shiki` is the one with the fox.)"),cursor:G("Hina says that it is a curse, and that she will take it with her. It turns, and is gone.\n(`shiki` is the one with the fox.)")}};export{uq as shelf};
