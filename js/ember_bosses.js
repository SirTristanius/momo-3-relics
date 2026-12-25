/* ---------- the bosses of Emberforge Depths (world 7): bodies and movement; how they fight is in momo.js (EM.hound, EM.wyrml, EM.forge) ----------
   Owner's answers: Lava Hound = two-headed hellhound (one head bites while the other spits fire); Basalt Wyrmling = coiled serpent of stacked stone rings that turn against each other;
   Forge Colossus = a giant built out of a whole smithy who forges himself anew between his phases. The viewer shows every attack from start to end. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},mix=(a,b,k)=>a+(b-a)*k;
const HT=['#5a1c10','#a8380e','#f0601a','#ffa82e','#ffe9a0'],VW=typeof document!=='undefined'&&document.documentElement.dataset.app==='viewer';
const NS=22,RR=i=>[6.4,7,7.6,8,8.3,8.5,8.6,8.6,8.5,8.4,8.2,8,7.7,7.4,7,6.6,6.1,5.6,5,4.4,3.8,3.2][i],DS=7.6;
const REG={};window.EBOSS={REG,NS,RR,DS};
/* tools to build with; B = half box [x1,y0,y1,z0,z1] */
const Kit=(A,K,B)=>{const {V,put,get,part,model,reg}=A,{pt,el}=K,k={V,put,get,pt,el,model,reg};
 const horn=k.horn=(v,a,b,c,r0,r1,f,g)=>{K.horn(v,a,b,c,r0,r1,f,g);const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*2)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=q=>u*u*a[q]+2*u*t*b[q]+t*t*c[q];pt(v,p(0),p(1),p(2),typeof f==='function'?(x,y,z)=>f(x,y,z,t):f,g);}};
 k.seg=(v,a,b,r0,r1,f,g)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r0,r1,f,g);
 const G=()=>V(-3,B[1],B[3],B[0],B[2],B[4]),P=k.P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o});
 const cut=f=>{const t=G(),L=[];f(t);for(let z=B[3];z<=B[4];z++)for(let y=B[1];y<=B[2];y++)for(let x=0;x<=B[0];x++){const c=get(t,x,y,z);if(c==null||c===0)continue;L.push([x,y,z,...(typeof c==='number'?['#'+(c&0xffffff).toString(16).padStart(6,'0'),c>>24&1]:[c,0])]);}return L;};
 const lay=(L,Q)=>{const b=[999,999,999,-999,-999,-999];for(const [x,y,z] of L)for(const q of Q){const p=[q*x,y,z];for(let i=0;i<3;i++){b[i]=Math.min(b[i],p[i]);b[i+3]=Math.max(b[i+3],p[i]);}}const v=V(...b);for(const [x,y,z,c,g] of L)for(const q of Q)put(v,q*x,y,z,c,g);return v;};
 k.W=(n,piv,par,f,o)=>P(n,lay(cut(f),[1,-1]),piv,par,o);k.O=(n,piv,par,q,f,o)=>P(n,lay(cut(f),[q]),piv,par,o);
 k.T=(n,piv,par,f,o)=>{const L=cut(f);return [['R',1],['L',-1]].map(([s,q])=>P(n+s,lay(L,[q]),[q*piv[0],piv[1],piv[2]],typeof par==='string'&&par[0]==='*'?par.slice(1)+s:par,o));};
 k.fx=(n,b,piv,par,f)=>{const v=V(...b);f(v);return P(n,v,piv,par,{noise:0});};
 k.LV=(x,y,z)=>{const w=sn(x*.62+sn(y*.5)*1.4)+sn(z*.6-y*.4);return [w>1.3?HT[4]:w>.55?HT[3]:w>-.8?HT[2]:'#c4360c',1];};
 const wor=k.wor=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let a=9,b=9,id=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++){const h=hx(X+i,Y+j,Z+q),d=Math.hypot(X+i+(h%97)/97-x,Y+j+((h>>7)%89)/89-y,Z+q+((h>>14)%83)/83-z);if(d<a){b=a;a=d;id=h;}else if(d<b)b=d;}return [id,b-a];};
 // broken rock over a ball, glowing seams between the lumps
 k.crag=(t,C,Q,th,ok=()=>1,cz=9,seam=.06,pal=['#29242b','#332c35','#3d353f'])=>{const m=Math.min(...Q);for(let z=Math.floor(C[2]-Q[2]-th-1);z<=C[2]+Q[2]+th+1;z++)for(let y=Math.floor(C[1]-Q[1]-th-1);y<=C[1]+Q[1]+th+1;y++)for(let x=0;x<=C[0]+Q[0]+th+1;x++){const q=Math.hypot((x-C[0])/Q[0],(y-C[1])/Q[1],(z-C[2])/Q[2]),d=(q-1)*m;if(d<-2.2||d>th||!ok(x,y,z))continue;const [id,e]=wor(x/cz,y/cz,z/cz),h=th*(.35+(id>>5)%66/100);if(e<seam){if(d<=h*.3)put(t,x,y,z,d>h*.3-1.2?HT[2]:HT[3],1);continue;}if(d<=h)put(t,x,y,z,pal[id%pal.length]);}};
 k.slab=(t,cx,cy,cz,rx,rz,h,sx,sz,sd,pal=['#94838a','#5a4d56','#3d353f','#29242b'])=>{for(let x=0;x<=B[0];x++)for(let z=B[3];z<=B[4];z++){const a=Math.atan2((z-cz)/rz,(x-cx)/rx),q=Math.hypot((x-cx)/rx,(z-cz)/rz),e=1+.13*sn(a*5+sd)+.09*sn(a*8+sd*2);if(q>e)continue;const y=Math.round(cy-Math.max(0,x-cx)*sx-Math.abs(z-cz)*sz-(cx>x?(cx-x)*.05:0)),rim=q>e-.2;for(let j=0;j<h;j++)put(t,x,y-j,z,j===0?(rim?pal[0]:pal[1]):rim?pal[2]:pal[3]);}};
 // light on every upper edge, specks removed
 k.lit=(t,top=['#6b5c64','#85747c'],side='#4d434d',min=14)=>{const seen=new Set(),S=(x,y,z)=>x*40000+(y+20)*200+z+100,solid=(x,y,z)=>{const c=get(t,x<0?-x:x,y,z);return c!=null&&c!==0;};for(let z=B[3];z<=B[4];z++)for(let y=B[1];y<=B[2];y++)for(let x=0;x<=B[0];x++){if(!solid(x,y,z)||seen.has(S(x,y,z)))continue;const st=[[x,y,z]],c=[];seen.add(S(x,y,z));while(st.length){const [a,b,d]=st.pop();c.push([a,b,d]);for(const [i,j,q] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])if(a+i>=0&&!seen.has(S(a+i,b+j,d+q))&&solid(a+i,b+j,d+q)){seen.add(S(a+i,b+j,d+q));st.push([a+i,b+j,d+q]);}}if(c.length<min)for(const q of c)put(t,q[0],q[1],q[2],null);}
  const L=[];for(let z=B[3];z<=B[4];z++)for(let y=B[1];y<B[2];y++)for(let x=0;x<=B[0];x++){const c=get(t,x,y,z);if(!c||typeof c==='number'&&c>>24&1)continue;const u=get(t,x,y+1,z),f=get(t,x,y,z+1);if(!u)L.push([x,y,z,hx(x>>1,z>>1,y)%3?top[0]:top[1]]);else if(!f&&hx(x>>1,y>>1,z>>1)%4===0)L.push([x,y,z,side]);}for(const q of L)put(t,q[0],q[1],q[2],q[3]);};
 // burning tongues: white root, red tips
 k.flame=(v,TN,ph,x1,y1,z1)=>{const M=new Map();for(const [x0,z0,h0,w0,n,o] of TN){const H=h0*(1+.3*sn(ph*n+o));for(let y=0;y<=H;y+=.5){const u=y/H,cx=x0*(1-u*.2)+(sn(y*.6-ph+o)*1.1+sn(y*1.1-ph*2+o)*.5)*u,cz=z0+cs(y*.55-ph+o)*.9*u-u*u*h0*.3,w=w0*(u<.25?.8+u*.8:1-(u-.25)*1.15);for(let x=Math.floor(cx-w);x<=cx+w+1;x++)for(let z=Math.floor(cz-w);z<=cz+w+1;z++){const r=Math.hypot(x-cx,z-cz);if(r>Math.max(.55,w))continue;const h=u*.92+r/w0*.13,q=x+','+Math.round(y)+','+z;if(!M.has(q)||M.get(q)>h)M.set(q,h);}}}for(const [q,h] of M){const [x,y,z]=q.split(',').map(Number);put(v,x1+x,y1+y,z1+z,h<.14?HT[4]:h<.46?HT[3]:h<.74?HT[2]:'#c4360c',1);}};
 k.mk=(id,name,h,parts,info,lights,anims,cat)=>{const o=model(name,'mobv',h,parts,{cat,info,anims,lights:lights.map(l=>[...l.slice(0,5),typeof l[5]==='string'?Math.max(0,parts.findIndex(p=>p.n===l[5])):l[5]])});reg(id,o);REG[id]=o;if(anims.includes('Crumble')&&window.CRUMBLE)window.CRUMBLE.add(id,o,parts.slice());return o;};
 // meshes of another model as extra parts (viewer only)
 k.add=(M,o,q)=>{if(!o)return;const n=M.parts.length;for(const p of o.parts)M.parts.push({...p,n:q+p.n,par:typeof p.par==='number'&&p.par>=0?p.par+n:p.par});};
 return k;};
