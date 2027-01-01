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
function layout(){const props=[],mobs=[],FL={t_house1:4,t_house2:4,t_smithy:4.5,t_well:2.5,t_hut:4,portal:4,portal2:4,portal3:4,portal4:4,sungate:4,frostgate:4,f_lodge:5,f_cabin:4,tent:3,tr_forge:5,tr_ruin:5,tr_anvil:7,tr_galleon:7.5,tr_face:6,tr_temple:6};
 const at=(b,off,dz)=>{const z=b*SEG+dz*SEG/OSEG;return [pathX(z)+off*.68,z];};
 const prop=(b,id,off,dz,ry=0,o={})=>{const [x,z]=at(b,off,dz);props.push({id,b,x,z,ry,fr:o.drift||o.oy?0:FL[id]||1.6,...o});},mob=(b,id,off,dz,o={})=>{const [x,z]=at(b,off,dz);mobs.push({id,b,x,z,fr:o.boss?4.5:0,...o});},H=Math.PI/2;
 for(const [k,id,dz] of [[0,'t_house1',15],[1,'t_well',22],[2,'t_smithy',33],[3,'t_house2',36],[5,'t_house1',54]])prop(0,id,k%2?12:-12,dz,k%2?-H:H);
 prop(0,'flag',5,36);prop(0,'portal',0,66);for(let k=0;k<4;k++)mob(0,k%2?'slime':'burr',k%2?5:-6,20+k*12,{patrol:4});mob(0,'v_elder',4,28,{patrol:3,anim:'Walk'});mob(0,'queen',-17,52,{boss:1});
 for(let k=0;k<8;k++)prop(1,k%2?'gmush':'p_torch',k%2?-6:6,10+k*7);prop(1,'cart',0,30);prop(1,'portal2',0,66);for(let k=0;k<4;k++)mob(1,k%2?'bat':'beetle',k%2?0:4,14+k*13,{patrol:4,fly:k%2?14:0});mob(1,'matri',13,50,{boss:1});
 prop(2,'t_hut',12,24,-H);prop(2,'t_hut',-13,48,H);for(let k=0;k<6;k++)prop(2,'firefly',k%2?7:-7,12+k*9,0,{oy:16});prop(2,'portal3',0,66);for(let k=0;k<3;k++)mob(2,k===1?'owl':'puppet',k%2?1:-1,16+k*15,{patrol:2,fly:k===1?12:0});mob(2,'wyrm',15,40,{boss:1,y:-6,pool:1});
 prop(3,'cpil',8,20);prop(3,'cboul',-7,34);prop(3,'chest_epic_crystal',6,44,-H);prop(3,'portal4',0,66);for(let k=0;k<3;k++)mob(3,k===1?'shardback':'shard',k%2?6:-5,16+k*14,{patrol:4});mob(3,'titan1',-17,50,{boss:1});
 prop(4,'tent',9,16,-H);prop(4,'tent',-10,21,H);prop(4,'obel',7,34);prop(4,'sungate',0,62);for(let k=0;k<4;k++)mob(4,k%2?'beetle':'scorp',k%2?-6:6,14+k*12,{patrol:4});mob(4,'djinn1',15,44,{boss:1,y:4});
 prop(5,'f_lodge',13,17,-H);prop(5,'f_cabin',-12,23,H);prop(5,'snowman',6,22,-1);prop(5,'f_sled',5,27);for(let k=0;k<3;k++)prop(5,'beacon',k%2?7:-7,31+k*10,0,{anim:'Lit',lit:1});prop(5,'brazier',-5,13);prop(5,'frostgate',0,63);for(let k=0;k<4;k++)mob(5,k%2?'icebat':'yeti',k%2?0:6,14+k*11,{patrol:4,fly:k%2?16:0});mob(5,'rimefang',-16,46,{boss:1,s:.8});
 prop(6,'tr_forge',13,19,-H);prop(6,'tr_anvil',-17,56,.7,{s:.9});prop(6,'brazier',5,28);prop(6,'brazier',-5,46);for(let k=0;k<4;k++)mob(6,'tr_imp',k%2?5:-5,14+k*13,{patrol:3});mob(6,'tr_colossus',-16,27,{boss:1});
 prop(7,'tr_airship',-24,20,0,{ay:118,drift:1});prop(7,'tr_airship',22,60,Math.PI,{ay:108,drift:1});prop(7,'tr_temple',25,31,0);for(let k=0;k<3;k++)mob(7,'tr_ray',k%2?-10:10,15+k*19,{patrol:8,ay:80});mob(7,'tr_griffin',-19,43,{boss:1,ay:96,anim:'Fly'});
 prop(8,'tr_ruin',13,18,-H);prop(8,'tr_coral',-7,14,H);prop(8,'tr_coral',8,58,-H);prop(8,'chest_rare',-5,36,H);prop(8,'tr_galleon',-19,54,1.35,{s:.9});for(let k=0;k<5;k++)mob(8,'tr_jelly',k%2?-7:7,12+k*12,{patrol:3,fly:8+k*5});mob(8,'tr_angler',17,40,{boss:1,y:16});
 for(let k=0;k<10;k++){const sd=k%2?1:-1;prop(9,'tr_grave',sd*(6+k%3),14+(k>>1)*9,sd>0?-H:H);}prop(9,'tr_face',17,55,-1.9,{s:.9});for(let k=0;k<6;k++)mob(9,'tr_wisp',k%2?-6:6,10+k*10,{patrol:4,fly:8});for(let k=0;k<2;k++)mob(9,'tr_ghost',k?8:-8,28+k*20,{patrol:4,fly:5});mob(9,'tr_banshee',-16,40,{boss:1});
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
  else if(b===6){if(q<.016&&d>4.5)tree(x,z,-53);else if(q<.024)tree(x,z,-55);else if(q<.029&&d>5)tree(x,z,-56);else if(q<.033)tree(x,z,-60);}
  else if(b===8){if(q<.035)tree(x,z,-51);else if(q<.062)tree(x,z,-52);else if(q<.074)tree(x,z,-61);else if(q<.082)tree(x,z,-62);}
  else if(b===9){if(q<.024&&d>5)tree(x,z,-50);else if(q<.045)tree(x,z,-54);else if(q<.052)tree(x,z,-63);else if(q<.062)tree(x,z,-64);}}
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
  const side=[[8,b0+14,3.6,16],[W-8,b0+21,6.8,13],[7,b0+33,4.2,11],[W-9,b0+40,3.4,17],[13,b0+44,2.6,19],[W-16,b0+10,2.4,19]];
  for(let z=b0;z<b0+SEG;z++)for(let x=0;x<W;x++){const c=n2(x/5,z/5,12)+n2(x/2.2,z/2.2,13)*.3;if(at(x,0,z)&&z<b0+BL)continue;const t=c>.5?Math.round((c-.5)*7):0;for(let y=0;y<=t;y++)set(x,y,z,46);}
  for(const [xc,zc,r,H] of [...isl,...side])for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){const X=Math.floor(xc+x),Z=Math.floor(zc+z),q=(Math.hypot(X+.5-xc,Z+.5-zc)+n2(X/2,Z/2,5)*1.2)/(r+.6);if(q>1||X<0||X>=W||Z>=b0+SEG)continue;const off=Math.abs(X+.5-pathX(Z+.5))>2.2?1:0,H2=H+(off&&q<.85?Math.round(n2(X/2.6,Z/2.6,21)*2.4-.7):0),D=2+Math.round((1-q*q)*5+h1(X,Z,6));for(let y=H-D;y<H2;y++)set(X,y,Z,y===H2-1?61:y>=H2-2?62:63);
   if(q<.8&&Math.abs(X+.5-pathX(Z+.5))>2.4){const s=h1(X,Z,15);if(xc===W-8&&zc===b0+21)continue;if(s<.17)ST.TREES.push([X*BS+3,H2*BS,Z*BS+3,s<.05?-57:s<.09?-58:-59]);}}
  const nodes=[[pathX(b0-1),b0-1,0,PH],...isl,[pathX(b0+SEG+1),b0+SEG+1,0,PH]];T.sky=nodes;
  for(let i=0;i<nodes.length-1;i++){const a=nodes[i],c=nodes[i+1],n=Math.ceil((c[1]-a[1])*2);for(let k=0;k<=n;k++){const t=k/n,z=Math.floor(a[1]+(c[1]-a[1])*t),xm=a[0]+(c[0]-a[0])*t,y=Math.round(a[3]+(c[3]-a[3])*t-Math.sin(t*Math.PI)*.9)-1;for(let x=Math.floor(xm-1);x<=Math.floor(xm+1);x++){let solid=0;for(let q=y-1;q<=y+2;q++)if([1,2,3,5,61,62,63].includes(at(x,q,z)))solid=1;if(!solid&&z>=b0)set(x,y,z,5);}}}
  for(const [xc,zc,r,H] of [isl[1],isl[2],isl[3],side[1],side[2]]){const sd=xc<W/2?-1:1;for(let q=1;q<9;q++){const X=Math.floor(xc-sd*q),Z=Math.floor(zc);if(![1,61].includes(at(X,H-1,Z))){for(const Z2 of [Z,Z+1]){if(at(X,H-1,Z2))continue;set(X+sd,H-1,Z2,at(X+sd,H-1,Z2)?9:0);for(let y=H-1;y>1;y--)if(!at(X,y,Z2))set(X,y,Z2,48);}break;}}}}
 ST.top=top;ST.props=props;ST.mobs=mobs;}
