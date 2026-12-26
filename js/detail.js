/* ---------- the toolbox for detailed objects (owner: "The objects are still not detailed enough"; his answers: same pixel size; depth and layers, small working parts, things lying around) ----------
   Used by js/depths.js (machines of Emberforge) and by the old village props in momo.js.
   No noise on surfaces. relief() lights a finished drawing by its shape: bright edges, light tops, dark undersides, dark gaps. Everything else are small real things to lay around or to bolt on. */
window.DETAIL=A=>{const {V,put:put0,get}=A,R=Math.round,PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
 const put=(v,x,y,z,c,g)=>{let q=c;while(typeof q==='function')q=q(R(x),R(y),R(z));if(q===null)put0(v,R(x),R(y),R(z),null);else if(Array.isArray(q))put0(v,R(x),R(y),R(z),q[0],q[1]);else if(q)put0(v,R(x),R(y),R(z),q,g);},
  bx=(v,x0,y0,z0,x1,y1,z1,c,g)=>{for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)put(v,x,y,z,c,g);};
 // materials as ramps [darkest, dark, middle, light, brightest]
 const FE=['#141218','#221f27','#322e39','#454049','#625c69'],AU=['#4a3210','#7a5618','#ab7c26','#d6a53c','#f6dc8c'],ST=['#2b2831','#45404c','#6a6472','#8f8897','#c4bec9'],WD=['#2a1c14','#3f2a1c','#573a26','#6d4a30','#8a6040'],CU=['#4a2010','#7a3818','#a8522a','#cf7440','#f0a878'],RD=['#4a1410','#7a1f16','#a82f20','#d04a34','#ee8060'],HOT=['#ffffff','#fff0a8','#ffc040','#ff8a22','#e4500f','#9c2a0c'],CO=['#17151a','#232027','#302c35'];
 const memo=new Map(),pk=c=>{if(!memo.has(c)){const t=V(0,0,0,0,0,0);put0(t,0,0,0,c);memo.set(c,t.a[0]);}return memo.get(c);};
 // M = list of [flat colour, ramp]: every surface pixel in that flat colour gets its shade from the shape round it
 const relief=(v,M)=>{const a=v.a.slice(),w=v.w,h=v.h,d=v.d,m=new Map(M.map(([c,r])=>[pk(c),r.map(pk)])),wh=w*h;for(let z=0,i=0;z<d;z++)for(let y=0;y<h;y++)for(let x=0;x<w;x++,i++){const r=m.get(a[i]);if(!r)continue;if(x&&y&&z&&x<w-1&&y<h-1&&z<d-1&&a[i-1]&&a[i+1]&&a[i-w]&&a[i+w]&&a[i-wh]&&a[i+wh])continue;
    let n=0,ny=0;for(let c=-2;c<=2;c++){const Z=z+c;if(Z<0||Z>=d)continue;for(let b=-2;b<=2;b++){const Y=y+b;if(Y<0||Y>=h)continue;for(let q=-2;q<=2;q++){const X=x+q;if(X>=0&&X<w&&a[X+Y*w+Z*wh]){n++;ny-=b;}}}}
    ny/=n;n/=125;const k=2+(ny>.42?1:ny<-.42?-1:0)+(n<.4?1:n>.63?-1:0);v.a[i]=r[k<0?0:k>4?4:k];}return v;};
 const T=(v,ax,t,p,q,c,g)=>put(v,...(ax==='x'?[t,q,p]:ax==='z'?[p,q,t]:[p,t,q]),c,g);
 const D={V,put,get,bx,hx,FE,AU,ST,WD,CU,RD,HOT,CO,relief,
  line:(v,a,b,c,r=0)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),Math.abs(b[2]-a[2])))||1;for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t;if(r)for(let j=0;j<=r;j++)for(let k=0;k<=r;k++)put(v,x+j,y,z+k,typeof c==='function'?c(i,j,k):c);else put(v,x,y,z,typeof c==='function'?c(i,n):c);}},
  // barrel: staves, iron hoops, lid sunk below the rim; o.open = what is in it
  barrel:(v,x,y,z,r,h,o={})=>{for(let k=0;k<h;k++){const q=r+(k>0&&k<h-1?.6:0)+(k>h*.25&&k<h*.75?.4:0),hoop=k===1||k===h-2;for(let i=-r-2;i<=r+2;i++)for(let j=-r-2;j<=r+2;j++){const e=Math.hypot(i,j);if(e>q+.3)continue;const rim=e>q-1.1;if(k===h-1&&!rim)continue;const st=Math.floor(Math.atan2(j,i)*r*.75+40),f=(-i-j*.6)/r;put(v,x+i,y+k,z+j,rim?(hoop?ST[f>.3?3:1]:WD[k===h-1?4:st%3===0?1:f>.2?3:2]):k===h-2?(o.open||WD[(i&1)+2]):WD[1],rim?0:k===h-2&&o.glow);}}},
  // crate: posts, boards with gaps, open top with things in it
  crate:(v,x,y,z,w,h,d,fill)=>{for(let i=0;i<w;i++)for(let k=0;k<h;k++)for(let j=0;j<d;j++){const ex=i===0||i===w-1,ez=j===0||j===d-1;if(!ex&&!ez&&k>(fill?h-2:h-1))continue;const post=ex&&ez;put(v,x+i,y+k,z+j,post?FE[k===h-1?4:3]:ex||ez?(k===h-1?WD[4]:k%3===2?WD[0]:WD[k%3?2:3]):k===h-1?WD[(i%3)?3:1]:fill&&k===h-2?(Array.isArray(fill)?fill[hx(i,j,x)%fill.length]:fill):WD[1]);}},
  // a hanging lantern (hook at x,y,z) with roof, bars and a small flame
  lantern:(v,x,y,z,o={})=>{const M=o.m||AU;if(o.small){put(v,x,y,z,ST[3]);put(v,x,y-1,z,M[4]);for(let q=-1;q<=1;q++)for(let j=-1;j<=1;j++){put(v,x+q,y-2,z+j,M[2]);const c=q&&j;for(let k=3;k<=4;k++)put(v,x+q,y-k,z+j,c?M[1]:q||j?(o.c1||HOT[2]):'#ffffff',c?0:1);put(v,x+q,y-5,z+j,M[1]);}return;}put(v,x,y,z,ST[3]);put(v,x,y-1,z,ST[2]);for(let k=0;k<3;k++)for(let q=-k;q<=k;q++)for(let j=-k;j<=k;j++)put(v,x+q,y-1-k,z+j,k===2?M[2]:k?M[3]:M[4]);for(let k=4;k<=8;k++)for(let q=-2;q<=2;q++)for(let j=-2;j<=2;j++){const e=Math.max(Math.abs(q),Math.abs(j));if(e===2){if(Math.abs(q)===2&&Math.abs(j)===2||k===8)put(v,x+q,y-k,z+j,M[1]);}else put(v,x+q,y-k,z+j,k===8?M[1]:k<6?(o.c1||HOT[2]):q||j?(o.c1||HOT[2]):'#ffffff',k===8?0:1);}put(v,x,y-9,z,M[3]);},
  gem:(v,x,y,z,c)=>{put(v,x,y,z,c,1);put(v,x,y+1,z,'#ffffff',1);},
  // tools from a (end of the handle) to b (head)
  tool:(v,k,a,b,s)=>{D.line(v,a,b,(i,n)=>WD[i%4===0?2:i>n-2?1:4]);const [x,y,z]=b;s=s||[1,0,0];const at=(t,u,c)=>put(v,x+s[0]*t,y+s[1]*t+u,z+s[2]*t,c);
    if(k==='pick')for(let t=-4;t<=4;t++)at(t,-Math.abs(t)*.45,Math.abs(t)>3?ST[4]:t===0?FE[1]:ST[2]);
    if(k==='hammer')for(let t=-2;t<=2;t++){at(t,0,Math.abs(t)===2?ST[4]:ST[2]);at(t,1,Math.abs(t)===2?ST[4]:ST[3]);}
    if(k==='shovel')for(let u=-4;u<=0;u++)for(let t=-1;t<=1;t++)if(u>-4||!t)at(t,u,u===-4||t===1?ST[4]:t?ST[2]:ST[3]);
    if(k==='axe')for(let t=0;t<=3;t++)for(let u=-t;u<=1;u++)at(t,u,t===3?ST[4]:ST[2]);
    if(k==='tongs'){for(let t=0;t<4;t++){at(-1,t,FE[3]);at(1,t,FE[4]);}}},
  rope:(v,x,y,z,r=2.6)=>{for(let a=0;a<24;a++)for(const [q,h] of [[r,0],[r,1],[r-1,1]])put(v,x+cs(a*PI/12)*q,y+h,z+sn(a*PI/12)*q,(a+h)&1?'#c8a870':'#9a7a48');put(v,x+r+1,y,z+1,'#c8a870');put(v,x+r+2,y,z+2,'#9a7a48');},
  sack:(v,x,y,z,c=['#8a7450','#a88e64','#c4aa7c'])=>{for(let k=0;k<6;k++){const r=k<4?2.6-Math.abs(k-1.4)*.3:k===4?1.2:1.8;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)if(i*i+j*j<=r*r)put(v,x+i,y+k,z+j,k===4?'#5a3a20':i+j<-1?c[2]:i+j>2?c[0]:c[1]);}},
  bars:(v,x,y,z,n,M,g)=>{let k=0;for(let r=0;k<n;r++)for(let i=0;i<Math.max(1,3-r)&&k<n;i++,k++)for(let q=0;q<6;q++)for(let w=0;w<2;w++)for(const h of [0,1])if(!(h&&w===0&&0))put(v,x+q+(r&1),y+r*2+h,z+i*3+w+r,h?(q===0||q===5?M[4]:M[3]):M[1],g);},
  // a round dial that looks to -z; the needle is its own part (needle(...))
  gauge:(v,x,y,z,r=3)=>{for(let i=-r-1;i<=r+1;i++)for(let j=-r-1;j<=r+1;j++){const q=Math.hypot(i,j);if(q>r+.4)continue;put(v,x+i,y+j,z+1,AU[1]);const rim=q>r-.7;put(v,x+i,y+j,z,rim?AU[j>0?4:2]:j<0&&!i?FE[2]:(Math.abs(q-r+1.4)<.5&&i>0&&j>=0?'#e8584a':'#fff6e0'),rim?0:1);}},
  needle:(x,y,z,n=2)=>{const v=V(R(x)-n-1,R(y)-n-1,R(z)-2,R(x)+n+1,R(y)+n+1,R(z)+1);for(let k=0;k<=n;k++)put(v,x,y+k,z-1,k?'#c02a1a':'#1a181e');return v;},
  // valve wheel in the plane x/y (ax z) or y/z (ax x)
  vwheel:(ax,x,y,z,r=3)=>{const v=V(R(x)-r-1,R(y)-r-1,R(z)-r-1,R(x)+r+1,R(y)+r+1,R(z)+r+1),f=(a,b,c)=>ax==='z'?put(v,x+a,y+b,z,c):put(v,x,y+b,z+a,c);for(let a=0;a<24;a++)f(cs(a*PI/12)*r,sn(a*PI/12)*r,RD[a%6===0?4:3]);for(let k=-r+1;k<r;k++){f(k,0,RD[1]);f(0,k,RD[1]);}f(0,0,AU[4]);return v;},
  anvil:(v,x,y,z)=>{bx(v,x-2,y,z-2,x+2,y,z+2,FE[1]);bx(v,x-1,y+1,z-1,x+1,y+2,z+1,FE[2]);bx(v,x-3,y+3,z-2,x+4,y+4,z+2,(a,b,c)=>b===y+4?(c===z-2||a===x-3?ST[4]:ST[3]):FE[3]);put(v,x+5,y+4,z,ST[3]);put(v,x+5,y+4,z-1,ST[2]);put(v,x+6,y+4,z,ST[4]);},
  heap:(v,x,y,z,r,C,g=0)=>{for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){const q=Math.hypot(i,j)/r;if(q>1)continue;const h=Math.floor((1-q)*r*.75+(hx(i>>1,j>>1,r)%3)*.6);for(let k=0;k<=h;k++){const hot=g&&hx(i>>1,j>>1,k>>1)%g===0;put(v,x+i,y+k,z+j,hot?HOT[k===h?3:4]:C[k===h?(hx(i>>1,j>>1)%2?2:1):0],hot?1:0);}}}};
 return D;};
