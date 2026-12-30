/* ---------- Haunted Grove (world 8): models and their movement. What they do is in the block "HAUNTED GROVE" of momo.js ----------
   The owner's answers (CLAUDE.md): creepy AND beautiful, violet fog, warm lanterns; a spirit lantern switches between the living and the ghost world.
   Living things = dark violet wood, old stone, warm light. Ghost things = clear blue-green light. One voxel = one unit of the world, few clean colours, light from above, no noise. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ez=x=>{x=cl(x);return x*x*(3-2*x);},NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001],hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
// materials: [dark, shade, middle, light, bright edge]
const WO=['#1f181f','#2e252d','#43363f','#5a4851','#7a636a'],ST=['#262230','#3b3648','#575168','#7a738c','#aaa3b8'],BO=['#6e6454','#948871','#bfb296','#ddd2b8','#fff8e4'],IR=['#17141c','#25212c','#3a3544','#544e60','#837c90'],GH=['#063236','#0d565a','#189088','#46c8bc','#b8f4ea'],GD=['#4a3210','#7a5618','#ab7c26','#d6a53c','#f6dc8c'],EA=['#1a1420','#261d2c','#352a38','#473a46','#5c4c56'],MO=['#2f3a2c','#45543c','#5f724c','#80945e','#a8b87a'];
const HOT=['#ffffff','#fff2b0','#ffc64a','#ff9430','#e85a18'],COLD=['#ffffff','#d8fff6','#7ff4e2','#2fc8c0','#1a8a92'];
const MAT={W:[WO,'#010101'],S:[ST,'#010102'],B:[BO,'#010103'],I:[IR,'#010104'],G:[GH,'#010105'],A:[GD,'#010106'],E:[EA,'#010107'],M:[MO,'#010108']},PH=Object.fromEntries(Object.values(MAT).map(([p,c])=>[parseInt(c.slice(1),16),p]));
window.groveG=function*(A){const {V,put:put0,part,model,reg}=A,R=Math.round;
 const put=(v,x,y,z,c,g)=>{let q=c;if(typeof q==='function')q=q(R(x),R(y),R(z));if(q===undefined)return;if(q===null)put0(v,R(x),R(y),R(z),null);else if(Array.isArray(q))put0(v,R(x),R(y),R(z),q[0],q[1]);else put0(v,R(x),R(y),R(z),MAT[q]?MAT[q][1]:q,g);},
  raw=(v,x,y,z)=>x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?0:v.a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h],
  // give the plain materials their light: bright where the sky sees an edge, dark below
  lit=(v,glow)=>{const L=[];for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){const c=raw(v,x,y,z);if(!c)continue;const P=PH[c&0xffffff];if(!P)continue;const up=!raw(v,x,y+1,z),dn=!raw(v,x,y-1,z),side=!raw(v,x-1,y,z)||!raw(v,x,y,z-1)||!raw(v,x+1,y,z)||!raw(v,x,y,z+1),up2=!raw(v,x,y+2,z);L.push([x,y,z,P[up?(side?4:3):dn?0:up2&&side?3:side?2:1]]);}for(const [x,y,z,c] of L)put0(v,x,y,z,c,glow?1:0);return v;},
  box=(v,x0,y0,z0,x1,y1,z1,c,g)=>{for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)for(let y=y0;y<=y1;y++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)put(v,x,y,z,c,g);},
  el=(v,cx,cy,cz,rx,ry,rz,c,g,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1&&(!f||f(x,y,z)))put(v,x,y,z,c,g);},
  horn=(v,a,b,c,r0,r1,m,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.5)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,q=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.5,r0+(r1-r0)*t);el(v,q(0),q(1),q(2),r,r,r,m,g);}},
  P=(n,v,piv=NO,par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o}),
  mk=(id,name,h,parts,info,lights=[],anims=['Play'],x={})=>reg(id,Object.assign(model(name,'gro',h,parts,{cat:'Props',info:'Haunted Grove · '+info,lights,anims}),x)),
  // a flame that loops: pictures f0..; white at the root, coloured at the tips
  flame=(L,n,H,r0,C,at)=>{const o=[];for(let f=0;f<n;f++){const v=V(-6,-1,-6,6,H+7,6);for(const [i,[x0,z0,k]] of L.entries()){const h=H*k*(.8+.25*sn(i*2.2+f/n*6.283));for(let y=0;y<=h;y++){const t=y/h,r=r0*k*(1-t)**.8+.3,x=x0+sn(y*.5+f/n*6.283+i*1.9)*t*1.7;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a*a+b*b<=r*r)put(v,x+a,y,z0+b,C[t<.22?0:t<.42?1:t<.66?2:t<.86?3:4],1);}const q=(f/n+i*.41)%1;if(q<.6)put(v,x0+sn(i+q*5)*1.6,h+1+q*7,z0,C[q<.3?3:4],1);}o.push(P('f'+f,v,at));}return o;},
  // the echo of a thing that belongs to the other world: only some motes along its edges
  echo=(v,step,c)=>{const o=V(v.x0,v.y0,v.z0,v.x1,v.y1,v.z1);for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){if(!raw(v,x,y,z))continue;let e=0;for(const [a,b] of [[0,1],[0,2],[1,2]]){const q=[[1,0,0],[0,1,0],[0,0,1]],s=(k,d)=>!raw(v,x+q[k][0]*d,y+q[k][1]*d,z+q[k][2]*d);if((s(a,1)||s(a,-1))&&(s(b,1)||s(b,-1)))e++;}if(e&&(x+y*2+z*3+900)%step===0)put0(o,x,y,z,c,1);}return o;};
 yield;
 // ---------- the spirit lantern: a crooked stick on the hero's back, the lantern swings from it ----------
 {const s=V(-3,-8,-12,3,24,12);horn(s,[0,-6,-4],[0,8,-6],[0,17,-4],.9,.9,'W');horn(s,[0,17,-4],[0,22,0],[0,17,6],.8,.5,'W');put(s,0,16,6,GD[3]);for(const y of [2,3])for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(s,a,y,-5+b,GD[2]);lit(s);
  const l=V(-4,-12,-4,4,1,4);put(l,0,0,0,GD[3]);put(l,0,-1,0,GD[2]);box(l,-1,-2,-1,1,-2,1,'I');box(l,-2,-3,-2,2,-3,2,'I');for(const a of [-2,2])for(const b of [-2,2])box(l,a,-8,b,a,-4,b,'I');box(l,-2,-9,-2,2,-9,2,'I');put(l,0,-10,0,GD[2]);lit(l);
  const g=(C)=>{const q=V(-3,-9,-3,3,-3,3);box(q,-1,-8,-1,1,-4,1,(x,y,z)=>[!x&&!z?C[0]:y<-6?C[2]:C[1],1]);for(const [a,b] of [[-2,0],[2,0],[0,-2],[0,2]])for(const y of [-7,-6,-5])put(q,a,y,b,C[3],1);return q;};
  mk('g_lantern','Spirit lantern',24,[P('st',s),P('la',l,[0,16,6],0),P('w',g(HOT),[0,16,6],'la'),P('c',g(COLD),[0,16,6],'la')].map((p,i)=>{if(i){const v=p.v,o=V(v.x0,v.y0+16,v.z0+6,v.x1,v.y1+16,v.z1+6);for(let i=0;i<v.a.length;i++)o.a[i]=v.a[i];p.v=o;}return p;}),'you find it on the first hill; one press and you stand in the other world',[[0,10,6,'#ffb347',60,1]],['Living','Ghost','Switch']);}yield;
 // ---------- things that exist in one world only ----------
 {// ghost bridge: planks of light held by two bones; 18 x 18, you stand on y = 0
  const b=V(-9,-6,-9,8,1,8);for(let x=-9;x<9;x++)for(let z=-9;z<9;z++){const q=((z+9)%6);if(q===5)continue;put(b,x,-1,z,q===0||q===4?GH[2]:(x+((z+9)/6|0)*5+18)%9===0?GH[1]:GH[3],1);if(q===2)put(b,x,-2,z,GH[1],1);}for(const x of [-7,-6,5,6])for(let z=-9;z<9;z++)put(b,x,-3,z,GH[z%3?0:1],1);for(const x of [-8,7])for(const z of [-7,-1,5]){put(b,x,0,z,GH[4],1);}
  mk('g_plank','Ghost bridge',4,[P('b',b),P('e',echo(b,7,GH[2]))],'solid in the ghost world, a few motes of light in the living one',[[0,2,0,'#3ae0d0',46,0]],['Solid','Echo']);
  // living bridge: old boards, moss, rope
  const w=V(-9,-7,-9,8,3,8);for(let x=-9;x<9;x++)for(let z=-9;z<9;z++){const q=(z+9)%6,k=(z+9)/6|0;if(q===5||x<-8+hx(k,3)%2||x>7-hx(k,5)%2)continue;put(w,x,-1,z,hx(x>>1,z>>1,9)%9===0?'M':q===0||q===4?WO[2]:q===2&&(x+k*4+20)%7<3?WO[2]:WO[3]);put(w,x,-2,z,WO[0]);}for(const x of [-7,6]){for(let z=-9;z<9;z++)box(w,x,-4,z,x+1,-3,z,'W');for(const z of [-6,3]){box(w,x+(x<0?-1:2),-1,z,x+(x<0?-1:2),2,z,WO[4]);}}lit(w);
  mk('g_board','Old bridge',4,[P('b',w),P('e',echo(w,7,'#d8a860'))],'solid in the living world, a few warm motes in the ghost one',[],['Solid','Echo']);}yield;
 {// living barrier: a wall of dead roots and thorns, 12 wide, 30 high
  const v=V(-9,0,-6,9,34,6);for(let i=0;i<9;i++){const x=-6+i*1.5,h=24+hx(i,2)%9,l=sn(i*2.3)*3;horn(v,[x,0,sn(i)*2.4],[x+l,h*.5,cs(i*1.7)*3.2],[x-l*.7,h,sn(i*2.1)*2],2.1,.7,'W');}for(let i=0;i<5;i++){const y=4+i*5.4;horn(v,[-7,y,cs(i)*2],[0,y+(i%2?5:-3),3.4],[7,y+sn(i*1.9)*3,-1],1.4,1.2,'W');}
  for(let i=0;i<14;i++){const x=-7+hx(i,4)%15,y=3+hx(i,5)%26,z=3+hx(i,6)%2;put(v,x,y,z,BO[3]);put(v,x,y,z+1,BO[4]);}lit(v);
  mk('g_wallw','Root wall',34,[P('b',v),P('e',echo(v,17,'#d8a860'))],'blocks the way in the living world; in the ghost world the roots are long gone',[],['Solid','Echo']);
  // ghost barrier: a cemetery fence of light with a face in it
  const g=V(-7,0,-3,7,36,3);for(const x of [-6,-3,0,3,6])for(let y=0;y<30+(x%6?0:2);y++)put(g,x,y,0,y>26?GH[4]:y%9===0?GH[3]:GH[2],1);for(const y of [3,4,22,23])for(let x=-6;x<=5;x++)put(g,x,y,0,GH[y%2?3:2],1);for(const x of [-6,0,6]){for(const [a,b,c] of [[0,33,4],[-1,32,3],[1,32,3],[0,32,4]])put(g,x+a,b,0,GH[c],1);}
  el(g,-1,14,1,4.4,5,1.6,GH[3],1);for(const x of [-3,1]){box(g,x-0,14,1,x+1,16,2,GH[0]);}box(g,-2,10,1,0,12,2,GH[0]);
  mk('g_wallg','Ghost fence',34,[P('b',g),P('e',echo(g,9,GH[2]))],'blocks the way in the ghost world only',[[0,16,2,'#3ae0d0',50,0]],['Solid','Echo']);}yield;
 // ---------- open graves: the slab breaks, hands of earth reach out ----------
 {const h=V(-8,0,-16,8,18,-9);for(let x=-6;x<=5;x++)for(let y=0;y<=14;y++){if(Math.hypot(x+.5,Math.max(0,y-9))>6.2)continue;box(h,x,y,-13,x,y,-11,'S');}for(const [a,b] of [[-1,8],[-1,9],[-1,7],[-1,6],[-1,5],[0,8],[-2,8],[0,7],[-2,7]])put(h,a,b,-10,ST[1]);for(let x=-4;x<=3;x++)put(h,x,3,-10,ST[1]);box(h,-7,0,-14,6,1,-10,'S');for(const [x,y] of [[-6,2],[-5,2],[4,9],[4,10],[3,10],[-6,3]])put(h,x,y,-10,'M');lit(h);
  // frame of stones round the hole (12 x 18), the hole itself is in the ground
  const f=V(-10,-1,-12,9,3,13);for(let x=-8;x<=7;x++)for(let z=-10;z<=11;z++){if(x>-7&&x<6&&z>-9&&z<10)continue;const k=hx(x>>1,z>>1,3)%5;box(f,x,0,z,x,k===0?1:0,z,k===1?'M':'S');}lit(f);
  const C=[[-6,-9,5,-4],[-6,-3,5,2],[-6,3,5,8]].map(([x0,z0,x1,z1],i)=>{const v=V(-7,-2,-10,6,2,10);for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const j=(z===z1&&i<2&&hx(x>>1,i,4)%2)||(z===z0&&i&&hx(x>>1,i-1,4)%2);if(j)continue;put(v,x,-1,z,'S');put(v,x,0,z,'S');}for(const [x,z] of [[-3+i*2,z0+2],[2-i,z0+3]])put(v,x,0,z,'M');lit(v);const lv=v;if(i===1)for(let q=-1;q<=1;q++){put(lv,q-1,0,-1,ST[1]);put(lv,-1,0,q-1,ST[1]);}return P('c'+i,v,[0,0,(z0+z1)/2]);});
  const hand=(x,z,s,i)=>{const v=V(-10,-22,-12,10,14,12);horn(v,[x,-20,z],[x+s,-8,z],[x,2,z],1.4,1.1,'B');el(v,x,3.6,z,2,1.5,1.4,'B');for(const [q,l] of [[-2,3],[-1,5],[0,5.4],[1,4.6]]){horn(v,[x+q,4,z],[x+q*1.5,4+l*.6,z],[x+q*1.4,4+l,z+1.6],.55,.5,'B');}horn(v,[x+2*s,3,z],[x+3*s,4,z+1],[x+3*s,6,z+1],.55,.5,'B');lit(v);return P('a'+i,v,[x,-14,z]);};
  mk('g_grave','Open grave',18,[P('h',h,[0,0,-12]),P('f',f),...C,hand(-3.5,-4,-1,0),hand(3,0,1,1),hand(-2,5,-1,2)],'the slab shakes, breaks, and hands reach out of the ground',[[0,-8,0,'#9a6aff',50,0]],['Break','Closed'],{shot:1});}yield;
 // ---------- grabbing root ----------
 {const m=V(-11,-2,-11,11,5,11);el(m,0,-1.5,0,8,4.4,8,(x,y,z)=>y<0?undefined:'E');for(let i=0;i<7;i++){const a=i*.9+.3;horn(m,[cs(a)*3,2.4,sn(a)*3],[cs(a)*7,2,sn(a)*7],[cs(a+.3)*10,0,sn(a+.3)*10],1.1,.6,'W');}lit(m);const ps=[P('m',m)];
  for(let i=0;i<5;i++){const a=i/5*6.283,x=cs(a)*6,z=sn(a)*6,lo=V(-12,-4,-12,12,14,12),hi=V(-12,8,-12,12,26,12);horn(lo,[x,-3,z],[x*1.35,5,z*1.35],[x*1.1,11,z*1.1],1.9,1.4,'W');lit(lo);horn(hi,[x*1.1,11,z*1.1],[x*.9,18,z*.9],[x*.25,21,z*.25],1.4,.7,'W');put(hi,x*.2,20,z*.2,BO[4]);put(hi,x*.2,19,z*.2,BO[3]);lit(hi);ps.push(P('l'+i,lo,[x,-1,z]),P('u'+i,hi,[x*1.1,11,z*1.1],'l'+i));}
  mk('g_root','Grabbing root',24,ps,'twitches first, then closes like a fist; hit it to get free',[],['Grab','Sleep']);}yield;
 // ---------- a tree that watches ----------
 {const v=V(-24,0,-20,24,66,20);horn(v,[0,0,0],[3,24,-2],[-1,50,-1],8.5,4,'W');for(let i=0;i<8;i++){const a=i*.785+.2;horn(v,[cs(a)*6,6,sn(a)*6],[cs(a)*12,5,sn(a)*11],[cs(a+.25)*17,0,sn(a+.25)*15],2.6,.7,'W');}for(const [a,h,l,u] of [[2.6,40,17,14],[.5,38,19,16],[4.4,46,13,12],[5.7,34,12,8],[1.7,48,9,13]]){const x=cs(a),z=sn(a)*.8,p=[x*3,h,z*3],q=[x*l*.8,h+3,z*l*.8],e=[x*l,h+u,z*l];horn(v,p,q,e,2.3,.6,'W');for(const k of [.5,.75]){const m=[x*l*k,h+u*k*k,z*l*k];horn(v,m,[m[0]+z*7,m[1]+3,m[2]-x*7],[m[0]+z*8,m[1]+8,m[2]-x*8],1,.5,'W');}}
  for(let i=0;i<10;i++){const a=hx(i,1)%628/100,y=20+hx(i,2)%26,l=3+hx(i,3)%6;for(let q=0;q<l;q++)put(v,1+cs(a)*7,y-q,sn(a)*7,'M');}
  // the socket: a deep hole with a thick rim
  el(v,2,25,4,8.4,7.6,6,'W');el(v,2,25,9.6,6.4,5.2,3.4,null);lit(v);
  const b=V(-6,18,2,10,32,12);el(b,2,25,6,5.8,5.4,5,(x,y,z)=>[BO[y>27?4:y<22?2:3],0]);const iv=V(-3,20,8,7,30,13);el(iv,2,25,9.6,3.3,3.6,2,(x,y,z)=>{const q=Math.hypot(x-2,(y-25)*.92);return [q<.9?'#1a0a22':Math.abs(x-2)<.8&&Math.abs(y-25)<3?'#1a0a22':q<2?'#ffe88a':q<3?'#ffa42e':'#c8501a',1];});
  const lid=s=>{const l=V(-7,16,5,11,34,13);for(let x=-5;x<=9;x++)for(let y=0;y<=5;y++){if(((x-2)/7)**2+(y/5.6)**2>1)continue;for(let z=8;z<=10;z++)put(l,x,s>0?25+y:24-y,z,y===0?WO[4]:'W');}return lit(l);};
  mk('g_eye','Watching eye',64,[P('b',v),P('y',b,[2,25,6]),P('i',iv,[2,25,4]),P('u',lid(1),[2,31,7]),P('d',lid(-1),[2,19,7])],'opens slowly. While it looks at you: do not move',[[2,25,16,'#ffb040',70,2]],['Watch','Closed']);}yield;
 // ---------- light against the fog ----------
 {const v=V(-8,0,-8,8,40,8);box(v,-3,0,-3,2,1,2,'S');box(v,-2,2,-2,1,3,1,'S');for(let y=4;y<27;y++)box(v,-1,y,-1,0,y,0,y%8===3?'A':'I');horn(v,[0,26,0],[0,34,0],[-5,33,0],.9,.7,'I');lit(v);const l=V(-9,16,-5,1,33,5);box(l,-5,31,0,-5,32,0,'I');box(l,-7,29,-2,-3,30,2,'I');box(l,-8,28,-3,-2,28,3,'I');for(const x of [-7,-3])for(const z of [-2,2])box(l,x,22,z,x,27,z,'I');box(l,-7,20,-2,-3,21,2,'I');lit(l);
  const g=V(-7,21,-3,-3,28,3);box(g,-6,22,-1,-4,26,1,(x,y,z)=>[x===-5&&!z?HOT[0]:y<24?HOT[2]:HOT[1],1]);
  mk('g_lamp','Fog lamp',36,[P('b',v),P('l',l,[-5,32,0]),P('g',g,[-5,32,0],'l')],'strike it: the light drives the living fog back for a while',[[-5,24,0,'#ffb040',96,2]],['Burning','Dark']);}yield;
 {// great lantern (quest): a stone shrine with an owl's roof, the flame burns inside
  const v=V(-14,0,-14,14,54,14);for(const [r,y0,y1] of [[12,0,1],[10,2,4],[7,5,7]])box(v,-r,y0,-r,r-1,y1,r-1,'S');for(const x of [-6,4])for(const z of [-6,4]){box(v,x,8,z,x+1,28,z+1,'S');box(v,x-(x<0?1:0),18,z-(z<0?1:0),x+(x<0?1:2),19,z+(z<0?1:2),'A');}box(v,-8,29,-8,7,30,7,'S');for(let k=0;k<9;k++){const r=11-k*1.2;box(v,-R(r),31+k,-R(r),R(r)-1,31+k,R(r)-1,k%3===0?'A':'I');}for(const x of [-10,9])for(const z of [-10,9])horn(v,[x,31,z],[x*1.2,33,z*1.2],[x*1.2,37,z*1.2],1,.5,'A');horn(v,[-.5,39,-.5],[-.5,44,-.5],[-.5,48,-.5],1.6,.6,'A');for(const [x,y] of [[-9,3],[-8,3],[-9,4],[6,3],[-3,6],[-2,6]])put(v,x,y,-10,'M');
  for(const [x,y] of [[-2,11],[1,11],[-1,10],[0,10]])0;lit(v);const bw=V(-7,8,-7,7,14,7);el(bw,-.5,13,-.5,5,4.6,5,(x,y,z)=>y>12?undefined:'I');lit(bw);
  mk('g_great','Great lantern',50,[P('b',v),P('k',bw),...flame([[-1,-1,1],[2,1,.75],[-3,2,.7],[1,-3,.62]],6,13,2.5,HOT,[0,0,0]).map(p=>{const o=V(p.v.x0,p.v.y0+12,p.v.z0,p.v.x1,p.v.y1+12,p.v.z1);o.a.set(p.v.a);p.v=o;return p;})],'one of four. When all burn, the fog leaves the village',[[0,18,0,'#ffa63a',150,0]],['Burning','Dark']);}yield;
 {// bowls for the ghost flame
  const v=V(-9,0,-9,9,22,9);box(v,-6,0,-6,5,1,5,'S');box(v,-4,2,-4,3,3,3,'S');for(let y=4;y<11;y++)box(v,-2,y,-2,1,y,1,y===7?'A':'S');el(v,-.5,16,-.5,7,5.6,7,(x,y,z)=>y>15||y<10?undefined:'S');for(let a=0;a<4;a++){const w=a*1.571+.785;put(v,cs(w)*7-.5,15,sn(w)*7-.5,GD[3]);put(v,cs(w)*7-.5,16,sn(w)*7-.5,GD[4]);}lit(v);
  mk('g_bowl','Ghost flame',32,[P('b',v),...flame([[0,0,1],[-3,1,.7],[2,-2,.65],[1,3,.55]],6,14,2.6,COLD,[0,0,0]).map(p=>{const o=V(p.v.x0,p.v.y0+15,p.v.z0,p.v.x1,p.v.y1+15,p.v.z1);o.a.set(p.v.a);p.v=o;return p;})],'burns in the ghost world only: carry it to the cold bowl before the wisps of fog put it out',[[0,20,0,'#4ae8d8',110,0]],['Burning','Cold']);}yield;
 {// cemetery gate, opened by the ghost flame; 7 blocks wide
  const p=V(-30,0,-5,30,50,5);for(const s of [-1,1]){const x=s*25;box(p,x-4,0,-4,x+3,2,3,'S');box(p,x-3,3,-3,x+2,33,2,'S');box(p,x-4,34,-4,x+3,36,3,'S');box(p,x-3,12,-4,x+2,13,-4,'A');box(p,x-3,12,3,x+2,13,3,'A');el(p,x-.5,41,-.5,3.6,4,3.6,'B');for(const e of [-2,1]){box(p,x+e,41,-4,x+e,42,-4,'#17121a');box(p,x+e,41,3,x+e,42,3,'#17121a');}}lit(p);
  const leaf=s=>{const v=V(-23,0,-3,23,40,3);for(let k=0;k<7;k++){const x=s*(2+k*3),h=27+R(sn(k/6*PI*.5)*7);for(let y=1;y<=h;y++)put(v,x,y,0,'I');put(v,x,h+1,0,GD[4]);put(v,x-1,h,0,GD[2]);put(v,x+1,h,0,GD[2]);}for(const y of [4,5,22,23])for(let q=1;q<=21;q++)put(v,s*q,y,0,'I');for(let a=0;a<30;a++){const w=a/30*6.283;put(v,s*11+cs(w)*6,14+sn(w)*6,1,GD[a%3?2:3]);}return lit(v);},gl=V(-23,6,-2,23,24,3);for(const s of [-1,1]){el(gl,s*11,14,1,2.4,2.4,.9,COLD[2],1);put(gl,s*11,14,2,COLD[0],1);}
  mk('g_gate','Cemetery gate',46,[P('p',p),P('L',leaf(-1),[-22,0,0]),P('R',leaf(1),[22,0,0]),P('g',gl)],'only a ghost flame in the bowl beside it opens it',[[0,16,0,'#4ae8d8',60,3]],['Open','Closed']);}yield;
 {// altar where the lantern waits
  const v=V(-12,0,-12,12,24,12);box(v,-9,0,-9,8,1,8,'S');box(v,-7,2,-7,6,3,6,'S');box(v,-5,4,-4,4,9,3,'S');box(v,-6,10,-5,5,11,4,'S');for(const s of [-1,1]){horn(v,[s*9,0,5],[s*12,10,5],[s*5,18,4],1.7,.6,'W');}for(const [x,z] of [[-6,-8],[-5,-8],[4,-8]])put(v,x,2,z,'M');lit(v);
  mk('g_altar','Lantern altar',20,[P('b',v)],'the spirit lantern waited here for a long time',[]);}yield;
 // ---------- the living fog: one bank of it (drawn as smoke) ----------
 {const v=V(-20,0,-20,20,17,20);for(const [x,y,z,a,b,c] of [[0,4,0,15,8,12],[-9,3,6,9,6,8],[9,3,-6,9,7,9],[4,7,7,8,6,7],[-5,8,-4,7,6,7]])el(v,x,y,z,a,b,c,'#8a78b0');for(let z=-17;z<=17;z++)for(let y=0;y<=14;y++)for(let x=-17;x<=17;x++)if(raw(v,x,y,z)&&raw(v,x+1,y,z)&&raw(v,x-1,y,z)&&raw(v,x,y+1,z)&&raw(v,x,y,z+1)&&raw(v,x,y,z-1)&&y>0)0;
  mk('g_fog','Living fog',16,[P('b',v)],'creeps over the path and grabs those who stay too long',[],['Play'],{shade:1,tn:[.62,.54,.8,.62]});
  const w=V(-9,0,-9,9,16,9);el(w,0,6,0,6,6,6,'#7ff4e2');el(w,3,9,2,4,4,4,'#7ff4e2');el(w,-3,4,-3,4,4,4,'#7ff4e2');
  mk('g_wispfog','Cold wisp of fog',14,[P('b',w)],'drifts across the way and puts out a ghost flame',[],['Play'],{shade:1,tn:[.62,.95,.92,.6]});}yield;
 {// the hands of the fog
  const ps=[];for(let i=0;i<4;i++){const a=i*1.571+.5,x=cs(a)*7,z=sn(a)*7,v=V(-14,-4,-14,14,22,14);horn(v,[x,-3,z],[x*1.5,8,z*1.5],[x*.9,14,z*.9],1.5,1.1,'G');el(v,x*.85,15,z*.85,1.8,1.6,1.8,'G');for(let q=-1;q<=1;q++)horn(v,[x*.8-sn(a)*q*1.3,16,z*.8+cs(a)*q*1.3],[x*.5-sn(a)*q*2,19,z*.5+cs(a)*q*2],[x*.2-sn(a)*q*1.6,17,z*.2+cs(a)*q*1.6],.6,.5,'G');lit(v,1);ps.push(P('a'+i,v,[x,-2,z]));}
  mk('g_hands','Hands of the fog',20,ps,'the ghosts in the fog take hold of you',[[0,8,0,'#3ae0d0',60,0]],['Grab']);}yield;};

window.GROVE_POSE=(I,S,t,a,m)=>{const id=m.id,on=(n,k)=>S(n,NO,NO,k?ON:OF),V0=!I.ig;if(m.tn)I.tint=I.ptint||m.tn;
 const pic=(n,c,f,k=1)=>{const q=Math.floor(t*f)%c;for(let i=0;i<c;i++)on(n+i,k&&i===q);};
 if(id==='g_lantern'){const w=V0?(a==='Ghost'?1:a==='Switch'?Math.floor(t/1.4)%2:0):I.w,sw=V0?sn(t*2.1)*.16:I.sw||0,sz=V0?sn(t*1.6+1)*.12:I.sz||0;S('la',[sw,0,sz]);on('w',!w);on('c',w);I.altC=w;return true;}
 if(['g_plank','g_board','g_wallw','g_wallg'].includes(id)){const k=V0?(a==='Echo'?0:1):I.k??1,q=ez(k);S('b',NO,[0,(1-q)*-3+(V0&&/plank|board/.test(id)?5:0),0],k<.04?OF:[.55+.45*q,k<1?q:1,.55+.45*q]);S('e',NO,[0,sn(t*1.7+(I.x||0)*.1)*.7,0],k>.5?OF:ON);I.lk=k;return true;}
 if(id==='g_grave'){// u = seconds since the slab began to shake (-1 = closed)
  const u=V0?(a==='Closed'?-1:t%5.6-.8):I.u??-1,sh=u>0&&u<.8?sn(u*70)*.35*(.4+u):0;on('f',1);S('h',[u>.8&&u<4.2?-.14:sh*.03,0,sh*.04]);
  for(let i=0;i<3;i++){const f=cl((u-.8-i*.06)*2.6),b=u>4?ez((u-4)/.7):0,k=f*(1-b);S('c'+i,[k*(i-1)*-.9,0,k*(i===1?.35:-.2)],[sh,(u>0&&u<.8?Math.abs(sh)*1.3:0)-k*17,0],b&&b<1?[.4+.6*b,1,.4+.6*b]:ON);}
  for(let i=0;i<3;i++){const k=ez((u-1-i*.09)/.3)*(1-ez((u-3.4)/.5));S('a'+i,[sn(t*7+i*2)*.22*k,sn(t*3+i)*.4,sn(t*5.3+i*1.4)*.26*k],[0,(k-1)*22,0],k<.03?OF:ON);}I.lk=cl((u-.8)*4)*(1-cl((u-4)*2));return true;}
 if(id==='g_root'){// g = 0 asleep .. 1 closed; tw = twitching before it strikes
  const c=t%4,g=V0?(a==='Sleep'?0:c<1.1?0:c<1.25?(c-1.1)/.15:c<3.1?1:1-cl((c-3.1)/.5)):I.g||0,tw=V0?(a!=='Sleep'&&c>.3&&c<1.1?1:0):I.tw||0,hit=I.hit||0;S('m',[tw*sn(t*50)*.05,0,tw*sn(t*43)*.05],[0,tw*.8,0],[1+g*.08,1+tw*.25,1+g*.08]);
  for(let i=0;i<5;i++){const w=i/5*6.283,o=Math.sin(cl(g)*PI)*.7,q=g>0?1:0,sq=g>=1?sn(t*9+i)*.05+hit*.35:0,k=-(1-g)*.2-o+sq;S('l'+i,[sn(w)*k+tw*sn(t*30+i)*.1,0,-cs(w)*k],[0,(g>0?0:-13)+(tw?2.2+sn(t*26+i*2)*1.4:0),0],q||tw?[1,.35+.65*Math.max(g,tw*.2),1]:OF);S('u'+i,[-sn(w)*(1-g)*.8+sn(w)*o*1.1,0,cs(w)*(1-g)*.8-cs(w)*o*1.1],NO,g>.05?ON:OF);}return true;}
 if(id==='g_eye'){const c=t%6.4,o=V0?(a==='Closed'?0:c<1.4?0:c<2.3?ez((c-1.4)/.9):c<5?1:1-ez((c-5)/.4)):I.o||0,lx=V0?sn(t*1.3)*.45:I.lx||0,ly=V0?.12:I.ly||0,bl=o>0&&o<1?sn(t*30)*.03:0;S('b',[0,0,sn(t*.8)*.008]);S('y',[ly*.6,lx*.7,0]);S('i',[ly,lx,0]);S('u',[bl,0,0],[0,o*4.4,-o*1.2],[1,1-o*.55,1]);S('d',[-bl,0,0],[0,-o*3.6,-o*1.2],[1,1-o*.55,1]);I.lk=o;return true;}
 if(id==='g_lamp'){const b=V0?a!=='Dark':I.lit>0;S('l',[sn(t*1.5+(I.x||0))*.07,0,sn(t*1.1+(I.z||0))*.09]);const f=V0?1:cl((I.lit||0)/4,.25,1);on('g',b);I.lk=b?f*(.94+.06*sn(t*11)):0;return true;}
 if(id==='g_great'||id==='g_bowl'){const b=V0?a==='Burning':I.lit;pic('f',6,11,b);I.lk=b?.92+.08*sn(t*9):0;return true;}
 if(id==='g_gate'){const o=V0?(a==='Closed'?0:ez((t%4-.8)/1.8)):I.open||0,r=o>0&&o<1?sn(t*40)*.012:0;S('L',[0,-o*1.45+r,0]);S('R',[0,o*1.45+r,0]);on('g',o<.05);I.lk=o<.05?.8+.2*sn(t*2):0;return true;}
 if(id==='g_fog'||id==='g_wispfog'){S('b',[0,t*.12+(I.ph||0),0],NO,[1+sn(t*.7+(I.ph||0))*.08,1+sn(t*.9)*.12,1+cs(t*.6)*.08]);return true;}
 if(id==='g_hands'){const u=V0?t%2:I.u||0;for(let i=0;i<4;i++){const w=i*1.571+.5,k=ez((u-i*.05)/.28),q=ez((u-1.1)/.35);S('a'+i,[sn(w)*(.35*(1-k)-q*.3)+sn(t*12+i)*.04,0,-cs(w)*(.35*(1-k)-q*.3)],[0,(k-1)*24-q*22,0],k-q<.03?OF:ON);}return true;}
 return true;};
})();
