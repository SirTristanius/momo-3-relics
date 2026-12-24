/* ---------- the enemies of Emberforge Depths (world 7): bodies and movement; how they fight is in momo.js (EM.foes) ----------
   Owner's answers: walking furnace with a furnace door as shield (weak spot = the fire in his back), cinder goblin, lava centipede that curls up and rolls, a cannon on legs,
   a slime of crusted lava, a hammerhead beetle that strikes its own sparks, a lava warlock. All of them harden to stone and crumble to ash.
   Every body from a blank page; everything that comes in pairs is built once and mirrored. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const SEG=9,GAP=5;
window.emberFoesG=function*(A,K){const {V,put,get,part,model,reg}=A,{pt,el,flesh}=K;
 const horn=(v,a,b,c,r0,r1,f,g)=>{K.horn(v,a,b,c,r0,r1,f,g);const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*2)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k];pt(v,p(0),p(1),p(2),typeof f==='function'?(x,y,z)=>f(x,y,z,t):f,g);}},seg=(v,a,b,r0,r1,f,g)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r0,r1,f,g);
 const G=()=>V(-3,-4,-34,38,48,34),P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o});
 const cut=f=>{const t=G(),L=[];f(t);for(let z=-34;z<=34;z++)for(let y=-4;y<=48;y++)for(let x=0;x<=38;x++){const c=get(t,x,y,z);if(c==null||c===0)continue;L.push([x,y,z,...(typeof c==='number'?['#'+(c&0xffffff).toString(16).padStart(6,'0'),c>>24&1]:[c,0])]);}return L;};
 const lay=(L,Q)=>{const b=[99,99,99,-99,-99,-99];for(const [x,y,z] of L)for(const q of Q){const p=[q*x,y,z];for(let i=0;i<3;i++){b[i]=Math.min(b[i],p[i]);b[i+3]=Math.max(b[i+3],p[i]);}}const v=V(...b);for(const [x,y,z,c,g] of L)for(const q of Q)put(v,q*x,y,z,c,g);return v;};
 const W=(n,piv,par,f,o)=>P(n,lay(cut(f),[1,-1]),piv,par,o),O=(n,piv,par,q,f,o)=>P(n,lay(cut(f),[q]),piv,par,o); // W = middle part, both halves; O = one side only
 const T=(n,piv,par,f,o)=>{const L=cut(f);return [['R',1],['L',-1]].map(([s,q])=>P(n+s,lay(L,[q]),[q*piv[0],piv[1],piv[2]],typeof par==='string'&&par[0]==='*'?par.slice(1)+s:par,o));};
 const bx=(t,x0,x1,y0,y1,z0,z1,f,g)=>{for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)pt(t,x,y,z,f,g);};
 const front=(t,x,y,z1=30)=>{for(let z=z1;z>-10;z--)if(get(t,x,y,z))return z;return 0;};
 const mk=(id,name,h,parts,info,lights,anims,cat='Enemies')=>reg(id,model(name,'mobv',h,parts,{cat,info,anims,lights:lights.map(l=>[...l.slice(0,5),typeof l[5]==='string'?Math.max(0,parts.findIndex(p=>p.n===l[5])):l[5]])}));
 /* materials: few flat colours, light above, dark below */
 const IR=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%9;return h===0?'#46424d':h<3?'#2b2930':'#37343d';},IL='#5d5864',IE='#7d7784',RV='#a89e98',DK='#17151b';
 const HT=['#5a1c10','#a8380e','#f0601a','#ffa82e','#ffe9a0'],LV=(x,y,z)=>{const w=sn(x*.8+sn(y*.6)*1.4)+sn(z*.75-y*.45);return [w>1.1?HT[4]:w>.3?HT[3]:w>-.9?HT[2]:'#d8480e',1];};
 const BA=(x,y,z)=>{const h=hx(x,y>>1,z)%10;return h===0?'#4d444c':h<4?'#29242b':'#352f37';};                                    // basalt crust
 const CK=(x,y,z,k=.17)=>Math.abs(sn(x*.75+y*.5+1)+sn(z*.8-y*.62))<k;                                                                 // cracks

 /* ===== FURNACE GUARD: a squat iron stove on two legs. The door has been taken off its hinges and is carried as a shield; what it used to close is now open in his back ===== */
 {const bw=y=>8.4+2.2*sn((y-8)/21*PI),bodyF=t=>{for(let y=8;y<=28;y++){const w=bw(y),d=w*.86;for(let z=-10;z<=10;z++)for(let x=0;x<=11;x++){const q=Math.abs(x/w)**3+Math.abs(z/d)**3;if(q>1)continue;const band=y===9||y===18||y===27,back=z<0&&x<=5&&y>=12&&y<=23-(x>3?x-3:0);
     if(back){if(x%3===0&&q>.62)put(t,x,y,z,y%5===2?IE:'#4a464f');else if(q>.62)continue;else put(t,x,y,z,q>.2?LV(x,y*1.3,z)[0]:HT[4],1);continue;}
     if(q<.3)continue;put(t,x,y,z,band?((x+z*2+40)%4===0?RV:IL):q>.5?IR(x,y,z):DK);}}
    for(let y=11;y<=24;y++)for(const x of [6])for(let z=-10;z<-4;z++)if(get(t,x,y,z)&&!get(t,x,y,z-1))put(t,x,y,z-1,y%3===0?RV:IL);for(let x=0;x<=6;x++)put(t,x,x>4?23:25,-front(t,0,0)-0-8,IL);
    // vents in the belly
    for(const y of [12,14,16])for(let x=0;x<=5;x++){const z=front(t,x,y);put(t,x,y,z,x===0?IL:HT[2],x===0?0:1);put(t,x,y+1,z+1,IL);}};
  const parts=[W('body',[0,9,0],-1,bodyF),
   W('head',[0,28,1],0,t=>{for(let y=28;y<=36;y++){const r=6.6*Math.sqrt(Math.max(0,1-((y-28)/9)**2.4));for(let z=-7;z<=9;z++)for(let x=0;x<=7;x++){const q=Math.hypot(x,(z-1)*.95);if(q>r)continue;put(t,x,y,z,y===28?IL:q>r-1.3?IR(x,y,z):DK);}}
     for(let x=0;x<=5;x++){for(const y of [30,31]){const z=front(t,x,y);if(x===0){put(t,x,y,z+1,IL);continue;}put(t,x,y,z,y===31?HT[4]:HT[3],1);}const z=front(t,x,32);put(t,x,32,z+1,IE);put(t,x,33,z+1,IL);if(x)put(t,x,29,front(t,x,29),x%2?DK:IL);}
     put(t,0,29,front(t,0,29)+1,IL);bx(t,0,0,36,38,0,2,IL);for(let x=0;x<=3;x++)for(let y=38;y<=41;y++){const r=Math.hypot(x,y-39.4);if(r<2.4&&r>1)put(t,x,y,1,IE);}}),
   ...T('pipe',[6,25,-5],0,t=>{for(let y=23;y<=36;y++)for(let z=-10;z<=-2;z++)for(let x=3;x<=10;x++){const c=6+(y-23)*.07,r=Math.hypot(x-c,z+6),e=y>=34?3.2:y===28?2.9:2.4;if(r>e)continue;if(y>33&&r<1.7){if(y===34)put(t,x,y,z,HT[2],1);continue;}put(t,x,y,z,y>=34||y===28?IL:r>1.6?IR(x,y,z):DK);}}),
   ...T('arm',[10,24,0],0,t=>{el(t,11.6,24.4,0,4.2,3.8,4.4,(x,y,z)=>y===22?IE:(x+z+40)%5===0&&y===24?RV:IR(x,y,z));seg(t,[12,22,.4],[14.4,17,2],2.4,2.1,IR);}),
   ...T('fore',[14.4,17,2],'*arm',t=>{el(t,14.4,17,2,2.7,2.7,2.7,IL);seg(t,[14.6,16,3],[14.8,12.4,7],2.3,2.6,IR);el(t,14.8,11.8,8,2.8,2.6,2.8,(x,y,z)=>z>9&&y%2===0?DK:IL);}),
   ...T('leg',[5,9,0],-1,t=>{el(t,5,8.6,0,3.3,3.2,3.4,IL);seg(t,[5.2,8,.4],[6.2,3.4,.6],2.6,2.4,IR);for(let z=-4;z<=7;z++)for(let x=2;x<=10;x++){const q=Math.abs((x-6.2)/4.4)**3+Math.abs((z-1.4)/6)**3;if(q>1)continue;for(let y=0;y<=2;y++)if(y<2||q<.6)put(t,x,y,z,y===0?DK:z>4&&x%3===2?DK:IL);}})];
  // the poker, red hot at the end
  parts.push(O('pok',[14.8,12,8],'foreR',1,t=>{for(let z=2;z<=29;z++)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(Math.abs(a)+Math.abs(b)>(z>20?2:1))continue;put(t,15+a,12+b,z,z>25?HT[4]:z>21?HT[3]:z>17?HT[2]:z>14?HT[0]:z<4?IE:(z>>1)%2?'#3b3741':'#2b2930',z>17?1:0);}for(let y=8;y<=11;y++)for(let a=0;a<=1;a++)put(t,15,y,25+a,HT[y<10?4:3],1);el(t,15,12,2,1.6,1.6,1,IE);}));
  // the furnace door: arched, thick, a barred window that still glows, a wheel to lock it, two hinges
  {const v=V(-19,1,10,6,31,16),cx=-7,R=9.4;for(let y=2;y<=30;y++)for(let x=-19;x<=6;x++){const top=y>20?Math.hypot(x-cx,(y-20)*.98)<=R:Math.abs(x-cx)<=R;if(!top)continue;const ed=y>20?Math.hypot(x-cx,(y-20)*.98)>R-1.9:Math.abs(x-cx)>R-1.9||y<4,wn=y>=17&&y<=24&&Math.hypot((x-cx)/5,(y-20)/4.6)<1;
    for(let z=11;z<=13;z++){if(wn&&!ed){if(z===12)put(v,x,y,z,Math.hypot((x-cx)/5,(y-20)/4.6)<.55?HT[3]:HT[2],1);continue;}put(v,x,y,z,ed?(z===13?IE:IL):IR(x,y,z));}
    if(ed)put(v,x,y,14,(x+y+60)%5===0?RV:IL);else if(wn&&(x-cx+50)%2===0)put(v,x,y,14,'#4a464f');}
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){const r=Math.hypot(x,y);if(r<4.3&&r>2.8||(x===0||y===0)&&r<3)put(v,cx+x,10+y,15,r<1?RV:IE);if(r<1.2)put(v,cx+x,10+y,14,IL);}
   for(const y of [6,22])for(let x=-19;x<=-14;x++)for(let q=0;q<3;q++)if(x>-19||q===1)put(v,x,y+q,14,x===-15?RV:IE);
   for(let z=8;z<=11;z++)for(let y=11;y<=13;y++)put(v,-14,y,z,IL);parts.push(P('shd',v,[-14.8,12,8],'foreL'));}
  mk('iguard','Furnace guard',44,parts,'Emberforge Depths · an iron stove on legs with its own door as a shield. From the front nothing gets through. Hit the fire in his back, or knock the shield aside with a heavy blow',[[0,17,-9,'#ff7a1e',44,0],[0,31,9,'#ffb02e',38,1],[15,12,27,'#ff7a1e',22,'pok']],['Idle','March','Bash','Slam','Open','Hurt','Crumble']);}yield;

 /* ===== CINDER GOBLIN: burnt black, the embers still glow in the cracks of his skin; ears like bat wings, arms down to the ground. He tears the coals he throws out of his own back ===== */
 {const SK=(x,y,z)=>CK(x*.9,y*.9,z*.9,.1)&&!(y>16&&z>5)?[HT[2],1]:hx(x,y,z)%6===0?'#453a3d':hx(x,y>>1,z)%2?'#2a2427':'#332b2f',CL=(x,y,z,t)=>t>.7?'#ffe0b0':t>.35?'#c8a888':'#6a5248';
  const parts=[W('hip',[0,7.5,0],-1,t=>el(t,0,7.6,-.4,3,2.4,2.4,SK)),
   W('body',[0,8,0],0,t=>{flesh(t,[[0,9,-.2,3],[0,12,.2,3.6],[0,14.4,-.8,3.2],[2.4,13.6,.2,2.2]],SK,7);el(t,0,13.6,-3.4,3,2.8,2.4,LV);for(let i=0;i<7;i++){const a=i*.52-.1;horn(t,[Math.abs(sn(a*2))*2.6,11.4+i*.8,-4.6],[Math.abs(sn(a*2))*3.4,12.2+i*.8,-6],[Math.abs(sn(a*2))*3.2,13.6+i*.8,-7.2],.7,.45,BA);}for(let y=9;y<=12;y+=1)for(let x=1;x<=2;x++){const z=front(t,x,y);if(y%2)put(t,x,y,z,'#5a4a4c');}}),
   W('head',[0,15.4,2],'body',t=>{el(t,0,18.6,4.4,5.4,4.3,4.6,SK);el(t,0,16.4,6.4,4.6,2,3,SK);for(let x=1;x<=5;x++){const y=x<3?20:x<5?21:22,z=front(t,x,20);put(t,x,y,z+1,'#5d4f52');put(t,x,y,z,'#453a3d');}
     for(let x=2;x<=5;x++)for(let y=18;y<=20;y++){const z=front(t,x,y);if(y===20&&x<4||y===18&&x>4)continue;put(t,x,y,z,x===3&&y===18?'#2a0c06':y===18?HT[3]:HT[4],x===3&&y===18?0:1);}
     horn(t,[0,18,8.6],[0,18,11.4],[0,15.8,12.6],1.3,.7,(x,y,z,q)=>q>.8?'#7a3a28':SK(x,y,z));for(let x=0;x<=5;x++){const y=x>3?16:15,z=front(t,x,y);for(let k=0;k<3;k++)put(t,x,y,z-k,null);put(t,x,y,z-2,x%2?HT[3]:HT[2],1);if(x%2===1)put(t,x,y+.6,z,'#ffe9c8');}}),
   W('jaw',[0,15,4],'head',t=>{for(let z=4;z<=9;z++)for(let x=0;x<=4;x++){if(Math.hypot(x/4.6,(z-4)/5.6)>1)continue;put(t,x,13,z,SK(x,13,z)[0].length>1&&!Array.isArray(SK(x,13,z))?SK(x,13,z):'#332b2f');if(Math.hypot(x/4.6,(z-4)/5.6)>.7)put(t,x,14,z,(x+z)%2?'#ffe9c8':'#453a3d');}}),
   ...T('ear',[4.8,19,3.4],'head',t=>{for(let k=0;k<=24;k++){const u=k/24,w=3.2*sn(Math.min(1,.32+u*.72)*PI)**.8;for(let d=-w;d<=w*.7;d+=.5){const x=4.6+u*11.5,y=19+u*4.6+d-sn(u*PI)*.8,z=3.4-u*3.4;const e=d<-w+.9||d>w*.7-.7,no=u>.45&&u<.6&&d<-w*.3;if(no)continue;put(t,x,y,z,e?'#332b2f':'#2a2427');if(!e)put(t,x,y,z+1,u>.75?HT[1]:(k+Math.round(d))%5===0?HT[2]:'#7a3020',(k+Math.round(d))%5===0&&u<=.75?1:0);}}}),
   W('tuft',[0,22,3],'head',t=>{for(const [x,z,h] of [[0,4,7],[1.4,2.6,5.6],[0,1,6],[2.4,4,3.6]])horn(t,[x,21.6,z],[x+.4,23+h*.3,z-.6],[x*.8,22+h,z-3],1.3,.45,(a,b,c,q)=>[q<.3?HT[2]:q<.65?HT[3]:HT[4],1]);},{noise:0}),
   ...T('arm',[3.8,14,.4],'body',t=>{el(t,4.2,14,.4,1.9,1.8,1.9,SK);seg(t,[4.4,13.6,.4],[7.4,9.2,1.4],1.4,1.15,SK);}),
   ...T('hand',[7.4,9.2,1.4],'*arm',t=>{el(t,7.4,9.2,1.4,1.4,1.4,1.4,'#453a3d');seg(t,[7.4,9,1.6],[8,4.8,4.4],1.15,1.35,SK);el(t,8,4,5,1.7,1.4,1.7,SK);for(const [dx,dz] of [[-1.3,1],[.1,1.5],[1.4,.8]])horn(t,[8+dx*.6,3.8,5.4+dz*.5],[8+dx*1.2,3.4,6.4+dz],[8+dx*1.5,1.4,6.8+dz*1.2],.75,.5,CL);}),
   ...T('leg',[2,7,0],'hip',t=>{seg(t,[2,7,0],[3.4,4.6,3],1.7,1.25,SK);}),
   ...T('shin',[3.4,4.6,3],'*leg',t=>{seg(t,[3.4,4.6,3],[3.5,2,-.4],1.2,.95,SK);seg(t,[3.5,1.6,-.4],[3.7,.6,2.6],1,1.1,SK);for(const d of [-1,0,1])horn(t,[3.7+d*.8,.8,3],[3.7+d*1.1,.9,4.2],[3.7+d*1.2,0,5],.65,.45,CL);}),
   O('coal',[8,4,6],'handR',1,t=>el(t,8,3.2,7.6,2.4,2.2,2.4,(x,y,z)=>hx(x,y,z)%3===0?'#3a2420':LV(x*1.6,y*1.6,z*1.6)),{noise:0})];
  mk('cimp','Cinder goblin',28,parts,'Emberforge Depths · burnt black, but not burnt out. They come in packs, circle you, throw hot coals and leap with both claws',[[0,24,2,'#ffb02e',22,'tuft'],[0,13,-5,'#ff7a1e',18,'body']],['Idle','Run','Throw','Leap','Hurt','Crumble']);}yield;

 /* ===== LAVA CENTIPEDE: nine rings of basalt, lava between them; it curls into a wheel and rolls ===== */
 {const zc=i=>20-GAP*i,wd=i=>[7.4,8.4,8.8,8.8,8.6,8.2,7.6,6.6,5][i],parts=[];
  for(let i=0;i<SEG;i++){const z0=zc(i),w=wd(i);parts.push(W('s'+i,[0,5,z0],-1,t=>{el(t,0,4.8,z0,w-.5,i?4.4:3.6,3.4,LV);
     if(i){for(let z=-2;z<=1;z++)for(let x=0;x<=w;x++){const y=Math.round(9.2-(x/w)**2.2*5+(z===-2?.9:0)-(i===8?1:0)),lo=Math.max(2,y-(x>w-2?3:1));for(let k=y;k>=lo;k--)put(t,x,k,z0+z,k===y?(z===-2?'#5d525a':x<1?'#4d444c':BA(x,k,z0+z)):'#241f26');}
      horn(t,[w-1,5,z0-1],[w+1.6,5.6,z0-2],[w+2.6,4.8,z0-4.6],1.1,.5,(x,y,z,q)=>q>.75?'#7a6c70':BA(x,y,z));horn(t,[0,9,z0],[0,11,z0-.6],[0,12.2+(i%2)*.8,z0-2.4],1.3,.5,(x,y,z,q)=>q>.7?[HT[2],1]:'#4d444c');
      if(i===8)horn(t,[2,4.4,z0-2],[4.6,5,z0-6],[3.4,7.4,z0-10],1.3,.5,(x,y,z,q)=>q>.7?[HT[3],1]:BA(x,y,z));}
     else{for(let z=-3;z<=5;z++)for(let x=0;x<=w;x++){const q=Math.hypot(x/w,z>0?z/6:0);if(q>1)continue;const y=Math.round(9.4-(x/w)**2*4-Math.max(0,z)*.55),lo=Math.max(3,y-2);for(let k=y;k>=lo;k--)put(t,x,k,z0+z,k===y?(q>.84?'#5d525a':BA(x,k,z0+z)):'#241f26');}
      el(t,0,4,z0+3,4.4,2,2.6,'#241f26');for(const [x,y,z] of [[4,6.4,z0+4],[5.6,6,z0+2.4]])el(t,x,y,z,1.2,1.1,1.1,x<5?[HT[4],1]:[HT[3],1]);horn(t,[2,9,z0-1],[3.4,12,z0-1.6],[4.4,13,z0-4.4],1.1,.5,(x,y,z,q)=>q>.7?[HT[2],1]:'#4d444c');for(let x=0;x<=2;x++)put(t,x,4,z0+5.6,HT[3],1);}}));}
  parts.push(...T('man',[3,4,24],'s0',t=>{horn(t,[3,4,23.6],[8,4,27],[2,3.4,32],1.9,.7,(x,y,z,q)=>q>.72?'#ffd8a0':q>.5?[HT[2],1]:BA(x,y,z));for(const [x,z] of [[5.4,27],[4.4,29]])horn(t,[x,4,z],[x-1.4,4,z],[x-2.4,3.8,z+.4],.8,.45,'#7a6c70');}),
   ...T('ant',[3,8,24],'s0',t=>horn(t,[3,7.6,23.6],[6,14,29],[12,11,33],1,.6,(x,y,z,q)=>q>.8?[HT[3],1]:(z&1)?'#4d444c':'#29242b')));
  for(let i=1;i<SEG;i++){const z0=zc(i),w=wd(i);parts.push(...T('g'+i,[w-2,4,z0],'s'+i,t=>{seg(t,[w-2.4,4,z0],[w+2,5.4,z0+.4],1.1,.9,BA);horn(t,[w+2,5.4,z0+.4],[w+4.4,4.4,z0+.6],[w+4.8,0,z0+1.4],.95,.5,(x,y,z,q)=>q>.7?[HT[2],1]:q>.45?HT[0]:'#352f37');}));}
  mk('lcent','Lava centipede',16,parts,'Emberforge Depths · rings of basalt with lava running between them. It snaps at you, then curls into a burning wheel and rolls. When it hits a wall it lies dazed on its back',[[0,6,18,'#ff7a1e',26,0],[0,5,0,'#ff6a14',30,'s4'],[0,5,-18,'#ff6a14',22,'s8']],['Idle','Crawl','Bite','Roll','Dazed','Hurt','Crumble']);}yield;

 /* ===== MORTAR WALKER: a fat siege mortar that got up and walked. Four bent iron legs, two riveted portholes for eyes, the barrel is its mouth ===== */
 {const parts=[W('body',[0,12,0],-1,t=>{el(t,0,12,0,8.6,6.4,8.6,(x,y,z,q)=>q<.4?DK:y===12?((x+z*3+60)%5===0?RV:IL):IR(x,y,z));for(let i=0;i<48;i++){const a=i/48*6.283;el(t,Math.abs(cs(a))*7.4,16.4,sn(a)*7.4,1.1,1,1.1,IL);}
    // the firebox behind
    bx(t,0,4,8,14,-12,-7,(x,y,z)=>z===-12&&x<3&&y>8&&y<13?(y%2?[HT[3],1]:IL):x===4||y===8||y===14?IL:IR(x,y,z));for(let x=0;x<=4;x+=2)put(t,x,14,-12,RV);}),
   ...T('eye',[4.4,12.4,9],'body',t=>{for(let z=6;z<=11;z++)for(let y=9;y<=16;y++)for(let x=1;x<=8;x++){const r=Math.hypot(x-4.4,y-12.4);if(r>3.1)continue;if(r>2.1)put(t,x,y,z,(x+y)%3===0?RV:IE);else if(z<11)put(t,x,y,z,r<.9?'#2a0c06':r<1.6?HT[4]:HT[3],r<.9?0:1);}}),
   ...T('lid',[4.4,14.6,8],'body',t=>{for(let x=1;x<=8;x++)for(let y=14;y<=16;y++)if(Math.hypot(x-4.4,y-12.4)<3.8)for(let z=11;z<=12;z++)put(t,x,y-(x<4?1:0),z,z===12?IL:IR(x,y,z));}),
   W('gun',[0,15,0],'body',t=>{for(let y=13;y<=33;y++){const r=y<17?6.4:y>30?7.8:y===22||y===27?7:6-(y-17)*.03;for(let z=-9;z<=9;z++)for(let x=0;x<=9;x++){const q=Math.hypot(x,z);if(q>r)continue;if(y>=22&&q<4.4){if(y===22)put(t,x,y,z,q<2?HT[4]:HT[3],1);else if(y<26&&q>3.4)put(t,x,y,z,HT[1],1);continue;}if(y>=23&&y<=25&&q>r-1.2&&(x===2||x===3||x===5)){put(t,x,y,z,y===24?HT[3]:HT[2],1);continue;}put(t,x,y,z,y>30?(q>r-1.1?IE:IL):y===22||y===27?((x*3+z+60)%6===0?RV:IL):IR(x,y,z));}}for(let x=1;x<=6;x++)if(x%2)for(const z of [front(t,x,31,12)])put(t,x,30,z,'#d8ccc0');for(let y=17;y<=20;y++)el(t,7.4,18.5,0,1.8,1.8,1.8,IL);}),
   W('stk',[0,14,-10],'body',t=>{for(let y=14;y<=23;y++)for(let x=0;x<=2;x++)for(let z=-12;z<=-8;z++){const r=Math.hypot(x,z+10);if(r>(y>21?2.6:1.9))continue;if(y>21&&r<1.2)continue;put(t,x,y,z,y>21?IL:IR(x,y,z));}})];
  for(const [n,z,q] of [['f',4.6,1],['b',-4.6,-1]])parts.push(...T(n,[6.4,10,z],'body',t=>{el(t,6.8,10,z,2.4,2.4,2.4,IL);seg(t,[7,10.4,z],[12.6,14.4,z+q*4],1.9,1.6,IR);el(t,12.6,14.4,z+q*4,2.2,2.2,2.2,IL);put(t,13,14,z+q*4+2*q,RV);}),
   ...T(n+'2',[12.6,14.4,z+q*4],'*'+n,t=>{seg(t,[12.6,14,z+q*4],[14,8,z+q*5.4],1.7,1.7,IR);seg(t,[14,8,z+q*5.4],[14.8,2.4,z+q*6.4],1.05,1.05,IE);for(let x=11;x<=18;x++)for(let k=-4;k<=4;k++){const r=Math.hypot(x-14.8,k);if(r<3.5)for(let y=0;y<=(r<2?2:1);y++)put(t,x,y,Math.round(z+q*6.4)+k,y===0?DK:IL);}}));
  mk('mortar','Mortar walker',38,parts,'Emberforge Depths · a siege mortar that got up and walked. It lobs coal bombs from far away. Strike a bomb before it goes off and it flies back at them',[[0,30,0,'#ffa82e',44,'gun'],[0,11,-13,'#ff7a1e',22,0]],['Idle','Walk','Fire','Hurt','Crumble']);
  const b=V(-6,0,-6,6,16,6);for(let z=-6;z<=6;z++)for(let y=0;y<=11;y++)for(let x=-6;x<=6;x++){const r=Math.hypot(x,y-5.5,z);if(r>5.6)continue;const c=CK(x,y,z,.2),e=y===5||y===6;put(b,x,y,z,e?((x+z+40)%4===0?RV:IL):c?HT[2]:hx(x>>1,y>>1,z>>1)%3?'#1f1b20':'#352f37',c&&!e?1:0);}for(let y=11;y<=12;y++)for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)put(b,x,y,z,IE);
  const f=V(-3,11,-3,3,17,3);horn(f,[0,12,0],[0,14.6,0],[1.6,15.4,0],.5,.5,'#8a7258');el(f,1.8,15.6,0,1,1,1,[HT[4],1]);
  reg('e_bomb',model('Coal bomb','mobv',16,[P('ball',b,[0,5.5,0],-1),P('fuse',f,[0,12,0],0,{noise:0})],{cat:'Traps & machines',info:'Emberforge Depths · fired by the Mortar walker. Knock it back with any weapon',anims:['Roll','Idle'],lights:[[1,15,0,'#ffb02e',26,1]]}));}yield;

 /* ===== CRUSTED SLIME: a lump of lava that is cooling from outside. Thick crust plates ride on it; every hop throws them apart ===== */
 {const C=[0,6.4,0],q=(x,y,z,g=0)=>Math.sqrt((x/(9.4+g))**2+(Math.max(0,y-C[1])/(8.4+g))**2+(Math.max(0,C[1]-y)/(9+g))**2+(z/(9.4+g))**2);
  const shell=(t,ok)=>{for(let z=-13;z<=13;z++)for(let y=0;y<=18;y++)for(let x=0;x<=13;x++){const b=hx(Math.floor((x+sn(y*.7)*1.2)/4),Math.floor((y+sn(z*.6)*1.2)/4),Math.floor((z+sn(x*.6)*1.2)/4))%3*.55,a=q(x,y,z),o=q(x,y,z,1.7+b);if(a<=.97||o>1||!ok(x,y,z))continue;put(t,x,y,z,o>.95-.02*b?(y>11?'#5d525a':BA(x,y,z)):'#5a2014');}};
  const parts=[W('core',[0,0,0],-1,t=>{for(let z=-10;z<=10;z++)for(let y=0;y<=16;y++)for(let x=0;x<=10;x++){const a=q(x,y,z);if(a<=1&&a>.55)put(t,x,y,z,...LV(x,y,z));}},{noise:0}),
   W('top',[0,12,0],0,t=>{shell(t,(x,y,z)=>y>11&&Math.hypot(x,z)<8);for(const [x,z,h] of [[0,-2,3.6],[3,1,2.6],[4,-4,2.4]])horn(t,[x,15,z],[x+.4,16.6,z-.6],[x+1,15+h,z-1.6],1.5,.55,BA);}),
   ...T('pf',[5,6,6],0,t=>{shell(t,(x,y,z)=>x>=1&&y<=10&&y>=1&&z>1);
     // eyes: two slanted holes, the lava looks out; a wide cracked mouth
     for(let x=3;x<=6;x++)for(let y=7;y<=9;y++){if(y===9&&x<5||y===7&&x>5)continue;for(let z=14;z>7;z--)put(t,x,y,z,null);}for(let x=1;x<=6;x++){const y=x%2?4:3;for(const k of [y,y+(x<5?1:0)])for(let z=14;z>7;z--)put(t,x,k,z,null);}for(let x=3;x<=7;x++){const y=x<5?10:11,z=front(t,x,9)||9;put(t,x,y-.4,Math.max(9,z),'#5d525a');}}),
   ...T('pb',[5,6,-6],0,t=>shell(t,(x,y,z)=>x>=1&&y<=10&&y>=1&&z<-1)),
   ...T('eye',[4.5,8,8],0,t=>{for(let x=3;x<=6;x++)for(let y=7;y<=9;y++)if(!(y===9&&x<5||y===7&&x>5))put(t,x,y,9-(x>4?1:0),HT[4],1);},{noise:0}),
   W('foot',[0,0,0],0,t=>{for(let z=-13;z<=13;z++)for(let x=0;x<=13;x++){const r=Math.hypot(x,z),a=Math.atan2(z,x),R=11+sn(a*5+1)*1.4;if(r<R&&r>7)put(t,x,0,z,r>R-1.3?'#29242b':LV(x,0,z)[0],r>R-1.3?0:1);}})];
  mk('slime_ember','Crusted slime',22,parts,'Slime of Emberforge Depths · lava that is cooling from the outside. The crust breaks open with every hop',[[0,9,0,'#ff7a1e',36,0]],['Idle','Move','Attack','Hurt','Crumble']);}yield;

 /* ===== HAMMERHEAD BEETLE: low, black and heavy; the head is a sledgehammer with an eye at each end. It hammers sparks until its belly catches ===== */
 {const CH=(x,y,z)=>hx(x,y>>1,z)%7===0?'#3c363f':'#211e25',parts=[W('body',[0,6,0],-1,t=>{for(let z=2;z<=9;z++)for(let x=0;x<=8;x++){const w=8.2-(z>6?(z-6)*1.1:0);if(x>w)continue;const y=Math.round(9.4-(x/w)**2*3.6-(z>7?(z-7):0));for(let k=3;k<=y;k++)put(t,x,k,z,k===y?(z===9||x>w-1.2?'#5a525e':z===2?DK:'#322d36'):CH(x,k,z));}for(let z=-13;z<=2;z++)for(let x=0;x<=6;x++)if(Math.hypot(x/6.4,(z+5)/9)<1)for(let y=2;y<=4;y++)put(t,x,y,z,(z+20)%3===0?DK:CH(x,y,z));}),
   W('belly',[0,6,-5],0,t=>el(t,0,6.4,-5.4,6.2,4.4,8,(x,y,z)=>(z+40)%4===0?['#d8480e',1]:LV(x,y,z)),{noise:0}),
   ...T('sh',[1.4,10,1],0,t=>{for(let z=-14;z<=1;z++)for(let x=0;x<=9;x++){const w=8.8*Math.sqrt(Math.max(0,1-((z+5)/9.8)**2));if(x>w)continue;const y=Math.round(12-(x/8.8)**2*5.4-Math.max(0,-z-8)**1.5*.35),g=x===3||x===6;for(let k=y;k>=y-(x>w-2?3:1);k--)put(t,x,k,z,k<y?DK:x===0?HT[1]:g?DK:x>w-1.2?'#5a525e':z===1?'#5a525e':(x+z*2+60)%9===0?'#4a434e':'#2b2730',x===0&&k===y?1:0);}}),
   W('head',[0,6.4,8],0,t=>{seg(t,[0,6,8],[0,6.6,13],3,2.6,'#322d36');
     // the hammer: a square iron block across, bevelled striking faces, worn bright at the ends
     for(let z=12;z<=19;z++)for(let y=3;y<=10;y++)for(let x=0;x<=13;x++){const e=x>10?1:0,c=(z===12||z===19)&&(y===3||y===10);if(c)continue;if(x>7&&x<10&&(y===3||y===10||z===12||z===19))continue;put(t,x,y,z,x===13?((y===3||y===10||z===12||z===19)?IL:'#a89e98'):e?IE:x<2?IL:y===10?IL:y===3?DK:IR(x,y,z));}
     for(const [y,z] of [[8,18],[7,18],[8,17]])put(t,11,y,z===18?20:20,HT[y===8?4:3],1);for(const x of [10,11,12])for(const y of [6,7,8])put(t,x,y,20,x===11&&y===7?'#2a0c06':y===8?HT[3]:HT[4],x===11&&y===7?0:1);for(const y of [5,9])for(let x=9;x<=13;x++)put(t,x,y,20,IL);
     for(let x=0;x<=3;x++)put(t,x,3,20,x%2?'#7d7784':'#d8ccc0');horn(t,[3,10,13],[5,15,14],[9,16,17],.8,.5,(x,y,z,q)=>q>.75?[HT[3],1]:'#3c363f');})];
  [5,-1,-7].forEach((z,r)=>{const Z=[1,-.2,-1][r],hip=[6,4,z],kn=[12,8.4,z+Z*3],fo=[15.4,0,z+Z*6];parts.push(...T('l'+r,hip,0,t=>{seg(t,hip,kn,1.7,1.4,CH);el(t,...kn,1.8,1.8,1.8,'#5a525e');}),...T('k'+r,kn,'*l'+r,t=>{seg(t,kn,[14.4,3,z+Z*5],1.4,1.1,CH);seg(t,[14.4,3,z+Z*5],fo,1,.6,(x,y,z)=>y<1?HT[0]:'#5a525e');horn(t,[13.6,5,z+Z*4],[15.4,5.4,z+Z*4],[16.4,4.6,z+Z*4],.7,.45,'#5a525e');}));});
  mk('beetle_ember','Hammerhead beetle',18,parts,'Spark Beetle of Emberforge Depths · the head is a sledgehammer. It strikes sparks off the ground until its belly catches fire, then it goes up with a bang',[[0,8,-6,'#ff7a1e',30,1],[0,8,21,'#ffb02e',16,'head']],['Idle','Move','Fuse','Hurt','Crumble']);}yield;

 /* ===== LAVA WARLOCK: lean and bent, a robe of cooling lava that never quite sets, ram's horns, a beard of dripping fire and a staff that holds a drop of the deep ===== */
 {const fold=(x,z,y)=>{const a=Math.atan2(z,x);return sn(a*9+y*.12);},parts=[W('robe',[0,17,0],-1,t=>{for(let y=1;y<=19;y++){const u=1-y/19,r=4.6+u*6.4+u*u*2;for(let z=-15;z<=15;z++)for(let x=0;x<=14;x++){const f=fold(x,z,y),R=r+f*(.5+u*1.1),q=Math.hypot(x,z*.96);if(q>R||q<R-3)continue;const g=f<-.72;if(y<3&&f>.35&&hx(x,z)%2)continue;put(t,x,y,z,g?(y<7?HT[3]:y<13?HT[2]:HT[1]):f>.6?'#544952':y<4?'#241f26':BA(x,y,z),g?1:0);}}
     for(let i=0;i<13;i++){const a=(i+.5)/13*PI-PI/2;horn(t,[cs(a)*11.4,2,sn(a)*11.4],[cs(a)*12.6,1,sn(a)*12.6],[cs(a)*13.6,0,sn(a)*13.6],1.1,.6,(x,y,z)=>[hx(x,z)%2?HT[2]:HT[3],1]);}}),
   W('chest',[0,18,0],0,t=>{flesh(t,[[0,20,0,4.6],[0,24,.6,5],[3.4,26,.4,3.4],[0,27,-1.6,3.8]],(x,y,z)=>CK(x,y,z,.14)?[HT[2],1]:BA(x,y,z),17);for(let i=0;i<30;i++){const a=i/30*6.283;el(t,Math.abs(cs(a))*5.2,18.4,sn(a)*5,1,1,1,i%5===0?[HT[3],1]:'#6b5c62');}
     // a collar of basalt columns, high behind the neck
     for(let i=0;i<=8;i++){const a=-PI/2+i*.23,h=9.4-i*.9,x=cs(a)*7.4,z=sn(a)*6.4-1;for(let y=24;y<=26+h;y++)for(let dx=0;dx<=1;dx++)for(let dz=0;dz<=1;dz++)put(t,x+dx,y,z+dz,y>25+h?'#6b5c62':i%2?'#29242b':'#3f3740');if(i%3===1)put(t,x,26+h+1,z,HT[2],1);}}),
   W('head',[0,29,1.6],'chest',t=>{for(let y=27;y<=39;y++)for(let z=-6;z<=9;z++)for(let x=0;x<=6;x++){const q=Math.hypot(x/5.2,(y-33)/6,(z-1.6)/5.6);if(q>1)continue;const open=z>3&&Math.hypot(x/3.7,(y-32.6)/4.6)<1;if(open){if(z<5)put(t,x,y,z,'#140c10');continue;}if(q>.62)put(t,x,y,z,z>5&&q>.8?'#544952':BA(x,y,z));}
     for(let x=1;x<=3;x++)for(let y=33;y<=34;y++){if(x===1&&y===34||x===3&&y===33)continue;put(t,x,y,5,HT[4],1);}horn(t,[0,38,1],[0,41,-2],[0,40,-6],2.2,.6,BA);}),
   ...T('hrn',[4,36,1],'head',t=>{const c=(x,y,z,q)=>(Math.round(q*14)%2)?'#6b5c62':'#4a4048';horn(t,[3.8,36.4,1],[9.6,41,-1],[12.4,35,-3],2.2,1.8,c);horn(t,[12.4,35,-3],[13.4,30,-3],[9.8,29.4,1.6],1.8,1.1,c);horn(t,[9.8,29.4,1.6],[8.4,29.6,3.6],[8.8,31.6,5.6],1.1,.5,[HT[2],1]);}),
   W('brd',[0,30,5],'head',t=>{for(const [x,L,z] of [[0,15,7],[1.6,12,6.8],[3,8.6,5.8]])horn(t,[x,30,5],[x*1.3,29-L*.4,z+1.6],[x*.9,30-L,z-.6],1.7,.6,(a,b,c,q)=>[q<.2?HT[4]:q<.5?HT[3]:q<.8?HT[2]:'#d8480e',1]);},{noise:0}),
   ...T('arm',[5.4,26,0],'chest',t=>{el(t,6.4,26.4,0,2.8,2.6,3,'#544952');seg(t,[6.6,25.6,.4],[10.4,20,3],2.2,2.6,BA);}),
   ...T('hand',[10.4,20,3],'*arm',t=>{for(let k=0;k<=9;k++){const u=k/9,cx=10.4+u*2,cy=20-u*1.2,cz=3+u*6.6,r=2.5+u*2;for(let y=-6;y<=4;y++)for(let x=-5;x<=5;x++){const q=Math.hypot(x,y>0?y:y*.72);if(q>r||q<r-1.4&&k>2)continue;put(t,cx+x,cy+y,cz,k===9?HT[2]:BA(x+9,y+9,k),k===9?1:0);}}el(t,12.6,18.8,10.6,1.8,1.6,2,LV);for(const d of [-1.2,0,1.2])horn(t,[12.6+d,18.8,11.8],[12.6+d*1.4,18.6,13.6],[12.6+d*1.2,17.2,14.4],.75,.5,[HT[3],1]);}),
   O('stf',[13,18,12],'handR',1,t=>{for(let y=0;y<=34;y++)for(let a=0;a<=1;a++)for(let b=0;b<=1;b++)put(t,12.5+a+sn(y*.35)*.7,y,12.4+b,(y>>1)%3===0?'#6b5c62':b?'#29242b':'#3f3740');for(let i=0;i<4;i++){const a=i*PI/2+.78,x=cs(a),z=sn(a);horn(t,[13,33,13],[13+x*6.4,36,13+z*6.4],[13+x*2.6,44,13+z*2.6],1.2,.55,BA);}}),
   O('orb',[13,39,13],'stf',1,t=>el(t,13,38.6,13,3.1,3.1,3.1,(x,y,z,q)=>q>.8&&hx(x,y,z)%4===0?[HT[2],1]:LV(x*1.5,y*1.5,z*1.5)),{noise:0})];
  mk('lmage','Lava warlock',44,parts,'Emberforge Depths · his robe is lava that never quite sets and his beard drips fire. He drives the staff into the ground and the deep answers',[[13,39,13,'#ffa82e',44,'orb'],[0,24,8,'#ff7a1e',24,'brd'],[0,4,0,'#ff6a14',34,0]],['Idle','Glide','Erupt','Globs','Wave','Hurt','Crumble']);}yield;
 /* a patch of burning ground */
 {const parts=[W('base',[0,0,0],-1,t=>{for(let z=-7;z<=7;z++)for(let x=0;x<=7;x++){const r=Math.hypot(x,z)+hx(x>>1,z>>1)%3*.5;if(r<7)put(t,x,0,z,r>5.4?'#3a1a14':r>3.4?HT[1]:LV(x,0,z)[0],r>5.4?0:1);}},{noise:0})];
  [[0,0,9],[3.4,2,6.6],[3,-3,7.4],[0,4.4,5.6],[0,-4.6,5]].forEach(([x,z,h],i)=>parts.push(W('fl'+i,[0,0,z],0,t=>horn(t,[x,0,z],[x+.8,h*.45,z],[x*.7,h,z],1.9,.45,(a,b,c,q)=>[q<.25?HT[2]:q<.6?HT[3]:HT[4],1]),{noise:0})));
  reg('e_fire',model('Burning ground','mobv',10,parts,{cat:'Traps & machines',info:'Emberforge Depths · left behind by hot coals and lava',anims:['Idle'],lights:[[0,5,0,'#ff8a2a',34,0]]}));}yield;
 /* a column of lava that shoots out of the floor, and the wave that runs out from the warlock */
 {reg('e_spout',model('Lava column','mobv',34,[W('c',[0,0,0],-1,t=>{for(let i=0;i<9;i++){const a=i*.42-1.7,h=i===4?33:16+hx(i,2)%11,x=Math.abs(cs(a))*3.4,z=sn(a)*3.8;horn(t,[x*.7,0,z*.7],[x,h*.6,z],[x*1.9,h,z*1.9],2.6,.6,(X,Y,Z,q)=>[q<.2?HT[4]:q<.55?HT[3]:q<.85?HT[2]:'#d8480e',1]);}},{noise:0}),
   W('r',[0,0,0],-1,t=>{for(let z=-9;z<=9;z++)for(let x=0;x<=9;x++){const r=Math.hypot(x,z)+hx(x>>1,z>>1)%3*.6;if(r<9)put(t,x,0,z,r>7?'#29242b':HT[1]);if(r<8.6&&r>5&&hx(x,z)%3===0)put(t,x,1,z,BA(x,1,z));}})],{cat:'Traps & machines',info:'Emberforge Depths · the Lava warlock calls it up through the floor',anims:['Burst'],lights:[[0,14,0,'#ff8a2a',50,0]]}));}yield;
 {reg('e_wave',model('Lava wave','mobv',12,[W('w',[0,0,0],-1,t=>{for(let x=0;x<=8;x++){const h=6+hx(x,3)%4-(x>6?1:0);for(let y=0;y<=h;y++){const z0=Math.round(y*y*.045),w=Math.max(0,3-Math.round(y*.38));for(let z=-w;z<=w;z++)put(t,x,y,z+z0,y>=h?HT[4]:z===w&&hx(x>>1,y>>1,2)%3===0?'#2b2329':y>h-3?HT[3]:y>2?HT[2]:'#c83c0c',z===w&&hx(x>>1,y>>1,2)%3===0?0:1);}for(let z=-6;z<=-3;z++)if(hx(x,z)%3)put(t,x,0,z,z<-4?'#3a2f34':HT[1],z<-4?0:1);}},{noise:0})],{cat:'Traps & machines',info:'Emberforge Depths · one piece of the ring that runs out from the Lava warlock. Jump over it',anims:['Burst'],lights:[]}));}yield;
};

