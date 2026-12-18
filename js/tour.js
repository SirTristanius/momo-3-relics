/* ===================================================================================================
   World Tour — one long handcrafted voxel strip through every biome: the six worlds and four future
   ones (Volcano Forge, Sky Islands, Sunken Reef, Haunted Grove). The camera flies along it behind the
   title / start card. momo.js runs buildTourG(api) during the loading screen, calls TOUR.step() while
   the game sits on the start card, draws TOUR.list, and asks TOUR_POSE() to animate the tour creatures.
   =================================================================================================== */
(function(){
const VS=4,WID=64,SEGL=72,HT=64,TS=32,BLN=12,SPEED=62;          // world units per voxel, strip width, voxels per biome, height, tile size, blend, camera speed
const h1=(a,b=0,c=0)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return ((h^(h>>>16))>>>0)/4294967296;};
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
const n2=(x,z,s=0)=>{const xi=Math.floor(x),zi=Math.floor(z),fx=sm(x-xi),fz=sm(z-zi),a=h1(xi,zi,s),b=h1(xi+1,zi,s),c=h1(xi,zi+1,s),d=h1(xi+1,zi+1,s);return a+(b-a)*fx+(c-a)*fz+(a-b-c+d)*fx*fz;};
const pick=(arr,k)=>arr[Math.floor(k*arr.length)%arr.length];
const pathX=Z=>WID/2+Math.sin(Z/23)*7+Math.sin(Z/9.7)*2;

/* ---------- biomes: height, colours, light and sky ---------- */
// light: sd sun direction, sc sun colour, sk sky ambient, gd ground bounce, li local-light strength, glw glow strength
const L=(sd,sc,sk,gd,li,glw)=>({sd,sc,sk,gd,li,glw});
const BIO=[
 {n:'Petal Meadow',base:12,bg:['#86cfff','#ffe1ef'],light:L([-.45,.82,.5],[1.02,.92,.78],[.62,.66,.82],[.46,.38,.34],.45,.85),pt:'petal',
  H:(X,Z,d)=>12+n2(X/10,Z/10)*4+Math.max(0,d-9)*.32+n2(X/4,Z/4,3)*1.2,
  C:(X,Y,Z,h)=>Y>=h-1?pick(['#7ed957','#6cc94a','#8ee060','#74d050'],h1(X,Z,1)):Y>=h-3?pick(['#8a5a3a','#7a4e32'],h1(X,Y,Z)):pick(['#8a8a96','#7a7a88'],h1(X,Y,Z)),path:['#e0c890','#d4b87a','#e8d4a0']},
 {n:'Glowroot Mine',base:10,bg:['#2a2040','#0e0a16'],light:L([.4,.8,-.45],[.66,.6,.86],[.44,.38,.6],[.2,.16,.24],1.1,1.25),pt:'mote',
  H:(X,Z,d)=>d<9.5?10+n2(X/3,Z/3)*1.2:10+Math.min(1,(d-9.5)/2.5)*(8+n2(X/6,Z/6,5)*7),
  C:(X,Y,Z,h,d)=>d<9.5&&Y>=h-1?pick(['#5a4a6e','#54466a','#62527a'],h1(X,Z,2)):(h1(X,Y,Z)<.2?'#2e2648':['#4a3a6e','#3a3058','#5a4a80','#43356a'][Math.floor((Y+Math.round(n2(X/5,Z/5)*2))/3)%4]),path:['#4e4060','#463a58']},
 {n:'Thornwood Hollow',base:10,water:9,wc:['#3e6a4a','#46744e','#3a6446','#4e7c54'],bg:['#3a2a5c','#ffb070'],light:L([-.7,.55,.3],[1.08,.74,.52],[.56,.46,.72],[.42,.3,.34],.7,1),pt:'firefly',
  H:(X,Z,d)=>7+n2(X/6,Z/6)*3.4+Math.max(0,d-12)*.35+(n2(X/3,Z/3,7)>.72?2:0),
  C:(X,Y,Z,h)=>Y>=h-1?pick(['#4a7a3a','#557f3c','#3f6e34'],h1(X,Z,3)):pick(['#4a3a2a','#3e3022'],h1(X,Y,Z)),path:['#8a6a44','#7a5c3a']},
 {n:'Crystal Hollows',base:11,bg:['#2a1f5a','#0d0a26'],light:L([.3,.8,-.5],[.52,.46,.82],[.36,.3,.62],[.14,.1,.22],1.2,1.35),pt:'spark',
  H:(X,Z,d)=>11+n2(X/7,Z/7)*3+(d>11?(d-11)*(1.1+n2(X/5,Z/5,9)*.9):0),
  C:(X,Y,Z,h)=>Y>=h-1?pick(['#a08ee0','#9482d4','#ae9cec'],h1(X,Z,4)):pick(['#6a5aa8','#5a4a9a','#4a3a7a'],h1(X,Y>>1,Z)),path:['#7a6ab4','#6e5ea8']},
 {n:'Windy Dunes',base:11,bg:['#ffd89a','#c87a44'],light:L([-.6,.7,.4],[1.12,.9,.66],[.7,.6,.6],[.6,.44,.3],.4,.85),pt:'sand',
  H:(X,Z,d)=>11+Math.sin((Z*.9+X*.5)/6)*1.6+n2(X/8,Z/8)*2+(d>11?(d-11)*.85*(.6+n2(X/9,Z/9,2)):0),
  C:(X,Y,Z,h)=>Y>=h-1?((X+Z)%4===0?'#e8bc70':pick(['#f4cf80','#f0c878','#f6d488'],h1(X,Z,5))):pick(['#d49a50','#c88c44','#dca458'],h1(X,Y,Z)),path:['#d6ac62','#cca05a']},
 {n:'Frostbite Peaks',base:12,bg:['#a8d0f4','#eef6ff'],light:L([-.4,.8,.45],[1,.98,1.04],[.72,.78,.94],[.62,.66,.74],.45,.9),pt:'snow',
  H:(X,Z,d)=>12+n2(X/8,Z/8)*3.5+Math.max(0,d-8)*.62*(.5+n2(X/6,Z/6,4))+n2(X/3,Z/3,9)*2*Math.min(1,Math.max(0,d-8)/6),
  C:(X,Y,Z,h,d,st)=>Y>=h-1&&!st?pick(['#ffffff','#f2f6ff','#e8f0fc'],h1(X,Z,6)):Y>=h-2&&!st?'#dfe8f6':pick(['#8a9ab8','#7a8aa8','#9aa8c4'],h1(X,Y,Z)),path:['#c8d4e6','#bccadc']},
 {n:'Volcano Forge',base:11,future:1,bg:['#3a1a1a','#ff7a3a'],light:L([-.5,.6,.4],[1.12,.66,.46],[.52,.36,.38],[.42,.24,.18],.8,1.0),pt:'ember',
  H:(X,Z,d)=>11+n2(X/7,Z/7)*3.6+Math.max(0,d-11)*.5,
  C:(X,Y,Z,h)=>Y>=h-1?pick(['#3a3438','#2e2a30','#444048'],h1(X,Z,7)):pick(['#2a2428','#342e34','#221e22'],h1(X,Y,Z)),path:['#5a4a44','#504038']},
 {n:'Sky Islands',base:18,future:1,bg:['#5ab0ff','#e6f6ff'],light:L([-.4,.85,.4],[1.06,1,.92],[.66,.74,.92],[.6,.62,.7],.4,.85),pt:'cloud',sky:1,
  H:()=>-99,C:()=>'#ffffff',path:['#9a7048','#8a6440']},
 {n:'Sunken Reef',base:8,future:1,bg:['#1a6a8a','#02182a'],light:L([.1,.9,.3],[.46,.82,1.04],[.24,.5,.66],[.14,.3,.36],.9,1.3),pt:'bubble',
  H:(X,Z,d)=>8+n2(X/7,Z/7)*3+Math.max(0,d-12)*.4,
  C:(X,Y,Z,h)=>Y>=h-1?(n2(X/5,Z/5,8)>.66?pick(['#5a9a7a','#4a8a6a'],h1(X,Z)):pick(['#e8d8a8','#dccc98','#f0e2b4'],h1(X,Z,8))):pick(['#c8b888','#b8a878'],h1(X,Y,Z)),path:['#b8c4c8','#a8b4b8']},
 {n:'Haunted Grove',base:11,future:1,bg:['#2a1e3e','#6a4a7a'],light:L([.3,.7,-.5],[.62,.5,.82],[.36,.3,.5],[.16,.12,.2],1.1,1.4),pt:'fog',
  H:(X,Z,d)=>11+n2(X/7,Z/7)*3+Math.max(0,d-10)*.42,
  C:(X,Y,Z,h)=>Y>=h-1?pick(['#4a5040','#565a46','#3e4438','#5a4e5a'],h1(X,Z,9)):pick(['#3a3242','#2e2836'],h1(X,Y,Z)),path:['#5a5260','#4e4656']}];
const NB=BIO.length,LEN=NB*SEGL;

/* ---------- runtime state ---------- */
const T={ready:false,on:false,list:[],tiles:[],props:[],mobs:[],t:2.2,HM:null,BIO,LEN:LEN*VS,
 fade:0,ty:null};
window.TOUR=T;

/* ---------- build: terrain grid → tiles, landmarks, creatures, future-world models ---------- */
window.buildTourG=function*(A,opt={}){const {V,put,get,box,part,model,reg,MODELS,ball,xtalV}=A;T.MODELS=MODELS;
 yield* futureModels(A);
 if(opt.terrain===false){T.ready=false;return;}
 const GV=V(0,0,0,WID-1,HT-1,LEN-1),HM=new Int16Array(WID*LEN).fill(-1),P=(x,y,z,c,g)=>{if(y<0||y>=HT)return;put(GV,x,y,z,c,g);if(y>HM[z*WID+(x|0)])HM[z*WID+(x|0)]=y;};
 const props=[],mobs=[],X0=-WID/2*VS,wx=X=>X0+X*VS+VS/2,wz=Z=>Z*VS+VS/2;
 const prop=(id,X,Z,ry=0,o={})=>{props.push({id,X,Z,ry,...o});};
 const mob=(id,X,Z,o={})=>{mobs.push({id,X,Z,...o});};
 // 1) heightfield + colours, column by column; each biome blends into the next over BLN voxels
 for(let Z=0;Z<LEN;Z++){const b=Math.min(NB-1,Math.floor(Z/SEGL)),u=Z-b*SEGL,w=b>0&&u<BLN?sm(u/BLN):1,pb=Math.max(0,b-1),px=pathX(Z);
  for(let X=0;X<WID;X++){const d=Math.min(21,Math.abs(X-px)),B=BIO[b],Bp=BIO[pb];let hc=B.H(X,Z,d),hp=w<1?Bp.H(X,Z,d):hc;
   if(B.sky&&w<1)hc=Bp.base-2;if(Bp.sky&&w<1&&!B.sky)hp=B.base-2;
   let h=hp+(hc-hp)*w;const bb=h1(X,Z,77)<w?b:pb,BB=BIO[bb];
   if(BB.sky)continue;
   const onPath=d<2.6;if(onPath)h=(BIO[b].base*w+BIO[pb].base*(1-w))+(BB.sky?0:0);
   h=Math.max(1,Math.round(h));const st=!onPath&&Math.abs(BB.H(X+1,Z,Math.min(21,Math.abs(X+1-px)))-BB.H(X,Z,d))>1.6;
   for(let Y=0;Y<h;Y++)P(X,Y,Z,onPath&&Y>=h-1?pick(BB.path,h1(X,Z,11)):BB.C(X,Y,Z,h,d,st));
   if(BB.water&&h<BB.water)for(let Y=h;Y<BB.water;Y++)P(X,Y,Z,pick(BB.wc,n2(X/3+Z*.02,Z/3,4)),0);}}
 yield;
 // 2) biome decorations (voxels) and placements (props, creatures)
 const top=(X,Z)=>HM[Math.max(0,Math.min(LEN-1,Z))*WID+Math.max(0,Math.min(WID-1,X|0))]+1;
 const near=(X,Z,r)=>Math.abs(X-pathX(Z))<r;
 const tree=(X,Z,cT,cL,r=2.6,hT=4)=>{const y0=top(X,Z);for(let y=0;y<hT;y++)P(X,y0+y,Z,cT[y%cT.length]);for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++)if(x*x+y*y*1.3+z*z<=r*r+h1(X+x,y,Z+z)*1.5)P(X+x,y0+hT+y+1,Z+z,pick(cL,h1(X+x,y0+y,Z+z)));};
 const spire=(X,Z,Hh,R,cs,lean=[0,0],glow=1)=>{const y0=top(X,Z)-1;for(let y=0;y<Hh;y++){const r=R*(1-y/Hh)+.4,cx=X+lean[0]*y,cz=Z+lean[1]*y;for(let z=-2;z<=2;z++)for(let x=-2;x<=2;x++)if(Math.abs(x)+Math.abs(z)<=r)P(Math.round(cx+x),y0+y,Math.round(cz+z),y>Hh-3?'#ffffff':cs[(x+z+40)%cs.length],glow);}};
 for(let b=0;b<NB;b++){const Z0=b*SEGL,B=BIO[b],R=(k,s=0)=>h1(b*97+k,s,31);
  const side=(k,minD,maxD)=>{maxD=maxD*1.25;const Z=Z0+BLN+Math.floor(R(k,1)*(SEGL-BLN-4)),sd=R(k,2)<.5?-1:1,X=Math.round(pathX(Z)+sd*(minD+R(k,3)*(maxD-minD)));return [Math.max(1,Math.min(WID-2,X)),Z,sd];};
  if(b===0){// Petal Meadow: blossom and oak trees, flowers, a village
   for(let k=0;k<30;k++){const [X,Z]=side(k,6,20);tree(X,Z,['#7a5232','#6a4628'],R(k,4)<.4?['#ffb0d0','#ff8fc0','#ffd0e4']:['#5fae5a','#6cc94a','#4f9a4a']);}
   for(let k=0;k<160;k++){const [X,Z]=side(100+k,3,22);P(X,top(X,Z),Z,pick(['#ff8fc0','#ffe066','#ffffff','#b08cff'],R(k,5)),1);}
   for(const [k,id,dz] of [[0,'t_house1',18],[1,'t_house2',30],[2,'t_smithy',44],[3,'t_well',26],[4,'t_house1',56]]){const Z=Z0+dz,sd=k%2?1:-1;prop(id,Math.round(pathX(Z)+sd*10),Z,sd>0?-Math.PI/2:Math.PI/2);}
   prop('flag',pathX(Z0+36)+4,Z0+36);prop('portal',pathX(Z0+64),Z0+64,0);
   for(let k=0;k<4;k++)mob(k%2?'slime':'burr',pathX(Z0+20+k*12)+(k%2?5:-6),Z0+20+k*12,{patrol:5});mob('v_elder',pathX(Z0+28)+4,Z0+28,{patrol:3,anim:'Walk'});mob('queen',pathX(Z0+50)-14,Z0+50,{boss:1,face:1});}
  if(b===1){// Glowroot Mine: canyon with rock arches, glowroot crystals, rails, mushrooms
   for(let a=0;a<2;a++){const Zc=Z0+22+a*26;for(let z=-1;z<=1;z++)for(let X=0;X<WID;X++){const Z=Zc+z;if(top(X,Z)>20)continue;const sag=Math.abs(X-pathX(Z))*.05;for(let y=0;y<2;y++)P(X,Math.round(21+y+sag+n2(X/3,Z,1)*1.4),Z,pick(['#4a3a6e','#3a3058','#5a4a80'],h1(X,y,Z)));}}
   for(let Z=Z0+4;Z<Z0+SEGL;Z+=2){const px=Math.round(pathX(Z));for(let x=-1;x<=1;x++)P(px+x,top(px,Z)-1,Z,'#6a4a30');}
   for(let Z=Z0+3;Z<Z0+SEGL;Z++){const px=Math.round(pathX(Z)),y=top(px,Z);P(px-1,y,Z,'#a0a8b8');P(px+1,y,Z,'#a0a8b8');}
   for(let k=0;k<26;k++){const [X,Z,sd]=side(k,8,12);spire(X,Z,3+Math.floor(R(k,6)*4),1.4,['#6fe3c8','#4fc8b0','#9af0e0'],[-sd*.25,0]);}
   for(let k=0;k<8;k++){const Z=Z0+8+k*8;prop(k%2?'gmush':'p_torch',pathX(Z)+(k%2?-6:6),Z);}
   prop('cart',pathX(Z0+30),Z0+30);prop('portal2',pathX(Z0+64),Z0+64);
   for(let k=0;k<4;k++)mob(k%2?'bat':'beetle',pathX(Z0+14+k*13)+(k%2?0:4),Z0+14+k*13,{patrol:6,fly:k%2?14:0});mob('matri',pathX(Z0+52)+12,Z0+52,{boss:1,face:1});}
  if(b===2){// Thornwood: swamp water, boardwalk, twisted trees, lily pads, stilt huts
   for(let Z=Z0;Z<Z0+SEGL;Z++){const px=pathX(Z);for(let X=Math.round(px-2);X<=Math.round(px+2);X++){const y=Math.max(top(X,Z),10);P(X,y,Z,(Z%3===0)?'#6a5034':'#8a6a44');if(Math.abs(X-px)>1.8&&Z%4===0)for(let yy=y-1;yy>=y-4;yy--)P(X,yy,Z,'#5a4030');}}
   for(let k=0;k<26;k++){const [X,Z]=side(k,5,20);const y0=top(X,Z),hT=5+Math.floor(R(k,7)*4);let cx=X,cz=Z;for(let y=0;y<hT;y++){if(y>2&&h1(k,y)<.4)cx+=h1(k,y,2)<.5?1:-1;P(cx,y0+y,cz,y%2?'#3a2a20':'#4a3426');if(y>1&&h1(k,y,5)<.35)P(cx+(h1(k,y,6)<.5?1:-1),y0+y,cz,'#8a3a3a');}
    for(let i=0;i<14;i++){const x=cx+Math.round((h1(k,i,8)-.5)*6),z=cz+Math.round((h1(k,i,9)-.5)*6),y=y0+hT+Math.round(h1(k,i,10)*2);P(x,y,z,pick(['#2c472e','#35543a','#3e5e34'],h1(i,k)));if(h1(i,k,3)<.3)for(let q=1;q<=2;q++)P(x,y-q,z,'#6a8a4a');}}
   for(let k=0;k<70;k++){const [X,Z]=side(200+k,3,18);if(top(X,Z)<=9){P(X,9,Z,'#5aa04a');if(R(k,8)<.25)P(X,10,Z,'#ff9ac8',1);}}
   prop('t_hut',pathX(Z0+24)+11,Z0+24,-Math.PI/2);prop('t_hut',pathX(Z0+48)-12,Z0+48,Math.PI/2);for(let k=0;k<6;k++)prop('firefly',pathX(Z0+10+k*10)+(k%2?7:-7),Z0+10+k*10,0,{oy:14});
   prop('portal3',pathX(Z0+64),Z0+64);for(let k=0;k<3;k++)mob(k===1?'owl':'puppet',pathX(Z0+16+k*15)+(k%2?-5:5),Z0+16+k*15,{patrol:4});mob('wyrm',pathX(Z0+40)+14,Z0+40,{boss:1,face:1,y:-10});}
  if(b===3){// Crystal Hollows: giant glowing crystal spires
   for(let k=0;k<22;k++){const [X,Z,sd]=side(k,6,20);spire(X,Z,7+Math.floor(R(k,6)*12),2+R(k,7)*1.6,R(k,8)<.5?['#7ae8ff','#4ac8f0','#c8f6ff']:['#ff6ad8','#d850c0','#ffb8f0'],[sd*.12,(R(k,9)-.5)*.2]);}
   for(let k=0;k<60;k++){const [X,Z]=side(300+k,3,16);P(X,top(X,Z),Z,pick(['#7ae8ff','#ff6ad8','#c8b8ff'],R(k,4)),1);}
   prop('cpil',pathX(Z0+20)+7,Z0+20);prop('cboul',pathX(Z0+34)-7,Z0+34);prop('chest_epic_crystal',pathX(Z0+44)+5,Z0+44,-Math.PI/2);prop('portal4',pathX(Z0+64),Z0+64);
   for(let k=0;k<3;k++)mob(k===1?'shardback':'shard',pathX(Z0+16+k*14)+(k%2?6:-5),Z0+16+k*14,{patrol:5});mob('titan1',pathX(Z0+50)-15,Z0+50,{boss:1,face:1});}
  if(b===4){// Windy Dunes: cacti, sandstone mesas, tents, the sun gate
   for(let k=0;k<20;k++){const [X,Z]=side(k,5,18);const y0=top(X,Z),hh=3+Math.floor(R(k,5)*3);for(let y=0;y<hh;y++)P(X,y0+y,Z,'#4a9a4a');if(hh>3){P(X+1,y0+2,Z,'#4a9a4a');P(X+1,y0+3,Z,'#4a9a4a');P(X-1,y0+1,Z,'#4a9a4a');P(X-1,y0+2,Z,'#4a9a4a');}P(X,y0+hh,Z,'#ff8aa8');}
   for(const [sd,dz] of [[-1,26],[1,50]]){const Zc=Z0+dz,Xc=Math.round(pathX(Zc)+sd*17);for(let z=-5;z<=5;z++)for(let x=-4;x<=4;x++){if(x*x+z*z*.7>22)continue;const y0=top(Xc+x,Zc+z);for(let y=0;y<10+(h1(x,z)>.6?1:0);y++)P(Xc+x,y0+y,Zc+z,['#c8743a','#d88a48','#b8642e','#e09a58'][Math.floor(y/2)%4]);}}
   prop('tent',pathX(Z0+16)+8,Z0+16,-Math.PI/2);prop('tent',pathX(Z0+20)-9,Z0+20,Math.PI/2);prop('obel',pathX(Z0+34)+6,Z0+34);prop('sungate',pathX(Z0+60),Z0+60);
   for(let k=0;k<4;k++)mob(k%2?'beetle':'scorp',pathX(Z0+14+k*12)+(k%2?-6:6),Z0+14+k*12,{patrol:5});mob('djinn1',pathX(Z0+44)+13,Z0+44,{boss:1,face:1,y:4});}
  if(b===5){// Frostbite Peaks: snowy pines, frozen pond, lodge, beacons
   for(let k=0;k<34;k++){const [X,Z]=side(k,5,18);const y0=top(X,Z),hh=6+Math.floor(R(k,5)*4);P(X,y0,Z,'#5a4030');for(let y=1;y<hh;y++){const r=Math.max(0,Math.round((hh-y)/2.2));for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++)if(Math.abs(x)+Math.abs(z)<=r)P(X+x,y0+y,Z+z,(Math.abs(x)+Math.abs(z)===r&&y%2===0)?'#ffffff':pick(['#2c5a44','#356a4e','#2a503e'],h1(X+x,y,Z+z)));}P(X,y0+hh,Z,'#ffffff');}
   {const Zc=Z0+30,Xc=Math.round(pathX(Zc)-12);for(let z=-6;z<=6;z++)for(let x=-6;x<=6;x++)if(x*x+z*z<34){const y=top(Xc+x,Zc+z)-1;P(Xc+x,y,Zc+z,pick(['#bff3ff','#a8e8fc','#d8f8ff'],h1(x,z)),h1(x,z,2)<.2?1:0);}}
   prop('f_lodge',pathX(Z0+16)+12,Z0+16,-Math.PI/2);prop('f_cabin',pathX(Z0+22)-11,Z0+22,Math.PI/2);prop('snowman',pathX(Z0+20)+5,Z0+20,-1);prop('f_sled',pathX(Z0+24)+5,Z0+24);
   for(let k=0;k<3;k++)prop('beacon',pathX(Z0+30+k*10)+(k%2?6:-6),Z0+30+k*10,0,{anim:'Lit',lit:1});prop('brazier',pathX(Z0+12)-5,Z0+12);prop('frostgate',pathX(Z0+60),Z0+60);
   for(let k=0;k<4;k++)mob(k%2?'icebat':'yeti',pathX(Z0+14+k*12)+(k%2?0:6),Z0+14+k*12,{patrol:5,fly:k%2?16:0});mob('rimefang',pathX(Z0+48)-16,Z0+48,{boss:1,face:1,s:.8});}
  if(b===6){// Volcano Forge (future): a smoking volcano, lava rivers, forges
   const Zc=Z0+36,Xc=pathX(Zc)>WID/2?5:WID-6;for(let z=-16;z<=16;z++)for(let x=-16;x<=16;x++){const X=Xc+x,Z=Zc+z;if(X<0||X>=WID)continue;const dd=Math.hypot(x,z);if(dd>16)continue;const hh=Math.round(36-dd*1.6+n2(X/2,Z/2)*2),y0=top(X,Z);for(let y=y0;y<hh;y++)P(X,y,Z,dd<3.2&&y===hh-1?pick(['#ff6a10','#e85a10','#ff8a20'],h1(X,y,Z)):(dd<4.5&&y>hh-3?'#5a2a1a':pick(['#2a2428','#3a3438','#4a4044'],h1(X,y,Z))),dd<3.2&&y===hh-1?1:0);
}
   for(let Z=Z0;Z<Z0+SEGL;Z++){const lx=pathX(Z)+Math.sin(Z/9)*9+(Math.sin(Z/9)>0?3:-3);for(let X=Math.round(lx-1);X<=Math.round(lx+1);X++){if(near(X,Z,3.2)||X<0||X>=WID)continue;const y=top(X,Z)-1;P(X,y,Z,pick(['#e85a10','#ff7a1a','#ff6a10','#ffa030'],n2(X/2,Z/2,6)),1);P(X,y-1,Z,'#3a1a10');}}
   for(let k=0;k<24;k++){const [X,Z]=side(k,4,18);P(X,top(X,Z)-1,Z,'#e85a10',1);}
   prop('tr_forge',pathX(Z0+20)+11,Z0+20,-Math.PI/2);prop('tr_forge',pathX(Z0+54)-11,Z0+54,Math.PI/2);prop('brazier',pathX(Z0+28)+5,Z0+28);prop('brazier',pathX(Z0+46)-5,Z0+46);
   for(let k=0;k<4;k++)mob('tr_imp',pathX(Z0+14+k*13)+(k%2?5:-5),Z0+14+k*13,{patrol:4});}
  if(b===7){// Sky Islands (future): floating islands joined by bridges, waterfalls, a cloud sea below
   const isl=[];for(let k=0;k<6;k++){const Z=Z0+6+k*12,X=pathX(Z)+(k%2?-4:4)*R(k,1),r=5.5+R(k,2)*3.5,ht=16+Math.round(R(k,3)*5);isl.push([X,Z,r,ht]);}
   for(const s of [[6,Z0+20,4,24],[WID-7,Z0+30,4.5,26],[8,Z0+52,3.5,12],[WID-9,Z0+60,4,20]])isl.push(s);
   for(const [Xc,Zc,r,ht] of isl)for(let z=-Math.ceil(r);z<=Math.ceil(r);z++)for(let x=-Math.ceil(r);x<=Math.ceil(r);x++){const X=Math.round(Xc+x),Z=Math.round(Zc+z),dd=Math.hypot(x,z)/r;if(dd>1||X<0||X>=WID)continue;const tp=ht+Math.round(n2(X/3,Z/3)*1.5),bt=tp-Math.round((1-dd*dd)*12+n2(X,Z,2)*2);
    for(let y=bt;y<=tp;y++)P(X,y,Z,y===tp?pick(['#8ee060','#7ed957','#9aea6a'],h1(X,Z)):y>tp-2?'#8a5a3a':pick(['#9a8a7a','#8a7a6a','#aa9a88'],h1(X,y,Z)));if(dd>.85&&h1(X,Z,3)<.25)for(let y=bt-1;y>bt-4;y--)P(X,y,Z,'#6a8a4a');}
   for(let k=0;k<5;k++){const a=isl[k],c=isl[k+1];const n=Math.ceil(Math.abs(c[1]-a[1]));for(let i=0;i<=n;i++){const t=i/n,Z=Math.round(a[1]+(c[1]-a[1])*t),X=Math.round(a[0]+(c[0]-a[0])*t),y=Math.round(a[3]+(c[3]-a[3])*t-Math.sin(t*Math.PI)*1.5);for(let x=-1;x<=1;x++)P(X+x,y,Z,i%2?'#9a7048':'#8a6440');if(i%3===0){P(X-2,y+1,Z,'#6a4a30');P(X+2,y+1,Z,'#6a4a30');}}}
   for(const [Xc,Zc,r,ht] of isl.slice(0,6))if(h1(Xc|0,Zc)<.7){const X=Math.round(Xc+r*.8),Z=Math.round(Zc);for(let y=ht;y>ht-26&&y>0;y--)P(X,y,Z,y%3?'#bfe8ff':'#ffffff',y>ht-10?1:0);}
   for(let Z=Z0;Z<Z0+SEGL;Z++)for(let X=0;X<WID;X++){const c=n2(X/7,Z/7,12);if(c>.45){const t2=Math.round((c-.45)*10);for(let y=3;y<=4+t2;y++)P(X,y,Z,y===4+t2?'#ffffff':'#eef6ff');}}
   for(let k=0;k<5;k++){const [Xc,Zc,r,ht]=isl[k];tree(Math.round(Xc+(k%2?-2:2)),Math.round(Zc+2),['#7a5232'],['#5fae5a','#7ed957','#ffd0e4'],2.2,3);}
   prop('tr_airship',WID*.25,Z0+30,0,{ay:34*VS,drift:1});prop('tr_airship',WID*.8,Z0+56,Math.PI,{ay:30*VS,drift:1});
   for(let k=0;k<3;k++)mob('tr_ray',pathX(Z0+18+k*16)+(k%2?-10:10),Z0+18+k*16,{patrol:10,fly:110});}
  if(b===8){// Sunken Reef (future): coral, kelp, ruined columns
   for(let k=0;k<34;k++){const [X,Z]=side(k,4,20);const y0=top(X,Z),cs=pick([['#ff6a8a','#ff8aa8'],['#ffa84a','#ffc070'],['#b06aff','#c890ff'],['#4ad0c0','#7ae8d8']],R(k,4));let x=X,z=Z;for(let br=0;br<4;br++){x=X;z=Z;for(let y=0;y<3+Math.floor(h1(k,br)*4);y++){P(x,y0+y,z,cs[y%2],h1(k,br,y)<.15?1:0);if(y>0&&h1(k,br,y+1)<.4){x+=h1(k,y,br)<.5?1:-1;}if(h1(k,br,y+5)<.3)z+=1;}}}
   for(let k=0;k<40;k++){const [X,Z]=side(100+k,3,20);const y0=top(X,Z),hh=7+Math.floor(R(k,6)*8);let x=X;for(let y=0;y<hh;y++){if(y%4===3)x+=h1(k,y)<.5?1:0;P(x,y0+y,Z,y%3?'#3a8a4a':'#4a9a52');}}
   for(const [sd,dz,hh] of [[-1,20,9],[1,24,5],[-1,40,12],[1,46,8],[1,58,3]]){const Z=Z0+dz,X=Math.round(pathX(Z)+sd*8),y0=top(X,Z);for(let y=0;y<hh;y++)for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++)if(Math.abs(x)+Math.abs(z)<2||y===0||y===hh-1)P(X+x,y0+y,Z+z,y%4===0?'#8a9aa0':'#a0b0b8');}
   prop('tr_ruin',pathX(Z0+32)+10,Z0+32,-Math.PI/2);prop('tr_coral',pathX(Z0+14)-6,Z0+14);prop('tr_coral',pathX(Z0+50)+6,Z0+50);prop('chest_rare',pathX(Z0+36)-5,Z0+36,Math.PI/2);
   for(let k=0;k<5;k++)mob('tr_jelly',pathX(Z0+12+k*12)+(k%2?-7:7),Z0+12+k*12,{patrol:3,fly:30+k*8});}
  if(b===9){// Haunted Grove (future): dead trees, graves, glowing mushrooms, wisps and ghosts
   for(let k=0;k<26;k++){const [X,Z]=side(k,5,20);const y0=top(X,Z),hh=7+Math.floor(R(k,5)*5);for(let y=0;y<hh;y++)P(X,y0+y,Z,y%3?'#2a2428':'#3a3238');for(let br=0;br<4;br++){let x=X,z=Z,y=y0+3+Math.floor(h1(k,br)*(hh-3));const dx=h1(k,br,2)<.5?1:-1,dz=h1(k,br,3)<.5?1:-1;for(let i=0;i<3;i++){x+=dx;if(i%2)z+=dz;y+=i?1:0;P(x,y,z,'#3a3238');}}}
   for(let k=0;k<50;k++){const [X,Z]=side(200+k,3,18);const y=top(X,Z);P(X,y,Z,'#e8e0d0');P(X,y+1,Z,pick(['#b06aff','#7af0d8','#c890ff'],R(k,3)),1);}
   for(let k=0;k<10;k++){const Z=Z0+14+(k>>1)*9,sd=k%2?1:-1;prop('tr_grave',pathX(Z)+sd*(5+(k%3)),Z,sd>0?-Math.PI/2:Math.PI/2);}
   prop('tr_ruin',pathX(Z0+56)-10,Z0+56,Math.PI/2);
   for(let k=0;k<6;k++)mob('tr_wisp',pathX(Z0+10+k*10)+(k%2?-6:6),Z0+10+k*10,{patrol:4,fly:18});for(let k=0;k<2;k++)mob('tr_ghost',pathX(Z0+28+k*20)+(k?8:-8),Z0+28+k*20,{patrol:5,fly:14});}
  yield;}
 // 3) slice the grid into tiles
 for(let tz=0;tz<LEN;tz+=TS)for(let tx=0;tx<WID;tx+=TS){let ymax=0;for(let z=tz;z<tz+TS;z++)for(let x=tx;x<tx+TS;x++)ymax=Math.max(ymax,HM[z*WID+x]);if(ymax<0)continue;
  const v=V(tx,0,tz,tx+TS-1,ymax,tz+TS-1);for(let z=tz;z<tz+TS;z++)for(let y=0;y<=ymax;y++)for(let x=tx;x<tx+TS;x++){const c=get(GV,x,y,z);if(c)v.a[(x-tx)+y*v.w+(z-tz)*v.w*v.h]=c;}
  const m=model('tour tile','chunk',1,[part('t',v,[0,0,0],-1,{noise:.06})]);T.tiles.push({m,x:X0,y:0,z:0,ry:0,s:VS,anim:'',t:0,stat:1,tour:1,cx:X0+(tx+TS/2)*VS,cz:(tz+TS/2)*VS});yield;}
 T.HM=HM;T.tilesReady=true;T._pend={props,mobs,top,wx,wz};
};
// place the landmarks and creatures once every model exists (the last loading step)
T.finish=function(){if(!T._pend||T.ready)return;const MODELS=T.MODELS,{props,mobs,top,wx,wz}=T._pend;T.props=[];T.mobs=[];
 for(const p of props){const m=MODELS[p.id];if(!m)continue;const y=p.ay!=null?p.ay:top(Math.round(p.X),Math.round(p.Z))*VS+(p.oy||0);T.props.push({m,x:wx(p.X),y,z:wz(p.Z),ry:p.ry||0,s:p.s||1,anim:p.anim||(m.anims||['Idle'])[0],t:h1(p.X|0,p.Z)*9,tour:1,lit:p.lit,drift:p.drift,x0:wx(p.X),lk:1});}
 for(const q of mobs){const m=MODELS[q.id];if(!m)continue;const gy=top(Math.round(q.X),Math.round(q.Z))*VS;const I={m,x:wx(q.X),y:gy+(q.fly||0)+(q.y||0),z:wz(q.Z),ry:0,s:q.s||1,anim:q.boss?(m.anims||['Idle'])[0]:(m.anims||[]).includes('Move')?'Move':(m.anims||['Idle'])[0],t:h1(q.X|0,q.Z|0)*9,tour:1,
  x0:wx(q.X),y0:gy+(q.fly||0)+(q.y||0),pr:(q.patrol||0)*VS,ph:h1(q.Z|0,7)*6.28,boss:q.boss,fly:q.fly,face:q.face};if(q.anim)I.anim=q.anim;if(q.boss)I.ry=Math.atan2(wx(pathX(q.Z))-I.x,0)||0;T.mobs.push(I);}
 T.ready=true;T._pend=null;};

