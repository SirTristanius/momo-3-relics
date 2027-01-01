/* ---------- cinema: the opening film, the meteor night in the tutorial, one-shot boss entrances, and the last enemy of the game ----------
   Owner's answers (Jan 1): ONE LONG EPIC SHOT, never a cut. Opening film = "the last battle": old heroes lose a war, one relic flies away over all worlds and lands beside the hero; 35 s the first time, then a short version.
   The last boss is hinted ONLY in the tutorial: he calls a meteor shower and only his shadow is seen; immense might. First a film (12 s), then you run to the orb (about 20 s).
   His shape is a mix: the Fallen Maker (broken crown, torn cape, relic weapons round him), the Star Eater (horns, ring of burning stones, no legs) and the Hollow King (empty armour, endless arms).
   Boss entrances: 12 s, starts on a detail, grows to the whole boss, flies back to the hero.
   Part 1 models (both pages) · part 2 poses · part 3 window.CINEMA(api): film, doom, shots (game only; momo.js hands in what it needs). */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},e5=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10);},NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001],hx=(a,b=0,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;},rn=(a,b=0,c=0)=>hx(a,b,c)%9973/9973;
const NS=14,NC=9,CAPE=[18,2,24,10,30,8,22,0,16].map(v=>v+94),SKIRT=[48,40,56,44,58,42,50],mixq=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);// stones of the ring, strips of the cape
window.cinemaG=function*(A){const k=GKIT(A),{V,put,raw,lit,box,el,horn,seg,crop,D,T,P,PAL,mk}=k,B0=[...k.B];
 /* ===== THE LAST ENEMY: an empty suit of armour as big as a mountain (second look, Jan 1: "More detail, more wrath").
    His answers: the helmet tears open into a roaring mouth, burning eyes, glowing rage cracks, PURPLE flames · forged layers, battle damage, a forge working inside his chest · four better weapons · slow and crushing.
    Purple fire = his wrath; orange = only the iron on the anvil in his chest. Every armour part n has its cracks in two pictures: n+'x' (dim) and n+'y' (raging) */
 {const DK=PAL.I,GO='A',VF=['#7c26d8',1],VW=['#c88cff',1],VD=['#4a12a0',1],VIO=['#d6a8ff','#9a46f0','#7020d0','#4c12a4','#2c0a66'],ROOM=(...b)=>{k.B=b;},
   vn=(x,y,z,s,o)=>{x/=s;y/=s;z/=s;const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),f=x-X,g=y-Y,h=z-Z,q=(a,b,c)=>rn(X+a+o*57,Y+b,Z+c),l=(a,b,t)=>a+(b-a)*t;return l(l(l(q(0,0,0),q(1,0,0),f),l(q(0,1,0),q(1,1,0),f),g),l(l(q(0,0,1),q(1,0,1),f),l(q(0,1,1),q(1,1,1),f),g),h);},
   mirr=v=>k.mir(v),
   // takes the cracks out of a finished drawing: a thin dim picture and a bright one
   crk=v=>{const a=V(v.x0,v.y0,v.z0,v.x1,v.y1,v.z1),b=V(v.x0,v.y0,v.z0,v.x1,v.y1,v.z1);let n=0;for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){if(!raw(v,x,y,z))continue;if(raw(v,x+1,y,z)&&raw(v,x-1,y,z)&&raw(v,x,y+1,z)&&raw(v,x,y-1,z)&&raw(v,x,y,z+1)&&raw(v,x,y,z-1))continue;const m=vn(x,y,z,17,2);if(m<.5)continue;const n0=vn(x,y,z,11,1),q=Math.abs(n0-.5)/Math.max(.022,Math.hypot(vn(x+1,y,z,11,1)-n0,vn(x,y+1,z,11,1)-n0,vn(x,y,z+1,11,1)-n0)),wd=Math.min(1.15,.5+(m-.5)*3);if(q<wd){put(v,x,y,z,null);put(a,x,y,z,q<wd*.45?'#4a12a0':'#2c0a66',1);put(b,x,y,z,q<wd*.45?'#d6a8ff':'#7c26d8',1);n++;}}return n?[crop(a),crop(b)]:null;},
   AR=(n,piv,par,f,o={})=>{const out=[];for(const [s,q] of o.two?[['R',1],['L',-1]]:[['',1]]){const t=V(-k.B[0],k.B[1],-k.B[3],k.B[0],k.B[2],k.B[3]);f(t,s);k.tidy(t,o.crumb||6);lit(t);const c=o.nocrack?null:crk(t),w=q<0?mirr:x=>x,pv=[q*piv[0],piv[1],piv[2]],pa=typeof par==='string'&&par[0]==='*'?par.slice(1)+s:par;out.push(P(n+s,w(crop(t)),pv,pa));if(c)out.push(P(n+s+'x',w(c[0]),pv,n+s,{noise:0}),P(n+s+'y',w(c[1]),pv,n+s,{noise:0}));}return out;},
   // a limb of plates that lie over each other like scales: every plate flares out at its lower end
   lam=(t,a,b,r0,r1,n,fl=1.7,gold=2)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),N=Math.ceil(L*2);for(let i=0;i<=N;i++){const u=i/N,p=(u*n)%1,j=Math.floor(u*n),r=r0+(r1-r0)*u+p*fl;el(t,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,r,Math.max(1.2,r*.5),r,p>.84?(gold&&j%gold===0?GO:DK[4]):p<.14?DK[0]:'I');}},
   // blow a piece out of a plate: bare bright metal round the hole
   hole=(t,x,y,z,a,b,c)=>{el(t,x,y,z,a+1.3,b+1.3,c+1.3,DK[4],0,(X,Y,Z)=>raw(t,X,Y,Z));el(t,x,y,z,a,b,c,null,0,(X,Y,Z)=>Math.hypot((X-x)/a,(Y-y)/b,(Z-z)/c)+rn(X,Y,Z)*.25<1.05);},
   cut=(t,a,b,r=1)=>{const n=40;for(const [q,m] of [[r+1.2,DK[4]],[r,null]])for(let i=0;i<=n;i++){const u=i/n,w=Math.sin(u*PI)*.7+.3;el(t,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,q*w+.3,q*w+.3,q*w+.3,m,0,(X,Y,Z)=>raw(t,X,Y,Z));}},
   // what the old heroes left in him
   stab=(t,p,d,kind)=>{const l=Math.hypot(...d),u=d.map(v=>v/l),at=q=>p.map((v,i)=>v+u[i]*q),sd=Math.abs(u[1])<.8?[u[2],0,-u[0]]:[1,0,0],cr=(q,w,m,r=1)=>seg(t,at(q).map((v,i)=>v-sd[i]*w),at(q).map((v,i)=>v+sd[i]*w),r,r,m);
     if(kind==='sword'){seg(t,at(-3),at(13),1.5,1.9,'P');cr(14,5,'A',1.1);seg(t,at(15),at(20),1,1,(x,y,z)=>(x+y+z)%3===0?'L':'K');el(t,...at(21.5),1.6,1.6,1.6,'A');}
     else if(kind==='arrow'){seg(t,at(-2),at(13),.6,.6,'K');for(const q of [10,11,12,13])cr(q,1.8,q%2?'R':'Z',.5);}
     else if(kind==='spear'){seg(t,at(-3),at(5),1.6,1,'P');seg(t,at(5),at(25),.9,.9,(x,y,z)=>(x+y+z)%7===0?'L':'K');cr(6,2,'A',.8);for(let i=0;i<8;i++)el(t,at(8)[0],at(8)[1]-i,at(8)[2],1.6-i*.12,1,.6,'R');}
     else if(kind==='axe'){seg(t,at(-1),at(16),1,1,'K');for(let i=-5;i<=5;i++)for(let j=0;j<7-Math.abs(i)*.5;j++){const q=at(1+i*.5);put(t,q[0]+sd[0]*i,q[1]-j*.9+2,q[2]+sd[2]*i,j>4?PAL.P[4]:'P');}}},
   cog=(t,x0,y0,z0,r,n,m='I')=>{for(let z=z0-1;z<=z0+1;z++)for(let y=Math.floor(y0-r-3);y<=y0+r+3;y++)for(let x=Math.floor(x0-r-3);x<=x0+r+3;x++){const q=Math.hypot(x-x0,y-y0),w=Math.atan2(y-y0,x-x0),T=((w/6.283*n)%1+1)%1<.5;if(q<(T?r+2:r)&&(q>r-2.6||q<2.4||Math.abs(Math.sin(w*2))<.3))put(t,x,y,z,q<2.4?GO:q>r-.6&&z===z0+1?DK[4]:m);}};
  const open=(y,s)=>y<49||y>86?-1:17*Math.pow(Math.sin(PI*(y-48)/39),.5)+(rn(y>>1,s)-.5)*4.4,prof=y=>12+16*Math.sin(Math.min(1,(y-42)/52*1.22)*1.5)+(y>88?-(y-88)*1.6:0);
  const parts=[];ROOM(40,20,112,34);
  parts.push(...AR('bd',[0,64,0],-1,t=>{
     // six heavy bands over each other, each with a bright lower edge and rivets
     for(let y=42;y<=95;y++){const p=((95-y)%9)/9,j=Math.floor((95-y)/9),rx=prof(y)+p*2.6,rz=rx*.68;for(let x=-34;x<=34;x++)for(let z=-24;z<=24;z++){const q=Math.hypot(x/rx,z/rz);if(q>1||q<.78)continue;put(t,x,y,z,p>.86?(j===3?GO:DK[4]):p<.1?DK[0]:'I');}}
     // two breast plates with a gold rim and engraved signs
     for(const s of [-1,1]){el(t,s*17,82,8,13,10.5,11.5,(x,y,z)=>{const q=Math.hypot((x-s*17)/13,(y-82)/10.5);if(q>.9)return GO;if(q>.8)return DK[0];return q>.58&&q<.66?'A':'I';});}
     for(let j=1;j<6;j++){const y=95-j*9+3,rx=prof(y)+1.8;for(let a=0;a<26;a++){const w=(a+.5)/26*6.283;if(Math.cos(w)>.86&&j<3)continue;el(t,sn(w)*rx,y,cs(w)*rx*.68,1.2,1.2,1.2,a%2?DK[4]:GO);}}
     // hollow inside, torn open in front; the edges of the tear are bent outwards
     for(let y=44;y<=93;y++){const rx=prof(y)*.8,rz=rx*.68;for(let x=-34;x<=34;x++)for(let z=-24;z<=24;z++){const s=x<0?1:2,o=open(y,s),ax=Math.abs(x);if(Math.hypot(x/rx,z/rz)<1)put(t,x,y,z,null);else if(z>0&&ax<o)put(t,x,y,z,null);else if(z>0&&ax<o+1.7&&raw(t,x,y,z))put(t,x,y,z,DK[4]);}}
     for(const y of [57,79])for(const s of [-1,1]){const o=open(y,s<0?1:2),rx=prof(y),z=rx*.68*Math.sqrt(Math.max(0,1-(o/rx)**2));horn(t,[s*(o+1.5),y,z],[s*(o+1),y+1,z+4],[s*(o+4),y+3,z+8],2.2,.5,(x,Y,Z,q)=>q>.6?DK[4]:'I');}
     // collar
     for(let a=0;a<48;a++){const w=a/48*6.283;el(t,cs(w)*12.5,95,sn(w)*9.5,2.4,2.6,2.4,a%4?GO:DK[0]);}for(let i=-3;i<=3;i++)horn(t,[i*4.4,95,-9],[i*5.2,101,-12],[i*6.4,106+(3-Math.abs(i))*2,-12],2.3,.6,(x,y,z,q)=>q>.8?DK[4]:'I');
     // neck
     for(let i=0;i<=26;i++){const u=i/26;el(t,0,92+u*16,u*5,5.4-u,1.2,5.4-u,i%5===0?DK[4]:i%5===1?VF:'I');}
     // spine
     for(let i=0;i<6;i++){const y=90-i*8,z=-prof(y)*.68-1;horn(t,[0,y,z],[0,y+3,z-6],[0,y-2,z-12+i],3.2,.6,(a,b,c,q)=>q<.2?GO:'I');}
     // battle damage: two holes, three deep cuts
     hole(t,-21,58,12,5.5,6.5,7);hole(t,24,66,-8,6,5,6);cut(t,[7,91,20],[27,73,16],1.3);cut(t,[-30,80,10],[-12,70,21],1.1);cut(t,[10,58,17],[22,48,10],1.1);
     // torn lower edge, belt with a skull-less buckle
     for(let a=0;a<60;a++){const w=a/60*6.283,l=4+hx(a>>1,5)%12;for(let q=0;q<l;q++)el(t,cs(w)*(13-q*.2),44-q,sn(w)*(9-q*.15),1,1,1,q>l-2?DK[4]:'I');}
     for(let a=0;a<60;a++){const w=a/60*6.283;el(t,cs(w)*15,47,sn(w)*10.4,1.6,2.4,1.6,a%5===0?DK[0]:GO);}el(t,0,47,11,5,5,2.4,GO);el(t,0,47,13,2.6,2.6,1.6,VF);},{crumb:20}));
  parts.push(D('st',[0,64,0],'bd',t=>{stab(t,[18,86,18],[.45,.5,.8],'sword');stab(t,[-25,73,8],[-.8,.25,.55],'spear');stab(t,[-15,90,10],[-.3,.75,.6],'arrow');stab(t,[-9,88,15],[-.1,.5,.9],'arrow');stab(t,[20,56,10],[.7,-.1,.7],'arrow');stab(t,[13,80,-17],[.3,.4,-.85],'sword');stab(t,[-14,74,-17],[-.4,.3,-.85],'arrow');stab(t,[-8,66,-17],[-.1,.3,-.95],'arrow');},{crumb:3}));
  // the forge in his chest: anvil with a glowing blade, two cogwheels, a hammer that never stops
  ROOM(26,40,92,22);
  parts.push(D('an',[0,64,0],'bd',t=>{box(t,-9,9,46,48,-7,6,'I');box(t,-5,5,49,51,-4,4,'I');box(t,-10,8,52,55,-5,6,'I');horn(t,[8,54,1],[13,54,1],[16,55.5,1],2.4,.7,'I');for(let x=-9;x<=7;x++)put(t,x,55,6,DK[4]);box(t,-7,4,56,57,0,2,'#ffd890',1);box(t,-9,-8,56,57,0,2,'#ff9430',1);put(t,5,56,1,'#ff6a1e',1);/* bellows pipes and bars behind the fire */for(const x of [-13,13])seg(t,[x,46,-4],[x*.9,86,-4],1.4,1.4,(a,b)=>b%8<2?GO:DK[1]);},{crumb:4}),
   D('g0',[-8,76,-4],'bd',t=>cog(t,-8,76,-4,8,12),{crumb:2}),D('g1',[7,70,-6],'bd',t=>cog(t,7,70,-6,6,9,'A'),{crumb:2}),
   D('hm',[14,68,1],'bd',t=>{seg(t,[14,68,1],[-2,62,1],1.3,1.3,(x,y)=>x%5===0?GO:'I');box(t,-6,0,58,66,-3,4,'I');box(t,-6,0,58,59,-3,4,DK[4]);box(t,-7,1,63,64,-4,5,GO);el(t,14,68,1,2.4,2.4,2.4,GO);},{crumb:2}),
   ...[0,1,2].map(f=>P('sk'+f,(()=>{const v=V(-20,50,-8,16,76,20);for(let i=0;i<16;i++){const a=rn(i,3)*6.283,q=[3,8,13][f]*(.5+rn(i,8));put(v,Math.max(-20,Math.min(16,-2+cs(a)*q)),58+Math.abs(sn(a))*q*.8-f*f*.8,2+rn(i,1)*q*.9,f===0?'#ffffff':f===1?'#ffd070':'#ff8a2a',1);}return v;})(),[0,64,0],'bd',{noise:0})),
   ...k.fire('ef',8,[[-5,50,-9,34,7,12,.3],[6,52,-9,28,6,10,1.4]],VIO,[0,58,0],'bd'),
   // fire that leaks out of the holes in his sides
   ...k.fire('eh',6,[[-23,56,14,15,2.8,6,.7],[25,64,-10,15,2.8,6,2.1]],VIO,[0,58,0],'bd'));
  // head: helmet torn open below the eyes
  ROOM(50,80,158,34);
  parts.push(...AR('hd',[0,97,-2],'bd',t=>{
     el(t,0,111,0,11.5,13,12.5,(x,y,z)=>y%7===0?DK[0]:'I');for(let y=100;y<=124;y++){const q=(y-111)/13.6;if(Math.abs(q)<1){const z=12.8*Math.sqrt(1-q*q);el(t,0,y,z,1.2,1,1.8,GO);el(t,0,y,-z,1.2,1,1.8,GO);}}
     // the hollow: nothing but black behind eyes and mouth
     el(t,0,99,8,9,7.5,10,null);el(t,0,103,2,8,7,8,'#050308');for(let x=-11;x<=11;x++)for(let y=102;y<=113;y++)for(let z=5;z<=16;z++){const a=Math.abs(x);if(a>1.6&&a<10&&y<107+a*.42&&y>104+a*.18)put(t,x,y,z,z>9?null:'#050308');}
     // angry brows, thick and sharp
     for(const s of [-1,1]){for(let i=0;i<=26;i++){const u=i/26;el(t,s*(1+u*13),107.6+u*6.6,14.6-u*6.5,2.2,1.9+u*.5,2.6,u>.9?GO:'I');}horn(t,[s*13,113,7],[s*17,115,3],[s*20,121,-3],2.2,.5,(x,y,z,q)=>q>.6?DK[4]:'I');
      // cheek plates, riveted, ending in torn metal
      for(let i=0;i<=20;i++){const u=i/20;el(t,s*(11-u*2.2),107-u*9,6+u*4.5,2.1,1.6,3.6-u*.8,u>.9?DK[4]:'I');}el(t,s*12,104,8,1.1,1.1,1.1,GO);el(t,s*11,100.5,10,1.1,1.1,1.1,GO);}
     // the torn edge: shards of iron hang down like teeth
     for(let i=-4;i<=4;i++){const a=Math.abs(i),x=i*2.05,z=14.4-a*a*.28,l=[7,4,8,5,4][a]+(i>0&&a%2?1.6:0);horn(t,[x,104.5,z],[x*1.02,103-l*.5,z+.9],[x*.96,103-l,z-.4],1.5,.5,(X,Y,Z,q)=>q>.3?'#d8d2e2':'I');}
     seg(t,[0,112,13.6],[0,103.4,16],1.9,1.2,GO);
     // broken crown: forged of two rings, points snapped, one melted
     for(let a=0;a<60;a++){const w=a/60*6.283;el(t,cs(w)*12,118,sn(w)*12.6,1.7,1.5,1.7,GO);el(t,cs(w)*11.6,121,sn(w)*12.2,1.2,1,1.2,a%6<2?DK[0]:PAL.A[3]);}
     for(let i=0;i<11;i++){const w=i/11*6.283+.25,L=[15,6,18,12,4,20,9,16,5,19,8][i],bk=L<7;horn(t,[cs(w)*12,119,sn(w)*12.6],[cs(w)*13.5,125,sn(w)*14],[cs(w)*(13+L*.14),120+L,sn(w)*(13.6+L*.14)],2.5,bk?1.7:.6,(x,y,z,q)=>bk&&q>.75?VF:q>.3&&q<.42?PAL.A[1]:GO);if(!bk)el(t,cs(w)*13.6,121,sn(w)*14.2,1.3,1.3,1.3,i%2?VF:DK[0]);}
     // horns with rings; his left one is broken off
     for(const s of [-1,1]){const br=s>0,e=br?[36,131,1]:[-38,149,5];horn(t,[s*9,113,-3],[s*33,111,-9],e,5.6,br?3:.8,(x,y,z,q)=>{return (q*(br?5:8))%1<.16?DK[0]:!br&&q>.86?DK[4]:'I';});if(br){for(let i=0;i<5;i++)horn(t,[36+cs(i*1.26)*1.8,130,1+sn(i*1.26)*1.8],[36+cs(i*1.26)*2.2,132,1+sn(i*1.26)*2.2],[36.6+cs(i*1.26)*2.4,134+hx(i,4)%4,1+sn(i*1.26)*2.4],1.1,.5,DK[4]);el(t,36,131.6,1,1.9,1.4,1.9,VW);}
      horn(t,[s*11,103,-4],[s*24,98,-10],[s*31,107,-5],3,.7,(x,y,z,q)=>(q*12)%1<.2?DK[0]:'I');}
     cut(t,[-10,121,8],[-2,108,14],1);},{crumb:10}));
  // lower jaw: torn off iron, its joints stay inside the helmet
  parts.push(...AR('jw',[0,103,0],'hd',t=>{for(const s of [-1,1]){el(t,s*8.8,103,0,1.9,2.6,2.6,GO);seg(t,[s*8.8,103,0],[s*8.6,95,5],2.2,2.2,'I');}
     for(let i=0;i<=40;i++){const w=(i/40-.5)*2.9;el(t,sn(w)*9,93.6-cs(w)*.8,3+cs(w)*10.5,2.1,2.7,2.1,Math.abs(i-20)<3?GO:'I');}
     for(let i=-4;i<=4;i++){const w=i*.3;horn(t,[sn(w)*9,95,3+cs(w)*10.6],[sn(w)*9,97,3.4+cs(w)*10.8],[sn(w)*8.4,98+[3,1.6,4.4,2,3][Math.abs(i)],2.6+cs(w)*10.4],1.4,.5,(x,y,z,q)=>q>.25?'#d8d2e2':'I');}
     for(const [x,l] of [[-5,8],[0,14],[5,9]])horn(t,[x,92,12-Math.abs(x)*.3],[x*1.1,88,16],[x*1.2,92-l,15],2,.5,(a,b,c,q)=>q>.7?DK[4]:x?'I':GO);},{crumb:5,nocrack:1}),
   P('ey',(()=>{const v=V(-12,100,6,12,116,17);for(const s of [-1,1])for(let x=2;x<=9;x++)for(let y=102;y<=113;y++)if(y<106.5+x*.42&&y>104.4+x*.2)for(let z=10;z<=13-(x>6?1:0);z++)put(v,s*x,y,z,x<7&&y<105.4+x*.42?'#ecd2ff':'#a04cff',1);return v;})(),[0,107,11],'hd',{noise:0}),
   ...k.fire('eg',8,[[-8,109.5,13,17,1.9,9,.4],[8,109.5,13,17,1.9,9,1.9]],VIO,[0,107,12],'hd',{lean:-.45}),
   // fire in the mouth, and the great breath of the roar (drawn upwards from 0, turned forwards in the pose)
   ...k.fire('mf',8,[[-3.5,94,8,10,3,8,.9],[3.5,94,8,10,3,8,1.8]],VIO,[0,97,6],'hd'),
   ...k.fire('mr',8,[[0,0,0,70,5.4,34,.2],[3,2,0,46,3.6,16,1.3],[-3,2,0,46,3.6,16,2.3]],VIO,[0,0,0],'hd'));
  // shoulders: five plates, gold signs, spikes
  ROOM(64,62,122,24);
  parts.push(...AR('pa',[24,88,0],'bd',(t,s)=>{for(let q=4;q>=0;q--){const cx=31+q*4,cy=93-q*5.6,rx=14.5-q*1.1,ry=8.6-q*.5,rz=15.5-q*1.3;el(t,cx,cy,0,rx,ry,rz,(x,y,z)=>{const e=Math.hypot((x-cx)/rx,(z)/rz);return y<cy-ry*.3?DK[0]:e>.93?(q===0||q===4?GO:DK[4]):q===0&&e>.56&&e<.64?GO:'I';},0,(x,y)=>y>cy-ry*.55);for(let a=0;a<14;a++){const w=a/14*6.283;if(cs(w)>-.3)el(t,cx+cs(w)*rx*.9,cy+ry*.28,sn(w)*rz*.9,1.1,1.1,1.1,a%2?GO:DK[4]);}}
     for(const [x,y,z,l,b] of [[24,99,-7,17,0],[31,101,-1,23,s==='L'],[39,97,5,18,0],[46,90,-4,13,0]])horn(t,[x,y-2,z],[x+2,y+l*.45,z],[x+(b?4:9),y+(b?l*.5:l),z-3],3.6,b?2.2:.6,(X,Y,Z,q)=>q<.14?GO:b&&q>.85?VF:q>.75?DK[4]:(q*9)%1<.2?DK[0]:'I');
     if(s==='L'){hole(t,45,84,10,5,4,6);cut(t,[26,100,10],[42,92,14],1.2);}else cut(t,[24,101,-9],[44,92,-10],1.2);},{two:1,crumb:10}),
   D('sR',[24,88,0],'paR',t=>{stab(t,[41,94,9],[.5,.7,.5],'axe');stab(t,[28,98,10],[.1,.7,.7],'arrow');},{crumb:3}),D('sL',[24,88,0],'paL',t=>{stab(t,[-34,99,-6],[-.2,.85,-.5],'sword');stab(t,[-46,88,6],[-.8,.5,.3],'arrow');stab(t,[-42,92,-3],[-.6,.8,-.1],'arrow');},{crumb:3}));
  // endless arms
  ROOM(80,-12,100,34);
  parts.push(...AR('au',[36,84,0],'bd',t=>{lam(t,[36,86,0],[54,56,3],5,4,5,2.2,0);el(t,54,56,3,6.6,6.6,6.6,(x,y,z)=>Math.hypot(x-54,y-56)<2.6&&z>6?VF:Math.hypot(x-54,y-56)<4.2&&z>5?GO:'I');horn(t,[56,57,0],[64,61,-5],[70,70,-10],3.4,.6,(x,y,z,q)=>(q*8)%1<.2?DK[0]:q>.7?DK[4]:'I');horn(t,[56,55,0],[62,55,-6],[67,58,-12],2.2,.5,'I');},{two:1}),
   ...AR('af',[54,56,3],'*au',(t,s)=>{lam(t,[54,54,3],[58,21,12],3.8,5.8,5,2.4,0);for(let i=0;i<4;i++)horn(t,[57+i*.5,48-i*7.4,3+i*2],[63,51-i*7.4,-1+i*2],[69-i*.7,57-i*7.4,-7+i*2],2.5,.6,(x,y,z,q)=>q>.7?DK[4]:'I');for(let a=0;a<28;a++){const w=a/28*6.283;el(t,58+cs(w)*6.6,23,12+sn(w)*6.6,1.8,2.6,1.8,a%4?GO:DK[0]);if(a%7===0)el(t,58+cs(w)*8,23,12+sn(w)*8,1.5,1.5,1.5,VF);}if(s==='L')hole(t,60,38,12,4,5,5);},{two:1}),
   D('sA',[54,56,3],'afR',t=>{stab(t,[59,40,12],[.6,.2,.8],'arrow');stab(t,[57,33,14],[.3,-.1,.9],'arrow');},{crumb:3}),
   // open hand: three plates per finger, long claws
   ...T('ho',[58,20,12],'*af',t=>{el(t,58,14,13,7,6.4,5.4,'I');el(t,58,17,16,5.4,3,3,'I');el(t,58,17,18.4,2.4,2,1.2,VF);for(const [x,z,d] of [[-6,2,-5.4],[-2,4,-1.8],[2.4,4,2],[6.4,2,5.6]]){const A=[58+x,12,13+z],B=[58+x+d*.8,4,18+z],C=[58+x+d*1.2,-3,19+z],E=[58+x+d*1.3,-11,15+z];el(t,...A,2.8,2.8,2.8,DK[4]);lam(t,A,B,2,1.8,2,1,2);el(t,...B,2.1,2.1,2.1,DK[3]);lam(t,B,C,1.6,1.4,2,.9,0);horn(t,C,[C[0],C[1]-4,C[2]],E,1.7,.5,(a,b,c,q)=>q>.35?'#aaa3b8':'I');}lam(t,[51,16,13],[45,10,18],2.2,1.8,2,1,0);horn(t,[45,10,18],[43,5,20],[45,1,19],1.8,.5,(a,b,c,q)=>q>.35?'#aaa3b8':'I');},{crumb:6}),
   ...T('hc',[58,20,12],'*af',t=>{el(t,58,12,14,8,7.4,8,'I');for(let i=-1;i<=2;i++){const x=56.4+i*3.6;seg(t,[x,15,20],[x,8,21],2.2,2.2,'I');el(t,x,15.5,21,2.3,2,2.3,DK[4]);horn(t,[x,15,22],[x,16,25],[x,15,28],1.6,.5,DK[4]);}lam(t,[50,14,15],[54,7,21],2.4,2,2,1,0);for(let i=0;i<26;i++){const w=i*2.4;put(t,58+cs(w)*8,7+i*.4,14+sn(w)*8,i%3?'#7c26d8':'#c88cff',1);}},{crumb:6}));
  // cape: nine long torn strips of cloth in eight pieces each, and the torn skirt (seven strips, four pieces). He has no legs. Every strip is drawn hanging straight down from 0; CLOTH below moves them
  const strip=(n,K,L,f,crumb)=>{const v=V(-13,-128,-4,13,3,4);f(v);k.tidy(v,crumb);lit(v);const q=L/K;for(let j=0;j<K;j++){const hi=j?Math.round(-j*q)+1:3,lo=j===K-1?-128:Math.round(-(j+1)*q)-1,o=V(-13,lo,-4,13,hi,4);for(let z=-4;z<=4;z++)for(let y=lo;y<=hi;y++)for(let x=-13;x<=13;x++)o.a[(x+13)+(y-lo)*o.w+(z+4)*o.w*o.h]=raw(v,x,y,z);parts.push(P(n+'_'+j,crop(o),[0,-j*q,0],-1));}};
  for(let i=0;i<NC;i++)strip('c'+i,8,CAPE[i],t=>{const L=CAPE[i],w=6.4;for(let y=0;y<L;y++){const u=y/L,ww=w*(1+u*.35)*(u>.72?1-(u-.72)*2.2:1);for(let x=-ww;x<=ww;x+=.8){const q=rn(R(x*2)+i*31,y>>2,7),th=(u-.4)*.7;if(u>.4&&q<th)continue;const e=u>.5&&q<th+.07,hem=Math.abs(x)>ww-1.6,sg=u<.5&&y%16>4&&y%16<11&&Math.abs(Math.abs(x)-(y%16-7)*.5)<.8;put(t,x,-y,-sn(x*1.1)*.9,e?(q*991%1<.3?VF:VD):hem?DK[3]:y<4?GO:sg&&i%4===0?PAL.A[1]:(R(x)+i)%4===0?DK[0]:DK[1]);}}if(i%2===0)el(t,0,0,0,2.4,2.4,2.4,GO);},14);
  for(let i=0;i<7;i++)strip('t'+i,4,SKIRT[i],t=>{const L=SKIRT[i];for(let y=0;y<L;y++){const u=y/L,ww=4.8*(1-u*.66);for(let q=-ww;q<=ww;q+=.8){const g=rn(R(q*2)+i*9,y>>2,3),th=(u-.5)*.7;if(u>.5&&g<th)continue;put(t,q,-y,y%7<2?.9:0,u>.5&&g<th+.06?VD:y%7===0&&u<.6?(i%2?DK[4]:GO):(R(q)+i)%3===0?DK[0]:DK[1]);}}},10);
  // the ring: burning stones, split by violet fire
  ROOM(74,20,166,46);
  const tail=k.fire('zz',6,[[0,2,0,26,3.2,13,.6]],VIO,[0,0,0],-1);
  for(let i=0;i<NS;i++){const w=i/NS*6.283,x=cs(w)*62,y=92+sn(w)*62,z=-30,r=5.6+hx(i,2)%4;parts.push(D('s'+i,[x,y,z],-1,t=>{const ax=[];for(let a=0;a<7;a++){const u=rn(a,i)*6.283,q=rn(i,a,4)*2-1,c=Math.sqrt(1-q*q);ax.push([cs(u)*c,q,sn(u)*c,r*(.72+.24*rn(a,i,8))]);}el(t,x,y,z,r,r,r,(a,b,c)=>{const q=Math.abs(vn(a,b,c,5,i+9)-.5);return q<.035?VW:q<.085?VF:'I';},0,(a,b,c)=>ax.every(n=>(a-x)*n[0]+(b-y)*n[1]+(c-z)*n[2]<n[3]));},{crumb:6}));
   tail.forEach((p,f)=>parts.push({...p,n:'f'+f+'_'+i,par:'s'+i}));}
  /* the four weapons he forged for himself: thick, engraved, chipped, on fire. Local +y = away from him */
  ROOM(26,-34,76,10);
  const wrap=(t,y0,y1,r=1.5)=>{for(let y=y0;y<=y1;y++)el(t,0,y,0,r,.6,r,(y+40)%4<2?'L':DK[1]);},W4=[
   ['sw',t=>{for(let y=0;y<=64;y++){const tp=y>50?(y-50)*.42:0,w=6-tp+(y%13<5?1.2:0)*(y<50?1:0);if(w<.4)continue;for(let x=-w;x<=w;x+=.5)for(let z=-2;z<=2;z++){const e=Math.abs(x)/w;if(Math.abs(z)>2.4-e*2.2)continue;if(Math.abs(x)<1.2&&y<48&&Math.abs(z)>1){put(t,x,y,z,y%8<5?VF:DK[0]);continue;}put(t,x,y,z,Math.abs(x)>w-1?'#aaa3b8':e>.55?DK[3]:'I');}}
     hole(t,6.5,33,0,2.4,2.6,4);hole(t,-7,19,0,2,1.8,4);for(const s of [-1,1]){horn(t,[0,-2,0],[s*9,-3,0],[s*15,4,0],2.8,.7,(x,y,z,q)=>(q*7)%1<.25?DK[0]:GO);horn(t,[s*4,1,0],[s*8,5,0],[s*7,11,0],1.6,.5,'I');}el(t,0,-2,0,4,3.6,3.4,GO);el(t,0,-2,3,1.8,1.8,1.4,VW);wrap(t,-19,-5);el(t,0,-21,0,3,3,3,GO);horn(t,[0,-22,0],[0,-25,0],[0,-28,0],1.8,.5,'I');}],
   ['wx',t=>{wrap(t,-30,48,1.6);for(const y of [-24,-10,4,14,46])el(t,0,y,0,2.8,1.6,2.8,GO);for(const s of [-1,1])for(let y=8;y<=56;y++){const v=(y-32)/24,o=21-v*v*5-(s>0&&y>40&&y<45?5:0),n=3+Math.pow(Math.abs(v),1.5)*13;for(let x=2;x<=o;x+=.5){if(x<n&&Math.abs(v)>.42)continue;const u=x/21;for(let z=-3;z<=3;z++){if(Math.abs(z)>3.3-u*2.9)continue;const rim=x>o-2,sg=Math.abs(Math.hypot(x-11,y-32)-5)<.7||Math.abs(y-32)<.7&&x>7&&x<15;put(t,s*x,y,z,rim?'#aaa3b8':sg&&Math.abs(z)>=1?VF:x>o-5?DK[3]:'I');}}}
     el(t,0,32,0,5,8,4,GO);el(t,0,32,3.6,2.4,2.4,1.6,VW);horn(t,[0,48,0],[0,56,0],[0,68,0],2.8,.6,(x,y,z,q)=>q>.6?'#aaa3b8':'I');horn(t,[0,-30,0],[0,-32,0],[0,-34,0],2,.7,GO);}],
   ['wp',t=>{wrap(t,-32,30,1.5);for(const y of [-28,-12,6,24])el(t,0,y,0,2.6,1.4,2.6,GO);for(let y=30;y<=74;y++){const u=(y-30)/44,w=(u<.25?2+u*22:7.5*Math.pow(1-(u-.25)/.75,.8))+(y%6<3?.9:0);for(let x=-w;x<=w;x+=.5)for(let z=-2;z<=2;z++){const e=Math.abs(x)/w;if(Math.abs(z)>2.5-e*2.2)continue;put(t,x,y,z,Math.abs(x)<1&&u<.8?(Math.abs(z)>1?VF:'I'):e>.78?'#aaa3b8':'I');}}
     for(const s of [-1,1]){horn(t,[s*2,32,0],[s*14,32,0],[s*14,50,0],2.4,.6,(x,y,z,q)=>q>.7?'#aaa3b8':q<.2?GO:'I');horn(t,[s*2,29,0],[s*9,26,0],[s*10,18,0],1.6,.5,'I');for(let i=0;i<20;i++)for(let x=0;x<4;x++)if(!(i>12&&rn(x+i,s)<.35))put(t,s*(2+x+i*.35),27-i,sn(i*.5)*1.5,x%3===0?PAL.V[1]:PAL.V[0]);}hole(t,7,44,0,1.8,2.4,4);}],
   ['wh',t=>{wrap(t,-32,30,1.8);for(const y of [-28,-14,0,16])el(t,0,y,0,3,1.6,3,GO);box(t,-15,15,30,50,-7,7,'I');for(const s of [-1,1]){box(t,s*16,s*18,28,52,-9,9,(x,y,z)=>(y===28||y===52||Math.abs(z)===9)?DK[4]:'I');box(t,s*19,s*21,31,49,-6,6,(x,y,z)=>Math.abs(x)===21&&Math.hypot(y-40,z)<4?VF:GO);box(t,s*10,s*11,29,51,-8,8,GO);for(const y of [33,47])for(const z of [-9,9])el(t,s*17,y,z,1.3,1.3,1.3,GO);}
     /* a furnace in the head: violet bars of fire */for(const z of [-7,7])for(let x=-7;x<=7;x++)for(let y=34;y<=46;y++)put(t,x,y,z,(x+20)%4<1?'I':Math.abs(y-40)<3?VW:VF);for(let x=-5;x<=5;x+=5)horn(t,[x,50,0],[x,55,0],[x*1.3,62-Math.abs(x)*.6,0],2.6,.6,(a,b,c,q)=>q>.6?DK[4]:'I');hole(t,18,52,8,5,5,5);cut(t,[-15,49,7],[-8,31,8],1);}]];
  W4.forEach(([n,f],i)=>{parts.push(D(n,[0,0,0],-1,f,{crumb:3}));parts.push(...k.fire(n+'f',6,[[[-5,24,0,34,2.2,10,.3],[5,30,0,34,2.2,10,1.3]],[[-19,34,0,26,2.6,10,.5],[19,34,0,26,2.6,10,1.4]],[[-6,38,0,30,2,9,.8],[6,42,0,30,2,9,1.9]],[[-9,49,0,22,3,9,.2],[9,49,0,22,3,9,1.1],[0,49,0,26,2.6,8,2.1]]][i],VIO,[0,0,0],n));});
  // what a blow leaves on the floor: three pictures, the cracks race outwards
  for(let f=0;f<3;f++){const Q=[24,44,64][f],v=V(-70,0,-30,70,2,110);for(let a=0;a<13;a++){let w=a/13*6.283+rn(a,2)*.3,x=0,z=42;for(let q=0;q<Q*(.75+.25*rn(a,9));q++){w+=(rn(a,q>>2,3)-.5)*.42;x+=cs(w);z+=sn(w);const r=Math.max(.5,2.4*(1-q/Q));for(let j=-r;j<=r;j++){const X=x-sn(w)*j,Z=z+cs(w)*j;if(Math.abs(X)<69&&Z>-29&&Z<109)put(v,X,0,Z,Math.abs(j)<r*.45?(q<Q*.6?'#ecd2ff':'#a04cff'):q<Q*.7?'#7c26d8':'#4a12a0',1);}}}parts.push(P('z'+f,crop(v),[0,0,42],-1,{noise:0}));}
  parts.push(...k.fire('zf',6,[[-24,0,36,34,3.4,15,.2],[24,0,38,34,3.4,15,.9],[0,0,64,40,4,17,1.7],[-40,0,62,24,2.8,11,2.2],[40,0,58,24,2.8,11,2.8],[-12,0,50,22,2.4,10,3.1],[14,0,54,22,2.4,10,3.7]],VIO,[0,0,42],-1));
  mk('maker','The Hollow Maker · planned',150,parts,'the last enemy of the game. He forged the three relics, was thrown into the sky for it, and wants them back. His helmet is torn open by his own rage; in the empty chest a forge still hammers; the weapons of everyone who tried to stop him are stuck in his armour. In the game only his shadow is seen: in the tutorial, when he calls down the meteors',[[0,62,10,'#a060ff',90,'bd'],[0,98,20,'#b878ff',46,'hd']],['Idle','Roar','Crush','Drags himself on','Call the meteors','Rise'],'Bosses');}yield;
 /* ===== meteors, craters, fire ===== */
 {k.B=[30,-20,90,30];const rock=D('rk',[0,0,0],-1,t=>{el(t,0,0,0,6.4,5.8,6.2,(x,y,z)=>{const q=Math.abs(sn(x*.9)+sn(y*.8+1)+sn(z*.85+2));return q<.5?['#ff8a2a',1]:y<-3?['#ffc864',1]:'I';},0,(x,y,z)=>rn(x>>1,y>>1,z>>1)>.12||Math.hypot(x,y,z)<4.4);});
  mk('c_meteor','Meteor',40,[rock,...k.fire('f',8,[[0,-2,0,62,4.6,22,.3],[3,0,2,38,2.8,10,1.5],[-3,0,-2,46,2.6,10,2.4]],k.HOT,NO,-1)],'falls from a black sky when the Hollow Maker closes his fist. The ring on the ground shows where',[[0,4,0,'#ff8a2a',70,0]],['Fall'],'Traps & machines');
  const ring=D('b',NO,-1,t=>{for(let x=-15;x<=15;x++)for(let z=-15;z<=15;z++){const a=Math.atan2(z,x),q=Math.hypot(x,z),ro=12.4+sn(a*5)*1.5+sn(a*9+1)*.8;if(q>ro)continue;const h=q>7?Math.max(0,R((q-7)*.75*(1-Math.max(0,q-10.6)/2.6)+rn(x>>1,z>>1)*1.4)):0;for(let y=0;y<=h;y++)put(t,x,y,z,q<6.6?(rn(x>>1,z>>1,5)<.45?['#ff7a1e',1]:'#2a1410'):y===h&&q<9?'#4a2018':'E');}},{crumb:3});
  mk('c_crater','Meteor crater',10,[ring],'glows for a while',[[0,4,0,'#ff6a1e',44,0]],['Idle'],'Traps & machines');
  mk('c_fire','Wildfire',26,k.fire('f',8,[[0,0,0,26,3.1,10,.4],[7,0,2,16,2.3,7,1.2],[-7,0,-2,19,2.3,7,2.2],[2,0,-5,13,1.8,5,3.1]],k.HOT,NO,-1),'eats the Starting Glade behind you. Keep running',[[0,8,0,'#ff8a2a',52,0]],['Burn'],'Traps & machines');}yield;
 /* ===== the old war ===== */
 {k.B=[24,-4,44,24];const hum=A.humanoid,M=A.model,old=(id,name,wep,cl,info,hel)=>{A.reg(id,M(name,'villager',20,hum({skin:'#d8a888',cloth:cl,pants:'#2e2a38',shoe:'#4a4450',hand:'#8a8496',sleeve:'#8a8496',wep,extra:'cape',exPiv:[0,8.5,-2.5],decor:p=>{const h=p.head;A.box(h,-4,11,3,3,13,3,'#1a1620');for(const x of [-3,-2,1,2])A.put(h,x,12,3,hel,1);A.box(h,-4,13,-4,3,17,3,'#9a94a6');A.box(h,-4,9,-4,-4,13,3,'#87808f');A.box(h,3,9,-4,3,13,3,'#87808f');A.box(h,-4,9,-4,3,13,-4,'#87808f');for(let z=-5;z<=3;z++)A.box(h,-1,18,z,0,19+Math.round((3-z)*.3),z,cl);A.box(h,-4,14,4,3,14,4,'#ffd34e');
     A.box(p.body,-3,4,1,2,8,1,'#a8a2b4');A.box(p.body,-1,5,2,0,7,2,hel,1);for(const [v,x] of [[p.armL,-6],[p.armR,3]])A.box(v,x,8,-1,x+2,10,1,'#b8b2c4');for(let x=-4;x<=3;x++)for(let y=-1;y<=8;y++)A.put(p.extra,x,y,-3-(y<3?1:0),(x+y)%5===0?cl:mix(cl,'#000000',.25));}}),{cat:'Old heroes',info,anims:['Idle','Run','Attack','Hurt']}));};
  const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return '#'+x.map((v,i)=>R(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
  old('old_blade','Aldric of the Blade','broad','#a8324a','one of the three heroes who carried the relics before you. He fell in the last battle (opening film)','#ffd34e');
  old('old_bow','Ysolde of the Bow','pebble','#2f7a5a','one of the three heroes who carried the relics before you. She fell in the last battle (opening film)','#8effb0');
  old('old_hammer','Brannoc of the Hammer','quake','#3a5aa0','one of the three heroes who carried the relics before you. He fell in the last battle (opening film)','#8ad0ff');
  A.reg('dark_sol',M('Soldier of the dark','villager',20,hum({skin:'#17131f',cloth:'#1e1928',pants:'#120f18',shoe:'#0c0a10',hand:'#2a2436',sleeve:'#1a1622',wep:'ash',decor:p=>{const h=p.head;A.box(h,-4,9,-4,3,16,3,'#1a1524');A.box(h,-4,11,3,3,12,3,'#08060c');for(const x of [-3,-2,1,2])A.put(h,x,12,3,'#ff3a2a',1);for(const s of [-1,1])for(let q=0;q<5;q++)A.put(h,s<0?-5-(q>1?1:0):4+(q>1?1:0),14+q,0,'#3a3248');for(let y=4;y<=8;y+=2)A.box(p.body,-3,y,1,2,y,1,'#332b42');}}),{cat:'Old heroes',info:'the army of the Hollow Maker (opening film)',anims:['Idle','Run','Attack','Hurt']}));
  const relic=(id,n,f,c,info)=>mk(id,n,30,[D('r',[0,12,0],-1,f,{crumb:1})],info,[[0,14,0,c,60,0]],['Float','In the ground'],'Props'),Y=['#fff6d0',1],G1='#ffe27a',G2='#d6a53c';
  relic('c_relic0','Relic · the Blade',t=>{for(let y=9;y<30;y++){const w=y>25?(30-y)*.5:2.2;for(let x=-w;x<=w;x++)put(t,x,y,0,Math.abs(x)<.6?['#9adcff',1]:'#a4d6f4');}box(t,-5,5,7,8,-1,1,G2);put(t,0,8,2,Y);put(t,-6,9,0,G1);put(t,6,9,0,G1);box(t,0,0,1,6,0,0,'#7a4a2a');el(t,0,0,0,1.4,1.4,1.4,G1);},'#9adcff','the blade that the heroes of old carried. In the opening film it falls out of the sky beside your hero');
  relic('c_relic1','Relic · the Bow',t=>{for(let i=0;i<=30;i++){const a=(i/30-.5)*2.5,x=cs(a)*9-6,y=14+sn(a)*13;el(t,x,y,0,1.3,1.3,1.1,i%6===0?G1:i%2?['#4ad88a',1]:'#c8ffd8');}for(let y=3;y<=25;y++)put(t,-3.3,y,0,Y);},'#8effb0','torn away in the last battle, never seen again');
  relic('c_relic2','Relic · the Hammer',t=>{box(t,0,1,0,18,0,1,'#7a4a2a');box(t,-6,7,17,25,-3,4,(x,y,z)=>x<-4||x>5?G2:(x+y)%4===0?['#4a9ae8',1]:'#cfe6ff');box(t,-1,2,19,23,4,5,Y);el(t,.5,0,.5,1.4,1.4,1.4,G1);},'#7ab8ff','torn away in the last battle, never seen again');
  mk('c_altar','Altar of the relics',14,[D('b',NO,-1,t=>{for(let y=0;y<6;y++)for(let x=-20;x<=20;x++)for(let z=-20;z<=20;z++){const q=Math.hypot(x,z)+rn(x>>1,z>>1)*.8,r=[19,18,14,13,9,8.4][y];if(q<r&&(q>r-8||y>3))put(t,x,y,z,q>r-1.6&&y%2?'#8a7f98':'S');}for(let a=0;a<30;a++){const w=a/30*6.283;if(a%5)put(t,cs(w)*11,4,sn(w)*11,'#ffd34e',1);}},{crumb:4})],'here the three relics were kept before the last battle',[[0,10,0,'#ffb060',22,0]],['Idle'],'Props');
  mk('c_banner','Torn war banner',46,[D('p',NO,-1,t=>{box(t,0,0,0,44,0,0,'W');el(t,0,45,0,1.6,1.6,1.6,'#d6a53c');box(t,0,14,40,41,0,0,'W');}),...[0,1,2,3].map(i=>D('b'+i,[1+i*3.5,40,0],-1,t=>{for(let y=0;y<24+[0,-5,3,-8][i];y++)for(let x=0;x<4;x++)if(!(y>15&&rn(x+i*4,y>>1)<.35))put(t,1+i*3.5+x,39-y,0,y<2?'#d6a53c':(y>7&&y<14&&i>0&&i<3)?'#ecca62':(x+y)%6===0?'#6a1c2c':'#8a2438');},{crumb:3}))],'of the old heroes',[],['Wind'],'Props');}yield;k.B=B0;
};
/* ---------- poses ---------- */
/* His cloak in the hurricane (owner: "Make the cloak move more naturally, as if he is in a hurricane"): real cloth. Every strip is a row of points with weight, tied to its neighbours; a storm with gusts and whirls that travel along the cloth
   pushes against the side of it that faces the wind. Never again one stiff piece per strip that only swings. */
const CLW=[.8,.3,-.56];// main direction of the storm: to his left (drawing), backwards, a little up
const CLOTH=(I,S,g,t,out,jo)=>{const H=1/60,hyp=Math.hypot;let C=I.clo;
 const anch=()=>[Array.from({length:NC},(_,i)=>{const x=(i-(NC-1)/2)*6.8;return g.w('bd',[x,91-Math.abs(x)*.06,-14+Math.abs(x)*.12]);}),Array.from({length:7},(_,i)=>{const a=(i-3)*.42;return g.w('bd',[sn(a)*14,46,cs(a)*7]);})];
 const A=anch(),mid=g.w('bd',[0,68,0]),sp0=.5+.5*sn(t*.9);
 if(!C||t<C.t-1e-4||t-C.t>.6){C=I.clo={t:t-2.4,A,G:[[NC,8,CAPE,1],[7,4,SKIRT,1.35]].map(([n,K,Ls],q)=>({n,K,Ls,p:Array.from({length:n},(_,i)=>Array.from({length:K+1},(_,j)=>{const u=j/K,f=q?0:(i-(n-1)/2)*7*u;return [A[q][i][0]+f+u*20,A[q][i][1]-Ls[i]*u*.8,A[q][i][2]-u*30];}))}))};for(const G of C.G){G.o=G.p.map(r=>r.map(v=>[...v]));G.sp=Array.from({length:G.K+1},(_,j)=>G.n===NC?6.8+j/G.K*7.4:5.8+j/G.K*2.6);}}
 const N=Math.min(160,Math.floor((t-C.t)/H+1e-6)),A0=C.A;for(let st=1;st<=N;st++){const T=C.t+H,w=st/N;C.t=T;
  // gusts: the storm breathes in long waves, every few seconds it hits with full force, and its direction swings round
  const gu=.62+.3*sn(T*1.13)+.22*sn(T*2.37+1)+.16*sn(T*4.1+2.2),hit=Math.pow(Math.max(0,sn(T*.83+.6)),6)*.75,U=(330+out*120)*Math.max(.3,gu+hit),sw=sn(T*.47)*.55+sn(T*1.3+1)*.22,wx=CLW[0]*cs(sw)-CLW[2]*sn(sw),wz=CLW[0]*sn(sw)+CLW[2]*cs(sw),wy=CLW[1]+.24*sn(T*1.7)+.12*sn(T*3.1+.8);
  C.G.forEach((G,gi)=>{const {n,K,p,o,Ls}=G;
   const q0=gi?.42:1;for(let i=0;i<n;i++){/* the strips spread like a torn flag: the one nearest to the storm flies lowest */const fan=gi?0:(i/(n-1)-.5)*.95;const a0=A0[gi][i],a1=A[gi][i];p[i][0]=[0,1,2].map(q=>a0[q]+(a1[q]-a0[q])*w);
    for(let j=1;j<=K;j++){const P=p[i][j],O=o[i][j],l=p[Math.max(0,i-1)][j],r=p[Math.min(n-1,i+1)][j],u=p[i][j-1],ex=r[0]-l[0],ey=r[1]-l[1],ez0=r[2]-l[2],fx=u[0]-P[0],fy=u[1]-P[1],fz=u[2]-P[2];let nx=ey*fz-ez0*fy,ny=ez0*fx-ex*fz,nz=ex*fy-ey*fx;const nl=hyp(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
     // whirls that are carried along by the wind: they make the waves that run down the cloth
     const s0=P[0]*wx+P[1]*wy+P[2]*wz,ph=s0*.075-T*12,f1=sn(ph+i*.55)*.95+sn(ph*1.8+i*1.2+1.7)*.5+sn(T*13+i*2.3+j)*.12,vx=(P[0]-O[0])/H,vy=(P[1]-O[1])/H,vz=(P[2]-O[2])/H,rx=U*(wx-wz*f1*.8)-vx,ry=U*(wy+fan+f1*.55)-vy,rz=U*(wz+wx*f1*.8)-vz,d=(rx*nx+ry*ny+rz*nz)*3.1*q0,e=.55*q0;
     const ax=d*nx+rx*e,ay=d*ny+ry*e-170,az=d*nz+rz*e,m=.992;const X=P[0]+(P[0]-O[0])*m+ax*H*H,Y=P[1]+(P[1]-O[1])*m+ay*H*H,Z=P[2]+(P[2]-O[2])*m+az*H*H;o[i][j]=P;p[i][j]=[X,Y,Z];}}
   for(let it=0;it<7;it++){
    // neighbours hold each other (they may close up, never drift apart), stronger at the shoulders than at the torn ends
    for(let j=1;j<=K;j++)for(let i=0;i<n-1;i++){const a=p[i][j],b=p[i+1][j],d=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,mx=G.sp[j]*(1.1+j/K*j/K*1.1),mn=G.sp[j]*(gi?.62:.9),c=d>mx?(d-mx)/d:d<mn?(d-mn)/d:0;if(c){const f=c*.5*(1-j/K*.7);for(let q=0;q<3;q++){const D=(b[q]-a[q])*f;a[q]+=D;b[q]-=D;}}}
    for(let i=0;i<n;i++){const L=Ls[i]/K;for(let j=1;j<=K;j++){const a=p[i][j-1],b=p[i][j],d=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,c=(d-L)/d,fa=j===1?0:.5;for(let q=0;q<3;q++){const D=(b[q]-a[q])*c;a[q]+=D*fa;b[q]-=D*(1-fa);}}
     // a strip does not fold sharply
     for(let j=2;j<=K;j++){const a=p[i][j-2],b=p[i][j],d=hyp(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,mn=L*1.62;if(d<mn){const c=(d-mn)/d*.5,fa=j===2?0:.5;for(let q=0;q<3;q++){const D=(b[q]-a[q])*c;a[q]+=D*fa;b[q]-=D*(1-fa);}}}
     // not through his body, not through the floor
     if(!gi)for(let j=1;j<=K;j++){const a=p[i][j],X=(a[0]-mid[0])/33,Y=(a[1]-mid[1])/36,Z=(a[2]-mid[2])/21,d=hyp(X,Y,Z);if(d<1){const back=(1-d);a[2]-=back*24;a[0]+=X*back*8;}}
     if(!I.ig)for(let j=1;j<=K;j++)if(p[i][j][1]<1)p[i][j][1]=1;}}});}
 if(N>0)C.A=A;
 // points -> pieces: each piece lies between two points and is turned so that it faces like the cloth does there
 const {sb,nm,cr,ml,dt,un}=window.GV;C.G.forEach((G,gi)=>{const nn=gi?'t':'c';for(let i=0;i<G.n;i++)for(let j=0;j<G.K;j++){const a=G.p[i][j],b=G.p[i][j+1],y=nm(sb(a,b)),l=Math.max(0,i-1),r=Math.min(G.n-1,i+1),e=sb(G.p[r][j+1],G.p[l][j+1]),f=sb(G.p[r][j],G.p[l][j]);let x=[e[0]+f[0],e[1]+f[1],e[2]+f[2]];x=sb(x,ml(y,dt(x,y)));if(hyp(...x)<.5)x=sb([1,0,0],ml(y,y[0]));x=nm(x);const z=cr(x,y);S(nn+i+'_'+j,un([x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]]),[a[0],a[1]+j*G.Ls[i]/G.K,a[2]]);}});};
const IDS=new Set(['maker','c_meteor','c_crater','c_fire','c_relic0','c_relic1','c_relic2','c_altar','c_banner']);
window.CINE_POSE=(I,S,t,a,m)=>{const id=m.id;if(!IDS.has(id))return false;
 const fr=(n,N,s)=>{const f=Math.floor(t*s)%N;for(let i=0;i<N;i++)S(n+i,NO,NO,i===f?ON:OF);};
 if(id==='c_meteor'){S('root',[I.rx||0,0,0]);S('rk',[t*5,t*3.4,0]);fr('f',8,18);return true;}
 if(id==='c_fire'){const g=I.u??1;S('root',NO,NO,[g,g*(1+.06*sn(t*9)),g]);fr('f',8,14);return true;}
 if(id==='c_crater'){return true;}
 if(id.startsWith('c_relic')){if(a==='In the ground'){S('root',[.2,0,.16],[0,17,0]);S('r',[PI,0,0]);}else S('r',[I.rx||0,t*1.2,I.rz||0],[0,I.ig?0:sn(t*1.7)*2+4,0]);return true;}
 if(id==='c_banner'){for(let i=0;i<4;i++)S('b'+i,[sn(t*3.4-i*.9)*.16*(i+1)*.5,0,0],[0,0,sn(t*3.4-i*.9)*.9*(i+.4)]);return true;}
 if(id==='maker'){/* slow and crushing (owner): every movement takes seconds and nothing stops it; the weight arrives last. cape, ring and weapons lag behind */
  const CALL=a==='Call the meteors',v=I.ct??(CALL?t%11:a==='Rise'?Math.min(3.8,t%6):99),idle=v>90,br=sn(t*.6),acts={Roar:6.5,Crush:8,'Drags himself on':6},w0=idle&&acts[a]?t%acts[a]:0,
   rr=a==='Roar'&&idle,cu=a==='Crush'&&idle,dg=a==='Drags himself on'&&idle,bump=(x,a0,b0,c0,d0)=>ez((x-a0)/(b0-a0))*(1-ez((x-c0)/(d0-c0)));
  // v: 0..3.6 he rises, 3.6..6.4 the right arm goes up, open hand, 6.4 the fist closes, 9 he sinks back
  const up=idle?0:ez((v-3.7)/2.3)*(1-ez((v-9)/1.8)),fist=!idle&&v>6.4&&v<9.6,sh=(x,t0,k0=17)=>x>t0?Math.exp(-(x-t0)*2.4)*sn((x-t0)*k0):0,eye=idle?1:cl((v-3.1)/.25),
   // Roar: breathes in for 1.8 s, then it breaks out of him
   inn=rr?bump(w0,0,1.7,1.9,2.15):0,out=rr?bump(w0,1.95,2.2,4.6,5.6):!idle?Math.max(bump(v,2.7,3,3.9,4.5)*.7,bump(v,6.3,6.5,8,9)):0,
   // Crush: 3 s up, half a second of stillness, .22 s down, then he leans on his fists
   cr=cu?ez(w0/3)*(1-e5((w0-3.5)/.22)):0,dn=cu?e5((w0-3.5)/.22)*(1-ez((w0-5.9)/1.8)):0,jo=(fist?sh(v,6.4):0)+(cu?sh(w0,3.72,21)*1.6:0),trem=(cu&&w0>2.6&&w0<3.5||out>.5?1:0)*sn(t*47)*.5,
   rage=cl(Math.max(out,cu?Math.max(cl((w0-1.2)/1.6)*(1-dn),dn*1):0,fist?1:0,idle?0:up*.7)),beat=I.ig?(v>6.35&&v<6.85?1:0)/* in the tutorial he stays a shadow: the cracks only flare when the fist closes */:rage>.5?1:idle||v>3.1?(sn(t*2.1)>.55?1:0):0;
  const dr=dg?w0/3:0,pull=dg?sn(dr*PI*2)*.5+.5:0,y0=I.ig||idle?0:-90*(1-ez(v/3.4)),by=br*1.1+up*3-jo*1.6+inn*4-out*3+cr*9-dn*19+(dg?-9+Math.abs(sn(w0*PI/3))*3.5:0)+y0;
  S('bd',[br*.012-up*.07+jo*.03-inn*.16+out*.17-cr*.2+dn*.42+(dg?.2:0),sn(t*.31)*.05-up*.16+(dg?sn(w0*PI/3*1)*.16*(w0<3?1:-1):0),jo*.02+trem*.012],[trem*.5,by,dn*5-cr*4+out*4]);
  const jaw=.44+br*.04+out*.62+cr*.25+dn*.3+(CALL||!idle?up*.15:0)+Math.max(0,trem)*.05*out-inn*.1;
  S('hd',[.16-up*.34-inn*.28+(out&&rr?out*-.08:0)-cr*.18-dn*.22-(dg?.2:0)+(idle?0:.3*(1-ez((v-2.6)/1.2))),sn(t*.4)*.09*(1-rage)+up*.12,jo*.03+trem*.02],[0,8.5,5]);S('jw',[cl(jaw,.05,.85),0,0]);
  S('ey',NO,NO,eye<.02?OF:[1,eye*(rage>.5?1.25:1),1]);const pic=(n,N,s,on=1,rot,pos,o=0)=>{const f=Math.floor(t*s+o)%N;for(let i=0;i<N;i++)S(n+i,rot||NO,pos||NO,i===f&&on?ON:OF);};
  pic('ef',8,11);pic('eh',6,11);pic('eg',8,13,eye>.5);pic('mf',8,13,eye>.5);pic('mr',8,15,out>.55&&!I.ig,[1.42,0,0],[0,98,10]);
  for(const n of ['bd','hd','paR','paL','auR','auL','afR','afL']){S(n+'x',NO,NO,beat?OF:ON);S(n+'y',NO,NO,beat?ON:OF);}
  // the forge in his chest: the hammer is lifted slowly and falls, sparks fly; it beats faster when he rages
  {const H=rage>.5?1.1:2,h=(t%H)/H,lf=h<.78?ez(h/.72):1-Math.pow((h-.78)/.1,2),hz=h>.88?Math.max(0,sn((h-.88)/.12*PI))*.08:cl(lf);S('hm',[0,0,-.5*hz]);const sp=h>.88?Math.floor((h-.88)/.04):9;for(let i=0;i<3;i++)S('sk'+i,NO,NO,i===sp?ON:OF);const g=t*.5;S('g0',[0,0,g]);S('g1',[0,0,-g*12/9+.17]);}
  const g=GRIG(m,S);/* the arms hang from the moving body */g.s('bd',[br*.012-up*.07+jo*.03-inn*.16+out*.17-cr*.2+dn*.42+(dg?.2:0),sn(t*.31)*.05-up*.16+(dg?sn(w0*PI/3)*.16*(w0<3?1:-1):0),jo*.02+trem*.012],[trem*.5,by,dn*5-cr*4+out*4]);
  for(const [s,d] of [['R',1],['L',-1]]){const h=[d*58,20,12];let q=s==='R'?[46+up*19,30+up*(112+jo*6),16+up*4]:[46,27+br*2+up*4,22-up*4],pole=[d*.9,-.55+(s==='R'?up*.5:0),-.7];q[1]+=y0;
   if(inn||out&&rr){const z=Math.max(inn,0);q=mixq(q,[74,62,-14],inn);q=mixq(q,[78,48,18],rr?out:0);}
   if(cr||dn){q=mixq(q,[34,150,26],cr);q=mixq(q,[20,14-jo*2,46],dn);pole=[d*(1-.1*cr),-.4-cr*.1,-.5];}
   if(dg){/* one arm reaches far out and strikes the ground, then drags him while the other one lifts */const u=((w0/6+(d<0?.5:0))%1),pl=u<.55,z=pl?44-u/.55*40:4+ez((u-.55)/.45)*40,l=pl?0:sn((u-.55)/.45*PI)*30;q=[44+l*.35,27+l,z];}
   g.rch('au'+s,'af'+s,h,[d*q[0],q[1],q[2]],pole,[d*.9,.1,-.6]);
   const cl0=s==='R'&&fist||cu&&w0>1.2&&w0<6.4;S('ho'+s,[s==='R'?up*.15:.25+br*.05-out*(rr?.5:0),0,0],NO,cl0?OF:ON);S('hc'+s,NO,NO,cl0?ON:OF);S('pa'+s,[0,0,(s==='R'?1:-1)*((s==='R'?up*.35:0)+cr*.4+br*.02+(rr?out*.14:0))]);}
  CLOTH(I,S,g,t,out,jo);
  const turn=t*.07+up*.5,big=out*9+up*7+cr*5-inn*7;for(let i=0;i<NS;i++){const w=i/NS*6.283,on=idle||v>.9+i*.16,A=w+turn,r=62+big+sn(t*.7+i*2)*1.6+jo*2,dx=cs(A)*r-cs(w)*62,dy=sn(A)*r-sn(w)*62+y0+up*5-dn*12;S('s'+i,[0,0,turn],[dx,dy,0]);const fl=(Math.floor(t*11)+i*5)%6;/* tail of fire against the turning */for(let f=0;f<6;f++)S('f'+f+'_'+i,[0,0,w+PI],[cs(w)*62,92+sn(w)*62,-30],on&&fl===f?(rage>.5?[1.25,1.35,1.25]:ON):OF);}
  ['sw','wx','wp','wh'].forEach((n,i)=>{const A=[2.72,2.1,1.04,.42][i]+sn(t*.5+i*1.7)*.04,r=96+big*.9;S(n,[0,sn(t*.4+i)*.25,A-PI/2],[cs(A)*r*1.02,82+sn(A)*r*.66+sn(t*.7+i*2)*3+y0-dn*10,[-24,-24,2,16][i]]);pic(n+'f',6,11,idle||v>3.1,0,0,i*2);});
  const zi=cu&&w0>3.72&&w0<6.6?Math.min(2,Math.floor((w0-3.72)/.1)):-1;for(let i=0;i<3;i++)S('z'+i,NO,NO,i===zi?ON:OF);pic('zf',6,12,zi===2&&w0>3.95&&w0<5.9);return true;}
 return true;};

/* ---------- part 3: what happens in the game ---------- */
// a smooth curve through keys [t, a, b, c …]: every value has its own speed, nothing ever jumps (cubic Hermite, finite differences, no overshoot at still points)
const curve=K=>{const n=K.length,N=K[0].length,M=K.map((k,i)=>k.map((v,j)=>{if(!j||i===0||i===n-1)return 0;const a=(v-K[i-1][j])/(k[0]-K[i-1][0]),b=(K[i+1][j]-v)/(K[i+1][0]-k[0]);return a*b<=0?0:2*a*b/(a+b);}));
 return t=>{if(t<=K[0][0])return K[0].slice(1);if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(t-K[i][0])/h,u2=u*u,u3=u2*u,o=[];for(let j=1;j<N;j++)o.push((2*u3-3*u2+1)*K[i][j]+(u3-2*u2+u)*h*M[i][j]+(3*u2-2*u3)*K[i+1][j]+(u3-u2)*h*M[i+1][j]);return o;};};
const sph=(c,r,a,p)=>[c[0]+sn(a)*cs(p)*r,c[1]+sn(p)*r,c[2]+cs(a)*cs(p)*r],mixv=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),lerpL=(a,b,t)=>{const o={};for(const q in a)o[q]=Array.isArray(a[q])?mixv(a[q],b[q],t):a[q]+(b[q]-a[q])*t;return o;};
window.CINEMA=api=>{const {cam,G,MODELS,LIGHT,SND,sfx,$,stage,BS,groundAt,burst,BOOT,gameLight}=api,T=window.TOUR,X={far:0,api};
 // the camera stands at eye and looks at look; the picture stays the same whatever D is, D only tells the fog how far to draw
 const aim=(eye,look,fov,roll=0,D=150)=>{const d=[look[0]-eye[0],look[1]-eye[1],look[2]-eye[2]],L=Math.hypot(...d)||1,u=d.map(v=>v/L);cam.tgt[0]=eye[0]+u[0]*D;cam.tgt[1]=eye[1]+u[1]*D;cam.tgt[2]=eye[2]+u[2]*D;cam.dist=D;cam.pitch=-Math.asin(cl(u[1],-1,1));cam.yaw=Math.atan2(-u[0],-u[2]);cam.fov=fov;cam.roll=roll;cam.auto=false;};
 const eyeOf=()=>sph(cam.tgt,cam.dist,cam.yaw,cam.pitch),cap=(t,cls='')=>{const e=$('filmcap');if(!e||e.dataset.t===t)return;e.dataset.t=t;e.className=cls;if(t){e.textContent=t;void e.offsetWidth;e.className=cls+' on';}},flash=(ms=160)=>{const f=$('flashfx');if(!f)return;f.classList.add('on');setTimeout(()=>f.classList.remove('on'),ms);};
 const shakeCam=d=>{G.shake*=Math.exp(-4*d);const a=api.SET.shake?G.shake:0;cam.sh=[0,0,0].map(()=>(Math.random()-.5)*a*1.4);},inst=(id,x,y,z,o={})=>({m:MODELS[id],x,y,z,ry:0,s:1,anim:'Idle',t:Math.random()*3,lk:1,ig:1,...o});
 const pt=(x,y,z,vx,vy,vz,life,c,s,g=0,c2)=>{if(G.pt.length<228)G.pt.push({x,y,z,vx,vy,vz,life,max:life,c,s,g,...(c2?{c2}:{})});};
 // one falling meteor, in film and game: it comes out of the sky along dir and lands at (x,y,z) after T seconds
 const DIR=[-.34,1,.52],DN=Math.hypot(...DIR);
 const met=(x,y,z,T0,s=1,o={},V=DIR)=>({x,y,z,t:0,T:T0,s,V,I:inst('c_meteor',x,y+900,z,{anim:'Fall',s:.7*s,ry:Math.atan2(V[0],V[2]),rx:Math.acos(V[1]/Math.hypot(...V)),tour:1,far:1,...o})}),
  metStep=(q,d,v=210)=>{q.t+=d;const H=Math.max(0,q.T-q.t)*v;Object.assign(q.I,{x:q.x+q.V[0]*H,y:q.y+2+q.V[1]*H,z:q.z+q.V[2]*H});return q.t>=q.T;};

 /* ===== the opening film: one shot, 35 seconds =====
    0–12 the last battle round the altar (Volcano Forge of the tour) · 12 a mountain of fire falls, the relics are torn away · 12–28 the camera follows the blade over five worlds, night turns into day
    · 28.5 it lands beside the sleeping hero in the meadow · 32 title. The short version starts at 27.2. Waits when the ground ahead is not built yet. */
 const LEN=35,CUT=27.2,ZA=324,ZE=30,px=z=>T.pathX(z),HIT=12;
 const SH=curve([[0,17,.25,.02,0,-3,.6],[2.6,34,.75,.05,0,-7,.68],[5.2,58,1.35,.13,0,-8,.74],[7.6,72,2,.17,0,-6,.8],[9.4,70,2.45,.1,0,4,.9],[11.3,64,2.72,.02,0,34,1.02],[12.1,64,2.95,.04,0,30,1.02],[13.7,60,4.3,.4,0,-2,1],[15.8,46,5.9,.3,-46,-4,.95],[18.2,38,5.45,.16,-26,0,.95],[21,52,6.9,.3,-54,-6,1],[23.8,40,8.1,.12,-4,2,.9],[26.4,58,7,.3,-40,-12,.95],[28.6,50,6.5,.26,0,2,.8],[30.4,40,6,.2,0,0,.72],[32.6,58,5.6,.16,0,10,.72],[LEN,104,5.25,.2,0,22,.7]]),
  FY=curve([[HIT,52],[13.4,190],[15.4,128],[18,104],[20.4,118],[23,92],[25.4,104],[27.4,74],[28.5,34]]),ramp=u=>{u=cl(u);const r=.14,a=x=>x<r?x*x/(2*r):x-r/2;return u<1-r?a(u)/(1-r):1-(1-u)*(1-u)/(2*r)/(1-r);};
 const posZ=t=>(ZA+(ZE-ZA)*ramp((t-HIT-.15)/(28.5-HIT-.15)))*BS;
 const top=(x,z)=>T.ST.top(cl(Math.floor(x/BS),1,48),cl(Math.floor(z/BS),1,T.ST.LEN-2))*BS;
 const relicAt=(F,t)=>{if(t<HIT)return [F.A[0],F.A[1]+26,F.A[2]];const z=posZ(t),u=cl((t-HIT)/2),w=cl((28.5-t)/3);return [(px(z/BS)*BS)*Math.min(1,u)+F.A[0]*(1-Math.min(1,u))+sn(t*1.1)*26*u*w+(1-cl((28.5-t)/5))*F.L[0],FY(t)[0],z];};
 const F={on:false};X.film=F;
 F.seen=()=>{try{return !!localStorage.getItem('momo3d-film');}catch(e){return false;}};
 F.open=(full)=>{if(!T||!T.ready||F.on)return;const short=!full&&F.seen();Object.assign(F,{on:true,t:short?CUT:0,short,wait:1,w0:performance.now(),k:{},me:[],fx:[],rate:1,out:0,mt:0,cur:null});try{localStorage.setItem('momo3d-film','1');}catch(e){}
  document.body.classList.add('filming');T.film=F;T.win=[200,130];T.bias=-40;T.fadeF=1;stage.classList.add('film');const ax=px(ZA)*BS;F.A=[ax,top(ax,ZA*BS),ZA*BS];F.L=[16,0];F.E=[px(ZE)*BS+16,0,ZE*BS];F.E[1]=top(F.E[0],F.E[2]);const cn=$('cine');cn.classList.add('on');requestAnimationFrame(()=>cn.classList.add('bars'));cn.querySelector('.cskip').textContent='Any key / tap to skip';
  F.build();cap(short?'':'Long ago, three relics kept the realm safe.');};
 F.build=()=>{const A=F.A,Ins=[],put=(id,x,z,o)=>{const I=inst(id,x,top(x,z)+(o&&o.oy||0),z,{tour:1,...o});Ins.push(I);return I;};F.al=put('c_altar',A[0],A[2],{s:1.1});F.re=[0,1,2].map(i=>inst('c_relic'+i,0,0,0,{tour:1,far:1,s:.6,anim:'Float'}));
  F.he=['old_blade','old_bow','old_hammer'].map((id,i)=>{const a=i*2.094+.5,x=A[0]+sn(a)*27,z=A[2]+cs(a)*27;return put(id,x,z,{ry:a,s:.62,anim:'Attack',a0:a,ig:0,wtype:['blade','bow','hammer'][i]});});
  F.ba=[];for(let i=0;i<7;i++){const a=3.25+i*.48,r=46+rn(i,3)*40;F.ba.push(put('c_banner',A[0]+sn(a)*r,A[2]+cs(a)*r,{s:.7,ry:a+rn(i)*.6,anim:'Wind'}));}
  F.so=[];for(let i=0;i<22;i++)F.so.push(inst('dark_sol',0,0,0,{tour:1,s:.62,ig:0,a0:rn(i,1)*6.283,T:3.2+rn(i,2)*1.6,p:rn(i,4)*4,wtype:'spear',anim:'Run'}));
  const E=F.E,own=api.hero();F.sl=(own?[own]:['momo','rook','rusty']).map((h,i,L)=>{const a=(own?2.5:1.75+i*.95),x=E[0]+sn(a)*17,z=E[2]+cs(a)*17;return inst('tut_elder',x,top(x,z),z,{m:api.heroBody(h),tour:1,s:.6,ig:0,ry:a+PI/2,anim:'Idle',ovr:{l:1.45,y:2.6,s:[1,1,1]},t:i});});F.cf=put('c_fire',E[0]-4,E[2]+17,{s:.22,anim:'Burn'});F.ins=Ins;};
 F.close=()=>{if(!F.on)return;F.on=false;document.body.classList.remove('filming');T.film=null;T.win=null;T.bias=20;X.far=0;stage.classList.remove('film');const cn=$('cine');cn.classList.remove('bars');setTimeout(()=>{if(G.state!=='cine'&&G.state!=='fly')cn.classList.remove('on');cn.querySelector('.cskip').textContent='E / tap to skip';},400);cap('');const tt=$('filmtitle');if(tt)tt.className='';F.ins=F.so=F.me=F.fx=[];cam.sh=[0,0,0];G.pt=[];G.fxs=[];T.go(-1);};
 F.skip=()=>{if(F.on&&!F.out&&!F.wait)F.out=.001;else if(F.on&&F.wait&&performance.now()-F.w0>500)F.out=.001;};
 for(const ev of ['keydown','pointerdown'])addEventListener(ev,e=>{if(F.on&&performance.now()-F.w0>700&&!(e.repeat)){e.preventDefault();e.stopPropagation();F.skip();}},true);
 const once=(n,x,f)=>{if(F.t>=x&&!F.k[n]){F.k[n]=1;if(!(F.short&&x<CUT))f();}};
 // one frame: returns the same record as TOUR.step (light, sky, fade)
 F.step=(dt,ms)=>{const d=Math.min(dt,.05);T.t+=d;const r0=relicAt(F,F.t),zc=Math.max(120,r0[2]),front=T.stream(zc,F.wait?40:Math.max(10,d*300));
  let gap=1e9;for(const c of T.Q)if(!c.built&&c.cz<zc+60&&c.cz>zc-180)gap=Math.min(gap,Math.max(0,zc-c.cz));if(F.wait){if(gap>120&&performance.now()-F.w0>(F.short?500:1500))F.wait=0;else if(performance.now()-F.w0>20000)F.wait=0;}
  const want=F.wait?0:F.t<HIT||F.t>27.5?1:cl((gap-40)/70,.12,1);F.rate+=(want-F.rate)*Math.min(1,d*(want<F.rate?6:2.5));if(F.wait)F.rate=1;const dd=F.wait?0:d*F.rate;F.t+=dd;const t=F.t;F.mt+=d;
  // ---- battle
  const A=F.A,hit=t-HIT;if(t<16){F.so.forEach((I,i)=>{const u=((t+I.p)/I.T)%1,n=Math.floor((t+I.p)/I.T),a=I.a0+rn(i,n,5)*2.2,r=u<.66?112-(112-32)*(u/.66):32;if(hit<0){if(I.n!==n){if(I.n!=null&&t>.3){burst(I.x,I.y+6,I.z,[.16,.1,.2],9,34,1.5,40);}I.n=n;}I.x=A[0]+sn(a)*r;I.z=A[2]+cs(a)*r;I.y=top(I.x,I.z);I.ry=a+PI;I.s=F.ey&&Math.hypot(I.x-F.ey[0],I.z-F.ey[2])<26?.001:.62;const an=u<.66?'Run':'Attack';if(I.anim!==an){I.anim=an;I.t=0;}}else thrown(I,hit,i,d);});
   F.he.forEach((I,i)=>{if(hit<0){I.ry=I.a0+sn(t*.8+i*2)*.5;if(t>10.4&&I.anim!=='Idle'){I.anim='Idle';I.t=0;}}else thrown(I,hit,i+40,d);});if(hit>0)F.ba.forEach((I,i)=>thrown(I,hit,i+60,d));}
  // stones out of the sky, more and more of them
  if(t>1.6&&t<HIT&&!F.wait){F.nx=(F.nx??2)-dd;if(F.nx<=0){F.nx=1.25-t*.085;const a=Math.random()*6.283,r=70+Math.random()*130,x=cl(A[0]+sn(a)*r,12,286),z=A[2]+cs(a)*r;F.me.push(met(x,top(x,z),z,1.5,1+Math.random()*.7));}}
  once('big',9.4,()=>{const q=met(A[0],A[1],A[2],HIT-9.4,11,{},[-.42,.46,.78]);F.me.push(q);q.big=1;sfx('rumble',1.3);});
  F.me=F.me.filter(q=>{if(!metStep(q,dd,q.big?330:230))return true;if(!q.big){burst(q.x,q.y+3,q.z,[1,.5,.15],16,80,2,60);burst(q.x,q.y+2,q.z,[.3,.22,.25],12,50,2.4,60);G.shake=Math.max(G.shake,1.2);sfx('thud',.5);F.fx.push(inst('c_crater',q.x,q.y-.5,q.z,{tour:1,s:.8}),inst('c_fire',q.x,q.y,q.z,{tour:1,s:.5,anim:'Burn'}));}return false;});
  once('hit',HIT,()=>{flash(420);G.shake=7;sfx('slam',1.5);sfx('breakk',1.4);sfx('lavahit',1.4);for(let i=0;i<3;i++)G.fxs.push({id:'ring',x:A[0],y:A[1]+1+i,z:A[2],ry:0,t:-i*.12,life:.8,s:.9,grow:2.6});for(let i=0;i<5;i++)burst(A[0],A[1]+10,A[2],i%2?[1,.6,.2]:[1,.9,.6],40,170,3,30);for(let i=0;i<11;i++){const a=i*.9,r=16+rn(i)*60,x=A[0]+sn(a)*r,z=A[2]+cs(a)*r;F.fx.push(inst('c_fire',x,top(x,z),z,{tour:1,s:.6+rn(i,2)*.6,anim:'Burn'}));}F.fx.push(inst('c_crater',A[0],A[1],A[2],{tour:1,s:3.4}));});
  if(hit>0&&hit<1.4)G.shake=Math.max(G.shake,2.4*(1.4-hit));
  // ---- relics
  const P=relicAt(F,t),near=sn(t*1.4)*1.3;F.re.forEach((I,i)=>{if(t<HIT){const a=i*2.094+t*.35;I.x=A[0]+sn(a)*(i?10:0)+(i?0:sn(t*.35)*0);I.z=A[2]+cs(a)*(i?10:0);I.y=A[1]+17+near+(i?0:3);}else if(i){const u=hit,a=i===1?1.25:-1.25;I.x=A[0]+sn(a)*u*190;I.z=A[2]-cs(a)*u*150;I.y=A[1]+20+u*230-u*u*18;I.rx=u*9;if(u<4)pt(I.x,I.y+10,I.z,0,0,0,.8,i===1?[.55,1,.7]:[.5,.75,1],2.2,0);}
   else{const fl=t<28.5;I.x=P[0];I.z=P[2];I.s=.6+.35*cl(hit/2)*cl((28.5-t)/2.5);I.y=fl?P[1]-11:F.E[1];if(fl){const v=posZ(t)-posZ(t-.05);I.rx=-1.25*cl(-v/6);I.rz=sn(t*2.1)*.35;I.anim='Float';I.t=0;for(let q=0;q<4;q++)pt(I.x+(Math.random()-.5)*6,I.y+11+(Math.random()-.5)*6,I.z+6+q*2.5,(Math.random()-.5)*9,-3,10,1.1,q%2?[.75,.93,1]:[1,.96,.75],.7+Math.random()*.7,2,[.35,.6,1]);}else{I.anim='In the ground';I.x=F.E[0];I.z=F.E[2];}}});
  once('land',28.5,()=>{const E=F.E;G.shake=2.2;sfx('thud',1);sfx('checkpoint',1);G.fxs.push({id:'ring',x:E[0],y:E[1]+.6,z:E[2],ry:0,t:0,life:.7,s:.5,grow:2.2});burst(E[0],E[1]+3,E[2],[.75,.93,1],34,80,1.8,40);burst(E[0],E[1]+2,E[2],[1,.65,.82],30,70,1.6,30);});
  if(t>28.5&&Math.random()<d*26)pt(F.E[0]+(Math.random()-.5)*16,F.E[1]+2,F.E[2]+(Math.random()-.5)*16,0,16,0,1.3,[.8,.95,1],1.2,-4);
  // the sleepers wake up
  F.sl.forEach((I,i)=>{const w=t-29.4-i*.28;if(w<0){I.anim='Idle';return;}const u=ez(w/.7);I.ovr={l:1.45*(1-u),y:2.6*(1-u)+sn(u*PI)*3,s:[1,1,1]};const a=Math.atan2(F.E[0]-I.x,F.E[2]-I.z);I.ry+=Math.atan2(sn(a-I.ry),cs(a-I.ry))*Math.min(1,d*4*u);});
  // ---- words and sounds
  once('c2',5.6,()=>cap('Then the sky itself fell.'));once('c3',9.2,()=>cap(''));once('c4',14.2,()=>cap('The heroes were gone. The relics were torn away.'));once('c5',19,()=>cap(''));once('c6',21.4,()=>cap('But one of them came down where somebody was sleeping.'));once('c7',27.6,()=>cap(''));
  once('tt',31.7,()=>{const e=$('filmtitle');if(e)e.className='on';sfx('victory',1);});if(F.short&&t>31.7&&!F.k.tt2){F.k.tt2=1;const e=$('filmtitle');if(e)e.className='on';}if(Math.random()<d*3&&t<HIT&&!F.wait)sfx(['clank','swing_blade','hit_metal','swing_hammer'][Math.floor(Math.random()*4)],.25+Math.random()*.2);
  X.music=F.wait?null:t<HIT?'boss7':t<HIT+1.3?null:'title';X.L=t<7?1:2;
  // ---- camera: always round the relic, a moment behind it
  {const K=SH(t),tl=Math.max(t<HIT?0:HIT,t-.32),C=relicAt(F,t<HIT?t:tl);if(t>28.5){C[0]=F.E[0];C[2]=F.E[2];C[1]=C[1]+(F.E[1]+9-C[1])*ez((t-28.5)/.8);}if(t>=HIT&&t<HIT+2){const u=ez((t-HIT)/2);C[1]=A[1]+26+(C[1]-A[1]-26)*u;}
   let eye=sph(C,K[0],K[1],K[2]);const look=[C[0],C[1]+K[4],C[2]+K[3]];if(t<HIT)look[1]-=6;let fl=0;for(const [i,j] of [[0,0],[8,0],[-8,0],[0,8],[0,-8]])fl=Math.max(fl,top(eye[0]+i,eye[2]+j));const need=Math.max(0,fl+7-eye[1]);F.lift=(F.lift||0)+(need-(F.lift||0))*Math.min(1,d*(need>(F.lift||0)?9:2));eye[1]+=F.lift;
   F.ey=eye;aim(eye,look,K[5],sn(t*.5)*.05*(t>13&&t<28?1:.3),150);shakeCam(d);X.far=90;}
  // ---- light: fire and night, then world after world into the morning
  const fb=cl((cam.tgt[2]*.25+P[2]*.75)/BS/50-.5,0,6),b=Math.floor(fb),u=ez(fb-b),B=T.BIO,La=lerpL(B[b].light,B[Math.min(6,b+1)].light,u),war=1-ez((t-14)/3.5),L=lerpL(La,WAR,war*.9),bg=i=>T.mixHex(B[b].bg[i],B[Math.min(6,b+1)].bg[i],u),sky=war>.02?'linear-gradient('+T.mixRgb(bg(0),'#12060e',war)+','+T.mixRgb(bg(1),'#c2441c',war)+')':'linear-gradient('+bg(0)+','+bg(1)+')';
  // ---- what is drawn
  const Lx=[],vis=z=>z>zc-T.win[0]-20&&z<zc+T.win[1]+30;for(const c of T.Q)if(c.built&&vis(c.cz)&&c.cz<349*BS){Lx.push(c.I);if(c.W)Lx.push(c.W);}for(const I of T.props)if(vis(I.z)&&I.z<349*BS&&Math.hypot(I.x-A[0],I.z-A[2])>62&&Math.hypot(I.x-F.E[0],I.z-F.E[2])>86)Lx.push(I);for(const I of T.mobs){if(!vis(I.z)||I.z>300*BS||I.z<46*BS)continue;if(I.boss)I.ry=Math.atan2(P[0]-I.x,P[2]-I.z);Lx.push(I);}
  if(t<17)Lx.push(...F.ins.filter(I=>I!==F.cf),...F.so,...F.he,...F.ba.filter(I=>!F.ins.includes(I)));if(t>24)Lx.push(F.cf,...F.sl);for(const I of F.fx)if(vis(I.z))Lx.push(I);for(const q of F.me)Lx.push(q.I);Lx.push(...(t<18?F.re:[F.re[0]]));T.list=F.wait?[]:[...new Set(Lx)];
  // ---- embers over the war, petals over the meadow
  if(!F.wait&&Math.random()<d*34){const c=cam.tgt;if(t<15)pt(c[0]+(Math.random()-.5)*190,A[1]+Math.random()*50,c[2]+(Math.random()-.5)*190,-14,16,20,2,[1,.5,.18],1.1,0);else if(P[2]<50*BS)pt(c[0]+(Math.random()-.5)*190,40+Math.random()*60,c[2]+(Math.random()-.5)*190,9,-8,5,3,[1,.7,.85],1,0);}
  // ---- end
  if(t>=LEN-.1&&!F.out)F.out=.001;if(F.out){F.out+=d;if(F.out>.7){F.close();return {light:L,bg:sky,fade:1,name:B[0].n,future:false};}}
  F.fa=F.wait?1:Math.max(0,(F.fa??1)-d*1.1);if(F.fa<=0&&F.wait===0)F.fa=0;return {light:L,bg:sky,fade:Math.max(F.fa,F.out/.6),name:'',future:false,silent:1};};
 const WAR={sd:[-.5,.6,.45],sc:[1.25,.66,.42],sk:[.5,.36,.42],gd:[.42,.2,.16],li:1.1,glw:1.1};
 const thrown=(I,h,i,d)=>{const a=Math.atan2(I.x-F.A[0],I.z-F.A[2]);if(!I.v){I.v=[sn(a)*(70+rn(i)*90),60+rn(i,2)*80,cs(a)*(70+rn(i)*90)];I.y+=1;if(I.m.kind==='villager')I.anim='Hurt';}I.v[1]-=120*d;I.x+=I.v[0]*d;I.z+=I.v[2]*d;I.y+=I.v[1]*d;const g=top(cl(I.x,7,290),I.z);if(I.y<g+1){I.y=g+1;I.v=[I.v[0]*.9,0,I.v[2]*.9];}I.ovr={l:Math.min(1.5,h*4)*(i%2?1:-1),y:1.4,s:[1,1,1]};};

 /* ===== the meteor night: after the last lesson of the tutorial =====
    One shot of 12 s: the light dies, behind the glade he rises (only a black shape against a burning sky), lifts an arm, closes the fist, the stones fall, one of them throws the hero back to the start. Then the run: fire behind, rings in front, the orb shields whoever reaches it. */
 const DOOM={sd:[.1,.5,.86],sc:[1.05,.42,.24],sk:[.34,.23,.34],gd:[.34,.14,.12],li:1,glw:1.2};X.DOOM=DOOM;
 const D={on:false};X.doom=D;const DL=12.6,T_HIT=8.9,G0=()=>{const z=9.5*BS,x=30.5*BS;return [x,groundAt(x,z,200),z];};
 D.start=D.start2=()=>{const p=G.p;if(D.on)return;Object.assign(D,{on:true,st:'film',t:0,k:{},me:[],fx:[],nx:.5,eye0:eyeOf(),look0:[...cam.tgt],fov0:cam.fov||.55,p0:[p.x,p.y,p.z],u:0,wall:0,hits:0,dome:0,lk:0,n:0});Object.assign(p,{vx:0,vy:0,vz:0,atk:null,roll:0,glide:false});
  const I=inst('maker',30.5*BS,-640,1270,{far:1,s:5,ry:PI,ct:0,anim:'Call the meteors'});D.I=I;G.insts.push(I);api.sync();G.state='doom';const cn=$('cine');cn.classList.add('on');requestAnimationFrame(()=>cn.classList.add('bars'));cn.querySelector('.cskip').textContent='E / tap to skip';$('hud').classList.add('fly');$('prompt').classList.remove('on');stage.classList.add('doom');sfx('rumble',1.2);};
 const at=(n,x,f)=>{if(D.t>=x&&!D.k[n]){D.k[n]=1;f();}};
 const DS=curve([[0,46,2.6,.5,0,6,.6],[2,34,3.05,.14,30,10,.8],[4.4,31,3.12,.06,120,50,.94],[6.6,33,3.17,.05,120,72,1.04],[8,36,3.1,.06,110,64,1.04],[9.1,58,2.9,.2,20,6,1],[10.4,74,2.72,.3,24,0,1],[DL,98,PI,.4,40,2,1]]);
 const land=(q,n=1)=>{burst(q.x,q.y+3,q.z,[1,.5,.15],14,80,2,60);burst(q.x,q.y+2,q.z,[.32,.24,.24],10,46,2.3,60);G.shake=Math.max(G.shake,1.5*n);api.at(q.x,q.z);sfx('slam',.5*n);sfx('fireroar',.35*n);api.at();const c=inst('c_crater',q.x,q.y-.4,q.z,{s:.55*q.s}),f=inst('c_fire',q.x,q.y,q.z,{s:.3*q.s,anim:'Burn',u:1});D.fx.push({I:c,f,t:0,x:q.x,z:q.z,y:q.y,r:5.2*q.s,life:q.life||6});G.insts.push(c,f);api.sync();};
 const fall=(x,z,T0,s=1,o={})=>{const y=groundAt(x,z,200);if(y<-900)return null;const q=met(x,y,z,T0,s,{tour:0},o.V||DIR);Object.assign(q,o);D.me.push(q);G.insts.push(q.I);api.sync();return q;},drop=S=>{if(S.size){G.insts=G.insts.filter(I=>!S.has(I));api.sync();}};
 const mets=d=>{const off=new Set();for(const q of D.me){if(metStep(q,d,q.v||200)){q.x9=1;off.add(q.I);if(!q.quiet)land(q);if(q.f)q.f();}else if(q.mark&&q.T-q.t<1.5)for(let i=0;i<3;i++)G.fxs.push({id:'mark',x:q.x,y:q.y+.5+i*.05,z:q.z,ry:D.t*3,t:0,life:.05,s:.62*q.s*(.55+.45*cl(1-(q.T-q.t)/1.5))});}D.me=D.me.filter(q=>!q.x9);for(const c of D.fx){c.t+=d;const u=cl(c.t/.25)*cl((c.life-c.t)/.8);c.f.u=Math.max(.01,u);if(c.t>c.life&&!c.cold){c.cold=1;off.add(c.f);}}drop(off);};
 const dark=d=>{D.u=Math.min(1,D.u+d/2.6);const k=e5(D.u);LIGHT.cin=lerpL(LIGHT.sun,DOOM,k*(D.calm?1-.35*D.calm:1));gameLight('cin');};
 D.skip=()=>{if(D.on&&D.st==='film'&&D.t<DL-1.2){D.t=DL-1.2;D.sk=1;for(const q of D.me)q.quiet=1;}};
 // one frame of the film
 D.film=dt=>{const d=dt,p=G.p,I=D.I;D.t+=d;const t=D.t,S=G0();dark(d);X.far=60;X.music=t<3?null:'boss7';X.L=t<6?1:3;I.ct=Math.max(0,t-.6)*1.09;I.y=-720+e5((t-.9)/4)*620;
  at('a',.9,()=>{sfx('rumble',1.4);cap('');});at('b',3.1,()=>{sfx('roar_forge',1);G.shake=2.4;});at('w',3.7,()=>cap('“Bring back what I made.”','voice'));at('w2',6.9,()=>cap(''));at('c',6.4,()=>{flash(140);G.shake=4;sfx('slam',1.4);sfx('breakk',1.2);});
  if(t<3.6)G.shake=Math.max(G.shake,.35);if(t>6.5&&t<DL){D.nx-=d;if(D.nx<=0){D.nx=.17;const a=Math.random();fall((14+a*32)*BS,(20+Math.random()*78)*BS,1.15,.9+Math.random()*.8,{v:300,life:9,V:[-.42,.5,1]});}}
  at('m',T_HIT-1.5,()=>{const q=fall(D.p0[0]+6,D.p0[2]+13,1.5,2.4,{v:240,life:30});if(q)q.f=()=>{flash(260);G.shake=6;};});
  // he is thrown through the whole glade
  const h=t-T_HIT;if(h<0){const w=Math.PI*.0;p.ry+=Math.atan2(sn(w-p.ry),cs(w-p.ry))*Math.min(1,d*3);api.hero3(t>7.6?'Hurt':'Idle');G.pI.ovr=null;p.y=D.p0[1];}
  else{const u=cl(h/1.65),e=u,H=sn(u*PI)*46;p.x=D.p0[0]+(S[0]-D.p0[0])*e;p.z=D.p0[2]+(S[2]-D.p0[2])*e;const g=groundAt(p.x,p.z,200);p.y=(D.p0[1]+(S[1]-D.p0[1])*u)+H;if(u>=1)p.y=S[1];const up=ez((h-2.5)/.8);api.hero3('Hurt');G.pI.ovr=u<1?{l:-h*7,y:4*sn(u*PI),s:[1,1,1]}:{l:-1.5*(1-up),y:2.4*(1-up),s:[1,1,1]};if(h>3)api.hero3('Idle');if(u<1&&G.pt.length<220)pt(p.x,p.y+6,p.z,0,0,0,.6,[.4,.34,.34],2.4,0);if(u>=1&&!D.k.g){D.k.g=1;G.shake=3;sfx('thud',1.2);burst(p.x,S[1]+1,p.z,[.55,.45,.35],30,70,2,70);}}
  Object.assign(G.pI,{x:p.x,y:p.y,z:p.z,ry:p.ry});mets(d);
  {const K=DS(t),w=1-e5(t/1.7),C=[p.x,p.y+6,p.z];if(h>0)C[1]=p.y*.5+S[1]*.5+6;let eye=sph(C,K[0],K[1],K[2]);const f=groundAt(eye[0],eye[2],400);eye[1]=Math.max(eye[1],(f>-900?f:0)+5);let look=[C[0]+(I.x-C[0])*.16*cl(K[3]/120),C[1]+K[4],C[2]+K[3]];if(w>0){eye=mixv(eye,D.eye0,w);look=mixv(look,D.look0,w);}if(D.sk){D.sk2=D.sk2||{e:eyeOf(),l:[...cam.tgt],t:0};D.sk2.t+=d;}aim(eye,look,K[5]*(1-w)+D.fov0*w,0,150);shakeCam(d);}
  if(t>=DL){D.go();}};
 D.go=()=>{const p=G.p,S=G0();Object.assign(p,{x:S[0],y:S[1]+.1,z:S[2],vx:0,vy:0,vz:0,ry:0,hp:api.maxHP(),inv:1.5,ground:true});G.pI.ovr=null;G.cp={x:S[0],y:S[1],z:S[2]};D.st='run';stage.classList.add('doomrun');D.rt=0;D.wall=-10;D.nx=.6;G.state='play';const cn=$('cine');cn.classList.remove('bars');setTimeout(()=>cn.classList.remove('on'),500);$('hud').classList.remove('fly');cap('');api.toast('RUN! Get to the orb!',3);api.tutShow();api.prev();sfx('fanfare',.8);
  // burning beams across the way: jump over them
  D.log=[];for(const z of [30,51,73])for(let x=21;x<=40;x+=2){const X0=x*BS+3,Z0=z*BS+3+sn(x)*3,y=groundAt(X0,Z0,200);if(y<-900)continue;const f=inst('c_fire',X0,y,Z0,{s:.3,anim:'Burn',u:.9});G.insts.push(f);D.log.push({x:X0,z:Z0,y,f});}D.wf=[];for(let i=0;i<15;i++){const f=inst('c_fire',0,-900,0,{s:.62+rn(i)*.3,anim:'Burn'});G.insts.push(f);D.wf.push(f);}api.sync();};
 // the run
 D.run=d=>{const p=G.p,I=D.I,ob=G.rune,oz=ob.z;D.t+=d;D.rt+=d;dark(d);X.far=60;X.music='boss7';X.L=3;const near=Math.hypot(p.x-ob.x,p.z-ob.z);
  if(D.st==='run'){/* his eyes stay over the trees at the top of the picture, however near you are */I.y+=(40+(I.z-p.z)*.155-525-I.y)*Math.min(1,d*1.6);/* the way is the way: nobody gets lost behind a tree */{const w=WAY(p.z/BS+1)[0]-.9;p.x=cl(p.x,(30.5-w)*BS,(30.5+w)*BS);}
   // he closes his fist again and again
   I.ct=6.4+(D.rt%3.1)*.8;if(D.rt%3.1<d&&D.rt>1){G.shake=Math.max(G.shake,1.4);sfx('slam',.5);}
   D.nx-=d;if(D.nx<=0){D.nx=Math.max(.42,.8-D.rt*.014);D.n++;const aimd=D.n%3===0,x=aimd?p.x+p.vx*.9:p.x+(Math.random()-.5)*72,z=aimd?p.z+p.vz*.9+6:p.z+18+Math.random()*92;if(z<oz-26&&x>17*BS&&x<44*BS)fall(x,z,aimd?1.35:1.5,1,{mark:1,hurt:1,life:3.6,f(){if(Math.hypot(p.x-this.x,p.z-this.z)<8.4&&p.y-this.y<16&&p.roll<=0)hit(this.x,this.z);}});if(D.n%2)fall((6+Math.random()*48)*BS,p.z+60+Math.random()*130,1.4,1.5,{life:3,v:260,V:[-.42,.5,1]});}
   // fire follows him
   if(D.rt>1.6)D.wall+=d*Math.max(23,Math.min(40,(p.z-D.wall)*.24));D.wall=Math.min(D.wall,p.z-1,oz-48);if(p.z<D.wall+5){p.vz=Math.max(p.vz,70);hit(p.x,D.wall-6);}for(const q of D.log)if(Math.abs(p.x-q.x)<6&&Math.abs(p.z-q.z)<4&&p.y-q.y<6.5&&p.roll<=0){hit(q.x,q.z+(p.z>q.z?-4:4));}
   for(const c of D.fx)if(!c.cold&&c.t>.2&&c.t<c.life-.6&&Math.hypot(p.x-c.x,p.z-c.z)<c.r*.72&&p.y-c.y<5&&p.roll<=0)hit(c.x,c.z);
   if(near<30){D.st='safe';stage.classList.remove('doomrun');D.dome=0;sfx('checkpoint',1.2);sfx('victory',.8);flash(140);G.shake=2;api.toast('The orb shields you! Touch it with E.',4);G.fxs.push({id:'ring',x:ob.x,y:ob.y||p.y+.5,z:ob.z,ry:0,t:0,life:.9,s:1.6,grow:6});for(const q of D.me)if(Math.hypot(q.x-ob.x,q.z-ob.z)<60)q.quiet=1;p.hp=api.maxHP();api.hearts();}}
  else{D.dome=Math.min(1,D.dome+d*1.6);D.calm=Math.min(1,(D.calm||0)+d*.25);I.ct=Math.min(10.8,(I.ct<9?9:I.ct)+d*.5);I.y-=d*7*D.calm;D.wall+=(Math.min(oz-52,D.wall+30)-D.wall)*Math.min(1,d*.8);D.nx-=d;if(D.nx<=0){D.nx=.5+Math.random()*.5;const a=Math.random()*6.283,r=54+Math.random()*50;fall(ob.x+sn(a)*r,ob.z+cs(a)*r*.8,1.3,1.1,{life:4,v:240,V:[-.3,.6,.9]});}
   const y=groundAt(ob.x,ob.z,200);for(let i=0;i<20;i++){const a=i/20*6.283+D.t*.5,h=(i*37%100)/100;for(const e of [h*1.3]){const r=38*cs(e)*D.dome;G.fxs.push({id:'aimmark',x:ob.x+sn(a)*r,y:y+.6+sn(e)*34*D.dome,z:ob.z+cs(a)*r,ry:a,t:0,life:.05,s:.5});}}}
  D.wf.forEach((f,i)=>{const x=(16.5+i*1.95)*BS,z=D.wall-4-(i%2)*6+sn(i*2+D.t*2)*2,y=groundAt(x,Math.max(8,z),200);Object.assign(f,{x,y:y>-900?y:24,z,u:D.rt>1.2?1:.01});});
  mets(d);if(G.pt.length<215&&Math.random()<d*30)pt(p.x+(Math.random()-.5)*170,p.y+Math.random()*50,p.z+(Math.random()-.3)*190,-10,14,-16,1.8,[1,.52,.2],1.1,0);};
 const WAY=curve([[0,8],[9,8.6],[24,4],[34,6],[46,4],[56,6],[68,4],[80,6],[90,8],[112,8]]);// half width of the glade's path
 const hit=(x,z)=>{const p=G.p;if(p.inv>0)return;if(p.hp<=1){p.hp=2;}api.hurt(1,x,z);D.hits++;};
 // the camera of the run: low, behind him, so that the shadow over the land stays in the picture
 D.cam=d=>{const k=Math.min(1,2.4*d),p=G.p,s=D.st==='safe';cam.yaw+=Math.atan2(sn(PI-cam.yaw),cs(PI-cam.yaw))*k;cam.pitch+=((s?.3:.31)-cam.pitch)*k;cam.dist+=((s?112:98)-cam.dist)*k;cam.fov=(cam.fov||.55)+(1-(cam.fov||.55))*k;const f=1-Math.exp(-6*d);cam.tgt[0]+=(p.x-cam.tgt[0])*f;cam.tgt[1]+=(Math.max(p.y,0)*.6+G0()[1]*.4+15-cam.tgt[1])*f*.6;cam.tgt[2]+=(p.z+28-cam.tgt[2])*f;const a=api.SET.shake?G.shake:0;cam.sh=[0,0,0].map(()=>(Math.random()-.5)*a*1.5);};
 D.again=()=>{if(!D.on||D.st!=='run')return;D.wall=-10;D.rt=0;};
 D.end=()=>{if(!D.on)return;D.on=false;X.far=0;X.music=undefined;stage.classList.remove('doom','doomrun');cap('');cam.fov=0;if(G.pI)G.pI.ovr=null;};

 /* ===== boss entrances: one shot of 12 s each =====
    The scenes in stepCine keep their own clock (w = real time → scene time); only the camera is new. Keys: [time, distance, angle from the side he looks at, pitch, height it looks at, lens]; distances in heights of the boss (h).
    It starts as the game camera, dives to a detail, grows to the whole boss and flies home: eye and look are blended at both ends, so there is no cut. */
 const SHOT={
  // a drop on the grass, the shadow grows, she lands on top of the picture, round her crown
  queen:{h:42,w:[[0,0],[3,1.1],[4.5,2.3],[5.6,3.3],[8.4,5.35],[10.6,8.6],[12,9.4]],k:[[0,1,.2,.3,.1,.7],[1.8,.62,.3,.06,.06,.6],[3.2,.8,.5,.02,.9,.85],[4.6,1.9,.8,.06,.45,.85],[6.2,1.25,.15,.1,.72,.7],[8.4,1.6,-.55,.05,.1,.75],[10.2,2,-.85,.16,-.12,.75],[12,3,-.6,.5,.4,.6]]},
  // follows her through the dark, she lands in front of the lens, both eyes open
  matriarch:{h:58,w:[[0,0],[1.6,.8],[5,3.25],[6.2,3.7],[8.8,5.35],[10.6,8.6],[12,9.4]],k:[[0,1.4,.6,.3,.4,.7],[2,1.7,1.5,.05,.7,.85],[4,2,.5,.12,.6,.9],[5.4,1.2,.1,.02,.62,.8],[6.8,.95,-.1,.03,.78,.66],[8.8,1.6,.2,.07,.1,.8],[10.4,1.9,.3,.16,-.12,.75],[12,2.8,.3,.5,.4,.6]]},
  // one root moves, then the whole forest floor stands up: the camera climbs along the trunk
  bramble:{h:64,w:[[0,0],[2.6,1.2],[6,3.3],[7,3.8],[9,5.4],[10.7,8.7],[12,9.6]],k:[[0,.9,-.4,.2,.05,.7],[2,.55,-.3,.05,.03,.62],[4,.95,.1,.03,.35,.85],[6,1.25,.45,.02,.8,.95],[7.6,1,.1,.04,.86,.8],[9.2,1.7,-.5,.05,.6,.85],[10.5,1.9,-.7,.14,-.12,.75],[12,2.5,-.5,.5,.4,.6]]},
  // bubbles on black water, then he shoots up past the camera
  wyrm:{h:46,w:[[0,0],[3,1.15],[4.1,2],[5.6,3.35],[8.2,5.45],[10.6,8.6],[12,9.4]],k:[[0,1.2,.5,.3,0,.7],[1.9,.85,.5,.07,-.1,.6],[3,.95,.35,.03,.3,.8],[4.4,1.5,.2,.02,.85,.95],[6.4,1.1,-.25,.02,.72,.72],[8.4,1.7,-.7,.1,.2,.8],[10.4,2,-.95,.16,-.12,.75],[12,3,-.7,.5,.4,.6]]},
  // crystals hum, the floor lifts, his heart lights the cave, the beam sweeps right over us
  titan:{h:58,w:[[0,0],[2.2,1.5],[4.6,3.15],[8.6,6.3],[9.4,6.75],[11,9],[12,9.8]],k:[[0,1.2,-.5,.25,.2,.7],[1.8,1.1,-.1,.1,.2,.7],[3.6,1.3,.1,.03,.6,.9],[5,1,.35,.03,.8,.75],[6.6,2.2,.9,.16,.55,.95],[8.6,2,.3,.1,.25,.9],[10.4,1.9,-.3,.14,-.12,.75],[12,2.6,-.2,.5,.4,.6]]},
  // sand crawls together, the storm gets a face
  djinn:{h:70,w:[[0,0],[3.4,2.55],[4.6,3.2],[8.6,6.3],[10.8,8.4],[12,9.2]],k:[[0,1,.3,.25,.1,.7],[1.9,.5,.2,.05,.06,.65],[3.5,1.1,.9,.02,.5,.95],[4.8,1.15,1.1,.03,.8,.85],[6.8,1.5,.5,.04,.66,.9],[8.8,1.3,-.2,.06,.3,.75],[10.4,1.7,-.5,.14,-.12,.75],[12,2.3,-.4,.5,.4,.6]]},
  // he comes out of the sky, lands in front of us, and the camera slides past his teeth
  rime:{h:74,w:[[0,0],[4.2,2.8],[5.2,3.3],[8.6,5.45],[10.7,8.2],[12,9]],k:[[0,1.2,.3,.2,.3,.7],[2,1.7,.5,.05,1.1,.95],[4,1.8,.35,.03,.6,1],[5.2,1.2,.2,.03,.6,.85],[6.8,1.2,-.28,.05,.74,.72],[8.6,1.5,-.9,.08,.2,.8],[10.4,1.9,-1,.15,-.12,.75],[12,2.8,-.7,.5,.4,.6]]},
  // a spark in a cold furnace, a cogwheel turns, the smithy stands up
  forge:{h:54,w:[[0,0],[2.8,1.65],[5.6,4.1],[8.4,6.6],[10.8,8.8],[12,9.6]],k:[[0,1.2,.5,.3,.3,.7],[2,.62,.25,.08,.3,.55],[3.6,.85,-.2,.04,.45,.75],[5.4,1.35,-.55,.02,.78,.95],[7,1.05,.05,.03,.82,.75],[8.8,1.9,.6,.06,.2,.85],[10.4,1.9,.8,.14,-.12,.75],[12,3.2,.6,.45,.45,.6]]},
  // the camera crawls over the roots up to the bark, two eyes open, the scream blows it away
  hollow:{h:62,w:[[0,0],[3.2,2.2],[5.6,4],[7.6,5.6],[10.8,7.6],[12,8.4]],k:[[0,1.4,.4,.2,.1,.7],[2.2,.85,.25,.05,.25,.7],[4.4,.8,.05,.03,.62,.66],[5.7,.95,0,.02,.6,.8],[7.2,2,-.2,.02,.5,1],[8.4,2,-.55,.08,.02,.9],[10.4,2.1,-.6,.16,-.12,.8],[12,3.4,-.4,.5,.4,.6]]}};
 for(const q of Object.values(SHOT)){q.W=curve(q.w);q.K=curve(q.k);}X.SHOT=SHOT;
 X.shot=(c,dt,step)=>{const S=SHOT[c.kind];if(!S||c.quick&&!c.sh){step(dt);return;}
  if(!c.sh){$('hud').classList.add('fly');c.sh={r:0,eye0:sph(c.cam0.tgt,c.cam0.dist,c.cam0.yaw,c.cam0.pitch),b:null};}const h=c.sh,p=G.p;
  if(h.out){const e=c.e;step(dt);h.out.t+=dt;const u=e5(h.out.t/.78);if(G.cine===c){aim(mixv(h.out.e,h.eye0,u),mixv(h.out.l,c.cam0.tgt,u),h.out.f+(.55-h.out.f)*u,0,c.cam0.dist);}else done(c);return;}
  h.r+=dt;const w=S.W(h.r)[0];step(Math.max(0,w-c.t));if(G.cine!==c){done(c);return;}
  const e=c.e,fl=c.kind==='wyrm'?e.y+(e.wy!=null?0:0):e.oy??e.floor??(api.AR().h*BS),by=c.kind==='wyrm'?e.wy:fl,fr=Math.atan2(p.x-e.x,p.z-e.z);if(!h.b)h.b=[e.x,by,e.z,fr];const k=1-Math.exp(-3.5*dt);h.b[0]+=(e.x-h.b[0])*k;h.b[1]+=(by-h.b[1])*k;h.b[2]+=(e.z-h.b[2])*k;
  const K=S.K(h.r),H=S.h,Hb=(c.kind==='wyrm'?Math.max(18,e.y-e.wy+24):e.I.m.h*(e.I.s||1)),C=[h.b[0],h.b[1]+K[3]*(h.H=(h.H??Hb)+(Hb-(h.H??Hb))*k),h.b[2]];let eye=sph([C[0],h.b[1]+6+H*.16,C[2]],K[0]*H*1.5+14,h.b[3]+K[1],K[2]),wide=1;{/* stay inside the arena (trees and rocks stand outside); a wider lens makes up for the shorter distance */const L=G.lockC,A=api.AR(),cx=c.kind==='matriarch'&&G.vault?G.vault.x:L?L.x:A.x*BS,cz=c.kind==='matriarch'&&G.vault?G.vault.z:L?L.z:A.z*BS,m=(c.kind==='matriarch'&&G.vault?G.vault.R:L?L.r:A.r*BS)-10,dx=eye[0]-cx,dz=eye[2]-cz,q=Math.hypot(dx,dz);if(q>m){const d0=Math.hypot(eye[0]-C[0],eye[2]-C[2]);eye[0]=cx+dx/q*m;eye[2]=cz+dz/q*m;wide=cl(d0/Math.max(20,Math.hypot(eye[0]-C[0],eye[2]-C[2])),1,1.9);}}let f=-999;for(const [i,j] of [[0,0],[6,0],[-6,0],[0,6],[0,-6]])f=Math.max(f,groundAt(eye[0]+i,eye[2]+j,h.b[1]+70));const need=Math.max(0,f+6-eye[1]);h.l=(h.l||0)+(need-(h.l||0))*Math.min(1,dt*(need>(h.l||0)?8:2));eye[1]+=h.l;let look=C;
  const a=1-e5(h.r/1.9),z=e5((h.r-10.3)/1.65),m=Math.max(a,z);eye=mixv(eye,h.eye0,m);look=mixv(look,c.cam0.tgt,m);
  // a key was pressed: the scene jumped to its end, the camera flies home from where it is
  if(c.t>w+.02){h.out={t:0,e:eye,l:look,f:K[4]};}
  // the whole boss has to fit between the black bars (they take a quarter of the height); only the close-ups may cut him off
  const qd=Math.max(20,Math.hypot(eye[0]-look[0],eye[2]-look[2])),whole=cl((K[0]-1.05)/.4),nd=(h.H*1.06-K[3]*h.H)/.74/qd,tn=Math.tan(K[4]/2)*wide,fv=Math.min(1.42,2*Math.atan(tn+(Math.max(tn,nd)-tn)*whole)),up=Math.max(0,h.H*1.06-K[3]*h.H-.74*qd*Math.tan(fv/2))*whole*(1-m);look=[look[0],look[1]+up,look[2]];aim(eye,look,fv*(1-m)+.55*m,sn(h.r*.55)*.03*(1-m),Math.max(150,c.cam0.dist));X.far=40;};
 const done=c=>{$('hud').classList.remove('fly');X.far=0;cam.fov=0;cam.roll=0;cam.yaw=c.cam0.yaw;cam.pitch=c.cam0.pitch;cam.dist=c.cam0.dist;cam.tgt=[...c.cam0.tgt];};
 return X;};
})();
