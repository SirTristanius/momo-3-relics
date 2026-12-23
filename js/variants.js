/* ---------- world variants of the universal enemies ----------
   Same enemy (behaviour, size, timing), different animal: every world that suits it gets its own anatomy.
   Models `<base>_<world>` (kind 'mobv'), built by variantModelsG, animated by VAR_POSE. Petal Meadow keeps the originals. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
window.variantModelsG=function*(A){const {V,put,get,box,part,model,reg}=A;
 const pt=(v,x,y,z,f,g,q)=>{const c=typeof f==='function'?f(Math.round(x),Math.round(y),Math.round(z),q):f;if(c==null)return;if(Array.isArray(c))put(v,x,y,z,c[0],c[1]);else put(v,x,y,z,c,g);};
 const el=(v,cx,cy,cz,rx,ry,rz,f,g)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)pt(v,x,y,z,f,g,q);}};
 const horn=(v,a,b,c,r0,r1,f,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.5)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.45,r0+(r1-r0)*t);el(v,p(0),p(1),p(2),r,r,r,typeof f==='function'?(x,y,z)=>f(x,y,z,t):f,g);}};
 const seg=(v,a,b,r0,r1,f,g)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r0,r1,f,g);
 const pip=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;};
 const poly=(v,s,P,f,z=0)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);for(let x=Math.floor(Math.min(...xs));x<=Math.max(...xs);x++)for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++)if(pip(P,x+.01,y+.01)){const c=f(x,y);if(c)put(v,s*x,y,z,c[0],c[1]);}};
 const P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.035,...o});
 const mk=(id,name,h,parts,info,lights)=>reg(id,model(name,'mobv',h,parts,{cat:'Enemy variants',info,anims:['Idle','Move','Attack','Hurt'],lights}));
 const BONE=(x,y,z)=>hx(x,y,z)%5?'#e6dcc4':'#c8b898';

 /* ===== slimes ===== */
 // Glowroot Mine: a walking mushroom that swallowed a miner's lantern
 {const b=V(-12,-1,-12,12,14,13),c=V(-13,5,-13,13,20,13),ln=V(-4,0,2,4,9,12);
  const FL=(x,y,z,q)=>{const h=hx(x,y,z)%100;return y<2?'#6fae9c':Math.abs(sn(Math.atan2(z,x)*7))<.22?'#a8d8c4':h<8?'#8cc8b4':'#cfeee0';};
  for(let y=0;y<=12;y++){const r=7.6-y*.22+(y<2?1.2-y*.5:0);for(let z=-10;z<=10;z++)for(let x=-10;x<=10;x++){const q=Math.hypot(x,z)/r;if(q>1)continue;const mo=z>1&&Math.abs(x)<=4&&y>=1&&y<=6&&Math.hypot(x/4.6,(y-3.4)/3.2)<1;if(mo){if(z<4)put(b,x,y,z,'#12302e');continue;}put(b,x,y,z,FL(x,y,z));}}
  for(let i=0;i<9;i++){const a=i*.7+.2;if(sn(a)>.93)continue;horn(b,[cs(a)*7,1.6,sn(a)*7],[cs(a+.2)*9.4,1.6,sn(a+.2)*9.4],[cs(a+.35)*11,0,sn(a+.35)*11],1.2,.5,'#8cc8b4');}
  for(const x of [-3,-1,1,3]){put(b,x,6,6,'#f4fff4');if(x%3===0)put(b,x,5,6.6,'#f4fff4');}for(const x of [-2,0,2])put(b,x,1,7,'#f4fff4');
  for(const s of [-1,1]){el(b,s*4.4,8,5.4,1.7,1.5,1.4,'#0c1f22');put(b,s*4,8,6.8,'#7affdc',1);put(b,s*5,8,6.4,'#7affdc',1);put(b,s*4,9,6.8,'#e8fff8',1);}
  // the swallowed lantern
  box(ln,-1,1,3,1,1,5,'#4a4048');box(ln,-1,5,3,1,5,5,'#4a4048');box(ln,-1,2,3,1,4,5,'#ffd050',1);box(ln,0,2,4,0,4,5,'#fff6c0',1);for(const [x,z] of [[-1,5],[1,5]])box(ln,x,2,z,x,4,z,'#5a5058');put(ln,0,6,4,'#6a6068');
  // the cap: a heavy hood with glowing spots, gills below, a frilled rim
  for(let y=8;y<=18;y++)for(let z=-13;z<=13;z++)for(let x=-13;x<=13;x++){const r=Math.hypot(x,z),a=Math.atan2(z,x),R=y<10?11.6+sn(a*6)*.6-(10-y)*.6:11.9*Math.sqrt(Math.max(0,1-((y-9.4)/9)**2));if(r>R)continue;if(y<10&&r<R-1.6){if(y===9)put(c,x,y,z,Math.floor(a*9+40)%2?'#8a5ac8':'#c8a0f0');continue;}if(y===8&&hx(x,z,2)%3===0)continue;
   let sp=0;for(let k=0;k<11;k++){const w=k*2.4,rr=k<4?3.6+k:7+k*.35;if(Math.hypot(x-cs(w)*rr,z-sn(w)*rr)<(k%3?1.5:2.1))sp=1;}put(c,x,y,z,sp?'#8affe0':r>R-1&&y<11?'#5a2a90':hx(x,y,z)%6===0?'#7a44b8':y>14?'#8a50c8':'#6a38a8',sp&&hx(x,y,z)%4?1:0);}
  for(const [x,z,h] of [[-8.6,3,4],[8.4,-3,5],[3,-8.4,3]]){for(let k=0;k<h;k++)put(b,x,2+k,z,'#cfeee0');for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(Math.abs(i)+Math.abs(j)<2)put(b,x+i,2+h,z+j,'#8affe0',1);}
  mk('slime_mine','Glowcap slime',19,[P('body',b),P('lamp',ln,[0,5,4],0,{noise:0}),P('cap',c,[0,9,0],0)],'Slime of the Glowroot Mine · a walking mushroom on root feet. It swallowed a miner\'s lantern, and the light never went out',[[0,3,8,'#ffc050',22,1],[0,12,0,'#7affdc',18,2]]);}yield;
 // Thornwood: a flat swamp toad of slime with stalk eyes, a lily-pad hat, a tongue and a tadpole tail
 {const b=V(-13,-1,-12,13,13,13),tn=V(-3,0,4,3,6,30),tl=V(-4,-1,-22,4,8,-6),pd=V(-8,8,-9,8,18,6),sc=V(-6,-1,4,6,6,14),es=[];
  const SK=(x,y,z)=>{const h=hx(x,y,z)%100,w=hx(x>>1,y>>1,z>>1)%9;return y<=2?(h<30?'#b8c86a':'#a4b85a'):w===0?'#8aa83a':h<20?'#3f6a2e':h<60?'#4f7f38':'#5a8c40';};
  for(let y=0;y<=9;y++)for(let z=-11;z<=11;z++)for(let x=-12;x<=12;x++){const q=(x/11.4)**2+((y-1)/8)**2+(z/10)**2;if(q>1)continue;const m=z>3&&(y===3||y===4)&&Math.abs(x)<9&&q>.62;put(b,x,y,z,m?(y===3?'#2a1420':'#1a2a14'):SK(x,y,z));}
  for(const [x,z,h] of [[-7,6,1],[-4,8,1],[4,8,1],[7,6,1]]){put(b,x,4,z+1,'#f4f0d8');put(b,x,3,z+1,'#f4f0d8');}
  for(let i=0;i<10;i++){const x=hx(i,1)%17-8,z=hx(i,2)%13-9;let y=11;while(y>0&&!get(b,x,y,z))y--;el(b,x,y,z,1.3,1.1,1.3,'#a8c04a');}
  // a swallowed skull and ribs shimmer through the flank
  for(const s of [-1,1]){for(const [z,y] of [[-1,5],[0,5],[1,5],[-1,4],[0,4],[1,4],[-1,6],[0,6],[1,6],[0,3]]){let x=12;while(x>3&&!get(b,s*x,y,z))x--;put(b,s*x,y,z,(y===5&&z!==0)?'#24401c':'#cfd8a0');}for(let k=0;k<3;k++)for(let y=3;y<=6;y++){let x=12;while(x>3&&!get(b,s*x,y,-4-k*2))x--;put(b,s*x,y,-4-k*2,'#b8c88a');}}
  for(const s of [-1,1]){el(b,s*9.6,1.4,5,2.6,2,3,SK);for(const d of [-1.6,0,1.6])put(b,s*9.6+d,0,8,'#a4b85a');for(let k=0;k<4;k++)put(b,s*(9.6+(k>1?.6:0)),7-k*1.6,-2+k*2,'#6fae4a');}
  for(const [i,s] of [[0,-1],[1,1]]){const e=V(-10,6,-1,10,19,10);horn(e,[s*4.6,7,4],[s*6,11,4],[s*5.6,13,5],1.5,1.1,SK);el(e,s*5.6,14.4,5.4,2.6,2.6,2.6,(x,y,z,q)=>z>6.5?['#ffd34e',1]:SK(x,y,z));for(let y=13;y<=16;y++)put(e,s*5.6,y,8,'#1a1408');put(e,s*5.6-1,16,8,'#fff6c0',1);for(let x=-2;x<=2;x++)put(e,s*5.6+x,16.6,6.6,'#3f6a2e');es.push(P('e'+i,e,[s*4.6,8,4],0));}
  for(let z=-8;z<=4;z++)for(let x=-7;x<=7;x++){const a=Math.atan2(z+2,x);if(Math.hypot(x,z+2)>6.6+sn(a*5)*.3||Math.abs(a-1.9)<.2&&Math.hypot(x,z+2)>1.5)continue;put(pd,x,10,z,Math.abs(sn(a*5))<.2?'#a8e07a':Math.hypot(x,z+2)>5.6?'#2f7a3a':'#4aa04a');}for(let i=0;i<8;i++){const a=i*PI/4;put(pd,-3+cs(a)*1.8,11.6,-3+sn(a)*1.8,'#ffb0d8');put(pd,-3+cs(a)*1.1,12.4,-3+sn(a)*1.1,'#ffe0f0');}put(pd,-3,12,-3,'#ffe48a',1);
  seg(tn,[0,3.4,6],[0,3.4,24],1,1,(x,y,z)=>x?'#d85a7a':'#f08aa0');el(tn,0,3.4,26,2.2,1.8,2.4,'#ff9ab0');
  for(let k=0;k<13;k++){const h=2.6*(1-k/14)+.4,f=k>3?1.8:0;for(let y=-h;y<=h+f;y++)for(let x=-(k<5?1.6-k*.3:0);x<=(k<5?1.6-k*.3:0);x++)put(tl,x,2.6+y,-8-k,y>h?'#a8c04a':SK(1,3+y,k));}
  el(sc,0,2.4,8.4,4.6,2.4,3.4,(x,y,z)=>hx(x,y,z)%5?'#d8dc8a':'#f0f0b0');
  mk('slime_thorn','Bog slime',18,[P('body',b),...es,P('pad',pd,[0,10,-2],0),P('tongue',tn,[0,3.4,6],0),P('tail',tl,[0,3,-8],0),P('sac',sc,[0,2,6],0)],'Slime of Thornwood Hollow · a toad made of swamp water, with eyes on stalks and a lily pad for a hat. You can still see its last meal',[[0,14,8,'#ffd34e',12,0]]);}yield;
 // Crystal Hollows: a geode clam: rock shell with crystal teeth, one gem eye in the slime inside
 {const lo=V(-13,-1,-13,13,13,14),li=V(-13,3,-14,13,20,14),g=V(-10,2,-9,10,15,12);
  const RK=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%100;return h<12?'#8a80a0':h<45?'#4e4664':h<80?'#5c5474':'#443c58';},CR=['#ff8af0','#c87aff','#8ad8ff','#b8f0ff'];
  const R=a=>10+sn(a*3+1)*.7+sn(a*7)*.5;
  for(let z=-12;z<=12;z++)for(let x=-12;x<=12;x++){const a=Math.atan2(z,x),r=Math.hypot(x,z)/R(a);if(r>1)continue;const c=Math.sqrt(1-r*r);for(let y=0;y<=6;y++){const d=6-6.6*c;if(y>=d&&y<=Math.max(d+1.8,0)+(r>.8?2:0)&&y<=6)put(lo,x,y,z,r<.82&&y>d+1?'#b890f0':RK(x,y,z));}const t=7+8.4*c;for(let y=7;y<=t;y++)if(y>t-2.2||r>.84)put(li,x,y,z,RK(x,y,z));if(r>.83&&hx(x,z,3)%2){put(lo,x*.93,7,z*.93,'#e0b8ff',1);}}
  // crystal teeth along both rims
  for(let i=0;i<15;i++){const a=i/15*6.283+.1;if(sn(a)<-.55)continue;const r=R(a)*.86,h=2+hx(i,4)%3,c=CR[i%4];for(let k=0;k<=h;k++){put(lo,cs(a)*r,7+k,sn(a)*r,k===h?'#ffffff':c,k>=h-1?1:0);if(k<h-1)put(lo,cs(a)*r+1,7+k,sn(a)*r,c);}const b2=a+.2,h2=2+hx(i,5)%2;for(let k=0;k<=h2;k++)put(li,cs(b2)*r,7-k,sn(b2)*r,k===h2?'#ffffff':CR[(i+2)%4],k>=h2-1?1:0);}
  // slime inside with one faceted eye
  el(g,0,6,0,8,4.6,7.4,(x,y,z)=>hx(x,y,z)%7===0?['#ffb0f8',1]:hx(x,y,z)%3?'#b45ae0':'#c878f0');el(g,0,8.4,4.4,3.8,3.8,3.8,(x,y,z)=>{const m=Math.abs(x)+Math.abs(y-8.4);return z<7?'#7a3ab0':m<1.2?'#1a0a30':m<3?['#8af4ff',1]:'#e8fbff';});put(g,-1,10,8,'#ffffff',1);
  for(const s of [-1,1])horn(g,[s*6,5,5],[s*9,8,8],[s*9,3,11],1.3,.8,(x,y,z,t)=>t>.8?['#ffb0f8',1]:'#b45ae0');
  // big crystals break through the lid
  for(const [x,z,L,dx,dz,c] of [[0,-3,6,.05,-.2,0],[-5,-1,5,-.45,.05,1],[5,-2,5,.45,-.1,2],[2,4,3.5,.15,.4,3],[-3,-6,4,-.2,-.6,2]]){const y0=7+8.4*Math.sqrt(Math.max(0,1-(Math.hypot(x,z)/10)**2))-1.5;for(let q=0;q<=L;q+=.5){const w=q<L*.6?1.3:.6;for(let i=-w;i<=w;i+=.65)for(let j=-w;j<=w;j+=.65)if(Math.abs(i)+Math.abs(j)<=w+.4)put(li,x+dx*q+i,y0+q,z+dz*q+j,q>L-1?'#ffffff':i>0?CR[c]:CR[(c+3)%4],q>L*.5?1:0);}}
  mk('slime_crystal','Geode slime',20,[P('body',lo),P('goo',g,[0,4,0],0),P('lid',li,[0,7,-8.5],0)],'Slime of the Crystal Hollows · it lives in a cracked geode like a clam. The rim is lined with crystal teeth, and one gem eye looks out',[[0,9,9,'#8af4ff',18,1],[0,17,0,'#e08aff',22,2]]);}yield;
 // Windy Dunes: a hermit slime in a broken burial urn
 {const u=V(-12,-1,-12,12,17,12),h=V(-9,10,-9,9,27,11),ar=[];
  const prof=y=>y<1?5:y<9?5+Math.sin((y-1)/8*PI/2)*4.6:y<13?9.6-(y-9)*.85:6.4+(y>14?1:0),CL=(x,y,z,a)=>y===5||y===10?'#2a6a8a':y===4||y===11?'#e0b04a':y>5&&y<10?((Math.floor((a+PI)/6.283*14)+(y>7?1:0))%2?'#c8743e':(y===7||y===8)?'#2a2430':'#e8c890'):hx(x,y,z)%6===0?'#a85a2e':'#c8743e';
  for(let y=0;y<=15;y++)for(let z=-11;z<=11;z++)for(let x=-11;x<=11;x++){const r=Math.hypot(x,z),R=prof(y);if(r>R||r<R-1.9&&y>1)continue;const a=Math.atan2(z,x);if(y>10&&a>.2&&a<1.15&&y>16-(a-.2)*7&&y>10+Math.abs(a-.7)*8)continue;const hole=Math.hypot((a-2.3)*8,y-6.4)<2.2;if(hole){if(r<R-1)put(u,x,y,z,'#ffd878',1);continue;}const ck=Math.abs(a-1.1-sn(y*.9)*.12)<.07&&y<12;put(u,x,y,z,ck?'#3a1e14':CL(x,y,z,a));}
  for(const s of [-1,1]){for(let k=0;k<12;k++){const a=-1.3+k*.24;put(u,s*(7.4+cs(a)*3.4),11+sn(a)*3,-2,'#b0622f');put(u,s*(7.4+cs(a)*3.4),11+sn(a)*3,-1,'#c8743e');}}
  const SA=(x,y,z)=>{const q=hx(x,y,z)%100;return q<8?['#fff0b0',1]:q<45?'#e8b84a':q<80?'#f4cc66':'#d8a03a';};
  el(h,0,18.5,.6,6.2,5.4,5.6,SA);for(let y=11;y<=16;y++)el(h,0,y,0,5.6,1,5.2,SA);for(const [x,z,L] of [[-6,3,5],[-3,6,3],[6,-1,6],[2,-6,4]])for(let k=0;k<L;k++)put(h,x*1.12,15-k,z*1.12,k===L-1?'#fff0b0':'#e8b84a');
  for(let k=0;k<5;k++)horn(h,[(k-2)*1.6,22.5,-1],[(k-2)*2.2,25,-2],[(k-2)*2.8,25.6-Math.abs(k-2)*.4,-5],1,.5,SA);
  for(const s of [-1,1]){el(h,s*2.8,19.4,5.2,1.7,1.9,1.2,'#3a200c');put(h,s*2.6,19.4,6.4,'#5affe8',1);put(h,s*2.6,20.4,6.4,'#e0fffa',1);for(let k=0;k<4;k++)put(h,s*(1.4+k),22-(k?.6*0:.8)+k*.25,5.4-k*.3,'#7a4a1a');}box(h,-3,15,5,3,16,6,'#3a200c');for(const x of [-3,-1,1,3])put(h,x,16,6.6,'#fff6dc');for(const x of [-2,0,2])put(h,x,15,6.6,'#fff6dc');
  for(const [n,s] of [['L',-1],['R',1]]){const a=V(-17,3,-3,17,18,12);horn(a,[s*5,15.5,3],[s*10,18,5],[s*11.4,12,7],1.8,1.6,SA);el(a,s*11.6,10,7.6,2.6,2.4,2.6,SA);for(const d of [-1.8,0,1.8])horn(a,[s*11.6+d,9,9],[s*11.6+d*1.2,8,11],[s*11.6+d*1.2,6,10.6],.8,.5,SA);box(a,s*11-1,12,5,s*11+2,12,8,'#e0b04a');ar.push(P('a'+n,a,[s*5,15.5,3],1));}
  mk('slime_dunes','Urn slime',25,[P('body',u),P('head',h,[0,13,0],0),...ar],'Slime of the Windy Dunes · living gold sand that moved into a broken burial urn, like a hermit crab. It pulls itself along with two hands',[[0,20,8,'#5affe8',14,1],[-6,7,6,'#ffd878',14,0]]);}yield;
 // Frostbite Peaks: a frozen cube with its catch inside
 {const b=V(-11,-1,-11,11,20,12),k=V(-12,-1,-12,12,5,12),j=V(-8,0,4,8,9,12),fr=typeof glaze==='function';
  const FI=[];for(let i=0;i<9;i++)for(let y=-2;y<=2;y++)if(Math.abs(y)<=(i<2?2-i*.5:i<7?2.2-Math.abs(i-4)*.35:.6))FI.push([i-5,y+7]);
  for(let y=2;y<=15;y++)for(let z=-9;z<=9;z++)for(let x=-9;x<=9;x++){const e=(Math.abs(x)>8?1:0)+(Math.abs(z)>8?1:0)+(y<3||y>14?1:0);if(e>1)continue;if(x>5&&z>4&&y>11+((x*3+z)%3))continue;put(b,x,y,z,'#010203');}
  for(const [x,z,L,dx,dz] of [[-6,-4,6,-.25,-.2],[-3,-7,4,0,-.4],[5,-5,7,.25,-.25]])if(fr)shardV(b,x,13,z,L,1.8,dx,1,dz);
  if(fr)glaze(b,{cell:7,snow:.8,cut:0,dark:(x,y,z)=>Math.abs(x)>7&&FI.some(([a,c])=>a===z&&c===y)?(z===-2&&y===8?'#101c30':z<-3?'#e07a4a':(z+y)%2?'#f09a5a':'#d86a3a'):0});
  for(const s of [-1,1]){for(let i=0;i<5;i++)for(let q=0;q<3;q++)put(b,s*(2+i),12-(i>>1)*0+(i>2?1:0)+(q>1?0:0)-0,9+(q>0?1:0),'#eefbff');box(b,s*4-1,8,9,s*4+1,10,9,'#0c2440');put(b,s*4,9,10,'#8af4ff',1);put(b,s*4-s,9,10,'#8af4ff',1);put(b,s*4,10,10,'#ffffff',1);}
  // icicle moustache, the lower jaw is its own piece with tusks
  for(let x=-6;x<=6;x++){const L=1+((x+8)%2?3:1)+(Math.abs(x)<2?0:1);for(let q=0;q<L;q++)put(b,x,7-q,10,q===L-1?'#ffffff':q?'#c4ecfc':'#f0f6ff',q===L-1?1:0);}
  box(j,-7,1,6,7,3,10,(x,y,z)=>y===3?'#24507c':hx(x,y,z)%4?'#63b0e2':'#87cbf1');for(const s of [-1,1])horn(j,[s*5.4,3,10],[s*6.4,5,11.4],[s*5.8,8.6,11],1.2,.5,'#ffffff');
  for(let y=0;y<=2;y++)for(let z=-11;z<=11;z++)for(let x=-11;x<=11;x++){const a=Math.atan2(z,x),R=10.4-y*.8+sn(a*5)*.8;if(Math.hypot(x,z)>R)continue;put(k,x,y,z,y<1?'#2f7ab8':hx(x,y,z)%5===0?'#c4ecfc':hx(x,y,z)%2?'#5ab0e8':'#4a9cd8');}
  mk('slime_frost','Floe slime',20,[P('goo',k),P('body',b,[0,2,0],0),P('jaw',j,[0,3,2],1)],'Slime of Frostbite Peaks · it froze solid around its own dinner. Icicles for a beard, ice tusks, and a puddle of slush to slide on',[[0,9,12,'#8af4ff',18,1]]);}yield;

 /* ===== bats ===== */
 const wings=(f)=>{const o=[];for(const [n,s] of [['l',-1],['r',1]]){const a=V(Math.min(0,s*15),-10,-3,Math.max(0,s*15),16,3),b=V(Math.min(s*7,s*30),-14,-3,Math.max(s*7,s*30),20,3);f(a,b,s);o.push([n,s,a,b]);}return o;};
 const wp=(W,sh,el2)=>W.flatMap(([n,s,a,b])=>[P('w'+n,a,[s*sh[0],sh[1],0],'body'),P('w'+n+'2',b,[s*el2[0],el2[1],0],'w'+n)]);
 const ln2=(v,s,a,b,c,g)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.6);for(let i=0;i<=n;i++){const t=i/n;put(v,s*(a[0]+(b[0]-a[0])*t),a[1]+(b[1]-a[1])*t,0,c,g);}};
 // Glowroot Mine: blind, all ear and nose
 {const FU=(x,y,z)=>{const h=hx(x,y,z)%100;return h<12?'#6a5a70':h<55?'#3c3244':'#483c50';},b=V(-7,-6,-7,7,13,9),ns=V(-5,3,3,5,14,10),nsR=V(-5,3,3,5,14,10),es=[];
  el(b,0,2,-1,3.8,5,3.6,FU);el(b,0,6.6,1.6,4,3.6,3.8,FU);for(let i=0;i<16;i++){const a=i*.4;put(b,cs(a)*3.6,3+hx(i,1)%3,sn(a)*3.4+.4,'#8a7690');}for(const [x,y,z] of [[-2,0,3],[1,1,3],[2,-1,2],[-1,-2,2],[0,3,3]])put(b,x,y,z,'#5affd0',1);
  box(b,-2,3,5,2,4,5,'#1a0e1c');for(const x of [-2,2]){put(b,x,3,6,'#fff6e8');put(b,x,2,6,'#fff6e8');}put(b,0,4,6,'#d87a90');for(const s of [-1,1]){for(let k=0;k<3;k++)put(b,s*2,8-(k?.5*0:0),5-(k>1?1:0),'#5a4a5c');horn(b,[s*1.6,-3,0],[s*2,-5,1],[s*1.6,-5.4,2.4],.7,.5,'#d8c8b0');}
  for(const [v,c1,c2] of [[ns,'#7affdc','#2a9a88'],[nsR,'#ff7a6a','#a83a3a']]){for(let y=5;y<=12;y++)for(let x=-3;x<=3;x++){const q=Math.hypot(x/(y<8?3.2:3.2-(y-8)*.75),(y-7)/6);if(q>1)continue;const e=q>.62||y>10;put(v,x,y,6,e?c2:c1,e?0:1);}put(v,0,7,7,'#ffffff',1);put(v,0,8,7,c1,1);put(v,-1,6,7,c2);put(v,1,6,7,c2);put(v,0,11,7,c1,1);}
  for(const [i,s] of [[0,-1],[1,1]]){const e=V(-15,5,-5,15,25,5);for(let k=0;k<=15;k++){const t=k/15,w=4.6*Math.sin(Math.min(1,.28+t*.95)*PI)*(1-t*.2)+.5,cx=s*(3.4+t*4.4),y=8+k;for(let d=-w;d<=w;d+=.7){const z=-Math.cos(d/w*1.4)*1.8+.6;put(e,cx+d,y,z-1,FU(d,y,1));if(Math.abs(d)<w-1&&k<14)put(e,cx+d,y,z,k%3===0?'#c86a8a':'#e08aa4');}}es.push(P('e'+i,e,[s*3,8,0],'body'));}
  const W=wings((a,o,s)=>{const S0=[2.5,5],E0=[11,9];poly(a,s,[S0,E0,[11,1],[9,2.6],[7,-.4],[5,1.4],[3,-2],[2,-2]],(x,y)=>[hx(x,y,3)%6?'#7a4a6a':'#8a5a78']);ln2(a,s,S0,E0,'#2a2230');ln2(a,s,[2.5,6],[11,10],'#3c3244');
   const T=[[25,15],[25,5],[19,-5],[13,-8]];poly(o,s,[[10.5,9.5],T[0],[22,9],T[1],[20,2],T[2],[14.6,-1],T[3],[10.5,1]],(x,y)=>hx(x>>1,y>>1,s+5)%17===0?null:[hx(x,y,3)%6?'#7a4a6a':'#8a5a78']);for(const t of T)ln2(o,s,E0,t,'#2a2230');for(let k=0;k<4;k++)put(o,s*(11+(k>1?1:0)),10+k,0,k>2?'#fff6e8':'#d8c8b0');for(const [x,y] of [[16,8],[19,5],[15,2],[21,9]])put(o,s*x,y,0,'#5affd0',1);});
  mk('bat_mine','Echo bat',24,[P('body',b,[0,3,0]),...es,P('nose',ns,[0,7,6],'body',{noise:0,alt:nsR}),...wp(W,[2.5,5],[11,9])],'Bat of the Glowroot Mine · it lost its eyes in the dark. Huge ears and a glowing nose leaf do the looking; the leaf turns red before it dives',[[0,8,8,'#7affdc',16,3]]);}yield;
 // Thornwood: a moth-bat grown from a seed pod, with wings of leaves
 {const BK=(x,y,z)=>{const h=hx(x,y>>1,z)%100;return h<20?'#7a5a38':h<60?'#5a3e28':'#6a4a30';},LF=['#4a8a3a','#5fa446','#7ab84e','#c8a03a','#b8642e'],b=V(-7,-7,-7,7,14,8),ey=V(-5,4,2,5,11,8),eyR=V(-5,4,2,5,11,8),tl=[],an=[];
  el(b,0,1,-.6,3.6,5.6,3.6,(x,y,z)=>(Math.floor(Math.atan2(z,x)*2.4+20)+(y>>1))%3===0?'#4a3220':BK(x,y,z));el(b,0,7,1.4,3.8,3.2,3.6,BK);for(let y=9;y<=11;y++)for(let z=-4;z<=5;z++)for(let x=-5;x<=5;x++){const r=Math.hypot(x,z-.6);if(r<=4.8-(y-9)*1.4)put(b,x,y,z,(x+z+y)%2?'#8a6a3a':'#a8844a');}
  put(b,0,12,1,'#5a3e28');for(const s of [-1,1])el(b,s*2.5,7,4.4,1.9,1.9,1,'#1c120c');for(const [x,L] of [[-1,2],[1,2]])for(let k=0;k<L;k++)put(b,x,4.4-k,5,k===L-1?'#d8f08a':'#e8e0c0');for(let i=0;i<10;i++){const a=i*.63;put(b,cs(a)*3.8,4.4,sn(a)*3.8,'#8ab84a');}
  for(const s of [-1,1])horn(b,[s*1.6,-4,0],[s*2.4,-6,1],[s*1,-6.4,2.4],.7,.45,'#4a3220');
  for(const [v,c] of [[ey,'#d8ff5a'],[eyR,'#ff5a3a']])for(const s of [-1,1]){put(v,s*2,7,6,c,1);put(v,s*2,6,6,c,1);put(v,s*3,7,6,c,1);put(v,s*3,8,5.6,c,1);put(v,s*4,9,4,c,1);}
  for(const [i,s] of [[0,-1],[1,1]]){const a=V(-14,8,-5,14,24,10);for(let k=0;k<=13;k++){const t=k/13,x=s*(1.5+t*7.5),y=10+Math.sin(t*2)*9,z=2+t*4;put(a,x,y,z,'#6a4a30');if(k>2)for(const d of [-1,1])for(let q=1;q<=2.6*Math.sin(t*PI)+.5;q++)put(a,x+d*q*.8,y+q*.5,z+.5,q>1?'#e8d8a0':'#c8a86a');}put(a,s*9,18.4,6,'#d8ff5a',1);an.push(P('n'+i,a,[s*1.5,10,2],'body'));}
  let par='body';for(let k=0;k<3;k++){const t=V(-3,-26,-4,3,-2,4);for(let q=0;q<=6;q++){const y=-4-k*6-q;put(t,sn(y)*.6,y,0,'#4a7a34');if(q===3)for(const s of [-1,1]){put(t,s,y,0,LF[1]);put(t,s*2,y+1,0,LF[2]);}}if(k===2){el(t,0,-23,0,1.5,1.9,1.5,'#d85a8a');put(t,0,-25,0,'#fff0c0',1);}tl.push(P('t'+k,t,[0,-4-k*6,0],par));par='t'+k;}
  const leaf=(v,s,x,y,a,L,w,c)=>{for(let q=0;q<=L;q+=.6){const u=q/L,W=w*Math.sin(Math.min(1,.12+u*.92)*PI)**.8;for(let d=-W;d<=W;d+=.6){const X=x+cs(a)*q-sn(a)*d,Y=y+sn(a)*q+cs(a)*d;put(v,s*X,Y,Math.abs(d)>W*.5?0:.6,Math.abs(d)<.4?'#d8e88a':Math.abs(d)>W-.8?mixC(c):c);}}};const mixC=c=>({'#4a8a3a':'#35682a','#5fa446':'#437a32','#7ab84e':'#5a8e3a','#c8a03a':'#9a7828','#b8642e':'#8a4620'})[c];
  const W=wings((a,o,s)=>{leaf(a,s,5,5,-1.25,8,2.2,LF[1]);leaf(a,s,8,6.6,-1.1,9,2.4,LF[0]);ln2(a,s,[2.5,4.6],[11,8.4],'#5a3e28');ln2(a,s,[2.5,5.4],[11,9.2],'#6a4a30');leaf(o,s,11,8.6,-1.15,12,2.6,LF[2]);leaf(o,s,12.4,9,-.72,14,2.8,LF[1]);leaf(o,s,13.4,9.6,-.26,14.5,2.8,LF[3]);leaf(o,s,13,10.4,.24,13,2.4,LF[4]);ln2(o,s,[11,8.8],[16,10],'#5a3e28');put(o,s*11,10,0,'#6a4a30');put(o,s*11,11,0,'#e8e0c0');});
  mk('bat_thorn','Leafwing',24,[P('body',b,[0,3,0]),...an,P('eyes',ey,[0,7,5],'body',{noise:0,alt:eyR}),...wp(W,[2.5,5],[11,8.8]),...tl],'Bat of Thornwood Hollow · half bat, half moth, grown out of an acorn. Its wings are real leaves, and its tail is a vine with a bud',[[0,7,7,'#d8ff5a',12,3]]);}yield;
 // Crystal Hollows: four glass wings around a floating gem
 {const C=['#5a3ab8','#7a5ae0','#a88aff','#d0c0ff','#8ae8ff'],b=V(-6,-7,-6,6,16,7),ey=V(-5,2,2,5,8,8),eyR=V(-5,2,2,5,8,8),sh=[];
  for(let y=-6;y<=9;y++){const R=y>3?5.9*(1-(y-3)/7.5):5.9*(1-(3-y)/10);for(let z=-6;z<=6;z++)for(let x=-6;x<=6;x++){const m=Math.max(Math.abs(x)*.9+Math.abs(z)*.5,Math.abs(z));if(m>R)continue;const a=Math.floor((Math.atan2(z,x)+PI)/1.0472);put(b,x,y,z,m>R-.7&&Math.abs((Math.atan2(z,x)+PI)/1.0472-Math.round((Math.atan2(z,x)+PI)/1.0472))<.12?'#f0e8ff':C[(a+(y>3?1:0))%4]);}}
  for(const [x,z,L,dx] of [[0,-1,6,0],[-2,-1,5,-.35],[2,-1,5,.35]])for(let q=0;q<=L;q+=.5)for(const i of q<L-2?[0,.8]:[0])put(b,x+dx*q+i,7+q,z-q*.2,q>L-1?'#ffffff':C[4],q>L-2?1:0);
  for(const [v,c] of [[ey,'#8af4ff'],[eyR,'#ff4a6a']]){for(let x=-3;x<=3;x++)for(let y=3;y<=6;y++)if(Math.abs(x)*.55+Math.abs(y-4.5)<2){const z=Math.abs(x)>2?5:6;put(v,x,y,z,Math.abs(x)<1?'#ffffff':c,1);}}
  for(const s of [-1,1]){horn(b,[s*1.6,0,4],[s*2,-2,5.4],[s*1.2,-4.4,5],.8,.45,'#f0e8ff');}
  const pane=(v,s,PO,c)=>{const cx=PO.reduce((a,p)=>a+p[0],0)/PO.length,cy=PO.reduce((a,p)=>a+p[1],0)/PO.length;poly(v,s,PO,(x,y)=>{const a=Math.atan2(y-cy,x-cx);return [C[(Math.floor((a+PI)*1.3)+c)%5]];});for(let i=0;i<PO.length;i++)ln2(v,s,PO[i],PO[(i+1)%PO.length],'#f0fbff',1);ln2(v,s,PO[0],PO[2],'#d0c0ff');};
  const up=[],mkW=(n,s,y0,Pa,c)=>{const v=V(Math.min(0,s*30),-16,-2,Math.max(0,s*30),22,2);pane(v,s,Pa,c);up.push(P(n,v,[s*3,y0,0],'body',{noise:0}));};
  for(const [n,s] of [['l',-1],['r',1]]){mkW('w'+n,s,5,[[3.5,5],[12,13],[27,16],[21,8],[11,4]],1);mkW('v'+n,s,2,[[3.5,2],[10,2.5],[20,-1],[17,-7],[8,-3]],3);}
  for(let k=0;k<4;k++){const v=V(-3,-22,-3,3,-6,3),y=-9-k*3.4,r=1.7-k*.3;for(let q=-2;q<=2;q+=.5)for(let i=-r;i<=r;i+=.6)for(let j=-r;j<=r;j+=.6)if(Math.abs(i)+Math.abs(j)+Math.abs(q)*.8<=r+.3)put(v,i,y+q,j,i>0?C[4]:C[2],k>1?1:0);sh.push(P('s'+k,v,[0,y,0],'body',{noise:0}));}
  mk('bat_crystal','Prism bat',24,[P('body',b,[0,3,0]),P('eyes',ey,[0,4.5,4],'body',{noise:0,alt:eyR}),...up,...sh],'Bat of the Crystal Hollows · a living gem with four glass wings, a crown for ears and one long eye. The shards of its tail float behind it',[[0,5,6,'#8af4ff',16,1]]);}yield;
 // Windy Dunes: a mummified tomb guardian with a jackal skull
 {const BA=(x,y,z)=>(y+Math.floor((x+z)*.35)+40)%3===0?'#a8925e':hx(x,y,z)%6===0?'#d0bc88':'#e4d4a4',GO=(x,y,z)=>hx(x,y,z)%3?'#e8b83a':'#ffd862',b=V(-7,-7,-7,7,10,8),h=V(-7,3,-4,7,28,14),hj=V(-4,2,1,4,7,14),ey=V(-5,6,2,5,12,9),eyR=V(-5,6,2,5,12,9),st=[];
  el(b,0,1,-.6,3.8,5.4,3.4,BA);for(let k=0;k<3;k++)for(let i=0;i<26;i++){const a=i/26*6.283,r=4.2+k*.7;put(b,cs(a)*r,5.4-k*.8,sn(a)*r*.9,(i>>1)%3===k%3?'#2ab8b0':GO(i,k,1));}el(b,0,1.6,3,1.5,1.5,1,'#2ab8b0');put(b,0,1.6,4,'#8affee',1);for(const s of [-1,1]){for(let k=0;k<4;k++)put(b,s*(1.5+k),1.8+k*.35,3,GO(k,s,2));horn(b,[s*1.8,-3.6,0],[s*2,-5.6,1],[s*1.4,-6,3],.7,.5,BONE);}
  el(h,0,8.6,1,3.6,3.2,3.6,BONE);horn(h,[0,8,4],[0,7.4,8],[0,6.8,11],2.1,1.1,BONE);put(h,0,8,12,'#2a1c18');put(h,-1,7,12,'#2a1c18');for(const s of [-1,1]){for(const [x,y] of [[2,9],[3,9],[2,10],[3,10]])put(h,s*x,y,4,'#1c1210');put(h,s*3.4,9,3,'#1c1210');for(const z of [6,8,10,11])put(h,s*(z>9?1:2),5.6,z,'#fffaf0');put(h,s*1.4,5,10.6,'#fffaf0');
   for(let k=0;k<=15;k++){const t=k/15,w=2.9*Math.sin(Math.min(1,.35+t*.7)*PI)**.7*(1-t*.35)+.3,cx=s*(3+t*5.2);for(let d=-w;d<=w;d+=.7){put(h,cx+d,10.5+k,-1,k%4===0?GO(d,k,3):k>12?'#2a2230':'#4a3a40');if(Math.abs(d)<w-.9&&k<13)put(h,cx+d,10.5+k,0,'#c88a5a');}}}for(let x=-3;x<=3;x++)put(h,x,11,3,BA(x,11,2));
  horn(hj,[0,5.6,2],[0,4.4,7],[0,4.4,10],1.5,.8,BONE);for(const s of [-1,1])for(const z of [5,7,9])put(hj,s,5.6,z,'#fffaf0');
  for(const [v,c] of [[ey,'#5affe8'],[eyR,'#ff5a3a']])for(const s of [-1,1]){put(v,s*2.4,9.4,4.6,c,1);put(v,s*3,9.4,4.6,c,1);put(v,s*2.4,10,4.6,c,1);}
  for(let k=0;k<3;k++){const v=V(-5,-22,-9,5,0,2),x=(k-1)*2.4;for(let q=0;q<13-k*2;q++)for(const d of [0,1])if(hx(k,q,d)%9)put(v,x+d+sn(q*.5+k)*.7,-2-q,-3-q*.12,q%4===3?'#a8925e':'#e4d4a4');st.push(P('s'+k,v,[x,-2,-3],'body'));}
  const W=wings((a,o,s)=>{const S0=[2.5,4.5],E0=[11,9.5],M=(x,y)=>hx(x>>1,y>>1,s+3)%9===0?null:[hx(x,y,1)%5?'#6a3a34':'#7e4a40'];poly(a,s,[S0,E0,[11,2],[9,3],[7,-1],[5,1],[3.4,-3],[2,0]],M);ln2(a,s,S0,E0,'#e6dcc4');ln2(a,s,[2.5,5.4],[11,10.4],'#c8b898');for(let k=0;k<3;k++)put(a,s*(5+k*2),6.4+k*1.1,1,'#e4d4a4');
   const T=[[26,13],[24,2],[18,-7],[12,-9]];poly(o,s,[[10.5,10],T[0],[21,7],T[1],[18.6,1],T[2],[14,-1.4],T[3],[10.5,2]],M);for(const t of T){ln2(o,s,E0,t,'#e6dcc4');put(o,s*t[0],t[1],0,'#ffd862',1);put(o,s*(t[0]-.8),t[1]-(t[1]>5?.3:-.9),0,'#e8b83a');}el(o,s*11,10,0,1.4,1.4,1.2,GO);for(let k=1;k<4;k++)put(o,s*11,11+k,0,k>2?'#ffd862':'#e8b83a');});
  mk('bat_dunes','Tomb bat',28,[P('body',b,[0,3,0]),P('head',h,[0,7,0],'body'),P('jaw',hj,[0,5.6,2],'head'),P('eyes',ey,[0,9,4],'head',{noise:0,alt:eyR}),...wp(W,[2.5,5],[11,9.5]),...st],'Bat of the Windy Dunes · a mummified tomb guardian with a jackal skull, a gold collar and wings of bare bone. Its bandages trail behind it',[[0,10,7,'#5affe8',14,3]]);}yield;

 /* ===== spiky burrs (they roll round [0,7,0]) ===== */
 const CY=7;
 // Glowroot Mine: a ball of mining scrap with bear-trap jaws and a lamp for an eye
 {const IR=(x,y,z)=>{const h=hx(x,y,z)%100;return h<14?'#8a4a2a':h<22?'#a85a30':h<60?'#5a5862':'#4a4852';},b=V(-13,-6,-13,13,20,13),j=V(-8,-1,1,8,8,13),f=V(-9,-2,-7,9,5,7);
  for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const r=Math.hypot(x,y,z);if(r>6.7)continue;if(z>2&&y<0&&y>-5&&Math.abs(x)<5){if(z<4)put(b,x,CY+y,z,'#1a1214');continue;}const pl=(Math.floor((Math.atan2(z,x)+PI)/1.0472)+(y>1?1:0))%2,sm=Math.abs(y-1.5)<.6||Math.abs(((Math.atan2(z,x)+PI)/1.0472)%1-.5)>.45;put(b,x,CY+y,z,r>5.8&&sm?'#2e2c36':r>5.8&&(x*7+y*5+z*3+99)%17===0?'#b8b4bc':pl?IR(x,y,z):(hx(x,y,z)%7?'#6a4a34':'#7a5a3e'));}
  // nails and spikes, a pickaxe head and a cog stuck in it
  for(let i=0;i<22;i++){const u=1-2*(i+.5)/22,a=i*2.4,r=Math.sqrt(1-u*u),d=[cs(a)*r,u,sn(a)*r];if(d[2]>.55&&Math.abs(d[0])<.75&&d[1]<.75)continue;const L=9+hx(i,2)%3;for(let q=5.6;q<=L;q+=.5)put(b,d[0]*q,CY+d[1]*q,d[2]*q,q>L-.9?'#e8e4ec':'#8a8690');if(i%3===0)for(const o of [-1,1]){put(b,d[0]*L+(Math.abs(d[0])>.7?0:o),CY+d[1]*L+(Math.abs(d[0])>.7?o:0),d[2]*L,'#b8b4bc');}}
  horn(b,[-9,14.6,-2],[0,12.6,-1],[9,13,0],.8,.8,(x,y,z,t)=>Math.abs(t-.5)<.1?'#6a4a34':t<.12||t>.88?'#e8e4ec':'#7a7884');for(let i=0;i<40;i++){const a=i/40*6.283,t=Math.floor(i/2.5)%2?4.4:3.4;for(let q=1.6;q<=t;q+=.6)put(b,7.2+(q<2?.6:0),CY+cs(a)*q,-1.5+sn(a)*q,q>3?'#e0a040':'#b87a30');}
  // lamp eye behind a grate
  el(b,0,CY+3.4,5.4,2.6,2.5,1.9,(x,y,z,q)=>z>5?['#ffd050',1]:'#2e2c36');for(const x of [-3,3])box(b,x,CY+1,5,x,CY+5,6,'#2e2c36');put(b,0,CY+3,7.4,'#fff6c0',1);put(b,0,CY+4,7.4,'#2e2c36');put(b,0,CY+2,7.4,'#2e2c36');
  for(let x=-4;x<=4;x+=2){put(b,x,CY-1,6.6-Math.abs(x)*.3,'#e8e4ec');put(b,x,CY-2,6.6-Math.abs(x)*.3,'#b8b4bc');}
  for(let a=0;a<=20;a++){const w=a/20*PI,x=cs(w)*5.8,z=2+sn(w)*6;for(const y of [2,3])put(j,x,y,z,y===2?'#2e2c36':IR(a,y,3));if(a%2===0)for(let k=0;k<2+(a%4===0?1:0);k++)put(j,x*.97,4+k,z,k>1?'#ffffff':'#c8c4cc');}
  for(const s of [-1,1])for(const z of [-3,3])for(let i=0;i<14;i++){const a=i/14*6.283;for(const q of [2.2,1.2])put(f,s*4.6,1.4+cs(a)*q,z+sn(a)*q,q>2?'#4a4852':(i%4?'#7a4a34':'#2e2c36'));put(f,s*4.6,1.4,z,'#b8b4bc');put(f,s*3.6,1.4,z,'#2e2c36');}
  mk('burr_mine','Scrap burr',19,[P('body',b,[0,CY,0]),P('jaw',j,[0,3,1],'body'),P('feet',f)],'Spiky Burr of the Glowroot Mine · rusty plates, nails, a cog and half a pickaxe, rolled into one bad-tempered ball. Bear-trap jaws, a lamp for an eye, minecart wheels for feet',[[0,10,9,'#ffc050',18,0]]);}yield;
 // Thornwood: a knot of thorn vines that opens like a flytrap
 {const VI=(x,y,z,w)=>['#3a5a2a','#4a7034','#5f8a40'][w??hx(x,y,z)%3],lo=V(-13,-5,-13,13,12,13),up=V(-13,3,-13,13,21,13),f=V(-13,-2,-13,13,7,13),tg=V(-3,3,-2,3,9,14);
  const ball=(v,sg)=>{for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const r=Math.hypot(x,y,z);if(r>6.9||(sg>0?y<0:y>=0))continue;const la=Math.atan2(y,Math.hypot(x,z)),lo2=Math.atan2(z,x),w1=((lo2*2.2+la*2.6)%1+1)%1,w2=((lo2*2.2-la*2.6)%1+1)%1;
    if(r<5.4){if(r>4.2)put(v,x,CY+y,z,z>-1||r>5?(hx(x,y,z)%4?'#c83a5a':'#e05a74'):'#7a1e38');continue;}const on=w1<.55||w2<.5;if(!on){put(v,x*.9,CY+y*.9,z*.9,'#24381c');continue;}put(v,x,CY+y,z,Math.abs(w1-.27)<.1||Math.abs(w2-.25)<.1?'#7aa84e':VI(x,y,z));}
   for(let i=0;i<26;i++){const u=1-2*(i+.5)/26,a=i*2.4,r=Math.sqrt(1-u*u),d=[cs(a)*r,u,sn(a)*r];if((sg>0?d[1]<.12:d[1]>-.12)||d[2]>.72&&Math.abs(d[1])<.4)continue;const L=8.6+hx(i,3)%2;for(let q=6.4;q<=L;q+=.5)put(v,d[0]*q,CY+d[1]*q+(q-6.4)*.35,d[2]*q,q>L-1?'#f0e0a0':'#8a5a34');}
   // long curved teeth along the lip
   for(let i=0;i<13;i++){const a=.12+i/12*2.9;const x=cs(a)*6.6,z=sn(a)*6.6;if(sg>0&&i%2)continue;if(sg<0&&!(i%2))continue;for(let k=0;k<4;k++)put(v,x*(1+k*.05),CY-sg*k*.9+(sg>0?0:-.6),z*(1+k*.05),k>2?'#ffffff':'#e8e0b0');}};
  ball(lo,-1);ball(up,1);for(const s of [-1,1]){el(up,s*3.6,CY+4.4,5,1.7,1.5,1.5,'#1c2a14');put(up,s*3.4,CY+4.4,6.6,'#ffd84a',1);put(up,s*4.4,CY+4.6,6,'#ffd84a',1);horn(up,[s*2.4,CY+6.6,3],[s*4,CY+7,4.6],[s*6.4,CY+6,4],.8,.6,'#3a5a2a');}
  for(let i=0;i<5;i++){const a=i*1.257;for(let q=1;q<=3;q++)for(let d=-1;d<=1;d++)if(q<3||!d)put(up,cs(a)*q-sn(a)*d*.8,CY+7.4+(q>2?.8:0),-1+sn(a)*q+cs(a)*d*.8,q>2?'#ffc0dc':'#ff7ab0');}put(up,0,CY+8,-1,'#ffe48a',1);
  horn(tg,[0,5.4,0],[0,6,6],[0,5,10],1.1,.8,'#ff8aa8');put(tg,0,5,11,'#ffc0d0');put(tg,0,6,11,'#d8ff5a',1);
  for(let i=0;i<6;i++){const a=i*1.047+.5;horn(f,[cs(a)*4,3.4,sn(a)*4],[cs(a)*8,5.4,sn(a)*8],[cs(a)*9.6,-.4,sn(a)*9.6],1.4,.6,(x,y,z,t)=>t>.8?'#a8844a':hx(x,y,z)%3?'#6a4a30':'#7a5a38');}
  mk('burr_thorn','Snapburr',19,[P('body',lo,[0,CY,0]),P('lid',up,[0,CY,-5.6],'body'),P('tongue',tg,[0,5.4,0],'body'),P('feet',f)],'Spiky Burr of Thornwood Hollow · a knot of thorn vines that opens into a flytrap. It walks on roots and snaps shut before it rolls',[[0,11,8,'#ffd84a',14,1]]);}yield;
 // Windy Dunes: a barrel cactus with arms and a hollow face
 {const RB=(x,y,z)=>{const a=Math.atan2(z,x),k=((a+PI)/6.283*12)%1;return k<.2?'#2f6a4a':k<.45?'#4a9a5a':k<.7?'#5fb068':'#3f8650';},b=V(-13,-6,-13,13,21,13),f=V(-9,-2,-8,9,5,9),ar=[];
  for(let z=-8;z<=8;z++)for(let y=-7;y<=7;y++)for(let x=-8;x<=8;x++){const a=Math.atan2(z,x),R=6.6*Math.sqrt(Math.max(0,1-(y/7.2)**2))*(1+cs(a*12)*.07)+.3;if(Math.hypot(x,z)>R)continue;
   const ey=z>2&&Math.hypot((Math.abs(x)-3)/1.9,(y-1.6-(3-Math.abs(x))*.4)/1.7)<1,mo=z>2&&y<=-1&&y>=-4&&Math.abs(x)<=4.6-Math.max(0,-2-y)*.7&&!((x+9)%3===0&&(y===-1))&&!((x+10)%3===0&&y<=-3),no=0;if(ey||mo||no){if(z<=4)put(b,x,CY+y,z,ey?(z===4&&y===2||y===1?'#ffb03a':'#3a1c10'):(z>=3?(y<-2?'#e8742a':'#7a2e14'):'#3a1c10'),ey&&(y===2||y===1)||mo&&y<-2?1:0);continue;}put(b,x,CY+y,z,RB(x,y,z));}
  for(let i=0;i<12;i++){const a=(i+.55)/12*6.283-PI;for(let k=-2;k<=2;k++){const y=k*2.6,R=6.8*Math.sqrt(Math.max(0,1-(y/7.4)**2));if(sn(a)>.45&&Math.abs(cs(a))<.85&&k>-2&&k<2)continue;for(let q=0;q<=2.6;q+=.6)put(b,cs(a)*(R+q),CY+y+(k*.35)*q,sn(a)*(R+q),q>1.6?'#ffffff':'#e8d8a0');}}
  for(const [r,n,y,c] of [[3.4,9,7.4,'#ff5a8a'],[2.2,7,8.6,'#ff8ab0'],[1,4,9.4,'#ffe0a0']])for(let i=0;i<n;i++){const a=i/n*6.283;put(b,cs(a)*r,CY+y,sn(a)*r,c);put(b,cs(a)*r*.7,CY+y,sn(a)*r*.7,c);if(r>3)put(b,cs(a)*4.2,CY+y+1,sn(a)*4.2,'#ffc0d4');}el(b,0,CY+9.4,0,1,1,1,'#ffd84a',1);
  for(const [n,s,H] of [['L',-1,6],['R',1,4]]){const a=V(-16,2,-4,16,21,5);horn(a,[s*5.6,7.5,0],[s*11.4,6.4,0],[s*11,9+H,.6],2,1.8,(x,y,z)=>(x+z+40)%3===0?'#2f6a4a':'#4a9a5a');el(a,s*11,9.6+H,.6,2.2,1.7,2.2,'#5fb068');for(let i=0;i<8;i++){const w=i*.785,y=8+i%3*2.2;put(a,s*11+cs(w)*2.7,y+1,.6+sn(w)*2.7,'#e8d8a0');put(a,s*11+cs(w)*3.5,y+1,.6+sn(w)*3.5,'#ffffff');}if(s<0){put(a,s*11,12+H,.6,'#ff5a8a');put(a,s*11+1,11.6+H,.6,'#ff8ab0');put(a,s*11-1,11.6+H,.6,'#ff8ab0');}ar.push(P('a'+n,a,[s*5.6,7.5,0],'body'));}
  for(const s of [-1,1]){el(f,s*3.4,1.2,1,2.2,1.6,3,(x,y,z)=>hx(x,y,z)%3?'#8a6a44':'#a07e54');for(const d of [-1.4,0,1.4])horn(f,[s*3.4+d,1,3],[s*3.4+d*1.4,1,5],[s*3.4+d*1.7,0,6.4],.8,.45,'#8a6a44');}
  mk('burr_dunes','Cactus burr',20,[P('body',b,[0,CY,0]),...ar,P('feet',f)],'Spiky Burr of the Windy Dunes · a barrel cactus with a hollow, ember-lit face, two thick arms and a flower crown. It tucks in its arms and rolls',[[0,8,8,'#ff9a3a',18,0]]);}yield;
};