const FR=['#2a2427','#332b2f','#241f22'];
window.emberBossesG=function*(A,K,X){const k0=(A,K)=>Kit(A,K,[24,-1,56,-46,44]),put0=(v,x,y,z,c,g)=>A.put(v,Math.round(x),Math.round(y),Math.round(z),c,g);
 /* ===== LAVA HOUND: charred black hide over a body of lava, two necks, two skulls, a mane of fire down the spine ===== */
 {const k=Kit(A,K,[24,-1,56,-46,44]),{W,T,P,fx,horn,seg,el,put,get,LV,crag,slab,lit,flame,mk,add}=k;
  const SK=(x,y,z)=>Math.abs(sn(x*.42+y*.31+1)+sn(z*.44-y*.37))<.1?[HT[hx(x,y,z)%3?2:1],1]:FR[hx(x>>1,y>>1,z>>1)%3];
  const rib=t=>{for(let i=0;i<5;i++){const z=6-i*4.4;for(let a=i>1?.2:-.62;a<=1.25;a+=.05){const r=8.6-Math.abs(i-1)*.5,x=cs(a)*r,y=24+sn(a)*r;for(let q=0;q<2;q++)put(t,x+.3,y,z-(1.2-a)*1.2+q,'#4a4045');}}};
  const parts=[W('chest',[0,25,2],-1,t=>{el(t,0,25,8,7.4,8,8.4,LV);el(t,0,23.4,-3,5.4,6,8,LV);rib(t);crag(t,[0,26,9],[7.4,7.8,8],2.6,(x,y,z)=>y>21&&(y>25||z>8),8,.07,FR);slab(t,7,33,8,5.6,7,2,.4,.12,1);slab(t,5,35.4,9,4.6,5.6,2,.34,.12,2.6);
      for(const [z,h] of [[12,40],[6,42],[0,40],[-6,36]])horn(t,[0,31,z],[0,h-2,z-2],[0,h,z-7],2,.6,(x,y,z2,q)=>q>.8?[HT[2],1]:'#4a3f49');lit(t);}),
   W('rump',[0,24,-6],'chest',t=>{el(t,0,24,-14,6.2,6.8,7,LV);crag(t,[0,24.6,-14],[6.2,6.6,6.8],2.6,(x,y,z)=>y>20||z<-15,8,.07,FR);slab(t,5.4,31,-14,5,5.6,2,.4,.12,3);horn(t,[0,29,-13],[0,35,-16],[0,36,-21],1.9,.6,(x,y,z,q)=>q>.8?[HT[2],1]:'#4a3f49');lit(t);}),
   ...T('nk',[4.6,29,13],'chest',t=>{seg(t,[4.4,28.6,12],[9.4,34.4,23],4.6,3.6,SK);for(let i=0;i<3;i++)horn(t,[4.8+i*1.7,32.6+i*1.8,14+i*3.4],[4.8+i*1.8,37+i*1.6,12+i*3.2],[5+i*1.9,38+i*1.7,8.6+i*3],1.5,.5,(x,y,z,q)=>q>.75?[HT[2],1]:'#4a3f49');lit(t);}),
   ...T('hd',[9.4,35,23],'*nk',t=>{const X0=9.6;el(t,X0,36.2,26.6,4.8,4.7,5.4,SK);el(t,X0,35.4,33.4,3,2.5,6.4,SK);
      for(let z=31;z<=39;z++)for(let q=-2;q<=2;q++)if(Math.abs(q)<2||z<37)put(t,X0+q,37.6-(z-31)*.12,z,'#4a4045');for(const q of [-1,1]){horn(t,[X0+q*2.6,39.6,25],[X0+q*4.8,45,23.6],[X0+q*4.2,47.4,17.4],1.9,.6,(x,y,z,u)=>u>.8?[HT[3],1]:(Math.round(u*12)%2?'#a39489':'#6e605e'));
       horn(t,[X0+q*4.2,35,24],[X0+q*6.4,35,21],[X0+q*6.6,33.4,17.6],1.6,.6,'#4a3f49');// cheek spike, slanted eye with a burning trail
       for(const [a,b,c] of [[2,37.6,30],[3,38,29.4],[3,37.4,29.8],[4,38.4,28.4],[4,38.8,27.4]])for(let d=0;d<2;d++)put(t,X0+q*a,b,c+d,a===2?HT[3]:HT[4],1);horn(t,[X0+q*2,33.6,38],[X0+q*2.1,31.6,38.6],[X0+q*1.9,29.8,37.8],.95,.5,'#e8dcc8');for(const z of [35.6,33.2])horn(t,[X0+q*2.4,33.4,z],[X0+q*2.4,32.6,z],[X0+q*2.3,31.6,z],.7,.45,'#d8ccb8');}
      put(t,X0-1,36.4,39.4,DKN);put(t,X0+1,36.4,39.4,DKN);el(t,X0,33.4,29,2.8,1.8,6,(x,y,z)=>[z>32?HT[2]:HT[3],1]);lit(t);}),
   ...T('jw',[9.6,35,24.6],'*hd',t=>{const X0=9.6;for(let z=24;z<=38;z++)for(let x=-4;x<=4;x++){const w=z<28?3.4:3-(z-28)*.13;if(Math.abs(x)>w)continue;put(t,X0+x,30.4,z,FR[hx(x,z)%3]);put(t,X0+x,31.4,z,Math.abs(x)>w-1.1||z>36?FR[0]:HT[1],Math.abs(x)>w-1.1||z>36?0:1);if(Math.abs(x)>w-1&&z>28&&z%2===0)put(t,X0+x,32.4,z,'#d8ccb8');}
      for(const q of [-1,1]){horn(t,[X0+q*2,31.6,37],[X0+q*2.2,33.4,37.6],[X0+q*2,34.6,37],.85,.5,'#e8dcc8');for(let y=30;y<=37;y++)for(let z=23;z<=27-(y>33?1:0);z++)for(let d=0;d<2;d++)put(t,X0+q*(2.6+d),y,z,FR[1]);}horn(t,[X0,30,34],[X0,28,35],[X0,27,32],1.1,.5,'#4a3f49');}),
   ...T('fu',[7.4,25,9],'chest',t=>{seg(t,[7.2,25,9],[9,14,6],4.6,3,SK);crag(t,[8.6,24,8.6],[3.4,5,4],1.6,(x)=>x>7,8,.07,FR);lit(t);}),
   ...T('fd',[9,14,6],'*fu',t=>{el(t,9,14,6,3,2.8,3,'#3d353f');seg(t,[9,13.4,6],[9.6,4,9.4],2.6,2.1,SK);el(t,9.6,2.4,10.8,3.5,2.3,4.4,FR[1]);for(const q of [-2.2,0,2.2])horn(t,[9.6+q,2.6,13.6],[9.6+q*1.1,2.6,16.2],[9.6+q*1.15,.4,17],.95,.55,(x,y,z,u)=>u>.6?[HT[3],1]:'#a39489');lit(t);}),
   ...T('bu',[6.4,24,-14],'rump',t=>{seg(t,[6.2,24,-14],[8.6,14,-9],5.4,3.2,SK);crag(t,[7.6,22,-13],[3,5,4.4],1.6,(x)=>x>6,8,.07,FR);lit(t);}),
   ...T('bd',[8.6,14,-9],'*bu',t=>{el(t,8.6,14,-9,3,2.8,3,'#3d353f');seg(t,[8.6,13.6,-9.6],[9,8,-17.4],2.7,1.9,SK);lit(t);}),
   ...T('bf',[9,8,-17.4],'*bd',t=>{seg(t,[9,8,-17.4],[9,3,-14.4],2,2,SK);horn(t,[9,8.4,-18],[9,9.4,-20.4],[9,8.4,-22.4],1.3,.5,'#4a3f49');el(t,9,2.2,-12.6,3.3,2.2,4.2,FR[1]);for(const q of [-2,0,2])horn(t,[9+q,2.4,-10],[9+q*1.1,2.4,-7.8],[9+q*1.15,.4,-7],.9,.5,(x,y,z,u)=>u>.6?[HT[3],1]:'#a39489');lit(t);}),
   W('ta',[0,27,-19],'rump',t=>{seg(t,[0,26.6,-19],[0,29.6,-29],3.2,2.3,SK);lit(t);}),W('tb',[0,29.6,-29],'ta',t=>{seg(t,[0,29.6,-29],[0,29,-39],2.3,1.5,SK);horn(t,[0,31,-31],[0,33.6,-33],[0,33.6,-36],1.1,.45,'#4a3f49');lit(t);})];
  for(let q=0;q<8;q++){const ph=q/8*PI*2;parts.push(fx('x1f'+q,[-12,30,-30,12,56,22],[0,30,0],'chest',v=>{const L=[];for(let i=0;i<9;i++){const z=14-i*3.6,y=33-Math.max(0,i-5)*.8;L.push([z,y,7.5+2.2*sn(i*2.1),1.5+(i%3)*.25,1+i%2,i*1.3]);}for(const [z,y,h,w,n,o] of L)flame(v,[[i2(o)*1.6,0,h,w,n,o]],ph,0,y,z);}));
   parts.push(fx('x2f'+q,[-7,24,-56,7,46,-34],[0,29,-38],'tb',v=>flame(v,[[0,0,10,2.2,1,0],[1.4,-1,7,1.4,2,2],[-1.4,-1.4,6.4,1.4,1,4]],ph,0,28,-39)));}
  yield;
  for(let q=0;q<4;q++)parts.push(...[['R',1],['L',-1]].map(([s,g])=>fx('x3b'+q+s,[g>0?-6:-26,20,36,g>0?26:6,48,82],[g*9.6,35,23],'hd'+s,v=>{for(let j=0;j<=42;j+=.7){const u=j/42,w=1.4+u*6.4*(1-ez((u-.75)/.25)*.5);for(let a=0;a<12;a++){const an=a*.524+j*.21+q*1.4,r=w*(.35+.65*((hx(a,j|0,q)%100)/100)),b=sn(j*.4-q*1.57)*u*1.6;if(hx(a+9,j|0,q)%100<u*42)continue;const h=u*.7+r/w*.25;put(v,g*9.6+cs(an)*r+b,33.4+sn(an)*r+u*2,39+j,h<.2?HT[4]:h<.5?HT[3]:h<.78?HT[2]:'#c4360c',1);}}})));
  const HM=mk('hound','Lava Hound',46,parts,'Mini boss of Emberforge Depths · a hellhound with two heads that never want the same: while one bites, the other spits fire. He dives into lava and bursts out of the floor under your feet',[[0,27,4,'#ff7a1e',54,'chest'],[9.6,36,34,'#ffb84a',26,'hdR'],[-9.6,36,34,'#ffb84a',26,'hdL']],['Idle','Prowl','Run','Bite','Howl','Charge','Dive','Twin fire','Dazed','Hurt','Crumble'],'Mini bosses');
  if(VW){for(let i=0;i<6;i++)add(HM,X.REG.e_spout,'x3_'+i);add(HM,X.REG.e_pool,'x8_');for(let i=0;i<3;i++)add(HM,X.REG.e_bomb,'x7b'+i);for(let i=0;i<8;i++)add(HM,X.REG.e_fire,'x6_'+i);}yield;}
 {const L=[];for(let q=0;q<4;q++)L.push(k0(A,K).fx('b'+q,[-6,0,-14,6,12,14],[0,0,0],-1,v=>{for(let z=-13;z<=13;z+=.7)for(let a=0;a<14;a++){const an=a*.449+z*.23+q*1.5,r=4.6*(.3+.7*((hx(a,z*3|0,q)%100)/100)),h=r/4.6*.75+(hx(a,z|0,q+5)%30)/100;if(hx(a+7,z*2|0,q)%100<22)continue;put0(v,cs(an)*r+sn(z*.5-q*1.57)*.8,6+sn(an)*r,z,h<.3?HT[4]:h<.62?HT[3]:h<.86?HT[2]:'#c4360c',1);}}));
  k0(A,K).mk('e_breath','Hellfire',14,L,'Emberforge Depths · the fire of the Lava Hound',[[0,6,0,'#ff9a2a',34,0]],['Burn'],'Effects');}
 /* ===== BASALT WYRMLING: a serpent of seventeen stone drums over a core of lava; neighbouring rings turn against each other. A hood of basalt columns, a rattle of stone discs ===== */
 {const k=Kit(A,K,[22,-16,30,-20,20]),{W,T,P,V,fx,horn,seg,el,put,LV,crag,lit,mk,add}=k,parts=[];
  const ring=(R,sd)=>{const v=V(-14,-14,-5,14,14,5),n=R>7?10:R>5?8:6;for(let x=-14;x<=14;x++)for(let y=-14;y<=14;y++)for(let z=-5;z<=5;z++){const a=(Math.atan2(y,x)+PI)/(2*PI)*n,s=Math.floor(a)%n,f=a-Math.floor(a),h=hx(s,sd),R1=R+(h%5)*.42-(f<.5?.5-f:f-.5)*.5,L=3+(h>>>4)%2,q=Math.hypot(x,y);if(q>R1||q<R-2.8||Math.abs(z)>L)continue;const gap=f<.55/R*n/3||f>1-.55/R*n/3;if(gap){if(q<R1-1.4)put(v,x,y,z,q>R1-2.4?HT[1]:HT[2],1);continue;}const e=Math.abs(z)===L,o=q>R1-1;put(v,x,y,z,o&&e?'#94838a':e?'#5a4d56':o?((h>>>7)%4===0&&Math.abs(z)<2&&f>.35&&f<.65?HT[2]:['#3d353f','#463c46','#332c35'][(h>>>3)%3]):'#29242b',o&&!e&&(h>>>7)%4===0&&Math.abs(z)<2&&f>.35&&f<.65?1:0);}return v;};
  for(let i=0;i<NS;i++){const R=RR(i);parts.push(fx('c'+i,[-12,-12,-6,12,12,6],[0,0,0],-1,v=>{for(let x=-12;x<=12;x++)for(let y=-12;y<=12;y++)for(let z=-6;z<=6;z++){const q=Math.hypot(x,y),r=(R-1.9)*(1-Math.abs(z)*.02);if(q<=r&&(q>r-2.2||Math.abs(z)>4))put(v,x,y,z,...LV(x+i*5,y,z+i*9));}}));parts.push(P('r'+i,ring(R,i+3),[0,0,0],-1,{noise:.02}));}
  // the head: a wedge of stacked slabs, burning slits, fangs of black glass; the hood opens like a fan of columns
  parts.push(W('hd',[0,0,0],-1,t=>{el(t,0,0,1,5.6,4.6,7,LV);for(let z=-6;z<=15;z++)for(let x=0;x<=8;x++){const w=z<4?7.6-(z<-2?(-2-z)*.5:0):7.6-(z-4)*.36;if(x>w)continue;const y1=Math.round(6.4-(x/8)**2*2.6-Math.max(0,z-5)*.26),y0=z>2?0:-1;for(let y=y0;y<=y1;y++)if(x>w-2||y>y1-2||y<y0+1)put(t,x,y,z,(Math.floor((z+20)/4)+(y>2?1:0))%2?'#332c35':'#3d353f');}
     for(let z=5;z<=9;z++)for(let x=3;x<=6;x++){const y=4-(z-5)*.2-(x-3)*.3;put(t,x,y+1.4,z,'#5a4d56');if(x>3){put(t,x,y,z,z>7?HT[4]:HT[3],1);}}for(let i=0;i<3;i++)horn(t,[0,6-i*.4,3-i*4],[0,10.6-i,1-i*4.4],[0,11.6-i*1.2,-3.6-i*4.6],1.7,.6,(x,y,z,q)=>q>.8?[HT[2],1]:'#5a4d56');horn(t,[4.6,5.6,-1],[7.4,10,-3],[8,10.6,-8.6],1.8,.6,(x,y,z,q)=>q>.8?[HT[3],1]:'#7d6e6a');
     horn(t,[3,.4,12],[3.2,-3,13.4],[2.8,-6.6,11.6],1.2,.5,(x,y,z,q)=>q>.7?[HT[2],1]:'#17151b');put(t,1,3,15,'#120a0e');lit(t);}),
   W('jw',[0,-.6,-2],'hd',t=>{for(let z=-3;z<=13;z++)for(let x=0;x<=6;x++){const w=z<3?6:6-(z-3)*.3;if(x>w)continue;put(t,x,-4,z,'#29242b');put(t,x,-3,z,x>w-1.4||z>11?'#3d353f':HT[2],x>w-1.4||z>11?0:1);if(x>w-1.2&&z>2&&z%3===0)put(t,x,-2,z,'#a39489');}for(let y=-4;y<=3;y++)for(let z=-4;z<=0;z++)for(let x=5;x<=6;x++)put(t,x,y,z,'#332c35');for(let z=-3;z<=2;z++)for(let x=0;x<=5;x++)put(t,x,-2,z,HT[1],1);}),
   ...T('ho',[5,1,-5],'hd',t=>{for(let i=0;i<5;i++){const a=.95-i*.42,L=12.5-Math.abs(i-1.4)*1.7,dx=cs(a),dy=sn(a);for(let j=0;j<=L;j+=.5)for(let q=-1.4;q<=1.4;q+=.7)for(let z=0;z<=2;z++){const x=4+dx*j-dy*q,y=1+dy*j+dx*q;put(t,x,y,-7+z-i*.2,j>L-1.2?(z===1?HT[3]:'#94838a'):Math.abs(q)>1.2?'#1d1a20':i%2?'#332c35':'#463c46',j>L-1.2&&z===1?1:0);}}}));
  for(let i=0;i<3;i++)parts.push(fx('tl'+i,[-5,-5,-2,5,5,2],[0,0,0],-1,v=>{const R=4.4-i*.8;for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)for(let z=-1;z<=1;z++){const q=Math.hypot(x,y);if(q<=R&&(q>R-2||z===0))put(v,x,y,z,q>R-1?'#94838a':i%2?HT[2]:'#463c46',q<=R-1&&i%2?1:0);}}));
  yield;
  const cm=[];cm.push(fx('col',[-7,0,-7,7,40,7],[0,0,0],-1,v=>{for(let y=0;y<=38;y++)for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){const d=Math.max(Math.abs(x),Math.abs(x)*.5+Math.abs(z)*.87);if(d>5.4)continue;const e=d>4.4,s=Math.abs(sn(x*.8+y*.27)+sn(z*.7-y*.21))<.16&&y<33;if(!e&&y<37)continue;put(v,x,y,z,y===38?(e?'#94838a':'#5a4d56'):s?HT[2]:(y%9===0?'#1d1a20':x+z>2?'#29242b':'#463c46'),y<38&&s?1:0);}}));const CM=mk('e_col','Basalt column',38,cm,'Emberforge Depths · the Basalt Wyrmling calls it out of the floor to cage you',[[0,20,0,'#ff7a1e',20,0]],['Still'],'Traps & machines');
  const RM=mk('e_ring','Stone ring',20,[P('r',ring(9.2,6),[0,0,0],-1,{noise:.02})],'Emberforge Depths · thrown by the Basalt Wyrmling. It comes back to him',[[0,0,0,'#ff7a1e',20,0]],['Spin'],'Traps & machines');
  const WM=mk('wyrml','Basalt Wyrmling',44,parts,'Mini boss of Emberforge Depths · a serpent of stacked stone rings that turn against each other. Break them off one by one: below them he is nothing but lava, but every lost ring makes him faster',[[0,2,10,'#ffb84a',30,'hd'],[0,0,0,'#ff7a1e',34,'c5'],[0,0,0,'#ff7a1e',34,'c14']],['Idle','Slither','Spring strike','Ring throw','Column cage','Dazed','Hurt','Crumble'],'Mini bosses');
  if(VW){for(let i=0;i<3;i++)add(WM,RM,'x7r'+i);for(let i=0;i<10;i++)add(WM,CM,'x8k'+i);add(WM,X.REG.e_boom,'x9_');}yield;}
 if(window.emberColossusG)yield*window.emberColossusG(A,K,X,Kit);
};
const DKN='#120a0e',i2=o=>sn(o*3.7);
window.EBOSS.lib={PI,sn,cs,hx,cl,ez,mix,HT,VW};
/* ================= poses ================= */
const NO=[0,0,0],ON=[1,1,1];
window.EBOSS_POSE=(inst,S,t,a,m)=>{const id=m.id;if(id==='e_breath'){const b=Math.floor(t*14)%4;for(let q=0;q<4;q++)S('b'+q,[0,0,0],[0,0,0],q===b?[1,1,1]:[0,0,0]);return true;}if(id==='e_lake'){const c=t%5,q=c<.3?0:c<.5?1:c<4?2+Math.floor(t*4)%3:c<4.3?1:0;for(let i=0;i<5;i++)S('x8c'+i,[0,0,0],[0,0,0],i===q?[1,1,1]:[0,0,0]);return true;}if(id==='e_anvil'||id==='e_link')return true;if(id==='e_slag'){const o=inst.ig?(inst.x|0)%2:0;S('r'+o,[inst.ig?0:t*2,t,0],[0,inst.ig?0:9,0]);S('r'+(1-o),[0,0,0],[0,0,0],[0,0,0]);return true;}if(id==='e_col'||id==='e_ring'){if(id==='e_ring')S('r',[inst.ig?0:0,t*2,0],[0,inst.ig?0:11,0]);return true;}if(id==='hound')houndPose(inst,S,t,a,m);else if(id==='wyrml')wyrmPose(inst,S,t,a,m);else if(id.startsWith('forge')&&window.FORGE_POSE)FORGE_POSE(inst,S,t,a,m);else return false;return true;};
const kf=(p,K)=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a0,x0]=K[i],[a1,x1]=K[i+1];return x0+(x1-x0)*ez((p-a0)/(a1-a0));};
window.EBOSS.kf=kf;
function houndPose(inst,S,t,a,m){const ig=inst.ig,on=(n,c,q=NO,r=NO)=>S(n,r,q,c?ON:NO),hu=a==='Hurt'?sn((t%1)*PI):0;
 const br=sn(t*1.9);let y=br*.5,z=0,px=0,ry=0,rz=0,bend=0,R={n:[0,0,0],h:[.05,0,0],j:.08},L={n:[0,0,0],h:[.05,0,0],j:.08},F=[[0,0],[0,0]],K=[[0,0],[0,0]],ta=[.1+sn(t*1.3)*.12,sn(t*1.7)*.25,0],bre=0,sw=0,hide=0;
 // the two heads live their own lives
 R.n=[sn(t*.9)*.1,-.12+sn(t*.63)*.2,0];L.n=[sn(t*.9+2)*.1,-.12+sn(t*.71+1.4)*.2,0];R.h[1]=sn(t*.5)*.25;L.h[1]=sn(t*.57+2)*.25;L.j=.08+Math.max(0,sn(t*1.3+1))**8*.4;R.j=.08+Math.max(0,sn(t*1.1+3))**8*.4;
 const gait=(w,A,lift)=>{// diagonal trot; legs: [swing, fold]
  const g=o=>[sn(w+o)*A,Math.max(0,cs(w+o))*lift];F=[g(0),g(PI)];K=[g(PI*1.08),g(.08*PI)];};
 if(a==='Prowl'){const w=t*6.4;gait(w,.42,.7);y=-2.4+Math.abs(sn(w))*.7;ry=sn(w)*.05;rz=cs(w)*.03;R.n[0]+=.3;L.n[0]+=.3;R.h[0]-=.24;L.h[0]-=.24;}
 if(a==='Run'||a==='Charge'){const T=a==='Charge'&&!ig?t%3.4:t,run=a==='Run'?t:T-.8;if(a==='Charge'&&T<.8){// paws at the ground, heads low
    const k=ez(T/.35),p=Math.max(0,sn((T-.2)*13));y=-5*k;px=.12*k;R.n=[.55*k,-.1,0];L.n=[.55*k,-.1,0];R.h=[-.4*k,0,0];L.h=[-.4*k,0,0];R.j=L.j=.35*k;F=[[-.3*k-p*.5,p*.9],[.35*k,0]];K=[[.3*k,.3*k],[.3*k,.3*k]];ta=[.5*k,sn(t*14)*.2,0];}
   else if(a==='Charge'&&!ig&&T>2.1){a='Dazed';t=T;}
   else{const w=run*(a==='Charge'?17:14.5),s=sn(w);bend=s*.2;y=-1.5+Math.max(0,cs(w))*4.6;px=-s*.13;const f=o=>[sn(w+o)*.95,Math.max(0,cs(w+o))*1.25];F=[f(0),f(.45)];K=[f(PI*.86),f(PI*.86+.45)];R.n=[.2+s*.16,-.05,0];L.n=[.2+s*.16,-.05,0];R.h=[-.26-s*.1,0,0];L.h=[-.26-s*.1,0,0];R.j=.35+s*.12;L.j=.3-s*.12;ta=[-.15+s*.3,sn(w*.5)*.2,0];}}
 if(a==='Bite'){// one head snaps, the other rears back and spits; then they change
  const T=.95,N=inst.nb||3,tt=ig?t:t%(N*T+1.4),i=Math.min(N,Math.floor(tt/T)),u=tt-i*T;if(i<N){const B=i%2?L:R,O=i%2?R:L,k=kf(u,[[0,0],[.42,-1],[.47,-1],[.56,1],[.72,.8],[.95,0]]),o=kf(u,[[0,0],[.45,-.8],[.6,-1],[.7,1],[.95,0]]),d=Math.max(0,k),b=Math.max(0,-k);z=k*9;y=-b*4-d*1.5;px=b*-.1+d*.12;ry=(i%2?1:-1)*(b*.3-d*.24);
    B.n=[-b*.75+d*.62,b*.35-d*.12,0];B.h=[b*.35-d*.36,0,0];B.j=k<0?b*.95:u<.56?.95-(u-.47)*9:.02;O.n=[-Math.max(0,-o)*.55+Math.max(0,o)*.3,.25,0];O.h=[Math.max(0,-o)*.25-Math.max(0,o)*.2,-.3,0];O.j=u>.45&&u<.85?.8:.15;F=[[-d*.5+b*.2,b*.3],[d*.3+b*.2,b*.3]];K=[[d*.45-b*.2,b*.4],[d*.45-b*.2,b*.4]];}
  else{const q=cl(u/.55),s=sn(u*34)*(1-q);R.n=[.35*(1-q),s*.45,s*.2];L.n=[.35*(1-q),s*.45,-s*.2];R.j=L.j=.02;ry=s*.1;y=-2*(1-q);}
  if(!ig)for(let j=0;j<3;j++){const u0=j*T+.66,v=(tt-u0)/.85,s=j%2?1:-1,ok=v>=0&&v<=1;on('x7b'+j+'ball',ok,[s*mix(9.6,6,v),33+34*v-66*v*v-(5.5)*1,44+v*46],[t*9,0,0]);on('x7b'+j+'fuse',0);const g=(tt-u0-.85)/1.3;fire(S,'x6_'+j,g>0&&g<1?Math.min(1,g*6,(1-g)*5):0,t,s*6,90);}}
 if(a==='Howl'){const T=ig?t:t%4.6,k=kf(T,[[0,0],[.5,-1],[.72,-1],[1,1],[2.6,1],[3.1,0]]),d=Math.max(0,-k),u=Math.max(0,k),q=u>.6?sn(t*38)*.02:0;y=-d*5+u*1.4;px=d*.16-u*.3;z=-u*2;R.n=[d*.6-u*.62+q,-.05-u*.12,0];L.n=[d*.6-u*.62-q,-.05-u*.12,0];R.h=[d*.1-u*.78,0,0];L.h=[d*.1-u*.78,0,0];R.j=u*.75+q*3;L.j=u*.7-q*3;F=[[u*.3-d*.1,d*.4],[u*.3-d*.1,d*.4]];K=[[u*.32,d*.4+u*.2],[u*.32,d*.4+u*.2]];ta=[-.3*u,sn(t*9)*.15,0];
  if(!ig)for(let i=0;i<6;i++){const an=i*1.05+.4,r=44+i%2*14;spout(S,'x3_'+i,T-1.15-i*.24,sn(an)*r,cs(an)*r+6);}}
 if(a==='Dive'){// he leaps into the lava, circles below, and comes up like an eruption
  let T=ig?t:t%4.4,ph=inst.dv||0;if(!ig){ph=T<1.05?0:T<2.1?1:2;if(ph===2)T-=2.1;}
  if(ph===0){const c=ez(T/.38)*(1-ez((T-.4)/.1)),f=cl((T-.42)/.55);y=-c*7+sn(f*PI*.62)*24-f*f*f*66;z=f*22;px=-.1*c+(-.55+f*2.1)*(T>.42?1:0);F=[[-.9*f,.4],[-.9*f,.4]];K=[[.9*f,.2],[.9*f,.2]];R.j=L.j=.5*f;R.n=[.2*f,.1,0];L.n=[.2*f,.1,0];}
  else if(ph===1){hide=1;}
  else{const f=cl(T/.62),k=1-(1-f)*(1-f);y=T<.62?-58+k*82:24*(1-ez((T-.62)/.24))-sn(cl((T-.86)/.3)*PI)*5;px=T<.62?-1.15*(1-f*.5):-.55*(1-ez((T-.62)/.24));F=[[-.8*(1-ez((T-.6)/.25)),.5*(1-ez((T-.6)/.25))],[-.8*(1-ez((T-.6)/.25)),.5*(1-ez((T-.6)/.25))]];K=[[.6*(1-ez((T-.7)/.2)),0],[.6*(1-ez((T-.7)/.2)),0]];R.j=L.j=.8*(1-ez((T-.8)/.4));R.n=[-.4*(1-f),.2,0];L.n=[-.4*(1-f),.2,0];z=ig?0:22*(1-ez((T-1.2)/.9));}
  if(!ig){const T0=t%4.4;pool(S,'x8_',T0<.7?9:T0<.85?0:T0<1?1:T0<2.9?2+Math.floor(t*5)%2:T0<3.05?1:T0<3.2?0:9,0,26);spout(S,'x3_0',T0-1.95,0,24);}}
 if(a==='Twin fire'){const q=Math.min(1,t*2);y=-3*q;R.n=[.1,.62*q,0];L.n=[.1,.62*q,0];R.h=[-.05,.2*q,0];L.h=[-.05,.2*q,0];R.j=L.j=.75*q;bre=t>.8||!ig?1:0;F=[[-.2,.3],[-.2,.3]];K=[[.3,.35],[.3,.35]];if(!ig)ry=t*.9;}
 if(a==='Dazed'){const w=t*2.6;y=-9;px=.06;rz=.1;R.n=[.55+sn(w)*.12,sn(w*.8)*.35,0];L.n=[.5+sn(w+2)*.12,sn(w*.8+2)*.35,0];R.h=[-.1,sn(w)*.3,sn(w)*.25];L.h=[-.1,sn(w+1)*.3,sn(w+1)*.25];R.j=.4;L.j=.3;F=[[-.85,1.1],[-.8,1.2]];K=[[-.5,1.1],[-.5,1.1]];ta=[-.5,sn(t)*.1,0];}
 if(inst.look!=null&&!['Bite','Dive','Twin fire'].includes(a)){R.n[1]+=inst.look*.55;L.n[1]-=inst.look*.55;}
 y-=hu*3;px-=hu*.25;R.n[0]-=hu*.5;L.n[0]-=hu*.5;R.j+=hu*.5;L.j+=hu*.5;
 const D=hide?-140:0;S('chest',[px+bend*.5,ry,rz],[0,y+D,z]);S('rump',[-bend,0,-rz*.5]);S('ta',ta);S('tb',[ta[0]*.8,ta[1]*1.1,0]);
 for(const [s,H,g] of [['R',R,1],['L',L,-1]]){S('nk'+s,[H.n[0],g*H.n[1],g*H.n[2]]);S('hd'+s,[H.h[0],g*H.h[1],g*H.h[2]]);S('jw'+s,[H.j,0,0]);}
 [['R',0],['L',1]].forEach(([s,i])=>{const [f,fo]=F[i],[b,bo]=K[i],c=-y*.028*(a==='Run'||a==='Dive'?0:1);S('fu'+s,[f-c-px,0,0]);S('fd'+s,[fo+c*2.1-0,0,0]);S('bu'+s,[b-c*1.1-px*.6,0,0]);S('bd'+s,[bo*.8+c*2,0,0]);S('bf'+s,[-bo*.9-c*1.1,0,0]);});
 const f8=Math.floor(t*(a==='Run'||a==='Charge'?16:11))%8;for(let q=0;q<8;q++){S('x1f'+q,[a==='Run'||a==='Charge'?-.55:0,0,0],NO,q===f8&&!hide?ON:NO);S('x2f'+q,NO,NO,q===(f8+3)%8&&!hide?ON:NO);}
 const b4=Math.floor(t*14)%4;for(let q=0;q<4;q++)for(const s of ['R','L'])on('x3b'+q+s,bre&&q===b4);
 if(!ig&&VW){if(a!=='Howl')for(let i=a==='Dive'?1:0;i<6;i++)spout(S,'x3_'+i,-1,0,0);if(a!=='Dive')pool(S,'x8_',9);if(a!=='Bite')for(let j=0;j<3;j++){on('x7b'+j+'ball',0);on('x7b'+j+'fuse',0);}const T=t%3.4;for(let i=a==='Bite'?3:0;i<8;i++){const g=a==='Charge'||a==='Dazed'&&inst.anim==='Charge'?(T-.9-i*.14)/1.6:-1;fire(S,'x6_'+i,g>0&&g<1?Math.min(1,g*6,(1-g)*4):0,t,sn(i*2)*4,-26-(T-.9-i*.14)*34);}}}
