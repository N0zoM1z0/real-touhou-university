var e=1.7;function o(n,r=0.24,s=1.1){if(n<0||n>s+0.6)return 1;if(n<s)return r;let u=(n-s)/0.6;return r+(1-r)*u+Math.sin(u*Math.PI*3)*0.3*(1-u)}
export{e as ef,o as ff};
