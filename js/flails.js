/* ---------- the three chain flails: models ----------
   Loaded after arms.js, before momo.js, on both pages. Built at double detail (drawn at half size) as real 3D objects: rounded, with an inside and an outside.
   Owner's choice: 1 Miner's Flail (iron ball, rivets, seams), 2 Crystal Geode (rock broken open, violet crystals inside), 3 Glacier Star (clear ice, an ember frozen in it).
   His complaint about the first set: "just expanded versions of the icons" = flat drawings with thickness. Never build a weapon like that again.
   FLAILS.part(id,what,P): what = 'handle' (hand at 0, tip at z +TIP*2), 'ball' (centre 0, hangs from +y), 'link' (along z). P(x,y,z,colour,glow,glass) */
window.FLAILS=(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const h1=(a,b,c)=>hx(a,b,c)%1000/1000,ns=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),s=t=>t*t*(3-2*t),u=s(x-i),v=s(y-j),w=s(z-k),l=(a,b,t)=>a+(b-a)*t;return l(l(l(h1(i,j,k),h1(i+1,j,k),u),l(h1(i,j+1,k),h1(i+1,j+1,k),u),v),l(l(h1(i,j,k+1),h1(i+1,j,k+1),u),l(h1(i,j+1,k+1),h1(i+1,j+1,k+1),u),v),w);};
const nrm=d=>{const n=Math.hypot(...d)||1;return d.map(k=>k/n);},sph=n=>[...Array(n)].map((_,i)=>{const u=1-2*(i+.5)/n,a=i*2.39996,r=Math.sqrt(1-u*u);return [cs(a)*r,u,sn(a)*r];});
const vol=(R,f)=>{for(let z=-R;z<=R;z++)for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++)f(x,y,z);};
// six-sided crystal from p along d; C(face 0..5, t along it, tip) -> [colour, glow]
const shard=(P,p,d,L,w,C,glass)=>{const D=nrm(d),ref=Math.abs(D[1])>.9?[1,0,0]:[0,1,0],dt=ref[0]*D[0]+ref[1]*D[1]+ref[2]*D[2],W=nrm(ref.map((k,i)=>k-D[i]*dt)),U=[D[1]*W[2]-D[2]*W[1],D[2]*W[0]-D[0]*W[2],D[0]*W[1]-D[1]*W[0]],E=[0,1,2].map(i=>[Math.floor(Math.min(p[i],p[i]+D[i]*L)-w-1),Math.ceil(Math.max(p[i],p[i]+D[i]*L)+w+1)]);
 for(let z=E[2][0];z<=E[2][1];z++)for(let y=E[1][0];y<=E[1][1];y++)for(let x=E[0][0];x<=E[0][1];x++){const r=[x-p[0],y-p[1],z-p[2]],q=r[0]*D[0]+r[1]*D[1]+r[2]*D[2];if(q<-.5||q>L)continue;const a=r[0]*U[0]+r[1]*U[1]+r[2]*U[2],b=r[0]*W[0]+r[1]*W[1]+r[2]*W[2],t=q/L,R=Math.max(.6,w*(t<.6?.85+t*.25:Math.max(0,1-(t-.6)/.4)));if(Math.max(Math.abs(a)*.87+Math.abs(b)*.5,Math.abs(b))>R)continue;const c=C(Math.floor((Math.atan2(b,a)+PI)/1.0473)%6,t,L-q<1.3,x,y,z);if(c)P(x,y,z,c[0],c[1]||0,glass);}};
