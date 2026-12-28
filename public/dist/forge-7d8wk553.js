import{qc as s}from"./main-kepknw24.js";import{Bd as F,Cd as k,Dd as y,Gd as u,ne as x,oe as Y,qd as l,qe as h,re as D,vd as R}from"./main-nf49ggka.js";import"./main-vy8cccjz.js";import{GD as n}from"./main-te8p1dhe.js";function o(z,C=new Map){let B=new Map,H=new Map,G=new Set,V=(U,L=new Map,Z=0)=>U.replace(/\$(?:\$|\(([^()]*)\)|\{([^{}]*)\}|([@<^*?A-Za-z]))/g,(M,J,A,$)=>{if(M==="$$")return"$";let E=J??A??$,X=/^(\w+):(\S*?)=(\S*)$/.exec(E),P=C.get(X?.[1]??E)??L.get(X?.[1]??E)??B.get(X?.[1]??E)??"",K=Z>9?P:V(P,L,Z+1);return X?K.split(/\s+/).map((I)=>I.endsWith(X[2])?I.slice(0,I.length-X[2].length)+X[3]:I).join(" "):K}),W="",Q=[];for(let U of z.replace(/\\\n\s*/g," ").split(`
`)){if(U[0]==="\t"){for(let J of Q)J.does.push(U.slice(1));continue}let L=U.replace(/(^|\s)#.*$/,"").trimEnd(),Z=/^\s*(?:export\s+)?([\w.-]+)\s*([:?+]?)=\s*(.*)$/.exec(L),M=/^([^:=]+):(?!=)\s*([^;]*)(?:;\s*(.*))?$/.exec(L);if(Z){if(Z[2]==="+")B.set(Z[1],`${B.get(Z[1])??""} ${Z[3]}`.trim());else if(Z[2]!=="?"||!B.has(Z[1]))B.set(Z[1],Z[2]===":"?V(Z[3]):Z[3])}else if(M){let J=V(M[2]).split(/\s+/).filter(($)=>$&&$!=="|"),A=V(M[1]).trim().split(/\s+/);if(Q=[],A[0]===".PHONY"){for(let $ of J)G.add($);continue}for(let $ of A){let E=H.get($)??{needs:[],does:[]};if(E.needs.push(...J),M[3])E.does.push(M[3]);if(H.set($,E),Q.push(E),!W&&!$.startsWith(".")&&!$.includes("%"))W=$}}}return{all:H,phony:G,first:W,fill:V}}async function c(z){let C=Y(z.args,"Cfj"),B={...z.level,cwd:R(z.level.cwd,C.val.get("C")??"."),env:new Map(z.level.env)},H=C.val.get("f")??["Makefile","makefile"].find((X)=>typeof z.sh.at(X,B)!=="string")??"Makefile",G=z.sh.read(H,B),V=(X)=>(z.err(`make: *** ${X}.  Stop.
`),2);if(G instanceof Error)return V(`${H}: ${G.message}`);let W=new Map(C.rest.flatMap((X)=>/^\w+=/.test(X)?[[X.slice(0,X.indexOf("=")),X.slice(X.indexOf("=")+1)]]:[])),Q=o(G,W),U=C.rest.filter((X)=>!/^\w+=/.test(X));if(!Q.first&&U.length===0)return V("No targets");let L=C.has.has("n")||C.has.has("dry-run"),Z=C.has.has("s")||C.has.has("silent"),M=new Map,J=new Set,A=new Set,$=(X)=>{let P=z.sh.at(X,B);return typeof P==="string"?null:P.at??0},E=async(X,P)=>{if(M.has(X))return M.get(X);if(J.has(X))return z.err(`make: Circular ${P} <- ${X} dependency dropped. It is Kaguya and Mokou again.
`),!1;let K=Q.all.get(X),I="";for(let[j,_]of Q.all){let[q,T]=j.split("%");if((!K||K.does.length===0)&&T!==void 0&&X.length>q.length+T.length&&X.startsWith(q)&&X.endsWith(T))I=X.slice(q.length,X.length-T.length),K={needs:[...K?.needs??[],..._.needs.map((S)=>S.replace("%",I))],does:_.does}}if(!K)return $(X)!==null?!1:V(`No rule to make target '${X}'${P?`, needed by '${P}'`:""}`);J.add(X);let m=Q.phony.has(X)?null:$(X),v=m===null||C.has.has("B"),i=!1;for(let j of K.needs){let _=await E(j,X);if(typeof _==="number")return _;if(i||=_,_||($(j)??0)>(m??0))v=!0}if(J.delete(X),K.does.length>0&&!Q.phony.has(X))A.add(X);if(v){let j=new Map([["@",X],["<",K.needs[0]??""],["^",[...new Set(K.needs)].join(" ")],["*",I],["?",K.needs.join(" ")],["MAKE","make"],["CC","gcc"],["RM","rm -f"],["CURDIR",B.cwd]]);for(let _ of K.does){let[,q,T]=/^([@+-]*)\s*([^]*)$/.exec(Q.fill(_,j));if(!T)continue;if(L||!Z&&!q.includes("@"))z.out(`${T}
`);let S=L?0:await z.script(T,{...B,env:new Map(B.env)});if(S&&!q.includes("-")&&!C.has.has("i"))return z.err(`make: *** [${H}: ${X}] Error ${S}
`),2}}return M.set(X,v&&(K.does.length>0||i)),M.get(X)};for(let X of U.length>0?U:[Q.first]){let P=await E(X,"");if(typeof P==="number")return P;if(!P)z.out(A.has(X)?`make: '${X}' is up to date.
`:`make: Nothing to be done for '${X}'.
`)}return 0}var d={c:/^(?:printf|puts|std::puts|std::printf)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/,cpp:/^(?:std::)?cout\s*<<\s*"((?:[^"\\]|\\.)*)"((?:\s*<<\s*(?:(?:std::)?endl|"\\n"|'\\n'))?)$/,rs:/^(println|print|eprintln)!\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/,go:/^fmt\.(Println|Print|Printf)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/,js:/^console\.(log|error)\s*\(\s*["'`]((?:[^"'`\\$]|\\.)*)["'`]\s*\)$/,java:/^System\.out\.(println|print)\s*\(\s*"((?:[^"\\]|\\.)*)"\s*\)$/,rb:/^(puts|print)\s+["']((?:[^"'\\]|\\.)*)["']$/,lua:/^(print)\s*\(?\s*["']((?:[^"'\\]|\\.)*)["']\s*\)?$/,lean:/^(?:def main.*:=\s*)?(?:do\s+)?(IO\.println)\s+"((?:[^"\\]|\\.)*)"$/,ml:/^(?:let \(\) =\s*)?(print_endline|print_string)\s+"((?:[^"\\]|\\.)*)"$/},zz=/^(#\s*include.*|#!.*|using\b.*|import\b.*|package\b.*|use\b.*|(pub )?fn main\(\)\s*(->.*)?|func main\(\)|(int|void) main\s*\(.*\)|(public )?(final )?class \w+|public static void main\(.*\)|def main.*:=(\s*do)?|return\s+(0|EXIT_SUCCESS)|"use strict")?$/;function t(z,C){let B="",H=z.replace(/\/\*[^]*?\*\//g,"").split(`
`).map((G)=>G.replace(/^\s*(\/\/|--).*$/,"").replace(C==="rb"?/^\s*#.*$/:/(?!)/,""));for(let G of H)for(let V of G.split(/(?<=^[^"']*(?:(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')[^"']*)*)[;{}]/)){let W=V.trim(),Q=d[C]?.exec(W)??(C==="cpp"?d.c.exec(W):null);if(Q){let U=C==="c"||C==="cpp"&&!/cout/.test(W),L=U||C==="cpp"?Q[1]:Q[2];if(/(^|[^%])%[^%]|\{\w*\}/.test(L)&&!/^(js|java|rb|lua|lean|ml)$/.test(C))return W;let Z=C==="cpp"&&!U?Q[2]?`
`:"":U?/puts/.test(W)?`
`:"":/ln|log|puts|error|endline|^print$/i.test(Q[1])&&!(C==="rb"&&Q[1]==="print")?`
`:"";B+=L.replace(/%%/g,"%").replace(/\\(n|t|"|'|\\)/g,(M,J)=>({n:`
`,t:"\t"})[J]??J)+Z}else if(!zz.test(W))return W}return{says:B}}var a=(z)=>`'${z.replace(/'/g,"'\\''")}'`,Bz={c:"c",h:"c",cpp:"cpp",cc:"cpp",cxx:"cpp",rs:"rs",go:"go",js:"js",mjs:"js",ts:"js",java:"java",rb:"rb",lua:"lua",lean:"lean",ml:"ml"},r=(z)=>Bz[/\.(\w+)$/.exec(z)?.[1]??""]??"",f=(z,C,B)=>(H)=>{if(H.args.some((L)=>L==="--version"||L==="-v"||L==="-V"))return H.out(`${C}
`),0;let G=Y(H.args.map((L)=>L.replace(/^-(W\w*|O\w|std=.*|g|l\w+|I.*|D.*|f[\w-]+=?.*)$/,"--$1")),"oO"),V=G.rest.filter((L)=>r(L));if(V.length===0)return D(H,"fatal error","no input files. It cannot be made out of nothing. Alice has tried");let W="";for(let L of V){let Z=H.sh.read(L,H.level);if(Z instanceof Error)return D(H,L,Z.message);let M=t(Z,r(L)||z);if(typeof M==="string")return H.err(`${L}:${Z.split(`
`).findIndex((J)=>J.includes(M))+1}: ${F("error:")} ${B}
    ${M}
`),1;W+=M.says}if(G.has.has("c")||G.has.has("fsyntax-only"))return H.sh.write(G.val.get("o")??V[0].replace(/\.\w+$/,".o"),`(half of ${V[0]})
`,!1,H.level)?1:0;let Q=G.val.get("o")??(z==="c"||z==="cpp"?"a.out":V[0].replace(/^.*\//,"").replace(/\.\w+$/,"")),U=H.sh.put(R(H.level.cwd,Q),{...l(`#!/bin/sh
# made out of ${V.join(", ")} by ${C}
printf %s ${a(W)}
`,H.level.user),mode:493},H.level);return U?D(H,Q,U):0},N=(z,C,B,H="-e")=>(G)=>{if(G.args.some((L)=>/^(--version|-v|-V)$/.test(L)))return G.out(`${C}
`),0;let V=G.args.indexOf(H),W=V>=0?"":G.args.find((L)=>!L.startsWith("-")&&L!=="run"),Q=V>=0?G.args[V+1]??"":W?G.sh.read(W,G.level):G.stdin;if(Q===null)return D(G,"stdin",B);if(Q instanceof Error)return D(G,W,Q.message);let U=t(Q,z);if(typeof U==="string")return D(G,"SyntaxError",`${B}
    ${U}`);return G.out(U.says),0},b=async(z)=>{let[C="",...B]=z.args,H=Y(B),G=z.name,V=(L)=>z.sh.write("package.json",`${JSON.stringify(L,null,2)}
`,!1,z.level);if(C==="-v"||C==="--version")return z.out(`9.9.9
`),0;if(G==="bun"&&/\.(m?[jt]sx?)$/.test(C))return z.run(["node",C,...B]);if(C==="init"||C==="create"){if(typeof z.sh.at("package.json",z.level)!=="string")return D(z,"init","there is a package.json already. One is plenty");let L=V({name:z.level.cwd.split("/").pop()||"root",version:"1.0.0",scripts:{start:"echo ribbit",test:"echo 'Error: no test specified. Keine is looking at you' && exit 1"}});return L?D(z,"package.json",L):(z.out(`Wrote to ${R(z.level.cwd,"package.json")}
`),0)}let W=z.sh.read("package.json",z.level),Q;try{Q=W instanceof Error?{}:JSON.parse(W)}catch{return D(z,"package.json","Unexpected token in JSON. It was a comma. It is always a comma")}let U=async(L,Z)=>{let M=Q.scripts?.[L];if(M===void 0)return D(z,"error",`Missing script: "${L}"${Q.scripts?`. There is: ${Object.keys(Q.scripts).join(", ")}`:W instanceof Error?", and no package.json either":""}`);return z.err(`${u(G==="bun"?`$ ${M}`:`
> ${Q.name??"something"}@${Q.version??"0"} ${L}
> ${M}
`)}
`),z.script(`${M}${Z.length>0?` ${Z.filter((J)=>J!=="--").map(a).join(" ")}`:""}`,{...z.level,env:new Map(z.level.env)})};switch(C){case"i":case"install":case"ci":case"add":{if(W instanceof Error&&H.rest.length===0)return D(z,"error","ENOENT: no package.json. There is nothing to be installed for");if(H.has.has("g")||H.has.has("global"))return z.run(["borrow",...H.rest]);let L=H.has.has("D")||H.has.has("d")||H.has.has("save-dev"),Z=L?"devDependencies":"dependencies",M=H.rest.length>0?H.rest:Object.keys({...Q.dependencies,...Q.devDependencies}),J=0;for(let A of M.slice(0,24)){let $=A.replace(/(?!^)@[^/]*$/,""),E=R(z.level.cwd,`node_modules/${$}`);await z.run(["mkdir","-p",E]);let X=z.sh.write(`${E}/package.json`,`${JSON.stringify({name:$,version:"9.9.9",dependencies:{"is-frog":"*"}})}
`,!1,z.level)??z.sh.write(`${E}/index.js`,`module.exports = () => "ribbit"
`,!1,z.level);if(X)return D(z,$,X);if(J+=30*(1+$.length%4)+$.length,H.rest.length>0)Q[Z]={...Q[Z],[$]:"^9.9.9"}}if(M.length>0)await z.run(["mkdir","-p","node_modules/is-frog"]),z.sh.write("node_modules/is-frog/index.js",`module.exports = () => true  // Suwako reviewed this
`,!1,z.level);if(H.rest.length>0)V(Q);if(z.tty)await z.io.sleep(500);return z.out(`
added ${J+(M.length>0?1:0)} packages, and audited ${J+1} packages in ${G==="bun"?"9ms":"9s"}

${Math.ceil(J/2)} packages are looking for funding
  so is the Hakurei Shrine

${J>0?`${y("9 vulnerabilities")} (8 are frogs, 1 ${F("critical")}: also a frog)
`:`found 0 vulnerabilities
`}`),0}case"remove":case"uninstall":case"rm":case"un":for(let L of H.rest)delete Q.dependencies?.[L],delete Q.devDependencies?.[L],await z.run(["rm","-rf",`node_modules/${L}`]);return V(Q),z.out(`removed ${H.rest.length} package${H.rest.length===1?"":"s"}. The frogs it came with have stayed
`),0;case"run":case"run-script":if(!H.rest[0])return z.out(Object.entries(Q.scripts??{}).map(([L,Z])=>`  ${L}
    ${u(Z)}
`).join("")||`no scripts
`),0;if(G==="bun"&&/\.(m?[jt]s)$/.test(B[0]??""))return z.run(["node",...B]);return U(B[0],B.slice(1));case"start":case"test":case"build":case"t":case"dev":return U(C==="t"?"test":C,B);case"ls":case"list":case"outdated":return z.out(C==="outdated"?"":`${Q.name??"(nothing)"}@${Q.version??"0"}
${Object.entries({...Q.dependencies,...Q.devDependencies}).map(([L,Z])=>`+-- ${L}@${Z.replace("^","")}
`).join("")}`),0;case"audit":return z.out(`# npm audit report

frog  *
Severity: ${F("critical")}
It is in the walls - Moriya advisory 9
fix available via \`npm audit fix --force\`, which adds a snake
`),1;case"x":case"exec":case"dlx":return O({...z,args:B});case"":case"help":return z.out(`${G} <command>

  init  install  uninstall  run  test  start  ls  audit
`),C?0:1}return Q.scripts?.[C]!==void 0&&G!=="npm"?U(C,B):D(z,"error",`Unknown command: "${C}"`)},O=async(z)=>{let C=z.args.filter((G,V)=>!(/^(-y|--yes)$/.test(G)&&V===0)),B=C[0]??"",H=/^create-|^sv$|^degit$/.test(B)?C[1]??"my-app":"";if(!B)return D(z,"command","which one? It will be fetched, used once, and forgotten. Like Koishi");if(H){let G=await z.run(["mkdir","-p",H])||(z.sh.write(`${H}/package.json`,`${JSON.stringify({name:H,version:"0.0.1",scripts:{dev:"echo 'ready in 9 ms. Nobody has written the rest yet'",test:"true"}},null,2)}
`,!1,z.level)?1:0);if(!G)z.out(`Creating ${H} from ${B}...

Done. 1 file of yours, and 1433 frogs.
  cd ${H} && npm run dev
`);return G}return typeof z.sh.which(B,z.level)==="string"?D(z,B,"could not determine executable to run. It may have been unpublished. The pond remembers"):z.run(C)},Cz=["numpy","pandas","requests","torch"],g=async(z)=>{let[C="",...B]=z.args,H=Y(B,"r"),W=typeof z.sh.at(".venv",z.level)==="string"?"/tmp/.pip-packages":".venv/lib/packages.txt",Q=z.sh.read(W,z.level),U=new Set(Q instanceof Error?["pip"]:x(Q));if(C==="install"){let L=H.val.has("r")?z.sh.read(H.val.get("r"),z.level):"";if(L instanceof Error)return D(z,"ERROR",`Could not open requirements file: ${L.message}`);let Z=[...H.rest,...x(L)].map((J)=>J.replace(/[<>=!~].*$/,"").trim()).filter((J)=>J&&!J.startsWith("#"));if(Z.length===0)return D(z,"ERROR","You must give at least one requirement to install");if(Z.includes("this"))return D(z,"ERROR","this is there already. Try: python3 -c 'import this'");for(let J of Z){if(z.out(U.has(J)?`Requirement already satisfied: ${J}
`:`Collecting ${J}
  Downloading ${J}-9.9.9-py3-none-any.whl (${J==="torch"?"899.9 MB. Kanako is carrying it":"9.9 kB"})
`),z.tty&&!U.has(J))await z.io.sleep(300);U.add(J)}let M=z.sh.write(W,h([...U]),!1,z.level);if(M)return D(z,W,M);return z.out(`Successfully installed ${Z.join(" ")}
${Z.some((J)=>Cz.includes(J))?u(`(It is installed. Whether the snake here can swallow it is another question)
`):""}`),0}if(C==="uninstall"){for(let L of H.rest)z.out(U.delete(L)?`Successfully uninstalled ${L}
`:`WARNING: Skipping ${L} as it is not installed.
`);return z.sh.write(W,h([...U]),!1,z.level),0}if(C==="list"||C==="freeze")return z.out(`${C==="list"?`Package    Version
---------- -------
`:""}${[...U].sort().map((L)=>C==="list"?`${L.padEnd(10)} 9.9.9
`:`${L}==9.9.9
`).join("")}`),0;if(C==="--version"||C==="-V")return z.out(`pip 99.9 from the Moriya Shrine (python 3.99)
`),0;return D(z,"ERROR",`unknown command "${C}". install, uninstall, list or freeze`)},e=async(z)=>{let[C="",...B]=z.args,H=Y(B);switch(C){case"--version":case"-V":return z.out(`uv 0.9.9 (so fast that Aya is asking questions)
`),0;case"init":{let G=H.rest[0]??".",V=G==="."?z.level.cwd.split("/").pop()||"root":G;if(await z.run(["mkdir","-p",G]))return 1;let W=z.sh.write(`${G}/pyproject.toml`,`[project]
name = "${V}"
version = "0.1.0"
requires-python = ">=3.9"
dependencies = []
`,!1,z.level)??z.sh.write(`${G}/main.py`,`def main():
    print("Hello from ${V}!")


if __name__ == "__main__":
    main()
`,!1,z.level)??z.sh.write(`${G}/README.md`,`# ${V}
`,!1,z.level);return W?D(z,G,W):(z.out(`Initialized project \`${V}\`
`),0)}case"venv":case"sync":case"lock":if(C!=="lock"&&(await z.run(["mkdir","-p",".venv/bin",".venv/lib"])||z.sh.write(".venv/bin/activate",`export VIRTUAL_ENV=.venv
PS1='(.venv) \\u@\\h:\\w\\$ '
`,!1,z.level)))return 1;if(C==="lock")z.sh.write("uv.lock",`version = 9
`,!1,z.level);return z.out(C==="venv"?`Using CPython 3.99
Creating virtual environment at: .venv
Activate with: source .venv/bin/activate
`:`Resolved 9 packages in 0.9ms
Audited 9 packages in 0.09ms
`),0;case"add":case"remove":{let G=z.sh.read("pyproject.toml",z.level);if(G instanceof Error)return D(z,"error","No `pyproject.toml` found in current directory or any parent directory");let V=/dependencies = \[([^\]]*)\]/.exec(G),W=new Set([...(V?.[1]??"").matchAll(/"([^"]+)"/g)].map((Q)=>Q[1]));for(let Q of H.rest)C==="add"?W.add(Q):W.delete(Q);return z.sh.write("pyproject.toml",V?G.replace(V[0],`dependencies = [${[...W].map((Q)=>`
    "${Q}",`).join("")}${W.size>0?`
`:""}]`):`${G}dependencies = [${[...W].map((Q)=>`"${Q}"`).join(", ")}]
`,!1,z.level),z.out(`Resolved ${W.size} packages in 0.9ms
${H.rest.map((Q)=>` ${C==="add"?k("+"):F("-")} ${Q}==9.9.9
`).join("")}`),0}case"run":return B[0]?z.run(/\.py$/.test(B[0])?["python3",...B]:B):D(z,"run","what? uv run main.py");case"pip":return g({...z,name:"pip",args:B});case"tool":return B[0]==="run"?O({...z,args:B.slice(1)}):z.run(["borrow",...B.slice(1)]);case"python":return z.out(`cpython-3.99-kanako-x86_64   /bin/python3
`),0}return D(z,"error",`unrecognized subcommand '${C}'. init, add, run, venv, sync, pip or tool`)+1},Gz=async(z)=>{let[C="",...B]=z.args,H=Y(B),G=z.sh.read("Cargo.toml",z.level),V=G instanceof Error?"":/name\s*=\s*"([^"]+)"/.exec(G)?.[1]??"crate",W=(U,L)=>z.err(`${k(U.padStart(12))} ${L}
`);if(C==="--version"||C==="-V")return z.out(`cargo 1.99.0 (crabs, from the Sanzu)
`),0;if(C==="new"||C==="init"){let U=H.rest[0]??".",L=U==="."?z.level.cwd.split("/").pop()||"root":U.split("/").pop();if(C==="new"&&(!H.rest[0]||typeof z.sh.at(U,z.level)!=="string"))return D(z,"error",H.rest[0]?`destination \`${U}\` already exists`:"the path is missing")+100;if(await z.run(["mkdir","-p",`${U}/src`]))return 1;return z.sh.write(`${U}/Cargo.toml`,`[package]
name = "${L}"
version = "0.1.0"
edition = "2024"

[dependencies]
`,!1,z.level),z.sh.write(`${U}/src/main.rs`,`fn main() {
    println!("Hello, Gensokyo!");
}
`,!1,z.level),z.sh.write(`${U}/.gitignore`,`/target
`,!1,z.level),W("Creating",`binary (application) \`${L}\` package`),0}if(["build","b","run","r","check","c","test","t","clippy","fmt","add","clean","doc","bench"].includes(C)&&!V)return D(z,"error",`could not find \`Cargo.toml\` in \`${z.level.cwd}\` or any parent directory`)+100;let Q=async()=>{if(W("Compiling",`${V} v0.1.0 (${z.level.cwd})`),z.tty)await z.io.sleep(400);let U=H.has.has("release")?"release":"debug",L=await z.run(["mkdir","-p",`target/${U}`])||await z.run(["rustc","src/main.rs","-o",`target/${U}/${V}`]);if(L)z.err(`${F("error")}: could not compile \`${V}\` (bin "${V}") due to 1 previous error
`);else W("Finished",`\`${U}\` profile [${U==="release"?"optimized":"unoptimized + debuginfo"}] target(s) in 9.99s`);return L?101:0};switch(C){case"build":case"b":case"check":case"c":return Q();case"run":case"r":{let U=await Q(),L=`target/${H.has.has("release")?"release":"debug"}/${V}`;if(U)return U;return W("Running",`\`${L}\``),z.run([`./${L}`,...B.slice(B.indexOf("--")<0?B.length:B.indexOf("--")+1)])}case"test":case"t":return await Q()||(z.out(`
running 0 tests

test result: ok. 0 passed; 0 failed; 9 borrowed (by Marisa)

`),0);case"clippy":return W("Checking",`${V} v0.1.0`),z.err(`${y("warning")}: this could be shorter
  = help: so could you, says Suika
`),0;case"fmt":return 0;case"doc":return W("Documenting",`${V} v0.1.0. Akyuu has it by heart already`),0;case"bench":return z.out(`test ${V} ... bench: 0 ns/iter (Sakuya)
`),0;case"clean":return W("Removed","9 files, 9.9GiB total. It is always 9.9GiB"),z.run(["rm","-rf","target"]);case"add":z.sh.write("Cargo.toml",`${H.rest.map((U)=>`${U.replace(/@.*/,"")} = "${/@(.*)/.exec(U)?.[1]??"9.9"}"
`).join("")}`,!0,z.level);for(let U of H.rest)W("Adding",`${U} to dependencies`);return 0;case"install":return z.run(["borrow",...H.rest])}return D(z,"error",`no such command: \`${C}\``)+100},Hz=async(z)=>{let[C="",...B]=z.args,H=Y(B,"o"),G=H.rest.find((V)=>/\.go$/.test(V))??"main.go";switch(C){case"version":return z.out(`go version go1.99 gensokyo/kappa (Shou lost the other one)
`),0;case"mod":return B[0]==="init"?(z.sh.write("go.mod",`module ${B[1]??"example"}

go 1.99
`,!1,z.level),z.err(`go: creating new go.mod: module ${B[1]??"example"}
`),0):0;case"run":return await z.run(["gcc",G,"-o","/tmp/.go-run"])||z.run(["/tmp/.go-run"]);case"build":return z.run(["gcc",G,"-o",H.val.get("o")??G.replace(/\.go$/,"")]);case"test":return z.out(`?   	main	[no test files]
`),0;case"env":return z.out(`GOOS="gensokyo"
GOARCH="kappa"
GOPROXY="tewi,direct"
`),0;case"fmt":case"vet":case"clean":case"get":return 0}return D(z,C||"command","unknown. version, run, build, mod, test or env. There are nine stones on the board already")+1},Jz=(z)=>{if(z.args[0]!=="build")return D(z,"command","build. It is a lake, one cannot do much else with it. Cirno has frozen `lake update`");return z.out(`${k("ok")} [9/9] Built. Wakasagihime says that nothing in it is sorry
`),0},w=async(z)=>{let{Snake:C,SnakeFault:B}=await import("./snake-2k8rr05k.js"),H=z.args.findIndex((J)=>!/^-[uBEsSO]+$/.test(J)),[G,...V]=H<0?[]:z.args.slice(H);if(G==="--version"||G==="-V")return z.out(`Python 3.99.0 (Kanako's, with a frog in it)
`),0;if(G==="-m"){let J=V[0]??"";if(J==="pip")return g({...z,name:"pip",args:V.slice(1)});if(J==="venv")return e({...z,args:["venv"]});if(J==="http.server")return z.out(`Serving HTTP on 0.0.0.0 port 8000 ...
9.9.9.9 - - "GET / HTTP/1.1" 200 (Momiji, looking from the mountain)
Keyboard interrupt received, exiting.
`),0;if(J==="json.tool")return z.run(["jq",".",...V.slice(1)]);if(J==="this")return w({...z,args:["-c","import this"]});return D(z,J,"No module named that. Suwako may have sat on it")}let W=0,Q={out:(J)=>z.out(J),ask:(J)=>{if(z.stdin===null)return z.io.ask(J);z.out(J);let A=x(z.stdin);return Promise.resolve(A[W++]??null)},rest:()=>z.io.sleep(0).then(()=>z.io.stopped()?Promise.reject(new s):void 0),read:(J)=>z.sh.read(J,z.level),write:(J,A,$)=>z.sh.write(J,A,$,z.level)},U=G==="-c"?V.shift()??"":G&&G!=="-"?z.sh.read(G,z.level):z.stdin,L=G==="-c"?"-c":G??"";if(U instanceof Error)return D(z,`can't open file '${G}'`,U.message)+1;let Z=new C(Q,[L,...V]),M=(J,A)=>{if(!(J instanceof B))throw J;let $=/^SystemExit(?:: (.*))?$/.exec(J.message);if($)return/^\d+$/.test($[1]??"0")?Number($[1]??0):$[1]==="None"?0:(z.err(`${$[1]}
`),1);return z.err(`Traceback (most recent call last):
  File "${A}", line ${J.line}
${F(J.message.split(":")[0])}${J.message.includes(":")?J.message.slice(J.message.indexOf(":")):""}
`),1};if(U!==null)try{return await Z.run(U),0}catch(J){return M(J,G==="-c"?"<string>":G&&G!=="-"?G:"<stdin>")}z.out(`Python 3.99.0 (main, Moriya Shrine) [kcc 9.9] on gensokyo
Type "import this", or exit() to leave. The snake does not mind either.
`);for(let J="";;){let A=await z.io.ask(J?"... ":">>> ");if(A===null||!J&&/^(exit|quit)(\(\))?$/.test(A.trim()))return 0;if(!J&&!A.trim())continue;J+=J?`
${A}`:A;try{if(await Z.enter(J)==="done")J=""}catch($){if(J="",$ instanceof B&&/^SystemExit/.test($.message))return M($,"<stdin>");M($,"<stdin>")}}},p="sorry, unimplemented. Nitori has only written the part that says hello, and this is not hello:",Lz=async(z)=>{let C=["justfile","Justfile",".justfile"].find((V)=>typeof z.sh.at(V,z.level)!=="string");if(!C)return D(z,"error","No justfile found. That is just how it is");let B=z.sh.read(C,z.level),H=o((B instanceof Error?"":B).replace(/^ +(?=\S)/gm,"\t").replace(/^(\w[\w-]*)[^:\n=]*:(?!=)/gm,"$1:"));if(z.args[0]==="-l"||z.args[0]==="--list")return z.out(`Available recipes:
${[...H.all.keys()].map((V)=>`    ${V}
`).join("")}`),0;let G=async(V)=>{let W=H.all.get(V);if(!W)return D(z,"error",`Justfile does not contain recipe \`${V}\``);for(let Q of W.needs){let U=await G(Q);if(U)return U}for(let Q of W.does){let U=Q[0]==="@",L=U?Q.slice(1):Q;if(!U)z.err(`${L}
`);let Z=await z.script(L,{...z.level,env:new Map(z.level.env)});if(Z)return z.err(`${F("error")}: Recipe \`${V}\` failed with exit code ${Z}
`),Z}return 0};return G(z.args[0]??H.first)},Xz=()=>{let z=f("c","kcc (Kappa Compiler Collection) 9.9.9",p),C=N("js","v99.9.0","it is a frog. It reads console.log, and then it wants a fly:");return{"(make":c,just:Lz,npm:b,pnpm:b,yarn:b,bun:b,npx:O,bunx:O,uv:e,uvx:O,pip:g,pip3:g,python3:w,python:w,cargo:Gz,go:Hz,gcc:z,cc:z,"g++":z,clang:z,"clang++":z,tcc:z,node:C,deno:C,rustc:f("rs","rustc 1.99.0 (a crab reviewed this)","expected something that says hello, found"),javac:f("java","javac 99",p),ocaml:N("ml","The OCaml toplevel, version 5.99","a camel would have to stand up for this one:"),ruby:N("rb","ruby 9.9.9 (made of the same thing as Remilia's brooch)","that is a gem, and nobody here can cut it:"),lua:N("lua","Lua 9.9 (it is the moon. Mind the rabbits)","the moon does not answer this:"),luajit:N("lua","LuaJIT 9.9 (the moon, but in a hurry)","the moon does not answer this:"),java:async(B)=>/\.java$/.test(B.args[0]??"")?N("java","",p)(B):B.args[0]==="-version"||B.args[0]==="--version"?(B.out(`openjdk 99 (Cafe Geidontei)
`),0):B.args[0]?await B.run([`./${B.args[0]}`]):D(B,"class","which one? Keine's is at nine"),lean:N("lean","Lean (version 9.9.9, proved)","unsolved goals. It is only a proof if Eirin can read it:","--eval"),lake:Jz,elan:(B)=>(B.out(`stable (default)
The demon of the mirror keeps the others
`),0),mvn:(B)=>(B.out(`[INFO] Scanning for projects...
[INFO] Downloading the internet. Aya is carrying it, page by page
[INFO] BUILD SUCCESS
`),0),rustup:(B)=>(B.out(`stable-gensokyo-kappa (default)

rustc 1.99.0. It is up to date, and it will tell you so again tomorrow
`),0),cmake:(B)=>typeof B.sh.at("CMakeLists.txt",B.level)==="string"?D(B,"CMake Error","The source directory does not appear to contain CMakeLists.txt. Consider yourself lucky"):(B.out(`-- The C compiler identification is Kappa 9.9.9
-- Detecting C compiler ABI info - done
-- Configuring done (9.9s)
-- Generating done (0.0s)
`),B.sh.write("Makefile",`all:
	@echo '[100%] Built target everything'
`,!1,B.level)?1:0),ninja:(B)=>(B.out(`ninja: no work to do. She came, she did it, and nobody saw her
`),0),meson:(B)=>(B.out(`The Meson build system
Build type: native build, from the Ancient City
Found ninja. That is the last time anybody did
`),0),tsc:(B)=>(B.args[0]==="-v"?B.out(`Version 9.9.9
`):B.out(`${F("error")} TS2322: Type 'fairy' is not assignable to type 'strongest'.

Found 9 errors.
`),B.args[0]==="-v"?0:2)}};export{t as spoken,Xz as shelf,o as rules};