function spout(S,q,T,ox,oz){const B=[0,.08,.15,.23,.42,.58,.74,.92];S(q+'x3r',NO,[ox,0,oz],T>=.04&&T<1.45?ON:NO);for(let k=0;k<7;k++)S(q+'x3c'+k,[0,k*.7,0],[ox,0,oz],T>=B[k]&&T<B[k+1]?ON:NO);for(let i=0;i<7;i++){const u=T-.15,an=i*.898+.4,v=17+hx(i,4)%13,y=6+(66+hx(i,5)%26)*u-88*u*u;S(q+'x9e'+i,[u*8,u*6,0],[ox+cs(an)*v*u,y,oz+sn(an)*v*u],u>0&&y>0?ON:NO);}}
function pool(S,q,k,ox=0,oz=0){for(let i=0;i<4;i++)S(q+'x5p'+i,NO,[ox,0,oz],i===k?ON:NO);}
function fire(S,q,g,t,ox,oz){S(q+'base',NO,[ox,0,oz],g>0?[g,1,g]:NO);for(let i=0;i<5;i++)S(q+'fl'+i,[sn(t*7+i*2)*.12,0,sn(t*9+i)*.14],NO,g>0?[1,(.75+.35*sn(t*(9+i)+i*1.7))*g,1]:NO);}
Object.assign(window.EBOSS,{spout,pool,fire});
/* the serpent: a chain of rings laid along a curve. k = curvature, h = height of the head, n = how many rings hang in the air behind it, st = how high the coils are stacked, w = side to side wave */
function wyrmPose(inst,S,t,a,m){const ig=inst.ig,on=(n,c,q=NO,r=NO)=>S(n,r,q,c?ON:NO),hu=a==='Hurt'?sn((t%1)*PI):0,rg=inst.rg??12;
 const COIL={k:.083,h:47,n:7.4,st:15,w:0},LINE={k:0,h:11,n:3,st:0,w:.1};let q={...COIL},wp=t*2,spin=.6,sp=0,hd=[0,0,0],jw=.08,ho=.35+sn(t*1.4)*.12,oz=0,sh=0,cen=1,rat=0;const L=(A,B,u)=>{const o={};for(const n in A)o[n]=mix(A[n],B[n],u);return o;};
 q.h+=sn(t*1.4)*1.6;hd=[.12+sn(t*1.1)*.08,sn(t*.8)*.35,sn(t*1.4)*.06];if(inst.look!=null)hd[1]=inst.look;rat=sn(t*.9)>.4?1:0;
 if(a==='Slither'){q={k:inst.kk||0,h:17+sn(t*3)*1.5,n:5,st:0,w:.3};wp=t*7;cen=0;hd=[.05,0,0];spin=1.6;ho=.15;oz=18;}
 if(a==='Spring strike'){// coils press down, the rings grind against each other, release, stretched out, gathers himself
  const T=ig?t:t%3.6,c=ez(T/.75)*(1-ez((T-.95)/.06)),r=ez((T-.95)/.14),b=ez((T-2)/.8);sp=c*9*T;q=L({...COIL,st:COIL.st*(1-.5*c),h:COIL.h*(1-.42*c)},{k:0,h:12,n:2,st:0,w:0},r*(1-b));cen=1-r*(1-b);oz=(ig?16:62)*r*(1-b);jw=.1+c*.15+(T>.95&&T<1.3?.95:0)+(T>1.3&&T<2?.3:0);ho=.35+c*.75-r*(1-b)*.6;hd=[c*.1-(r*(1-b))*.05,0,0];sh=c>.7&&r<.1?1:0;rat=c>.2?1:0;}
 if(a==='Ring throw'){const T=ig?t:t%3.8,k=kf(T,[[0,0],[.5,-1],[.62,1],[.8,-1],[.92,1],[1.1,-1],[1.22,1],[1.6,0]]);q.h+=k*3;hd=[-Math.max(0,-k)*.3+Math.max(0,k)*.4,k*.5,0];jw=.1+Math.max(0,k)*.5;sp=ez(T/.5)*7*Math.min(T,1.6);ho=.8;rat=1;}
 if(a==='Column cage'){const T=ig?t:t%4.6;if(ig){q={k:inst.kk||.03,h:15,n:4,st:0,w:.05};cen=0;oz=10;spin=2.4;ho=.3;wp=t*8;jw=.3;}else{const s=ez(T/.4)*(1-ez((T-2.7)/.3));q.h+=s*4;hd=[-.25*s+(T>2.6?.55*(1-ez((T-3)/.6)):0),sn(t*5)*.3*s,0];jw=.1+s*.4+(T>2.6&&T<3?.5:0);ho=.3+s*.9;sp=T*3;rat=1;}}
 if(a==='Sleep'){q={k:.075,h:11,n:2,st:9,w:0};hd=[.25,0,0];jw=0;ho=0;spin=0;rat=0;}
 if(a==='Dazed'){q={k:.05,h:9,n:2,st:0,w:.22};wp=t*1.5;cen=.6;hd=[.3,sn(t*2.2)*.4,sn(t*2.2)*.3];jw=.55;ho=.05;spin=.15;oz=20;}
 q.h-=hu*6;jw+=hu*.5;
 // lay the rings
 const Pp=[];let x=0,z=0,yl=q.h-1,th=PI+(q.st>1?.9:0);for(let i=0;i<NS;i++){const kk=q.k*(i<2?.3:1),wv=q.w*sn(wp-i*.62)*Math.min(1,i/3);th+=kk*DS*.5;const d=th+wv,b=RR(i)+q.st*Math.max(0,NS-4-i)*Math.abs(q.k)*DS/6.283,fall=1-ez((i+.4)/q.n),y=Math.max(b,mix(b,q.h-2,fall),yl-DS*.93),st=Math.sqrt(Math.max(4,DS*DS-(y-yl)**2));yl=y;x+=sn(d)*st;z+=cs(d)*st;th+=kk*DS*.5;Pp.push([x,y,z]);}
 const swim=ig&&inst.tr;let cx=0,cz=0;for(let i=7;i<NS;i++){cx+=Pp[i][0]/(NS-7);cz+=Pp[i][2]/(NS-7);}const ox=-cx*cen,ozz=-cz*cen+oz; for(const p of Pp){p[0]+=ox;p[2]+=ozz;}
 if(ig){// in the game the rings follow the way the head went; every change of shape flows
  const s0=inst.s||1,c0=cs(inst.ry||0),n0=sn(inst.ry||0),W=[],Tr=inst.tr;let k=0,rest=0,px=inst.x,pz=inst.z;if(swim)for(let i=0;i<NS;i++){let need=i?DS*s0:0;while(need>0){const n=Tr[k]||null;if(!n){const a=Tr[Tr.length-1],b=Tr[Tr.length-2]||[a[0]+n0,a[1]+c0],L=Math.hypot(a[0]-b[0],a[1]-b[1])||1;px+=(a[0]-b[0])/L*need;pz+=(a[1]-b[1])/L*need;need=0;break;}const L=Math.hypot(n[0]-px,n[1]-pz);if(L<=need){need-=L;px=n[0];pz=n[1];k++;}else{px+=(n[0]-px)/L*need;pz+=(n[1]-pz)/L*need;need=0;}}W.push([px,inst.y+Pp[i][1]*s0,pz]);}
  else for(const p of Pp)W.push([inst.x+(p[0]*c0+p[2]*n0)*s0,inst.y+p[1]*s0,inst.z+(p[2]*c0-p[0]*n0)*s0]);
  const o=inst.pw,dt=cl((inst.gt||0)-(inst.pc||0),0,.1);inst.pc=inst.gt||0;if(o&&dt<.1&&Math.hypot(o[0][0]-W[0][0],o[0][2]-W[0][2])<160)for(let i=0;i<NS;i++){const f=1-Math.exp(-dt*(swim?26:8.5-i*.1));for(let j=0;j<3;j++)W[i][j]=o[i][j]+(W[i][j]-o[i][j])*f;}inst.pw=W;
  for(let i=0;i<NS;i++){const dx=(W[i][0]-inst.x)/s0,dz=(W[i][2]-inst.z)/s0;Pp[i]=[dx*c0-dz*n0,(W[i][1]-inst.y)/s0,dx*n0+dz*c0];}}
 const at=i=>i<0?[Pp[0][0]*1.6-Pp[1][0]*.6,Pp[0][1],Pp[0][2]+DS]:Pp[Math.min(NS-1,i)];
 for(let i=0;i<NS;i++){const p=Pp[i],A=at(i-1),B=at(i+1===NS?i:i+1),dx=A[0]-B[0],dy=A[1]-B[1],dz=A[2]-B[2],yaw=Math.atan2(dx,dz),pit=-Math.atan2(dy,Math.hypot(dx,dz)||.01),j=sh?(hx(i,Math.floor(t*40))%5-2)*.14:0,pos=[p[0]+j,p[1],p[2]],turn=(i%2?1:-1)*(t*spin+sp)*(1-i*.02),bare=i>0&&i<=12&&i<=12-rg||(inst.thr||0)>>i&1;
  S('c'+i,[pit,yaw,turn*.3],pos);S('r'+i,[pit,yaw,turn],pos,bare?NO:ON);}
 S('hd',[hd[0],hd[1],hd[2]],[Pp[0][0],Pp[0][1]+1.5,Pp[0][2]+4]);S('jw',[jw,0,0]);S('hoR',[0,-ho*.35,(1-cl(ho,0,1.2))*-.75]);S('hoL',[0,ho*.35,(1-cl(ho,0,1.2))*.75]);
 const e=Pp[NS-1],f=Pp[NS-2],yw=Math.atan2(f[0]-e[0],f[2]-e[2]);for(let i=0;i<3;i++){const r=rat?sn(t*70+i*2)*.5:0,up=rat?.9:.25,d=5.6+i*3;S('tl'+i,[up*.6,yw+r*.3,(i%2?1:-1)*t*2+r],[e[0]-sn(yw)*d*cs(up),e[1]+d*sn(up),e[2]-cs(yw)*d*cs(up)]);}
 if(!ig&&VW){const T=t%3.8;for(let i=0;i<3;i++){const u=(T-.58-i*.3)/1.7,ok=a==='Ring throw'&&u>0&&u<1,d=sn(u*PI)*92,an=(i-1)*.55;on('x7r'+i+'r',ok,[sn(an)*d,9+(1-sn(u*PI))*18,cs(an)*d+14],[PI/2,t*16,0]);}
  const C=t%4.6;for(let i=0;i<10;i++){const an=i/10*6.283,g=i===2||i===3,u=ez((C-.5-i*.1)/.3)*(1-ez((C-3.5)/.5)),r=26-ez((C-2.7)/.16)*13;on('x8k'+i+'col',a==='Column cage'&&!g&&u>.01,[sn(an)*r,-40*(1-u),74+cs(an)*r],[C>2.7?.0:0,an,0]);}
  boomV(S,m,a==='Column cage'?C-2.72:9,0,74);}
 if(rg<99)inst.rgv=rg;}
function boomV(S,m,T,ox,oz){const O=[ox,0,oz],B=[.0,.06,.13,.21,.31,.43,.57,.73,.9,1.08];for(let k=0;k<3;k++)S('x9_x8i'+k,NO,O,NO);for(let k=0;k<9;k++)S('x9_x8b'+k,NO,O,k>=3&&T>=B[k]-.2&&T<B[k+1]-.2&&T>=0?ON:NO);S('x9_x8s',NO,O,T>=0&&T<1.4?ON:NO);for(let i=0;i<9;i++){const u=T,an=i*2.4+.5,v=26+hx(i,1)%18,y=8+(46+hx(i,2)%26)*u-75*u*u;S('x9_x9d'+i,[u*9,u*7,0],[ox+cs(an)*v*u*1.3,y,oz+sn(an)*v*u*1.3],u>0&&y>0?ON:NO);}}
window.EBOSS.boomV=boomV;
})();
