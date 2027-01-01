/* ---------- special enemies of a world: versions of the universal enemies ----------
   Owner's rules: every one starts from a blank page (own anatomy, posture, face and movement: never a shared body, face or pose), "different shape but still the same feeling".
   They behave like the original in the game. Crystal Hollows: living flesh, dark as stone, that crystals are taking over; sharp and spiky; one bright colour each; they burst into shards when beaten. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
window.variantModelsG=function*(A){const {V,put,get,box,part,model,reg}=A;
 const pt=(v,x,y,z,f,g,q)=>{const c=typeof f==='function'?f(Math.round(x),Math.round(y),Math.round(z),q):f;if(c==null)return;if(Array.isArray(c))put(v,x,y,z,c[0],c[1]);else put(v,x,y,z,c,g);};
 const el=(v,cx,cy,cz,rx,ry,rz,f,g)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)pt(v,x,y,z,f,g,q);}};
 const horn=(v,a,b,c,r0,r1,f,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.6)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.45,r0+(r1-r0)*t);el(v,p(0),p(1),p(2),r,r,r,typeof f==='function'?(x,y,z)=>f(x,y,z,t):f,g);}};
 const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],seg=(v,a,b,r0,r1,f,g)=>horn(v,a,mid(a,b),b,r0,r1,f,g);
 // soft body out of merged balls [x,y,z,r]
 const flesh=(v,B,f,y0=0)=>{for(let z=v.z0;z<v.z0+v.d;z++)for(let y=Math.max(y0,v.y0);y<v.y0+v.h;y++)for(let x=v.x0;x<v.x0+v.w;x++){let s=0;for(const [a,b,c,r] of B)s+=(r*r/((x-a)**2+(y-b)**2+(z-c)**2+.01))**1.5;if(s>=1)pt(v,x,y,z,f,0,s);}};
 // a six-sided crystal: each side has one tone, the root is dark, the bevelled tip burns
 const xt=(v,p,d,L,w,C,o={})=>{const n=Math.hypot(...d),D=d.map(k=>k/n),fl=o.flat||1,ref=fl<1?[0,1,0]:Math.abs(D[1])>.93?[1,0,0]:[0,1,0];let W=ref.map((k,i)=>k-D[i]*(ref[0]*D[0]+ref[1]*D[1]+ref[2]*D[2]));const wl=Math.hypot(...W)||1;W=W.map(k=>k/wl);const U=[D[1]*W[2]-D[2]*W[1],D[2]*W[0]-D[0]*W[2],D[0]*W[1]-D[1]*W[0]],q0=-(o.root??1),e=w+1,E=[0,1,2].map(i=>[Math.floor(Math.min(p[i]+D[i]*q0,p[i]+D[i]*L)-e),Math.ceil(Math.max(p[i]+D[i]*q0,p[i]+D[i]*L)+e)]);
  for(let z=E[2][0];z<=E[2][1];z++)for(let y=E[1][0];y<=E[1][1];y++)for(let x=E[0][0];x<=E[0][1];x++){const r=[x-p[0],y-p[1],z-p[2]],q=r[0]*D[0]+r[1]*D[1]+r[2]*D[2];if(q<q0||q>L)continue;const a=r[0]*U[0]+r[1]*U[1]+r[2]*U[2],b=(r[0]*W[0]+r[1]*W[1]+r[2]*W[2])/fl,t=q/L,R=Math.max(fl<1?.85:.52,w*(t<.64?.85+t*.23:Math.max(0,1-(t-.64)/.36)));
   if(Math.max(Math.abs(a)*.87+Math.abs(b)*.5,Math.abs(b)*(fl<1?fl*1.2:1))>R*.95)continue;const k=Math.floor((Math.atan2(b,a)+PI)/1.0473)%6,tip=L-q<1.1,c=t<.08?0:[1,1,2,3,3,2][k]-(t<.3&&k%2?1:0);put(v,x,y,z,tip?C[4]:t>.64&&k>1&&k<5?C[3]:C[Math.max(0,Math.min(3,c))],tip||t>.8&&k===3?1:0);}};
 const P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o});
 const burstParts=(C,n,y)=>{const o=[];for(let i=0;i<n;i++){const v=V(-5,Math.floor(y)-6,-5,5,Math.ceil(y)+6,5),a=i*2.4;xt(v,[0,y-2.5,0],[cs(a)*.5,1,sn(a)*.5],3.6+hx(i,3)%4,.8+(hx(i,5)%5)*.14,C);o.push(P('x'+i,v,[0,y,0],-1,{noise:0}));}return o;};
 const VIEW=typeof document!=='undefined'&&document.documentElement.dataset.app==='viewer',mk=(id,name,h,parts,C,by,info,lights,anims)=>{const m=reg(id,model(name,'mobv',h,VIEW?[...parts,...burstParts(C,14,by)]:parts,{cat:'Enemy variants',info,anims,lights}));if(!VIEW)reg('shat_'+id,model(name+' shards','mobv',h,burstParts(C,14,by),{}));return m;};
 const GR=['#0c3018','#1c7a30','#35c040','#7af05a','#e4ffb0'],OR=['#4e1a08','#a83c0e','#f06a14','#ffa23a','#fff0c0'],VI=['#1c0a48','#4c16b4','#8234ff','#b684ff','#f2e6ff'],YE=['#4e3a06','#a07a0c','#f0b814','#ffe050','#fffbd0'];

 /* SLIME: a black, tar-like lump speared by its own crystals. It hangs crooked on them, one eye swollen, one squeezed shut, mouth torn sideways */
 {const b=V(-14,-1,-13,14,15,14),up=V(-13,1,-12,14,17,13),c=V(-14,2,-17,20,30,12),st=V(-13,0,-12,18,22,12),e=V(-9,3,2,9,14,15),lid=V(-9,3,2,9,15,15);
  const TAR=(x,y,z,s)=>{const w=sn(x*.5+sn(y*.6)*1.3)+sn(z*.45+y*.35),h=hx(x,y,z)%100;return y===0?'#15121f':w>1.35?'#4c4664':w>.7?'#3a3550':w<-1.2?'#1b1728':h<5?'#5c5678':'#2a2539';};
  flesh(b,[[0,2.6,0,5.4],[5.6,1.8,2,3.6],[-6,1.6,1.6,3.4],[3.6,.4,6.6,2.2],[-4.6,.3,7,1.9],[8.6,.2,-3,2.4],[-8.8,.2,-2.6,2.2],[-3,.4,-8,2.8],[3.4,1,-6.6,3]],TAR);
  flesh(up,[[-2.4,8,0,4.6],[2.6,6.4,1.4,4],[-.2,5.4,4.8,4.2],[-4.6,5.4,3,3.4],[3.8,5,4,3],[4.6,4.2,-2,3],[-3.4,11,-1.4,2.4]],TAR,2);
  // front surface of the lump
  const fz=(x,y)=>{for(let z=13;z>-4;z--)if(get(up,x,y,z)||get(b,x,y,z))return z;return 4;};
  // mouth: a torn, slanting gap full of shards that grew into teeth
  for(let x=-7;x<=7;x++){const m=3.6+x*.24+sn(x*.9)*.4,hh=1.5+sn((x+7)/14*PI)*1.2;for(let y=Math.round(m-hh);y<=Math.round(m+hh*.55);y++){const z=fz(x,y);for(const v of [b,up]){for(let k=-1;k<3;k++)put(v,x,y,z-k,null);if(get(v,x,y,z-4)||get(v,x,y,z-3))put(v,x,y,z-3,'#0a2412');}put(up,x,y,z-3,y<m-hh*.4?'#1c7a30':'#07100a');}}
  for(const [x,L,s,k] of [[-6,2,-1,0],[-4,3,-1,1],[-2,2,1,1],[0,3,-1,0],[2,2,1,1],[3,3,-1,1],[6,3,-1,0]]){const m=3.6+x*.24,hh=1.5+sn((x+7)/14*PI)*1.2,y0=s<0?m+hh*.6:m-hh,z=fz(x,Math.round(y0+(s<0?1.4:-1.4)));for(let q=0;q<=L;q++){put(up,x,y0+s*q,z-(q>1?0:.4),k?(q===L?'#ffffff':'#d8d0b8'):q>=L-1?GR[4]:GR[3],k?0:q>=L-1?1:0);}}
  // eyes: the swollen one stares, the other is squeezed under the crystal
  const z1=fz(-4,8);el(e,-3.6,9,z1,3.4,3.4,2.6,'#15121f');for(let y=6;y<=12;y++)for(let x=-7;x<=0;x++){const d=Math.hypot(x+3.6,y-9);if(d>3.1)continue;const zz=Math.round(z1+2.7*Math.sqrt(Math.max(0,1-(d/3.5)**2)));for(let k=0;k<2;k++)put(e,x,y,zz-k,d>2.5?'#14401f':Math.abs(x+3.4)<.7&&Math.abs(y-9)<2?'#07100a':d<1.7?'#a8ff6a':'#46d84a',d<=2.5&&!(Math.abs(x+3.4)<.7&&Math.abs(y-9)<2)?1:0);}put(e,-5,10,z1+3,'#ffffff',1);el(lid,-3.6,9.2,z1,3.9,3.8,3.1,(x,y,z)=>y>10.4-(x+3.6)*.3?(hx(x,y,z)%4?'#3a3550':'#4c4664'):null);
  const z2=Math.max(6,fz(4,8));el(e,3.8,8,z2-.6,2.6,2,1.8,'#15121f');for(let x=2;x<=5;x++){put(e,x,7+(x-2)*.45,z2+1,x===2?'#35c040':'#a8ff6a',1);}for(let x=1;x<=6;x++){put(lid,x,8.2+(x-2)*.45,z2+2,'#4c4664');put(lid,x,9.2+(x-2)*.45,z2+1,'#3a3550');}
  // crystals: a great one right through the back, others where they please, one props it up like a crutch
  xt(c,[3,6,-2],[.62,1,-.42],20,2.9,GR,{root:3});xt(c,[-1,9,-3],[-.12,1,-.6],13,2,GR,{root:3});xt(c,[6,5,0],[1,.75,.25],9.5,1.7,GR,{root:2});xt(c,[-5,8,-3],[-.9,1,-.5],8.5,1.6,GR,{root:2});xt(c,[1,4,-6],[.2,.55,-1],9,1.9,GR,{root:2});
  for(const [p,d,L,w] of [[[7,9,-4],[1,.5,-.2],4.5,.8],[[0,11,-1],[.5,1,.5],4,.8],[[-7,6,0],[-1,.35,.3],4.5,.9],[[5,8,3],[.6,.9,.6],4,.8]])xt(c,p,d,L,w,GR);xt(b,[8,4,3],[.55,-.75,.5],5,1.2,GR);xt(b,[-8,3,-4],[-.8,.5,-.6],5.5,1.2,GR);
  // skin torn open round the crystals, tar still stretched between them
  for(const [x,y,z,r] of [[4,8,-3,3.4],[-1.4,11.4,-4,2.6],[-6,9,-3.6,2.2]])for(let i=0;i<22;i++){const a=i/22*6.283;el(st,x+cs(a)*r,y+sn(a*3)*.6,z+sn(a)*r,.9,1,.9,i%3?'#4c4664':'#1c7a30');}
  for(const [a,m,c2] of [[[8,15,-6],[4,11,-4],[-2,17,-8]],[[10,19,-8],[9,11,-5],[7,7,-2]],[[-2,18,-8],[-5,12,-6],[-8,12,-6]],[[11,10,2],[9,5,3],[7,3,5]]])horn(st,a,m,c2,.8,.8,(x,y,z,t)=>t<.12||t>.88?'#4c4664':'#2a2539');
  mk('slime_crystal','Speared slime',26,[P('low',b),P('up',up,[0,3,0],0),P('eye',e,[0,8,6],'up',{noise:0}),P('lid',lid,[0,12,6],'up'),P('cr',c,[1,6,-3],'up',{noise:.01}),P('goo',st,[1,6,-3],'up')],GR,8,
   'Slime of the Crystal Hollows · its jelly has gone black as stone and crystals have grown right through it. It hangs crooked on them and drags their weight along',[[9,20,-8,'#6aff4a',26,4],[-4,8,9,'#7af05a',10,2]],['Idle','Move','Attack','Hurt','Shatter']);}yield;

 /* BAT: flies flat like a real one. What was wing skin has turned into fans of crystal blades, only the arms and a last rag of leather are left; a sail of crystals on its spine */
 {const FU=(x,y,z,s)=>{const k=(z*2+Math.round(sn(x*1.7)*1.4)+80)%5;return y<8?(k?'#4a3c4e':'#584860'):k===0?'#4a4058':k<3?'#2c2638':'#363044';},b=V(-7,1,-14,7,16,10),hd=V(-8,3,4,8,22,20),jw=V(-4,3,7,4,10,18),sp=V(-4,7,-16,4,26,8),ft=V(-6,0,-20,6,9,-5);
  flesh(b,[[0,9,3.4,3.7],[0,8.4,-.6,3.2],[0,8.2,-4.6,2.5],[0,8,-8,1.7],[-2.2,9.6,3,2],[2.2,9.6,3,2]],FU);for(let i=0;i<40;i++){const a=i/40*6.283,r=4+hx(i,1)%2*.6;for(let q=0;q<3;q++)put(b,sn(a)*(r+q*.25),9.4+cs(a)*(r*.9),6.4-q*1.2,q===0?'#6a5c7c':q===1?'#544862':'#443a52');}
  // head: blunt muzzle, leaf nose, one long ear, the other one a spike of crystal
  el(hd,0,10.4,9.4,3.2,3,3.2,FU);el(hd,0,9.4,12.4,2.1,1.7,2,(x,y,z)=>hx(x,y,z)%4?'#4a4058':'#584c66');for(const [x,y,z] of [[0,10.4,14.4],[0,11.4,14],[-1,10,14.4],[1,10,14.4],[0,12.4,13]])put(hd,x,y,z,'#8a4a5c');put(hd,-1,9,14.6,'#1a0e14');put(hd,1,9,14.6,'#1a0e14');for(const s of [-1,1]){for(const [x,y,z] of [[2.6,11,11],[2.8,11,10.2],[2,11.6,11.4]])put(hd,s*x,y,z,z>11?'#ffffff':VI[2],1);put(hd,s*2,12.6,11.4,'#1b1626');put(hd,s*3,12,11,'#1b1626');for(let q=0;q<3;q++)put(hd,s*1.4,8-q*.9,13.4,q>1?'#ffffff':'#e8dcc8');}
  for(let k=0;k<=11;k++){const t=k/11,w=2.5*sn(Math.min(1,.28+t*.82)*PI)**.8+.35,cz=8.6-t*5;for(const s of [-1,1])for(let d=-w;d<=w;d+=.6){put(hd,s*(2.2+t*3.2+d),12.4+k*.72,cz,'#2c2638');if(Math.abs(d)<w-.8&&k<10)put(hd,s*(2.2+t*3.2+d),12.4+k*.72,cz+1,k%3?'#7a4452':'#643846');}}
  for(const s of [-1,1])xt(hd,[s*2.6,12,7],[s*.9,1,-.75],7,1.1,VI,{root:2});xt(hd,[0,12.6,8],[0,1,-.5],4.5,1,VI,{root:2});
  el(jw,0,7.8,11.2,1.8,1,2.8,(x,y,z)=>hx(x,y,z)%4?'#3a3246':'#4a4058');for(let z=10;z<=13;z++)put(jw,0,8.6,z,'#a83248');for(const s of [-1,1])for(let q=0;q<2;q++)put(jw,s*1.2,8.8+q,13.2,q?'#ffffff':'#e8dcc8');
  // the sail
  for(const [z,L,w,dx] of [[5,5,.9,0],[3,8,1.2,0],[.6,10.5,1.4,0],[-2,9.5,1.3,0],[-4.6,7.5,1.1,0],[-7,5.5,.95,0],[-9,4,.8,0]])xt(sp,[0,11-Math.max(0,-z)*.22,z],[dx,1,-.55],L,w,VI,{flat:.75,root:2});
  for(const s of [-1,1]){seg(ft,[s*1.6,7.6,-7],[s*2.2,6.6,-11],1,.7,'#363044');for(const d of [-1,0,1])horn(ft,[s*2.2,6.6,-11],[s*2.2+d,6.6,-13],[s*2.2+d*1.4,5,-13.6],.55,.45,'#c8b8a8');}for(let k=0;k<6;k++)for(let x=-2+k*.3;x<=2-k*.3;x++)put(ft,x,7.8,-9-k,'#3e2c3c');
  // wings lie flat (x outwards, z forwards)
  const pip=(Q,x,y)=>{let c=false;for(let i=0,j=Q.length-1;i<Q.length;j=i++){const [xi,yi]=Q[i],[xj,yj]=Q[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;},Y=10,sh=[2.4,5],elb=[8.6,1.6],wr=[15,7];
  const skin=(v,s,Q,f)=>{for(let x=0;x<=34;x++)for(let z=-18;z<=14;z++)if(pip(Q,x+.02,z+.02)){const c=f(x,z);if(c)put(v,s*x,Y,z,c);}},bone=(v,s,a,c,r0,r1,col)=>seg(v,[s*a[0],Y,a[1]],[s*c[0],Y,c[1]],r0,r1,col),LE=(x,z)=>{const f=Math.abs(sn(x*.5+z*.32));return f<.12?'#96506a':hx(x>>1,z>>1,2)%7===0?'#74405a':'#64364e';},BO=(x,y,z)=>hx(x,y,z)%3?'#5a4e6c':'#4a4058';
  // copy the right half onto the left, so both sides are the same to the last voxel
  const twin=(a,c)=>{for(let z=a.z0;z<a.z0+a.d;z++)for(let y=a.y0;y<a.y0+a.h;y++)for(let x=1;x<=38;x++){const k=get(a,x,y,z);if(k==null||k===0)put(c,-x,y,z,null);else if(typeof k==='number')put(c,-x,y,z,'#'+(k&0xffffff).toString(16).padStart(6,'0'),k>>24&1);else put(c,-x,y,z,k);}return c;};for(const v of [b,hd,jw,sp,ft])twin(v,v);
  const wing=s=>{const c1=V(s<0?-18:0,4,-18,s<0?0:18,17,12),c2=V(s<0?-38:11,4,-22,s<0?-11:38,18,17);skin(c1,s,[sh,elb,wr,[12.6,1],[10,-3],[7.4,-1.6],[5,-7],[1.6,-9]],LE);bone(c1,s,sh,elb,1.4,1.2,BO);bone(c1,s,elb,wr,1.3,1.4,BO);
   for(const [x,z,L,dx,w] of [[6.4,2.4,9,-.14,1.2],[9,2.6,11,0,1.4],[11.6,4.4,12.5,.12,1.5],[14,6.4,13,.26,1.5]])xt(c1,[s*x,Y,z],[s*dx,-.04,-1],L,w,VI,{flat:.42,root:1.5});
   for(const [dx,dz,L,w] of [[.45,-1,14.5,1.7],[.85,-.85,16.5,1.8],[1.1,-.42,18,1.8],[1.15,-.02,17,1.7],[1,.42,11,1.4]])xt(c2,[s*15,Y,7],[s*dx,-.02,dz],L,w,VI,{flat:.42,root:1});for(const [x,z] of [[15,7],[16,6]])el(c2,s*x,Y,z,1.9,1.6,1.9,BO);xt(c2,[s*15,Y+1,7],[s*.25,1,.1],5.5,1.1,VI,{root:1.5});horn(c2,[s*15,Y,8],[s*15.4,Y+1,10.6],[s*17,Y,12.4],.9,.7,'#c8b8a8');return [c1,c2];},[q1,q2]=wing(1),l1=twin(q1,V(-18,4,-18,0,17,12)),l2=twin(q2,V(-38,4,-22,-11,18,17));
  mk('bat_crystal','Bladewing bat',26,[P('body',b,[0,9,0]),P('head',hd,[0,10,6],0),P('jaw',jw,[0,8.6,9],1),P('sail',sp,[0,9,-1],0,{noise:.01}),P('ft',ft,[0,7.6,-7],0),P('wr',q1,[2.4,Y,3],0,{noise:.02}),P('wr2',q2,[15,Y,6],5,{noise:.02}),P('wl',l1,[-2.4,Y,3],0,{noise:.02}),P('wl2',l2,[-15,Y,6],7,{noise:.02})],VI,9,
   'Bat of the Crystal Hollows · its wings have turned into fans of crystal blades. They are heavy: it beats hard, sinks, and beats again',[[0,19,0,'#9a4aff',26,3],[0,11,13,'#c89aff',10,1],[-26,10,2,'#8a3cff',24,8],[26,10,2,'#8a3cff',24,6]],['Idle','Move','Attack','Hurt','Shatter']);}yield;

 /* BURR: a seed husk split open by what grows in it. It stalks about on long spikes and folds them in to roll */
 {const CY=11,HU=(x,y,z)=>{const a=Math.atan2(z,x),k=((a+PI)/6.283*7+sn(y*.55)*.35)%1;return k<.09?'#1a1520':k<.2?'#5e5466':hx(x,y>>1,z)%5===0?'#2e2836':(y+Math.floor(k*5))%3===0?'#4c4354':'#3c3544';},b=V(-9,3,-9,9,20,10),s=V(-15,-3,-15,15,27,13),e=V(-6,6,3,6,16,10),lid=V(-6,6,3,6,17,11);
  for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const r=Math.hypot(x*1.02,y*.94,z),a=Math.atan2(z,x),k=((a+PI)/6.283*7+sn((y+CY)*.55)*.35)%1,cut=k<.12&&y>-3;if(r>(cut?5.2:6.3))continue;put(b,x,CY+y,z,cut&&r>4.2?OR[2]:r>5.2?HU(x,CY+y,z):'#a83c0e',cut&&r>4.2?1:0);}
  // face in the front segment: two round, wide-awake eyes close together and a pouting lip with two teeth
  for(let y=-5;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x/4.6,(y+.4)/5)<1)for(let z=7;z>4;z--)put(b,x,CY+y,z,z>6?null:z===6?(hx(x,y,3)%4?'#4c4354':'#5a5064'):'#3c3544');
  for(const q of [-1,1]){const cx=q*2.1,r=q<0?2.1:1.7,cy=CY+1.6+(q<0?0:.5);el(e,cx,cy,6.3,r,r,1.2,(x,y,z)=>{const d=Math.hypot(x-cx,y-cy);return d<.75?'#1a1014':d<1.5?['#ffa23a',1]:'#5e2408';});put(e,cx-.6,cy+1,7.6,'#ffffff',1);for(let x=-2;x<=2;x++)put(lid,cx+x*.9,cy+r+.4-(q*x)*-.25,7.4,'#241e2c');}
  for(let x=-3;x<=3;x++){put(b,x,CY-2,7,'#1a1014');put(b,x,CY-3,7,x%3===0?'#1a1014':'#7a3a20');put(b,x,CY-4,7-(Math.abs(x)>2?1:0),'#6a5c72');}for(const x of [-2,1]){put(b,x,CY-3,8,'#e8dcc0');put(b,x,CY-2,8,'#ffffff');}
  // spikes: big and small, thickest on one shoulder; none in front of the face
  for(let i=0;i<34;i++){const u=1-2*(i+.5)/34,a=i*2.4,r=Math.sqrt(1-u*u),d=[cs(a)*r,u,sn(a)*r];if(d[2]>.5&&d[1]<.72&&Math.abs(d[0])<.86||u<-.55)continue;const big=Math.max(0,d[0]*-.55+d[1]*.6-d[2]*.45),L=2.6+big*8+(hx(i,4)%3)*.7;xt(s,[d[0]*5.4,CY+d[1]*5.4,d[2]*5.4],[d[0],d[1]+.12,d[2]],L,.75+big*1.15,OR,{root:1});}
  xt(s,[-2,CY+4,4],[-.5,.75,.55],4.6,1,OR);xt(s,[2.4,CY+4.4,4],[.45,.9,.4],3.6,.9,OR);
  // walking spikes: thigh of flesh, shin of crystal
  const lg=[];[[.45],[2.7],[3.6],[4.6],[5.6]].forEach(([a],i)=>{const v=V(-15,-2,-15,15,13,15),k=[cs(a)*5,CY-4.4,sn(a)*5],n=[cs(a)*9.4,CY-1.6-(i%2)*.8,sn(a)*9.4],f=[cs(a)*11.6,0,sn(a)*11.6];seg(v,k,n,1.3,.9,(x,y,z)=>hx(x,y,z)%3?'#4c4354':'#5e5466');el(v,...n,1.3,1.3,1.3,'#5e5466');xt(v,n,[f[0]-n[0],f[1]-n[1],f[2]-n[2]],Math.hypot(f[0]-n[0],f[1]-n[1],f[2]-n[2])+.4,1.05,OR);lg.push(P('l'+i,v,k,-1));});
  mk('burr_crystal','Splithusk burr',26,[P('body',b,[0,CY,0]),P('sp',s,[0,CY,0],0,{noise:.01}),P('eye',e,[0,CY,5],0,{noise:0}),P('lid',lid,[0,CY+4,6],0),...lg],OR,CY,
   'Spiky Burr of the Crystal Hollows · a seed husk split open by the crystals growing in it. It stalks about on five long spikes and folds them in to roll',[[-5,18,-4,'#ff8a2a',24,1],[0,12,9,'#ffa23a',10,2]],['Idle','Walk','Move','Attack','Hurt','Shatter']);}yield;

 /* BEETLE: a broad stone scarab, the same on both sides. The split shell can no longer close over the swollen, glowing belly; both jaws have grown into branching antlers.
    One half is built (x >= 0) and mirrored, so nothing can sit crooked */
 {const ST=(x,y,z)=>{x=Math.abs(x);const h=hx(x,y>>1,z)%100,r=(z+40)%4===0;return r?'#1c1a28':h<12?'#5a5672':h<50?'#35324a':'#2a283c';},b=V(-13,0,-14,13,14,11),bl=V(-8,0,-16,8,15,3),h=V(-11,0,4,11,14,20),lg=[],sh=[],J=[];
  const sides=(v,f)=>{const t=V(-22,-4,-24,22,34,34);f(t);for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=0;x<=22;x++){const c=get(t,x,y,z);if(c==null||c===0)continue;const k=typeof c==='number'?['#'+(c&0xffffff).toString(16).padStart(6,'0'),c>>24&1]:[c,0];for(const [q,w] of v)put(w,q*x,y,z,k[0],k[1]);}};
  sides([[1,b],[-1,b]],t=>{for(let z=0;z<=8;z++)for(let x=0;x<=9;x++){const w=8.6-(z>5?(z-5)*1.3:0)-(z<2?(2-z)*.5:0);if(x>w)continue;const top=7.4-(x/w)**2*3.2-(z>5?(z-5)*.7:0);for(let y=3;y<=top;y++)put(t,x,y,z,y>top-1?(x>w-1.2||z===8?'#5a5672':x<1?'#1c1a28':ST(x,y,z)):'#221f30');}for(let z=-12;z<=0;z++)for(let x=0;x<=5;x++)if(Math.hypot(x/5.6,(z+5)/8)<1)for(let y=2;y<=3;y++)put(t,x,y,z,(z+20)%3===0?'#1c1a28':'#35324a');
   xt(t,[7,5,3],[1,.35,.35],5.5,1.1,YE,{root:2});xt(t,[3,6.4,3],[.3,1,-.1],3.6,1,YE,{root:2});});
  el(bl,0,6.2,-6,5.6,5.6,7.6,(x,y,z,q)=>{const k=(z+40)%4;return k===0?'#6a4a08':q>.8&&hx(Math.abs(x),y,z)%9===0?['#fffbd0',1]:k===2?['#ffd83a',1]:['#e8a010',y>5?1:0];});
  // wing cases, two thick, cracked along the same line, with the same three crystals
  {const L=V(-15,2,-20,2,24,3),Rr=V(-2,2,-20,15,24,3);sides([[1,Rr],[-1,L]],t=>{for(let z=-14;z<=0;z++)for(let x=1;x<=9;x++){const w=8*Math.sqrt(Math.max(0,1-((z+5)/9.6)**2));if(x>w||x<1.4+Math.max(0,-z-3)*.24)continue;const yf=q=>9.6-(q/8.6)**2*5-Math.max(0,-z-7)**1.4*.32,y=Math.round(yf(x)),y2=Math.min(y-1,Math.round(yf(x+1))),ck=Math.abs(x-4-sn(z*.8)*1.2)<.5&&z<-3;for(let k=y;k>=y2;k--)put(t,x,k,z,k===y?(ck?YE[2]:ST(x,z,1)):'#221f30',k===y&&ck?1:0);}
    for(const [x,z,Ln,w,dx,dz] of [[4,-3,8,1.6,.5,-.3],[5,-7,10,1.8,.55,-.6],[3.6,-10,6.5,1.3,.3,-.9],[6.4,-5,5,1.1,1,-.1]])xt(t,[x,6.8,z],[dx,1,dz],Ln,w,YE,{root:1.5});});sh.push(P('shL',L,[-2.4,8,0],0),P('shR',Rr,[2.4,8,0],0));}
  sides([[1,h],[-1,h]],t=>{el(t,0,4.4,9.6,4,2.6,3,ST);el(t,0,3.6,12,2.6,1.7,1.8,(x,y,z)=>hx(Math.abs(x),y,z)%3?'#35324a':'#5a5672');el(t,3.4,5.6,10.6,1.3,1.3,1.3,YE[2],1);put(t,4,6,12,'#ffffff',1);put(t,2,4.8,13,YE[3],1);horn(t,[2,6,11],[3.6,9.6,12],[7,10.4,15],.95,.75,'#5a5672');el(t,7.4,10.4,15.6,1.1,1.1,1.1,YE[3],1);put(t,1,2,13,'#c8bca8');});
  {const L=V(-17,1,8,0,22,30),Rr=V(0,1,8,17,22,30);sides([[1,Rr],[-1,L]],t=>{seg(t,[2,4,12],[4,4.2,14.6],1.5,1.3,ST);horn(t,[4,4.2,14.4],[10,5,16],[8.6,9.4,22],1.7,1.1,(x,y,z,q)=>q<.22?ST(x,y,z):q<.42?YE[1]:YE[2]);xt(t,[8.6,9.2,21.6],[-.35,.8,.6],6,1.25,YE,{root:2});xt(t,[8.8,6.6,18.6],[1,.7,.2],5.5,1.15,YE,{root:2});xt(t,[8.4,5.4,17],[-.25,.35,1],5,1.05,YE,{root:2});});J.push(P('jawL',L,[-2,4,12],2,{noise:.01}),P('jawR',Rr,[2,4,12],2,{noise:.01}));}
  [6,1,-4].forEach((z,r)=>{const Z=r===0?1:r===2?-1:-.15,hip=[4.4,3.6,z],kn=[10.4,7+(r===1?1:0),z+Z*3],an=[13,3,z+Z*5.2],fo=[14.4,0,z+Z*6.6],W=()=>V(-18,-1,-15,18,13,16),a1=W(),a2=W(),b1=W(),b2=W();
   sides([[1,a1],[-1,a2]],t=>{seg(t,hip,kn,1.5,1.2,ST);el(t,...kn,1.6,1.6,1.6,'#5a5672');xt(t,kn,[.35,1,Z*.35],4,.95,YE,{root:1});});sides([[1,b1],[-1,b2]],t=>{seg(t,kn,an,1.2,1,ST);seg(t,an,fo,1,.7,(x,y,z)=>y<1?YE[2]:'#5a5672');});
   for(const [n,q,u,v] of [['R',1,a1,b1],['L',-1,a2,b2]])lg.push(P('l'+r+n,u,[q*hip[0],hip[1],hip[2]],0),P('l'+r+n+'b',v,[q*kn[0],kn[1],kn[2]],'l'+r+n));});
  mk('beetle_crystal','Geode scarab',22,[P('body',b,[0,4,0]),P('belly',bl,[0,5,-4],0,{noise:.01}),P('head',h,[0,4.6,7.6],0),...J,...sh,...lg],YE,6,
   'Spark Beetle of the Crystal Hollows · a stone scarab whose shell no longer closes over its glowing belly. Both jaws have grown into branching antlers',[[0,9,-6,'#ffc81a',34,1],[0,12,22,'#ffe050',18,2]],['Idle','Move','Fuse','Hurt','Shatter']);}yield;
 if(window.emberFoesG){const f=function*(){yield*window.emberFoesG(A,{pt,el,horn,seg,flesh,xt,VIEW});if(window.depthsG)yield*window.depthsG(A);};if(document.documentElement.dataset.app==='game')window.emberLater=f;/* world 7 is hidden: the game builds its creatures only when that world is loaded (levelSteps) */else yield*f();} // Emberforge Depths, js/ember_foes.js
 if(window.groveG){const f=function*(){yield*window.groveG(A);if(window.groveNatureG)yield*window.groveNatureG(A);if(window.groveFoesG)yield*window.groveFoesG(A);if(window.groveMobsG)yield*window.groveMobsG(A);if(window.groveBossG)yield*window.groveBossG(A);if(window.groveHydraG)yield*window.groveHydraG(A);if(window.groveArenaG)yield*window.groveArenaG(A);if(window.CRUMBLE)yield*CRUMBLE.build();};if(document.documentElement.dataset.app==='game')window.groveLater=f;else yield*f();} // Haunted Grove, js/grove.js (hidden, like Emberforge)
 if(window.cinemaG)yield*window.cinemaG(A); // the last enemy, meteors, the old war: js/cinema.js
 if(window.skyArmyG)yield*window.skyArmyG(A); // the Hollow Maker's army (world 9): js/sky_army.js
 if(window.skyIslesG)yield*window.skyIslesG(A); // Skyreef Isles (planned world 9, only in the viewer so far): js/sky_isles.js
 if(window.variantModels2G){const f=()=>window.variantModels2G(A,{pt,el,horn,seg,flesh,xt,VIEW});if(document.documentElement.dataset.app==='game')window.varLater=f;else yield*f();} // the other worlds, js/variants2.js
};