/* ---------- poses (kind 'mobv'): the base movement keeps the timing of the original enemy ---------- */
window.VAR_POSE=(inst,S,t,a,m)=>{const id=m.id,b=id.split('_')[0],w=id.split('_')[1],ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},hurt=sn((t%1)*PI);
 if(b==='slime'){let y=0,sq=1,rx=0,lag=0,air=0;const D=a==='Move'?1:1.4,p=(t%D)/D;
  if(a==='Idle')sq=1+sn(t*4)*.05;
  else if(a==='Move'||a==='Attack'){const H=a==='Move'?10:(w==='mine'?18:12);if(p<.25)sq=1-ez(p/.25)*.26;else if(p<.75){const q=(p-.25)/.5;y=sn(q*PI)*H;air=sn(q*PI);sq=1.15-q*.18;lag=cs(q*PI);if(a==='Attack'&&w==='mine')rx=q*PI*2;}else sq=1-sn((p-.75)/.25*PI)*.22;}
  else{sq=1-hurt*.28;y=hurt*2;inst.tint=[1,1,1,hurt*.7];}
  const iv=1/Math.sqrt(sq),atk=a==='Attack',hit=atk?ez((p-.3)/.1)*(1-ez((p-.6)/.15)):0;
  if(w==='crystal'||w==='dunes'){sq=1+(sq-1)*.35;}const i2=1/Math.sqrt(sq);S('root',[rx,0,a==='Idle'?sn(t*2.3)*.03:0],[0,atk&&w!=='mine'?y*.5:y,atk?sn(p*PI)*6:a==='Hurt'?-hurt*2:0],[i2,sq,i2]);
  if(w==='mine'){S('cap',[sn(t*2.1)*.05+lag*.12-.07,0,sn(t*1.7)*.06],[0,3-lag*1.6-(1-sq)*3,0],[1+(1-sq)*.5,1-(1-sq)*.3,1+(1-sq)*.5]);S('lamp',[sn(t*3)*.22,0,sn(t*2.3)*.18]);}
  else if(w==='thorn'){for(const [i,s] of [[0,-1],[1,1]])S('e'+i,[lag*.4+sn(t*1.9+i*1.3)*.12,0,s*(sn(t*2.3+i)*.1+(1-sq)*.9)],[0,(sq-1)*4,0]);S('pad',[lag*.18+sn(t*1.6)*.03,sn(t*.7)*.12,sn(t*2)*.04],[0,-lag*1.2,0]);S('tail',[sn(t*3)*.08-lag*.35,sn(t*(a==='Move'?9:3.4))*.45,0]);const br=Math.max(0,sn(t*2.2));S('sac',[0,0,0],[0,0,br*.8],[.8+br*.45,.7+br*.6,.8+br*.45]);S('tongue',[sn(t*20)*.04*hit,0,0],[0,0,-3*(1-hit)],[.9,.9,Math.max(.05,hit)]);}
  else if(w==='crystal'){const o=a==='Idle'?.16+Math.max(0,sn(t*1.3))*.34:a==='Hurt'?.02:atk?(p<.3?.2+ez(p/.3)*.75:p<.36?.95-ez((p-.3)/.06)*.95:.0+ez((p-.6)/.4)*.2):.18+air*.32;S('lid',[-o,0,0]);S('goo',[sn(t*1.1)*.05,sn(t*.8)*.22,0],[0,o*2.2-1.2,o*1.5],[1,.9+o*.22,1]);}
  else if(w==='dunes'){const pk=a==='Idle'?Math.max(0,sn(t*.8))**3:0;S('head',[lag*.14+hit*.35,sn(t*.9)*.3*(a==='Idle'?1:.3),sn(t*1.6)*.06],[0,2-pk*6-lag*1.4+(a==='Hurt'?-hurt*5:0),0],[1,1+lag*.1,1]);for(const [n,s] of [['L',-1],['R',1]])S('a'+n,[a==='Move'?(p<.25?-.9*ez(p/.25):p<.75?.5-(p-.25):.0):atk?-1.9*ez(p/.28)*(1-hit)+hit*.5:sn(t*1.8+s)*.12,0,s*(.1+sn(t*1.6+s)*.08+air*.3)]);}
  else{S('goo',[0,0,0],[0,-y*.0,0],[1+(1-sq)*.5,1,1+(1-sq)*.5]);S('body',[a==='Move'?lag*-.14:sn(t*1.4)*.03,atk?ez((p-.25)/.5)*PI*2:0,sn(t*1.9)*.04],[0,sn(t*2.4)*.35,0]);S('jaw',[a==='Idle'?Math.max(0,sn(t*1.2))**4*.35:.1+air*.4,0,0]);}
  return;}
 if(b==='bat'){const fl=a==='Attack'?18:a==='Move'?14:10,ph=t*fl,u=sn(ph),v=sn(ph-.95);let tr=[0,11+sn(t*3)*1.5,0],r=[0,0,0],tuck=0,red=0;
  if(a==='Move'){tr=[sn(t*1.2)*8,11+sn(t*2.4)*2,cs(t*1.2)*4];r=[.12,cs(t*1.2)*.6,-cs(t*1.2)*.3];}
  if(a==='Attack'){const p=(t%1.6)/1.6;red=1;if(p<.4){const q=ez(p/.4);tr=[0,11+q*6,-q*4];r=[-.4*q,0,0];}else if(p<.6){const q=ez((p-.4)/.2);tr=[0,17-q*13,-4+q*14];r=[.8*q-.4*(1-q),0,0];tuck=sn(q*PI);}else{const q=ez((p-.6)/.4);tr=[0,4+q*7,10-q*10];r=[.8*(1-q),0,0];}}
  if(a==='Hurt'){r=[-hurt,0,hurt*.5];tr=[0,11-hurt*3,-hurt*3];inst.tint=[1,1,1,hurt*.7];}
  tr[1]+=-u*1.1;S('root',r,tr);const A=.62*(1-tuck*.7);
  if(w==='crystal'){for(const [n,s] of [['l',-1],['r',1]]){S('w'+n,[0,s*tuck*.9,s*(sn(t*fl*1.5)*.42+.12)]);S('v'+n,[0,s*tuck*.9,s*(-sn(t*fl*1.5-.6)*.42-.05)]);}for(let i=0;i<4;i++)S('s'+i,[0,t*(1.5+i*.4),0],[sn(t*2.6-i*.7)*(.5+i*.5),sn(t*3-i)*.4,-(a==='Move'?1.2:.2)*i+(a==='Attack'?-tuck*i*1.4:0)]);if(red)inst.alt={eyes:1};return;}
  for(const [n,s] of [['l',-1],['r',1]]){S('w'+n,[cs(ph)*.12,s*tuck*1,s*(u*A+.08)]);S('w'+n+'2',[cs(ph-.9)*.1,s*(tuck*.7+Math.max(0,cs(ph))*.4),s*(v*A*.85-(cs(ph)>0?cs(ph)*.3:0))]);}
  if(w==='mine'){for(const [i,s] of [[0,-1],[1,1]])S('e'+i,[-.1+sn(t*2.1+i*2)*.14+(red?.45:0)+tuck*.6,s*-sn(t*1.3+i)*.25,s*-sn(t*1.7+i)*.1]);const q=1+Math.max(0,sn(t*7))*.14;S('nose',[0,0,0],[0,0,0],[q,q,1]);if(red)inst.alt={nose:1};}
  if(w==='thorn'){for(const [i,s] of [[0,-1],[1,1]])S('n'+i,[sn(t*2.4+i)*.16+tuck*.8,0,s*sn(t*1.8+i)*.12]);for(let i=0;i<3;i++)S('t'+i,[(a==='Move'?.35:.16)+sn(t*3-i*.8)*.16+tuck*.3,0,sn(t*2.2-i*.9)*.16]);if(red)inst.alt={eyes:1};}
  if(w==='dunes'){S('head',[sn(t*1.8)*.06-r[0]*.6,sn(t*.9)*.35*(a==='Idle'?1:.3),sn(t*1.3)*.1]);S('jaw',[a==='Attack'?.25+tuck*.45:Math.max(0,sn(t*2.1))**4*.4,0,0]);for(let i=0;i<3;i++)S('s'+i,[(a==='Move'?.7:.25)+sn(t*3.4-i)*.2+tuck*.5,0,sn(t*2.5+i*1.7)*.16]);if(red)inst.alt={eyes:1};}
  return;}
 // burrs
 const roll=a==='Move'||a==='Attack';if(roll){const sp=a==='Attack'?14:6,p=a==='Attack'?(t%1.6)/1.6:0;S('body',[t*sp,0,0],[0,-.4,a==='Attack'?sn(p*PI*2)*8:0]);S('feet',[0,0,0],[0,0,0],[0,0,0]);S('jaw',[0,0,0]);S('lid',[0,0,0]);S('tongue',[0,0,0],[0,0,0],[0,0,0]);for(const [n,s] of [['L',-1],['R',1]])S('a'+n,[0,0,0],[-s*4.4,-1,0],[.7,.7,.7]);return;}
 const hu=a==='Hurt'?hurt:0,bob=Math.abs(sn(t*2));S('body',[-hu*.4+sn(t*1.4)*.04,sn(t*.7)*.2*(1-hu),sn(t*2)*.07],[0,1.6+bob*.5+hu*2,-hu*2]);if(hu)inst.tint=[1,1,1,hu*.7];
 if(w==='mine'){const c=t%2.4,o=c<1.5?ez(c/1.3)*.55:c<1.58?.55*(1-ez((c-1.5)/.08)):0;S('jaw',[o+hu*.4,0,0]);S('feet',[0,0,0]);}
 else if(w==='thorn'){const c=t%2.8,o=c<1.7?ez(c/1.4)*.62:c<1.78?.62*(1-ez((c-1.7)/.08)):0;S('lid',[-o-hu*.3,0,0]);S('tongue',[-.1+sn(t*5)*.12,sn(t*3.1)*.3,0],[0,0,-3+o*8],[1,1,.35+o]);S('feet',[0,sn(t*1.1)*.08,0]);}
 else{for(const [n,s] of [['L',-1],['R',1]])S('a'+n,[sn(t*2+s)*.15-hu*.8,0,s*(sn(t*1.6+s*.7)*.12+hu*.5)]);S('feet',[0,0,0]);}
};
})();
