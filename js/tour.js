/* ===================================================================================================
   World Tour — one long handcrafted voxel strip through every biome: the six worlds and four future
   ones (Volcano Forge, Sky Islands, Sunken Reef, Haunted Grove). The camera flies along it behind the
   title / start card. momo.js runs buildTourG(api) during the loading screen, calls TOUR.step() while
   the game sits on the start card, draws TOUR.list, and asks TOUR_POSE() to animate the tour creatures.
   =================================================================================================== */
(function(){
const h1=(a,b=0,c=0)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296;};
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const n2=(x,z,s=0)=>{const xi=Math.floor(x),zi=Math.floor(z),fx=sm(x-xi),fz=sm(z-zi),a=h1(xi,zi,s),b=h1(xi+1,zi,s),c=h1(xi,zi+1,s),d=h1(xi+1,zi+1,s);return a+(b-a)*fx+(c-a)*fz+(a-b-c+d)*fx*fz;};
const pick=(arr,k)=>arr[Math.floor(k*arr.length)%arr.length];

/* ---------- biomes: height, colours, light and sky ---------- */
// light: sd sun direction, sc sun colour, sk sky ambient, gd ground bounce, li local-light strength, glw glow strength
const L=(sd,sc,sk,gd,li,glw)=>({sd,sc,sk,gd,li,glw});
const BIO=[
 {n:'Petal Meadow',bg:['#86cfff','#ffe1ef'],light:L([-.45,.82,.5],[1.02,.92,.78],[.62,.66,.82],[.46,.38,.34],.45,.85),pt:'petal'},
 {n:'Glowroot Mine',bg:['#2a2040','#0e0a16'],light:L([.4,.8,-.45],[.66,.6,.86],[.44,.38,.6],[.2,.16,.24],1.1,1.0),pt:'mote'},
 {n:'Thornwood Hollow',bg:['#3a2a5c','#ffb070'],light:L([-.7,.55,.3],[1.08,.74,.52],[.56,.46,.72],[.42,.3,.34],.7,1),pt:'firefly'},
 {n:'Crystal Hollows',bg:['#2a1f5a','#0d0a26'],light:L([.3,.8,-.5],[.62,.56,.86],[.42,.37,.62],[.16,.12,.24],.75,.82),pt:'spark'},
 {n:'Windy Dunes',bg:['#ffd89a','#c87a44'],light:L([-.6,.7,.4],[1.12,.9,.66],[.7,.6,.6],[.6,.44,.3],.4,.85),pt:'sand'},
 {n:'Frostbite Peaks',bg:['#a8d0f4','#eef6ff'],light:L([-.55,.62,.45],[.86,.8,.78],[.5,.57,.74],[.4,.44,.54],.45,.85),pt:'snow'},
 {n:'Volcano Forge',future:1,bg:['#3a1a1a','#ff7a3a'],light:L([-.5,.6,.4],[1.12,.66,.46],[.52,.36,.38],[.42,.24,.18],.8,1.0),pt:'ember'},
 {n:'Sky Islands',future:1,bg:['#5ab0ff','#e6f6ff'],light:L([-.4,.85,.4],[1.06,1,.92],[.66,.74,.92],[.6,.62,.7],.4,.85),pt:'cloud'},
 {n:'Sunken Reef',future:1,bg:['#1a6a8a','#02182a'],light:L([-.35,.75,.4],[.6,.72,.78],[.26,.44,.56],[.12,.24,.3],.7,.85),pt:'bubble'},
 {n:'Haunted Grove',future:1,bg:['#2a1e3e','#6a4a7a'],light:L([-.5,.6,-.35],[.78,.72,.92],[.42,.38,.56],[.2,.17,.24],.9,.95),pt:'fog'}];
const NB=BIO.length;

/* ---------- the tour world: a real block world (same 6-voxel blocks, trees and rock roughening as the levels) ---------- */
/* ---------- Firefly: the camera of the world tour and of the flyover before a world ----------
   It flies like an insect: it darts to a new spot, overshoots a little, hovers and looks round, darts on, now and then with a loop.
   The caller says where the flight has got to (`at`: the anchor on the path and the direction dx,dz) and gives `floor(x,z)` (ground height)
   and `spots()` (things worth a look, [x,y,z,size]). `rate` tells the caller how fast to move the anchor on: slow while hovering, fast while darting. */
const calmer=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){return false;}};
window.Firefly=function(o){const F=this,r=Math.random,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));let side=r()<.5?-1:1,n=0;
 F.p=null;F.v=[0,0,0];F.yaw=null;F.pit=.3;F.vy=F.vp=0;F.roll=0;F.rate=1;F.k=5;F.z=.85;F.g=null;F.mode='dart';F.left=0;F.off=[0,34,-30];F.look=[0,.3];F.t=r()*50;F.wild=1;F.seen=[];F.log={dart:0,hover:0,loop:0};
 const next=()=>{n++;const w=F.wild;if(F.mode==='dart'){F.mode='hover';F.left=.22+r()*.5;F.spot=null;
    // hover: look at something nearby, or glance to one side
    const S=(o.spots?o.spots():[]).filter(q=>{const d=Math.hypot(q[0]-F.p[0],q[2]-F.p[2]);return d>28+q[3]&&d<150&&!F.seen.includes(q)&&Math.abs(wrap(Math.atan2(q[0]-F.p[0],q[2]-F.p[2])-F.head))<1.25;});
    if(S.length&&w>.5&&r()<.8){F.spot=S.reduce((a,b)=>Math.hypot(a[0]-F.p[0],a[2]-F.p[2])<Math.hypot(b[0]-F.p[0],b[2]-F.p[2])?a:b);F.seen.push(F.spot);if(F.seen.length>12)F.seen.shift();F.left+=.4;}
    else F.look=[(r()-.5)*1.1*w,.24+r()*.22];}
  else if(F.mode==='hover'&&w>.5&&n>3&&r()<.2){F.mode='loop';F.left=1.25;F.la=Math.atan2(F.off[0],F.off[2]);F.lr=20+r()*8;F.ld=r()<.5?-1:1;F.lc=[F.off[0]-Math.sin(F.la)*F.lr,F.off[1],F.off[2]-Math.cos(F.la)*F.lr];}
  else{F.mode='dart';F.left=.5+r()*.5;F.spot=null;side=r()<.75?-side:side;const low=r()<.55;F.off=[side*(low?4+r()*12:16+r()*(o.wide||30))*w,(low?15+r()*10:32+r()*26)*w+50*(1-w),-46+r()*52*w-30*(1-w)];F.look=[-F.off[0]*.012,(low?.12:.34)+r()*.1+.15*(1-w)];}
  F.log[F.mode]++;};
 // at: {x,y,z,dx,dz} with dx,dz = unit direction of travel
 F.step=(dt,at)=>{const near=F.p&&o.spots?o.spots().filter(q=>Math.hypot(q[0]-F.p[0],q[2]-F.p[2])<q[3]+75):[];
  // over the ground and over every creature or building in the way
  const floor=(x,z)=>{let h=o.floor(x,z);for(const q of near){const d=Math.hypot(q[0]-x,q[2]-z)-q[3]*.8;if(d<14)h=Math.max(h,q[1]+q[3]*(d<4?1:1-(d-4)/10)-(d<4?0:(d-4)*2));}return h;};F.head=Math.atan2(at.dx,at.dz);let left=Math.min(dt,.12);while(left>1e-4){const d=Math.min(left,1/90);left-=d;F.t+=d;F.left-=d;if(F.p&&F.left<=0)next();
   let ox=F.off[0],oy=F.off[1],oz=F.off[2];if(F.mode==='loop'){const a=F.la+F.ld*(1-F.left/1.25)*6.283;ox=F.lc[0]+Math.sin(a)*F.lr;oz=F.lc[2]+Math.cos(a)*F.lr;oy=F.lc[1]+Math.sin((1-F.left/1.25)*6.283)*9;}
   // wings never stand still: a small, quick wobble
   const w=F.wild,q=F.t;ox+=(Math.sin(q*3.1)*1.5+Math.sin(q*7.3)*.45)*w;oy+=(Math.sin(q*4.3+1)*1.3+Math.sin(q*9.1)*.35)*w;
      // nothing starts or stops at once: the goal glides over to its new place and the pull of the wings changes gradually
   if(!F.g)F.g=[ox,oy,oz];for(const [i,q] of [[0,ox],[1,oy],[2,oz]])F.g[i]+=(q-F.g[i])*Math.min(1,d*7);
   F.k+=((F.mode==='dart'?6.4:F.mode==='loop'?6.6:4.2)-F.k)*Math.min(1,d*3.5);F.z+=((F.mode==='dart'?.74:.95)-F.z)*Math.min(1,d*3.5);const k=F.k,z=F.z,sp=2*k*z,kk=.45+.55*w;[ox,oy,oz]=F.g;let gx=at.x+at.dz*ox+at.dx*oz,gz=at.z-at.dx*ox+at.dz*oz,gy=at.y+oy;if(!F.p){F.p=[gx,gy,gz];F.yaw=F.head;}const av=o.vel?o.vel():[0,0,0];
   // keep clear of the ground, looking a moment ahead
   const f=Math.max(floor(F.p[0],F.p[2]),floor(F.p[0]+F.v[0]*.22,F.p[2]+F.v[2]*.22),floor(F.p[0]+F.v[0]*.45,F.p[2]+F.v[2]*.45),floor(F.p[0]+F.v[0]*.7,F.p[2]+F.v[2]*.7),floor(F.p[0]+F.v[0]*.95,F.p[2]+F.v[2]*.95)-6);F.fl=F.fl==null?f:F.fl+(f-F.fl)*Math.min(1,d*(f>F.fl?11:2));gy=Math.max(gy,F.fl+13);
   const G=[gx,gy,gz],v0=[...F.v];for(let i=0;i<3;i++){F.v[i]+=((G[i]-F.p[i])*k*k*kk*kk-(F.v[i]-av[i])*sp*kk)*d;F.p[i]+=F.v[i]*d;}
   const hard=o.floor(F.p[0],F.p[2])+9;if(F.p[1]<hard){const u=hard-F.p[1];F.v[1]+=(u*70-Math.min(0,F.v[1])*9)*d;if(u>6.5){F.p[1]+=(u-6.5)*Math.min(1,d*30);}}
   // where it looks
   let ty=F.head+F.look[0],tp=F.look[1];if(F.spot){const S=F.spot,dx=S[0]-F.p[0],dz=S[2]-F.p[2];ty=F.head+cl(wrap(Math.atan2(dx,dz)-F.head),-1.15,1.15);tp=cl(Math.atan2(F.p[1]-S[1],Math.hypot(dx,dz)),-.1,.7);}
   else if(F.mode==='dart'){const sv=Math.hypot(F.v[0]-av[0]*.4,F.v[2]-av[2]*.4);if(sv>40)ty=F.head+cl(wrap(Math.atan2(F.v[0],F.v[2])-F.head),-.6,.6)*.8*w;tp+=cl(-F.v[1]*.0022,-.12,.2);}
   const ky=F.spot?4.6:4.2;F.vy=cl(F.vy+(wrap(ty-F.yaw)*ky*ky-F.vy*2*ky*.85)*d,-2.7,2.7);F.yaw=wrap(F.yaw+F.vy*d);F.vp+=((tp-F.pit)*25-F.vp*8.5)*d;F.pit+=F.vp*d;
   // lean into turns
   const lat=((F.v[0]-v0[0])*Math.cos(F.yaw)-(F.v[2]-v0[2])*Math.sin(F.yaw))/d,rt=cl(lat*.00055+F.vy*.07,-.3,.3)*w;F.roll+=(rt-F.roll)*Math.min(1,d*6);
   const rr=1+w*(F.mode==='hover'?-(o.keep??.7):F.mode==='loop'?-.3:o.rush??.95);F.rr=(F.rr??1)+(rr-(F.rr??1))*Math.min(1,d*4);F.rate+=(F.rr-F.rate)*Math.min(1,d*4);}};
 // hands the view to the game camera
 F.view=(cam,D=90)=>{const c=Math.cos(F.pit);cam.tgt[0]=F.p[0]+Math.sin(F.yaw)*c*D;cam.tgt[1]=F.p[1]-Math.sin(F.pit)*D;cam.tgt[2]=F.p[2]+Math.cos(F.yaw)*c*D;cam.dist=D;cam.pitch=F.pit;cam.yaw=wrap(F.yaw+Math.PI);cam.roll=F.roll;cam.fov=o.fov||.95;cam.auto=false;};
 if(calmer())F.wild=.3;const cap=F.wild;F.tame=(w,dt)=>{F.wild+=(Math.min(cap,w)-F.wild)*Math.min(1,dt*1.5);};};

