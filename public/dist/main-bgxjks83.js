function z(j,b){if(j===12&&b===31||j===1&&b<=3)return 1;return j===2&&b>=2&&b<=4?2:0}var q=null,x=0,v=-1/0;function C(j){let b=/^(\d{1,2})-(\d{1,2})$/.exec(j??"");return q=b?z(Number(b[1]),Number(b[2])):null,q!==null}function D(){if(q!==null)return q;let j=Date.now();if(j>=v||j<v-60000){v=j+30000;let b=new Date(j);x=z(b.getMonth()+1,b.getDate())}return x}
export{C as di,D as ei};