const tube=(P,z0,z1,rad,f)=>{for(let z=z0;z<=z1;z++){const R=rad(z);for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const r=Math.hypot(x,y);if(r<=R)P(x,y,z,...[].concat(f(x,y,z,r/R,Math.atan2(y,x))));}}};
const torus=(P,c,ax,R1,R2,t,f)=>{for(let k=0;k<72;k++){const a=k/72*PI*2,u=cs(a)*R1,v=sn(a)*R2,o=ax==='x'?[0,u,v]:ax==='y'?[u,0,v]:[u,v,0];for(let z=-2;z<=2;z++)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(Math.hypot(x,y,z)<=t)P(c[0]+o[0]+x,c[1]+o[1]+y,c[2]+o[2]+z,f(Math.round(c[0]+o[0]+x),Math.round(c[1]+o[1]+y),Math.round(c[2]+o[2]+z),y));}};
const IRON=(x,y,z,l=0)=>{const n=ns(x*.35+9,y*.35,z*.35),k=Math.max(0,Math.min(4,Math.floor(n*3.4+l)));return ['#2e323a','#3e434d','#525966','#6a7280','#8e97a6'][k];},BRASS=(x,y,z,l=0)=>['#5e3a1e','#86552a','#b07a3c','#d8a858'][Math.max(0,Math.min(3,Math.floor(ns(x*.5,y*.5+4,z*.5)*2.6+l)))];
const LEA=(x,y,z,k)=>k<.14?'#2c1a10':['#5a3620','#6e4428','#84532f'][Math.floor(ns(x*.6,y*.6,z*.6)*2.99)];
const ROCK=(x,y,z)=>['#46424a','#57525a','#6a646c','#7e7880'][Math.floor(ns(x*.42,y*.42+7,z*.42)*3.6)]||'#7e7880',VIO=['#2e1266','#5a28b0','#8448dc','#ae7cf6','#dcc0ff'];
const ICE=(f,t,x,y,z)=>{const k=ns(x*.3,y*.3,z*.3);return t>.8?'#f4fdff':[ '#bfeaff','#8fd2f8','#64b4ec','#a8e0fd','#7cc6f4','#d8f5ff'][(f+Math.floor(k*2))%6];};