/* ---------- poses: every creature has its own; only the timing of the hop, the dive and the roll is that of the original ---------- */
window.VAR_POSE=(inst,S,t,a,m)=>{if(window.DEP_POSE&&DEP_POSE(inst,S,t,a,m))return;if(window.EMBER_POSE&&EMBER_POSE(inst,S,t,a,m))return;if(window.VAR_POSE2&&VAR_POSE2(inst,S,t,a,m))return;const ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},Z=[.001,.001,.001],hu=a==='Hurt'?sn((t%1)*PI):0;if(hu)inst.tint=[1,1,1,hu*.7];
 const N=14;let fly=-1;if(a==='Shatter'){const T=t%2.6;fly=m.id.startsWith('shat_')?t:T<.42?-.5:T-.42;}
 if(m.id.startsWith('shat_')||a==='Shatter'||document.documentElement.dataset.app==='viewer')for(let i=0;i<N;i++){if(fly<0){S('x'+i,[0,0,0],[0,0,0],Z);continue;}const A=i*2.4+.4,v=16+hx(i,7)%16,u=16+hx(i,8)%22,y=u*fly-34*fly*fly,k=fly>1.5?Math.max(.001,1-(fly-1.5)*2):1,g=y<-6?-6:y;S('x'+i,g<=-6?[A,A*2,1.4]:[fly*(3+i%4),fly*(2+i%3),A],[cs(A)*v*Math.min(fly,1.15),g,sn(A)*v*Math.min(fly,1.15)],[k*1.25,k*1.25,k*1.25]);}
 if(fly>=0){for(const p of m.parts)if(p.par===-1&&p.n[0]!=='x')S(p.n,[0,0,0],[0,0,0],Z);return;}
 const swell=a==='Shatter'?(t%2.6)/.42:0,sw=1+swell*swell*.22,jit=swell*sn(t*70)*.05;if(swell)inst.tint=[1,1,.9,swell*swell*.85];
 if(m.id==='slime_crystal'){const D=a==='Move'?1:1.4,p=(t%D)/D,mv=a==='Move'||a==='Attack';let y=0,sq=1,ln=0,dr=0,z=0;
  if(mv){const H=a==='Move'?9:15;if(p<.25){const q=ez(p/.25);sq=1-q*.3;ln=-q*.16;dr=-q*.16;}else if(p<.75){const q=(p-.25)/.5;y=sn(q*PI)*H;sq=1.28-q*.34;ln=.22-q*.3;dr=-.34+q*.5;}else{const q=(p-.75)/.25;sq=1-sn(q*PI)*.36;ln=-.08*(1-q);dr=.42*Math.exp(-q*3)*cs(q*8);}if(a==='Attack'){z=sn(p*PI)*8;ln*=1.8;}}
  else{sq=1+sn(t*1.7)*.05;ln=sn(t*.85)*.05;dr=sn(t*.85-.9)*.06;}
  sq*=1-hu*.3;const iv=1/Math.sqrt(sq);S('low',[0,0,0],[0,y,z-hu*2],[iv*sw,sq*sw,iv*sw]);S('up',[ln+jit,sn(t*.6)*.06,sn(t*1.1)*.05+(mv?sn(p*PI*2)*.12:0)],[0,(sq-1)*2,0],[1,1+(mv?0:sn(t*1.7-.6)*.03),1]);S('cr',[dr-hu*.3,0,-dr*.5+sn(t*.85-.5)*.03]);S('goo',[dr*.55-hu*.15,0,-dr*.25]);
  const bl=(t%4.1)>3.9?1:0,lo=sn(t*.7)>.2?.5:-.4;S('eye',[0,0,0],[0,0,0],[1+hu*.2,1+hu*.2,1]);S('lid',[0,0,0],[0,-bl*3.2-(mv?.6:0)+hu*1.2,bl*.3],[1,1+bl*.5,1]);return;}
 if(m.id==='bat_crystal'){// two heavy fans of blades: a hard, quick beat down that lifts the whole body, then a slow haul upwards while it sinks; the tips trail behind
  const w=t*(a==='Attack'?13:a==='Move'?10.5:7.6),bt=q=>{const u=((q/6.283)%1+1)%1;return u<.36?1-2*ez(u/.36):-1+2*ez((u-.36)/.64);},r1=bt(w),r2=bt(w-.95),r3=bt(w-1.7),tip=sn(t*1.3)*.07;let x=0,y=6-r3*1.9+sn(t*1.1)*1,z=0,px=-.26,ry=0,rz=tip,fo=0;
  if(a==='Move'){x=sn(t*1.2)*8;z=cs(t*1.2)*4;ry=cs(t*1.2)*.6;rz+=-cs(t*1.2)*.35;px=-.06;}
  if(a==='Attack'){const p=(t%1.6)/1.6;if(p<.4){const k=ez(p/.4);y=6+k*8;z=-k*5;px=-.26-k*.5;}else if(p<.6){const q=ez((p-.4)/.2);y=14-q*13;z=-5+q*17;px=-.76+q*1.5;fo=q;}else{const q=ez((p-.6)/.4);y=1+q*5;z=12-q*12;px=.74-q;fo=1-q;}}
  S('root',[px-hu*.8+jit,ry,rz+hu*.7],[x,y-hu*3,z-hu*4],[sw,sw,sw]);const f=1-fo*.8,up=Math.max(0,cs(w-.4))*.3;
  for(const [n,q] of [['r',1],['l',-1]]){S('w'+n,[r2*.08,q*fo*.95,q*(r1*.56+.14)*f]);S('w'+n+'2',[r2*.1,q*(fo*.9+up*.5),q*(r2*.42-up)*f]);}
  S('head',[-px*.75+sn(t*1.9)*.07,sn(t*1.05)*.35*(a==='Idle'?1:.2),-rz*.7]);S('jaw',[a==='Attack'?.55*(fo+.3):Math.max(0,sn(t*2.3))**6*.5+hu*.5,0,0]);S('sail',[r1*.04,0,0]);S('ft',[.2+r2*.14+fo*.5,0,0]);return;}
 if(m.id==='burr_crystal'){const L=[.45,2.7,3.6,4.6,5.6];
  if(a==='Walk'){const w=t*9;S('body',[.08+sn(w*2)*.03,sn(w)*.07,sn(w)*.06],[0,Math.abs(sn(w))*1.1,0]);S('sp',[0,0,0],[0,0,0],[1,1,1]);S('lid',[0,0,0],[0,-.6,0]);for(let i=0;i<5;i++){const k=w+(i%2)*PI+i*.25,l=Math.max(0,cs(k));S('l'+i,[-sn(k)*.38,0,cs(L[i])*l*.25],[0,l*2.6,0]);}return;}
  if(a==='Move'||a==='Attack'){const sp=a==='Attack'?14:6,ang=t*sp,p=a==='Attack'?(t%1.6)/1.6:0,lump=Math.max(0,cs(ang-2.4))**3*2.6;S('body',[ang,0,0],[0,-1.4+lump,a==='Attack'?sn(p*PI*2)*8:0]);S('sp',[0,0,0],[0,0,0],[.94,.94,.94]);S('lid',[0,0,0],[0,-1.4,0]);for(let i=0;i<5;i++)S('l'+i,[0,0,0],[0,0,0],Z);return;}
  const c=t%5,br=c>3.6&&c<4.1?1:0,b2=sn(t*1.5);S('body',[sn(t*.9)*.05-hu*.5+jit,sn(t*.55)*.28,sn(t*1.2)*.05],[sn(t*1.2)*.5,b2*.7-(br?1.4:0)+hu*3,-hu*3],[sw,sw,sw]);const fl=1+(br?.1+sn(t*60)*.035:0)+hu*.14+b2*.012;S('sp',[0,0,0],[0,0,0],[fl,fl,fl]);
  S('eye',[0,0,0],[sn(t*1.3)>.3?.35:-.3,0,0],[1+hu*.25,1+hu*.25,1]);S('lid',[0,0,0],[0,(t%3.3)>3.15?-2.2:br?-.9:hu*.8,0]);
  for(let i=0;i<5;i++){const s=Math.max(0,sn(t*2.2-i*1.257*2))**6,A=L[i];S('l'+i,[sn(A)*-s*.35-hu*sn(A)*.3,0,cs(A)*s*.35+hu*cs(A)*.3],[0,s*1.6+b2*.12+hu*1.5,0]);}return;}
 // beetle: tripod gait, low and heavy; the belly breathes, swells and flickers while the fuse burns (inst.charge in the game)
 const c=inst.charge??(a==='Fuse'?(t%1.6)/1.6:0),mv=a==='Move'||c>0?1:0,ph=t*(c>0?24:15),bh=sn(t*2.4)*.03;
 S('body',[c*-.12-hu*.4+jit,mv*sn(ph*.5)*.05,mv*sn(ph)*.035],[c*sn(t*63)*.35,mv*Math.abs(sn(ph))*.5-.3+hu*2+c*1.1,-hu*3],[sw,sw,sw]);const g=1+c*c*.55+bh+(c>0?sn(t*(14+c*50))*.06*c:0);S('belly',[c*-.12,0,0],[0,c*1.2,0],[g,g,1+(g-1)*.7]);
 S('shL',[-c*.35-bh,-c*.35-.05,-c*.75-.06-bh*2-hu*.4]);S('shR',[-c*.35-bh,c*.35+.05,c*.75+.06+bh*2+hu*.4]);S('head',[sn(t*1.3)*.08+c*.2-hu*.3,sn(t*.8)*.22*(1-c),0]);const sn2=Math.max(0,sn(t*1.1))**8;for(const [n,q] of [['L',-1],['R',1]])S('jaw'+n,[-c*.15,q*(sn2*-.22+c*.18+sn(t*.9)*.03),0]);
 [0,1,2].forEach(r=>{for(const s of [-1,1]){const k=((r+(s>0?1:0))%2)*PI,u=sn(ph+k),l=Math.max(0,cs(ph+k)),n='l'+r+(s<0?'L':'R');S(n,[0,mv*u*.34*-s,s*(mv*l*.3+(mv?0:Math.max(0,sn(t*1.4+r*2+s))**10*.18)+c*.08+hu*.4)]);S(n+'b',[0,0,-s*(mv*l*.22+c*.1)]);}});
};
})();