const BS=6,W=50,SEG=50,LEN=NB*SEG,LH=25,CB=10,BL=8,SPEED=46,OSEG=72;   // block size, width, blocks per biome, length, height, chunk size, blend rows, camera speed; OSEG: layout units per biome
const pathX=z=>W/2+Math.sin(z/15.3)*4.6+Math.sin(z/6.5)*1.3;
const T={ready:false,on:false,list:[],props:[],mobs:[],t:1.4,z:0,BIO,LEN:LEN*BS,fade:1,ty:null,lock:-1,tilesReady:false,job:null,chunks:[]};
window.TOUR=T;
// landmarks and creatures: offsets from the path and positions along the biome in layout units (72 per biome); o.r = flat building ground (blocks)
function layout(){const props=[],mobs=[],FL={t_house1:4,t_house2:4,t_smithy:4.5,t_well:2.5,t_hut:4,portal:4,portal2:4,portal3:4,portal4:4,sungate:4,frostgate:4,f_lodge:5,f_cabin:4,tent:3,tr_forge:4.5,tr_ruin:4};
 const at=(b,off,dz)=>{const z=b*SEG+dz*SEG/OSEG;return [pathX(z)+off*.68,z];};
 const prop=(b,id,off,dz,ry=0,o={})=>{const [x,z]=at(b,off,dz);props.push({id,b,x,z,ry,fr:o.drift||o.oy?0:FL[id]||1.6,...o});},mob=(b,id,off,dz,o={})=>{const [x,z]=at(b,off,dz);mobs.push({id,b,x,z,fr:o.boss?4.5:0,...o});},H=Math.PI/2;
 for(const [k,id,dz] of [[0,'t_house1',15],[1,'t_well',22],[2,'t_smithy',33],[3,'t_house2',36],[5,'t_house1',54]])prop(0,id,k%2?12:-12,dz,k%2?-H:H);
 prop(0,'flag',5,36);prop(0,'portal',0,66);for(let k=0;k<4;k++)mob(0,k%2?'slime':'burr',k%2?5:-6,20+k*12,{patrol:4});mob(0,'v_elder',4,28,{patrol:3,anim:'Walk'});mob(0,'queen',-17,52,{boss:1});
 for(let k=0;k<8;k++)prop(1,k%2?'gmush':'p_torch',k%2?-6:6,10+k*7);prop(1,'cart',0,30);prop(1,'portal2',0,66);for(let k=0;k<4;k++)mob(1,k%2?'bat':'beetle',k%2?0:4,14+k*13,{patrol:4,fly:k%2?14:0});mob(1,'matri',13,50,{boss:1});
 prop(2,'t_hut',12,24,-H);prop(2,'t_hut',-13,48,H);for(let k=0;k<6;k++)prop(2,'firefly',k%2?7:-7,12+k*9,0,{oy:16});prop(2,'portal3',0,66);for(let k=0;k<3;k++)mob(2,k===1?'owl':'puppet',k%2?1:-1,16+k*15,{patrol:2,fly:k===1?12:0});mob(2,'wyrm',15,40,{boss:1,y:-6,pool:1});
 prop(3,'cpil',8,20);prop(3,'cboul',-7,34);prop(3,'chest_epic_crystal',6,44,-H);prop(3,'portal4',0,66);for(let k=0;k<3;k++)mob(3,k===1?'shardback':'shard',k%2?6:-5,16+k*14,{patrol:4});mob(3,'titan1',-17,50,{boss:1});
 prop(4,'tent',9,16,-H);prop(4,'tent',-10,21,H);prop(4,'obel',7,34);prop(4,'sungate',0,62);for(let k=0;k<4;k++)mob(4,k%2?'beetle':'scorp',k%2?-6:6,14+k*12,{patrol:4});mob(4,'djinn1',15,44,{boss:1,y:4});
 prop(5,'f_lodge',13,17,-H);prop(5,'f_cabin',-12,23,H);prop(5,'snowman',6,22,-1);prop(5,'f_sled',5,27);for(let k=0;k<3;k++)prop(5,'beacon',k%2?7:-7,31+k*10,0,{anim:'Lit',lit:1});prop(5,'brazier',-5,13);prop(5,'frostgate',0,63);for(let k=0;k<4;k++)mob(5,k%2?'icebat':'yeti',k%2?0:6,14+k*11,{patrol:4,fly:k%2?16:0});mob(5,'rimefang',-16,46,{boss:1,s:.8});
 prop(6,'tr_forge',12,20,-H);prop(6,'tr_forge',-12,57,H);prop(6,'brazier',5,28);prop(6,'brazier',-5,46);for(let k=0;k<4;k++)mob(6,'tr_imp',k%2?5:-5,14+k*13,{patrol:3});
 prop(7,'tr_airship',-20,30,0,{ay:126,drift:1});prop(7,'tr_airship',18,56,Math.PI,{ay:112,drift:1});for(let k=0;k<3;k++)mob(7,'tr_ray',k%2?-10:10,18+k*16,{patrol:8,ay:88});
 prop(8,'tr_ruin',12,32,-H);prop(8,'tr_coral',-7,14);prop(8,'tr_coral',7,50);prop(8,'chest_rare',-5,36,H);for(let k=0;k<5;k++)mob(8,'tr_jelly',k%2?-7:7,12+k*12,{patrol:3,fly:26+k*6});
 for(let k=0;k<10;k++){const sd=k%2?1:-1;prop(9,'tr_grave',sd*(6+k%3),14+(k>>1)*9,sd>0?-H:H);}prop(9,'tr_ruin',-13,58,H);for(let k=0;k<6;k++)mob(9,'tr_wisp',k%2?-6:6,10+k*10,{patrol:4,fly:16});for(let k=0;k<2;k++)mob(9,'tr_ghost',k?8:-8,28+k*20,{patrol:4,fly:14});
 return {props,mobs};}
