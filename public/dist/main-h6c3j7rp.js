var s=new Map;function f(r,i,o,c){let e=s.get(r);if(e)return e;let t=document.createElement("canvas"),n=t.getContext("2d");return t.width=i,t.height=o,c((p,m,u,g,a)=>{n.fillStyle=a,n.fillRect(p,m,u,g)},n),s.set(r,e={img:t,sx:0,sy:0,w:i,h:o}),e}
export{f as Fb};