// blocks of the future worlds, drawn voxel by voxel like blockVox does for the levels'
window.TOUR_BLOCK=(v,bx,by,bz,t,x0,y0,z0,E)=>{const {put,hx,sn,water}=E,open=!E.gget(bx,by+1,bz);
 if(t===48){const WT=water();for(let f=0;f<3;f++){const w=WT?WT[f]:v;for(let y=0;y<6;y++)for(let z=0;z<6;z++)for(let x=1;x<5;x++){if(x>1&&x<4)continue;const q=hx(Math.floor((y0+y+f*2)/2),z0+z,x)%100;put(w,x0+x,y0+y,z0+z,q<18?'#ffffff':q<55?'#8ad4ff':'#5ab4fa',q<18?1:0);}if(!WT)break;}return;}
 for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100;let c,g=0;
  if(t===40||t===41){// columns of basalt with dark joints; the hot kind glows in the joints
   const cx=Math.floor((X+sn(Z*.21)*1.5)/4),cz=Math.floor((Z+cx%2*2)/4),k=hx(cx,cz,5)%5,jx=(((X+Math.round(sn(Z*.21)*1.5))%4)+4)%4===0,jz=(((Z+cx%2*2)%4)+4)%4===0,brk=(Y+hx(cx,cz,6)%7)%9===0,jn=(jx||jz)&&(!open||y<5||t===41);
   c=jn?'#17131a':brk?'#241f26':['#3a343c','#322c34','#443c44','#2c272e','#4a4148'][k];if(!jn&&h<6)c='#5c5058';if(t===41&&jn){const q=sn(X*.23+Z*.19)+sn(Z*.27-Y*.2);if(q>-.5){c=q>.9?'#ffb03a':'#ff5e14';g=1;}else c='#6a2016';}}
  else if(t===42){const rip=sn(X*.5+Z*.24+sn(Z*.11)*2);c=y<5?(h<40?'#cbb684':'#bca674'):h<2?'#ffffff':h<5?'#ff9ab0':rip>.6?'#e8d6a0':rip<-.6?'#c4ac78':'#d6c28e';}
  else if(t===43){// reef rock: layered blue slate, moss on top, small glowing polyps
   const b=(((Y*.5+sn(X*.13+Z*.1)*1.4)|0)%3+3)%3;c=open&&y>=4&&h<62?(h<24?'#2f8a72':h<50?'#3fa688':'#5ac8a0'):h<7?'#1c3444':['#35566a','#2c4a5e','#406478'][b];if(hx(X>>1,Y>>1,Z>>1)%61===0){c=hx(bx,bz,3)%2?'#7affe8':'#d88aff';g=1;}}
  else if(t===44){const e=x===0||x===5||z===0||z===5,dr=hx(X,Z,7)%4+1;if(y>=4||(e&&y>=5-dr))c=h<10?'#7c8a68':h<26?'#3c4a3c':h<32?'#6a4a7e':h<36?'#a8683a':['#4e5e4a','#566850'][hx(bx>>1,bz>>1,5)&1];else{const rt=Math.abs(sn(X*.4+Y*.7+Z*.3));c=rt<.12?'#5a4838':h<12?'#1c1622':h<15?'#d8d0c0':h<45?'#382c40':'#2e2436';}}
  else if(t===61){const e=x===0||x===5||z===0||z===5,dr=hx(X,Z,7)%3+1;if(y>=4||(e&&y>=5-dr))c=h<9?'#e8ff9a':h<26?'#5ad888':h<30?'#ffe48a':['#7aeaa0','#8af2ae'][hx(bx>>1,bz>>1,5)&1];else c=h<14?'#ffe8c0':h<50?'#e0b080':'#d0a070';}
  else if(t===62)c=h<10?'#ffe8c0':h<45?'#e0b080':h<80?'#d0a070':'#c49060';
  else if(t===63){const ve=Math.abs(sn(X*.17+Y*.21+sn(Z*.19+Y*.1)*1.8));c=ve<.06?'#ffd45a':ve<.13?'#d8dcee':h<8?'#c4cce4':h<50?'#eef0fa':'#e2e6f4';}
  else if(t===50){const q=sn(X*.5+Z*.37+Y*.8)+sn(Z*.6-X*.28+Y*.5);c=h<6?'#fff3a0':q>.7?'#ffb03a':q>-.5?'#ff7a1a':q>-1.2?'#e8500e':'#8a2a10';g=q>-1.2?1:0;}
  else if(t===45){const rt=Math.abs(sn(X*.4+Y*.7+Z*.3));c=rt<.12?'#5a4838':h<12?'#1c1622':h<15?'#d8d0c0':h<45?'#382c40':'#2e2436';}
  else if(t===46){c=open&&y>=4?(h<70?'#ffffff':'#f0f8ff'):h<50?'#e2f0fc':'#d2e6f8';}
  else if(t===49){const st=sn(X*.9+sn(Z*.35)*2)*sn(Z*.8+sn(X*.3)*2);c=y<5?(h<45?'#463a4a':'#3c3140'):Math.abs(st)<.13?'#3a3040':h<8?'#6a7a58':h<40?'#8a8098':'#7a7088';}
  else{// the forge road: worn iron-edged slabs, embers in the gaps
   const gx=((X%9)+9)%9,gz=((Z+Math.floor(X/9)*4)%7+7)%7,gap=gx===0||gz===0;c=y<5?(h<30?'#241f26':'#2e292f'):gap?(h<22?'#ff7a1a':'#17131a'):h<6?'#8a7a74':h<40?'#544a4e':'#5e5458';if(y===5&&gap&&h<22)g=1;}
  if(t===46&&open&&y===5){const n=(a,b)=>E.gget(bx+a,by,bz+b)===46;if((x===0&&!n(-1,0))||(x===5&&!n(1,0))||(z===0&&!n(0,-1))||(z===5&&!n(0,1)))continue;}
  put(v,X,Y,Z,c,g);}
 if(open){const q=hx(bx,bz,33)%100,px=x0+1+hx(bx,bz,5)%4,pz=z0+1+hx(bz,bx,6)%4,T2=y0+6;
  if(t===44){if(q<26){const n=1+hx(px,pz)%3;for(let k=0;k<n;k++)put(v,px,T2+k,pz,k===n-1?'#b4c484':'#6e8a54');put(v,px+1,T2,pz,'#6e8a54');}else if(q<32){put(v,px,T2,pz,'#e8dcc8');put(v,px,T2+1,pz,'#b06aff',1);}else if(q<36){put(v,px,T2,pz,'#e8e0d0');put(v,px+1,T2,pz,'#d8d0c0');}}
  else if(t===61){if(q<22){const n=1+hx(px,pz)%3;for(let k=0;k<n;k++)put(v,px,T2+k,pz,k===n-1?'#d8ffb0':'#5ad888');put(v,px+1,T2,pz,'#5ad888');}else if(q<42){const f=['#ffffff','#ffd0f0','#ffe48a','#a8d8ff'][q%4];put(v,px,T2,pz,'#4ac078');put(v,px,T2+1,pz,'#ffd45a');for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(v,px+a,T2+1,pz+b,f);}else if(q<46){put(v,px,T2,pz,'#ffffff');put(v,px,T2+1,pz,'#aef0ff',1);}}
  else if(t===40){if(q<10){E.box(v,px,T2,pz,px+1,T2,pz,'#575057');put(v,px,T2+1,pz,'#6a6068');}else if(q<14)put(v,px,T2,pz,'#ff8a3a',1);}
  else if(t===42){if(q<8){put(v,px,T2,pz,'#ff7a5a');for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])put(v,px+a,T2,pz+b,'#ff9a7a');}else if(q<14){put(v,px,T2,pz,'#fff0e0');put(v,px+1,T2,pz,'#ffc8d8');put(v,px,T2+1,pz,'#ffd8e4');}else if(q<30){const n=2+hx(px,pz)%3;for(let k=0;k<n;k++)put(v,px+(k&1),T2+k,pz,k===n-1?'#8ae08a':'#3f9a5a');}}
}};
// plants and rocks of the future worlds, same scale as treeVox
window.TOUR_TREE=(v,x,y,z,k,E)=>{const {put,hx,ball}=E;
 const R1=hx(x,z,1),R2=hx(x,z,2),cone=(px,pz,H,r,dx,dz,f)=>{for(let q=0;q<H;q++){const t=q/H,w=r*(1-t*t)*(t<.1?1.15:1);for(let b=-Math.ceil(w);b<=w;b++)for(let a=-Math.ceil(w);a<=w;a++)if(Math.abs(a)+Math.abs(b)*.8<=w+.3){const c=f(a,q,b,t);if(c)put(v,px+a+dx*q,y+q,pz+b+dz*q,c[0],c[1]);}}};
 if(k===-53){// a claw of obsidian blades, split by lava
  for(let i=0;i<5;i++){const a=i*1.3+z,o=i?3.2:0,H=i?7+hx(x,i,z)%9:18+R2%12,hot=hx(i,x,z)%2;cone(x+Math.cos(a)*o,z+Math.sin(a)*o,H,i?1.6:2.4,Math.cos(a)*(i?.28:.08),Math.sin(a)*(i?.28:.08),(p,q,b,t)=>hot&&Math.abs(p+Math.sin(q*.6+i)*.8)<.5&&t<.75?[q%3?'#ff6a14':'#ffb03a',1]:[t>.85?'#7a6e80':p+b>1?'#4a4250':(q+p)%5===0?'#5a5060':'#262028']);}return;}
 if(k===-55){// a small lava cone with drips down its side
  const R=4+R1%2;for(let dy=0;dy<=R;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++){const r=Math.hypot(dx,dz),m=R-dy*.72;if(r>m+.3)continue;const core=r<1.6&&dy>=R-1,a=Math.atan2(dz,dx),dr=Math.abs(Math.sin(a*1.5+R1))<.16&&r>m-1.2;if(core&&dy===R)continue;put(v,x+dx,y+dy,z+dz,core?'#ffd050':dr?(dy>R*.5?'#ffa030':'#ff5e14'):hx(dx,dy,dz)%4?'#322c34':'#443c44',core||dr?1:0);}return;}
 if(k===-56){// the ribs of something huge, burnt black
  const n=3+R1%2;for(let i=0;i<n;i++)for(const s of [-1,1])for(let q=0;q<=13;q++){const a=q/13*2.5,H=6.5-Math.abs(i-1)*.8;const px=x+s*Math.sin(a)*5,py=y+(1-Math.cos(a))*H*.62,pz=z+(i-1)*4;put(v,px,py,pz,q>10?'#d8ccb8':q%4===0?'#6a5c58':'#8a7a72');put(v,px,py,pz+1,q>10?'#c8bca8':'#5a4e4c');}for(let q=-7;q<=n*4-4;q++)put(v,x,y+(q%4===0?1:0),z+q,'#6a5c58');return;}
 if(k===-60){// an iron post with a hanging chain and a coal pan
  for(let q=0;q<17;q++)put(v,x,y+q,z,q%5===0?'#5a5862':'#3a3842');for(let q=1;q<6;q++)put(v,x+q,y+16+(q>3?0:0),z,'#3a3842');put(v,x+1,y+15,z,'#3a3842');put(v,x+2,y+14,z,'#3a3842');for(let q=11;q<16;q++)put(v,x+5,y+q,z+(q%2),'#5a5862');for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(Math.abs(a)+Math.abs(b)<4){put(v,x+5+a,y+9,z+b,'#3a3842');if(Math.abs(a)+Math.abs(b)<3){put(v,x+5+a,y+10,z+b,(a+b)%2?'#ff7a1a':'#ffc040',1);}else put(v,x+5+a,y+10,z+b,'#4a4852');}put(v,x+5,y+11,z,'#fff0a0',1);return;}
 if(k===-57){// cloud blossom: a white trunk under round clouds of pink and gold leaves
  const H=13+R1%7,P=[['#ff9ac8','#ffc0e0','#fff0f8'],['#ffd06a','#ffe8a0','#fffbe0'],['#8ad8ff','#c0ecff','#ffffff']][R2%3];let tx=x,tz=z;for(let q=0;q<H;q++){tx=x+Math.round(Math.sin(q*.24+x)*1.4);tz=z+Math.round(Math.cos(q*.2+z)*1.1);const r=q<3?1:0;for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)put(v,tx+a,y+q,tz+b,q%4===0?'#c8ccdc':'#f4f4fa');put(v,tx+1,y+q,tz,'#dcdfea');}
  for(let i=0;i<5;i++){const a=i*1.26+R1,o=i?4.2:0,cy=y+H+(i?hx(i,x,z)%4-2:2),r=i?3.1:4.2;for(let dy=-3;dy<=4;dy++)for(let dz=-5;dz<=5;dz++)for(let dx=-5;dx<=5;dx++){const q=dx*dx+dz*dz+dy*dy*1.9;if(q>r*r)continue;const px=tx+Math.cos(a)*o+dx,pz=tz+Math.sin(a)*o+dz,h=hx(px|0,cy+dy,pz|0)%10;put(v,px,cy+dy,pz,dy>r*.35?P[h<6?2:1]:dy<-r*.3?P[0]:P[h<4?0:1]);}}
  for(let i=0;i<5;i++)put(v,x+hx(i,x)%11-5,y,z+hx(i,z,2)%11-5,P[1]);return;}
 if(k===-58){// sky crystals
  for(let i=0;i<4;i++){const a=i*1.7+R1,H=i?5+hx(x,i,z)%5:10+R2%6;cone(x+(i?Math.cos(a)*2.4:0),z+(i?Math.sin(a)*2.4:0),H,i?1.1:1.7,i?Math.cos(a)*.22:0,i?Math.sin(a)*.22:0,(p,q,b,t)=>[t>.8?'#ffffff':p>0?'#8ae4ff':b>0?'#5ab8ff':'#c0f4ff',t>.55?1:0]);}return;}
 if(k===-59){// a pinwheel flower and round bushes
  if(R1%3){const R=2+R1%2,c=R2%2?['#5ad888','#8af2ae','#ffe48a']:['#4ac0a0','#7ae8c8','#ffffff'];for(let dy=0;dy<=R;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dz*dz+dy*dy*1.3<=R*R+.8){const h=hx(x+dx,dy,z+dz)%12;put(v,x+dx,y+dy,z+dz,h===0?c[2]:h<7?c[0]:c[1]);}return;}
  for(let q=0;q<9;q++)put(v,x,y+q,z,q%3?'#4ac078':'#3aa868');put(v,x+1,y+3,z,'#5ad888');put(v,x-1,y+5,z,'#5ad888');for(let i=0;i<4;i++)for(let q=1;q<=3;q++){const [a,b]=[[1,0],[0,1],[-1,0],[0,-1]][i];put(v,x+a*q,y+9+b*q,z+1,i%2?'#ffffff':'#4a9aff');if(q>1)put(v,x+a*q-b,y+9+b*q+a,z+1,i%2?'#ffffff':'#7ab8ff');}put(v,x,y+9,z+1,'#ffd45a',1);return;}
 if(k===-61){// glowing anemone
  const c=[['#8a2a6a','#ff7ad0','#ffd8f4'],['#1a5a8a','#5ad0ff','#e0fbff'],['#6a4a1a','#ffc05a','#fff4d0']][R1%3];for(let dy=0;dy<=2;dy++)for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dz)<4-(dy===1?1:0))put(v,x+dx,y+dy,z+dz,(dx+dz)%2?c[0]:c[1]);for(let i=0;i<13;i++){const a=i*2.4,r=.5+(i%4)*.55,L=4+hx(i,x,z)%4;for(let q=0;q<L;q++)put(v,x+Math.cos(a)*(r+q*.32),y+3+q,z+Math.sin(a)*(r+q*.32),q===L-1?c[2]:c[1],q>L-3?1:0);}return;}
 if(k===-62){// an old jar or a ship's wheel, half buried
  if(R1%2){for(let q=0;q<9;q++){const r=q<1?1.4:q<5?2.6:q<6?1.8:q<8?1:1.8;for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++)if(Math.hypot(a,b)<=r)put(v,x+a+(q>>2),y+q,z+b,q===3?(a+b&1?'#e8d8a8':'#2a4a5a'):hx(a,q,b)%7===0?'#4fa888':'#b8643a');}return;}
  for(let i=0;i<40;i++){const a=i/40*6.283;for(const r of [5,6])put(v,x+Math.cos(a)*r,y+3+Math.sin(a)*r,z+(r===5?0:0),i%5===0?'#c9963e':'#5a4030');}for(let i=0;i<4;i++)for(let r=-7;r<=7;r++){const a=i*Math.PI/4+.2;if(3+Math.sin(a)*r>-1)put(v,x+Math.cos(a)*r,y+3+Math.sin(a)*r,z,Math.abs(r)>6?'#c9963e':'#6a4c38');}return;}
 if(k===-63){// a crooked lantern post with a crow
  let px=x;for(let q=0;q<18;q++){px=x+Math.round(Math.sin(q*.3+R1)*1.1);put(v,px,y+q,z,q%4?'#3a3038':'#4a3e46');}const s=R2%2?1:-1;for(let q=1;q<6;q++)put(v,px+s*q,y+17+(q<3?1:0),z,'#3a3038');for(let q=11;q<=15;q++)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const e=q===11||q===15,co=a&&b;if(e||co)put(v,px+s*5+a,y+q,z+b,'#241c22');else if(!a&&!b||true)put(v,px+s*5+a,y+q,z+b,q===13&&!a&&!b?'#fff0b0':'#ff9a30',1);}put(v,px+s*5,y+16,z,'#241c22');
  if(R1%2){for(const [a,b,c2] of [[0,19,0],[0,20,0],[0,19,-1],[0,20,1],[0,21,1],[0,18,-2]])put(v,px+a,y+b,z+c2,'#120e16');put(v,px,y+21,z+2,'#c9963e');put(v,px+1,y+21,z+1,'#ff5a4a',1);}return;}
 if(k===-64){// skulls and old bones among roots
  for(let i=0;i<4;i++){const a=i*1.6+R1;for(let q=0;q<6;q++)put(v,x+Math.cos(a+q*.12)*(q+1),y+(q<2?1:0),z+Math.sin(a+q*.12)*(q+1),'#3c3038');}for(let i=0;i<2;i++){const px=x+(i?3:-1),pz=z+(i?-1:2);for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++)for(let q=0;q<3;q++)if(!(q===2&&a&&b))put(v,px+a,y+q,pz+b,hx(a,q,b)%4?'#e0d6be':'#c4b898');for(const a of [-1,1])put(v,px+a,y+1,pz+1,R2%3===0?'#8af0ff':'#17121a',R2%3===0?1:0);}return;}
 if(k===-65){// old headstones, crooked, with moss (Haunted Grove)
  const K=R1%3,ln=(R2%3-1)*.14,C=['#3b3648','#575168','#6b6480','#9a92ac'],W=K===2?1:2,H=K===2?9:7+R2%3;for(let q=0;q<H;q++)for(let a=-W;a<=W;a++)for(let b=0;b<=1;b++){if(K<2&&q>H-3&&Math.abs(a)===W&&q>H-2-(K?0:1))continue;const ms=hx(x+a,q>>1,z)%7===0;put(v,x+a+Math.round(q*ln),y+q,z+b,ms?(b?'#45543c':'#80945e'):q===H-1?C[3]:a===-W?C[2]:a===W||b?C[0]:C[1]);}
  if(K===2){for(let a=-3;a<=3;a++)put(v,x+a+Math.round(6*ln),y+6,z,Math.abs(a)===3?C[3]:C[1]);for(const [a,b] of [[-1,1],[1,1],[0,2]])put(v,x+a+Math.round(10*ln),y+8+b,z,C[3]);}else for(const [a,q] of [[-1,H-4],[0,H-4],[1,H-4],[0,H-6]])put(v,x+a+Math.round(q*ln),y+q,z-1+1,C[0]);
  for(let a=-W-1;a<=W+1;a++)put(v,x+a,y,z-1,hx(a,x,z)%3?'#4a3a4e':'#5f724c');if(R2%4===0){put(v,x+W+1,y,z-1,'#efe2c0');put(v,x+W+1,y+1,z-1,'#efe2c0');put(v,x+W+1,y+2,z-1,'#ffc64a',1);}return;}
 if(k===-50){// dead, twisted tree with roots, hollow and hanging moss
  const H=20+hx(x,z,1)%12,tc=(a,b,c)=>hx(a,b,c)%5?(hx(a,b,c)%2?'#3a3038':'#463a44'):'#241c22';let tx=x,tz=z;for(let q=0;q<H;q++){tx=x+Math.round(Math.sin(q*.28+x)*1.6);tz=z+Math.round(Math.cos(q*.23+z)*1.4);const r=q<4?2:q<H*.6?1:0;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(Math.abs(dx)+Math.abs(dz)<=r+.5)put(v,tx+dx,y+q,tz+dz,tc(tx+dx,q,tz+dz));
   if(q>6&&q%3===0){const a=hx(x,q,z)%628/100,L=4+hx(z,q,x)%6;for(let i=1;i<=L;i++){const px=Math.round(tx+Math.cos(a)*i),py=y+q+Math.round(i*.55),pz=Math.round(tz+Math.sin(a)*i);put(v,px,py,pz,tc(px,py,pz));if(i>L-3){put(v,px,py+1,pz,'#463a44');}if(i===L-1)for(let m=1;m<3+hx(q,x,z)%5;m++)put(v,px,py-m,pz,m%2?'#6a7a5a':'#586848');}}}
  for(let i=0;i<5;i++){const a=i*1.26+x;for(let q=2;q<6;q++)put(v,x+Math.cos(a)*q,y+(q<4?1:0),z+Math.sin(a)*q,'#3a3038');}if(hx(x,z,8)%3===0)for(const d of [-1,1]){put(v,x+Math.round(Math.sin(7*.28+x)*1.6)+d,y+9,z+Math.round(Math.cos(7*.23+z)*1.4)+d*2,'#ffb050',1);put(v,x+Math.round(Math.sin(7*.28+x)*1.6)+d,y+8,z+Math.round(Math.cos(7*.23+z)*1.4)+d*2,'#ff7a1a',1);}return;}
 if(k===-51){// coral: branching, tube or brain
  const kind=hx(x,z,3)%3,P=[['#c83a62','#ff6a8a','#ffb0c0'],['#d8702a','#ffa84a','#ffe0a0'],['#7a3ad0','#b06aff','#e0c0ff'],['#1a9a90','#4ad8c8','#c0fff4']][hx(x,z,4)%4];
  if(kind===0)for(let i=0;i<7;i++){let a=i*.9+x,px=x,pz=z;const H=7+hx(x,i,z)%9;for(let q=0;q<H;q++){px+=Math.cos(a)*.42;pz+=Math.sin(a)*.42;if(q%4===3)a+=(hx(i,q,x)%100)/50-1;const c=q>H-3?P[2]:q%3?P[1]:P[0];put(v,px,y+q,pz,c,q>H-3?1:0);put(v,px+1,y+q,pz,c,q>H-3?1:0);}}
  else if(kind===1)for(let i=0;i<6;i++){const px=x+hx(x,i,1)%7-3,pz=z+hx(z,i,2)%7-3,H=4+hx(i,x,z)%9;for(let q=0;q<H;q++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz&&q>H-3)continue;if(Math.abs(dx)+Math.abs(dz)>1)continue;put(v,px+dx,y+q,pz+dz,q===H-1?P[2]:(q+dx)%3?P[1]:P[0],q===H-1?1:0);}}
  else{const R=4+hx(x,z,6)%2;for(let dy=0;dy<=R;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++)if(dx*dx+dz*dz+dy*dy*1.5<=R*R+1)put(v,x+dx,y+dy,z+dz,Math.sin(dx*1.3+Math.sin(dz*.9)*1.6+dy)>.1?P[1]:P[0]);}return;}
 if(k===-52){for(let i=0;i<3;i++){const px=x+hx(x,i,z)%5-2,pz=z+hx(z,i,x)%5-2,H=16+hx(i,x,z)%26;for(let q=0;q<H;q++){const sx=Math.round(Math.sin(q*.22+i+x)*1.6);put(v,px+sx,y+q,pz,q%3?'#2f7a48':'#3a8e54');if(q%3===1&&q>2){const s=q%2?1:-1;for(let l=1;l<=3;l++)put(v,px+sx+s*l,y+q+(l>1?1:0),pz,l===3?'#8ad87a':'#4aa85e');}}put(v,px+Math.round(Math.sin(H*.22+i+x)*1.6),y+H,pz,'#c8ff9a',1);}return;}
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
const WB=()=>T.win?T.win[0]:BACK,WA=()=>T.win?T.win[1]:AHEAD;// the opening film (js/cinema.js) flies the other way and sets its own window
T.bias=20;T.pathX=pathX;
const want=(c,z)=>c.cz>z-WB()&&c.cz<z+WA(),drop=c=>{T.A.freeChunk(c);c.built=false;c.I=c.W=null;};
// build missing chunks, nearest first, for at most ms milliseconds; returns how far (world z) everything is complete
T.stream=function(z,ms){const t0=performance.now();for(const c of T.Q)if(c.built&&!want(c,z)&&!(c.cz>z-WB()-70&&c.cz<z+WA()+70))drop(c);
 while(performance.now()-t0<ms){if(!T.job){let best=null,bd=1e9;for(const c of T.Q)if(!c.built&&want(c,z)){const d=Math.abs(c.cz-z-T.bias)+Math.abs(c.cx-W*BS/2)*.25;if(d<bd){bd=d;best=c;}}if(!best)break;T.job={c:best,g:T.A.chunkG(best)};}
  let r;T.A.within(T.ST,T.job.c.th,()=>{r=T.job.g.next();});if(r.done)T.job=null;}
 let front=1e9;for(const c of T.Q)if(!c.built&&want(c,z))front=Math.min(front,c.cz-CB*BS/2);return front;};
T.free=function(){T.job=null;if(T.Q)for(const c of T.Q)if(c.built)drop(c);T.primed=false;};

