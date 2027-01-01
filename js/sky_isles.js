/* ---------- Skyreef Isles (world 9): the moving islands ----------
   Owner's answers (Jan 1): green with white marble + ropes, sails and wood. The world itself moves: islands fly by themselves, tip and turn under weight, break apart. Never empty, never the same island twice, the edge is always easy to see.
   One voxel = one unit of the world (6 = one block), the walking ground is y = 0. ISLE() draws the bare rock, every island gets its own shape and its own things on top. Poses: SKY (hooked in front of CINE_POSE). */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001];
const hx=(a,b=0,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;},rn=(a,b=0,c=0)=>hx(a,b,c)%9973/9973;
// materials: [underside, shade, side, top, bright edge]
const M={g:['#2c6a34','#37803a','#46963f','#62b84a','#8fdc62'],d:['#4a3022','#5e3e2a','#74503a','#86603f','#9a7450'],h:['#2a6434','#347a3a','#419040','#55a846','#82d45a'],r:['#565470','#6c6a88','#8482a0','#9e9cb8','#c0bed2'],q:['#5e4c58','#76626c','#907a82','#aa9498','#c8b4b4'],n:['#1c1828','#262236','#322c46','#403a58','#54506e'],a:['#3c6e2a','#4e8634','#64a03e','#86c04e','#b4e070'],t:['#1e4e40','#27604a','#317454','#429062','#6cb886'],v:['#9c9488','#c0b8ac','#dcd6cc','#f0ece4','#ffffff'],y:['#a06a14','#c88a1e','#eab030','#ffd458','#fff2a8'],m:['#a49eb0','#c2bcc8','#dcd8de','#f2f0f2','#ffffff'],o:['#8a5c1c','#b07c28','#d09c38','#ecc054','#ffe694'],
 w:['#4a2e1c','#624026','#7e5432','#9a6a40','#b88654'],k:['#33241c','#452f24','#573d2e','#6b4c3a','#80604a'],s:['#b8a88c','#d2c4a6','#e8dcc0','#f8f0da','#ffffff'],c:['#7c2230','#9c2e3c','#c0404a','#dc5c5e','#f08a80'],b:['#234a72','#2e6090','#3e7cb0','#5a9ccc','#8cc4e6'],l:['#2a5a30','#347040','#3f8a4a','#58a858','#84cc70'],p:['#a04a70','#c06490','#e088b0','#f6b0cc','#ffdcea'],i:['#26242e','#35323e','#474452','#5e5a6a','#8a8698']};
