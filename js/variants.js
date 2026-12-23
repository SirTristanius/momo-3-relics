/* ---------- world variants ("reskins") of the universal enemies ----------
   Owner's rule: the SAME body, size and movement as the original, made of another material, plus two or three small features.
   Every variant starts from the original's own voxels (slime(0), bat(0), burr(0)), so shape and poses can never drift apart.
   Models `<base>_<world>`, same kind as the original. Petal Meadow keeps the originals. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
window.variantModelsG=function*(A){const {V,put,get,box,part,model,reg}=A,EA=['Idle','Move','Attack','Hurt'];
 // copy the original into a roomier grid and repaint it: f(x,y,z,hex,glow) returns a colour, [colour,glow], null (remove) or undefined (keep)
 const skin=(v,B,f)=>{const o=V(...B);for(let i=0;i<v.a.length;i++){const c=v.a[i];if(!c)continue;const x=v.x0+i%v.w,y=v.y0+Math.floor(i/v.w)%v.h,z=v.z0+Math.floor(i/(v.w*v.h)),h='#'+(c&0xffffff).toString(16).padStart(6,'0'),g=c>>24&1,r=f(x,y,z,h,g);if(r===null)continue;if(r===undefined)put(o,x,y,z,h,g);else if(Array.isArray(r))put(o,x,y,z,r[0],r[1]);else put(o,x,y,z,r);}return o;};
 const mk=(id,kind,name,h,parts,info,lights)=>reg(id,model(name,kind,h,parts,{cat:'Enemy variants',info,anims:EA,lights}));
 // big flat facets (cells) for crystal
 const facet=(x,y,z,c)=>{let a=1e9,b=1e9,t=0;const i=Math.floor(x/c),j=Math.floor(y/c),k=Math.floor(z/c);for(let p=-1;p<=1;p++)for(let q=-1;q<=1;q++)for(let r=-1;r<=1;r++){const h=hx(i+p,j+q,k+r),e=Math.hypot(x-(i+p+(h%97)/97)*c,y-(j+q+(h%89)/89)*c,z-(k+r+(h%83)/83)*c);if(e<a){b=a;a=e;t=h%1000;}else if(e<b)b=e;}return [t,b-a];};
 const shard=(v,x,y,z,L,w,dx,dz,c)=>{for(let q=0;q<=L;q++){const r=q>L-2?0:w;for(let i=0;i<=r;i++)for(let j=0;j<=r;j++)put(v,x+Math.round(dx*q)+i,y+q,z+Math.round(dz*q)+j,q===L?'#ffffff':c[(i+j+(q>L/2?1:0))%c.length],q>=L-1?1:0);}};

 /* ===== slimes: same block of jelly, same brows, eyes and grin ===== */
 const SB=[-11,-1,-11,11,20,11],FACE=new Set(['#0c1a0e','#140a10','#f4ede0','#a83a4a']);
 const slimeOf=(mat,o={})=>skin(slime(0)[0].v,SB,(x,y,z,h,g)=>{if(g)return [o.eye||h,1];if(z===7&&FACE.has(h))return h==='#f4ede0'?o.teeth||h:h==='#0c1a0e'?(y>=7&&o.brow2)||o.brow||h:h==='#a83a4a'?o.tongue||h:o.mouth||h;if(y>=11)return null;return mat(x,y,z);});
 // Glowroot Mine: fungus flesh with a spotted cap skin and glowing mushrooms
 {const v=slimeOf((x,y,z)=>{const h=hx(x,y,z)%100;if(y>=8||y===7&&hx(x,z,3)%3){const s=Math.hypot(((x+40)%7)-3,((z+42)%7)-3)<1.5;return s&&y>=8?[h<50?'#8affe0':'#5ae0c0',1]:h<18?'#8a50c8':h<60?'#6a38a8':'#7a44b8';}return y<=1?'#4f8a7c':Math.abs(sn((x+z)*.9))<.22?'#8cc8b4':h<10?'#e4fff4':h<55?'#b4dccc':'#a4d0be';},{eye:'#7affdc',brow:'#1a1030'});
  for(const [x,z,H,R] of [[-4,-3,3,2],[3,-1,4,2],[0,-6,2,1],[5,3,2,1],[-6,2,2,1]]){for(let q=0;q<H;q++)put(v,x,11+q,z,'#cfeee0');for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(Math.abs(i)+Math.abs(j)<=R+(R>1?1:0)){put(v,x+i,11+H,z+j,Math.abs(i)+Math.abs(j)>=R?'#3fc8a8':'#8affe0',1);if(R>1&&Math.abs(i)+Math.abs(j)<2)put(v,x+i,12+H,z+j,'#c8fff0',1);}}
  mk('slime_mine','slime','Glowcap slime',15,[part('body',v,[0,0,0],-1,{noise:.04})],'Slime of the Glowroot Mine · cave fungus instead of jelly: a spotted purple skin on top and glowing mushrooms',[[0,14,0,'#7affdc',20,0]]);}yield;
 // Thornwood: murky bog water with moss, a lily pad and reeds
 {const v=slimeOf((x,y,z)=>{const h=hx(x,y,z)%100,w=sn(x*.5+sn(z*.6)*1.4)+sn(y*.7+z*.4);if(y<=1)return h<40?'#4a3e24':'#5a4c2c';if(y>=6&&w>.5+(10-y)*.2)return h<40?'#7aa04a':'#5f8a3c';return w<-1?'#3a4a26':h<9?'#a8b860':h<50?'#56642f':'#647338';},{eye:'#ffd34e',brow:'#1c2410',mouth:'#1a1a0c'});
  for(const [x,z,L] of [[-9,1,5],[-9,-4,3],[8,2,4],[8,-3,6],[-2,-9,5],[3,-9,3]])for(let q=0;q<L;q++)put(v,x,8-q,z,q%2?'#6f9a40':'#86b04e');
  for(let z=-7;z<=5;z++)for(let x=-7;x<=6;x++){const r=Math.hypot(x+.5,z+1),a=Math.atan2(z+1,x+.5);if(r>6.2||Math.abs(a-1.2)<.22&&r>1.4)continue;put(v,x,11,z,Math.abs(sn(a*4))<.2?'#a8e07a':r>5.2?'#2f7a3a':'#4aa04a');}
  for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])put(v,-3+a,12,-3+b,a||b?'#ffb0d8':'#ffe48a',a||b?0:1);put(v,-3,13,-3,'#ffe0f0');
  for(const [x,z,H] of [[5,-5,6],[6,-3,4]]){for(let q=0;q<H;q++)put(v,x,10+q,z,'#6f9a40');for(let q=0;q<2;q++)put(v,x,10+H+q,z,'#6a4224');}
  mk('slime_thorn','slime','Bog slime',17,[part('body',v,[0,0,0],-1,{noise:.04})],'Slime of Thornwood Hollow · made of murky bog water, with hanging moss, a lily pad on its head and two reeds',[]);}yield;
 // Crystal Hollows: cut amethyst with crystal spikes and glass teeth
 {const C=['#6a3ab0','#8450cc','#a06ae4','#b98af4','#5a2f9c'],v=slimeOf((x,y,z)=>{const [t,g]=facet(x,y*1.1,z,6);return g<.55?['#e6d4ff',0]:y<=1?C[4]:C[(t+(y>7?1:0))%5];},{eye:'#8af4ff',teeth:'#c8f8ff',brow:'#1e0f3a',mouth:'#170a2c',tongue:'#ff8af0'});
  const K=['#c87aff','#ff9af4','#8ad8ff'];shard(v,-1,10,-2,6,1,0,0,[K[0],K[1]]);shard(v,-5,10,1,4,1,-.3,.1,[K[2],'#b8f0ff']);shard(v,4,10,0,5,1,.3,0,[K[1],K[0]]);shard(v,2,10,-6,4,1,.1,-.3,[K[2],'#b8f0ff']);shard(v,-5,10,-5,3,1,-.3,-.3,[K[0],K[1]]);
  mk('slime_crystal','slime','Geode slime',17,[part('body',v,[0,0,0],-1,{noise:.02})],'Slime of the Crystal Hollows · cut amethyst with bright edges, crystal spikes and teeth of glass',[[0,14,0,'#c87aff',20,0]]);}yield;
 // Windy Dunes: layered sand under a broken urn
 {const v=slimeOf((x,y,z)=>{const h=hx(x,y,z)%100,l=((y+Math.round(sn(x*.45+z*.3)*1.1))%4+4)%4;return h<4?'#fff0b0':y<=1?(h<50?'#b8823a':'#c89244'):l===0?'#d09a48':l===1?'#ecc470':h<50?'#e0b058':'#e6b862';},{eye:'#5affe8',brow:'#5a3214',mouth:'#3a1e0c',teeth:'#fff6dc',tongue:'#c8743e'});
  for(let q=0;q<5;q++)for(let i=0;i<44;i++){const a=i/44*6.283,r=q===0?3.6:q===4?5:4.4;if(q>1&&a>.3&&a<1.5&&q>1+Math.abs(a-.9)*4)continue;put(v,-.5+cs(a)*r,10+q,-1.5+sn(a)*r,q===1?'#2a6a8a':q===2?((i>>2)%2?'#e8c890':'#c8743e'):q===3?'#e0b04a':'#c8743e');}for(let z=-4;z<=1;z++)for(let x=-4;x<=3;x++)if(Math.hypot(x+.5,z+1.5)<3.6)put(v,x,12,z,hx(x,z)%5?'#ecc470':'#fff0b0');
  for(const [x,z,L] of [[-9,3,6],[8,-1,5],[-4,-9,6]])for(let q=0;q<L;q++)put(v,x,8-q,z,q===L-1?'#fff0b0':'#ecc470');
  mk('slime_dunes','slime','Urn slime',15,[part('body',v,[0,0,0],-1,{noise:.04})],'Slime of the Windy Dunes · layers of golden sand that keep trickling down, with a broken urn for a hat',[]);}yield;
 // Frostbite Peaks: clear glacier ice with snow on top, icicle teeth and a frozen fish
 {const FI=[[-3,5],[-3,6],[-2,4],[-2,5],[-2,6],[-1,3],[-1,4],[-1,5],[-1,6],[-1,7],[0,4],[0,5],[0,6],[1,5],[2,4],[2,5],[2,6],[3,3],[3,4],[3,6],[3,7]],keep=[];
  const v=slimeOf(()=>'#010203',{eye:'#8af4ff',brow:'#0c2440',brow2:'#eefbff',mouth:'#0c2440',teeth:'#ffffff',tongue:'#3f7fae'});
  for(let i=0;i<v.a.length;i++)if(v.a[i]&&(v.a[i]&0xffffff)!==0x010203)keep.push([i,v.a[i]]);if(typeof glaze==='function')glaze(v,{cell:6,snow:1,cut:0,dark:(x,y,z)=>x>5&&FI.some(([a,b])=>a===z&&b===y)?(z===-2&&y===6?'#101c30':z>1?'#e07a4a':(z+y)%2?'#f09a5a':'#d86a3a'):0});for(const [i,c] of keep)v.a[i]=c;
  for(const [x,z,L] of [[-9,2,3],[-9,-3,2],[8,1,2],[8,-5,3],[-4,-9,3],[2,-9,2]])for(let q=0;q<L;q++)put(v,x,8-q,z,q===L-1?'#ffffff':'#c4ecfc',q===L-1?1:0);for(let z=-7;z<=5;z++)for(let x=-7;x<=6;x++)if(Math.hypot(x+.5,z+1)<4.4+hx(x,z)%2)put(v,x,11,z,hx(x,z,2)%5?'#f0f6ff':'#dfeaf8');for(let z=-3;z<=2;z++)for(let x=-3;x<=2;x++)if(Math.hypot(x+.5,z+.5)<2.8)put(v,x,12,z,'#ffffff');
  mk('slime_frost','slime','Floe slime',13,[part('body',v,[0,0,0],-1,{noise:.02})],'Slime of Frostbite Peaks · frozen solid: clear ice with snow on top, icicles, and a little fish stuck in its side',[]);}yield;

 /* ===== bats: same little square body and the same wings ===== */
 const BB=[-7,-6,-6,7,14,7],WB=[[-16,-3,-3,0,11,3],[0,-3,-3,16,11,3]];
 // f: body colours by role ('fur','belly','ear','mouth','fang','foot'); w(i,y,top,rib): wing colours, i = distance from the body
 const batOf=(f,w,eye,eyeR,ears=1)=>{const P=bat(0),n=k=>P.find(p=>p.n===k).v,b=skin(n('body'),BB,(x,y,z,h)=>{const r=y===-1?'foot':h==='#ffffff'?'fang':z===2&&(y===1||y===0)&&(x===-1||x===0)?'mouth':y>=6?'ear':y<=1?'belly':'fur';if(r==='ear'&&!ears)return null;return f(r,x,y,z);});
  const W=[['wl',-1],['wr',1]].map(([k,s],q)=>skin(n(k),WB[q],(x,y,z)=>{const i=Math.abs(x)-2,top=3+Math.round(sn(i/10*PI)*3.5);return w(i,y,y===top,i%3===0,z);}));
  const E=['v','alt'].map((k,q)=>skin(P.find(p=>p.n==='eyes')[k],BB,()=>[q?eyeR:eye,1]));return {b,wl:W[0],wr:W[1],E};};
 const batParts=(B,o={})=>[part('body',B.b,[0,3,0],-1,{noise:.03}),part('wl',B.wl,[-3,4,0],'body',{noise:.03}),part('wr',B.wr,[3,4,0],'body',{noise:.03}),part('eyes',B.E[0],[0,3,0],'body',{alt:B.E[1],noise:0})];
 // Glowroot Mine: sooty fur, bigger ears, a glowing nose leaf, fungus spots on the wings
 {const B=batOf((r,x,y,z)=>({fur:hx(x,y,z)%4?'#4a3e54':'#5c4c66',belly:'#362c40',ear:'#2a2232',mouth:'#1a0e1c',fang:'#fff6e8',foot:'#8a7690'})[r],(i,y,top,rib)=>top||rib?'#2a2232':hx(i,y,3)%6===0?['#5affd0',1]:'#7a4a6a','#ffe07a','#ff4d6d',0);
  for(const s of [-1,1])for(let q=0;q<6;q++){const w=q<4?1:0;for(let i=-w;i<=w;i++)put(B.b,(s<0?-2.5:1.5)+s*(q*.35)+i,6+q,0,q>4||Math.abs(i)===1?'#2a2232':'#e08aa4');}for(const [x,y] of [[-1,1],[0,1],[-1,2],[0,2]])put(B.b,x,y,3,y>1?'#5affd0':'#2a9a88',y>1?1:0);
  mk('bat_mine','bat','Echo bat',21,batParts(B),'Bat of the Glowroot Mine · sooty fur, bigger ears, a glowing nose, and fungus spots on its wings',[[0,3,5,'#5affd0',10,0]]);}yield;
 // Thornwood: bark body, leaf wings, an acorn cap
 {const LF=['#5fa446','#4a8a3a','#7ab84e'],B=batOf((r,x,y,z)=>({fur:(x+20)%2?'#6a4a30':hx(x,y,z)%3?'#5a3e28':'#7a5a38',belly:'#4a3220',ear:'#4a8a3a',mouth:'#1c120c',fang:'#e8e0c0',foot:'#4a3220'})[r],(i,y,top,rib)=>rib&&!top?'#d8e88a':top?'#5a3e28':i>7?(hx(i,y)%2?'#c8a03a':'#b8642e'):LF[hx(i,y,2)%3],'#d8ff5a','#ff5a3a',0);
  box(B.b,-4,6,-3,3,6,3,(x,y,z)=>(x+z+20)%2?'#8a6a3a':'#a8844a');box(B.b,-3,7,-2,2,7,2,(x,y,z)=>(x+z+20)%2?'#a8844a':'#8a6a3a');put(B.b,-1,8,0,'#5a3e28');put(B.b,-1,9,0,'#5a3e28');for(const [a,b] of [[1,9],[2,10],[1,10],[2,9],[3,10]])put(B.b,-1+a,b,0,a>2?'#a8e07a':'#7ab84e');
  mk('bat_thorn','bat','Leafwing',20,batParts(B),'Bat of Thornwood Hollow · a body of bark, wings of autumn leaves and an acorn cap',[]);}yield;
 // Crystal Hollows: cut gem body, glass wings, crystal ears
 {const C=['#7a5ae0','#a88aff','#5a3ab8','#8f6cf0'],B=batOf((r,x,y,z)=>({fur:C[((x+10>>1)+(y>>1)+(z+10>>1))%4],belly:'#4a2f9c',mouth:'#170a2c',fang:'#c8f8ff',foot:'#8ae8ff',ear:'#8ae8ff'})[r],(i,y,top,rib)=>top?['#f0fbff',1]:rib?'#d0c0ff':((i>>1)+y)%3===0?'#8ae8ff':(i+y)%2?'#8a6af0':'#a88aff','#8af4ff','#ff4a6a',0);
  shard(B.b,-4,6,-1,4,1,-.25,0,['#8ae8ff','#c0f4ff']);shard(B.b,2,6,-1,4,1,.25,0,['#8ae8ff','#c0f4ff']);shard(B.b,-1,6,-1,2,1,0,0,['#c87aff','#ff9af4']);for(let q=0;q<4;q++)for(let i=0;i<(q<2?2:1);i++)put(B.b,-1+i,-1-q,-1,q>2?'#ffffff':'#8ae8ff',q>1?1:0);
  mk('bat_crystal','bat','Prism bat',20,batParts(B),'Bat of the Crystal Hollows · a cut gem with wings of glass, crystal ears and a shard for a tail',[[0,5,0,'#8af4ff',12,0]]);}yield;
 // Windy Dunes: wrapped in bandages, bone-ribbed wings, a gold collar, taller ears
 {const B=batOf((r,x,y,z)=>({fur:(y+(x+z+20>>2))%2?'#e4d4a4':hx(x,y,z)%3?'#d0bc88':'#b8a270',belly:(y+(x+20>>2))%2?'#d0bc88':'#a8925e',ear:'#4a3a40',mouth:'#2a1c18',fang:'#fffaf0',foot:'#c8b898'})[r],(i,y,top,rib)=>top||rib?'#e6dcc4':hx(i>>1,y>>1,9)%8===0?null:hx(i,y)%4?'#8a5040':'#7a4438','#5affe8','#ff5a3a',0);
  for(const s of [-1,1])for(let q=0;q<5;q++){const X=(s<0?-3:2)+s*(q>2?1:0);put(B.b,X,6+q,0,q===2?'#ffd862':q>3?'#2a2230':'#4a3a40');if(q<4)put(B.b,X-s,6+q,0,q===2?'#ffd862':'#c88a5a');}
  for(let x=-4;x<=3;x++)for(let z=-3;z<=3;z++)if(x===-4||x===3||z===-3||z===3)put(B.b,x,0,z,(x+z+20)%3===0?'#2ab8b0':'#e8b83a');put(B.b,-1,-1,3,'#5affe8',1);put(B.b,0,-1,3,'#5affe8',1);for(const [x,L] of [[-2,5],[1,4]])for(let q=0;q<L;q++)put(B.b,x,1-q,-3-(q>2?1:0),q%2?'#e4d4a4':'#c0aa74');
  mk('bat_dunes','bat','Tomb bat',20,batParts(B),'Bat of the Windy Dunes · wrapped in old bandages, with a gold collar and bones showing through its wings',[]);}yield;

 /* ===== spiky burrs: same ball, same ring of spikes, same feet ===== */
 const RB=[-12,-6,-12,12,20,12],CY=7;
 // skinF(x,y,z) paints the ball (y from its middle), spF(q) a spike (q = 6…9 from the middle), feet, eyes
 const burrOf=(skinF,spF,o)=>{const P=burr(0),n=k=>P.find(p=>p.n===k).v,b=skin(n('body'),RB,(x,y,z,h)=>{const Y=y-CY,r2=x*x+Y*Y+z*z;if(z===6&&Y>=1&&Y<=2&&(x===-3||x===-2||x===1||x===2))return Y===1&&(x===-2||x===1)?[o.eye,1]:o.sock;if(z===6&&Y<=-2&&Y>=-3&&x>=-3&&x<=2)return h==='#ffffff'?o.teeth||h:o.mouth;if(r2>37)return spF(Math.sqrt(r2),x,Y,z);return skinF(x,Y,z);});return [b,skin(n('feet'),[-8,-2,-8,8,6,8],(x,y,z)=>o.feet(x,y,z))];};
 const burrParts=([b,f])=>[part('body',b,[0,CY,0],-1,{noise:.035}),part('feet',f,[0,0,0],-1,{noise:.035})];
 // Glowroot Mine: riveted scrap iron with nails and a cog
 {const B=burrOf((x,y,z)=>{const h=hx(x,y,z)%100,a=((Math.atan2(z,x)+PI)/1.0472+(y>1?.5:0)),s=Math.abs(y-1)<.6||Math.abs(a%1-.5)>.42;return s?'#2e2c36':(x*3+y*5+z*7+90)%13===0?'#b8b4bc':(Math.floor(a)+(y>1?1:0))%2?(h<20?'#6a6872':'#54525c'):h<30?'#a85a30':'#8a4a2a';},(q)=>q>=8?'#e8e4ec':'#8a8690',{eye:'#ffd050',sock:'#17141c',mouth:'#1a1214',teeth:'#c8c4cc',feet:(x,y,z)=>y===0?'#2e2c36':'#6a4a34'}),b=B[0];
  for(const s of [-1,1])for(let i=0;i<48;i++){const a=i/48*6.283,t=Math.floor(i/3)%2?3.8:2.9;for(let q=1.4;q<=t;q+=.5)put(b,s*7,CY+cs(a)*q,sn(a)*q,q>2.8?'#e0a040':'#b87a30');}
  for(const [x,z] of [[-3,-2],[3,1]])for(let q=0;q<2;q++)put(b,x,CY+6+q,z,q?'#e8e4ec':'#8a8690');
  mk('burr_mine','burr','Scrap burr',18,burrParts(B),'Spiky Burr of the Glowroot Mine · riveted scrap iron with nails for spikes and a cog on each side',[]);}yield;
 // Thornwood: woven vines, real thorns, a flower and leaves
 {const B=burrOf((x,y,z)=>{const la=Math.atan2(y,Math.hypot(x,z)),lo=Math.atan2(z,x),a=((lo*1.9+la*2.4)%1+1)%1,b=((lo*1.9-la*2.4)%1+1)%1;return a<.5?(a<.12?'#8ab84e':a<.32?'#5f8a40':'#4a7034'):b<.5?(b<.12?'#7aa848':'#4f7838'):'#22341a';},(q)=>q>=8.4?'#f0e0a0':q>=7?'#a86a3a':'#7a4a2a',{eye:'#ffd84a',sock:'#16200e',mouth:'#7a1e38',teeth:'#f4ecc8',feet:(x,y,z)=>hx(x,y,z)%3?'#6a4a30':'#7a5a38'}),b=B[0];
  for(let i=0;i<5;i++){const a=i*1.257+.3;for(let q=1;q<=3;q++)put(b,2+cs(a)*q,CY+6+(q>2?1:0),-2+sn(a)*q,q>2?'#ffc0dc':'#ff7ab0');for(let q=1;q<=2;q++)put(b,2+cs(a+.5)*q,CY+6,-2+sn(a+.5)*q,'#ff7ab0');}put(b,2,CY+7,-2,'#ffe48a',1);for(const [x,z,s] of [[-4,1,-1],[-3,-4,-1],[5,3,1]])for(let q=0;q<4;q++)for(const w of q&&q<3?[0,1]:[0])put(b,x+s*q*.8,CY+5+q*.5,z+w,w?'#7ab84e':'#5fa446');
  mk('burr_thorn','burr','Snapburr',18,burrParts(B),'Spiky Burr of Thornwood Hollow · a ball of woven vines with real thorns, a few leaves and a flower',[]);}yield;
 // Windy Dunes: ribbed cactus with needles and blossoms
 {const B=burrOf((x,y,z)=>{const k=((Math.atan2(z,x)+PI)/6.283*12)%1;return k<.22?'#2f6a4a':k<.45?'#4a9a5a':k<.72?'#62b46a':'#3f8650';},(q)=>q>=8?'#ffffff':'#e8d8a0',{eye:'#ffb03a',sock:'#1c2a14',mouth:'#5a2412',teeth:'#fff6dc',feet:(x,y,z)=>hx(x,y,z)%3?'#8a6a44':'#a07e54'}),b=B[0];
  for(let i=0;i<12;i++){const a=(i+.55)/12*6.283-PI;for(const y of [-3,0,3]){if(sn(a)>.5&&y<3)continue;const r=Math.sqrt(37-y*y);for(let q=0;q<2;q++)put(b,cs(a)*(r+q+.6),CY+y,sn(a)*(r+q+.6),q?'#ffffff':'#e8d8a0');}}
  for(const [x,z] of [[-2,1],[3,-1],[-1,-4]]){for(const [a,c] of [[1,0],[-1,0],[0,1],[0,-1]])put(b,x+a,CY+6,z+c,'#ff5a8a');put(b,x,CY+6,z,'#ff8ab0');put(b,x,CY+7,z,'#ffd84a',1);}
  mk('burr_dunes','burr','Cactus burr',18,burrParts(B),'Spiky Burr of the Windy Dunes · a ribbed cactus ball with fine needles and pink blossoms',[]);}yield;
};
})();