// surface of each biome: h = height in blocks (the path is at PH), t = top block, m = the layer under it, k = core. Block numbers are the levels' own; 40+ belong to the future worlds.
const PH=5,rise=(d,a,k)=>Math.max(0,d-a)*k;
const CEL=[
 (x,z,d)=>({h:PH+(d>3?Math.min(1,(d-2)/6)*(n2(x/7.5,z/7.5)*4.6+n2(x/3.2,z/3.2,14)*1.3-1.6):0)+rise(d,14,.16),t:1,m:2,k:3}),
 (x,z,d)=>d<6.5?{h:PH+(d>4&&h1(x,z,3)<.12?1:0),t:13,m:14,k:14}:{h:PH+Math.min(1,(d-6)/3)*(3+n2(x/4,z/4,5)*7),t:14,m:14,k:14},
 (x,z,d)=>{const h=2.6+n2(x/5,z/5)*4.2+rise(d,13,.3);return d>12&&n2(x/3,z/3,7)>.7?{h:h+2.5,t:16,m:16,k:3}:{h:h,t:19,m:3,k:3,wl:PH};},
 (x,z,d)=>d<8?{h:PH+(d>4?n2(x/5,z/5)*1.7:0),t:n2(x/3,z/3,8)>.8?24:22,m:21,k:21}:{h:PH+1+rise(d,8,.55)*(.6+n2(x/4,z/4,9)*1.2),t:h1(x,z,6)<.05?23:21,m:21,k:21},
 (x,z,d)=>({h:PH+(d>3?(Math.sin((z*.9+x*.5)/4.2)+1)*.9+n2(x/6,z/6)*1.4-.5:0)+rise(d,12,.3),t:25,m:25,k:26}),
 (x,z,d)=>{const h=PH+(d>3?n2(x/6,z/6)*2.2-.4:0)+rise(d,8,.6)*(.4+n2(x/5,z/5,4)*1.1);return {h,t:33,m:34,k:34};},
 (x,z,d)=>({h:PH+(d>3?n2(x/5,z/5)*2.6-.4:0)+rise(d,11,.35),t:n2(x/2.5,z/2.5,3)>.74?41:40,m:40,k:40}),
 ()=>null,
 (x,z,d)=>({h:PH+(d>3?n2(x/5,z/5)*2.4-.6:0)+rise(d,12,.4),t:n2(x/4,z/4,8)>.7?43:42,m:42,k:43}),
 (x,z,d)=>({h:PH+(d>3?Math.min(1,(d-2)/6)*(n2(x/6.5,z/6.5)*4.8+n2(x/3,z/3,14)*1.4-1.7):0)+rise(d,14,.18),t:44,m:45,k:3})];
const THEMES=['meadow','mine','thorn','crystal','dunes','frost','forge','meadow','reef','haunt'],PATHT=[4,13,5,24,27,36,47,5,29,49];
function buildWorld(ST){const GR=ST.GR,set=(x,y,z,t)=>{if(x>=0&&z>=0&&y>=0&&x<W&&y<LH&&z<LEN)GR[x+y*W+z*W*LH]=t;},at=(x,y,z)=>x<0||z<0||y<0||x>=W||y>=LH||z>=LEN?0:GR[x+y*W+z*W*LH];
 const {props,mobs}=layout(),flats=[...props,...mobs].filter(p=>p.fr&&p.b!==7);
 const col=(x,z,h,t,m,k)=>{h=Math.max(1,Math.min(LH-2,h));for(let y=0;y<h;y++)set(x,y,z,y===h-1?t:y>=h-3?m:k);return h;};
 for(let z=0;z<LEN;z++){const b=Math.min(NB-1,Math.floor(z/SEG)),u=z-b*SEG,w=b>0&&u<BL?sm((u+.5)/BL):1,pb=Math.max(0,b-1),px=pathX(z+.5);
  for(let x=0;x<W;x++){const d=Math.abs(x+.5-px),bb=h1(x,z,77)<w?b:pb,c=CEL[bb](x,z,Math.min(21,d));if(!c)continue;const o=w<1?CEL[bb===b?pb:b](x,z,Math.min(21,d)):null;
   let h=o?c.h*(bb===b?w:1-w)+o.h*(bb===b?1-w:w):c.h,fl=0,pool=0;for(const f of flats){const dd=Math.hypot(x+.5-f.x,z+.5-f.z);if(dd<f.fr){fl=1;if(f.pool)pool=1;}else if(dd<f.fr+3)h=Math.min(h,PH+(dd-f.fr)*1.4+1);}
   if(d<4)h=Math.min(h,PH+1);h=Math.round(h);if(fl)h=PH;if(pool)h=PH-2;
   if(d<1.9+n2(x*.9,z*.9,2)*.7){const pt=PATHT[bb];if(pt===5){col(x,z,PH-2,19,3,3);for(let y=PH-2;y<PH;y++)set(x,y,z,9);if(d<1.8)set(x,PH,z,5);}else col(x,z,PH,bb===4&&h1(x,z,8)<.35?25:pt,c.m,c.k);continue;}
   const wl=c.wl&&(!fl||pool)?c.wl:0;h=col(x,z,c.t===23?h+1+Math.floor(h1(x,z,7)*2):h,fl&&c.t===16?19:c.t,c.m,c.k);if(wl)for(let y=h;y<wl;y++)set(x,y,z,9);}}
 const top=(x,z)=>{x=Math.floor(x);z=Math.floor(z);for(let y=LH-1;y>=0;y--){const t=at(x,y,z);if(t&&t!==48)return y+1;}return 0;};
 const free=(x,z,r)=>Math.abs(x+.5-pathX(z+.5))>r&&!flats.some(f=>Math.hypot(x+.5-f.x,z+.5-f.z)<f.fr+1.5),tree=(x,z,k)=>ST.TREES.push([x*BS+3,top(x,z)*BS,z*BS+3,k]);
 // trees and plants, the levels' own kinds (negative numbers; -50 and below are drawn by TOUR_TREE)
 for(let b=0;b<NB;b++)for(let z=b*SEG+(b?4:0);z<(b+1)*SEG;z++)for(let x=1;x<W-1;x++){const q=h1(x,z,b+41),wet=at(x,top(x,z)-1,z)===9;if(b===7||!free(x,z,3.6))continue;const d=Math.abs(x+.5-pathX(z+.5));
  if(b===0){if(q<.022&&d>5)tree(x,z,Math.floor(h1(x,z,5)*8));else if(q<.034)tree(x,z,-1);}
  else if(b===1){if(q<(d<7?.03:.05))tree(x,z,q<.012?-3:d<7?-2:-4);}
  else if(b===2){if(wet){if(q<.03)tree(x,z,-11);}else if(q<.02&&d>6)tree(x,z,-10);else if(q<.05)tree(x,z,-12);else if(q<.066&&d>5)tree(x,z,Math.floor(h1(x,z,5)*4));}
  else if(b===3){if(q<.012&&d>6)tree(x,z,-21);else if(q<.045)tree(x,z,-20);else if(q<.07)tree(x,z,-22);}
  else if(b===4){if(q<.014)tree(x,z,-30);else if(q<.02&&d>5)tree(x,z,-31);else if(q<.026)tree(x,z,-32);else if(q<.032)tree(x,z,-33);}
  else if(b===5){if(q<.05&&d>4.5)tree(x,z,-40);else if(q<.058)tree(x,z,-41);else if(q<.065)tree(x,z,-42);else if(q<.07)tree(x,z,-43);else if(q<.08)tree(x,z,-44);}
  else if(b===6){if(q<.022)tree(x,z,-53);else if(q<.03)tree(x,z,-55);}
  else if(b===8){if(q<.035)tree(x,z,-51);else if(q<.075)tree(x,z,-52);}
  else if(b===9){if(q<.028&&d>4.5)tree(x,z,-50);else if(q<.055)tree(x,z,-54);}}
 // mine: rails along the path; thornwood: lily pads; frost: a frozen pond; dunes: sandstone mesas
 for(let q=SEG*BS+30;q<2*SEG*BS;q++){const z=q/BS,cx=pathX(z)*BS;for(const sd of [-1.6,1.6])ST.RAILS.push([cx+sd,PH*BS,q,'#b8bcc8']);if(q%5===0)for(let k=-3;k<=3;k++)ST.RAILS.push([cx+k,PH*BS-1,q,'#7a4a24']);}
 for(let k=0;k<70;k++){const z=2*SEG+BL+h1(k,1,60)*(SEG-BL-2),x=2+h1(k,2,60)*(W-4),R=1+h1(k,3,60)*.8;let ok=1;for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(at(Math.floor(x+dx),PH-1,Math.floor(z+dz))!==9||at(Math.floor(x+dx),PH,Math.floor(z+dz)))ok=0;if(!ok||ST.LILY.some(l=>Math.hypot(l[0]-x,l[1]-z)<l[2]+R+.6))continue;ST.LILY.push([x,z,R]);for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const X=Math.floor(x+dx),Z=Math.floor(z+dz);if(Math.hypot(X+.5-x,Z+.5-z)<R+.75&&at(X,PH-1,Z)===9)set(X,PH-1,Z,17);}}
 {const zc=5*SEG+37,xc=pathX(zc)+10;for(let z=-6;z<=6;z++)for(let x=-7;x<=7;x++){const X=Math.floor(xc+x),Z=zc+z,r=Math.hypot(x*.85,z)+n2(X/2,Z/2,3)*1.4;if(r>6.4)continue;for(let y=PH;y<LH;y++)set(X,y,Z,0);col(X,Z,PH,r>5.2?36:35,34,34);}ST.TREES=ST.TREES.filter(t=>Math.hypot(t[0]/BS-xc,t[2]/BS-zc)>8);}
 for(const [sd,dz,R] of [[-1,33,5],[1,14,4],[1,42,4.5]]){const zc=4*SEG+dz,xc=pathX(zc)+sd*17;for(let z=-6;z<=6;z++)for(let x=-6;x<=6;x++){const X=Math.floor(xc+x),Z=zc+z,r=Math.hypot(x,z)+n2(X/2,Z/2,8)*2;if(r>R+1||X<1||X>=W-1)continue;const y0=top(X,Z),H=PH+7+Math.round(n2(X/3,Z/3,9)*3)-(r>R?4:0);for(let y=y0-1;y<H;y++)set(X,y,Z,26);}ST.TREES=ST.TREES.filter(t=>Math.hypot(t[0]/BS-xc,t[2]/BS-zc)>R+2.5);}
 // volcano forge: a volcano with a lava crater and streams, and a lava river beside the path
 {const b0=6*SEG,zc=b0+27,xc=pathX(zc)+15.5;ST.TREES=ST.TREES.filter(t=>Math.hypot(t[0]/BS-xc,t[2]/BS-zc)>12);
  for(let z=-13;z<=13;z++)for(let x=-13;x<=13;x++){const X=Math.floor(xc+x),Z=zc+z;if(X<0||X>=W||Math.abs(X+.5-pathX(Z+.5))<4)continue;const r=Math.hypot(x,z),a=Math.atan2(z,x),H=Math.round(PH+15-r*1.25+n2(X/2,Z/2)*1.8);if(H<=PH||r>12.5)continue;if(r<2.6){for(let y=0;y<PH+10;y++)set(X,y,Z,40);set(X,PH+10,Z,15);continue;}
   const s=Math.abs(Math.sin(a*1.5+.7+Math.sin(r*.7)*.25))<.13&&r<11;for(let y=0;y<H;y++)set(X,y,Z,s&&y>=H-3?50:y===H-1&&h1(X,Z,4)<.12?41:40);}
  for(let z=b0+BL;z<b0+SEG-3;z++){const lx=pathX(z+.5)-8-Math.sin(z/5)*2.4;for(let x=Math.floor(lx-1.6);x<=lx+1.6;x++){if(x<0||flats.some(f=>Math.hypot(x+.5-f.x,z+.5-f.z)<f.fr))continue;for(let y=PH-2;y<LH;y++)set(x,y,z,0);set(x,PH-2,z,15);}}
  ST.TREES=ST.TREES.filter(t=>{const X=t[0]/BS|0,Z=t[2]/BS|0;return Z<b0||Z>=b0+SEG||![15,50].includes(at(X,top(X,Z)-1,Z));});}
 // sky islands: grassy rocks over a sea of clouds, rope bridges between them, waterfalls off their rims
 {const b0=7*SEG,isl=[];for(let k=0;k<5;k++)isl.push([pathX(b0+7+k*9.2)+(k%2?-2.5:2.5)*h1(k,1,9),b0+7+k*9.2,4.6+h1(k,2,9)*1.6,k===0||k===4?PH+3:PH+6+Math.round(h1(k,3,9)*2)]);
  const side=[[8,b0+14,3.6,16],[W-8,b0+20,4,14],[7,b0+33,4.2,11],[W-9,b0+40,3.4,17],[13,b0+44,2.6,19],[W-16,b0+10,2.4,19]];
  for(let z=b0;z<b0+SEG;z++)for(let x=0;x<W;x++){const c=n2(x/5,z/5,12)+n2(x/2.2,z/2.2,13)*.3;if(at(x,0,z)&&z<b0+BL)continue;const t=c>.5?Math.round((c-.5)*7):0;for(let y=0;y<=t;y++)set(x,y,z,46);}
  for(const [xc,zc,r,H] of [...isl,...side])for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){const X=Math.floor(xc+x),Z=Math.floor(zc+z),q=(Math.hypot(X+.5-xc,Z+.5-zc)+n2(X/2,Z/2,5)*1.2)/(r+.6);if(q>1||X<0||X>=W||Z>=b0+SEG)continue;const off=Math.abs(X+.5-pathX(Z+.5))>2.2?1:0,H2=H+(off&&q<.85?Math.round(n2(X/2.6,Z/2.6,21)*2.4-.7):0),D=2+Math.round((1-q*q)*5+h1(X,Z,6));for(let y=H-D;y<H2;y++)set(X,y,Z,y===H2-1?1:y>=H2-2?2:3);
   if(q<.8&&Math.abs(X+.5-pathX(Z+.5))>2.4){const s=h1(X,Z,15);if(s<.13)ST.TREES.push([X*BS+3,H2*BS,Z*BS+3,s<.07?Math.floor(s*110):-1]);}}
  const nodes=[[pathX(b0-1),b0-1,0,PH],...isl,[pathX(b0+SEG+1),b0+SEG+1,0,PH]];T.sky=nodes;
  for(let i=0;i<nodes.length-1;i++){const a=nodes[i],c=nodes[i+1],n=Math.ceil((c[1]-a[1])*2);for(let k=0;k<=n;k++){const t=k/n,z=Math.floor(a[1]+(c[1]-a[1])*t),xm=a[0]+(c[0]-a[0])*t,y=Math.round(a[3]+(c[3]-a[3])*t-Math.sin(t*Math.PI)*.9)-1;for(let x=Math.floor(xm-1);x<=Math.floor(xm+1);x++){let solid=0;for(let q=y-1;q<=y+2;q++)if([1,2,3,5].includes(at(x,q,z)))solid=1;if(!solid&&z>=b0)set(x,y,z,5);}}}
  for(const [xc,zc,r,H] of [isl[1],isl[2],isl[3],side[1],side[2]]){const sd=xc<W/2?-1:1;for(let q=1;q<9;q++){const X=Math.floor(xc-sd*q),Z=Math.floor(zc);if(at(X,H-1,Z)!==1){for(const Z2 of [Z,Z+1]){if(at(X,H-1,Z2))continue;set(X+sd,H-1,Z2,at(X+sd,H-1,Z2)?9:0);for(let y=H-1;y>1;y--)if(!at(X,y,Z2))set(X,y,Z2,48);}break;}}}}
 ST.top=top;ST.props=props;ST.mobs=mobs;}