const KEY=Object.keys(M),CO=Object.fromEntries(KEY.map((k,i)=>[k,'#0102'+(i+1).toString(16).padStart(2,'0')])),BY=Object.fromEntries(KEY.map((k,i)=>[0x010200+i+1,M[k]]));
const NB=8;// pieces of the breaking island
const PC=[[-22,-16],[2,-22],[24,-12],[-28,6],[-4,2],[20,10],[-12,22],[10,26]];
window.skyIslesG=function*(A){const k=GKIT(A),{V,raw,crop}=k,B0=[...k.B];
 const put=(v,x,y,z,c,g)=>{while(typeof c==='function')c=c(R(x),R(y),R(z));if(c===undefined)return;if(Array.isArray(c)){g=c[1];c=c[0];}k.put(v,x,y,z,c===null?null:CO[c]||c,g);},
  el=(v,cx,cy,cz,rx,ry,rz,c,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1&&(!f||f(x,y,z)))put(v,x,y,z,c);},
  box=(v,x0,x1,y0,y1,z0,z1,c)=>{for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)put(v,x,y,z,c);},
  seg=(v,a,b,r0,r1,c,sag=0)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*1.6)+1;for(let i=0;i<=n;i++){const u=i/n,r=Math.max(.5,r0+(r1-r0)*u);el(v,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-sag*4*u*(1-u),a[2]+(b[2]-a[2])*u,r,r,r,c);}},
  cyl=(v,x0,z0,y0,y1,r,c)=>{for(let y=y0;y<=y1;y++)for(let x=Math.floor(x0-r);x<=x0+r;x++)for(let z=Math.floor(z0-r);z<=z0+r;z++)if(Math.hypot(x-x0,z-z0)<=r)put(v,x,y,z,c);},
  lit=v=>{const L=[];for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){const c=raw(v,x,y,z);if(!c)continue;const P=BY[c&0xffffff];if(!P)continue;const up=!raw(v,x,y+1,z),dn=!raw(v,x,y-1,z),sd=!raw(v,x-1,y,z)||!raw(v,x,y,z-1)||!raw(v,x+1,y,z)||!raw(v,x,y,z+1);L.push([x,y,z,P[up?(sd?4:3):dn?0:!raw(v,x,y+2,z)&&sd?3:sd?2:1]]);}for(const [x,y,z,c] of L)k.put(v,x,y,z,c);return v;},
  room=(a,b,c,d)=>V(-a,b,-d,a,c,d),D=(n,pv,par,v,cr=3)=>{k.tidy(v,cr);return k.P(n,crop(lit(v)),pv,par,{noise:0});},
  // the bare island: flat grass on earth on rock that runs out in hanging points. rim(angle) = radius; has(x,z) cuts pieces out
  ISLE=(t,rim,H,sd)=>{const Z=t.z1,X=t.x1;for(let x=-X;x<=X;x++)for(let z=-Z;z<=Z;z++){const a=Math.atan2(z,x),q=Math.hypot(x,z)/rim(a);if(q>1)continue;
     const lump=.5+.5*sn(x*.19+sd)*cs(z*.17+sd*2),pt=Math.pow(Math.max(0,sn(x*.33+sd*3)*sn(z*.31+sd)),3),dep=w=>{const u=1-w*w;return u<=0?0:4+H*Math.pow(u,.8)*(.62+.3*lump)+pt*H*.5*u;},gr=2+(q>.9?hx(x>>1,z>>1,sd)%4:0),wv=R(sn(a*3+sd)*3+sn(x*.11+z*.09)*1.5);
     for(let y=0;y>=t.y0;y--){const d=-y;/* ledges: every layer of rock sticks out at its top and draws back below */const sw=d>6?((d+wv+60)%12)/12:0;if(d>=dep(q*(1+.13*sw)))break;put(t,x,y-1,z,d<gr?(sn(x*.13+sd)+sn(z*.16+sd*2)+sn((x+z)*.09)>.75?'h':'g'):d<gr+3+(hx(x>>2,z>>2)%3)?'d':(d+wv+60)%12>8?'q':sw===0?M.r[3]:'r');}}},
  isG=(t,x,z)=>{const c=raw(t,x,-1,z)&0xffffff;return c===parseInt(CO.g.slice(1),16)||c===parseInt(CO.h.slice(1),16);},isR=c=>{c&=0xffffff;return c===parseInt(CO.r.slice(1),16)||c===parseInt(CO.q.slice(1),16)||c===parseInt(M.r[3].slice(1),16);},
  // where the rock begins when you come from outside in direction a at height y
  surf=(t,a,y)=>{for(let w=60;w>2;w-=.5)if(raw(t,R(cs(a)*w),R(y),R(sn(a)*w)))return w;return 0;},
  XC=[['#0e4a78','#1878b4','#3cb4e6'],['#3c1480','#6428b8','#9a58e6'],['#0c5a34','#148a4a','#3cc878']],
  shard=(t,p,d,l,c,r=1.9)=>{const n=Math.ceil(l*1.5);for(let i=0;i<=n;i++){const u=i/n,w=u<.7?r:r*(1-u)/.3;el(t,p[0]+d[0]*l*u,p[1]+d[1]*l*u,p[2]+d[2]*l*u,Math.max(.55,w),Math.max(.55,w),Math.max(.55,w),(x,y,z)=>/* clean faces: dark on one side, bright on the other, a light tip */u>.88?[c[2],1]:x-(p[0]+d[0]*l*u)>.4?[c[2],1]:x-(p[0]+d[0]*l*u)<-.6?[c[0],1]:[c[1],1]);}},
  /* a cave in the side of the rock: kind crystal (shards glow inside), mine (wooden frame, rails, cart with gold), chest, den (somebody looks out). Returns where its light stands */
  cave=(t,a,y,W,Hh,len,kind,ci=0)=>{const r0=surf(t,a,y),ca=cs(a),sa=sn(a);if(!r0)return [0,y,0];(t.cv=t.cv||[]).push([a,W/r0+.12]);const pos=(q,l,v)=>[R(ca*(r0-q)-sa*l),R(y+v),R(sa*(r0-q)+ca*l)],fl=-R(Hh*.55);
   for(const out of [1,0])for(let q=-8;q<=len+out*2;q+=.5)for(let l=-W-2;l<=W+2;l+=.5)for(let v=fl-out*2;v<=Hh+2;v++){const u=1-cl(q/len)*.45,e=Math.hypot(l/(W*u+out*2),v/(Hh*u+out*2));if(e>1+(out?0:(hx(R(l*2),v,R(q))%5-2)*.05))continue;const [x,Y,z]=pos(q,l,v);if(!raw(t,x,Y,z))continue;put(t,x,Y,z,out?'n':null);}
   if(kind==='crystal')for(const [q,l,d,h] of [[len*.72,-W*.35,-.25,Hh*1.25],[len*.8,W*.1,.1,Hh*1.5],[len*.6,W*.5,.35,Hh*.95],[len*.45,-W*.6,-.4,Hh*.7],[len*.35,W*.65,.5,Hh*.5]])shard(t,pos(q,l,fl),[-sa*d,.94,ca*d],h,XC[ci],1.7);
   if(kind==='mine'){for(const q of [1,len*.5]){for(const l of [-W*.72,W*.72])seg(t,pos(q,l,fl),pos(q,l,Hh*.7),1.2,1.2,'w');seg(t,pos(q,-W*.9,Hh*.72),pos(q,W*.9,Hh*.72),1.3,1.3,'w');}for(const l of [-2,2])seg(t,pos(-1,l,fl),pos(len*.8,l,fl),.5,.5,'i');for(let q=0;q<len*.8;q+=3)seg(t,pos(q,-3,fl-1),pos(q,3,fl-1),.5,.5,'k');for(let q=len*.25;q<=len*.25+5;q+=.5)for(let l=-3;l<=3;l+=.5)for(let v=1;v<=5;v++)if(Math.abs(l)>2.4||q<len*.25+.6||q>len*.25+4.4||v<2)put(t,...pos(q,l,fl+v),v===5?'o':'i');for(const [q,l,v] of [[2,-1,5],[3,1,5],[2.5,0,6],[4,-1,5],[1.5,1,5],[3.5,0,6]])el(t,...pos(len*.25+q,l,fl+v),1.1,1,1.1,'y');const L=pos(1,W*.35,Hh*.5);box(t,L[0]-1,L[0]+1,L[1]-3,L[1],L[2]-1,L[2]+1,['#ffc860',1]);}
   if(kind==='chest'){for(let q=-3;q<=3;q+=.5)for(let l=-4;l<=4;l+=.5)for(let v=0;v<=6;v++)put(t,...pos(len*.5+q,l,fl+v),v===3?'o':Math.abs(l)>3.4||Math.abs(l)<.6?'o':v>5&&Math.abs(q)>2?null:'w');for(const [q,l] of [[len*.3,-3],[len*.25,2],[len*.35,4]])el(t,...pos(q,l,fl+1),1.3,.9,1.3,'y');}
   if(kind==='den')for(const [l,v] of [[-W*.3,1],[W*.35,-1]])for(const e of [-1.2,1.2]){const E=pos(len*.55,l+e,v);put(t,E[0],E[1],E[2],'#ffe040',1);put(t,E[0],E[1]+1,E[2],'#ffe040',1);}
   return pos(len*.25,0,1);},
  // a vein of ore: nuggets that stick out of the rock in a winding line
  ore=(t,a,y,n,m,sd)=>{let A0=a,Y=y;for(let i=0;i<n;i++){const w=surf(t,A0,Y);if(w){const x=cs(A0)*w,z=sn(A0)*w,b=1.3+hx(i,sd)%3*.45;if(isR(raw(t,R(x),R(Y),R(z))))el(t,x,Y,z,b,b,b,m);}A0+=(rn(i,sd)-.3)*.16;Y+=(rn(sd,i)-.5)*5;}},
  crystals=(t,a,y,ci,n=4)=>{const w=surf(t,a,y);if(!w)return;for(let i=0;i<n;i++){const b=a+(i-(n-1)/2)*.13,d=[cs(b+(i-1.5)*.25)*.8,-.35-rn(i,y)*.5,sn(b+(i-1.5)*.25)*.8],e=Math.hypot(...d),W=surf(t,b,y+i%2*2);shard(t,[cs(b)*(W-1),y+i%2*2,sn(b)*(W-1)],d.map(v=>v/e),[8,5,10,4,6][i%5],XC[ci],i%2?1.1:1.6);}},
  // roots crawl out of the earth, over the edge of the first ledge and hang down
  root=(t,a,l,sd)=>{let b=a,y=-5;let w=surf(t,a,y);for(let i=0;i<l;i++){const u=i/l;b+=sn(i*.45+sd)*.022;const W=surf(t,b,y);if(W>w-5)w=W+.6;el(t,cs(b)*w,y,sn(b)*w,1.5*(1-u)+.5,1,1.5*(1-u)+.5,'w');if(i===R(l*.45)){for(let j=1;j<l*.35;j++){const c=b+j*.02;el(t,cs(c)*w,y-j,sn(c)*w,.7,.7,.7,'w');}}y-=1;}},
  // everything that makes a rock alive: moss on the ledges, moss curtains under the grass, roots, ores, crystals
  LIFE=(t,rim,sd,o)=>{for(const [a,l] of o.root||[])root(t,a,l,sd+l);for(const [a,y,n,m] of o.ore||[])ore(t,a,y,n,m,sd+n);for(const [a,y,c,n] of o.cry||[])crystals(t,a,y,c,n);
   for(let x=t.x0+1;x<t.x1;x++)for(let z=t.z0+1;z<t.z1;z++)for(let y=-9;y>t.y0+2;y--){const c=raw(t,x,y,z);if(c&&isR(c)&&!raw(t,x,y+1,z)&&sn(x*.21+sd)+sn(z*.19+sd)+sn(y*.3)>-.15){put(t,x,y,z,'t');if(hx(x,y,z)%7===0){const n=2+hx(z,x)%4;for(let q=1;q<n;q++){const X=x+Math.sign(x)*(Math.abs(x)>Math.abs(z)?1:0),Z=z+Math.sign(z)*(Math.abs(z)>=Math.abs(x)?1:0);if(!raw(t,X,y+1-q,Z))put(t,X,y+1-q,Z,'t');}}if(hx(x,y,z,3)%23===0){put(t,x,y+1,z,'l');put(t,x,y+2,z,hx(x,z)%2?'p':'l');}}}
   for(let i=0;i<150;i++){const a=i/150*6.283,k0=sn(a*5+sd)+sn(a*9+sd*2);if(k0<.25||(t.cv||[]).some(([b,w])=>Math.abs(Math.atan2(sn(a-b),cs(a-b)))<w))continue;const w=surf(t,a,-3)+.6,n=2+R(k0*3.2)+hx(i,sd)%3;for(let q=0;q<n;q++)put(t,R(cs(a)*w),-3-q,R(sn(a)*w),q===n-1?'a':'l');}},
  // a meadow: tall grass in drifts, ferns, bushes with berries, mossy rocks, mushrooms. The rim stays free, so the edge is easy to see
  MEAD=(t,rim,sd,o={})=>{const ok=(x,z,m)=>{if(Math.hypot(x,z)>rim(Math.atan2(z,x))*.88)return false;for(let a=-m;a<=m;a++)for(let b=-m;b<=m;b++)if(!isG(t,x+a,z+b)||raw(t,x+a,0,z+b)||raw(t,x+a,1,z+b))return false;return true;},X=t.x1,Z=t.z1,pick=(n,m,f)=>{let c=0;for(let i=0;i<900&&c<n;i++){const x=R((rn(i,sd,n)*2-1)*X),z=R((rn(sd,i,n+1)*2-1)*Z);if(ok(x,z,m)){f(x,z,c);c++;}}};
   pick(o.rock??3,4,(x,z,i)=>{const w=3+i%2;el(t,x,1,z,w,2.4+i%3*.6,w-.6,'r');el(t,x-.5,2.6+i%3*.5,z-.4,w*.7,1,w*.55,'t');if(i%2)el(t,x+w,0,z+1.5,1.7,1.5,1.5,'r');});
   pick(o.bush??4,4,(x,z,i)=>{el(t,x,2,z,3.6,3,3.3,(a,b,c)=>rn(a,b,c)<.06?null:'a');el(t,x+2.6,1.4,z+1,2.4,2.2,2.4,'a');for(let q=0;q<7;q++){const a=q*.9+i;put(t,x+R(cs(a)*3.4),2+q%3,z+R(sn(a)*3.1),i%2?'c':'p');}});
   pick(o.mush??3,2,(x,z,i)=>{for(const [a,b,h] of [[0,0,3],[3,1,2],[1,3,1]]){for(let y=0;y<=h;y++)put(t,x+a,y,z+b,'s');for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++)put(t,x+a+c,h+1,z+b+d,(c+d)%2===0&&c?'s':'c');put(t,x+a,h+2,z+b,'c');}});
   pick(o.fern??5,2,(x,z)=>{for(let q=0;q<6;q++){const a=q*1.047;for(let u=0;u<4;u++)put(t,x+R(cs(a)*u),1+[0,1,1,0][u],z+R(sn(a)*u),'t');}put(t,x,2,z,'l');});
   for(let x=-X+2;x<X-2;x++)for(let z=-Z+2;z<Z-2;z++){const f=sn(x*.17+sd*1.7)+sn(z*.21+sd)+sn((x-z)*.12+sd*2);if(f<.35||hx(x,z,sd)%(f>1.1?4:7)||!ok(x,z,0))continue;const h=2+R(cl((f-.35)*1.6,0,3))+hx(z,x)%2,c=hx(x,z)%3?'l':'a';for(let y=0;y<h;y++)put(t,x,y,z,c);if(hx(x,z,9)%9===0&&f>.8)put(t,x,h,z,['#ffffff','#ffd458','#f6b0cc'][(x+z+90)%3]);}},
  // small things; none of them stands on the edge
  tuft=(t,x,z,h=3)=>{for(const [a,b,l] of [[0,0,h],[1,0,h-1],[0,1,h-2],[-1,0,h-2]])for(let y=0;y<l;y++)put(t,x+a,y,z+b,'l');},flower=(t,x,z,c)=>{put(t,x,0,z,'l');put(t,x,1,z,'l');for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(t,x+a,2,z+b,c);put(t,x,2,z,'#ffe694');put(t,x,3,z,c);},
  column=(t,x,z,h,brk)=>{box(t,x-4,x+4,0,1,z-4,z+4,'m');cyl(t,x,z,2,3,3.6,'m');for(let y=4;y<h;y++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const q=Math.hypot(a,b);if(q>3.1||brk&&y>h-5&&rn(a+x,b+z,y>>1)<(y-h+5)*.22)continue;put(t,x+a,y,z+b,q>2.5&&(a+b)%2===0?M.m[0]:'m');}if(!brk){cyl(t,x,z,h,h+1,4,'o');box(t,x-4,x+4,h+2,h+3,z-4,z+4,'m');}},
  ivy=(t,x,z,y1,n)=>{for(let i=0;i<n;i++){const a=i*.7+x,y=y1-i*1.1;put(t,x+cs(a)*3.6,y,z+sn(a)*3.6,'l');put(t,x+cs(a)*3.6,y-1,z+sn(a)*3.6,'l');}},
  crate=(t,x,z,s=6,y0=0)=>{box(t,x,x+s,y0,y0+s,z,z+s,(a,b,c)=>{const e=[a===x||a===x+s,b===y0||b===y0+s,c===z||c===z+s].filter(Boolean).length;return e>=2?'w':'k';});},
  lamp=(n,x,y,z,par)=>{const t=room(4,-9,1,4);seg(t,[0,0,0],[0,-3,0],.5,.5,'i');box(t,-2,2,-8,-4,-2,2,(a,b,c)=>Math.abs(a)===2&&Math.abs(c)===2||b===-8||b===-4?'o':['#ffc860',1]);return shift(n,x,y,z,par,t);},
  shift=(n,x,y,z,par,t,cr=2)=>{k.tidy(t,cr);const c=crop(lit(t));return k.P(n,{...c,x0:c.x0+x,x1:c.x1+x,y0:c.y0+y,y1:c.y1+y,z0:c.z0+z,z1:c.z1+z},[x,y,z],par,{noise:0});},
  vine=(n,x,z,L,par,y=-3)=>{const t=room(3,-L-2,1,3);for(let i=0;i<L;i++){put(t,R(sn(i*.5)*.8),-i,0,'l');if(i%4===1){put(t,1,-i,0,'l');put(t,1,-i,1,'l');}if(i%4===3){put(t,-1,-i,0,'l');put(t,-1,-i-1,0,'l');}}put(t,0,-L,0,'p');put(t,1,-L,0,'p');put(t,0,-L-1,0,'p');return shift(n,x,y,z,par,t,1);},
  // a tree with a real trunk and balls of blossom or leaves
  tree=(n,x,z,h,c,par)=>{const t=room(18,0,h+16,18);seg(t,[0,0,0],[2,h*.5,1],2.6,1.9,'w');seg(t,[2,h*.5,1],[-1,h,0],1.9,1.2,'w');for(const s of [[7,-2],[-7,2]]){seg(t,[1,h*.6,0],[s[0],h+1,s[1]],1.3,.8,'w');}for(const [a,b,d,r] of [[0,h+4,0,8],[8,h+1,-3,6],[-8,h+2,3,6.4],[1,h+1,7,5.6],[-2,h+2,-7,5.6]])el(t,a,b,d,r,r*.72,r,(X,Y,Z)=>rn(X>>1,Y>>1,Z>>1)<.1?null:c);for(let a=0;a<5;a++)seg(t,[0,1,0],[cs(a*1.26)*5,0,sn(a*1.26)*5],1.3,.7,'w');return shift(n,x,0,z,par,t,6);},
  // the other trees: pine (bent by the wind), cypress, birch, apple tree
  ball=(t,L,m,hole=.1)=>{for(const [x,y,z,q] of L)el(t,x,y,z,q,q*.78,q,(a,b,c)=>rn(a>>1,b>>1,c>>1)<hole?null:m);},
  TREE={pine(t,h,L){for(let i=0;i<=h;i++)el(t,(i/h)**1.6*L,i,0,2-i/h,1,2-i/h,'k');for(let q=0;q<5;q++){const y=h*.34+q*h*.155,x=(y/h)**1.6*L,w=8.5-q*1.5;for(let d=0;d<5;d++)for(let a=0;a<46;a++){const e=a/46*6.283,g=w*(1-d/5.5)*(a%4<2?1:.82);for(let u=0;u<g;u+=.8)put(t,x+cs(e)*u+u*.12,y+d-(u/w)*2,sn(e)*u,'t');}}},
   cypress(t,h){seg(t,[0,0,0],[0,5,0],1.5,1.3,'w');for(let y=4;y<=h;y++){const u=(y-4)/(h-4),w=4.3*Math.pow(sn(PI*Math.min(1,u*.86+.14)),.7);for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++)if(Math.hypot(x,z)<=w&&!(Math.hypot(x,z)>w-1.2&&rn(x,y>>1,z)<.3))put(t,x,y,z,'t');}},
   birch(t,h){for(const [x,z,q] of [[-2,0,1],[2.5,1.5,.8]]){const H=h*q;for(let i=0;i<=H;i++)for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]])put(t,R(x+i/H*x*1.4)+a,i,R(z)+b,hx(i,x)%5===0?'#3a3640':'v');ball(t,[[x*2.4,H,z,5.6],[x*2.4-4,H-4,z+2,4.2],[x*2.4+4,H-3,z-2,4.4],[x*2.4,H+4,z,3.8]],'a',.2);}},
   dead(t,h){seg(t,[0,0,0],[1,h*.5,0],2.3,1.7,'k');seg(t,[1,h*.5,0],[-2,h,1],1.7,.6,'k');for(const [y,a,b,c] of [[.45,8,.3,-2],[.6,-8,.25,2],[.75,6,.2,4],[.35,-5,.28,-5]]){seg(t,[0,h*y,0],[a,h*(y+b*.6),c],1.1,.7,'k');seg(t,[a,h*(y+b*.6),c],[a*1.2,h*(y+b),c*1.3],.7,.5,'k');}for(let a=0;a<5;a++)seg(t,[0,1,0],[cs(a*1.26)*5,0,sn(a*1.26)*5],1.2,.6,'k');ball(t,[[9,h*.75,-3,2.6],[-9,h*.85,2,2.2]],'c',.3);},
   apple(t,h){seg(t,[0,0,0],[1,h*.55,0],3.2,2.2,'w');for(const [a,b] of [[9,-2],[-8,4],[1,8],[0,-8]])seg(t,[1,h*.5,0],[a,h*.95,b],1.7,.9,'w');for(let a=0;a<6;a++)seg(t,[0,1,0],[cs(a*1.05)*6,0,sn(a*1.05)*6],1.5,.7,'w');ball(t,[[0,h+5,0,8],[9,h+1,-2,6.4],[-8,h+2,4,6.8],[1,h+1,8,6.2],[0,h+2,-8,6.4],[5,h+6,4,5.4],[-5,h+7,-3,5.6],[11,h-2,3,3.8],[-11,h-1,-1,4]],'l',.13);for(let q=0;q<16;q++){const a=q*2.4,y=h-2+q%4*2,w=10.5-q%3*1.5;el(t,cs(a)*w,y,sn(a)*w,1.2,1.2,1.2,'c');}}},
  tree2=(n,kind,x,z,h,par,L=0)=>{const t=room(22,0,h+18,18);TREE[kind](t,h,L);return shift(n,x,0,z,par,t,6);},
  // falling water in six pictures: white strands that run down and fray out
  fall=(n,x,z,w,L,par,dx,dz)=>Array.from({length:6},(_,f)=>{const t=V(-26,-L-2,-26,26,2,26);for(let y=0;y<L;y++){const u=y/L,out=Math.sqrt(y+1)*1.15,ww=w*(1+u*.5);for(let a=-ww;a<=ww;a+=.8)for(let d=0;d<2;d++){const s=hx(R(a*2)+50,d,7),run=(y-f*(L/18)*3+s%18+900)%18;if(u>.55&&rn(R(a*2),(y-f*3)>>1,d)<(u-.55)*2.1)continue;const X=dx*(out+d)+dz*a,Z=dz*(out+d)+dx*a;put(t,X,-y,Z,run<3?'#ffffff':run<8?'#c8f0ff':run<13?'#8cd4f4':'#5eb4e4',0);}}return shift(n+f,x,0,z,par,t,1);});
 k.mk0=(id,name,h,parts,info,lights,anims)=>{const o=k.mk(id,name,h,parts,'',lights,anims,'Islands');o.info='Skyreef Isles · '+info;return o;};
 const puff=(n,x,y,z,r,par=-1)=>{const t=V(-30,-10,-16,30,12,16);for(const [a,b,c,q] of [[0,0,0,1],[-r*.9,-1,1,.7],[r*.95,-1,-1,.74],[r*.35,r*.3,0,.72],[-r*.4,r*.22,-2,.66]])el(t,a,b,c,r*q,r*q*.5,r*q*.7,(X,Y)=>Y<-r*.18?'#b4c6e6':Y<r*.1?'#d8e4f6':'#ffffff');const c=crop(t);return k.P(n,{...c,x0:c.x0+x,x1:c.x1+x,y0:c.y0+y,y1:c.y1+y,z0:c.z0+z,z1:c.z1+z},[x,y,z],par,{noise:0});};
 /* ===== 1. the temple isle: flies by itself ===== */
 {const rim=a=>38+5*sn(a*3+.6)+3*sn(a*5+2),t=room(50,-56,46,50);ISLE(t,rim,40,1);const L1=cave(t,1.02,-15,8,7,16,'crystal',0),L2=cave(t,2.75,-18,7,6,13,'den');cave(t,-.9,-16,7,6,13,'chest');
  // the temple: a round floor, six columns, half a ring of beams
  cyl(t,2,-8,0,0,21,(x,y,z)=>{const q=Math.hypot(x-2,z+8);return q>19?'o':(Math.floor(q/5)+Math.floor((Math.atan2(z+8,x-2)+3.2)*Math.max(1,Math.floor(q/5))*1.3))%2?M.m[2]:M.m[3];});
  const C=[0,1,2,3,4,5].map(i=>[R(2+cs(i*1.047+.5)*16),R(-8+sn(i*1.047+.5)*16)]);C.forEach(([x,z],i)=>column(t,x,z,i===0?13:i===1?19:30,i<2));
  for(const i of [2,3,4]){const a=C[i],b=C[(i+1)%6];seg(t,[a[0],35,a[1]],[b[0],35,b[1]],2.6,2.6,'m');seg(t,[a[0],38,a[1]],[b[0],38,b[1]],1.2,1.2,'o');}ivy(t,C[3][0],C[3][1],30,20);ivy(t,C[5][0],C[5][1],26,14);
  // fallen piece of a column, lies in the grass
  for(let i=0;i<13;i++)el(t,24+i*.5,3,12+i,.7,3.1,3.1,i===0||i===12?'#dcd8de':'m');
  // the spring in the middle: a marble bowl whose water runs over the edge of the island
  cyl(t,2,-8,1,3,7,'m');cyl(t,2,-8,3,3,5,'#5eb4e4');cyl(t,2,-8,4,8,1.6,'m');el(t,2,10,-8,2.6,2.6,2.6,'o');for(let z=-1;z<=46;z++)if(Math.hypot(2+R(sn(z*.16)*4),z)<rim(1.55)+1)for(let a=-3;a<=3;a++){const x=2+R(sn(z*.16)*4)+a;put(t,x,-1,z,Math.abs(a)===3?'m':(z+a)%6===0?'#ffffff':'#5eb4e4');put(t,x,0,z,null);}
  for(const [x,z,c] of [[-22,12,'p'],[-16,20,'c'],[-27,4,'s'],[18,24,'p'],[28,2,'s'],[-10,26,'p'],[14,30,'c']])flower(t,x,z,c);for(const [x,z] of [[-24,18],[-12,15],[22,-28],[30,-6],[-30,-8],[12,20],[-18,-28]])tuft(t,x,z,4);
  MEAD(t,rim,3,{rock:4,bush:5,mush:3,fern:6});LIFE(t,rim,2,{root:[[.35,22],[1.9,26],[2.3,18],[-.4,24],[-1.9,22],[3.4,20]],ore:[[.55,-17,9,'y'],[2.15,-22,8,'y'],[-1.5,-16,9,['#1878b4',1]],[3.5,-20,8,'y']],cry:[[.15,-22,0,5],[2.5,-26,0,4],[-1.2,-24,1,4]]});
  const wz=R(rim(1.5));let wx=2+R(sn(wz*.16)*4);
  const p=[D('b',NO,-1,t,30),tree('tr',-25,-14,20,'p','b'),tree2('tq0','cypress',27,-16,27,'b'),tree2('tq1','cypress',29,9,20,'b'),tree2('tq2','birch',-20,16,19,'b'),...fall('w',wx,wz,3,58,'b',0,1),vine('v0',-30,20,22,'b'),vine('v1',33,10,16,'b'),vine('v2',20,-31,19,'b'),vine('v3',-34,-10,13,'b'),puff('c0',-34,-50,10,15),puff('c1',30,-58,-12,18),puff('c2',-2,-66,22,12)];
  const bd=(n,x,y,z)=>{for(const s of ['R','L']){const u=V(0,-1,-3,7,1,3),q=s==='R'?1:-1;for(let i=0;i<6;i++)for(let j=-2+(i>>1);j<=1;j++)put(u,i,0,j,i>4?'#474452':'#ffffff');const c=crop(s==='R'?u:k.mir(u));p.push(k.P(n+s,{...c,x0:c.x0+x,x1:c.x1+x,y0:c.y0+y,y1:c.y1+y,z0:c.z0+z,z1:c.z1+z},[x,y,z],n,{noise:0}));}},body=(n,x,y,z)=>{const u=V(-2,-2,-5,2,2,5);el(u,0,0,0,1.2,1.2,3.4,'#ffffff');put(u,0,0,4,'#ecc054');const c=crop(u);p.push(k.P(n,{...c,x0:c.x0+x,x1:c.x1+x,y0:c.y0+y,y1:c.y1+y,z0:c.z0+z,z1:c.z1+z},[x,y,z],-1,{noise:0}));};
  for(let i=0;i<3;i++){body('u'+i,0,0,0);bd('u'+i,0,0,0);}
  k.mk0('sk_temple','Temple isle · flies',104,p,'It flies its own way between the other islands, slowly and heavy. You have to jump over when it passes. The water of its spring falls into nothing',[[2,12,-8,'#bfeaff',40,0],[...L1,'#4ad8ff',34,0],[...L2,'#ffe040',10,0]],['Fly']);}yield;
 /* ===== 2. the seesaw: tips to the side where the weight is ===== */
 {const rim=a=>{const c=Math.abs(cs(a)),s=Math.abs(sn(a));return 1/Math.pow(Math.pow(c/50,2.4)+Math.pow(s/21,2.4),1/2.4)+1.6*sn(a*6);},t=room(56,-44,30,28);ISLE(t,rim,30,4);const L1=cave(t,1.15,-13,8,6,11,'mine'),L2=cave(t,2.2,-13,6,5,10,'crystal',2);cave(t,-1.3,-13,7,5,11,'crystal',2);
  // an old marble road with golden edges runs from end to end; its teeth show where the edge is
  for(let x=-46;x<=46;x++)for(let z=-7;z<=7;z++)if(!(rn(x>>2,z>>2,3)<.13))put(t,x,0,z,Math.abs(z)===7?'o':(Math.floor((x+60)/6)+(z+9>>3))%2?M.m[2]:M.m[3]);
  // the axle in the middle: a stone wheel half sunk into the ground, with the sign of a pair of scales
  for(const s of [-1,1]){for(let x=-9;x<=9;x++)for(let y=0;y<=9;y++){const q=Math.hypot(x,y);if(q<9.4)for(let z=0;z<3;z++)put(t,x,y,s*(11+z),q>7.6?'o':Math.abs(q-4.6)<.7?['#8ce8ff',1]:'m');}}
  for(const [x,z,c] of [[-38,13,'s'],[-24,-14,'c'],[26,14,'s'],[40,-11,'c'],[16,-15,'p']])flower(t,x,z,c);for(const [x,z] of [[-32,-12],[-16,14],[34,12],[24,-13],[-43,6],[44,5]])tuft(t,x,z,3);
  // a stop of stone at both ends, so that the ball does not fall
  for(const s of [-1,1])for(let z=-9;z<=9;z++)for(let y=0;y<3+(z%4===0?2:0);y++)box(t,s*47,s*47+(s>0?1:0),y,y,z,z,'m');
  MEAD(t,rim,8,{rock:4,bush:4,mush:2,fern:4});LIFE(t,rim,5,{root:[[.25,16],[.8,20],[1.75,18],[2.75,16],[-.5,18],[-2.1,20],[-2.8,15]],ore:[[.55,-13,10,'y'],[1.65,-17,8,['#148a4a',1]],[2.6,-12,8,'y'],[-.8,-13,9,'y'],[-2.2,-14,8,['#148a4a',1]]],cry:[[.9,-20,2,4],[1.95,-21,2,5],[-1.7,-20,2,4]]});
  const ball=room(9,-9,9,9);el(ball,0,0,0,7.6,7.6,7.6,(x,y,z)=>Math.abs(y)<1||Math.abs(x)<1?'o':Math.abs(x*x+y*y-30)<5&&Math.abs(z)>3?['#8ce8ff',1]:'m');
  const post=(x)=>{for(const s of [-1,1]){seg(t,[x,0,s*16],[x,22,s*16],1.5,1.2,'w');seg(t,[x,20,s*16],[x,20,s*10],.9,.9,'w');}};post(-33);post(33);
  const p=[D('b',NO,-1,t,30),shift('ba',0,8,0,'b',ball),tree2('tq0','pine',-21,-15,24,'b',7),tree2('tq1','pine',18,-15,19,'b',6),tree2('tq2','pine',44,-9,13,'b',4),lamp('l0',-33,19,11,'b'),lamp('l1',-33,19,-11,'b'),lamp('l2',33,19,11,'b'),lamp('l3',33,19,-11,'b'),vine('v0',-44,8,18,'b'),vine('v1',42,-8,21,'b'),vine('v2',8,19,15,'b'),vine('v3',-14,-19,17,'b'),puff('c0',-30,-44,0,14),puff('c1',34,-52,6,17)];
  k.mk0('sk_tip','Seesaw isle · tips',70,p,'It tips to the side where the weight is. The stone ball rolls down, and that makes it tip even more. Put weight on the right side and it lifts the other end to the next island',[[0,14,0,'#8ce8ff',30,0],[...L1,'#ffc860',32,0],[...L2,'#5affb0',28,0],[-33,13,11,'#ffc860',26,0],[33,13,-11,'#ffc860',26,0]],['Tip']);}yield;
 /* ===== 3. the old tower isle: breaks apart under your feet ===== */
 {const rim=a=>39+4*sn(a*4+1)+3*sn(a*7),own=(x,z)=>{let b=0,d=1e9;const X=x+3*sn(z*.35)+2*sn(z*.9),Z=z+3*sn(x*.33+1)+2*sn(x*.8);PC.forEach(([a,c],i)=>{const q=(X-a)**2+(Z-c)**2;if(q<d){d=q;b=i;}});return b;},p=[];const F=room(48,-58,44,48);ISLE(F,rim,34,7);const L1=cave(F,.95,-15,8,7,15,'chest'),L2=cave(F,2.1,-17,7,6,13,'crystal',1);cave(F,-.7,-15,8,6,14,'mine');LIFE(F,rim,9,{root:[[.3,20],[1.5,24],[2.6,20],[-.2,18],[-1.4,24],[3.5,20]],ore:[[.5,-16,9,['#6428b8',1]],[1.6,-20,9,'y'],[2.75,-16,9,'y'],[-1.3,-16,9,['#6428b8',1]],[3.7,-18,8,'y']],cry:[[1.25,-26,1,5],[.1,-22,1,4],[2.45,-25,1,4],[-1.7,-24,1,5]]});
  for(let i=0;i<NB;i++){const t=room(48,-58,44,48);for(let q=0,z=t.z0;z<=t.z1;z++)for(let y=t.y0;y<=t.y1;y++)for(let x=t.x0;x<=t.x1;x++,q++)if(F.a[q]&&own(x,z)===i)t.a[q]=F.a[q];const on=(x,z)=>own(x,z)===i&&raw(t,x,-1,z);
   // the seams are already open and glow faintly of old magic
   for(let x=-44;x<=44;x++)for(let z=-44;z<=44;z++)if(on(x,z)&&[[1,0],[0,1],[-1,0],[0,-1]].some(([a,b])=>own(x+a,z+b)!==i&&Math.hypot(x+a,z+b)<rim(Math.atan2(z+b,x+a))))for(let y=-1;y>-10;y--)if(raw(t,x,y,z))put(t,x,y,z,y===-1?M.d[1]:y>-3?'d':(x+z+y)%5===0?['#8ce8ff',1]:M.r[0]);
   // one thing on each piece, so that you see how big it is
   const [a,c]=PC[i];if(i===4){/* the stump of the watch tower */for(let y=0;y<34;y++)for(let x=-10;x<=10;x++)for(let z=-10;z<=10;z++){const q=Math.hypot(x,z);if(q>9.6||q<6.6||y>20+6*sn(Math.atan2(z,x)*1.5+.5)+rn(x>>1,z>>1)*3)continue;if(z>4&&Math.abs(x)<4&&y<11)continue;put(t,a+x,y,c+z,y%6===0||(Math.floor(Math.atan2(z,x)*5)+(y/6|0)*2)%4===0&&q>8.6?M.m[0]:'m');}for(let an=0;an<40;an++){const w=an/40*6.283;if(y0t(w))put(t,a+cs(w)*10.3,12,c+sn(w)*10.3,'o');}}
   else if(i===0||i===7)column(t,a,c,i?11:17,1);else if(i===2){crate(t,a-5,c-3,7);crate(t,a+3,c-1,5);crate(t,a-3,c-2,4,8);}else if(i===3){seg(t,[a,0,c],[a,24,c],1.3,1,'w');}else if(i===5){for(const s of [-1,1])seg(t,[a+s*5,0,c],[a+s*5,15,c],1.4,1.2,'w');box(t,a-6,a+6,14,15,c-1,c+1,'w');}
   else if(i===1){for(let q=0;q<9;q++){const w=q*.7;el(t,a+cs(w)*7,1,c+sn(w)*7,2+q%3*.4,2,2,'m');}for(let y=0;y<4;y++)box(t,a-1,a+1,y,y,c-1,c+1,y===3?['#ffc860',1]:'k');}
   for(let q=0;q<5;q++){const w=rn(i,q)*6.283,x=R(a+cs(w)*(8+rn(q,i)*4)),z=R(c+sn(w)*(8+rn(q,i)*4));if(on(x,z)&&on(x+2,z)&&on(x-2,z)&&!raw(t,x,1,z))q%2?tuft(t,x,z,3):flower(t,x,z,q?'s':'c');}
   MEAD(t,rim,20+i,{rock:1,bush:1,mush:i%2,fern:1});p.push(D('b'+i,[a,-8,c],-1,t,12));}
  p.push(tree2('tq0','pine',-25,-27,20,'b0',4),tree2('tq1','dead',34,-3,20,'b2'),tree2('tq2','birch',-26,25,13,'b6'),tree2('tq3','cypress',25,25,15,'b7'));
  {const t=room(14,-1,10,3);for(let x=0;x<13;x++)for(let y=0;y<9-Math.max(0,x-8);y++)if(!(x>9&&y%3===1))put(t,x,y,0,y===4?'o':'c');p.push(shift('fl',-27,15,6,'b3',t));}p.push(lamp('l0',20,13,10,'b5'),puff('c0',-26,-52,4,15),puff('c1',28,-60,-4,18));
  // dust and splinters when a piece tears off
  for(let i=0;i<NB;i++){const t=room(12,-6,8,12);for(let q=0;q<16;q++){const w=rn(i,q)*6.283,r=3+rn(q,i)*8;el(t,cs(w)*r,rn(q,3)*6-3,sn(w)*r,1+q%3*.5,1,1,q%3?'d':'r');}p.push(shift('s'+i,PC[i][0],-4,PC[i][1],-1,t,1));}
  k.mk0('sk_break','Tower isle · breaks apart',96,p,'The magic that held it together is leaving it. As soon as somebody steps on it, the first piece shakes and falls. Then the next one. Keep running',[[-4,6,2,'#8ce8ff',44,0],[...L1,'#ffd458',20,'b7'],[...L2,'#a86aff',30,'b6'],[20,6,10,'#ffc860',24,'b5']],['Break','Whole']);}yield;
 /* ===== 4. the sailors' isle: a piece of the village that comes home ===== */
 {const rim=a=>41+5*sn(a*2+.8)+3*sn(a*5+1),t=room(62,-58,52,54);ISLE(t,rim,42,11);const L1=cave(t,1.25,-16,9,7,17,'mine'),L2=cave(t,2.5,-19,7,6,14,'crystal',0);cave(t,-1.1,-17,8,6,14,'den');
  // a house under an upturned ship
  const hull=(u)=>11*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.6)),.5);for(let x=-20;x<=20;x++){const w=hull(x/20.5),X=-10+x;for(let y=0;y<=11;y++)for(let z=-9;z<=9;z++)if(Math.abs(x)<=16&&(Math.abs(x)===16||Math.abs(z)===9)){const win=Math.abs(z)===9&&y>4&&y<9&&(Math.abs(x+8)<3||Math.abs(x-9)<3),door=z===9&&Math.abs(x)<4&&y<9;put(t,X,y,z-14,win?(x+8===0||x-9===0||y===6?'w':['#ffd27a',1]):door?(Math.abs(x)===3?'o':'k'):x%8===0||y===0||y===11?'w':'s');}
   for(let z=-13;z<=13;z++)for(let y=0;y<=14;y++){const q=Math.hypot(z/(w*1.1+.01),y/(w*1.15+.01));if(q<=1&&q>.72)put(t,X,11+y,z-14,y%4===3?'k':'w');}}
  seg(t,[-31,23,-14],[11,23,-14],1.5,1.5,'w');seg(t,[-31,22,-14],[-31,39,-14],1.1,.9,'w');el(t,-31,40,-14,1.6,1.6,1.6,'o');for(const x of [-26,6]){seg(t,[x,20,-14],[x+(x<0?-8:8),27,-14],1.5,.8,'o');}// keel and figurehead
  cyl(t,-20,-18,20,31,2.2,'i');cyl(t,-20,-18,31,32,3,'i');for(let x=-3;x<=3;x++)box(t,-10+x,-10+x,0,0,-4,-1,'m');
  // the jetty: planks over the edge, rope rail, this is where it docks
  for(let x=24;x<=60;x++)for(let z=6;z<=17;z++)put(t,x,0,z,x%4===0?'k':'w');for(const x of [28,42,57])for(const z of [6,17]){seg(t,[x,-9,z],[x,9,z],1.4,1.2,'w');el(t,x,10,z,1.6,1.2,1.6,'o');}for(const z of [6,17]){seg(t,[28,8,z],[42,8,z],.6,.6,'s',1);seg(t,[42,8,z],[57,8,z],.6,.6,'s',1);}for(const s of [7,16])seg(t,[50,-1,s],[32,-16,s],1.3,1.3,'w');
  // path of stones from door to jetty, crates, barrel, drying nets with flying fish
  for(const [x,z] of [[-8,0],[-2,4],[4,8],[11,10],[18,11]])el(t,x,0,z,3.2,.8,2.6,'m');crate(t,18,20,7);crate(t,26,22,5);crate(t,19,21,4,8);cyl(t,10,24,0,7,3.4,(x,y)=>y===1||y===6?'i':'w');
  for(const x of [-30,-14])seg(t,[x,0,22],[x,15,22],1.3,1,'w');seg(t,[-30,14,22],[-14,14,22],.7,.7,'s',1);for(let x=-28;x<=-16;x++)for(let y=3;y<13;y++)if((x+y)%3===0||(x-y+60)%3===0)put(t,x,y,22,'s');for(const [x,y] of [[-26,10],[-20,8],[-23,5]]){el(t,x,y,23,2.6,1.3,1,'b');put(t,x-3,y+1,23,'b');put(t,x-3,y-1,23,'b');put(t,x+2,y,24,'#26242e');}
  // the mill tower
  for(let y=0;y<36;y++){const r=8-y*.09;for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const q=Math.hypot(x,z);if(q<=r&&q>r-2)put(t,24+x,y,-18+z,y%9===0?'w':y<10?'m':z>r-2.5&&Math.abs(x)<2&&(y>15&&y<21)?['#ffd27a',1]:'s');}}for(let y=0;y<11;y++)cyl(t,24,-18,36+y,36+y,9.4-y*.86,y%3===0?'k':'c');seg(t,[24,31,-10],[24,31,-5],1.8,1.8,'w');
  for(const [x,z,c] of [[-32,8,'c'],[-4,30,'p'],[4,-32,'s'],[36,-4,'p']])flower(t,x,z,c);for(const [x,z] of [[-36,0],[-4,24],[30,-32],[38,0],[-28,-30]])tuft(t,x,z,4);
  MEAD(t,rim,31,{rock:4,bush:5,mush:3,fern:5});LIFE(t,rim,12,{root:[[.1,20],[.75,26],[1.9,24],[2.9,22],[-.5,22],[-1.8,26],[3.6,18]],ore:[[.6,-17,10,'y'],[1.85,-22,9,'y'],[2.95,-16,9,['#1878b4',1]],[-.6,-18,9,'y'],[-2.1,-18,9,['#1878b4',1]]],cry:[[.35,-26,0,4],[1.6,-30,0,5],[3.2,-24,0,4],[-1.6,-27,0,5]]});
  const p=[D('b',NO,-1,t,30),tree2('tq0','apple',-33,-1,17,'b'),tree2('tq1','pine',38,-9,15,'b',4),tree2('tq2','birch',2,-33,15,'b')];
  {const u=room(34,-34,34,3);el(u,0,0,1,3,3,2,'o');for(let i=0;i<4;i++){const a=i*PI/2,c=cs(a),s=sn(a);for(let q=2;q<=31;q++){put(u,c*q,s*q,0,'w');put(u,c*q-s,s*q+c,0,'w');if(q>6)for(let w=2;w<=8;w++){const fr=w===8||q%6===0||w===2;if(!fr&&rn(i,q>>2,w>>1)<.1)continue;put(u,c*q-s*w,s*q+c*w,fr?0:-1,fr?'w':(q/8|0)%2?'s':'b');}}}p.push(shift('mi',24,31,-4,'b',u,6));}
  // flags on the house, two sails as awnings that fill with wind (three strips each, moved one after the other)
  for(let i=0;i<4;i++){const u=V(0,-1,-1,8,10,1);for(let x=0;x<=6;x++)for(let y=0;y<9-(i===3?x:0);y++)put(u,x,y,0,y>2&&y<6?'s':'b');p.push(shift('f'+i,-30+i*6,28,-14,i?'f'+(i-1):'b',u,1));}
  p.push(lamp('l0',28,8,19,'b'),lamp('l1',57,8,19,'b'),vine('v0',-38,14,20,'b'),vine('v1',10,-36,24,'b'),vine('v2',-20,33,17,'b'),vine('v3',34,-22,15,'b'),puff('c0',-34,-54,6,16),puff('c1',28,-62,-8,20),puff('c2',0,-70,18,13));
  for(let i=0;i<3;i++){const u=V(-5,-5,-5,5,5,5);el(u,0,0,0,2.4+i,2+i*.8,2.4+i,i?'#d8dce8':'#b8bccc');p.push(shift('sm'+i,-20,35,-18,'b',u,1));}
  k.mk0('sk_sail','Sailors\' isle · comes home',118,p,'One of the four lost islands. Free it and it flies back to the village, docks with its jetty and its people move in again',[[-10,8,2,'#ffd27a',46,0],[...L1,'#ffc860',34,0],[...L2,'#4ad8ff',32,0],[24,18,-6,'#ffd27a',28,0],[57,2,19,'#ffc860',26,0]],['Fly','Dock']);}yield;
 k.B=B0;
};
const y0t=w=>Math.abs(Math.atan2(sn(w-PI/2),cs(w-PI/2)))>.45;
/* ---------- poses ---------- */
const ID=new Set(['sk_temple','sk_tip','sk_break','sk_sail']),old=window.CINE_POSE;
window.CINE_POSE=(I,S,t,a,m)=>{if(!ID.has(m.id))return old?old(I,S,t,a,m):false;const has=m._hs||(m._hs=new Set(m.parts.map(p=>p.n)));
 const fr=(n,N,s)=>{const f=Math.floor(t*s)%N;for(let i=0;i<N;i++)S(n+i,NO,NO,i===f?ON:OF);},
  hang=(lx,lz)=>{/* vines and lamps hang by their own weight: they lag behind and swing */for(let i=0;i<4;i++){if(has.has('v'+i))S('v'+i,[-lx+sn(t*1.1+i*2)*.12,0,-lz+sn(t*.9+i*1.6)*.14]);if(has.has('l'+i))S('l'+i,[-lx+sn(t*1.9+i)*.05,0,-lz+sn(t*1.7+i*2)*.06]);}},
  clouds=sp=>{for(let i=0;i<3;i++)if(has.has('c'+i)){const w=130,x=((t*sp*(1+i*.3)+i*47)%w+w)%w-w/2;S('c'+i,NO,[x*-1,sn(t*.5+i)*2,0],[1,1,1].map(()=>cl(1.25-Math.abs(x)/(w/2)*1.2,.001,1)));}};
 if(!I.ig)S('root',NO,[0,88,0]);// in the viewer they hover over the floor
 // in the game the rules give height and lean (I.ly, I.tx, I.tz); in the viewer they move by themselves
 for(let i=0;i<4;i++)if(has.has('tq'+i))S('tq'+i,[sn(t*1.2+i*1.9)*.018,0,sn(t*.95+i*2.3)*.03]);
 if(m.id==='sk_temple'){const lx=I.tx??sn(t*.5)*.03,lz=I.tz??sn(t*.37+1)*.045,y=I.ig?0:sn(t*.6)*3;S('b',[lx,0,lz],[0,y,0]);S('tr',[sn(t*1.3)*.02,0,sn(t*1.1)*.035]);fr('w',6,11);hang(lx,lz);clouds(15);
  for(let i=0;i<3;i++){const w=t*(.42+i*.05)+i*2.1,r=50+i*7,fl=sn(t*9+i*2)*(sn(t*.8+i)>-.2?.75:.12);S('u'+i,[0,-w+PI,.3],[cs(w)*r,26+i*8+sn(w*2)*5,sn(w)*r]);S('u'+i+'R',[0,0,fl]);S('u'+i+'L',[0,0,-fl]);}return true;}
 if(m.id==='sk_tip'){// the ball is a real weight: it rolls where it is steep, and the island follows it slowly
  let Q=I.Q;if(!Q||t<Q.t||t-Q.t>1)Q=I.Q={t:t-.001,x:-20,v:0,a:.1,w:0,r:0};while(Q.t<t-1e-4){const d=Math.min(1/60,t-Q.t);Q.t+=d;/* somebody walks from end to end */const who=I.ig?(I.load||0):sn(Q.t*.55)*46,M0=(Q.x*1+who*1.7)*.0042;Q.w+=((cl(M0,-.3,.3)-Q.a)*2.2-Q.w*1.5)*d;Q.a+=Q.w*d;Q.v+=(sn(Q.a)*95-Q.v*.7)*d;Q.x+=Q.v*d;if(Math.abs(Q.x)>38){Q.x=Math.sign(Q.x)*38;if(Math.abs(Q.v)>8)Q.w+=Math.sign(Q.v)*.05;Q.v*=-.28;}}
  const lz=-Q.a;S('b',[sn(t*.7)*.012,0,lz],[0,I.ig?0:sn(t*.6)*1.6,0]);S('ba',[0,0,-Q.x/7.6],[Q.x,0,0]);hang(sn(t*.7)*.012,lz-Q.w*.35);clouds(9);return true;}
 if(m.id==='sk_break'){const T=I.bk??(a==='Break'?t%13:-1),ord=[6,3,0,1,7,2,5,4];
  for(let i=0;i<NB;i++){const k=ord.indexOf(i),t0=1+k*.85,h=T-t0,bob=sn(t*.8+i*1.3)*.5;let r=[0,0,0],p=[0,bob,0],s=ON,sp=OF,ps=[0,0,0];
   if(h>-.9&&h<0){const q=(h+.9)/.9;r=[sn(t*41+i)*.022*q,0,sn(t*37+i*2)*.026*q];p=[sn(t*53)*.5*q,bob-q*1.2,0];}
   if(h>=0){const d=i%2?1:-1,f=Math.max(0,h-.12);p=[PC[i][0]*.10*f,bob-1.2-62*f*f,PC[i][1]*.10*f];r=[PC[i][1]*.012*f*f,0,-PC[i][0]*.014*f*f+d*.06*f];if(h>2.2)s=OF;if(h<1.1){sp=[1+h*.5,1+h*.5,1+h*.5];ps=[0,10*h-38*h*h,0];}}
   if(T>10.4){/* the viewer puts it together again: the pieces float back up from below */const q=ez((T-10.4-k*.12)/1.5);s=q>0?ON:OF;p=[0,-90*(1-q)+bob,0];r=[0,(1-q)*.6,0];sp=OF;}
   S('b'+i,r,p,s);S('s'+i,NO,ps,sp);}
  S('fl',[0,sn(t*3)*.35,sn(t*2)*.08]);S('l0',[sn(t*1.9)*.08,0,sn(t*1.6)*.1]);clouds(9);return true;}
 if(m.id==='sk_sail'){const T=a==='Dock'?t%9:-1,u=T<0?1:cl(T/5),e=1-Math.pow(1-u,3),hit=T>4.1?Math.exp(-(T-4.1)*1.5)*sn((T-4.1)*5):0,lx=I.tx??sn(t*.5)*.025,lz=I.tz??(sn(t*.4)*.035-(T<0?0:(1-e)*.1)+hit*.05);
  S('b',[lx,0,lz],[T<0?0:-95*(1-e)+hit*2.4,(I.ig?0:sn(t*.6)*2.4)+(T<0?0:26*(1-e)),0]);S('mi',[0,0,t*1.15]);for(let i=0;i<4;i++)S('f'+i,[0,sn(t*5.2-i*1.1)*(.16+i*.07),0]);hang(lx,lz);clouds(T>=0&&T<4?34:13);
  for(let i=0;i<3;i++){const q=((t*.3+i/3)%1);S('sm'+i,NO,[-q*13,q*17,0],q>.94?OF:ON);}return true;}
 return true;};
})();