/* ---------- per-frame: camera path, visible list, creatures, light, sky, particles ---------- */
const lerpL=(a,b,t)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o;};
const hexRGB=h=>{const v=parseInt(h.slice(1),16);return [v>>16&255,v>>8&255,v&255];},mixHex=(a,b,t)=>{const A=hexRGB(a),B=hexRGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';};
T.mixHex=mixHex;T.mixRgb=(a,b,t)=>{const A=a.match(/\d+/g).map(Number),B=hexRGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';};
const groundY=zw=>{const z=zw/BS,s=T.sky;if(s&&z>s[0][1]&&z<s[s.length-1][1])for(let i=0;i<s.length-1;i++)if(z<=s[i+1][1])return (s[i][3]+(s[i+1][3]-s[i][3])*(z-s[i][1])/(s[i+1][1]-s[i][1]))*BS;return PH*BS;};
const START=60,front0=z=>T.front==null||T.front>z+AHEAD-70;
T.go=function(lock){T.lock=lock;T.z=0;T.ty=null;T.primed=false;T.ff=null;T.out=0;};   // restart the flight, for one biome (0-9) or the whole strip (-1)
T.lockLen=()=>T.lock>=0?(SEG-BL)*BS-START-20:LEN*BS-START-150;
T.prime=(front,zt)=>{if(!T.primed&&front>zt+110){T.primed=true;T.born=T.t;T.bornAt=performance.now();}};
// loading step: build the first stretch of the flight straight away, independent of the frame rate
T.primeG=function*(){for(let i=0;i<4000&&!T.primed;i++){const zt=Math.min(LEN*BS-1,(T.lock>=0?(T.lock*SEG+BL)*BS:0)+T.z+START);T.prime(T.stream(zt,8),zt);yield;}};
T.step=function(dt,cam,G,ms){if(!T.tilesReady)return null;if(T.film)return T.film.step(dt,ms);T.t+=dt;const lk=T.lock>=0&&T.lock<NB,z0=lk?(T.lock*SEG+BL)*BS:0,Lw=T.lockLen();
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

/* ---------- future-world models (also listed in the model viewer) ----------
   Every world has its own mood (owner's choice): the Forge is brutal, the sky bright, the reef mysterious, the grove creepy.
   Each has a landmark (tr_anvil, tr_temple, tr_galleon, tr_face) and a guardian (tr_colossus, tr_griffin, tr_angler, tr_banshee). */
function* futureModels(A){const {V,put,get,box,part,model,reg}=A,hx=(a,b,c=0)=>Math.floor(h1(a,b,c)*1e6),S=Math.sin,C=Math.cos,PI=Math.PI;
 const fn=(f,x,y,z,q)=>typeof f==='function'?f(x,y,z,q):f,pt=(v,x,y,z,f,g,q)=>{const c=fn(f,Math.round(x),Math.round(y),Math.round(z),q);if(c==null)return;if(Array.isArray(c))put(v,x,y,z,c[0],c[1]);else put(v,x,y,z,c,g);};
 const el=(v,cx,cy,cz,rx,ry,rz,f,g)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)pt(v,x,y,z,f,g,q);}};
 const seg=(v,a,b,r0,r1,f,g)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*1.5)+1;for(let i=0;i<=n;i++){const t=i/n,r=Math.max(.5,r0+(r1-r0)*t);el(v,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,r,r,r,f,g);}};
 // a curved horn, claw, tusk or root through three points
 const horn=(v,a,b,c,r0,r1,f,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.4);for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.45,r0+(r1-r0)*t);el(v,p(0),p(1),p(2),r,r,r,f?(x,y,z)=>fn(f,x,y,z,t):f,g);}};
 const chain=(v,x,y0,y1,z,c=['#3a3438','#5a545c'])=>{for(let y=y0;y<=y1;y++){const k=(y-y0)%4,w=k===0||k===3?0:1;if(Math.floor((y-y0)/4)%2){put(v,x-w,y,z,c[0]);put(v,x+w,y,z,c[1]);}else{put(v,x,y,z-w,c[0]);put(v,x,y,z+w,c[1]);}}};
 const opt=(info,anims,lights)=>({cat:'Future worlds',info,anims,lights}),P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.025,...o}),mk=(id,name,h,parts,info,anims,lights)=>reg(id,model(name,'tour',h,parts,opt(info,anims,lights)));
 // materials
 const BAS=(x,y,z)=>{const h=hx(x+90,y,z+90)%100;return h<8?'#5c5258':h<40?'#322c32':h<75?'#3c353b':'#262126';},IRON=(x,y,z)=>{const h=hx(x+90,y,z+90)%100;return h<6?'#7c4a34':h<16?'#6a6670':h<60?'#4a4852':'#3e3c46';},HOT=(x,y,z)=>[['#fff0a0','#ffc040','#ff8a1a','#ff5a10'][hx(x+90,y>>1,z+90)%4],1],
  // cooling lava rock: a few long, connected cracks (borders of big cells) that glow deep red to orange, never dots
  CRK=(x,y,z)=>{let a=1e9,b=1e9;const c=7.5,i=Math.floor(x/c),j=Math.floor(y/c),k=Math.floor(z/c);for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++)for(let r=-1;r<=1;r++){const e=Math.hypot(x-(i+p+.15+.7*h1(i+p,j+q,k+r))*c,y-(j+q+.15+.7*h1(j+q,k+r,i+p+7))*c,z-(k+r+.15+.7*h1(k+r,i+p,j+q+13))*c);if(e<a){b=a;a=e;}else if(e<b)b=e;}const g=b-a;return g<.7?[hx(x>>1,y>>1,z>>1)%4?'#ff6a14':'#ffa83a',1]:g<1.5?'#6a2016':BAS(x,y,z);},
  MAR=(x,y,z)=>{const h=Math.abs(S(x*.3+y*.22+S(z*.35)*1.7));return h<.07?'#d8b86a':hx(x+90,y,z+90)%100<30?'#eef0fa':'#fbfaff';},GOLD=(x,y,z)=>['#ffd45a','#f0b838','#ffe48a'][hx(x+90,y,z+90)%3],WOOD=(x,y,z)=>y%3===0?'#4a3222':hx(x>>1,y,z>>2)%3?'#7a5236':'#6a4630',
  STO=(x,y,z)=>{const h=hx(x+90,y,z+90)%100;return h<14?'#4f8a72':h<20?'#7ad0a8':h<55?'#7f97a4':h<80?'#6f8794':'#92aab4';},BRK=(x,y,z)=>{const g=Math.abs(S(x*.9+S(y*.16)*1.6)*S(z*.9+S(y*.2)*1.2));return g<.12?'#17121a':hx(x+90,y>>2,z+90)%5?'#3c3038':'#4c3e48';},BONE=(x,y,z)=>hx(x+90,y,z+90)%5?'#e6dcc4':'#c8b898';

 /* ===== Volcano Forge: brutal ===== */
 // smeltery: a horned iron skull with a furnace in its jaws, chimneys, chains, an anvil in front
 {const v=V(-24,0,-16,24,52,22),sm=V(-9,40,-9,9,64,9),glow=V(-9,4,0,9,16,14);
  for(let y=0;y<=3;y++)box(v,-21+y,y,-14+y,21-y,y,18-y,BAS);for(let k=0;k<26;k++){const x=hx(k,1)%41-20,z=hx(k,2)%31-13;el(v,x,3,z,2.4,1.6,2.4,BAS);}
  // hall: riveted iron plates, narrowing to the top
  for(let y=4;y<=30;y++){const w=16-Math.max(0,y-18)*.55,d=11-Math.max(0,y-18)*.45;for(let z=-Math.floor(d);z<=d;z++)for(let x=-Math.floor(w);x<=w;x++){const e=Math.abs(x)>w-2||Math.abs(z)>d-2||y>28;if(!e)continue;const r=y%7===4||(x+40)%8===0;put(v,x,y,z,r&&y%7===4&&(x+z+80)%4===0?'#8a8690':r?'#2c2a32':IRON(x,y,z));}}
  // skull front: brow, eyes, nose, furnace mouth with teeth
  for(let y=5;y<=27;y++)for(let x=-12;x<=12;x++){const w=y<17?9.5:12-Math.max(0,y-23)*.9;if(Math.abs(x)>w)continue;const ey=Math.hypot((Math.abs(x)-5.2)/3.2,(y-21)/2.4-(5.2-Math.abs(x))*.12)<1,no=y>=15&&y<=18&&Math.abs(x)<=(18-y)*.6,mo=y>=5&&y<=13&&Math.abs(x)<=7;const dz=12+Math.round(Math.sqrt(Math.max(0,1-(x/14)**2))*2)+(y>22&&y<25?1:0);
   if(ey||no){put(v,x,y,11,ey?'#ff8a1a':'#120c0e',ey?1:0);continue;}if(mo)continue;for(let z=10;z<=dz;z++)put(v,x,y,z,z===dz&&hx(x,y,7)%9===0?'#7c4a34':IRON(x,y,z));}
  for(const [x,h] of [[-6,3],[-4,2],[-1,3],[2,2],[4,3],[6,2]])for(let k=0;k<h;k++){put(v,x,13-k,14,'#b8b4bc');put(v,x+1,13-k,14,'#8a8690');}for(const x of [-5,-2,1,4])for(let k=0;k<2;k++)put(v,x,5+k,14,'#b8b4bc');
  for(let y=5;y<=13;y++)for(let x=-7;x<=7;x++)put(glow,x,y,8+(hx(x,y,2)%3===0?1:0),['#fff6c0','#ffd050','#ff9a20','#ff6a10'][Math.min(3,Math.floor(Math.hypot(x*.6,y-6)*.55+hx(x,y,4)%2*.6))],1);
  for(const s of [-1,1]){horn(v,[s*11,24,9],[s*23,25,14],[s*20,41,17],3,.6,(x,y,z,t)=>t>.8?['#ff7a1a',1]:(Math.floor(t*14)%3?'#3a343a':'#5a525a'));for(let y=20;y<=46;y++){const r=y>43?4.4:3.4;for(let a=0;a<30;a++){const w=a/30*6.283;put(v,s*9+C(w)*r,y,-6+S(w)*r,y%6===0||y>43?'#2c2a32':y>40&&hx(a,y)%4===0?'#ff7a1a':IRON(a,y,s+3),y>40&&y<44&&hx(a,y)%4===0?1:0);}}chain(v,s*17,6,26,12);}
  // lava trough and anvil
  for(let x=-19;x<=10;x++)for(let z=15;z<=18;z++){const e=z===15||z===18||x===-19||x===10;put(v,x,4,z,e?'#2c2a32':'#ff8a1a',e?0:1);if(e)put(v,x,5,z,'#4a4852');}
  box(v,14,4,15,18,7,18,IRON);box(v,12,8,14,20,10,19,(x,y,z)=>y===10?'#8a8690':IRON(x,y,z));box(v,21,9,16,23,10,17,IRON);box(v,15,11,16,17,11,17,'#ffb040',1);
  for(let k=0;k<11;k++){const y=43+k*2,r=2.4+k*.3;for(const s of [0,1])el(sm,(hx(k,s,1)%5)-2+(s?4:-4),y,(hx(k,s,2)%5)-2,r*.75,1.9,r*.75,(x,yy,z)=>k<2?['#ff8a2a',1]:hx(x,yy,z)%3?'#4a4248':'#5a5258');}
  mk('tr_forge','Skull smeltery',52,[P('b',v),P('glow',glow,[0,9,8],0,{noise:0}),P('smoke',sm,[0,44,-6],0)],'Volcano Forge · an iron skull with a furnace in its jaws. It never stops burning',['Idle'],[[0,9,16,'#ff7a1a',52,1],[-5,21,14,'#ff8a1a',14,0],[5,21,14,'#ff8a1a',14,0]]);}yield;
 // magma imp: a hunched, clawed little devil of cracked basalt
 {const b=V(-7,4,-6,7,17,7),h=V(-9,13,-2,9,28,12),j=V(-5,12,1,5,17,12),ps=[];
  el(b,0,11,0,4.6,4.4,4,CRK);el(b,0,14,1.5,5.6,3.4,3.8,CRK);el(b,0,7.5,-.5,3.2,2.6,2.8,BAS);el(b,0,11.5,3.4,2.2,2.4,1.4,HOT);for(let k=0;k<4;k++)el(b,0,16-k*2.4,-3.6-(k%2)*.4,.8,1.4,1.4,'#221c20');
  el(h,0,19,4.5,4.4,3.6,4.2,BAS);el(h,0,17.5,8,3,1.6,2.4,BAS);for(const s of [-1,1]){horn(h,[s*3,21,3],[s*8,23,2],[s*6,27.5,5],1.3,.5,(x,y,z,t)=>t>.6?['#ffb040',1]:'#2a2428');for(let k=0;k<2;k++)put(h,s*(2+k),20+k*.6,8,k?'#ff8a1a':'#fff0a0',1);put(h,s*2,21,8,'#1a1416');put(h,s*3,22,8,'#1a1416');horn(h,[s*4,19,3],[s*7,19,2],[s*8.4,21,0],1.1,.5,BAS);put(h,s*2,16,10,'#e6dcc4');put(h,s*2,15,10,'#e6dcc4');}for(const x of [-1,1])put(h,x,16,10,'#c8b898');
  el(j,0,14.6,6.4,2.8,1.4,4,BAS);for(let x=-1;x<=1;x++)for(let z=5;z<=9;z++)put(j,x,16,z,'#ff7a1a',1);for(const s of [-1,1]){put(j,s*3,16,9,'#e6dcc4');put(j,s*2,16,10,'#e6dcc4');}
  ps.push(P('body',b,[0,8,0]),P('head',h,[0,16,3],0),P('jaw',j,[0,15.5,4],1));
  for(const [n,s] of [['L',-1],['R',1]]){const u=V(-13,6,-3,13,17,5),f=V(-15,0,-2,15,10,9),l=V(-7,2,-3,7,10,5),t=V(-7,0,-4,7,5,6);seg(u,[s*5.5,14.5,1],[s*9.5,8.5,1.5],2,1.4,CRK);seg(f,[s*9.5,8.5,1.5],[s*10,3.6,4.5],1.4,1.9,BAS);for(const k of [-1,0,1])horn(f,[s*10+k*1.4,3,5.4],[s*10+k*1.8,2,8],[s*10+k*1.6,.4,7.6],.7,.45,HOT);
   seg(l,[s*2.6,8,0],[s*4,4.6,1.8],1.9,1.5,CRK);seg(t,[s*4,4.6,1.8],[s*3.6,1,0],1.3,1,BAS);box(t,s*3.6-1,0,-1,s*3.6+1,0,3,BAS);for(const k of [-1,1])put(t,s*3.6+k,0,4,'#ff8a1a',1);
   ps.push(P('uA'+n,u,[s*5.5,14.5,1],0),P('fA'+n,f,[s*9.5,8.5,1.5],ps.length),P('uL'+n,l,[s*2.6,8,0],0),P('sh'+n,t,[s*4,4.6,1.8],ps.length+2));}
  let par=0;for(let k=0;k<3;k++){const t=V(-3,3,-18,3,12,-2),z=-3-k*4.4,y=7-k*.6+(k===2?1:0);seg(t,[0,y,z],[0,y-(k<2?.6:-1.4),z-4.4],1.5-k*.35,1.2-k*.35,k===2?HOT:BAS);if(k===2){el(t,0,y+1.6,z-4.6,1.6,1.9,1.6,HOT);}ps.push(P('t'+k,t,[0,y,z],par));par=ps.length-1;}
  mk('tr_imp','Magma imp',26,ps,'Volcano Forge · a clawed little devil of cracked basalt. It runs on its knuckles and spits embers',['Idle','Move','Attack'],[[0,12,5,'#ff7a1a',20,0]]);}yield;
 // guardian: slag colossus. A furnace for a chest, a hammer for one hand, a claw for the other, broken chains
 {const b=V(-24,18,-17,24,64,18),hd=V(-13,50,-6,13,74,18),jw=V(-8,48,4,8,58,18),gl=V(-9,30,8,9,48,16),ps=[];
  seg(b,[0,24,0],[0,34,0],8.5,9.5,CRK);el(b,0,44,-1,18,13,12,(x,y,z,q)=>q>.72?((y+60)%9===0?'#2c2a32':z>4&&Math.abs(x)<10&&y>32&&y<50?null:IRON(x,y,z)):CRK(x,y,z));el(b,0,55,-5,13,6,8,IRON);
  for(let y=32;y<=48;y++)for(let x=-9;x<=9;x++){const q=Math.hypot(x/9,(y-40)/8.4);if(q>1)continue;for(let z=0;z<=14;z++)put(b,x,y,z,null);put(gl,x,y,8+(hx(x,y,1)%3),q<.35?'#fff6c0':q<.6?'#ffd050':q<.82?'#ff9a20':'#ff5a10',1);if(q>.84)for(let z=6;z<=12;z++)put(b,x,y,z,'#2c2a32');}for(let x=-8;x<=8;x+=4)for(let y=32;y<=48;y++)if(Math.hypot(x/9,(y-40)/8.4)<.9)put(b,x,y,12,'#5a5862');for(const y of [36,44])for(let x=-8;x<=8;x++)if(Math.hypot(x/9,(y-40)/8.4)<.95)put(b,x,y,12,'#5a5862');
  for(const [x,z,h,dx] of [[-8,-10,14,-.35],[0,-13,17,0],[8,-10,14,.35],[-14,-6,10,-.7],[14,-6,10,.7]])horn(b,[x,52,z],[x+dx*8,52+h*.6,z-5],[x+dx*14,52+h,z-4],2.8,.6,(X,Y,Z,t)=>t>.65?HOT(X,Y,Z):BAS(X,Y,Z));for(const s of [-1,1])for(let k=0;k<5;k++)el(b,s*(4+k*2),26-k%2,8-k,1.6,2.6,1.4,IRON);
  el(hd,0,60,7,7.4,7,7,(x,y,z,q)=>q>.7?IRON(x,y,z):BAS(x,y,z));box(hd,-6,62,12,6,64,14,'#2c2a32');for(const s of [-1,1]){for(let k=0;k<3;k++){put(hd,s*(2+k),60+(k>1?1:0),14,'#fff0a0',1);put(hd,s*(2+k),61+(k>1?1:0),14,'#ff8a1a',1);}horn(hd,[s*6,62,6],[s*13,63,7],[s*11.5,72.5,14],2.4,.5,(x,y,z,t)=>t>.75?HOT(x,y,z):(Math.floor(t*12)%3?'#3a343a':'#5a525a'));for(const k of [0,1])for(let y=0;y<3-k;y++)put(hd,s*(2+k*2),56-y,14,'#b8b4bc');}el(hd,0,57,12,4.6,2,2.6,IRON);
  el(jw,0,53,9,6,3,6,IRON);for(let x=-3;x<=3;x++)for(let z=8;z<=13;z++)put(jw,x,55,z,'#ff8a1a',1);for(const x of [-5,-3,0,3,5])for(let k=0;k<2;k++)put(jw,x,55+k,14-Math.abs(x)*.3,'#b8b4bc');
  ps.push(P('body',b,[0,26,0]),P('glow',gl,[0,40,8],0,{noise:0}),P('head',hd,[0,56,3],0),P('jaw',jw,[0,55,5],2));
  for(const [n,s] of [['L',-1],['R',1]]){const u=V(-34,28,-9,34,60,9),f=V(-40,-2,-12,40,34,16);el(u,s*20,51,-1,8,7.4,8,(x,y,z,q)=>q>.7?IRON(x,y,z):null);for(let k=0;k<3;k++)horn(u,[s*(18+k*3),57-k*2,-3+k*3],[s*(21+k*3),60-k*2,-3+k*3],[s*(23+k*3),59-k,-3+k*3],1.3,.5,'#8a8690');seg(u,[s*20,49,0],[s*25,32,1],5.4,4.6,CRK);
   seg(f,[s*25,32,1],[s*26,17,5],5,5.6,(x,y,z)=>y%6===0?'#2c2a32':IRON(x,y,z));if(s>0){// hammer
     box(f,17,2,-3,35,15,13,(x,y,z)=>{const e=(x===17||x===35)+(y===2||y===15)+(z===-3||z===13);return e>1?'#8a8690':(x+z)%9===0&&e?'#2c2a32':y<5&&hx(x,y,z)%4===0?['#ff8a1a',1]:IRON(x,y,z);});box(f,20,0,0,32,1,10,(x,y,z)=>HOT(x,y,z));}
    else{el(f,-26,12,6,6,5.4,6,CRK);for(const [dx,dz] of [[-5,3],[-2,6],[2,6.5],[5,3]])horn(f,[-26+dx,10,6+dz],[-26+dx*1.6,5,8+dz*1.3],[-26+dx*1.2,0,6+dz],2.2,.6,(x,y,z,t)=>t>.6?HOT(x,y,z):BAS(x,y,z));}
   chain(f,s*31,s>0?17:12,30,-3);ps.push(P('uA'+n,u,[s*19,50,0],0),P('fA'+n,f,[s*25,32,1],ps.length));
   const l=V(-17,10,-9,17,28,9),t=V(-18,0,-10,18,16,14);seg(l,[s*7,25,0],[s*10,14,2],6,5.4,CRK);seg(t,[s*10,14,2],[s*10,4,-1],5.2,5.6,(x,y,z)=>y%5===0?'#2c2a32':IRON(x,y,z));box(t,s*10-6,0,-6,s*10+6,3,9,(x,y,z)=>y===0?'#2c2a32':IRON(x,y,z));for(const k of [-4,0,4])box(t,s*10+k-1,0,10,s*10+k+1,1,12,'#b8b4bc');ps.push(P('uL'+n,l,[s*7,25,0],-1),P('sh'+n,t,[s*10,14,2],ps.length));}
  mk('tr_colossus','Slag Colossus',74,ps,'Volcano Forge · guardian. A furnace for a heart, a hammer for a hand. It broke the chains that held it',['Idle','Walk','Smash','Roar'],[[0,40,16,'#ff7a1a',70,1],[0,60,18,'#ffb040',18,2]]);}yield;
 // landmark: the great anvil, hung on chains between four basalt claws, lava pouring over its edge
 {const v=V(-36,0,-30,36,82,30),an=V(-24,24,-13,28,60,13),fl=V(-20,2,-10,20,46,16),FK=[];
  for(let y=0;y<=5;y++)for(let z=-27;z<=27;z++)for(let x=-31;x<=31;x++){const r=Math.hypot(x/31,z/27)+hx(x>>2,z>>2,3)%10/110;if(r>1-y*.04)continue;if(r<.6-y*.01&&y>=3){if(y===3)put(v,x,y,z,hx(x,z,5)%5?(hx(x>>1,z>>1,6)%3?'#ff7a1a':'#ffb030'):'#5a221a',1);continue;}put(v,x,y,z,BAS(x,y,z));}
  for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){horn(v,[sx*27,3,sz*22],[sx*37,42,sz*28],[sx*17,75,sz*7],7.4,2.2,(x,y,z,t)=>t>.93?HOT(x,y,z):CRK(x,y,z));for(let k=0;k<4;k++)horn(v,[sx*(29+k*1.5),14+k*13,sz*(23+k)],[sx*(34),18+k*13,sz*(27)],[sx*35,23+k*13,sz*28],2,.5,BAS);chain(an,sx*14,56,59,sz*6);chain(v,sx*15,58,72,sz*6,['#4a4852','#6a6670']);}
  // anvil
  box(an,-9,25,-8,9,28,8,IRON);for(let y=29;y<=37;y++){const w=6+Math.abs(y-33)*.7;box(an,-w,y,-w*.8,w,y,w*.8,IRON);}for(let y=38;y<=48;y++)for(let x=-18;x<=27;x++){const w=x>13?Math.max(0,(27-x)*.62):10,yy=x>13?48-(27-x)*.75:38;if(y<yy)continue;for(let z=-Math.floor(w);z<=w;z++){const e=y===48||Math.abs(z)===Math.floor(w)&&y>45;put(an,x,y,z,e?(hx(x,y,z)%4?'#8a8690':'#a8a4ae'):IRON(x,y,z));}}box(an,-22,40,-7,-19,47,7,IRON);
  for(let x=-10;x<=10;x++)for(let y=41;y<=45;y++){const q=Math.abs(x)+Math.abs(y-43)*2;if(q===8||q===4||x%7===0&&y===43)put(an,x,y,10,'#ff8a1a',1);}for(let x=-15;x<=12;x++)for(let z=-7;z<=9;z++)if(Math.hypot((x+1)/14,(z-1)/8)<1)put(an,x,49,z,hx(x>>1,z>>1,2)%4?'#ffa030':'#fff0a0',1);for(const s of [-1,1])for(const z of [-6,6]){box(an,s*14-2,49,z-2,s*14+2,51,z+2,'#2c2a32');chain(an,s*14,52,58,z);}
  for(let k=0;k<3;k++){const f=V(-18,2,8,18,50,16);for(const [x,w,z] of [[-7,3,11],[3,2,11],[9,1,11]])for(let y=3;y<=49;y++)for(let i=-w;i<=w;i++){if(Math.abs(i)===w&&hx(i,y+k*4,x)%3===0)continue;const h=hx(x+i,(y+k*5)>>2,k)%6;put(f,x+i,y,z+(y>46?-(y-46)*.5:0)+(Math.abs(i)<w?1:0),h===0?'#fff6c0':h<3?'#ffb030':'#ff6a10',1);}FK.push(P('f'+k,f,[0,48,10],1,{noise:0}));}
  mk('tr_anvil','The Chained Anvil',80,[P('b',v),P('an',an,[0,70,0],0),...FK],'Volcano Forge · landmark. An anvil as big as a house, chained between basalt claws, with lava pouring over it',['Idle'],[[0,10,12,'#ff7a1a',90,0],[0,50,0,'#ffa030',60,1]]);}yield;

 /* ===== Sky Islands: bright ===== */
 // airship: gilded hull, ribbed striped envelope, side sails, two propellers
 {const hu=V(-9,-6,-24,9,16,26),ba=V(-13,16,-29,13,44,29),mkP=()=>V(-22,-12,-26,22,18,-8),sl=[V(-28,2,-10,-6,20,12),V(6,2,-10,28,20,12)],fl=V(-1,2,-40,1,16,-22);
  for(let z=-20;z<=22;z++){const t=(z+20)/42,w=6.6*Math.sin(Math.min(1,.25+t*1.9)*PI/2)*(t>.75?1-((t-.75)/.25)**2*.95:1),up=t>.6?(t-.6)**2*26:t<.2?(.2-t)**2*70:0,b=-4+up*.75;for(let y=Math.floor(b);y<=5+up;y++){const r=w*Math.sqrt(Math.max(0,1-((5+up-y)/(9.4))**2));for(let x=-Math.floor(r);x<=r;x++){const e=Math.abs(x)>r-1.5||y<b+1.5;if(!e&&y<3+up)continue;if(!e&&y>3+up)continue;put(hu,x,y,z,y>4+up?GOLD(x,y,z):!e?'#c89a64':z%6===0?'#7a5236':(y+20)%2?'#a87448':'#94623a');}}}
  horn(hu,[0,10,20],[0,14,25],[0,11,26],1.6,.5,GOLD);for(const s of [-1,1])horn(hu,[0,11,21],[s*5,14,22],[s*7,13,17],1,.5,GOLD);
  box(hu,-4,4,-14,4,10,-3,(x,y,z)=>y===7&&(Math.abs(x)===4?z%3!==0:Math.abs(x)<3)?['#fff0a8',1]:y===10?'#3a7ac8':'#f4ead0');box(hu,-5,11,-15,5,11,-2,'#3a7ac8');for(const x of [-6,6])for(let z=-12;z<=14;z+=5)seg(hu,[x,6,z],[x*.8,17,z*.8],.5,.5,'#d8c08a');for(let z=-1;z<=12;z+=6)for(const s of [-1,1]){put(hu,s*5,7,z,'#ffe48a',1);put(hu,s*5,8,z,GOLD(1,1,1));}
  for(let z=-27;z<=27;z++){const r=11.4*Math.sqrt(Math.max(0,1-(z/28)**2)),n=70;for(let k=0;k<n;k++){const a=k/n*6.283,rib=Math.floor((a+.26)/(6.283/12))%2,x=C(a)*r,y=30+S(a)*r*1.08;for(const q of [0,1])put(ba,x*(1-q*.08),30+(y-30)*(1-q*.08),z,Math.abs(z)%13===0?GOLD(k,1,z):Math.abs(z)>23?'#ffd45a':rib?'#ffffff':'#4a9ae8');}}
  for(const s of [-1,1]){const q=sl[s<0?0:1];for(let k=0;k<=16;k++){const y0=5+k*.35,h=11-k*.55;for(let y=0;y<=h;y++)put(q,s*(8+k),y0+y,2-k*.4+S(y/h*PI)*2,k%5===0?'#c89a64':y===0||y>h-1?GOLD(k,y,1):(y+k)%7===0?'#ffe8c0':'#fffaf0');}}
  for(let k=0;k<16;k++)for(let y=0;y<11-k*.4;y++)put(fl,0,4+y+k*.15,-22-k,y%5===0?'#ffd45a':'#e8604a');
  const prs=[];for(const s of [-1,1]){const p=V(-20,-6,-20,20,10,-15);for(let a=0;a<4;a++)for(let k=0;k<=6;k++)for(const w of [0,1])put(p,s*11+C(a*PI/2)*k+S(a*PI/2)*w*(k>2?1:0),2+S(a*PI/2)*k-C(a*PI/2)*w*(k>2?1:0),-17,k>4?'#ffffff':'#e8d8b0');el(p,s*11,2,-17,1.6,1.6,1.6,GOLD);prs.push(P(s<0?'pL':'pR',p,[s*11,2,-17],0,{noise:0}));seg(hu,[s*5,3,-15],[s*9,2,-15],1,1,GOLD);}
  mk('tr_airship','Skyfarer airship',46,[P('hull',hu),P('bal',ba,[0,30,0],0),P('sL',sl[0],[-7,8,0],0),P('sR',sl[1],[7,8,0],0),P('fl',fl,[0,8,-21],0),...prs],'Sky Islands · a gilded ship under a blue and white balloon, with sails for wings',['Idle'],[[0,8,-2,'#ffe48a',30,0]]);}yield;
 // sky ray: a cloud manta with two-part wings, a crown and a long ribbon tail
 {const b=V(-7,-4,-12,7,6,15),ps=[],TOP=(x,y,z)=>{const s=Math.abs(S(x*.5)*S(z*.42+x*.1));return s<.1?'#bfeaff':hx(x+90,z+90,1)%4?'#3f8fe0':'#4a9eee';};
  el(b,0,0,1,5.6,3,11,(x,y,z)=>y>=0?TOP(x,y,z):(z+30)%4===0?'#cfe2f6':'#ffffff');for(let z=-8;z<=9;z++)put(b,0,3-Math.abs(z)*.16,z,'#ffe48a',z%3===0?1:0);for(const s of [-1,1]){horn(b,[s*4,0,9],[s*5.5,0,14],[s*2.6,-1,14.6],1.4,.6,TOP);el(b,s*4,1.6,7,1.2,1.2,1.2,'#ffffff');put(b,s*5,2,7,'#16223a');put(b,s*5,2,8,'#16223a');for(let k=0;k<4;k++)put(b,s*2.5,-3,4-k*2,'#7aa8d8');}
  ps.push(P('body',b));for(const [n,s] of [['l',-1],['r',1]]){const w=V(-18,-3,-13,18,3,12),w2=V(-32,-2,-14,32,3,8);for(let x=3;x<=29;x++){const f=11*(1-((x-3)/27)**1.5),bk=-10*(1-((x-3)/27)**2.4)-(x-3)*.12,v=x<=15?w:w2;for(let z=Math.floor(bk);z<=f-(x-3)*.18;z++){const e=z<=bk+1.2||z>=f-(x-3)*.18-1.2;const th=x<9?1:0;for(let y=-th;y<=th;y++)put(v,s*x,y,z,y<0?'#ffffff':e?'#ffe48a':TOP(x,y,z),0);if(!th)put(v,s*x,-1,z,'#ffffff');}}
   ps.push(P('w'+n,w,[s*4,0,0],0),P('w'+n+'2',w2,[s*15.5,0,-1],ps.length));}
  let par=0;for(let k=0;k<4;k++){const t=V(-3,-2,-44,3,3,-9),z0=-10-k*8;for(let i=0;i<=8;i++){put(t,0,0,z0-i,k>2?'#ffe48a':'#3f8fe0');if(k<3)put(t,0,-1,z0-i,'#ffffff');if(k===0)for(const s of [-1,1])put(t,s,0,z0-i,'#4a9eee');}if(k===3)for(let i=0;i<6;i++)for(const s of [-1,1])put(t,s*(i<3?i*.7:2-(i-3)*.8),0,z0-8-i+4,'#fff6c0',1);ps.push(P('t'+k,t,[0,0,z0],par));par=ps.length-1;}
  mk('tr_ray','Sky ray',24,ps,'Sky Islands · a manta of the clouds. It rides the wind on wide golden-edged wings',['Idle','Move','Roll'],[[0,3,0,'#ffe48a',16,0]]);}yield;
 // guardian: storm griffin
 {const ps=[],b=V(-12,16,-22,12,48,22),nk=V(-11,36,4,11,64,26),hd=V(-9,52,14,9,72,38),jw=V(-4,54,20,4,60,36),
   FUR=(x,y,z)=>hx(x>>1,y>>1,z>>1)%4?'#e8b25a':'#d89a40',FE=(x,y,z)=>{const r=(Math.floor(y*.7+Math.abs(x)*.5+z*.4)%3+3)%3;return r===0?'#c8d8f0':r===1?'#f4f8ff':'#ffffff';},BL=(x,y,z)=>hx(x>>1,y,z>>1)%3?'#3a78d0':'#5a9af0';
  el(b,0,31,-9,8.5,8.5,12,FUR);el(b,0,34,6,10,11,11,(x,y,z)=>z>6||y>38?FE(x,y,z):FUR(x,y,z));seg(b,[0,40,8],[0,44,12],8,7,FE);for(let k=0;k<12;k++)el(b,0,41-k*.25,8-k*2.2,1.4,1.6,1.4,BL);
  seg(nk,[0,42,9],[0,56,17],8,6,FE);for(let k=0;k<26;k++){const a=k/26*6.283;horn(nk,[C(a)*6,45,12+S(a)*5],[C(a)*8.4,42,12+S(a)*7],[C(a)*9,38,11+S(a)*8],1.4,.5,k%3?'#ffffff':'#c8d8f0');}for(let k=0;k<7;k++)horn(nk,[0,46+k*2.4,3+k*1.6],[0,49+k*2.4,0+k*1.6],[0,52+k*2.2,-1+k*1.8],1.5,.5,BL);
  el(hd,0,60,20,6,6,7,FE);el(hd,0,63,19,6.4,3.4,6.6,(x,y,z)=>hx(x,y,z)%6?'#ffffff':'#dfe9f8');for(let k=0;k<=14;k++){const t=k/14,w=3.6*(1-t)+.6,y=60.5-t*t*7+S(t*PI)*1.4;el(hd,0,y,25+S(t*PI*.62)*9,w,2.6-t*1.6,1.4,t>.7?'#5a4430':GOLD);}
  for(const s of [-1,1]){for(let k=0;k<3;k++){put(hd,s*(4+(k<2?1:0)),61,22+k,k===1?'#16223a':'#ffe04a',k===1?0:1);put(hd,s*5,63-(k>1?1:0),21+k,'#a07838');}for(const [q,L] of [[0,12],[1,9]])horn(hd,[s*(3+q*2),64,17],[s*(5+q*3),69,12],[s*(5+q*4),66+L*.3,17-L],1.8,.5,(x,y,z,t)=>t>.7?'#ffe48a':BL(x,y,z));}
  for(let k=0;k<=9;k++){const t=k/9;el(jw,0,56.8-t*.8,23+k,2.6*(1-t)+.6,1,1.2,t>.8?'#5a4430':'#e0a838');}for(let z=24;z<=30;z++)put(jw,0,58,z,'#d8586a');
  ps.push(P('body',b,[0,32,0]),P('neck',nk,[0,43,10],0),P('head',hd,[0,57,18],1),P('jaw',jw,[0,58,22],2));
  for(const [n,s] of [['L',-1],['R',1]]){const a=V(-34,34,-26,34,56,14),h=V(-74,30,-34,74,58,12);seg(a,[s*8,42,4],[s*30,50,2],3.4,2.4,FE);for(let k=0;k<9;k++){const x=9+k*2.6;for(let i=0;i<15+k*.6;i++)for(const w of [-1,0,1])put(a,s*(x+w*.9+i*.12),43+k*.8-i*.18-Math.abs(w)*.3,1-i,i>11+k*.4?'#3a78d0':i<5?'#ffffff':i%5===0?'#c8d8f0':'#eef4ff');}
   seg(h,[s*30,50,2],[s*48,48,3],2.4,1.6,FE);for(let k=0;k<11;k++){const an=.05+k*.15,L=17+Math.min(k,7)*2.5,bx=31+k*1.75;for(let i=0;i<L;i++)for(const w of [-1,0,1]){const fx=S(an)*i,fz=-C(an)*i;put(h,s*(bx+fx+w*C(an)*.9),49.5-i*.1-k*.12-Math.abs(w)*.3,1+fz+w*S(an)*.9,i>L-5?'#24509a':i>L-9?'#3a78d0':w===0&&i%2?'#ffe48a':i<6?'#ffffff':'#e4eeff');}}
   ps.push(P('w'+n,a,[s*8,42,4],0),P('h'+n,h,[s*30,50,2],ps.length));
   const f=V(-14,12,2,14,36,16),g=V(-15,0,2,15,18,22),q=V(-14,10,-22,14,34,0),r=V(-14,0,-26,14,16,-4);seg(f,[s*6.5,31,9],[s*8,16,8],4.8,3,FE);seg(g,[s*8,16,8],[s*8,4,11],2.4,1.9,GOLD);for(const [dx,dz] of [[-3,5],[0,7],[3,5],[0,-4]])horn(g,[s*8,3,11],[s*8+dx,4,11+dz*.7],[s*8+dx*1.2,.6,11+dz],1.5,.6,(x,y,z,t)=>t>.65?'#2a2430':GOLD(x,y,z));
   el(q,s*7,26,-12,5,8,7,FUR);seg(q,[s*7,22,-12],[s*8,13,-15],4,2.8,FUR);seg(r,[s*8,13,-15],[s*8,4,-13],2.6,2.2,FUR);el(r,s*8,2,-11,3.4,2.2,4.6,FUR);for(const k of [-2,0,2])put(r,s*8+k,1,-6,'#2a2430');
   ps.push(P('f'+n,f,[s*6.5,31,9],0),P('g'+n,g,[s*8,16,8],ps.length),P('q'+n,q,[s*7,27,-12],0),P('r'+n,r,[s*8,13,-15],ps.length+2));}
  let par=0;for(let k=0;k<3;k++){const t=V(-6,16,-58,6,38,-16),z=-19-k*10;seg(t,[0,33-k*2,z],[0,31-k*2,z-10],2.2-k*.4,1.8-k*.4,FUR);if(k===2)for(let i=0;i<9;i++)for(const w of [-2,-1,0,1,2])if(Math.abs(w)<3-Math.abs(i-4)*.5)put(t,w,27+i*.2,z-8-i,Math.abs(w)>1?'#24509a':'#5a9af0');ps.push(P('t'+k,t,[0,33-k*2,z],par));par=ps.length-1;}
  mk('tr_griffin','Storm griffin',70,ps,'Sky Islands · guardian. Its wing beats call the thunder. It lets only the brave cross the bridges',['Idle','Walk','Fly','Screech'],[[0,61,26,'#ffe48a',18,2]]);}yield;
 // landmark: temple of the four winds: a round marble temple, floating rings and a captive storm
 {const v=V(-32,0,-32,32,50,32),dm=V(-26,46,-26,26,78,26),or=V(-9,20,-9,9,40,9),r1=V(-24,40,-24,24,46,24),r2=V(-17,24,-17,17,28,17),bo=V(-12,14,-12,12,46,12);
  for(let k=0;k<4;k++)for(let z=-31;z<=31;z++)for(let x=-31;x<=31;x++){const r=Math.hypot(x,z);if(r<=31-k*2.6)for(let y=k*2;y<=k*2+1;y++)put(v,x,y,z,r>29.6-k*2.6&&y===k*2+1?GOLD(x,y,z):MAR(x,y,z));}
  for(let z=-22;z<=22;z++)for(let x=-22;x<=22;x++){const r=Math.hypot(x,z),a=Math.atan2(z,x);if(r<21&&Math.abs(S(a*4))<.12&&r>9)put(v,x,7,z,'#ffd45a');if(Math.abs(r-9)<.6)put(v,x,7,z,'#5ad0ff',1);}
  for(let k=0;k<8;k++){const a=k/8*6.283+.39,cx=C(a)*19,cz=S(a)*19;for(let y=8;y<=44;y++){const r=y<11||y>41?3.6:2.5+(y<14||y>39?.6:0);for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++){const q=Math.hypot(x,z);if(q>r)continue;const fl=(Math.floor(Math.atan2(z,x)*3+20))%2;put(v,cx+x,y,cz+z,y===11||y===41?GOLD(x,y,z):fl&&q>r-1?'#d8dcec':MAR(x,y,z));}}}
  for(let y=45;y<=49;y++)for(let z=-24;z<=24;z++)for(let x=-24;x<=24;x++){const r=Math.hypot(x,z);if(r>23-(y===45?1:0)||r<15)continue;put(v,x,y,z,y===47&&r>21?((Math.floor(Math.atan2(z,x)*16)&1)?'#3a78d0':'#ffd45a'):y===49&&r>21.6?GOLD(x,y,z):MAR(x,y,z));}
  // open dome: ribs of gold, blue glass between them, a winged finial
  for(let y=50;y<=68;y++){const R=21*Math.sqrt(Math.max(0,1-((y-50)/19)**2));for(let a=0;a<200;a++){const w=a/200*6.283,rib=Math.abs(S(w*6))<.2;if(!rib&&(y-50)%6!==0&&y>56&&hx(a,y,3)%7===0)continue;put(dm,C(w)*R,y,S(w)*R,rib?GOLD(a,y,1):y%6===2?'#ffffff':hx(a>>2,y>>1)%5?'#4a9ae8':'#7ac0ff');}}
  seg(dm,[0,67,0],[0,72,0],2.4,1,GOLD);for(const s of [-1,1])for(let k=0;k<3;k++)horn(dm,[0,70,0],[s*(5+k*2),72+k,0],[s*(8+k*2),76-k*2,0],1.1,.5,GOLD);el(dm,0,74,0,2,2,2,'#aef0ff',1);
  el(or,0,30,0,6.4,6.4,6.4,(x,y,z)=>{const s=S(x*.6+S(y*.5)*2)+S(z*.6+y*.4);return s>.9?['#ffffff',1]:s>0?['#8ae4ff',1]:s>-.9?['#3a9af0',1]:['#6a5af0',1];});
  for(const [v2,R,y] of [[r1,21.5,43],[r2,14,26]])for(let a=0;a<360;a++){const w=a/360*6.283;if(Math.floor(a/30)%4===3&&v2===r1)continue;for(const q of [0,1])for(const h of [0,1])put(v2,C(w)*(R-q),y+h,S(w)*(R-q),a%30<3?['#5ad0ff'][0]:GOLD(a,h,q),a%30<3?1:0);}
  for(let k=0;k<6;k++){let a=k*1.05,x=C(a)*6,z=S(a)*6,y=30;const up=k%2;for(let i=0;i<13;i++){x+=(hx(k,i,1)%5-2)*.5+C(a)*.35;z+=(hx(k,i,2)%5-2)*.5+S(a)*.35;y+=up?1.1:-1.1;put(bo,x,y,z,'#ffffff',1);put(bo,x,y+(up?-1:1),z,'#aef0ff',1);}}
  mk('tr_temple','Temple of the Four Winds',78,[P('b',v,[0,0,0],-1,{noise:.012}),P('dm',dm,[0,50,0],0,{noise:.012}),P('or',or,[0,30,0],0,{noise:0}),P('r1',r1,[0,43,0],0,{noise:0}),P('r2',r2,[0,26,0],0,{noise:0}),P('bo',bo,[0,30,0],0,{noise:0})],'Sky Islands · landmark. White marble and gold around a storm that was caught long ago',['Idle'],[[0,30,0,'#7ad8ff',80,2],[0,74,0,'#aef0ff',20,1]]);}yield;

 /* ===== Sunken Reef: mysterious ===== */
 // coral garden: a great fan, tubes, table coral and an open giant clam with a pearl
 {const v=V(-16,0,-14,16,34,14),f=V(-15,4,-8,15,36,2),cl=V(4,3,1,16,13,13);for(let y=0;y<=5;y++)for(let z=-12;z<=12;z++)for(let x=-14;x<=14;x++)if(Math.hypot(x/14,z/12)+y*.13+hx(x>>1,z>>1,1)%10/60<1)put(v,x,y,z,hx(x,y,z)%9===0?'#4f9a86':hx(x,y,z)%2?'#2e4a5c':'#263f50');
  const br=(x,y,a,L,r,d)=>{if(d>6||L<2)return;const X=x+S(a)*L,Y=y+C(a)*L;seg(f,[x,y,-4+S(x*.3)],[X,Y,-4+S(X*.3)],r,Math.max(.5,r*.75),(px,py,pz)=>py>27||d>4?['#ff9ad8',1]:hx(px,py,pz)%3?'#b02a78':'#d84a94');br(X,Y,a-.38-hx(d,L*10|0)%10/60,L*.8,r*.7,d+1);br(X,Y,a+.38+hx(d,L*9|0)%10/60,L*.8,r*.7,d+1);};br(-3,4,0,7,1.7,0);
  for(const [x,z,H,c] of [[-10,4,15,0],[-7,7,10,0],[-12,-1,11,0],[-8,1,20,0],[11,-6,17,1],[8,-8,12,1]]){for(let y=3;y<=H+3;y++)for(let a=0;a<14;a++){const w=a/14*6.283,r=1.7+(y>H?.7:0)+S(y*.8)*.2;put(v,x+C(w)*r,y,z+S(w)*r,y>H+2?(c?'#c0fff0':'#e0c8ff'):(y%3?(c?'#1a8a8a':'#5a3ab0'):(c?'#28a8a0':'#7450d0')),y>H+2?1:0);}put(v,x,H,z,c?'#0a2a3a':'#1a1030');}
  for(const [y,R] of [[9,5.4],[14,3.8]]){el(v,2,y,8-y*.2,R,1.2,R*.8,(x,yy,z,q)=>yy>=y&&q>.7?['#ffe0a0',1]:'#c86a3a');seg(v,[2,3,6],[2,y,8-y*.2],1,1,'#8a4428');}
  el(v,10,5,6,6,2.6,5,(x,y,z)=>y>5?null:(x+z+40)%3?'#6a8aa0':'#4a6a84');for(let x=5;x<=15;x++)for(let z=2;z<=10;z++)if(Math.hypot((x-10)/5,(z-6)/4)<1)put(v,x,5,z,'#ffb8d8');el(v,10,7,6,2,2,2,'#ffffff',1);el(cl,10,8,3,6,5,2.4,(x,y,z)=>z>3?null:(x+y+40)%3?'#6a8aa0':'#4a6a84');
  mk('tr_coral','Coral garden',34,[P('c',v),P('fan',f,[-3,4,-4],0),P('clam',cl,[10,5,1.5],0)],'Sunken Reef · a glowing sea fan, tube coral and a giant clam that guards its pearl',['Idle'],[[10,8,7,'#ffffff',22,0],[-3,30,-3,'#ff8ad8',26,1]]);}yield;
 // sunken shrine: a broken temple front with a one-eyed face that still watches
 {const v=V(-26,0,-12,26,50,14),eye=V(-6,33,4,6,45,9);for(let k=0;k<3;k++)box(v,-25+k*2,k*2,-10+k,25-k*2,k*2+1,12-k*3,STO);
  const colm=(cx,cz,H,brk)=>{for(let y=6;y<=H;y++)for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){const q=Math.hypot(x,z),r=y<9||y>H-2&&!brk?3.4:2.6;if(q>r||brk&&y>H-4&&hx(x,y,z)%4<y-H+4)continue;put(v,cx+x,y,cz+z,(Math.floor(Math.atan2(z,x)*2.6+20)%2)&&q>1.6?'#5f7784':STO(x+cx,y,z));}};
  colm(-19,4,29,0);colm(-8,4,29,0);colm(8,4,29,0);colm(19,4,20,1);colm(-14,-6,16,1);colm(14,-6,24,1);
  box(v,-23,30,-1,13,33,8,(x,y,z)=>x>9&&hx(x,y,z)%5<x-9?null:y===31&&z===8?((x+40)%5<2?'#7af0d8':'#4a6270'):STO(x,y,z));for(let y=34;y<=48;y++){const w=(48-y)*1.5;for(let x=-Math.floor(w);x<=w;x++){if(x>8+hx(y,1)%4)continue;for(let z=0;z<=7;z++)if(z<7||Math.abs(x)>w-2||y===34)put(v,x-3<-23?-23:x-3,y,z,STO(x,y,z));}}
  for(let y=34;y<=44;y++)for(let x=-5;x<=5;x++){const q=Math.hypot(x/5,(y-39)/3.6);if(q>1)continue;put(eye,x,y,8,q>.8?'#d8b86a':Math.abs(x)<1?'#062028':q<.55?'#7affe8':'#1aa898',q<.55&&Math.abs(x)>0?1:0);put(eye,x,y,7,'#0a3a44');}
  // seaweed curtains, a fallen drum, treasure in the dark doorway
  for(let k=0;k<26;k++){const x=hx(k,1)%34-22,L=4+hx(k,2)%14;for(let i=0;i<L;i++)put(v,x+S(i*.6+k)*.9,30-i,9,i>L-2?['#a8ff9a'][0]:i%2?'#2f7a58':'#3f9a68',i>L-2?1:0);}
  for(let x=14;x<=24;x++)for(let a=0;a<26;a++){const w=a/26*6.283;for(const r of [3,2])put(v,x,9+C(w)*r-3,9+S(w)*r,x%4===0?'#5f7784':STO(x,a,r));}box(v,-3,6,-7,3,24,-7,(x,y,z)=>hx(x,y,z)%30===0?['#7affe8',1]:'#0c2430');for(let k=0;k<30;k++)put(v,hx(k,5)%9-4,6+hx(k,6)%2,hx(k,7)%5-5,GOLD(k,1,1));
  mk('tr_ruin','Sunken shrine',50,[P('r',v),P('eye',eye,[-3,39,8],0,{noise:0})].map((p,i)=>(i&&(p.piv=[0,39,8]),p)),'Sunken Reef · a drowned temple. The eye over the door still follows every swimmer',['Idle'],[[0,39,12,'#5affe0',34,1],[0,8,0,'#7affe8',22,0]]);}yield;
 // jellyfish: ribbed glass bell, glowing organs, frilled arms and long two-part tentacles
 {const bl=V(-13,0,-13,13,17,13),co=V(-6,2,-6,6,12,6),ps=[];for(let y=0;y<=14;y++){const r=11.4*Math.sqrt(Math.max(0,1-(y/15)**2))*(y<2?.93+y*.04:1);for(let a=0;a<110;a++){const w=a/110*6.283,rib=Math.abs(S(w*8))<.22;if(!rib&&y<11&&(a+y)%3===0)continue;put(bl,C(w)*r,y,S(w)*r,y<1?'#ffffff':rib?'#ffc0f4':y>10?'#c86ae8':(y+a)%5?'#8a4ad8':'#a868ea',y<1||rib?1:0);}}
  for(let k=0;k<4;k++){const w=k*PI/2+.6;el(co,C(w)*2.6,6,S(w)*2.6,2.2,2.6,2.2,(x,y,z,q)=>q>.6?['#ff7ad0',1]:['#fff0ff',1]);}el(co,0,9,0,2,2,2,'#ffe0ff',1);ps.push(P('bell',bl,[0,6,0],-1,{noise:.01}),P('core',co,[0,6,0],-1,{noise:0}));
  for(let k=0;k<4;k++){const w=k*PI/2,a=V(-7,-18,-7,7,5,7);for(let y=3;y>=-16;y--){const wd=2.4*(1-(3-y)/22),wv=S(y*.7+k)*1.1;for(let i=-wd;i<=wd;i+=.7)put(a,C(w)*2.4+C(w+PI/2)*i+C(w)*wv,y,S(w)*2.4+S(w+PI/2)*i+S(w)*wv,Math.abs(i)>wd-.8?'#ffd8fa':y%2?'#e07ac8':'#c85ab4',Math.abs(i)>wd-.8?1:0);}ps.push(P('a'+k,a,[C(w)*2.4,3,S(w)*2.4],1,{noise:0}));}
  for(let k=0;k<8;k++){const w=k/8*6.283+.2,x=C(w)*10,z=S(w)*10,t=V(-12,-16,-12,12,1,12),u=V(-12,-36,-12,12,-14,12);for(let y=0;y>=-15;y--)put(t,x+S(y*.4+k)*.7,y,z,y%4===0?'#ffffff':'#9a6af0',y%4===0?1:0);for(let y=-15;y>=-30-(k%3)*2;y--)put(u,x+S(y*.4+k)*.7,y,z,y<-28?'#ffffff':y%4===0?'#ffb8f4':'#7a52d8',y<-28||y%4===0?1:0);ps.push(P('t'+k,t,[x,0,z],0,{noise:0}),P('u'+k,u,[x,-15,z],ps.length,{noise:0}));}
  mk('tr_jelly','Lantern jellyfish',52,ps,'Sunken Reef · a glass bell full of cold light. Pretty from afar; its threads burn like fire',['Idle','Move'],[[0,5,0,'#ff8ae0',38,1]]);}yield;
 // guardian: abyssal angler
 {const ps=[],SK=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%100,s=Math.abs(S(x*.4+z*.23)*S(y*.42+z*.12));return s<.06?['#2affe0',1]:h<16?'#3a5a78':h<60?'#1a3048':y<10?'#4a6a80':'#22405c';},b=V(-18,0,-26,18,44,16),jw=V(-17,-6,-4,17,16,30),hd=V(-18,12,-2,18,44,30),TOO=(v,x,y,z,L,d,lx=0)=>{for(let k=0;k<L;k++){put(v,x+lx*k*.3,y+k*d,z+S(k/L*2)*1.2,k>L-3?'#ffffff':'#cfe8e0');if(k<L*.55)put(v,x+1+lx*k*.3,y+k*d,z,'#a8c8c0');}};
  el(b,0,22,-6,14.5,16,19,SK);for(let k=0;k<9;k++){const z=-20+k*3.4;horn(b,[0,34-Math.abs(z+6)*.3,z],[0,40,z-2],[0,42-Math.abs(k-4),z-6],1.2,.5,'#5a7a90');for(let i=0;i<5;i++)put(b,0,35+i-Math.abs(z+6)*.3,z-1.5,'#2a8a8a');}
  for(let z=-2;z<=26;z++){const t=(z+2)/28,w=15.4*Math.sqrt(Math.max(0,1-t*t*.92)),top=19+16*Math.sqrt(Math.max(0,1-t*t));for(let y=20;y<=top;y++)for(let x=-Math.floor(w);x<=w;x++){const e=y>top-2.6||Math.abs(x)>w-2.6||z>23;if(!e)continue;if(Math.hypot(x/w,(y-20)/(top-19))>1.04)continue;put(hd,x,y,z,...[SK(x,y,z)].flat());}}
  for(let y=6;y<=24;y++)for(let x=-10;x<=10;x++)if(Math.hypot(x/11,(y-14)/11)<1)for(let z=2;z<=8-Math.abs(x)*.3;z++)put(b,x,y,z,z>6?'#2a0a1c':'#4a1430');
  for(let z=0;z<=20;z++)for(let x=-10;x<=10;x++)if(Math.hypot(x/11,z/22)<1){put(hd,x,22,z,'#6a1a3a');put(jw,x,6-Math.round(S(z*.15)*2),z,z%5===0?'#a83a5a':'#7a2244');}
  for(const s of [-1,1]){el(hd,s*11,30,13,3.6,3.6,3.6,(x,y,z,q)=>q>.75?'#0e2030':['#e8ffc0',1]);el(hd,s*13.4,30,15,1.3,2,1.3,'#0a1420');for(const [x,z,L] of [[3,26,8],[7,23,11],[10,18,7],[12.6,12,9],[14,6,6]])TOO(hd,s*x,20,z,L,-1,0);for(const [x,z,L] of [[1.5,27,9],[5,25,13],[9,21,8],[12,15,11],[14,8,7]])TOO(jw,s*x,6,z,L,1,s*.4);}
  for(let z=-3;z<=28;z++){const t=(z+3)/31,w=15.8*Math.sqrt(Math.max(0,1-t*t*.9));for(let y=-4;y<=7;y++){const ww=w*Math.sqrt(Math.max(0,1-((7-y)/12)**2));for(let x=-Math.floor(ww);x<=ww;x++){if(Math.abs(x)<ww-2.4&&y>-1&&z<26)continue;put(jw,x,y,z,...[SK(x,y,z)].flat());}}}for(let k=0;k<9;k++){const x=hx(k,1)%21-10,z=2+hx(k,2)%22;for(let i=0;i<3+hx(k,3)%3;i++)put(jw,x,-4-i,z,'#4a7a90');}
  ps.push(P('body',b,[0,22,-6]),P('head',hd,[0,22,-2],0),P('jaw',jw,[0,14,-4],0));
  // the lure: a stalk in three pieces with a lantern in the shape of a crowned skull
  let par=1;const L0=[[0,33,12],[0,49,18],[0,57,26],[0,55,35]];for(let k=0;k<3;k++){const l=V(-6,34,10,6,62,42);seg(l,L0[k],L0[k+1],1.5-k*.3,1.2-k*.3,'#3a5a78');if(k===2){el(l,0,51,36,3.6,3.8,3.6,(x,y,z,q)=>q>.7?['#aefff0',1]:['#ffffff',1]);for(const s of [-1,1]){put(l,s*1.4,51.4,39.4,'#063038');put(l,s*1.4,50.6,39.4,'#063038');}for(const x of [-1,1])put(l,x,48.6,39,'#063038');for(let i=0;i<5;i++)put(l,S(i)*1.6,46-i*.8,36,'#7affe8',1);}ps.push(P('l'+k,l,L0[k],par,{noise:0}));par=ps.length-1;}
  for(const [n,s] of [['L',-1],['R',1]]){const f=V(-36,6,-16,36,30,8);for(let k=0;k<7;k++){const a=-.55+k*.2,L=17-Math.abs(k-3)*1.6;for(let i=0;i<L;i++){const x=s*(13+C(a)*i),y=18-S(a)*i*.8,z=-4-i*.45;put(f,x,y,z,'#5a7a90');if(k<6)for(const q of [.33,.66]){const a2=a+.2*q;if(i<L-1-hx(k,i)%4)put(f,s*(13+C(a2)*i),18-S(a2)*i*.8,z,i>L-5?'#2affe0':'#1f5a6a',i>L-5?1:0);}}}ps.push(P('fn'+n,f,[s*13,18,-4],0));}
  par=0;for(let k=0;k<3;k++){const t=V(-8,2,-68,8,44,-18),z=-22-k*10,r=9-k*2.6;for(let i=0;i<=10;i++)el(t,0,22,z-i,(r-i*.26)*.72,r-i*.26,1.2,SK);if(k===2)for(let j=0;j<9;j++){const a=-1.1+j*.275;for(let i=0;i<19;i++){put(t,0,22+S(a)*i,z-8-C(a)*i,i>15?'#2affe0':'#5a7a90',i>15?1:0);if(i>3&&i<15-hx(j,i)%3&&j<8)put(t,0,22+S(a+.14)*i,z-8-C(a+.14)*i,'#1f5a6a');}}ps.push(P('t'+k,t,[0,22,z],par));par=ps.length-1;}
  mk('tr_angler','Abyssal angler',60,ps,'Sunken Reef · guardian. First you see a friendly light. Then you see the teeth',['Idle','Move','Bite'],[[0,51,38,'#8afff0',64,5],[-11,30,17,'#e8ffc0',12,1],[11,30,17,'#e8ffc0',12,1]]);}yield;
 // landmark: the sunken galleon, broken in two, green light behind its windows
 {const v=V(-44,0,-20,44,86,20),bow=V(6,-4,-18,52,74,18),sa=V(-32,22,-16,2,72,16),sb=V(16,20,-16,40,62,16),PL=(x,y,z)=>{const h=hx(x>>2,y,z>>2)%100;return y%4===0?'#241c1c':h<10?'#4f8a72':h<16?'#c86a5a':h<55?'#4a382e':'#5a4436';};
  const hull=(v,x0,x1,f)=>{for(let x=x0;x<=x1;x++){const [w,b,t]=f(x);for(let y=Math.floor(b);y<=t;y++){const r=w*Math.sqrt(Math.max(0,1-((t-y)/(t-b+2))**2.4));for(let z=-Math.floor(r);z<=r;z++){const e=Math.abs(z)>r-2||y<b+2;const dk=y===Math.floor(t)-3;if(!e&&!dk)continue;if(e&&hx(x>>2,y>>2,z>0?5:9)%11===0&&y>b+3&&y<t-5)continue;if(dk&&hx(x>>1,z>>1,4)%8===0)continue;put(v,x,y,z,PL(x,y,z));}}if(x%7===0)for(let y=Math.floor(b);y<=t;y++){const r=w*Math.sqrt(Math.max(0,1-((t-y)/(t-b+2))**2.4))-2;for(const s of [-1,1])put(v,x,y,s*r,'#8a6a4a');}}};
  hull(v,-40,3,x=>[x<-34?11:13,3+Math.max(0,-x-34)*.8,x<-18?34:24]);box(v,-39,30,-11,-19,31,11,PL);
  // stern gallery: windows, gold trim, lantern
  for(let y=14;y<=36;y++)for(let z=-11;z<=11;z++){const w=(y>=18&&y<=22||y>=26&&y<=30)&&Math.abs(z)%5!==0&&Math.abs(z)<10;put(v,-41,y,z,w?(hx(y,z,3)%6?'#5affb0':'#c8ffe0'):y%8===0||Math.abs(z)===11?GOLD(1,y,z):PL(y,y,z),w?1:0);put(v,-40,y,z,PL(1,y,z));}for(const s of [-1,0,1]){seg(v,[-42,36,s*8],[-42,41,s*8],.6,.6,GOLD);el(v,-42,43,s*8,1.6,2,1.6,'#a8ffd0',1);}
  hull(bow,9,42,x=>{const t=(x-9)/33;return [13*(1-t*t*.95),2+t*t*14,24+t*6];});horn(bow,[40,28,0],[48,34,0],[51,42,0],1.8,.6,'#8a6a4a');el(bow,43,24,0,3,4,2.4,GOLD);for(const s of [-1,1]){el(bow,45,25,s*1.6,.8,.8,.8,'#5affb0',1);horn(bow,[43,27,s*2],[40,32,s*6],[37,29,s*8],1.1,.5,GOLD);}
  // broken masts, yards and torn sails
  const mast=(v,x,h,r=1.7)=>{for(let y=6;y<=h;y++)for(let a=0;a<9;a++)put(v,x+C(a*.7)*r*(1-y/h*.4),y,S(a*.7)*r*(1-y/h*.4),y%11===0?'#241c1c':hx(a,y)%3?'#5a4436':'#6a5242');for(let k=0;k<4;k++)put(v,x+k%2,h+k,0,'#8a6a4a');};mast(v,-14,82);mast(bow,27,58);
  const yard=(v,s,x,y,w,H,sd)=>{for(let z=-w;z<=w;z++){put(v,x+2,y,z,'#6a5242');put(v,x+2,y+1,z,'#4a382e');const L=H*(.6+hx(z>>1,sd,3)%40/100)-(Math.abs(z)>w-2?H*.4:0);for(let k=1;k<=L;k++){if(hx(z>>1,k>>1,sd)%9===0)continue;put(s,x+3+S(k/H*PI)*2.4,y-k,z,(k+z*2+90)%13<2?'#4a7a78':hx(z,k,sd)%6?'#8aa8a4':'#a8c4bc');}}};
  yard(v,sa,-14,70,13,19,1);yard(v,sa,-14,47,15,18,2);yard(bow,sb,27,50,12,20,3);el(v,-14,75,0,4,1.6,4,PL);for(const s of [-1,1])for(let k=0;k<=30;k++){const t=k/30;put(v,-14-t*14,72-t*40,s*t*11,'#8a7a5a');put(v,-14+t*13,72-t*47,s*t*11,'#8a7a5a');}
  for(let k=0;k<9;k++){const x=-34+hx(k,1)%34,z=(hx(k,2)%2?1:-1)*(12+hx(k,3)%5),c=[['#c83a72','#ff9ac8'],['#1a9a90','#a0fff0'],['#c8702a','#ffe0a0']][k%3];for(let i=0;i<4;i++)horn(v,[x,0,z],[x+hx(k,i,4)%7-3,5,z+hx(k,i,5)%5-2],[x+hx(k,i,6)%11-5,8+hx(k,i,7)%6,z+hx(k,i,8)%7-3],1.1,.6,(X,Y,Z,t)=>t>.8?[c[1],1]:c[0]);}
  for(let k=0;k<34;k++)put(v,4+hx(k,1)%8,hx(k,2)%3,hx(k,3)%15-7,k%6?GOLD(k,1,2):'#5affb0',k%6?0:1);
  mk('tr_galleon','The Drowned Galleon',86,[P('b',v),P('bow',bow,[9,4,0],0),P('sa',sa,[-12,70,0],0,{noise:.03}),P('sb',sb,[29,50,0],1,{noise:.03})],'Sunken Reef · landmark. Broken in two on the reef. Nobody lives here, but at night the windows are lit',['Idle'],[[-46,24,0,'#5affb0',52,0],[7,6,0,'#ffe48a',30,0],[-30,20,16,'#5affb0',26,0]]);}yield;

 /* ===== Haunted Grove: creepy ===== */
 const MOS=(x,y,z)=>{const h=hx(x+90,y,z+90)%100;return h<12?'#5a7a4a':h<18?'#7a9a5a':h<50?'#6c6874':h<80?'#7c7884':'#5c5864';};
 // grave: a crooked cross stone, burst earth and a bone hand that comes out
 {const v=V(-10,0,-9,10,28,14),hn=V(-6,0,1,7,17,12);for(let z=-7;z<=12;z++)for(let x=-8;x<=8;x++){const r=Math.hypot(x/8,(z-2.5)/9.6);if(r<1)for(let y=0;y<=(1-r)*3.2;y++)put(v,x,y,z,Math.hypot(x-1,z-6)<2.2&&y>0?'#120c14':hx(x,y,z)%5?'#33283a':'#463a4a');}
  for(let y=1;y<=27;y++){const lean=Math.round((y-1)*.13);for(let x=-7;x<=7;x++)for(let z=-1;z<=1;z++){const top=y>15,cr=top&&(Math.abs(x)<=1||Math.abs(y-21)<=1&&Math.abs(x)<=6||Math.abs(Math.hypot(x,y-21)-4)<.7&&z<1),sl=!top&&Math.abs(x)<=(y<3?7:y===15?4:6);if(!cr&&!sl)continue;if(y>24&&x>0)continue;
    const crack=Math.abs(x-S(y*.8)*1.5+(y-9)*.25)<.55&&y>2&&y<16&&z===1,rune=z===1&&!top&&((y===11||y===8||y===5)&&Math.abs(x)<4&&(x+y)%3!==0);put(v,x+lean,y,-4+z,crack?'#17121a':rune?'#3e3a48':MOS(x,y,z));}}
  for(const [x,z,h] of [[-6,3,3],[-5,5,2],[6,2,4],[5,-1,2]]){for(let y=1;y<=h+1;y++)put(v,x,y,z,'#d8d0b8');put(v,x+1,1,z,'#c8bca0');put(v,x,h+2,z,'#ffb040',1);}horn(v,[-7,1,-5],[-7,9,-2],[-2,12,-2],1,.5,BRK);horn(v,[-3,11,-2],[2,9,-1],[5,14,-2],.7,.5,BRK);
  seg(hn,[1,0,6],[1,7,6],.9,.8,BONE);el(hn,1,8.4,6,1.9,1.4,1,BONE);for(const [dx,L] of [[-2,4],[-.7,6],[.7,6],[2,5]]){seg(hn,[1+dx,9,6],[1+dx*1.4,9+L*.55,6.4],.5,.5,BONE);seg(hn,[1+dx*1.4,9+L*.55,6.4],[1+dx*1.2,9+L*.8,8.4],.5,.5,BONE);}
  mk('tr_grave','Restless grave',26,[P('g',v),P('hand',hn,[1,0,6],0)],'Haunted Grove · the stone has cracked, and something below wants out',['Idle'],[[-6,6,3,'#ffa040',18,0],[6,7,2,'#ffa040',14,0]]);}yield;
 // ghost: a hooded shroud over a skull, torn strips, long bone hands
 {const CL=(x,y,z)=>{const f=S(x*1.1+z*.7+S(y*.2)*1.4);return f>.55?'#d8e4f4':f>-.3?'#a8b4d4':f>-.75?'#7480a8':'#525c84';},b=V(-10,8,-8,10,30,8),hd=V(-8,24,-7,8,42,9),ps=[];
  for(let y=9;y<=28;y++){const r=4+(28-y)*.17+(y>24?(y-24)*.3:0);for(let a=0;a<44;a++){const w=a/44*6.283,q=r*(1+S(w*5+y*.12)*.09);for(const k of [0,1])put(b,C(w)*(q-k)*1.1,y,S(w)*(q-k),CL(C(w)*q*1.1|0,y,S(w)*q|0));}}el(b,0,26,0,6.4,3.4,4.4,CL);el(b,0,19,3,1.8,2.4,1.4,'#8af0ff',1);
  for(let y=26;y<=40;y++)for(let a=0;a<50;a++){const w=a/50*6.283,t=(y-26)/14,r=5.6*Math.sqrt(Math.max(0,1-(t*1.02)**2.6))+.4,x=C(w)*r,z=S(w)*r-(y>36?(y-36)*.9:0);if(z>1.6&&y<36&&Math.abs(x)<4.4)continue;for(const k of [0,1])put(hd,x*(1-k*.15),y,z*(1-k*.15),CL(x|0,y,z|0));}
  el(hd,0,31,.6,3.2,3.8,3,BONE);box(hd,-2,27,2,2,28,3,BONE);for(const s of [-1,1]){for(const [x,y] of [[1,31],[2,31],[1,32],[2,32]])put(hd,s*x,y,3.6,'#0e0c18');put(hd,s*1.6,31.4,3,'#8af0ff',1);put(hd,s*2,32,4,'#8af0ff',1);}put(hd,0,29.6,3.6,'#0e0c18');for(const x of [-1,1])put(hd,x,27.4,3.4,'#17121a');
  ps.push(P('body',b,[0,26,0]),P('head',hd,[0,27,0],0));for(const [n,s] of [['L',-1],['R',1]]){const u=V(-17,14,-4,17,28,10),f=V(-19,6,0,19,22,19);seg(u,[s*6,25,0],[s*11,18,3],2.2,2.8,CL);for(let k=0;k<7;k++)for(let i=0;i<4+hx(k,s+2)%5;i++)put(u,s*(7+k*.7),19-i+(k<3?2:0),1+k*.4,CL(k,i,s));seg(f,[s*11,18,3],[s*11,16,10],.8,.7,BONE);for(const d of [-1.6,-.5,.6,1.7]){horn(f,[s*11+d,16,10.5],[s*11+d*1.5,17,14],[s*11+d*1.4,13,16],.6,.45,BONE);}ps.push(P('uA'+n,u,[s*6,25,0],0),P('fA'+n,f,[s*11,18,3],ps.length));}
  for(let k=0;k<8;k++){const w=k/8*6.283+.2,t=V(-12,-8,-12,12,13,12),L=9+hx(k,2)%8;for(let i=0;i<=L;i++){const wd=2.8*(1-i/L*.75);for(let j=-wd;j<=wd;j+=.7){if(hx(k,i,j*3|0)%8===0&&i>4)continue;put(t,C(w)*(6.4+i*.08)+C(w+1.57)*j,10-i,S(w)*(5.8+i*.08)+S(w+1.57)*j,i>L-3?'#8af0ff':CL((C(w)*7+j)|0,10-i,(S(w)*6)|0),i>L-2?1:0);}}ps.push(P('r'+k,t,[C(w)*6.2,11,S(w)*5.6],0));}
  mk('tr_ghost','Hooded ghost',40,ps,'Haunted Grove · it lost its name and is looking for yours. Do not answer',['Idle','Move','Reach'],[[0,20,5,'#8af0ff',26,0],[0,32,6,'#8af0ff',12,1]]);}yield;
 // will-o'-wisp: a small skull in a cold flame that drags a tail of light
 {const sk=V(-5,-5,-5,5,6,6),ps=[],FL=(x,y,z,q)=>q>.7?['#3a9af0',1]:q>.35?['#6adcff',1]:['#d8ffff',1];el(sk,0,.6,0,3,2.8,3,BONE);box(sk,-1,-3,1,1,-2,2,BONE);for(const s of [-1,1]){put(sk,s*1.4,.6,2.6,'#0c1c34');put(sk,s*2,.6,2.4,'#0c1c34');put(sk,s*1.4,1.4,2.6,'#0c1c34');put(sk,s*1.5,.8,2,'#ffffff',1);}put(sk,0,-.8,2.8,'#0c1c34');ps.push(P('core',sk,[0,0,0],-1,{noise:0}));
  for(let k=0;k<5;k++){const f=V(-6,-5,-8,6,14,4),w=k/5*6.283;horn(f,[C(w)*2.6,-1+S(w)*1.4,-1.8],[C(w)*4,4,-3],[C(w)*1.4,9+k%3*2,-4],1.7,.45,(x,y,z,t)=>t<.35?['#aef6ff',1]:t<.7?['#5ac8ff',1]:['#3a6af0',1]);ps.push(P('f'+k,f,[C(w)*2.4,-1,-2],0,{noise:0}));}
  let par=0;for(let k=0;k<4;k++){const t=V(-4,-4,-26,4,4,-1),z=-3-k*5;el(t,0,0,z-2.4,2.3-k*.5,2.1-k*.45,3,FL);ps.push(P('t'+k,t,[0,0,z],par,{noise:0}));par=ps.length-1;}for(let k=0;k<3;k++){const m=V(-9,-3,-3,9,3,3);el(m,7,0,0,1,1,1,'#d8ffff',1);ps.push(P('m'+k,m,[0,0,0],0,{noise:0}));}
  mk('tr_wisp',"Will-o'-wisp",20,ps,'Haunted Grove · a little skull in a cold flame. Its light always leads the wrong way',['Idle','Move'],[[0,2,0,'#6adcff',36,0]]);}yield;
 // guardian: the banshee queen
 {const ps=[],DR=(x,y,z)=>{const f=S(x*.75+z*.5+S(y*.13)*1.8);return f>.7?'#5a4a78':f>-.2?'#32284a':f>-.7?'#231b36':'#160f24';},PAL=(x,y,z)=>hx(x>>1,y>>1,z>>1)%5?'#b8c0d0':'#98a0b8',b=V(-11,34,-8,11,64,9),hd=V(-24,60,-8,24,92,14),jw=V(-4,58,1,4,68,11),HR=(x,y,z)=>S(x*1.4+y*.2+z)>0?'#dfe6f4':'#a8b4cc';
  seg(b,[0,38,0],[0,46,0],4.6,3.2,DR);seg(b,[0,46,0],[0,57,0],3.4,6,DR);el(b,0,57,0,8,3.6,4.2,DR);seg(b,[0,58,0],[0,66,1.5],2,1.7,PAL);for(let k=0;k<5;k++)for(const s of [-1,1])horn(b,[0,48+k*2.2,3.6],[s*4,49+k*2.2,4],[s*(4.6),47+k*2.2,0],.6,.45,BONE);el(b,0,56,4.4,1.8,1.8,1,'#b06aff',1);for(const s of [-1,1])for(let k=0;k<4;k++)horn(b,[s*(6+k),59,-1],[s*(8+k*1.6),65+k,-3],[s*(7+k*2.4),69-k,-5],1.2,.45,BRK);
  el(hd,0,71,2,4.2,5.6,4.2,PAL);for(const s of [-1,1]){el(hd,s*2,71.6,5.4,1.4,1.8,1.4,'#120c1c');put(hd,s*2,71.6,6,'#c890ff',1);put(hd,s*2,72.4,6,'#ffffff',1);for(let i=0;i<4;i++)put(hd,s*2.2,69.4-i,6-i*.25,'#2a1c3e');
   // antler crown
   horn(hd,[s*2.6,75,1],[s*10,78,0],[s*11,88,1],1.3,.6,BRK);horn(hd,[s*7,78,0],[s*14,79,2],[s*17,85,4],1,.5,BRK);horn(hd,[s*10,82,0],[s*16,86,-2],[s*15,91,-3],.8,.45,BRK);horn(hd,[s*4,76.5,1],[s*5,81,3],[s*4,86,4],.8,.45,BRK);for(const [x,y,z] of [[11,87,1],[17,84,4]]){for(let q=1;q<4;q++)put(hd,s*x,y-q,z,'#8a8290');el(hd,s*x,y-5,z,1.3,1.6,1.3,'#ffb040',1);}}for(let k=-3;k<=3;k++)put(hd,k,75.4,5-Math.abs(k)*.6,k%2?'#c890ff':'#8a6ad8',k%2?1:0);el(hd,0,67.4,5,1.6,1.4,1.4,'#120c1c');for(const x of [-1,0,1])put(hd,x,68.6,5.8,'#e6dcc4');
  el(jw,0,65,3.8,2.8,1.8,2.8,PAL);for(let x=-1;x<=1;x++)for(let z=4;z<=6;z++)put(jw,x,66.6,z,'#120c1c');for(const x of [-2,0,2])put(jw,x,67,6.2-Math.abs(x)*.3,'#e6dcc4');
  ps.push(P('body',b,[0,42,0]),P('head',hd,[0,66,1],0),P('jaw',jw,[0,66.6,2],1));
  for(let k=0;k<7;k++){const a=2.1+k*.51-.02*k*k*0,x=C(PI/2+a)*3.6,z=S(PI/2+a)*3.6,h=V(-16,28,-24,16,78,8),hl=V(-20,6,-34,20,50,4);const s=(k-3)/3;for(let i=0;i<=26;i++)for(const w of [-1,0,1])put(h,s*(3.8+i*.14)+w*.8,75-i*1.25+S(i*.4)*.5,-1.6-i*.22-(1-Math.abs(s))*1.6,HR(k,i,w));for(let i=0;i<=22;i++)for(const w of [-1,0,1]){if(i>14&&Math.abs(w)>=(22-i)/8)continue;put(hl,s*(7.4+i*.18)+w*.8,42.6-i*1.2,-7.4-i*.3-(1-Math.abs(s))*1.6,i>18?'#8a9ad0':HR(k,i+26,w));}ps.push(P('h'+k,h,[s*3.8,74,-2],1),P('k'+k,hl,[s*7.4,42.6,-7.4-(1-Math.abs(s))*1.6],ps.length));}
  for(const [n,s] of [['L',-1],['R',1]]){const u=V(-24,36,-4,24,60,8),f=V(-30,18,-2,30,48,26);seg(u,[s*7.4,57,0],[s*16,44,2],1.9,1.4,PAL);for(let i=0;i<14;i++)for(let j=0;j<5+i*.8;j++)if(hx(i,j,4)%7||j<4)put(u,s*(8+i*.6),55.6-i*.85-j,0+i*.12-(j>4?1:0),DR(i,j,s));seg(f,[s*16,44,2],[s*17,36,12],1.3,1,PAL);for(const d of [-2,-.7,.7,2]){horn(f,[s*17+d,35,13],[s*17+d*1.8,36,18],[s*17+d*1.7,28,22.5],.8,.45,(x,y,z,t)=>t>.5?'#2a1c3e':PAL(x,y,z));}ps.push(P('uA'+n,u,[s*7.4,57,0],0),P('fA'+n,f,[s*16,44,2],ps.length));}
  for(let k=0;k<12;k++){const w=k/12*6.283,t=V(-20,14,-20,20,44,20),u=V(-24,-2,-24,24,22,24);const sg=(v,i0,i1)=>{for(let i=i0;i<=i1;i++){const r=4+i*.3,wd=(1.5+i*.1)*(i>30?Math.max(.1,1-(i-30)/9):1);for(let j=-wd;j<=wd;j+=.7){if(i>26&&hx(k,i,j*3|0)%6===0)continue;const x=C(w)*r+C(w+1.57)*j,z=S(w)*r*.9+S(w+1.57)*j;for(const q of [0,1])put(v,x*(1-q*.08),40-i,z*(1-q*.08),i>35?'#8a5ad8':DR(x|0,40-i,z|0),i>36?1:0);}}};sg(t,0,20);sg(u,20,38-k%3*2);ps.push(P('s'+k,t,[C(w)*4,40,S(w)*3.6],0),P('v'+k,u,[C(w)*10,20,S(w)*9],ps.length));}
  mk('tr_banshee','The Banshee Queen',90,ps,'Haunted Grove · guardian. Crowned with dead branches. When she opens her mouth, the lanterns go out',['Idle','Move','Scream'],[[0,72,9,'#b06aff',34,1],[0,56,8,'#b06aff',26,0]]);}yield;
 // landmark: the Hollow Face, a dead giant tree that screams without a sound
 {const v=V(-46,0,-34,46,104,38),ps=[],R=y=>y<14?17-(y)*.35:y<56?12+S(y*.12)*1.2:12-(y-56)*.12;
  for(let y=0;y<=66;y++){const cx=S(y*.05)*3,r=R(y);for(let z=-20;z<=20;z++)for(let x=-20;x<=20;x++){const a=Math.atan2(z,x),q=Math.hypot(x,z)/(r*(1+S(a*7+y*.09)*.08));if(q>1||q<.55&&y>4)continue;
    // the face: eyes and mouth cut into the +z side
    if(z>0){const ex=Math.abs(x+S(y*.05)*0),ey=Math.hypot((ex-5)/3.4,(y-43-(5-ex)*.35)/3.6)<1,mo=Math.hypot(x/5.4,(y-24)/11)<1&&y<33,no=ex<1.4&&y>=34&&y<=37;if(ey||mo||no)continue;}
    const br=z>r*.55&&(Math.abs(y-49-(Math.abs(x)-5)*.3)<1.6&&Math.abs(x)<10||Math.abs(Math.hypot(x/6.8,(y-24)/12.6)-1)<.09);put(v,cx+x,y,z,br?'#54444e':BRK(x,y,z));}}
  for(let y=14;y<=48;y++)for(let x=-9;x<=9;x++){const e=Math.hypot((Math.abs(x)-5)/3.4,(y-43)/3.8)<1.1,m=Math.hypot(x/5.4,(y-24)/11)<1.05;if(e||m)put(v,x+S(y*.05)*3,y,4,e?(Math.hypot((Math.abs(x)-5)/3.4,(y-43)/3.8)<.45?'#fff0b0':'#ff9a30'):y<17?'#ffc050':y<22?'#ff8a20':y<28?'#8a3a1a':'#2a1418',e||y<28?1:0);}
  for(let k=0;k<7;k++){const x=-4+k*1.4,L=3+hx(k,2)%5;for(let i=0;i<L;i++)put(v,x+S(1.6)*3-1,34-i,10,'#3c3038');if(k%2)for(let i=0;i<L*.7;i++)put(v,x+2,14+i,11,'#3c3038');}
  for(let k=0;k<11;k++){const w=k/11*6.283+.3,L=24+hx(k,1)%9;horn(v,[C(w)*11,9,S(w)*11],[C(w)*(L*.8),8,S(w)*(L*.75)],[C(w+.25)*L*1.2,0,S(w+.25)*L*.95],4,.9,BRK);}
  // clawing branches
  const B=[[-1,.3,38,30,3.6],[1,.1,36,33,3.6],[-1,-.5,24,40,2.8],[1,-.4,26,38,2.8],[-.3,.7,12,42,2.4],[.5,-.9,14,40,2.6]],tips=[];for(const [i,[dx,dz,L,H,r]] of B.entries()){const a=[3+dx*8,58,dz*8],c=[3+dx*L,60+H,dz*L*.7];horn(v,a,[3+dx*L*1.15,62,dz*L*.8],c,r,.8,BRK);tips.push(c);for(let k=1;k<5;k++){const t=.3+k*.14,u=1-t,p=q=>u*u*a[q]+2*u*t*[3+dx*L*1.15,62,dz*L*.8][q]+t*t*c[q],s=[p(0),p(1),p(2)],w=hx(i,k)%628/100;horn(v,s,[s[0]+C(w)*7,s[1]+3,s[2]+S(w)*6],[s[0]+C(w)*10+dx*3,s[1]+9+hx(k,i)%6,s[2]+S(w)*8],1.3,.45,BRK);}}
  for(let k=0;k<40;k++){const w=hx(k,1)%628/100,y=52+hx(k,2)%12,L=4+hx(k,3)%9;for(let i=0;i<L;i++)put(v,3+C(w)*(R(y)+.6),y-i,S(w)*(R(y)+.6),i%2?'#5a6a48':'#748458');}
  // lanterns and cages on chains
  for(const [i,[x,y,z,L]] of [[-24,68,9,20],[27,66,6,26],[-31,76,-6,24],[14,70,16,15]].entries()){const l=V(-40,14,-14,40,82,24);chain(l,x,y-L,y,z,['#2a2430','#4a4254']);const b=y-L;for(let q=-9;q<=-1;q++)for(let zz=-3;zz<=3;zz++)for(let xx=-3;xx<=3;xx++){const e=(Math.abs(xx)===3)+(Math.abs(zz)===3)+(q===-9||q===-1);if(e>=2)put(l,x+xx,b+q,z+zz,'#2a2430');}if(i%2===0){el(l,x,b-5,z,1.8,2.6,1.8,(X,Y,Z,q)=>q>.5?['#ff9a30',1]:['#fff0b0',1]);}else{el(l,x,b-4,z,2,2,2,BONE);for(const s of [-1,1])put(l,x+s,b-4,z+2,'#17121a');put(l,x,b-7,z,'#e6dcc4');put(l,x+1,b-8,z,'#c8b898');}ps.push(P('l'+i,l,[x,y,z],0));}
  mk('tr_face','The Hollow Face',104,[P('b',v),...ps],'Haunted Grove · landmark. The tree swallowed a whole village once. The light inside is what is left',['Idle'],[[3,20,16,'#ff8a20',70,0],[-3,43,14,'#ffb040',26,0],[9,43,14,'#ffb040',26,0],[-24,43,9,'#ff9a30',34,1],[-31,47,-6,'#ff9a30',34,3]]);}yield;}