// blocks of the future worlds, drawn voxel by voxel like blockVox does for the levels'
window.TOUR_BLOCK=(v,bx,by,bz,t,x0,y0,z0,E)=>{const {put,hx,sn,water}=E,open=!E.gget(bx,by+1,bz);
 if(t===48){const WT=water();for(let f=0;f<3;f++){const w=WT?WT[f]:v;for(let y=0;y<6;y++)for(let z=0;z<6;z++)for(let x=1;x<5;x++){if(x>1&&x<4)continue;const q=hx(Math.floor((y0+y+f*2)/2),z0+z,x)%100;put(w,x0+x,y0+y,z0+z,q<18?'#ffffff':q<55?'#8ad4ff':'#5ab4fa',q<18?1:0);}if(!WT)break;}return;}
 for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100;let c,g=0;
  if(t===40||t===41){const b=(((Y*.5+sn(X*.16+Z*.1)*1.5)|0)%3+3)%3;c=h<5?'#6a6068':h<9?'#1a1619':['#3a343a','#2e292f','#453d42'][b];if(t===41){const cr=Math.min(Math.abs(sn(X*.47+Z*.21+Y*.3)),Math.abs(sn(Z*.43-X*.19+Y*.2+1)));if(cr<.1){c=h<40?'#ffb03a':'#ff6a1a';g=1;}else if(cr<.2)c='#6a2a1a';}else if(open&&y===5&&h<30)c='#575057';}
  else if(t===42){const rip=sn(X*.5+Z*.24+sn(Z*.11)*2);c=y<5?(h<40?'#cbb684':'#bca674'):h<2?'#ffffff':h<5?'#ff9ab0':rip>.6?'#e8d6a0':rip<-.6?'#c4ac78':'#d6c28e';}
  else if(t===43){c=h<5?'#ff8aa8':open&&y>=4&&h<55?(h<30?'#3f9a7c':'#56b492'):(((Y*.5+sn(X*.13+Z*.1))|0)&1)?'#4a7484':'#406676';if(h===77){c='#7affe8';g=1;}}
  else if(t===44){const e=x===0||x===5||z===0||z===5,dr=hx(X,Z,7)%3+1;if(y>=4||(e&&y>=5-dr))c=h<10?'#a4ba78':h<24?'#5c7448':h<28?'#8a68a0':['#74905a','#7e9a5e'][hx(bx>>1,bz>>1,5)&1];else c=h<14?'#2a2230':h<18?'#d8d0c0':h<45?'#463a4a':'#3c3140';}
  else if(t===50){const q=sn(X*.5+Z*.37+Y*.8)+sn(Z*.6-X*.28+Y*.5);c=h<6?'#fff3a0':q>.7?'#ffb03a':q>-.5?'#ff7a1a':q>-1.2?'#e8500e':'#8a2a10';g=q>-1.2?1:0;}
  else if(t===45)c=h<12?'#2a2230':h<15?'#d8d0c0':h<45?'#463a4a':'#3c3140';
  else if(t===46){c=open&&y>=4?(h<70?'#ffffff':'#f0f8ff'):h<50?'#e2f0fc':'#d2e6f8';}
  else if(t===49){const st=sn(X*.9+sn(Z*.35)*2)*sn(Z*.8+sn(X*.3)*2);c=y<5?(h<45?'#463a4a':'#3c3140'):Math.abs(st)<.13?'#3a3040':h<8?'#6a7a58':h<40?'#8a8098':'#7a7088';}
  else c=y<5?(h<30?'#2e292f':'#3a343a'):h<8?'#8a7e78':h<30?'#5a504e':h<32?'#ff8a3a':'#6a5f5a';
  if(t===46&&open&&y===5){const n=(a,b)=>E.gget(bx+a,by,bz+b)===46;if((x===0&&!n(-1,0))||(x===5&&!n(1,0))||(z===0&&!n(0,-1))||(z===5&&!n(0,1)))continue;}
  put(v,X,Y,Z,c,g);}
 if(open){const q=hx(bx,bz,33)%100,px=x0+1+hx(bx,bz,5)%4,pz=z0+1+hx(bz,bx,6)%4,T2=y0+6;
  if(t===44){if(q<26){const n=1+hx(px,pz)%3;for(let k=0;k<n;k++)put(v,px,T2+k,pz,k===n-1?'#b4c484':'#6e8a54');put(v,px+1,T2,pz,'#6e8a54');}else if(q<32){put(v,px,T2,pz,'#e8dcc8');put(v,px,T2+1,pz,'#b06aff',1);}else if(q<36){put(v,px,T2,pz,'#e8e0d0');put(v,px+1,T2,pz,'#d8d0c0');}}
  else if(t===40){if(q<10){E.box(v,px,T2,pz,px+1,T2,pz,'#575057');put(v,px,T2+1,pz,'#6a6068');}else if(q<14)put(v,px,T2,pz,'#ff8a3a',1);}
  else if(t===42){if(q<8){put(v,px,T2,pz,'#ff7a5a');for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(v,px+a,T2,pz+b,'#ff9a7a');}else if(q<14){put(v,px,T2,pz,'#fff0e0');put(v,px+1,T2,pz,'#ffc8d8');put(v,px,T2+1,pz,'#ffd8e4');}else if(q<30){const n=2+hx(px,pz)%3;for(let k=0;k<n;k++)put(v,px+(k&1),T2+k,pz,k===n-1?'#8ae08a':'#3f9a5a');}}
}};
// plants and rocks of the future worlds, same scale as treeVox
window.TOUR_TREE=(v,x,y,z,k,E)=>{const {put,hx,ball}=E;
 if(k===-50){// dead, twisted tree with roots, hollow and hanging moss
  const H=20+hx(x,z,1)%12,tc=(a,b,c)=>hx(a,b,c)%5?(hx(a,b,c)%2?'#3a3038':'#463a44'):'#241c22';let tx=x,tz=z;for(let q=0;q<H;q++){tx=x+Math.round(Math.sin(q*.28+x)*1.6);tz=z+Math.round(Math.cos(q*.23+z)*1.4);const r=q<4?2:q<H*.6?1:0;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(Math.abs(dx)+Math.abs(dz)<=r+.5)put(v,tx+dx,y+q,tz+dz,tc(tx+dx,q,tz+dz));
   if(q>6&&q%3===0){const a=hx(x,q,z)%628/100,L=4+hx(z,q,x)%6;for(let i=1;i<=L;i++){const px=Math.round(tx+Math.cos(a)*i),py=y+q+Math.round(i*.55),pz=Math.round(tz+Math.sin(a)*i);put(v,px,py,pz,tc(px,py,pz));if(i>L-3){put(v,px,py+1,pz,'#463a44');}if(i===L-1)for(let m=1;m<3+hx(q,x,z)%5;m++)put(v,px,py-m,pz,m%2?'#6a7a5a':'#586848');}}}
  for(let i=0;i<5;i++){const a=i*1.26+x;for(let q=2;q<6;q++)put(v,x+Math.cos(a)*q,y+(q<4?1:0),z+Math.sin(a)*q,'#3a3038');}if(hx(x,z,8)%3===0){put(v,x,y+7,z-2,'#ffb050',1);put(v,x+1,y+7,z-2,'#ffb050',1);}return;}
 if(k===-51){// coral: branching, tube or brain
  const kind=hx(x,z,3)%3,P=[['#c83a62','#ff6a8a','#ffb0c0'],['#d8702a','#ffa84a','#ffe0a0'],['#7a3ad0','#b06aff','#e0c0ff'],['#1a9a90','#4ad8c8','#c0fff4']][hx(x,z,4)%4];
  if(kind===0)for(let i=0;i<7;i++){let a=i*.9+x,px=x,pz=z;const H=7+hx(x,i,z)%9;for(let q=0;q<H;q++){px+=Math.cos(a)*.42;pz+=Math.sin(a)*.42;if(q%4===3)a+=(hx(i,q,x)%100)/50-1;const c=q>H-3?P[2]:q%3?P[1]:P[0];put(v,px,y+q,pz,c,q>H-3?1:0);put(v,px+1,y+q,pz,c,q>H-3?1:0);}}
  else if(kind===1)for(let i=0;i<6;i++){const px=x+hx(x,i,1)%7-3,pz=z+hx(z,i,2)%7-3,H=4+hx(i,x,z)%9;for(let q=0;q<H;q++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz&&q>H-3)continue;if(Math.abs(dx)+Math.abs(dz)>1)continue;put(v,px+dx,y+q,pz+dz,q===H-1?P[2]:(q+dx)%3?P[1]:P[0],q===H-1?1:0);}}
  else{const R=4+hx(x,z,6)%2;for(let dy=0;dy<=R;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dz*dz+dy*dy*1.5<=R*R+1)put(v,x+dx,y+dy,z+dz,Math.sin(dx*1.3+Math.sin(dz*.9)*1.6+dy)>.1?P[1]:P[0]);}return;}
 if(k===-52){for(let i=0;i<3;i++){const px=x+hx(x,i,z)%5-2,pz=z+hx(z,i,x)%5-2,H=16+hx(i,x,z)%26;for(let q=0;q<H;q++){const sx=Math.round(Math.sin(q*.22+i+x)*1.6);put(v,px+sx,y+q,pz,q%3?'#2f7a48':'#3a8e54');if(q%3===1&&q>2){const s=q%2?1:-1;for(let l=1;l<=3;l++)put(v,px+sx+s*l,y+q+(l>1?1:0),pz,l===3?'#8ad87a':'#4aa85e');}}put(v,px+Math.round(Math.sin(H*.22+i+x)*1.6),y+H,pz,'#c8ff9a',1);}return;}
 if(k===-53){for(let i=0;i<5;i++){const a=i*1.3+z,ox=i?Math.round(Math.cos(a)*3):0,oz=i?Math.round(Math.sin(a)*3):0,H=i?4+hx(x,i,z)%7:10+hx(x,z,2)%12,hot=hx(i,x,z)%3===0;for(let q=0;q<H;q++){const r=q<H*.4?1.5:q<H*.75?1:0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(Math.abs(dx)+Math.abs(dz)<=r){const h=hx(x+ox+dx,q,z+oz+dz)%100,e=hot&&(q+dx*2+dz)%7===0;put(v,x+ox+dx,y+q,z+oz+dz,e?'#ff7a1a':h<12?'#6a6068':h<50?'#3a343a':'#2a252a',e?1:0);}}}return;}
 if(k===-55){const R=3;for(let dy=0;dy<=2;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++){const r=Math.hypot(dx,dz);if(r>R-dy*.6+.3)continue;const in2=r<1.5;if(in2&&dy===2)continue;put(v,x+dx,y+dy,z+dz,in2?'#ffb03a':(dx+dz+dy)%3?'#3a343a':'#4a4248',in2?1:0);}return;}
 for(let i=0;i<4;i++){const px=x+hx(x,i,1)%7-3,pz=z+hx(z,i,2)%7-3,H=2+hx(i,x,z)%5,c=[['#6a3ab8','#c890ff'],['#1a8a8a','#7af0d8']][hx(x,z,4)%2],R=i?1:2;for(let q=0;q<H;q++)put(v,px,y+q,pz,'#d8d0c0');for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++){if(Math.abs(dx)+Math.abs(dz)>R+(R>1?1:0))continue;const rim=Math.abs(dx)===R||Math.abs(dz)===R;put(v,px+dx,y+H,pz+dz,rim?c[1]:c[0],rim?1:0);if(!rim)put(v,px+dx,y+H+1,pz+dz,hx(px+dx,H,pz+dz)%4?c[0]:'#ffffff');}}};

