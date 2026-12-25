class k{room;kinds;constructor(c,f){this.room=c;this.kinds=f}quiet=()=>Object.values(this.rites).every((c)=>!c.busy);ask(c,f,j){this.rites[f.k]?.ask(c,f,j)}said(c,f,j){}tick(c,f){for(let j of Object.values(this.rites))j.tick(c,f)}greet(c){return Object.values(this.rites).flatMap((f)=>f.greet(c))}left(c,f){for(let j of Object.values(this.rites))j.left(c,f)}}
export{k as Th};
