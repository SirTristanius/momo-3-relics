/* ---------- cinema: the opening film, the meteor night in the tutorial, one-shot boss entrances, and the last enemy of the game ----------
   Owner's answers (Jan 1): ONE LONG EPIC SHOT, never a cut. Opening film = "the last battle": old heroes lose a war, one relic flies away over all worlds and lands beside the hero; 35 s the first time, then a short version.
   The last boss is hinted ONLY in the tutorial: he calls a meteor shower and only his shadow is seen; immense might. First a film (12 s), then you run to the orb (about 20 s).
   His shape is a mix: the Fallen Maker (broken crown, torn cape, relic weapons round him), the Star Eater (horns, ring of burning stones, no legs) and the Hollow King (empty armour, endless arms).
   Boss entrances: 12 s, starts on a detail, grows to the whole boss, flies back to the hero.
   Part 1 models (both pages) · part 2 poses · part 3 window.CINEMA(api): film, doom, shots (game only; momo.js hands in what it needs). */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},e5=x=>{x=cl(x);return x*x*x*(x*(x*6-15)+10);},NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001],hx=(a,b=0,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;},rn=(a,b=0,c=0)=>hx(a,b,c)%9973/9973;
const NS=14,NC=9;// stones of the ring, strips of the cape
window.cinemaG=function*(A){const k=GKIT(A),{V,put,raw,lit,box,el,horn,seg,crop,D,T,P,PAL,mk}=k,B0=[...k.B];
 /* ===== THE LAST ENEMY: an empty suit of armour as big as a mountain. Drawn nearly black: he is only ever seen against a burning sky ===== */
 {k.B=[84,-12,152,52];const DK=PAL.I,plate=(x,y,z)=>{const q=((y%9)+9)%9;return q===0?DK[0]:q===8?DK[3]:'I';},GO=(x,y,z)=>hx(x>>1,y>>1,z>>1)%4?'A':PAL.A[1],HOT=['#ff6a1e',1],WH=['#ffd890',1];
  const parts=[D('bd',[0,64,0],-1,t=>{// breastplate: a hollow shell, torn open in front
     for(let y=44;y<=92;y++){const u=(y-44)/48,rx=12+13*Math.sin(Math.min(1,u*1.15)*1.5)+(y>86?-(y-86)*1.3:0),rz=rx*.62;for(let x=-30;x<=30;x++)for(let z=-22;z<=22;z++){const q=Math.hypot(x/rx,z/rz);if(q>1||q<.8)continue;if(z>0&&Math.abs(x)<9-Math.abs(y-66)*.28&&(y%6)>1)continue;put(t,x,y,z,Math.abs(x)<2&&z<0?GO:plate);}}
     box(t,-9,9,90,95,-7,7,'I');for(let a=0;a<40;a++){const w=a/40*6.283;el(t,cs(w)*11,94+sn(w*5)*.6,sn(w)*8,2,2.2,2,GO);}
     // torn lower edge and a belt
     for(let a=0;a<46;a++){const w=a/46*6.283,l=3+hx(a,5)%9;for(let q=0;q<l;q++)put(t,cs(w)*(12-q*.25),44-q,sn(w)*(7.5-q*.2),q>l-2?DK[0]:plate);put(t,cs(w)*12.6,46,sn(w)*8,GO);put(t,cs(w)*12.6,47,sn(w)*8,GO);}}),
   ...k.fire('ef',8,[[0,58,0,26,7,14,.3],[3,62,2,16,4,8,1.4]],k.HOT,[0,58,0],'bd'),
   D('hd',[0,95,0],'bd',t=>{el(t,0,106,1,9,12,10,plate);el(t,0,104,8,6,8,6,'#050308');for(let y=94;y<=112;y++)for(let x=-6;x<=6;x++)for(let z=6;z<=16;z++)if(raw(t,x,y,z)&&z>11)put(t,x,y,z,'#050308');
      // cheek guards and a long nose guard
      for(const s of [-1,1])seg(t,[s*8,110,7],[s*5,93,13],2.4,1.2,'I');seg(t,[0,116,10],[0,101,13],1.7,1,GO);
      // the broken crown
      for(let i=0;i<9;i++){const w=i/9*6.283+.2,L=[13,5,16,11,3,15,9,17,6][i];horn(t,[cs(w)*9.4,113,1+sn(w)*9.8],[cs(w)*11,118,1+sn(w)*11.4],[cs(w)*(11+L*.16),114+L,1+sn(w)*(11.4+L*.16)],2.3,.7,(x,y,z,q)=>L<7&&q>.8?WH:GO);}
      for(let a=0;a<44;a++){const w=a/44*6.283;el(t,cs(w)*9.6,112,1+sn(w)*10,1.6,1.6,1.6,GO);}
      for(const s of [-1,1]){horn(t,[s*8,110,-1],[s*30,112,-6],[s*33,140,2],5,.8,(x,y,z,q)=>R(q*26)%4===0?DK[0]:'I');horn(t,[s*9,103,-2],[s*20,98,-8],[s*27,106,-4],2.6,.7,'I');}},{}),
   P('ey',(()=>{const v=V(-9,98,8,9,112,17);for(const s of [-1,1])for(let x=2;x<=7;x++)for(let y=0;y<(x<6?3:2);y++)for(let z=12;z<=14;z++)put(v,s*x,103+y+Math.round((x-2)*.5),z,y===1?'#fff2c8':'#ffb04a',1);return v;})(),[0,105,12],'hd',{noise:0}),
   ...T('pa',[22,88,0],'bd',t=>{for(let q=0;q<4;q++)el(t,29+q*4.4,91-q*5.4,0,12-q*1.3,7.4-q*.6,13-q*1.5,(x,y,z)=>y>91-q*5.4+4.4-q*.4&&hx(x>>1,z>>1)%5===0?GO:plate);for(const [x,y,z] of [[24,96,-5],[31,97,0],[38,93,4]])horn(t,[x,y,z],[x+2,y+8,z],[x+8,y+17,z-2],3,.6,'I');}),
   ...T('au',[36,84,0],'bd',t=>{seg(t,[36,84,0],[54,56,3],4.6,3.4,plate);for(const q of [.3,.6,.9])el(t,36+18*q,84-28*q,3*q,5.6,2.6,5.6,GO);el(t,54,56,3,5.4,5.4,5.4,'I');horn(t,[56,57,1],[61,60,-3],[66,67,-7],2.4,.6,'I');}),
   ...T('af',[54,56,3],'*au',t=>{seg(t,[54,56,3],[58,20,12],3.4,4.4,plate);for(let i=0;i<3;i++)horn(t,[57+i*.4,46-i*9,4+i*2],[62,48-i*9,0+i*2],[67,52-i*9,-4+i*2],2,.6,'I');for(let a=0;a<16;a++){const w=a/16*6.283;el(t,58+cs(w)*4.6,22,12+sn(w)*4.6,1.5,2,1.5,GO);}}),
   ...T('ho',[58,20,12],'*af',t=>{el(t,58,15,13,5.6,5,4.4,'I');for(const [x,z,d] of [[-5,2,-5],[-2,4,-1.6],[2,4,1.8],[5.4,2,5]]){horn(t,[58+x,13,13+z],[58+x+d*1.3,5,18+z],[58+x+d*1.5,-7,16+z],2,.6,(a,b,c,q)=>q>.75?PAL.I[3]:'I');}horn(t,[52,16,13],[46,13,18],[46,4,21],2.1,.6,'I');}),
   ...T('hc',[58,20,12],'*af',t=>{el(t,58,13,14,6.4,6,6.4,'I');for(let i=-1;i<=2;i++)seg(t,[55+i*3,14,20],[55+i*3,8,20],1.8,1.8,(x,y,z)=>y>12?GO:'I');for(let i=0;i<20;i++){const w=i*2.4;put(t,58+cs(w)*6,9+i*.45,14+sn(w)*6,'#ff8a2a',1);}})];
  // cape: nine long strips, torn, that hang far below him and fade out. He has no legs
  for(let i=0;i<NC;i++){const x0=(i-(NC-1)/2)*9.4,w=6.2;parts.push(D('c'+i,[x0*.72,90,-11],'bd',t=>{const L=76+[18,2,24,10,30,8,22,0,16][i];for(let y=0;y<L;y++){const u=y/L,xx=x0*(.72+u*.75),ww=w*(1+u*.35)*(u>.72?1-(u-.72)*2.6:1);for(let x=-ww;x<=ww;x+=.8){if(u>.35&&rn(R(x*2)+i*31,y>>2,7)<(u-.35)*.75)continue;put(t,xx+x,90-y,-11-u*12-Math.abs(x)*.12,Math.abs(x)>ww-1.4?DK[2]:(R(x)+i)%4===0?DK[0]:DK[1]);}}},{crumb:14}));}
  for(let i=0;i<7;i++){const a=(i-3)*.42,x=sn(a)*13,z=cs(a)*6;parts.push(D('t'+i,[x,46,z],'bd',t=>{const L=34+hx(i,9)%22;for(let y=0;y<L;y++){const u=y/L,ww=4.4*(1-u*.72);for(let q=-ww;q<=ww;q+=.8)if(!(u>.5&&rn(R(q*2)+i*9,y>>2,3)<(u-.5)*.7))put(t,x*(1+u*.5)+q,46-y,z+u*3,(R(q)+i)%3===0?DK[0]:DK[1]);}},{crumb:10}));}
  // the ring: burning stones turn slowly behind his head
  for(let i=0;i<NS;i++){const w=i/NS*6.283,x=cs(w)*62,y=92+sn(w)*62,z=-30,r=5+hx(i,2)%4;parts.push(D('s'+i,[x,y,z],-1,t=>{el(t,x,y,z,r,r*.86,r*.9,(a,b,c)=>{const q=Math.abs(sn(a*.7+i)+sn(b*.8+i*2)+sn(c*.7));return q<.28?HOT:'I';},0,(a,b,c)=>rn(a>>1,b>>1,c>>1)>.1||Math.hypot(a-x,b-y,c-z)<r*.7);},{crumb:6}));
   for(let f=0;f<2;f++){const v=k.V(-20,-20,-5,20,20,5),n=9+f*3;/* a tail of fire along the circle */for(let q=0;q<n;q++){const u=q/n,rr=(1-u)*3.4*(f?.9:1);for(let j=-rr;j<=rr;j++)for(let m=-rr*.6;m<=rr*.6;m++)if(rn(q+f*9,R(j)+20,R(m)+i)>u*.55)put(v,-cs(0)*0+(r-1)*0+j,-(r*.5+q*1.3),m,u<.3?'#ffe0a0':u<.6?'#ff9430':'#c8401a',1);}parts.push(P('f'+f+'_'+i,crop(v),[0,0,0],'s'+i,{noise:0}));}}
  // four weapons he once forged, black with a hot edge
  [['sw',t=>{for(let y=0;y<46;y++)for(let x=-3+(y>38?(y-38)*.35:0);x<=3-(y>38?(y-38)*.35:0);x++)put(t,x,y,0,Math.abs(x)>=2.4-(y>38?(y-38)*.35:0)?HOT:DK[1]);box(t,-9,9,-3,-1,-1,1,'I');box(t,-1,1,-14,-3,-1,1,DK[2]);el(t,0,-15,0,2.4,2.4,2,GO);}],
   ['wx',t=>{box(t,-1,1,-16,44,-1,1,DK[2]);for(const s of [-1,1])for(let y=18;y<42;y++){const w=15-Math.abs(y-30)*.35-Math.max(0,8-Math.abs(y-30))*.4;for(let x=2;x<w;x++)put(t,s*x,y,0,x>w-1.6?HOT:DK[1]);}horn(t,[0,44,0],[0,49,0],[0,54,0],2,.6,'I');}],
   ['wp',t=>{box(t,-1,1,-26,36,-1,1,DK[2]);for(let y=34;y<62;y++){const w=(y<42?(y-34)*.7:5.6*(62-y)/20);for(let x=-w;x<=w;x++)put(t,x,y,0,Math.abs(x)>w-1.5?HOT:DK[1]);}}],
   ['wh',t=>{box(t,-1,1,-18,32,-1,1,DK[2]);box(t,-14,14,30,44,-5,5,'I');box(t,-15,-13,29,45,-6,6,GO);box(t,13,15,29,45,-6,6,GO);for(let x=-11;x<=11;x++)if(x%4)put(t,x,37,5,HOT);}]].forEach(([n,f])=>parts.push(D(n,[0,0,0],-1,f,{crumb:1})));
  mk('maker','The Hollow Maker · planned',150,parts,'the last enemy of the game. He forged the three relics, was thrown into the sky for it, and wants them back. An empty suit of armour with a broken crown, arms without end and a ring of burning stones. In the game only his shadow is seen: in the tutorial, when he calls down the meteors',[[0,62,6,'#ff7a2a',90,0]],['Idle','Call the meteors','Rise'],'Bosses');}yield;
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
const IDS=new Set(['maker','c_meteor','c_crater','c_fire','c_relic0','c_relic1','c_relic2','c_altar','c_banner']);
window.CINE_POSE=(I,S,t,a,m)=>{const id=m.id;if(!IDS.has(id))return false;
 const fr=(n,N,s)=>{const f=Math.floor(t*s)%N;for(let i=0;i<N;i++)S(n+i,NO,NO,i===f?ON:OF);};
 if(id==='c_meteor'){S('root',[I.rx||0,0,0]);S('rk',[t*5,t*3.4,0]);fr('f',8,18);return true;}
 if(id==='c_fire'){const g=I.u??1;S('root',NO,NO,[g,g*(1+.06*sn(t*9)),g]);fr('f',8,14);return true;}
 if(id==='c_crater'){return true;}
 if(id.startsWith('c_relic')){if(a==='In the ground'){S('root',[.2,0,.16],[0,17,0]);S('r',[PI,0,0]);}else S('r',[I.rx||0,t*1.2,I.rz||0],[0,I.ig?0:sn(t*1.7)*2+4,0]);return true;}
 if(id==='c_banner'){for(let i=0;i<4;i++)S('b'+i,[sn(t*3.4-i*.9)*.16*(i+1)*.5,0,0],[0,0,sn(t*3.4-i*.9)*.9*(i+.4)]);return true;}
 if(id==='maker'){/* slow as a mountain: every movement takes seconds, cape and ring lag behind */
  const v=I.ct??(a==='Call the meteors'?t%11:a==='Rise'?Math.min(3.8,t%6):99),idle=v>90,br=sn(t*.6);
  // v: 0..3.6 he rises (the stones of the ring catch fire one after another), 3.6..6.4 the right arm goes up, open hand, 6.4 the fist closes, 9 he sinks back
  const up=idle?0:ez((v-3.7)/2.3)*(1-ez((v-9)/1.8)),fist=!idle&&v>6.4&&v<9.6,jo=fist?Math.exp(-(v-6.4)*2.4)*sn((v-6.4)*17):0,eye=idle?1:cl((v-3.1)/.25),lean=up*.1;
  S('bd',[-lean*.7+jo*.03+br*.012,sn(t*.31)*.05-up*.16,jo*.02],[0,br*1.1+up*3-jo*1.6+(I.ig||idle?0:-90*(1-ez(v/3.4))),0]);S('hd',[.16-up*.34+(idle?0:.3*(1-ez((v-2.6)/1.2))),sn(t*.4)*.09+up*.12,jo*.03]);S('ey',NO,NO,eye<.02?OF:[1,eye*(fist?1.6:1),1]);fr('ef',8,11);
  const g=GRIG(m,S),q=[-46-up*19,30+up*(112+jo*6),16+up*4],l=[46,26+br*2+up*4,22-up*4];
  for(const [s,tg,dn] of [['R',[-q[0],q[1],q[2]],1],['L',[-l[0],l[1],l[2]],-1]]){const h=[dn*58,20,12];/* R part = his own left in the drawing; the raised arm is the R part */g.rch('au'+s,'af'+s,h,dn>0?[tg[0],tg[1],tg[2]]:[tg[0],tg[1],tg[2]],[dn*.9,dn>0?-.6+up*.5:-.5,-.7],[dn*.9,.1,-.6]);}
  const cur=fist?1:0;S('hoR',[up*.15,0,0],NO,cur?OF:ON);S('hcR',[0,0,0],NO,cur?ON:OF);S('hoL',[.25+br*.05,0,0]);S('hcL',NO,NO,OF);for(const s of ['R','L'])S('pa'+s,[0,0,(s==='R'?1:-1)*(s==='R'?up*.35:0)+(s==='R'?1:-1)*br*.02]);
  for(let i=0;i<NC;i++){const w=sn(t*.9-i*.7)*.07+sn(t*1.7-i*1.3)*.03,f=(i-(NC-1)/2);S('c'+i,[.1+w+up*.16+jo*.05,0,f*.03+w*.6]);}for(let i=0;i<7;i++)S('t'+i,[-.06+sn(t*1.1-i*.9)*.08,0,sn(t*.8-i)*.06]);
  const y0=I.ig||idle?0:-90*(1-ez(v/3.4)),turn=t*.07+up*.5;for(let i=0;i<NS;i++){const w=i/NS*6.283,on=idle||v>.9+i*.16,A=w+turn,r=62+up*7+sn(t*.7+i*2)*1.6+jo*2,dx=cs(A)*r-cs(w)*62,dy=sn(A)*r-sn(w)*62+y0+up*5;S('s'+i,[0,0,turn],[dx,dy,0]);const fl=Math.floor(t*9+i)%2;/* tail of fire against the turning */for(let f=0;f<2;f++)S('f'+f+'_'+i,[0,0,w],[cs(w)*62,92+sn(w)*62,-30],on&&fl===f?(fist?[1.3,1.5,1.3]:ON):OF);}
  ['sw','wx','wp','wh'].forEach((n,i)=>{const A=[2.45,2.0,1.14,.7][i]+sn(t*.5+i*1.7)*.04,r=90+up*8;S(n,[0,0,A-PI/2],[cs(A)*r*.94,84+sn(A)*r*.72+sn(t*.7+i*2)*3+y0,-20]);});return true;}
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