/* ---------- loading: grid first, then chunks stream in around the camera ---------- */
window.buildTourG=function*(A){const ST=T.ST={W,LEN,LH,GR:new Uint8Array(W*LH*LEN),FALL:new Uint8Array(W*LEN),TREES:[],RAILS:[],LILY:[],theme:'meadow'};T.A=A;buildWorld(ST);yield;
 T.Q=[];for(let z=0;z<LEN;z+=CB)for(let x=0;x<W;x+=CB)T.Q.push({bx:x,bz:z,cx:(x+CB/2)*BS,cz:(z+CB/2)*BS,built:false,th:THEMES[Math.floor(z/SEG)]});T.tilesReady=true;yield;};
window.tourModelsG=function*(A){T.MODELS=A.MODELS;yield* futureModels(A);};
const gy=(x,z)=>T.ST.top(x,z)*BS;
// place the landmarks and creatures once every model exists (the last loading step)
T.finish=function(){if(!T.ST||T.ready)return;const M=T.MODELS;T.props=[];T.mobs=[];
 for(const p of T.ST.props){const m=M[p.id];if(!m)continue;const y=p.ay!=null?p.ay:gy(p.x,p.z)+(p.oy||0);T.props.push({m,x:p.x*BS,y,z:p.z*BS,ry:p.ry||0,s:p.s||1,anim:p.anim||(m.anims||['Idle'])[0],t:h1(p.x|0,p.z|0)*9,tour:1,lit:p.lit,drift:p.drift,x0:p.x*BS,y0:y,lk:1});}
 for(const q of T.ST.mobs){const m=M[q.id];if(!m)continue;const g=q.pool?PH*BS:gy(q.x,q.z),I={m,x:q.x*BS,y:g+(q.fly||0)+(q.y||0),z:q.z*BS,ry:0,s:q.s||1,anim:q.boss?(m.anims||['Idle'])[0]:(m.anims||[]).includes('Move')?'Move':(m.anims||['Idle'])[0],t:h1(q.x|0,q.z|0)*9,tour:1,x0:q.x*BS,pr:(q.patrol||0)*BS*.7,ph:h1(q.z|0,7)*6.28,boss:q.boss,off:(q.fly||0)+(q.y||0),fly:q.fly||q.ay,ay:q.ay};if(q.ay)I.y=q.ay;if(q.anim)I.anim=q.anim;T.mobs.push(I);}
 T.ready=true;};