/* ---------- poses for the tour models (called from pose() in momo.js for kind 'tour') ---------- */
window.TOUR_POSE=(inst,S,t,a,m)=>{const id=m.id,s=Math.sin,c=Math.cos,PI=Math.PI,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ez=x=>{x=cl(x,0,1);return x*x*(3-2*x);},
  // k(t; time,value, …): eased key frames; cyc = time inside a loop of L seconds
  k=(u,...f)=>{if(u<=f[0])return f[1];for(let i=0;i<f.length-2;i+=2)if(u<f[i+2])return f[i+1]+(f[i+3]-f[i+1])*ez((u-f[i])/(f[i+2]-f[i]));return f[f.length-1];};
 if(id==='tr_forge'){S('smoke',[0,s(t*.4)*.3,0],[s(t*.7)*.8,((t*4)%6)-2,0],[1+s(t*1.3)*.08,1,1+s(t*1.1)*.08]);const f=1+s(t*9)*.05+s(t*5.3)*.06;S('glow',[0,0,0],[0,0,s(t*7)*.3],[f,f,1]);}
 else if(id==='tr_anvil'){S('an',[s(t*.5)*.03,s(t*.31)*.04,s(t*.62)*.035]);for(let i=0;i<3;i++){const on=Math.floor(t*7)%3===i;S('f'+i,[0,0,0],[0,0,0],on?[1,1,1]:[.001,.001,.001]);}}
 else if(id==='tr_imp'){if(a==='Move'){const w=t*11,b=Math.abs(s(w*.5));S('body',[.35+s(w)*.1,0,s(w*.5)*.1],[0,b*2.4-1,0]);S('head',[-.35+s(w+.6)*.12,s(w*.5)*.12,0]);S('jaw',[.25+s(w)*.1,0,0]);for(const [n,p] of [['L',0],['R',PI]]){const q=w*.5+p;S('uA'+n,[-s(q)*.95-.15,0,0]);S('fA'+n,[-.35-Math.max(0,c(q))*.8,0,0]);S('uL'+n,[s(q)*.95-.3,0,0]);S('sh'+n,[.45+Math.max(0,-c(q))*.9,0,0]);}for(let i=0;i<3;i++)S('t'+i,[.1+s(w-i*.9)*.16,s(w*.5-i*.8)*.3,0]);}
  else if(a==='Attack'){const u=t%1.8,l=k(u,0,0,.5,-1,.72,1.2,1,1,1.6,0);S('body',[l*.35,0,0],[0,l<0?-1.5:l*2,l*4]);S('head',[-l*.3,0,0]);S('jaw',[k(u,.4,.1,.7,.75,1.1,.6,1.5,.1),0,0]);for(const [n,q] of [['L',1],['R',-1]]){S('uA'+n,[l<0?2.1*l:-1.1*l,0,q*l*.2]);S('fA'+n,[-.5-Math.abs(l)*.4,0,0]);S('uL'+n,[-l*.4,0,0]);S('sh'+n,[.3+Math.abs(l)*.2,0,0]);}for(let i=0;i<3;i++)S('t'+i,[l*.25,s(t*7-i)*.2,0]);}
  else{const b=s(t*2.6);S('body',[.12+b*.03,s(t*.7)*.1,0],[0,b*.4-.5,0]);S('head',[-.05+s(t*2.6-.5)*.05,s(t*.9)*.45+s(t*2.3)*.1,s(t*1.3)*.12]);S('jaw',[.08+Math.max(0,s(t*1.7))**4*.45,0,0]);for(const [n,q] of [['L',1],['R',-1]]){S('uA'+n,[-.2+s(t*2.6+q)*.08,0,q*.08]);S('fA'+n,[-.25+s(t*3.4+q*1.3)*.14,0,0]);S('uL'+n,[-.18-b*.03,0,0]);S('sh'+n,[.32+b*.05,0,0]);}for(let i=0;i<3;i++)S('t'+i,[.12+s(t*2-i*.8)*.1,s(t*1.8-i*.9)*.35,0]);}}
 else if(id==='tr_colossus'){const f=1+s(t*6)*.05+s(t*3.7)*.05;S('glow',[0,0,0],[0,0,s(t*5)*.3],[f,f,1]);
  if(a==='Walk'){const w=t*2.6,b=Math.abs(c(w));S('body',[.12+s(w*2)*.03,s(w)*.14,s(w)*.07],[s(w)*1.4,b*1.6-1.4,0]);S('head',[-.06+s(w*2+.6)*.05,-s(w)*.16,0]);S('jaw',[.08,0,0]);for(const [n,p,q] of [['L',0,-1],['R',PI,1]]){const v=s(w+p),L=Math.max(0,c(w+p));S('uL'+n,[-v*.5-L*.25,0,0],[0,L*3,0]);S('sh'+n,[L*.75+.06,0,0]);S('uA'+n,[v*.45,0,q*.1]);S('fA'+n,[-.25-Math.max(0,-v)*.3,0,0]);}}
  else if(a==='Smash'){const u=t%3.2,r=k(u,0,0,1,1,1.25,1.05,1.5,-1,2.2,-.9,3,0);S('body',[r>0?-.22*r:.5*-r,-.25*Math.max(0,r),0],[0,r<0?r*5:0,0]);S('head',[r>0?.1*r:-.35*-r,0,0]);S('jaw',[k(u,.8,.1,1.5,.5,2.2,.35,2.9,.05),0,0]);S('uAR',[r>0?-2.5*r:-.85*-r,0,r>0?-.25*r:.1]);S('fAR',[r>0?-.8*r:-.15,0,0]);S('uAL',[r*.5,0,-.12]);S('fAL',[-.3,0,0]);for(const n of ['L','R']){S('uL'+n,[r<0?.28*r:0,0,0]);S('sh'+n,[r<0?-.35*r:.05,0,0]);}}
  else if(a==='Roar'){const u=t%3.4,r=k(u,.2,0,.9,1,2.5,1,3.2,0),j=r*s(t*38)*.02;S('body',[-.2*r+j,0,0]);S('head',[-.45*r+j*2,s(t*3)*.1*r,0]);S('jaw',[.1+r*.65,0,0]);for(const [n,q] of [['L',-1],['R',1]]){S('uA'+n,[-.35*r,0,q*(.1+r*.75)]);S('fA'+n,[-.2-r*.5,0,q*r*.3]);S('uL'+n,[0,0,q*.05*r]);S('sh'+n,[0,0,0]);}}
  else{const b=s(t*1.3);S('body',[.05+b*.02,s(t*.4)*.05,0],[0,b*.6-.4,0]);S('head',[s(t*1.3-.6)*.04,s(t*.5)*.25,0]);S('jaw',[.06+Math.max(0,b)*.08,0,0]);for(const [n,q] of [['L',-1],['R',1]]){S('uA'+n,[b*.05,0,q*(.07+b*.02)]);S('fA'+n,[-.18+s(t*1.3-.8)*.06,0,0]);S('uL'+n,[-.03,0,0]);S('sh'+n,[.05,0,0]);}}}
 else if(id==='tr_airship'){S('pL',[0,0,t*13]);S('pR',[0,0,-t*13]);S('hull',[s(t*.5)*.035,0,s(t*.7)*.045],[0,9+s(t*.9)*1.2,0]);S('bal',[0,0,-s(t*.7-.5)*.03],[0,s(t*.9)*.3,0]);S('sL',[0,s(t*1.1)*.08,s(t*1.3)*.1]);S('sR',[0,-s(t*1.1)*.08,-s(t*1.3)*.1]);S('fl',[0,s(t*2.6)*.22,0]);}
 else if(id==='tr_ray'){const mv=a!=='Idle',w=t*(mv?2.9:1.9),A=mv?.5:.34,ro=a==='Roll'?ez((t%3)/1.3)*PI*2:0;S('body',[s(w)*.07,0,s(t*.6)*.1+ro],[0,13-s(w)*2,0]);for(const [n,q] of [['l',-1],['r',1]]){S('w'+n,[s(w-.4)*.06,0,-q*s(w)*A*-1]);S('w'+n+'2',[s(w-1)*.08,0,-q*s(w-.95)*A*-1.35]);}for(let i=0;i<4;i++)S('t'+i,[s(w-1-i*.7)*.15,s(t*1.2-i*.7)*.16,0]);}
 else if(id==='tr_griffin'){if(a==='Fly'){const w=t*4.4,u=s(w),v=s(w-.8);S('body',[-.05+s(w)*.04,0,s(t*.6)*.08],[0,16-u*3.4,0]);S('neck',[.25-u*.05,0,0]);S('head',[-.2+u*.06,s(t*.7)*.15,0]);S('jaw',[.04,0,0]);for(const [n,d] of [['L',-1],['R',1]]){S('w'+n,[s(w+.8)*.12,0,d*(u*.72+.12)]);S('h'+n,[s(w)*.1,d*(v<0?-v*.25:0),d*(v*.8-.05)]);S('f'+n,[.7+u*.05,0,0]);S('g'+n,[.8,0,0]);S('q'+n,[.75+s(w+d)*.05,0,0]);S('r'+n,[.35,0,0]);}}
  else if(a==='Walk'){const w=t*4.2;S('body',[s(w*2)*.02,s(w)*.04,0],[0,s(w*2)*.6,0]);S('neck',[.12+s(w*2-.4)*.05,0,0]);S('head',[-.12-s(w*2-.4)*.05,s(t*.8)*.15,0]);S('jaw',[.03,0,0]);for(const [n,d,p] of [['L',-1,0],['R',1,PI]]){const f=w+p,h=w+p+PI*.6;S('f'+n,[-s(f)*.5,0,0]);S('g'+n,[Math.max(0,c(f))*.8,0,0]);S('q'+n,[-s(h)*.45,0,0]);S('r'+n,[Math.max(0,c(h))*.6-.05,0,0]);S('w'+n,[.1,d*1.05,-d*(.35+s(w*2)*.03)]);S('h'+n,[0,d*1.2,0]);}}
  else if(a==='Screech'){const u=t%3.4,r=k(u,.1,0,.8,1,2.4,1,3.1,0),fl=s(t*9)*.12*r,j=s(t*42)*.02*r;S('body',[-.5*r,0,0],[0,5*r,-2*r]);S('neck',[.2*r+j,0,0]);S('head',[-.35*r+j*2,s(t*4)*.12*r,0]);S('jaw',[.05+r*.6,0,0]);for(const [n,d] of [['L',-1],['R',1]]){S('w'+n,[.1,d*1.05*(1-r),d*(r*.75+fl-.35*(1-r))]);S('h'+n,[0,d*1.2*(1-r),d*(.1*r+s(t*9-.8)*.15*r)]);S('f'+n,[-.7*r+s(t*6+d)*.2*r,0,0]);S('g'+n,[1.0*r,0,0]);S('q'+n,[.5*r,0,0]);S('r'+n,[-.05*r,0,0]);}}
  else{const b=s(t*1.5);S('body',[0,0,0],[0,b*.35,0]);S('neck',[b*.03,s(t*.45)*.18,0]);const lk=s(t*.45)+s(t*1.1)*.4;S('head',[s(t*.9)*.08,Math.round(lk*2)/2*.3+lk*.08,s(t*.6)*.14]);S('jaw',[Math.max(0,s(t*.8))**8*.35,0,0]);const rf=Math.max(0,s(t*.55))**10;for(const [n,d] of [['L',-1],['R',1]]){S('w'+n,[.3,d*(1.18-rf*.35),-d*(.62-rf*.6-b*.015)]);S('h'+n,[0,d*(1.3-rf*.4),d*.1]);S('f'+n,[0,0,0]);S('g'+n,[0,0,0]);S('q'+n,[0,0,0]);S('r'+n,[0,0,0]);}}
  for(let i=0;i<3;i++)S('t'+i,[.12+s(t*1.7-i*.8)*.12,s(t*1.3-i*.8)*.28,0]);}
 else if(id==='tr_temple'){S('r1',[s(t*.4)*.05,t*.35,s(t*.5)*.05],[0,s(t*.8)*.8,0]);S('r2',[s(t*.7)*.35,-t*.8,c(t*.6)*.35]);const p=1+s(t*3)*.05;S('or',[t*.4,t*.9,0],[0,s(t*1.1)*1.2,0],[p,p,p]);const fl=s(t*17)*s(t*7.3)>.15;S('bo',[0,Math.floor(t*9)*1.7,0],[0,s(t*1.1)*1.2,0],fl?[1,1,1]:[.001,.001,.001]);S('dm',[0,0,0]);}
 else if(id==='tr_coral'){S('fan',[s(t*.9)*.07,0,s(t*.7)*.04]);const o=.2+Math.max(0,s(t*.6))*.45;S('clam',[o-.45,0,0]);}
 else if(id==='tr_ruin'){const bl=(t%5)<.18?.08:1;S('eye',[0,0,0],[s(t*.5)*1.2,0,0],[1,bl,1]);}
 else if(id==='tr_jelly'){const w=(t*(a==='Move'?.75:.5))%1,p=w<.28?s(w/.28*PI/2):Math.max(0,1-(w-.28)/.6)**1.6;S('bell',[s(t*.7)*.08,t*.12,c(t*.6)*.08],[0,34+p*3.4,0],[1.06-p*.24,.94+p*.2,1.06-p*.24]);S('core',[0,-t*.3,0],[0,34+p*3,0],[1-p*.1,1+p*.12,1-p*.1]);for(let i=0;i<4;i++){const q=i*PI/2;S('a'+i,[s(t*1.5+i)*.12+c(q)*0-s(q)*p*.12,0,c(t*1.3+i)*.12+c(q)*p*.12]);}for(let i=0;i<8;i++){const q=i/8*6.283+.2,o=(1-p)*.3-.12;S('t'+i,[-s(q)*o+s(t*1.6+i)*.07,0,c(q)*o+c(t*1.5+i)*.07]);const o2=p*.4-.15;S('u'+i,[-s(q)*-o2+s(t*1.6+i-1)*.14,0,c(q)*-o2+c(t*1.5+i-1)*.14]);}}
 else if(id==='tr_angler'){const w=t*(a==='Move'?3.4:1.8);let j=.1+s(t*1.1)*.05,hd=-.02,z=0,y=s(t*.9)*1.6;if(a==='Bite'){const u=t%3;j=k(u,.2,.1,1.2,.46,1.36,-.06,2,-.02,2.8,.1);hd=k(u,.2,0,1.2,-.38,1.36,.05,2.6,0);z=k(u,.2,0,1.15,-9,1.36,13,2.7,0);}S('body',[s(t*.8)*.04,s(w)*.05,s(t*.6)*.04],[0,11+y,z]);S('head',[hd,0,0]);S('jaw',[j,0,0]);for(let i=0;i<3;i++){S('t'+i,[0,-s(w-.7-i*.8)*(.17+i*.09),0]);S('l'+i,[s(t*1.5-i*.7)*.1+(a==='Bite'?hd*.4:0),s(t*1.1-i*.8)*.14,0]);}for(const [n,d] of [['L',-1],['R',1]])S('fn'+n,[s(w*.8)*.12,d*(.2+s(w*.8-.6)*.2),d*(s(w*.8)*.28)]);}
 else if(id==='tr_galleon'){S('bow',[0,s(t*.3)*.004,-.13+s(t*.35)*.008],[0,0,0]);S('sa',[0,s(t*.7)*.06,s(t*.6)*.07+.03]);S('sb',[0,s(t*.8+1)*.06,s(t*.7+1)*.08+.03]);}
 else if(id==='tr_grave'){const u=t%6,up=k(u,.8,-13,2,-2,2.4,-3,3,0,4.8,0,5.7,-13);S('hand',[k(u,2.4,0,3,-.15,3.6,.25,4.4,.1,5,0),s(t*3)*.25*(up>-3?1:0),s(t*2.2)*.14*(up>-3?1:0)],[0,up,0]);}
 else if(id==='tr_ghost'){const mv=a==='Move',r=a==='Reach'?k(t%3,.2,0,1,1,2,1,2.8,0):0;S('body',[(mv?.28:.06)+r*.2,s(t*.6)*.12,s(t*1.1)*.05],[0,s(t*1.5)*1.8,r*3]);S('head',[(mv?-.2:0)-r*.15+s(t*1.2)*.05,s(t*.7)*.25,s(t*.9)*.16]);for(const [n,d] of [['L',-1],['R',1]]){S('uA'+n,[(mv?.35:0)-r*1.1+s(t*1.3+d)*.14,-d*r*.25,d*(.12+s(t*.9)*.08)]);S('fA'+n,[-r*.25+s(t*1.3+d-.8)*.2,0,0]);}for(let i=0;i<8;i++){const q=i/8*6.283+.2,o=.1+s(t*2+i*1.7)*.12;S('r'+i,[-s(q)*o+(mv?.45+s(t*4-i)*.1:0),0,c(q)*o]);}}
 else if(id==='tr_wisp'){const mv=a==='Move';S('core',[s(t*1.7)*.15,s(t*1.1)*.3,s(t*1.4)*.2],[s(t*2.3)*1.2,8+s(t*3.1)*1.6,0]);for(let i=0;i<5;i++){const f=1+s(t*11+i*2.1)*.18;S('f'+i,[(mv?-.7:-.15)+s(t*7+i)*.16,0,s(t*6+i*1.7)*.2],[0,0,0],[1,f,1]);}for(let i=0;i<4;i++){const f=1+s(t*8-i)*.12;S('t'+i,[s(t*3.2-i*.8)*.3+(mv?0:.15),s(t*2.6-i*.8)*.35,0],[0,0,0],[f,f,1]);}for(let i=0;i<3;i++)S('m'+i,[s(t*.7+i*2)*.9,t*(1.6+i*.5)+i*2.1,s(t*.5+i)*.8]);}
 else if(id==='tr_banshee'){const sc=a==='Scream'?k(t%4,.2,0,1.2,-.35,1.5,1,3.1,1,3.8,0):0,mv=a==='Move',r=Math.max(0,sc),j=s(t*44)*.015*r;S('body',[(mv?.22:.03)-sc*.16+j,s(t*.5)*.08,s(t*.8)*.04],[0,4+s(t*1.1)*1.8+r*3,0]);S('head',[(mv?-.18:0)-sc*.32+j*2,s(t*.6)*.16*(1-r),s(t*.7)*.1*(1-r)]);S('jaw',[.05+r*.8,0,0],[0,-r*1.2,0]);
  for(const [n,d] of [['L',-1],['R',1]]){S('uA'+n,[(mv?.3:0)-r*.5+s(t*1.1+d)*.08,0,d*(.1+r*1.05+s(t*.9)*.05)]);S('fA'+n,[-.15+s(t*1.1+d-.8)*.1-r*.35,0,d*r*.25]);}
  for(let i=0;i<7;i++){const d=(i-3)/3,L=(mv?.45:.08)+r*1.15;S('h'+i,[L+s(t*(1.6+r*5)-i*.9)*(.07+r*.08),0,d*(.04+r*.7)+s(t*1.3+i)*.05]);S('k'+i,[(mv?.25:.05)+r*.3+s(t*(1.6+r*5)-i*.9-1)*(.13+r*.1),0,s(t*1.3+i-1)*.09]);}
  for(let i=0;i<12;i++){const q=i/12*6.283,o=.02+r*.28+s(t*1.7+i*1.9)*.04;S('s'+i,[-s(q)*o+(mv?.3:0),0,c(q)*o]);const o2=.06+s(t*1.7+i*1.9-1)*.12+r*.2;S('v'+i,[-s(q)*o2+(mv?.35+s(t*3.4-i)*.08:0),0,c(q)*o2]);}}
 else if(id==='tr_face'){for(let i=0;i<4;i++)S('l'+i,[s(t*.9+i*1.7)*.07,s(t*.4+i)*.3,s(t*1.1+i*2.1)*.09]);}};
})();
