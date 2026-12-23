function z(b,j){return b===12&&j===31||b===1&&j<=3?1:0}var q=null,x=0,v=-1/0;function C(b){let j=/^(\d{1,2})-(\d{1,2})$/.exec(b??"");return q=j?z(Number(j[1]),Number(j[2])):null,q!==null}function D(){if(q!==null)return q;let b=Date.now();if(b>=v||b<v-60000){v=b+30000;let j=new Date(b);x=z(j.getMonth()+1,j.getDate())}return x}
export{C as Sf,D as Tf};