const AHEAD=160,BACK=100;
const want=(c,z)=>c.cz>z-BACK&&c.cz<z+AHEAD,drop=c=>{T.A.freeChunk(c);c.built=false;c.I=c.W=null;};
// build missing chunks, nearest first, for at most ms milliseconds; returns how far (world z) everything is complete
T.stream=function(z,ms){const t0=performance.now();for(const c of T.Q)if(c.built&&!want(c,z)&&!(c.cz>z-BACK-70&&c.cz<z+AHEAD+70))drop(c);
 while(performance.now()-t0<ms){if(!T.job){let best=null,bd=1e9;for(const c of T.Q)if(!c.built&&want(c,z)){const d=Math.abs(c.cz-z-20)+Math.abs(c.cx-W*BS/2)*.25;if(d<bd){bd=d;best=c;}}if(!best)break;T.job={c:best,g:T.A.chunkG(best,16)};}
  let r;T.A.within(T.ST,T.job.c.th,()=>{r=T.job.g.next();});if(r.done)T.job=null;}
 let front=1e9;for(const c of T.Q)if(!c.built&&want(c,z))front=Math.min(front,c.cz-CB*BS/2);return front;};
T.free=function(){T.job=null;if(T.Q)for(const c of T.Q)if(c.built)drop(c);T.primed=false;};

/* ---------- per-frame: camera path, visible list, creatures, light, sky, particles ---------- */
const lerpL=(a,b,t)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o;};
const hexRGB=h=>{const v=parseInt(h.slice(1),16);return [v>>16&255,v>>8&255,v&255];},mixHex=(a,b,t)=>{const A=hexRGB(a),B=hexRGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';};
const groundY=zw=>{const z=zw/BS,s=T.sky;if(s&&z>s[0][1]&&z<s[s.length-1][1])for(let i=0;i<s.length-1;i++)if(z<=s[i+1][1])return (s[i][3]+(s[i+1][3]-s[i][3])*(z-s[i][1])/(s[i+1][1]-s[i][1]))*BS;return PH*BS;};
const START=60,front0=z=>T.front==null||T.front>z+AHEAD-70;
T.go=function(lock){T.lock=lock;T.z=0;T.ty=null;T.primed=false;T.ff=null;T.out=0;};   // restart the flight, for one biome (0-9) or the whole strip (-1)
T.lockLen=()=>T.lock>=0?(SEG-BL)*BS-START-20:LEN*BS-START-150;
T.prime=(front,zt)=>{if(!T.primed&&front>zt+110){T.primed=true;T.born=T.t;T.bornAt=performance.now();}};
// loading step: build the first stretch of the flight straight away, independent of the frame rate
T.primeG=function*(){for(let i=0;i<4000&&!T.primed;i++){const zt=Math.min(LEN*BS-1,(T.lock>=0?(T.lock*SEG+BL)*BS:0)+T.z+START);T.prime(T.stream(zt,8),zt);yield;}};
T.step=function(dt,cam,G,ms){if(!T.tilesReady)return null;T.t+=dt;const lk=T.lock>=0&&T.lock<NB,z0=lk?(T.lock*SEG+BL)*BS:0,Lw=T.lockLen();
 if(T.z>=Lw){T.z=0;T.primed=false;T.ty=null;T.ff=null;}
 const zt=Math.min(LEN*BS-1,z0+T.z+START),front=T.stream(zt,T.primed?Math.max(front0(zt)?6:14,dt*250):ms||24);T.front=front;T.prime(front,zt);
 // the camera never outruns the terrain: it slows down when the next chunks are not ready yet
 const slow=T.slow=(T.slow??1)+(Math.max(0,Math.min(1,(front-zt-50)/85))-(T.slow??1))*Math.min(1,dt*3),fr=T.ff&&T.primed?T.ff.rate:1;T.vz=T.primed?SPEED*(lk?.5:1.1)*fr*slow*(T.out?Math.max(0,1-(performance.now()-T.out)/700):1):0;T.z+=dt*T.vz;
 T.fade=T.primed?Math.max(0,1-(performance.now()-T.bornAt)/600,1-(Lw-T.z)/60):1;
 const Zv=zt/BS,gyT=groundY(zt+20);T.ty=T.ty==null?gyT:T.ty+(gyT-T.ty)*Math.min(1,dt*1.3);
 // the camera is a firefly over the path; behind the start card it flies calmly
 if(!T.ff)T.ff=new Firefly({wide:34,vel:()=>[0,0,T.vz],spots:()=>T.ready?[...T.props,...T.mobs].filter(I=>I.z>zt-40&&I.z<zt+120).map(I=>I.ffs||(I.ffs=[I.x,I.y+(I.m.h||16)*(I.s||1)*.5,I.z,(I.m.h||16)*(I.s||1)*.6])):[],
  floor:(x,z)=>{const bx=Math.max(1,Math.min(W-2,Math.floor(x/BS))),bz=Math.max(1,Math.min(LEN-2,Math.floor(z/BS)));let h=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)h=Math.max(h,T.ST.top(bx+i,bz+j)*BS||0);const off=Math.abs(x/BS-pathX(z/BS));return h+Math.max(0,Math.min(1,(off-2.5)/3))*24;}});
 T.ff.tame(ms>=40?1:.4,dt);{const zp=Zv+2,tx=(pathX(zp+2)-pathX(zp-2))/4;T.ff.step(dt,{x:pathX(Zv)*BS,y:T.ty,z:zt,dx:tx/Math.hypot(tx,1),dz:1/Math.hypot(tx,1)});T.ff.view(cam);}
 // biome under the camera target: light, sky and particles blend across the seams
 const fb=Math.min(NB-1,Math.max(0,(Zv-BL*.5)/SEG)),b=Math.floor(fb),u=fb-b,k=sm(Math.max(0,(u-.84)/.16)),b2=Math.min(NB-1,b+1);
 const light=lerpL(BIO[b].light,BIO[b2].light,k),bg='linear-gradient('+mixHex(BIO[b].bg[0],BIO[b2].bg[0],k)+','+mixHex(BIO[b].bg[1],BIO[b2].bg[1],k)+')';
 // visible list
 const L=[],tx=cam.tgt[0],tz=zt,R=AHEAD+30,vis=z=>z>tz-BACK-20&&z<tz+R;
 for(const c of T.Q)if(c.built&&want(c,tz)){L.push(c.I);if(c.W)L.push(c.W);}
 for(const I of T.props){if(!vis(I.z))continue;if(I.drift){I.x=I.x0+Math.sin(T.t*.15+I.z)*40;I.y=I.y0+Math.sin(T.t*.8+I.z)*3;}L.push(I);}
 for(const I of T.mobs){if(!vis(I.z))continue;if(!I.boss&&I.pr){const a=T.t*(I.fly?.5:.7)+I.ph,vx=Math.cos(a);I.x=I.x0+Math.sin(a)*I.pr;I.ry=vx>0?Math.PI/2:-Math.PI/2;const y=(I.ay??gy(I.x/BS,I.z/BS)+I.off)+(I.fly?Math.sin(T.t*1.3+I.ph)*4:0);I.y+=(y-I.y)*Math.min(1,dt*8);}
  if(I.boss)I.ry=Math.atan2(tx-I.x,tz-I.z);L.push(I);}
 T.list=T.primed?L:[];
 // particles near the target
 if(G&&G.pt&&T.primed&&G.pt.length<200){const pt=BIO[k>.5?b2:b].pt,n=Math.random()<dt*30?2:0;for(let i=0;i<n;i++){const x=tx+(Math.random()-.5)*260,zz=tz+(Math.random()-.4)*260,y=T.ty+Math.random()*90;
  const P={petal:[x,y,zz,8,-10,4,4,[1,.6,.8],1],mote:[x,y-40,zz,0,6,0,3,[.4,.95,.85],.9],firefly:[x,y-40,zz,(Math.random()-.5)*8,3,(Math.random()-.5)*8,3,[.85,1,.4],.9],spark:[x,y-30,zz,0,4,0,2,[.6,.95,1],1],sand:[x,y-50,zz,90,0,20,1.4,[1,.88,.6],.8],snow:[x,y+40,zz,10,-24,0,4,[1,1,1],1],
   ember:[x,y-60,zz,(Math.random()-.5)*10,26,0,2.4,[1,.55,.2],.9],cloud:[x,y-50,zz,12,0,0,4,[1,1,1],3],bubble:[x,y-70,zz,0,20,0,4,[.75,.95,1],1],fog:[x,y-70,zz,6,1,0,5,[.7,.66,.8],4]}[pt];
  if(P)G.pt.push({x:P[0],y:P[1],z:P[2],vx:P[3],vy:P[4],vz:P[5],life:P[6],max:P[6],c:P[7],s:P[8],g:0});}}
 return {light,bg,fade:T.fade,name:BIO[k>.5?b2:b].n,future:!!BIO[k>.5?b2:b].future};};