/* ---------- per-frame: camera path, visible list, creatures, light, sky, particles ---------- */
const lerpL=(a,b,t)=>{const o={};for(const k in a)o[k]=Array.isArray(a[k])?a[k].map((v,i)=>v+(b[k][i]-v)*t):a[k]+(b[k]-a[k])*t;return o;};
const hexRGB=h=>{const v=parseInt(h.slice(1),16);return [v>>16&255,v>>8&255,v&255];},mixHex=(a,b,t)=>{const A=hexRGB(a),B=hexRGB(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')';};
const groundY=(Zw)=>{if(!T.HM)return 40;const Z=Math.max(0,Math.min(LEN-1,Math.floor(Zw/VS))),X=Math.round(pathX(Z));let best=-1;for(let x=-2;x<=2;x++)best=Math.max(best,T.HM[Z*WID+Math.max(0,Math.min(WID-1,X+x))]);return (best<0?14:best+1)*VS;};
T.lock=-1;
T.step=function(dt,cam,G){if(!T.tilesReady)return null;T.t+=dt;const lk=T.lock>=0&&T.lock<NB,z0=lk?(T.lock*SEGL+BLN)*VS:0,Lw=lk?(SEGL-BLN-4)*VS:LEN*VS;
 let z=z0+(T.t*(lk?SPEED*.6:SPEED))%Lw;const ahead=60;
 // fade out at the end of the strip (or of the locked biome), wrap, fade back in
 const edge=z0+Lw-z,st=z-z0;T.fade=edge<90?1-edge/90:st<70?1-st/70:0;
 const zt=Math.min(LEN*VS-1,z+ahead),Zv=zt/VS,X=pathX(Zv),gy=groundY(zt);T.ty=T.ty==null?gy:T.ty+(gy-T.ty)*Math.min(1,dt*1.2);
 cam.tgt[0]=-WID/2*VS+X*VS;cam.tgt[2]=zt;cam.tgt[1]=T.ty+10;
 cam.yaw=Math.PI+.36+Math.sin(T.t*.07)*.2;cam.pitch=.62+Math.sin(T.t*.053)*.07;cam.dist=245+Math.sin(T.t*.09)*30;cam.auto=false;
 // biome under the camera target: light, sky and particles blend across the seams
 const fb=Math.min(NB-1,Math.max(0,(Zv-BLN*.5)/SEGL)),b=Math.floor(fb),u=fb-b,k=sm(Math.max(0,(u-.84)/.16)),b2=Math.min(NB-1,b+1);
 const light=lerpL(BIO[b].light,BIO[b2].light,k),bg='linear-gradient('+mixHex(BIO[b].bg[0],BIO[b2].bg[0],k)+','+mixHex(BIO[b].bg[1],BIO[b2].bg[1],k)+')';
 // visible list
 const L=[],tx=cam.tgt[0],tz=cam.tgt[2],R=480;
 for(const I of T.tiles)if(Math.abs(I.cz-tz)<R)L.push(I);
 for(const I of T.props){if(Math.abs(I.z-tz)>R)continue;if(I.drift){I.x=I.x0+Math.sin(T.t*.15+I.z)*40;I.y+=Math.sin(T.t*.8+I.z)*.05;}L.push(I);}
 for(const I of T.mobs){if(Math.abs(I.z-tz)>R)continue;if(!I.boss&&I.pr){const a=T.t*(I.fly?.5:.7)+I.ph,ox=Math.sin(a)*I.pr,vx=Math.cos(a);I.x=I.x0+ox;I.z=I.z;I.ry=vx>0?Math.PI/2:-Math.PI/2;if(I.fly)I.y=I.y0+Math.sin(T.t*1.3+I.ph)*6;}
  if(I.boss&&I.face){I.ry=Math.atan2(tx-I.x,tz-I.z);}L.push(I);}
 T.list=L;
 // particles near the target
 if(G&&G.pt&&G.pt.length<200){const pt=BIO[k>.5?b2:b].pt,n=Math.random()<dt*30?2:0;for(let i=0;i<n;i++){const x=tx+(Math.random()-.5)*260,zz=tz+(Math.random()-.4)*260,y=T.ty+Math.random()*90;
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