/* ---------- movement ---------- */
const IDS=new Set(['iguard','cimp','lcent','mortar','e_bomb','slime_ember','beetle_ember','lmage','e_fire','e_spout','e_wave']);
window.EMBER_IDS=IDS;
window.EMBER_POSE=(inst,S,t,a,m)=>{if(!IDS.has(m.id))return false;const id=m.id,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},Z=[.001,.001,.001],hu=a==='Hurt'?sn((t%1)*PI):0;
 const T2=(n,r,q=[0,0,0],s=[1,1,1])=>{S(n+'R',r,q,s);S(n+'L',[r[0],-r[1],-r[2]],[-q[0],q[1],q[2]],s);},kf=(p,K)=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a0,x0]=K[i],[a1,x1]=K[i+1],k=ez((p-a0)/(a1-a0));return x0+(x1-x0)*k;};
 if(hu)inst.tint=[1,1,1,hu*.6];
 /* hardens to dark stone, stands a moment, then falls to pieces of ash */
 if(a==='Crumble'){const T=inst.once?t:t%2.8,h=ez(T/.55),f=T-.8;inst.tint=[.17,.155,.17,h*.96];if(id==='lcent')lcent(0,0,0);if(f>0)m.parts.forEach((p,i)=>{if(p.par!==-1&&p.par!=null){const k=Math.max(.001,1-Math.max(0,f-hx(i,3)%10*.03)*1.7);S(p.n,[f*(hx(i,1)%7-3)*.35,0,f*(hx(i,2)%7-3)*.35],[0,-f*2,0],[k,k,k]);}else{const k=Math.max(.001,1-Math.max(0,f-.25)*1.15),y=-Math.min(1,f*f*1.6)*(p.piv?p.piv[1]:6)*.85;S(p.n,[f*.25*(i%2?1:-1),0,f*.18],[0,y,0],[1+f*.25,k,1+f*.25].map(q=>f>1.5?.001:q));}});return true;}
 const bl=(t%4.1)>3.95?1:0;
 function lcent(cu,ph,wave,o={}){// chain of rings: cu 0 = stretched out, 1 = wheel
  const d=2*PI/SEG*cu,R=[],dir=o.lift||0;let y=0,z=0,f=ph;for(let i=0;i<SEG;i++){const fi=f-d*i+(i<3?-dir*(3-i)*.32:0);R.push([y,z,fi]);const g=fi-d/2+(i<3?0:0);y+=sn(g)*GAP;z-=cs(g)*GAP;}
  const my=Math.min(...R.map(q=>q[0]+(cu>.5?0:0))),mz=R.reduce((q,r)=>q+r[1],0)/SEG;R.forEach(([yy,zz,fi],i)=>{const w=wave*sn(t*(o.sp||7)-i*.85),wy=wave*cs(t*(o.sp||7)-i*.85)*.16;S('s'+i,[fi,wy+(o.turn||0)*(4-i)*.05,(o.roll||0)],[w*1.7,yy-my+(o.y||0)+Math.abs(o.bob||0)*sn(t*9-i),zz-mz-(20-GAP*i)+(o.z||0)]);
   if(i)T2('g'+i,[0,-sn(t*(o.leg||0)-i*1.1)*.42*(1-cu),cu*-1.1+Math.max(0,cs(t*(o.leg||0)-i*1.1))*.3*(o.leg?1:0)*(1-cu)+(o.kick?sn(t*17+i)*.4:0)]);});}
 switch(id){
 case 'e_bomb':{const r=inst.rl??t*5;S('ball',[a==='Roll'?r:0,0,0],[0,a==='Roll'?0:0,0],[1,1,1].map(q=>q*(1+(inst.hot||0)*.12*sn(t*40))));if(inst.hot)inst.tint=[1,.35,.1,inst.hot*(.4+.4*sn(t*36))];S('fuse',[0,0,sn(t*20)*.1]);return true;}
 case 'e_spout':{const p=(inst.fxd?t:t%1.1)/.8,k=p<.18?ez(p/.18):p<.45?1:Math.max(.001,1-ez((p-.45)/.5));S('c',[0,t*2,0],[0,-(1-k)*5,0],[.7+.3*k,Math.max(.001,k*(1+.06*sn(t*40))),.7+.3*k]);S('r',[0,0,0],[0,0,0],[k,1,k].map(q=>Math.max(.001,q)));return true;}
 case 'e_wave':{const k=inst.fxd?1:.8+.2*sn(t*5);S('w',[inst.fxd?0:.06*sn(t*5),0,0],[0,0,0],[1,k,1]);return true;}
 case 'e_fire':{const g=inst.gr??1;S('base',[0,0,0],[0,0,0],[g,1,g]);for(let i=0;i<5;i++)S('fl'+i,[sn(t*7+i*2)*.12,0,sn(t*9+i)*.14],[0,0,0],[1,(.75+.35*sn(t*(9+i)+i*1.7))*g,1]);return true;}
 case 'iguard':{// everything is heavy: he drops onto each foot, the shield stays where you are
  const br=sn(t*1.7),op=inst.open||0;let by=br*.25,bx0=.04,ry=0,rz=0,bz=0,aL=[br*.03,0,0],fL=[0,0,0],aR=[.05+br*.03,0,.1],fR=[-.25,0,0],pk=[-.55,0,0],hd=[-.02,sn(t*.7)*.18,0],lR=0,lL=0,yR=0,yL=0,zR=0,zL=0;
  if(a==='March'){const w=t*5.2,s=sn(w),c=cs(w);lR=-s*.42;lL=s*.42;yR=Math.max(0,c)*2.2;yL=Math.max(0,-c)*2.2;by=Math.abs(c)*1.1-1;rz=s*.075;bx0=.1;ry=-s*.05;aR=[.2+s*.25,0,.16];hd=[-.06,0,-rz];}
  if(a==='Bash'){const p=inst.once?t/1.35:(t%1.8)/1.35;const k=kf(p,[[0,0],[.38,-1],[.5,-1],[.62,1],[.8,1],[1,0]]);bz=k<0?k*3.5:k*6;bx0=.04+k*.24;ry=k<0?k*.35:k*.4;aL=[-Math.max(0,k)*.35-Math.min(0,k)*.4,0,0];fL=[-Math.max(0,k)*.2-Math.min(0,k)*-.5,0,0];lR=k*.4;lL=-k*.35;zR=k*-1;zL=Math.max(0,k)*3;aR=[.5,0,.35];}
  if(a==='Slam'){const p=inst.once?t/1.7:(t%2.2)/1.7;const k=kf(p,[[0,0],[.42,-1],[.52,-1.06],[.62,1],[.82,1],[1,0]]),u=Math.max(0,-k),d=Math.max(0,k);aR=[.05-u*2.35-d*.95,0,.1+u*.1];fR=[-.25-u*.1+d*.2,0,0];pk=[-.55+u*.95+d*1.15,0,0];bx0=.04-u*.2+d*.38;by=u*.8-d*1.6;ry=u*-.35+d*.3;aL=[d*.2,.25*d,d*.35];bz=d*2.5;lR=-u*.1+d*.2;lL=-d*.35;zL=d*2;}
  if(a==='Open'||op){const o=op||cl(sn((t%2.4)/2.4*PI)*2);const w=sn(t*9)*.06*o;aL=[.5*o,-.3*o,1.15*o+w];fL=[0,0,0];bx0=-.16*o;rz=w+.05*o;hd=[-.25*o,sn(t*6)*.25*o,0];aR=[.5*o,0,.5*o];lL=.12*o;}
  bx0-=hu*.22;bz-=hu*2;S('body',[bx0,ry,rz],[0,by,bz]);S('head',hd);T2('pipe',[0,0,0],[0,0,0],[1,1+.02*sn(t*13),1]);S('armR',aR);S('foreR',fR);S('pok',pk);S('armL',[aL[0],aL[1],-aL[2]]);S('foreL',fL);S('shd',[-(aL[0]+fL[0]+bx0)*.9,0,aL[2]*.55]);S('legR',[lR,0,0],[0,yR,zR+bz*.3]);S('legL',[lL,0,0],[0,yL,zL+bz*.3]);return true;}
 case 'cimp':{let hy=0,hz=0,hr=[0,0,0],b=[.38,0,0],h=[-.3,0,0],aR=[.1,0,.18],aL=[.1,0,.18],nR=[-.35,0,0],nL=[-.35,0,0],lR=[0,0],lL=[0,0],jw=.1+Math.max(0,sn(t*2.3))**6*.4,co=0,ea=sn(t*3.1)*.08+Math.max(0,sn(t*1.3))**14*sn(t*40)*.25;
  if(a==='Idle'){const q=t*2.6;hy=-Math.abs(sn(q))*.7;b=[.38+sn(q*2)*.03,sn(t*.9)*.22,sn(q)*.06];h=[-.3+sn(t*1.9)*.08,sn(t*1.4)*.5,sn(t*2.2)*.12];aR=[.1+sn(q)*.12,0,.18];aL=[.1-sn(q)*.12,0,.18];}
  if(a==='Run'){const w=t*13,s=sn(w);hy=Math.abs(cs(w))*2-.6;b=[.72,s*.14,0];h=[-.66,-s*.1,s*.07];aR=[.35+s*.95,0,.25];aL=[.35-s*.95,0,.25];nR=nL=[-.7,0,0];lR=[-s*.95,Math.max(0,-cs(w))*1];lL=[s*.95,Math.max(0,cs(w))*1];ea=-.32+Math.abs(cs(w))*.2;jw=.3;}
  if(a==='Throw'){const p=inst.once?t/1.05:(t%1.5)/1.05;const k=kf(p,[[0,0],[.3,-.6],[.52,-1],[.66,1],[.84,.8],[1,0]]),u=Math.max(0,-k),d=Math.max(0,k);co=p>.14&&p<.62?1:0;b=[.38-u*.5+d*.42,u*.55-d*.5,0];h=[-.3+u*.35-d*.25,-u*.5+d*.45,0];aR=[.1+u*(p<.3?1.3:-2.4)-d*1.5,0,.18+u*.5];nR=[-.35-u*.9+d*.2,0,0];aL=[-u*.9+d*.6,0,.5*u+.18];hy=-u*.8+d*.6;lL=[-u*.3-d*.25,0];lR=[u*.2+d*.4,0];jw=.15+d*.5;}
  if(a==='Leap'){const p=inst.once?t/1.1:(t%1.6)/1.1;const c=ez(p/.3)*(1-ez((p-.3)/.08)),f=cl((p-.32)/.42),fl=p>.32&&p<.76?1:0;hy=-c*2.6+sn(f*PI)*(fl?7:0);hr=[c*.2+(fl?(-.45+f*1.1):0),0,0];b=[.38+c*.5,0,0];h=[-.35-c*.35-fl*.2,0,0];const up=fl*(1-ez((f-.62)/.3));aR=aL=[.5*c-up*2.5-fl*(1-up)*.9,0,.2+up*.45];nR=nL=[-.35-up*.4,0,0];lR=lL=[-c*.5+fl*.7,c*.6+fl*.3];jw=.15+fl*.6;ea=-fl*.35;}
  hy-=hu*.8;b=[b[0]-hu*.7,b[1]+hu*.4,b[2]];jw+=hu*.6;S('hip',hr,[0,hy,hz-hu*2]);S('body',b);S('head',[h[0]+hu*.3,h[1],h[2]]);S('jaw',[jw,0,0]);T2('ear',[0,ea*1.2,ea]);S('tuft',[sn(t*8)*.08,0,sn(t*6.3)*.1],[0,0,0],[1,.9+.22*sn(t*15)+.1*sn(t*23),1]);const L=(s,A,N,g,q)=>{S('arm'+s,[A[0],A[1],q*A[2]]);S('hand'+s,[N[0],0,0]);S('leg'+s,[g[0],0,0],[0,hy<0&&a!=='Leap'?-hy*0:0,0]);S('shin'+s,[g[1],0,0]);};L('R',aR,nR,lR,1);L('L',aL,nL,lL,-1);S('coal',[t*3,0,0],[0,0,0],co||inst.coal?[1,1,1]:Z);return true;}
 case 'lcent':{let mn=.12+sn(t*2.1)*.12,an=[sn(t*1.7)*.15,sn(t*2.3)*.18,0];
  if(a==='Idle')lcent(0,0,.35,{sp:1.6,bob:.12});
  if(a==='Crawl'){lcent(0,0,1,{sp:7,leg:15,turn:inst.bend||0});mn=.2+sn(t*8)*.12;}
  if(a==='Bite'){const p=inst.once?t/1.15:(t%1.6)/1.15,k=kf(p,[[0,0],[.42,1],[.54,1.08],[.64,-.35],[.8,-.2],[1,0]]);lcent(0,0,.25,{sp:3,lift:Math.max(0,k)*1.0,z:k>0?-k*3:-k*20,leg:p<.6?0:9});mn=p<.58?.15+Math.max(0,k)*.75:-.25;an=[-Math.max(0,k)*.4,.2,0];}
  if(a==='Roll'){const D=3.2,T=inst.once?t:t%D,cu=T<.7?ez(T/.7):inst.once?1:T>2.7?1-ez((T-2.7)/.5):1,ph=inst.rl??(Math.max(0,T-.55)*9);lcent(cu,cu>=1||inst.rl!=null?ph:ph*(cu),0,{y:T<.7?0:Math.abs(sn(ph*4.5))*.5});mn=.1;an=[1.5*cu,0,0];}
  if(a==='Dazed'){const k=sn(t*2)*.08;lcent(.0,0,.5,{sp:3,roll:PI+k,y:3.6,kick:1});mn=.6+sn(t*9)*.2;}
  if(hu)lcent(0,0,.6,{sp:12,lift:hu*.4});T2('man',[0,mn,0]);T2('ant',an);return true;}
 case 'mortar':{let by=sn(t*1.8)*.4,rx=0,rz=0,g=.42+sn(t*.8)*.05,gz=0,li=bl*1.9,sq=1;const F=[['f',0],['b',PI]],w=t*7;let wk=0;if(a==='Walk'){wk=1;by=Math.abs(sn(w))*1.3-.4;rz=sn(w)*.05;g=.3+sn(w*2)*.05;}
  if(a==='Fire'){const p=inst.once?t/1.6:(t%2.3)/1.6,k=kf(p,[[0,0],[.4,1],[.5,1.05],[.55,-1.3],[.72,-.5],[1,0]]);const u=Math.max(0,k),d=Math.max(0,-k);by=-u*2.4-d*2.6;g=.42-u*.2-d*.1;gz=-d*5;sq=1+u*.09-d*.06;rx=-d*.12+u*.03;li=u*1.6-d*1;if(p<.52)by+=sn(t*60)*.25*u;}
  S('body',[rx-hu*.25,inst.aim||0,rz],[0,by-hu,-hu*2]);S('gun',[g+hu*.2,0,0],[0,gz*.45*-1*-1,gz*.6],[2-sq,sq,2-sq]);S('stk',[0,0,0],[0,0,0],[1,1+(a==='Fire'?.06*sn(t*30):0),1]);T2('eye',[0,0,0],[0,0,0],[1+hu*.12,1+hu*.12,1]);T2('lid',[0,0,0],[0,-li,0]);
  for(const [n,o] of F)for(const [s,q] of [['R',1],['L',-1]]){const f=w+o+(q>0?0:PI),l=wk*Math.max(0,cs(f)),y=-by;S(n+s,[0,-q*sn(f)*.3*wk,q*(y*.045+l*.24)]);S(n+'2'+s,[0,0,q*(-y*.06-l*.12)]);}return true;}
 case 'slime_ember':{const D=a==='Move'?1:1.4,p=(t%D)/D,mv=a==='Move'||a==='Attack';let y=0,z=0,sq=1,op=0,ln=0;if(mv){if(p<.25)sq=1-ez(p/.25)*.3;else if(p<.75){const k=(p-.25)/.5;y=sn(k*PI)*(a==='Move'?8:13);sq=1.2-k*.2;op=sn(k*PI)*1;ln=.18-k*.34;if(a==='Attack')z=sn(p*PI)*9;}else{const k=(p-.75)/.25;sq=1-sn(k*PI)*.34;op=(1-k)*.9;}}else{sq=1+sn(t*1.6)*.04;op=.12+.12*sn(t*1.6);}
  sq*=1-hu*.2;op+=hu*.7;const iv=1/Math.sqrt(sq);S('core',[ln,0,0],[0,y,z-hu*2],[iv,sq,iv]);const g=1+.05*sn(t*9)*op;S('top',[-op*.16,sn(t*.7)*.06,op*.1],[0,op*2.6,-op*.6]);T2('pf',[-op*.1,op*.12,-op*.08],[op*1.7,op*.3,op*1.7]);T2('pb',[op*.14,-op*.12,-op*.08],[op*1.9,op*.5,-op*1.9]);T2('eye',[0,0,0],[op*1.4,op*.3,op*1.2],[1,g*(1-bl*.9),1]);S('foot',[0,0,0],[0,-y*0,0],y>1?Z:[1+op*.15,1,1+op*.15]);return true;}
 case 'beetle_ember':{const c=inst.charge??(a==='Fuse'?(t%1.6)/1.6:0),mv=a==='Move'||c>0,ph=t*(c>0?18:10),f=c>0,hm=f?t*(9+c*12):0,k=f?Math.max(0,sn(hm)):0,st=f&&sn(hm)<-.4?1:0;S('body',[-hu*.3+k*-.05,mv?sn(ph*.5)*.04:0,mv?sn(ph)*.04:0],[f?sn(t*57)*.25*c:0,(mv?Math.abs(sn(ph))*.8:sn(t*1.6)*.3)+hu*2,-hu*3]);
  S('head',[f?-k*.85+st*.34:sn(t*1.3)*.09-hu*.3,mv||f?0:sn(t*.8)*.3,0]);const g=1+c*c*.5+(f?.05*sn(t*(20+c*40)):.015*sn(t*2));S('belly',[0,0,0],[0,c*1.4,0],[g,g,1+(g-1)*.5]);T2('sh',[c*.12,c*.3,.03+c*.75+(a==='Idle'?Math.max(0,sn(t*.9))**10*.16:0)+hu*.3]);
  [0,1,2].forEach(r=>{for(const [s,q] of [['R',1],['L',-1]]){const o=((r+(q>0?1:0))%2)*PI,u=sn(ph+o),l=Math.max(0,cs(ph+o))*(mv&&!f?1:0);S('l'+r+s,[0,mv&&!f?-q*u*.32:0,q*(l*.28-c*.08)]);S('k'+r+s,[0,0,q*(l*.12+c*.1)]);}});return true;}
 case 'lmage':{let y=sn(t*1.4)*.7,b=[.12,0,0],h=[-.1+sn(t*1.1)*.05,sn(t*.7)*.22,0],aR=[-.55,0,.12],nR=[-.1,0,0],aL=[-.35+sn(t*1.6)*.08,0,.18],nL=[-.35,0,0],st=[0,0,0],ob=1,rb=[0,0,0],bz=0,sw=0;
  if(a==='Glide'){sw=1;y=sn(t*4)*.6;b=[.34,sn(t*2)*.05,0];rb=[.12,0,sn(t*3)*.04];h=[-.3,0,0];aL=[.35,0,.4];nL=[-.3,0,0];}
  if(a==='Erupt'){const p=inst.once?t/1.9:(t%2.5)/1.9,k=kf(p,[[0,0],[.4,1],[.5,1.05],[.58,-1],[.85,-.9],[1,0]]),u=Math.max(0,k),d=Math.max(0,-k);aR=[-.55-u*1.5-d*.15,0,.12];nR=[-.1-u*.4+d*.35,0,0];aL=[-.35-u*1.7-d*.2,0,.18+u*.3];st=[u*.5-d*.05,0,0];b=[.12-u*.32+d*.42,0,0];h=[-.1+u*.35-d*.15,0,0];y+=u*2.4-d*2.2;ob=1+u*.4+d*.25*sn(t*30);}
  if(a==='Globs'){const p=inst.once?t/2:(t%2.6)/2;aR=[-.75,0,.4];b=[.1,sn(p*PI*6)*.22,0];const s=Math.abs(sn(cl(p*1.2)*PI*3));aL=[-.5-s*1.9,0,.3];nL=[-.6+s*.55,0,0];h=[-.15,0,0];ob=1+.15*s;}
  if(a==='Wave'){const p=inst.once?t/1.8:(t%2.4)/1.8,k=kf(p,[[0,0],[.45,1],[.55,1],[.66,-1],[.85,-1],[1,0]]),u=Math.max(0,k),d=Math.max(0,-k);aR=[-.55-u*.3-d*.5,u*.5,.12+u*.5+d*.9];aL=[-.35-u*.6-d*.8,u*.5,.18-u*.35+d*1.25];nL=[-.35-u*.6+d*.3,0,0];nR=[-.1-u*.4+d*.1,0,0];b=[.12+u*.25-d*.25,0,0];h=[-.1+u*.2-d*.25,0,0];y+=d*2.2-u*1;ob=1+u*.35;}
  b[0]-=hu*.45;y+=hu;S('robe',rb,[0,y+1,bz-hu*3],[1+.02*sn(t*3+1)+sw*.03,1+.02*sn(t*3),1+.02*sn(t*3+2)+sw*.05]);S('chest',b);S('head',h);T2('hrn',[0,0,0]);S('brd',[-b[0]*.6-h[0]+sn(t*2.6)*.07+sw*-.3,0,sn(t*1.9)*.08],[0,0,0],[1,1+.07*sn(t*5),1]);S('armR',aR);S('handR',nR);S('stf',[-(aR[0]+nR[0]+b[0])+st[0]+rb[0]*-1,0,-aR[2]]);S('orb',[t*.9,t*1.3,0],[0,sn(t*2)*.4,0],[ob,ob,ob]);S('armL',[aL[0],-aL[1],-aL[2]]);S('handL',nL);return true;}}
 return false;};
})();