/* ---------- future-world models (also listed in the model viewer) ---------- */
function* futureModels(A){const {V,put,box,part,model,reg,ball,xtalV}=A,hx=(a,b,c=0)=>Math.floor(h1(a,b,c)*1e6);
 const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};
 const opt=(cat,info,anims,lights)=>({cat,info,anims,lights});
 // Volcano forge: a squat basalt forge with a lava trough, an anvil and a smoking chimney
 {const v=V(-16,0,-12,16,34,12),sm2=V(-6,26,-6,6,46,6);
  box(v,-14,0,-10,14,1,10,(x,y,z)=>(x+z)%3?'#2e2a30':'#3a3438');
  for(let y=2;y<=14;y++)for(let z=-9;z<=9;z++)for(let x=-13;x<=13;x++){const edge=Math.abs(x)===13||Math.abs(z)===9;if(!edge)continue;if(z===9&&Math.abs(x)<4&&y<10)continue;if(Math.abs(x)===13&&Math.abs(z)<3&&y>5&&y<10)continue;put(v,x,y,z,(Math.floor(y/2)+Math.floor((x+z)/4))%2?'#2a2428':'#3a3438');}
  for(let y=15;y<=20;y++){const r=y-15;for(let z=-10+r;z<=10-r;z++)for(let x=-14+r;x<=14-r;x++)if(Math.abs(x)===14-r||Math.abs(z)===10-r||y===20)put(v,x,y,z,(x+z+y)%2?'#5a2a22':'#6a3428');}
  for(let y=14;y<=33;y++)for(let z=-3;z<=3;z++)for(let x=6;x<=12;x++)if(x===6||x===12||Math.abs(z)===3)put(v,x,y,z,y>31?'#1a1618':(y+z)%3?'#3a3438':'#2e2a30');
  for(let z=10;z<=12;z++)for(let x=-12;x<=12;x++){put(v,x,1,z,'#2a2428');if(Math.abs(x)<11)put(v,x,2,z,x%3?'#ff7a1a':'#ffb030',1);}
  box(v,-2,2,4,2,4,6,'#4a4a52');box(v,-3,5,4,3,5,7,'#5a5a64');put(v,0,2,9,'#ff9a30',1);for(let x=-2;x<=2;x++)put(v,x,6,8,'#ffd060',1);
  for(let k=0;k<8;k++)ball(sm2,(hx(k,1)%5)-2,28+k*2,(hx(k,2)%5)-2,1.6+k*.25,k<2?'#5a5458':'#8a8490');
  reg('tr_forge',model('Volcano forge','tour',34,[part('b',v,[0,0,0],-1,{noise:.05}),part('smoke',sm2,[9,28,0],0,{noise:.04})],opt('Future worlds','Volcano Forge · basalt forge with a lava trough, an anvil and a smoking chimney',['Idle'],[[0,4,11,'#ff7a1a',40,0],[0,7,8,'#ffb030',22,0]])));yield;}
 // Airship: wooden hull, patched balloon, spinning propeller
 {const hu=V(-7,-2,-18,7,12,20),ba=V(-11,10,-20,11,32,20),pr=V(-6,-6,-1,6,6,1);
  el(hu,0,3,0,6,4,17,(x,y,z,q)=>{if(y>4)return;put(hu,x,y,z,(y+z)%4===0?'#6a4628':y===4?'#a07448':'#8a5a36');});for(let z=-14;z<=14;z++){put(hu,-6,5,z,'#5a3a22');put(hu,6,5,z,'#5a3a22');}box(hu,-3,5,-6,3,9,4,'#c8a070');box(hu,-3,10,-6,3,10,4,'#8a3a30');
  for(const x of [-5,5])for(let y=5;y<=11;y++)put(hu,x,y,(y%2)*2,'#3a2a1a');
  el(ba,0,21,0,10,9,19,(x,y,z,q)=>{if(q<.82)return;put(ba,x,y,z,(Math.abs(z)%8<1)?'#8a3a30':(x+z)%9===0?'#e8d8b0':Math.floor((z+40)/8)%2?'#d86a4a':'#e8b060');});
  for(let a=0;a<4;a++)for(let y=-5;y<=5;y++)put(pr,a%2?y:0,a%2?0:y,0,'#c8a070');ball(pr,0,0,0,1,'#5a5a64');
  reg('tr_airship',model('Airship','tour',30,[part('hull',hu,[0,0,0],-1,{noise:.05}),part('bal',ba,[0,20,0],0,{noise:.04}),part('pr',pr,[0,3,-19],0,{noise:0})],opt('Future worlds','Sky Islands · a patched balloon airship drifting between the islands',['Idle'])));yield;}
 // Coral cluster
 {const v=V(-8,0,-8,8,18,8);for(let br=0;br<9;br++){const cs=[['#ff6a8a','#ff8aa8'],['#ffa84a','#ffc070'],['#b06aff','#c890ff'],['#4ad0c0','#7ae8d8']][br%4];let x=(hx(br,1)%7)-3,z=(hx(br,2)%7)-3;const H=6+hx(br,3)%10;for(let y=0;y<H;y++){put(v,x,y,z,cs[y%2],y>H-2?1:0);put(v,x+1,y,z,cs[(y+1)%2]);if(y>2&&hx(br,y)%3===0)x+=hx(br,y,1)%2?1:-1;if(y>2&&hx(br,y,2)%4===0)z+=hx(br,y,3)%2?1:-1;}ball(v,x,H,z,1.4,cs[1],1);}
  box(v,-6,0,-6,6,0,6,(x,y,z)=>x*x+z*z<40?'#d8c890':null);reg('tr_coral',model('Coral cluster','tour',18,[part('c',v,[0,0,0],-1,{noise:.05})],opt('Future worlds','Sunken Reef · branching coral that glows at the tips',['Idle'],[[0,12,0,'#ff8ad8',26,0]])));yield;}
 // Sunken ruin: broken columns under an arch
 {const v=V(-14,0,-6,14,30,6);const col=(cx,H)=>{for(let y=0;y<H;y++)for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++){if(Math.abs(x)+Math.abs(z)>3)continue;if(y>H-3&&hx(x,y,z)%3===0)continue;put(v,cx+x,y,z,y%5===0?'#8a9aa0':(x+z)%2?'#a0b0b8':'#98a8b0');}};
  col(-10,26);col(10,20);col(0,9);for(let x=-12;x<=6;x++){const y=24+Math.round(Math.sin((x+12)/18*Math.PI)*4);for(let z=-2;z<=2;z++){put(v,x,y,z,'#a0b0b8');put(v,x,y+1,z,'#8a9aa0');}}
  for(let i=0;i<30;i++){const x=hx(i,1)%25-12,y=hx(i,2)%26,z=hx(i,3)%5-2;put(v,x,y,z,'#4a8a5a');}
  box(v,-14,0,-6,14,0,6,(x,y,z)=>hx(x,z)%3?'#b8a878':'#c8b888');reg('tr_ruin',model('Sunken ruin','tour',30,[part('r',v,[0,0,0],-1,{noise:.05})],opt('Future worlds','Sunken Reef / Haunted Grove · broken columns under a mossy arch',['Idle'])));yield;}
 // Gravestone with a candle
 {const v=V(-5,0,-3,5,14,4);for(let y=0;y<=12;y++)for(let x=-4;x<=4;x++){if(y>9&&x*x+(y-9)*(y-9)>16)continue;put(v,x,y,0,hx(x,y)%5===0?'#6a7068':(x+y)%3?'#8a8e88':'#7a7e78');put(v,x,y,1,'#6a6e68');}
  for(let x=-2;x<=2;x++)put(v,x,8,-1,'#5a5e58');for(let y=5;y<=10;y++)put(v,0,y,-1,'#5a5e58');box(v,-5,0,-3,5,0,4,'#3e4438');for(let i=0;i<8;i++)put(v,hx(i,4)%9-4,1+hx(i,5)%5,-1,'#4a6a3a');
  put(v,3,1,-3,'#e8e0d0');put(v,3,2,-3,'#e8e0d0');put(v,3,3,-3,'#ffd060',1);
  reg('tr_grave',model('Gravestone','tour',14,[part('g',v,[0,0,0],-1,{noise:.04})],opt('Future worlds','Haunted Grove · a mossy gravestone with a candle',['Idle'],[[3,3,-3,'#ffb050',12,0]])));yield;}
 // Magma imp (creature)
 {const b=V(-5,0,-4,5,16,5),aL=V(-9,3,-2,-4,11,2),aR=V(4,3,-2,9,11,2);
  el(b,0,8,0,4.4,6.4,3.8,(x,y,z,q)=>put(b,x,y,z,(hx(x,y,z)%5===0||q>.9&&(x+y)%3===0)?'#ff8a20':pick(['#2a2226','#3a2e30','#221c1e'],h1(x,y,z)),hx(x,y,z)%5===0?1:0));
  for(const sx of [-1,1]){put(b,sx*2,11,4,'#ffd060',1);put(b,sx*2,10,4,'#ff7a1a',1);for(let k=0;k<4;k++)put(b,sx*(3+(k>>1)),14+k,-k*.4,k>2?'#ffb030':'#3a2e30',k>2?1:0);}for(let x=-2;x<=2;x++)put(b,x,7,4,'#ff5a10',1);
  for(const [v,sx] of [[aL,-1],[aR,1]]){for(let y=4;y<=10;y++)put(v,sx*5,y,0,y<6?'#ff8a20':'#2a2226',y<6?1:0);put(v,sx*6,4,0,'#ff8a20',1);put(v,sx*5,3,1,'#ffd060',1);}
  reg('tr_imp',model('Magma imp','tour',16,[part('body',b,[0,1,0],-1,{noise:.05}),part('armL',aL,[-5,10,0],0,{noise:.03}),part('armR',aR,[5,10,0],0,{noise:.03})],opt('Future worlds','Volcano Forge · a hopping magma imp with a glowing belly',['Idle','Move'],[[0,8,4,'#ff7a1a',16,0]])));yield;}
 // Sky ray (creature): a manta of the clouds
 {const b=V(-4,-2,-8,4,3,9),wl=V(-16,-2,-6,-3,2,6),wr=V(3,-2,-6,16,2,6),tl=V(-1,-1,-18,1,1,-7);
  el(b,0,0,0,3.4,1.8,8,(x,y,z,q)=>put(b,x,y,z,y>0?(q>.8?'#ffffff':'#6ab0e8'):'#e8f4ff'));put(b,-2,1,7,'#2a3448');put(b,2,1,7,'#2a3448');
  for(const [v,s] of [[wl,-1],[wr,1]])for(let x=3;x<=15;x++){const w=Math.round(6*(1-(x-3)/13)**.7);for(let z=-w;z<=Math.max(-w,w-1);z++)put(v,s*x,0,z,z===-w||x%4===0?'#4a90d0':'#8ac8f4');put(v,s*x,1,0,'#ffffff');}
  for(let z=-18;z<=-7;z++)put(tl,0,0,z,z<-15?'#ffffff':'#6ab0e8',z<-15?1:0);
  reg('tr_ray',model('Sky ray','tour',10,[part('body',b,[0,0,0],-1,{noise:.03}),part('wl',wl,[-3,0,0],0,{noise:.02}),part('wr',wr,[3,0,0],0,{noise:.02}),part('tail',tl,[0,0,-7],0,{noise:0})],opt('Future worlds','Sky Islands · a manta ray that glides between the clouds',['Idle','Move'])));yield;}
 // Jellyfish (creature)
 {const bell=V(-6,0,-6,6,8,6),T2=[];el(bell,0,2,0,5.6,6,5.6,(x,y,z,q)=>{if(y<2)return;put(bell,x,y,z,q>.75?'#ffb8f0':q>.5?'#ff8ad8':'#ffd8f8',q<.5?1:0);});for(let a=0;a<12;a++){const an=a/12*6.283;put(bell,Math.cos(an)*5,2,Math.sin(an)*5,'#ffffff',1);}
  const tps=[];for(let k=0;k<6;k++){const an=k/6*6.283,tv=V(-6,-16,-6,6,2,6);const x=Math.round(Math.cos(an)*3),z=Math.round(Math.sin(an)*3);for(let y=1;y>=-14;y--)put(tv,x+(y%4===0?1:0),y,z,y<-11?'#ffffff':k%2?'#ff9ae0':'#c8a8ff',y%3===0?1:0);tps.push(part('t'+k,tv,[x,1,z],0,{noise:0}));}
  reg('tr_jelly',model('Glow jellyfish','tour',16,[part('bell',bell,[0,2,0],-1,{noise:.03}),...tps],opt('Future worlds','Sunken Reef · a glowing jellyfish that pulses through the water',['Idle','Move'],[[0,4,0,'#ff8ad8',24,0]])));yield;}
 // Ghost (creature)
 {const b=V(-6,-10,-5,6,8,5),aL=V(-10,-4,-2,-5,2,2),aR=V(5,-4,-2,10,2,2);
  el(b,0,1,0,5,6.5,4.2,(x,y,z,q)=>put(b,x,y,z,q>.8?'#ffffff':'#e4e8f8',q>.85?1:0));for(let i=0;i<14;i++){const an=i/14*6.283,x=Math.round(Math.cos(an)*4),z=Math.round(Math.sin(an)*3.4);for(let y=-5;y>-6-(i%3)*1.5;y--)put(b,x,y,z,'#d8dcf0');}
  for(const sx of [-1,1]){put(b,sx*2,3,4,'#2a2448');put(b,sx*2,2,4,'#6a5aff',1);}box(b,-1,-1,4,1,0,4,'#2a2448');
  for(const [v,sx] of [[aL,-1],[aR,1]])for(let y=-3;y<=1;y++)put(v,sx*(6+(y<-1?1:0)),y,0,'#e4e8f8');
  reg('tr_ghost',model('Grove ghost','tour',18,[part('body',b,[0,0,0],-1,{noise:.02}),part('armL',aL,[-5,1,0],0,{noise:0}),part('armR',aR,[5,1,0],0,{noise:0})],opt('Future worlds','Haunted Grove · a mournful ghost drifting between the graves',['Idle','Move'],[[0,2,4,'#8a7aff',18,0]])));yield;}
 // Will-o'-wisp (creature)
 {const c=V(-3,-3,-3,3,3,3),tr=V(-2,-2,-12,2,2,-2);ball(c,0,0,0,2.6,(x,y,z)=>x*x+y*y+z*z<3?'#ffffff':'#9af0ff',1);for(let z=-3;z>=-11;z--)put(tr,(z%2),(z%3===0?1:0),z,z>-7?'#9af0ff':'#4ac8f0',1);
  reg('tr_wisp',model("Will-o'-wisp",'tour',6,[part('core',c,[0,0,0],-1,{noise:0}),part('trail',tr,[0,0,-2],0,{noise:0})],opt('Future worlds',"Haunted Grove · a will-o'-wisp that lures travellers off the path",['Idle','Move'],[[0,0,0,'#9af0ff',26,0]])));yield;}}