const make={
 minerflail:{
  handle:P=>{tube(P,-13,9,z=>z<-1?2.9:2.4,(x,y,z,q,a)=>{if(z<-1){const k=((a/6.283+z*.17)%1+1)%1;return q>.72&&k<.14?null:LEA(x,y,z,k);}return ns(x*.8,y*.8,z*.16)>.52?'#8a6238':x+y>1?'#a47a48':'#6c4826';});
   for(const z0 of [-2,8])tube(P,z0,z0+2,()=>3.5,(x,y,z)=>IRON(x,y,z,y>1?1:0));for(let k=0;k<6;k++){const a=k*1.047;for(const z of [-1,9])P(cs(a)*3.6,sn(a)*3.6,z,'#a8b0be');}tube(P,11,12,()=>2.4,(x,y,z)=>IRON(x,y,z,.6));torus(P,[0,0,14],'x',2.2,2.2,1,(x,y,z)=>IRON(x,y,z,1));
   for(let z=-19;z<=-13;z++)for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++)if(Math.hypot(x,y,z+16)<=3.5)P(x,y,z,IRON(x,y,z,y>1?1.2:.2));},
  // two iron halves held by three riveted brass bands; dents, scratches, worn edges
  ball:P=>{vol(12,(x,y,z)=>{const r=Math.hypot(x,y,z),ax=Math.abs(x),ay=Math.abs(y),az=Math.abs(z),band=ay<=1||ax<=1||az<=1,edge=ay===1&&ax>1&&az>1||ax===1&&ay>1&&az>1||az===1&&ax>1&&ay>1,dent=ns(x*.33+3,y*.33,z*.33)>.76?1.1:0;const R=band?9.2:8.5-dent;if(r>R)return;if(band&&r>8.1)return P(x,y,z,BRASS(x,y,z,edge?1.1:0));const seam=!band&&(ay===2||ax===2||az===2)&&r>7.7;P(x,y,z,seam?'#1e2128':dent?'#2e323a':ns(x*1.1,y*.25,z*1.1)>.83&&r>7.6?'#a8b2c0':IRON(x,y,z,y/9+.3));});
   for(let k=0;k<8;k++){const a=k*.7854+.3927;for(const q of [[cs(a),0,sn(a)],[0,cs(a),sn(a)],[cs(a),sn(a),0]]){for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let l=-1;l<=1;l++)if(Math.abs(i)+Math.abs(j)+Math.abs(l)<2&&Math.abs(i*q[0]+j*q[1]+l*q[2])<.6)P(q[0]*9.6+i,q[1]*9.6+j,q[2]*9.6+l,j>0||!(i||j||l)?'#ffe0a0':j<0?'#8a5a2c':'#d8a858');}}
   for(let y=9;y<=11;y++)for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++){const r=Math.hypot(x,z);if(r<=(y<11?3.9:2.8))P(x,y,z,IRON(x,y,z,y===10?1.4:.3));}torus(P,[0,13.4,0],'z',2.6,2.6,1.1,(x,y,z)=>IRON(x,y,z,y>14?1.4:.5));},
  link:P=>torus(P,[0,0,0],'x',2.7,4.6,1.25,(x,y,z)=>IRON(x,y,z,y>1?1.6:y<-1?.2:.8))},
 geodeflail:{
  handle:P=>{tube(P,-13,9,z=>z<-2?2.8:2.3,(x,y,z,q,a)=>{const k=((a/6.283-z*.09)%1+1)%1;if(z<-2)return q>.7&&((z+40)%4===0)?'#4a3a66':['#8a78b8','#a494d0','#b8aae0'][Math.floor(ns(x*.7,y*.7,z*.7)*2.99)];return k<.2&&q>.6?[VIO[2]]:['#2a2232','#382e42','#483c54'][Math.floor(ns(x*.6,y*.6,z*.2)*2.99)];});
   for(const z0 of [-3,8])tube(P,z0,z0+2,()=>3.6,(x,y,z,q)=>q>.8?(z===z0+1?'#efe6fa':'#b49ad8'):'#7a4ac0');for(const d of [[0,0,-1],[.7,.2,-1],[-.6,.5,-1],[0,-.8,-1]])shard(P,[d[0]*1.2,d[1]*1.2,-13],d,d[0]||d[1]?5:7,1.7,(f,t,tip)=>[VIO[tip?4:1+f%3],tip?1:0]);torus(P,[0,0,12.6],'x',2.4,2.4,1,(x,y,z)=>IRON(x,y,z,.8));},
  // a rough round rock, broken open: agate rings along the break, a hollow full of violet crystals behind it
  ball:P=>{const n=nrm([.42,-.12,.9]),t1=nrm([n[2],0,-n[0]]),t2=[n[1]*t1[2]-n[2]*t1[1],n[2]*t1[0]-n[0]*t1[2],n[0]*t1[1]-n[1]*t1[0]],c=n.map(k=>k*5);vol(11,(x,y,z)=>{const r=Math.hypot(x,y,z),R=8.9+(ns(x*.3+5,y*.3,z*.3)-.5)*3.4,q=x*n[0]+y*n[1]+z*n[2],brk=3.1+(ns(x*.5,y*.5,z*.5)-.5)*1.6;if(r>R||q>brk)return;if(Math.hypot(x-c[0],y-c[1],z-c[2])<6.6)return;const d=R-r,open=q>brk-2.4||Math.hypot(x-c[0],y-c[1],z-c[2])<8.4;
     if(!open||d<1.1){const cr=Math.abs(ns(x*.34+20,y*.34,z*.34)-.5)<.022&&r>6.5;return P(x,y,z,cr?VIO[1]:ROCK(x,y,z));}P(x,y,z,d<2?'#f4eefc':d<2.9?'#c9b2ec':d<3.7?'#efe2fa':d<4.6?'#9a6ade':'#5a2ca8',d>=4.6?1:0);});
   for(let k=0;k<17;k++){const a=k*2.4,e=Math.sqrt(k/17)*4.4,o=[0,1,2].map(i=>t1[i]*cs(a)*e+t2[i]*sn(a)*e),p=o.map((k2,i)=>k2-n[i]*(1.6-e*.55)),d=n.map((k2,i)=>k2*1.2+o[i]*(k%3?.05:.13));shard(P,p,d,6.2+hx(k,2)%4-e*.35,1.35+hx(k,4)%3*.28,(f,t,tip)=>[VIO[t>.86?4:t<.2?0:[1,2,3,4,2,1][f]],0]);}
   for(const [d,L] of [[[-.9,.35,-.2],5],[[-.75,.6,-.35],4],[[-.95,.1,.1],3.4],[[.4,-.8,-.5],4.6],[[.15,-.9,-.3],3.6],[[-.1,.2,-1],4.4],[[.25,.05,-1],3.4]])shard(P,nrm(d).map(k=>k*7.2),d,L+1.6,1.3,(f,t,tip)=>[VIO[tip?4:t<.25?0:1+f%3],0]);
   // iron claw that holds it
   for(let y=8;y<=10;y++)for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)if(Math.hypot(x,z)<=3.8-(y-8)*.5)P(x,y,z,IRON(x,y,z,.6));for(let k=0;k<4;k++){const a=k*1.571+.78;for(let i=0;i<=16;i++){const u=.3+i/16*.85,r=9.7+(i>13?-.6:0);for(const o of [0,1])for(const s of [-.5,.5])P(sn(u)*(r-o)*cs(a+s*.1),cs(u)*(r-o),sn(u)*(r-o)*sn(a+s*.1),IRON(i,k,o,o?0:1.2));}}torus(P,[0,12.6,0],'z',2.4,2.4,1,(x,y,z)=>IRON(x,y,z,1));},
  link:P=>{for(const s of [1,-1])shard(P,[0,0,0],[0,0,s],5.4,2.1,(f,t,tip)=>[VIO[tip?4:[1,2,3,3,2,1][f]],0]);for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const r=Math.hypot(x,y);if(r<=2.9&&r>1.4)for(let z=-1;z<=0;z++)P(x,y,z,IRON(x,y,z,y>0?1.4:.4));}}},
 icestar:{
  handle:P=>{tube(P,-13,8,z=>z<-1?2.8:2.3,(x,y,z,q,a)=>{const k=((a/6.283+z*.14)%1+1)%1;if(z<-1)return q>.7&&k<.16?'#16264a':['#2c4a82','#36589a','#4468ae'][Math.floor(ns(x*.6,y*.6,z*.6)*2.99)];return ['#c8dcec','#e2eef8','#ffffff','#a8c8e4'][Math.floor(ns(x*.5,y*.5,z*.25)*3.99)];});tube(P,-2,0,()=>3.5,(x,y,z,q)=>q>.75?'#ffffff':'#b8d8f0');
   for(let k=0;k<5;k++){const a=k*1.2566,d=[cs(a)*.55,sn(a)*.55,1];shard(P,[cs(a)*1.6,sn(a)*1.6,7],d,7,1.3,(f,t,tip,x,y,z)=>[ICE(f,t,x,y,z),tip?1:0]);}for(const d of [[0,0,-1],[.8,0,-.5],[-.8,0,-.5],[0,.8,-.5],[0,-.8,-.5]])shard(P,[0,0,-13],d,d[2]===-1?6:4.6,1.3,(f,t,tip,x,y,z)=>[ICE(f,t,x,y,z),tip?1:0]);},
  // long and short shards of clear ice round an ember that froze in
  ball:P=>{vol(5,(x,y,z)=>{const r=Math.hypot(x,y*.86,z),f=ns(x*.7+3,y*.5,z*.7);if(r>2.5+f*1.6)return;P(x,y,z,r<1.5?'#fffbe0':r<2.5?'#ffd860':f>.55?'#ff9a2e':'#ff6a1a',1);});
   const D=sph(16);vol(7,(x,y,z)=>{const r=Math.hypot(x,y,z);if(r<=5.8+(ns(x*.6,y*.6,z*.6)-.5)*1.4&&r>4.1)P(x,y,z,ICE(hx(x>>2,y>>2,z>>2)%6,.3,x,y,z),0,1);});
   D.forEach((d,i)=>{const L=i%2?8.4+hx(i,3)%2:5.2+hx(i,5)%2;shard(P,d.map(k=>k*4.4),d,L,i%2?2.3:1.8,(f,t,tip,x,y,z)=>[ICE(f,t,x,y,z),0],1);shard(P,d.map(k=>k*(4.4+L*.8)),d,L*.2+.6,i%2?.95:.8,()=>['#ffffff',0]);});
   for(const [x,z] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[2,0],[0,2]])P(x,6,z,'#ffffff');},
  link:P=>{shard(P,[0,0,-4.4],[.06,.04,1],8.4,1.9,(f,t,tip,x,y,z)=>[ICE(f,t,x,y,z),0],1);shard(P,[0,0,2.4],[.06,.04,1],2.4,.9,()=>['#ffffff',0]);shard(P,[0,0,-4.4],[0,0,1],1.6,1,()=>['#e8faff',0]);for(const z of [-6,-5,5,6])P(0,0,z,'#8af0ff',1);}}};
// how they hang: L chain length (world units), pitch = one link and turn = how much each is turned (voxels), tip = end of the handle, show = chain in the viewer, mount = distance from the ball's centre to its top ring (voxels), sc = drawing scale in the world
const CFG={minerflail:{L:13,mount:15,pitch:7,turn:PI/2,tip:15,show:7,sc:.33,rb:3.1},geodeflail:{L:8.5,mount:14,pitch:10.5,turn:.5,tip:14,show:5.25,sc:.33,rb:3.2},icestar:{L:11,mount:15,pitch:13,turn:1,tip:15,show:13,sc:.33,rb:3.6}};
return {ids:Object.keys(make),CFG,shard,part:(id,what,P)=>make[id][what](P),is:id=>!!make[id]};
})();