/* ---------- poses for the tour models (called from pose() in momo.js for kind 'tour') ---------- */
window.TOUR_POSE=(inst,S,t,a,m)=>{const id=m.id,s=Math.sin;
 if(id==='tr_forge'){S('smoke',[0,t*.3,0],[s(t*.7)*.6,((t*4)%6)-1,0],[1+s(t*1.3)*.06,1,1+s(t*1.1)*.06]);}
 else if(id==='tr_airship'){S('pr',[0,0,t*12]);S('bal',[0,0,s(t*.6)*.03],[0,s(t*.9)*.4,0]);S('hull',[s(t*.5)*.03,0,s(t*.7)*.04]);}
 else if(id==='tr_imp'){const mv=a==='Move',w=t*(mv?9:3);S('body',[mv?.15:0,0,s(w)*.08],[0,Math.abs(s(w))*(mv?3:.6),0]);S('armL',[s(w)*(mv?.9:.2),0,-.2]);S('armR',[-s(w)*(mv?.9:.2),0,.2]);}
 else if(id==='tr_ray'){const f=s(t*2.2);S('body',[f*.06,0,s(t*.6)*.12],[0,f*1.2,0]);S('wl',[0,0,f*.55]);S('wr',[0,0,-f*.55]);S('tail',[s(t*2.2-1)*.2,s(t*1.4)*.3,0]);}
 else if(id==='tr_jelly'){const p=(t*.9)%1,pu=p<.3?Math.sin(p/.3*Math.PI):0;S('bell',[0,t*.3,0],[0,pu*3,0],[1-pu*.15,1+pu*.2,1-pu*.15]);for(let k=0;k<6;k++)S('t'+k,[s(t*2+k)*.25+pu*.3,0,Math.cos(t*1.7+k)*.25]);}
 else if(id==='tr_ghost'){S('body',[0,s(t*.6)*.3,s(t*1.1)*.08],[0,s(t*1.5)*1.5,0]);S('armL',[s(t*1.3)*.4,0,-.3+s(t*.9)*.2]);S('armR',[s(t*1.3+1)*.4,0,.3-s(t*.9)*.2]);}
 else if(id==='tr_wisp'){S('core',[0,0,0],[s(t*2.3)*1.2,s(t*3.1)*1.5,0],[1+s(t*9)*.12,1+s(t*9)*.12,1+s(t*9)*.12]);S('trail',[s(t*3)*.3,s(t*2)*.4,0]);}};
})();
