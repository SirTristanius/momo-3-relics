/* ---------- the newer weapons (chain flails, scythes, twin daggers) and the pixel icons of all weapons ----------
   Loaded before momo.js on both pages. ARMS.list = entries for WPN, ARMS.build = voxels (used by buildWeapon), ARMS.icon(id) = 12x12 colours.
   Owner's choice, one look per branch: scythes: harvest tool, desert relic, molten forge blade, daggers: iron, venom fangs, lightning. The flails' models are in js/flails.js, only their texts and icons are here.
   A first set (rusty ball, burning skull, black star, bone and soul scythes) was rejected as "too sinister": no skulls, bones or souls.
   Shapes (owner: "look at Minecraft Dungeons"): one big blocky silhouette, stepped edges, few colours: a bold pixel drawing (`flat`) with thickness, never thin tubes. The Glacier Star is the exception he liked at once.
   Icons (owner: "keep the icon quality as before"): chunky 12x12 pixels in the old style, but every weapon has its own drawing. */
window.ARMS=(()=>{
const PI=Math.PI,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const list=[
 {id:'minerflail',type:'flail',n:"Miner's Flail",r:0,d:'A riveted iron ball, so heavy that it drags along the ground. Heave it over your shoulder and it cracks the floor',s:'Hold to drag, let go to heave it over your shoulder. The longer you drag, the bigger the blow; at full strength the floor cracks'},
 {id:'geodeflail',type:'flail',n:'Crystal Geode',r:1,d:'A broken rock full of violet crystals. Whirling sprays shards all round, the slam bursts it open',s:'Hold to whirl it at your side: shards fly all round. Let go to slam it open'},
 {id:'icestar',type:'flail',n:'Glacier Star',r:2,d:'Clear ice round an ember that never went out. It circles you in a growing blizzard, then comes down like a mountain',s:'Hold: the star circles you ever wider and faster in a snowstorm and freezes foes. Let go: it floats up, turns heavy and crashes down, giant ice spikes and the ember\'s fire break out. The next hit shatters frozen foes'},
 {id:'harvest',type:'scythe',n:'Harvest Scythe',r:0,d:'Worn steel on a curved pole. One huge cut close to the ground knocks everyone off their feet',s:'Hold to wind up, let go to mow: one huge, low cut knocks all foes off their feet. Fully wound up it goes all the way round'},
 {id:'sandmoon',type:'scythe',n:'Sickle Moon',r:1,d:'A temple relic of golden sandstone. Every cut leaves a glowing moon in the air, the third sends them all flying',s:'Quick cuts leave glowing moons hanging in the air. The third cut makes all of them fly at your foes'},
 {id:'molten',type:'scythe',n:'Molten Scythe',r:2,d:'Black forged iron, the long blade still glows from the furnace. Spin with it until everything around you is drawn in',s:'Hold to whirl faster and faster: you can walk, foes are drawn in and burn. Let go for one last huge cut'},
 {id:'irondag',type:'daggers',n:'Iron Daggers',r:0,d:'Two broad iron blades. Quick stabs, then a leap that drives both of them down from above',s:'Hold for quick stabs, the fourth blow leaps and drives both blades down. Double damage from behind or on stunned foes'},
 {id:'venomdag',type:'daggers',n:'Venom Fangs',r:1,d:'Two curved fangs that never stop dripping. Wherever you walk you leave venom behind',s:'You leave venom wherever you go: foes that step in it are poisoned. Every stab poisons too, the heavy bite splashes a whole pool'},
 {id:'boltdag',type:'daggers',n:'Lightning Pair',r:2,d:'Two zigzag blades, sparks jump from one to the other. Flash from foe to foe, then call down the thunder',s:'Hold: you flash from foe to foe as lightning and stab each. Let go: thunder strikes them all. Tap for quick stabs'}];

/* ===== voxels: hand at 0, shaft along +z ===== */
const kit=P=>{const el=(cx,cy,cz,rx,ry,rz,f,g)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q>1)continue;const c=typeof f==='function'?f(x,y,z,q):f;if(c)Array.isArray(c)?P(x,y,z,c[0],c[1]):P(x,y,z,c,g);}};
 const horn=(a,b,c,r0,r1,f,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*2)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=r0+(r1-r0)*t,q=typeof f==='function'?(x,y,z)=>f(x,y,z,t):f;el(p(0),p(1),p(2),Math.max(.5,r),Math.max(.5,r),Math.max(.5,r),q,g);const c2=typeof f==='function'?f(Math.round(p(0)),Math.round(p(1)),Math.round(p(2)),t):f;if(c2)Array.isArray(c2)?P(p(0),p(1),p(2),c2[0],c2[1]):P(p(0),p(1),p(2),c2,g);}};return {el,horn};};
const BK2=(x,y,z)=>{const h=hx(x,y>>1,z)%8;return h===0?'#9a7a54':h<4?'#6e4c30':'#5a3c26';},ICE=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%6;return h===0?'#e8faff':h<3?'#9adcfc':h<5?'#6abcec':'#4a98d4';};
function build(id,P,part){const {el,horn}=kit(P);
 // `flat`: a pixel drawing turned into a thick slab. rows from the top (z1) down, column i -> across x0+i, C = colours, ax 'x' or 'y' = the direction across
 const flat=(R,C,x0,z1,ax,t0,t1)=>R.forEach((r,j)=>[...r].forEach((ch,i)=>{const c=C[ch];if(!c)return;const [col,g]=Array.isArray(c)?c:[c,0];for(let t=t0;t<=t1;t++)ax==='x'?P(x0+i,t,z1-j,col,g):P(t,x0+i,z1-j,col,g);}));

 /* scythes: real 3D shapes in the style of the older weapons (one-voxel shaft in two tones, crosses for pommel and collar, few flat colours). The blade reaches out to the left (-x), its cutting edge looks down the shaft */
 const cross=(z,c,g,mid,x0=0)=>{for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])P(x0+x,y,z,c,g);P(x0,0,z,mid||c,g);};
 if(id==='harvest'){// curved wooden pole with two grips, broad worn steel, ears of wheat under a red band
  const px=z=>z<=-10?2:z<=-6?1:z<=5?0:z<=10?1:2;for(let z=-13;z<=14;z++){P(px(z),0,z,z%3?'#a8743f':'#8a5a2a');if(px(z)!==px(z+1)&&z<14)P(px(z+1),0,z,'#8a5a2a');}cross(-14,'#8a5a2a',0,'#6a4428',2);
  for(let z=-2;z<=1;z++){P(1,0,z,z%2?'#5a3820':'#6a4428');P(-1,0,z,z%2?'#5a3820':'#6a4428');}
  for(const [z,x] of [[4,0],[-7,1]]){for(let y=1;y<=4;y++)P(x,y,z,y===4?'#c89058':'#8a5a2a');P(x,4,z+1,'#c89058');P(x,4,z-1,'#a8743f');P(x,0,z+1,'#5a6878');P(x+1,0,z,'#5a6878');P(x-1,0,z,'#5a6878');}
  cross(13,'#5a6878',0,'#7a8898',2);cross(14,'#6a7a8a',0,'#9aa4b4',2);P(2,0,15,'#9aa4b4');
  let pb=0;for(let i=0;i<=17;i++){const x=1-i,t=i/17,top=Math.max(i?pb:0,Math.round(15+Math.sin(t*2.5)*2.4-9.5*t*t*t)),w=Math.max(i<16?2:1,Math.round(5.6*Math.pow(1-t,.55)+(i<2?-1:0))),bot=top-w+1;pb=bot;
   for(let z=bot;z<=top;z++){const spine=z>=top-1&&w>2,edge=z===bot;const notch=edge&&(i===6||i===11);if(notch)continue;P(x,0,z,edge?'#f4f8ff':spine?(z===top?'#8a96a8':'#6a7686'):(i===3&&z===top-2||i===8&&z===top-2)?'#a8784a':z===bot+1?'#dfe6ee':'#b4bfcd');if(spine&&i<15){P(x,1,z,z===top?'#a8b4c4':'#7a8696');P(x,-1,z,z===top?'#7a8696':'#5a6474');}}}
  cross(9,'#c83a3a',0,'#e05a4a',1);cross(10,'#a82c30',0,'#c83a3a',1);
  for(const [x,y,z0,n] of [[3,0,10,6],[4,1,9,5],[3,-2,9,5]]){for(let z=z0-3;z<z0;z++)P(x-(z<z0-1?1:0),Math.sign(y),z,'#c8a048');P(x,y,z0-1,'#c8a048');for(let k=0;k<n;k++){P(x,y,z0+k,k%2?'#ffd34e':'#e8b040');if(k<n-1)P(x+(k%2?1:0),y+(k%2?0:y<0?-1:1),z0+k,k%2?'#f0c050':'#d89a30');}P(x,y,z0+n,'#fff0a0');}}
 if(id==='sandmoon'){// temple relic: a sickle moon of golden sandstone with glowing blue signs on both faces
  for(let z=-12;z<=11;z++){const b=(z+40)%5===0;P(0,0,z,b?'#ffd860':z<1?(z%2?'#1e4a6e':'#2a6a8a'):'#24567a');if(b&&z<9)for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])P(x,y,z,'#d8a048');}
  P(0,0,-15,'#5fe0ff',1);cross(-14,'#ffd860',0,'#5fe0ff');cross(-13,'#d8a048');
  const cx=-6,cz=12,ox=-7.4,oz=8.6;for(let z=0;z<=23;z++)for(let x=-16;x<=5;x++){const r=Math.hypot(x-cx,z-cz),q=Math.hypot(x-ox,z-oz);if(r>9.6||q<8.4||z<cz-7&&x>2)continue;const inn=q<9.4,out=r>8.7,thick=!inn&&!out&&q>9.9,course=((z+1)%3===0);
   const c=inn?'#fff4c8':out?(z>cz?'#ffe08a':'#c08838'):course?'#c89040':z>cz+4?'#f4cc70':'#e0b050';P(x,0,z,c,0);if(thick)for(const y of [-1,1])P(x,y,z,course?'#b88034':y>0?'#f0c468':'#d8a448');if(thick&&r<7.9&&q>10.9)for(const y of [-2,2])P(x,y,z,'#c89040');}
  // signs: eye, wave, sun, cut into the stone and full of blue light
  for(const y of [-1,1])for(const [x,z] of [[-12,17],[-13,16],[-12,15],[-11,16],[-8,19],[-7,20],[-6,19],[-5,20],[-1,17],[0,16],[-1,15],[-1,19]])P(x,y*2,z,'#5fe0ff',1);
  for(const y of [-1,1]){P(1,y,12,'#ffd860');P(1,y*2,12,'#5fe0ff',1);}cross(11,'#ffd860',0,'#fff4c8');for(let z=12;z<=14;z++)P(1,0,z,'#ffd860');P(0,0,12,'#ffd860');P(0,0,13,'#d8a048');}
 if(id==='molten'){// black forged iron, a long slim blade of dark steel whose cutting edge still glows from the furnace
  for(let z=-13;z<=12;z++)P(0,0,z,z%2?'#2b2e38':'#3f4452');for(const z of [-7,7])cross(z,'#5a6072',0,'#767e92');for(let z=-3;z<=1;z++){P(1,0,z,z%2?'#5a2c1c':'#7a3c24');P(-1,0,z,z%2?'#7a3c24':'#5a2c1c');}
  cross(-14,'#5a6072',0,'#ff7a1e');P(0,0,-15,'#767e92');P(0,0,-16,'#ff7a1e',1);
  // the socket: a heavy forged block, molten metal shows in its seam
  for(let z=11;z<=16;z++)for(let x=-1;x<=2;x++)for(let y=-1;y<=1;y++){if((x===-1||x===2)&&y&&(z===11||z===16))continue;const seam=z===13&&y;P(x,y,z,seam?(x===0||x===1?'#ffd34e':'#ff7a1e'):z===16?'#767e92':z===11?'#2b2e38':'#4a5062',seam?1:0);}
  P(3,0,15,'#5a6072');P(3,0,14,'#4a5062');P(4,0,15,'#767e92');P(3,0,16,'#767e92');
  let pb=0;for(let i=0;i<=20;i++){const x=1-i,t=i/20,top=Math.max(i?pb:0,Math.round(16+Math.sin(t*2.7)*3.6-11.5*Math.pow(t,2.7))),w=i<19?Math.max(2,Math.round(5.2*Math.pow(1-t,.5))):1,bot=top-w+1;pb=bot;
   for(let z=bot;z<=top;z++){const e=z-bot,sp=z===top&&w>1;P(x,0,z,e===0?(i>17?'#fff2b0':'#ffd34e'):e===1&&!sp||e===1&&w<3?'#ff7a1e':sp?'#767e92':'#4a5062',e===0||e===1&&!sp?1:0);if(w>2&&e>=2)for(const y of [-1,1])P(x,y,z,sp?'#5a6072':i%5===2&&e===2?'#ff7a1e':y>0?'#3f4452':'#2b2e38',!sp&&i%5===2&&e===2?1:0);}}}
 /* daggers: part 'L' = the left one */
 const LH=part==='L'?-1:1;
 if(id==='irondag'){// broad leaf-shaped iron blade with a ridge, plain iron guard, leather grip
  for(let z=-3;z<=0;z++)P(0,0,z,z%2?'#6a4428':'#8f6038');cross(-4,'#5a6072',0,'#7a8296');P(0,0,-5,'#7a8296');
  for(let x=-3;x<=3;x++)P(x,0,1,Math.abs(x)===3?'#7a8296':'#5a6072');for(const y of [-1,1])for(let x=-1;x<=1;x++)P(x,y,1,y>0?'#7a8296':'#474c5c');for(const x of [-3,3])P(x,0,2,'#8a92a4');
  for(let z=2;z<=12;z++){const h=z===2?1:z<=6?2:z<=10?1:0;for(let x=-h;x<=h;x++)P(x,0,z,z===12?'#ffffff':x===-h?'#f0f3f8':x===h&&h?'#9aa2b4':'#c4cad6');if(z<=9){P(0,1,z,z%4===0?'#d8dde8':'#c4cad6');P(0,-1,z,'#7a8296');}if(z>=3&&z<=5)for(const x of [-1,1]){P(x,1,z,x<0?'#dfe4ec':'#a8b0c0');P(x,-1,z,'#8a92a4');}}}
 if(id==='venomdag'){// a great snake's fang, curved downwards, in a bronze mount; venom runs along it and glows at the tip
  for(let z=-3;z<=-1;z++)P(0,0,z,z%2?'#2e5a34':'#478a4a');cross(-4,'#b8783a',0,'#d89a50');P(0,0,-5,'#7af03a',1);
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){P(x,y,0,x&&y?'#6e4220':'#8a5426');P(x,y,1,x&&y?'#8a5426':'#b8783a');}for(const x of [-2,2]){P(x,0,1,'#b8783a');P(x,0,2,'#d89a50');P(x,0,3,'#e8b468');}P(0,2,1,'#b8783a');P(0,2,2,'#7af03a',1);
  let py=0;for(let z=2;z<=14;z++){const t=(z-2)/12,cy=1.7*Math.sin(t*2.1)-4.6*Math.pow(t,2.3),r=1.9*Math.pow(1-t,.6)+.4,iy=Math.round(cy);for(let x=-2;x<=2;x++)for(let y=iy-3;y<=iy+3;y++){if(Math.hypot(x,y-cy)>r&&!(x===0&&(y-py)*(y-iy)<=0))continue;const tip=t>.78,run=x===0&&y>cy+.2&&t>.12&&(z%5!==0);P(x,y,z,tip?'#8aff4a':run?'#6ee03a':t>.55?(y<cy?'#a8cc62':'#cfe88a'):y<cy-.6?'#c8bc94':x===2||x===-2?'#e0d8b4':'#f6f0d8',tip||run?1:0);}py=iy;}}
 if(id==='boltdag'){// a blade forged like a flash of lightning: bright steel, a glowing channel down the middle
  for(let z=-3;z<=0;z++)P(0,0,z,z%2?'#26305a':'#40529a');cross(-4,'#ffc83a',0,'#ffe68a');P(0,0,-5,'#fff6a0',1);
  for(let x=-2;x<=2;x++)P(x,0,1,'#40529a');for(const y of [-1,1])for(let x=-1;x<=1;x++)P(x,y,1,x?'#33427e':'#fff6a0',x?0:1);for(const x of [-3,3]){P(x,0,1,'#ffc83a');P(x,0,2,'#ffc83a');P(x,0,3,'#ffe68a');}
  const Z=[[-1,1],[0,2],[1,3],[-2,3],[-2,0],[-1,1],[0,2],[-1,2],[-1,0],[0,1],[1,1]];Z.forEach(([u,v],i)=>{const z=i+2,m=Math.round((u+v)/2);for(let x=u;x<=v;x++)P(x*LH,0,z,i>=9?'#fffbe0':x===u?'#ffffff':x===v?'#8aa2cc':'#c4d4ee',i>=9?1:0);if(i<9)for(const y of [-1,1])P(m*LH,y,z,i%4===1?'#ffffff':'#ffe650',1);if(i===3)for(const x of [-1,0,2])for(const y of [-1,1])P(x*LH,y,z,'#a8bcdc');});}
}

/* ===== icons: 12 x 12 like the armour, but every weapon has its own drawing. '#' = outline, the other letters are looked up in the colours behind it ===== */
const N=12,Q=(rows,C)=>({r:rows.trim().split(/\s+/),C});
const IC={
 twig:Q('..........#. .........#L# ........#LA# .......#LA#. ......#LA#.. .....#LA#... ..#.#LA#.... ..##LA#..... ...#X#...... ..#D##...... .#D#........ .##.........',{A:'#cfc8e0',L:'#f4f0ff',D:'#7a4a2a',X:'#5e7a34'}),
 ember:Q('.........#.. ........#L#. .......#LA#. ....#.#LAR#. ...#A#LADA#. ...#ALADA#.. ..##LADA##.. .#X#ADA#A#.. ..#XXD###... .#D#XX#..... #D#.##...... ##..........',{L:'#ffe680',A:'#ff8a2a',D:'#4a1c10',X:'#c2481c',R:'#e03a14'}),
 moon:Q('....#####... ..##LLLLL#.. .#LLAAA##... .#LAA##..... #LAA#....... #LAA#....#.. #LAAA#..#L#. .#LAAA##LL#. .#XAAAAAA#.. #D#XAAA##... #D##.###.... ##..........',{L:'#ffffff',A:'#c8bcff',X:'#8a78e0',D:'#5a4a8e'}),
 scim:Q('.......####. ......#LLA#. .....#LLAA#. .....#LAAB#. ....#LRAB#.. ..#.#LAAB#.. .#Y##RAB#... #YWYLAB#.... .#YWYB#..... .#D#Y#...... #R#..#...... ##..........',{L:'#fff6d0',A:'#ffc83a',B:'#c8861a',R:'#ff4a2a',Y:'#ffd860',W:'#ffffff',D:'#6a3a1c'}),
 rimeblade:Q('.........##. ........#LL# .......#LAL# .....##LAL#. ....#L#AL#.. .#..#LAL##.. #L#.#ALAL#.. #LL#ALA##... .#LLXA#..... .#D#XLL#.... #X#.#LL#.... ##...##.....',{L:'#ffffff',A:'#8ad4f8',X:'#3a88cc',D:'#2a4a78'}),
 pebble:Q('..##........ .#LA#....... .#A#.#...... #A#...#..... #A#....#.... #X#.....#... #X#.....#... #A#....#.... #A#...#..... .#A#.#...... .#LA#....... ..##........',{A:'#c8a070',L:'#e0c090',D:'#8a6040',X:'#8a6040'}),
 thorn:Q('..#P#....... .#PL#....... ..#A#.#..... T#A#...#.... .FFAFFFFEE.. #A#.....#... TFFAFFFFFEE. #A#.....#... .FFAFFFFEE.. T#A#...#.... ..#A#.#..... .#PL#.......',{A:'#4fae4a',L:'#c8ffb0',P:'#ff7aa8',F:'#d8b080',E:'#ffd0e0',T:'#e8f0c0'}),
 comet:Q('...##....... ..#OL#...... ..#LA#...... .#LA#.#..... .#A#...#.... #OOO#...#... OWWWORRRRRR. #OOO#...#... .#A#...#.... .#LA#.#..... ..#LA#...... ..#OL#......',{L:'#fff3a0',A:'#ffc83a',O:'#ff8a2a',W:'#ffffff',R:'#ff5a1a'}),
 ghostbow:Q('..G##....... .GWW#G...... ..#AW#...... ...#AW#..... ..#.#A#..... .#GE##T..... .#GE##T..... ..#.#A#..... ...#AW#..... ..#AW#...... .GWW#G...... ..G##.......',{A:'#6e5c66',W:'#94808a',E:'#4a3d48',G:'#7ff4e2',T:'#ffffff'}),
 bramblebow:Q('.PP#........ PYP#........ .#GA#....... .#AG#.#..... G#A#...#.... #AB#....#... #YB#....#... G#A#...#.... .#AG#.#..... .#GA#....... PYP#........ .PP#........',{A:'#7a5030',B:'#4a2e1a',G:'#5fc04a',P:'#ff8aa8',Y:'#ffd34e'}),
 clay:Q('..########.. .#LLAAAAAD#. #LLAAAAAADD# #LBAAAAAABD# #LBAAAAAABD# #ABAAAAAABD# .#DDDDDDDD#. ..###WD###.. ....#WD#.... ....#WD#.... ....#WD#.... ....####....',{L:'#f0c09a',A:'#c8906a',D:'#8a5a3a',B:'#9a6442',W:'#b07a44'}),
 quake:Q('.##########. #LLLAAXAAAD# #LAAAXXAAAD# #LAAAAXXAAD# #LAXXAAXAAD# #AAAXXXAADD# #DDDDDDDDDD# .####GG####. ....#EG#.... ....#GG#.... ....#EG#.... ....#XX#....',{L:'#b8c4d4',A:'#6a7a8a',D:'#465060',X:'#8fe0ff',G:'#4a4a5a',E:'#6e6e84'}),
 star:Q('..########.. .#GNNSSNNG#. .#NNNSSNNN#. .#SSSSSSSS#. .#NSSWWSSN#. .#NNSSSSNN#. .#NSSNNSSN#. .#GNNNNNNG#. ..###GN###.. ....#NN#.... ....#GN#.... ....#SS#....',{N:'#3a3080',S:'#ffe860',W:'#ffffff',G:'#c89a20'}),
 glowpick:Q('...######... .##AAXXAA##. #AAA#CC#AAA# #AX##LW##XA# #A#.#WD#.#A# #P#.#LW#.#P# .#..#WD#..#. ....#LW#.... ....#WD#.... ....#LW#.... ....#WD#.... .....##.....',{A:'#8a84a4',X:'#c46bff',C:'#5ff0ff',P:'#f0d0ff',L:'#ffb84d',W:'#6a4a28',D:'#4a3018'}),
 ash:Q('.........### .......##LA# ......#LLA#. ......#LAA#. .....#LAAD#. .....##DD#.. ....#D###... ...#D#...... ..#D#....... .#X#........ #D#......... ##..........',{A:'#cfd8e0',L:'#f4f8ff',D:'#a8743f',X:'#5a3a1a'}),
 tide:Q('.#...##...#. #L#.#LL#.#L# #A#.#LA#.#A# #A#.#LA#.#A# #AA##LA##AA# .#AAAAAAAA#. ..###XX###.. ....#DD#.... ....#XD#.... ....#DD#.... ....#XD#.... .....##.....',{L:'#ffffff',A:'#8fd8ff',D:'#2a6a7a',X:'#5ab0c0'}),
 fang:Q('..........## ........##G# .......#LG#. ......#LLA#. .....#LLAA#. ....#VLAAB#. .....#VAB#.. ....#D#V#... ...#G#.#.... ..#D#....... .#G#........ .##.........',{L:'#ffffff',A:'#f0e6d0',B:'#c0b090',G:'#7aff6a',V:'#4fa844',D:'#e0d4bc'}),
 prismlance:Q('.......####. ......#LLC#. .....#LLCV#. ....#LLCVV#. ....#LCVVV#. ....#PVVV#.. ...#PPP##... ..#D#PP#.... ..#C##...... .#D#........ #C#......... ##..........',{L:'#ffffff',C:'#8ae8ff',V:'#b090f0',P:'#ff6ad8',D:'#3a3870'}),
 minerflail:Q('.....#####.. ....#LAAAD#. ...#LAYYAAD# .##LAYAAYAD# #L#AAYAAYAD# #D##AAYYADD# #L#.#DAADD#. #WW#.#####.. #WH#........ #HH#........ #WH#........ .##.........',{L:'#a8b2c0',A:'#6a7280',D:'#3e434d',Y:'#d8a858',W:'#a47a48',H:'#6e4428'}),
 geodeflail:Q('.....#####.. ....#RRRRR#. ...#RWLVLWR# .##RVLWVLVR# #L#RLVLWVLR# #V##RVWLVRD# #L#.#RRRDD#. #PP#.#####.. #PV#........ #VP#........ #PP#........ .##.........',{R:'#6a646c',D:'#46424a',W:'#ffffff',V:'#8a4ae0',L:'#c8a0ff',P:'#8a78b8'}),
 icestar:Q('......#..... ..#..#L#..#. .#L##AA##L#. ..#AAAAAA#.. ..#AOYYOA#.. #LAAYWWYAAL# ..#AOYYOA#.. ..#AAAAAA#.. .#L##AA##L#. #WN#.#L#..#. #NW#..#..... .##.........',{L:'#ffffff',A:'#8ad4f8',O:'#ff9a2e',Y:'#ffd860',W:'#fffbe0',N:'#36589a'}),
 harvest:Q('...######... .##WWLLLL#.. #WLLLAAAAX#. #WLA####AX#. #WA#..#RRR#. #A#...#DDY#. .#.....#DYY# ......#D#Y#. ......#DG#.. .....#D###.. .....#DG#... .....####...',{W:'#ffffff',L:'#c8d2de',A:'#8a96a8',X:'#5a6878',R:'#c83a3a',Y:'#ffd34e',D:'#a8743f',G:'#c89058'}),
 sandmoon:Q('..######.... .#LLLLLL##.. #LLAABAAAA#. #LAB####AAA# #AA#....#ABA #A#......#A# .#......#YD# .......#YWY# ......#DY#.. .....#TD#... ....#DT#.... ....##......',{L:'#fff0c0',A:'#f0c468',D:'#c08838',B:'#5fe0ff',Y:'#ffd860',W:'#5fe0ff',T:'#2a6a8a'}),
 molten:Q('...#######.. .##LLLLLL#. #LLDDDDDLL# #DDOOOOODL# #OOYYYYOOK# #YY####YOS# ##....#SOS# .......#KS# ......#KD#. .....#KD#.. ....#KO#... ....###.....',{L:'#8a92a6',D:'#4a5062',O:'#ff7a1e',Y:'#ffd34e',K:'#2b2e38',S:'#5a6072'}),
 irondag:Q('##........## #W#......#W# #WA#....#WA# .#WA#..#WA#. ..#WA##WA#.. ...#WA#A#... .II##WA##II. .#II####II#. ..#II##II#.. .#D#I##I#D#. #D#......#D# ##........##',{W:'#ffffff',A:'#a4acbc',I:'#5a6072',D:'#8f6038'}),
 venomdag:Q('.#........#. #G#......#G# #LG#....#GL# .#LG#..#GL#. .#LLG##GLL#. ..#LL##LL#.. .#BBB##BBB#. .#BGB##BGB#. ..#D#..#D#.. ..#K#..#K#.. ..#D#..#D#.. ...#....#...',{G:'#7af03a',L:'#f6f0d8',B:'#b8783a',D:'#478a4a',K:'#2e5a34'}),
 broad:Q('.........##. ........#LL# .......#LWA# ......#LWA#. .....#LWA#.. .#..#LWA#... #G##LWA#.... .#GLWA#..... ..#GA#...... .#D#G#...... #X#..#...... ##..........',{L:'#ffffff',W:'#8a92a4',A:'#c2c9d6',G:'#7a8294',D:'#7a5032',X:'#9aa2b2'}),
 bulwark:Q('........#### ......##EEE# .....#EDLDE# ....#EDLDDE# .##.#DLDDE#. #GG#GWGDE#.. .#G#WYWG#... ..#GGWG##... ..#RGGGGG#.. .#RR###GG#.. #GR#...##... #G#.........',{E:'#e6ebf3',L:'#ffd060',D:'#4a5262',G:'#c9a040',W:'#fff0b8',Y:'#ffb83a',R:'#7a3a30'}),
 shift:Q('........###. .......#LL#. ......#OAL#. .....#LOA#.. ....#LAO#... .#.#OLA#.... #L#LOA#..... .#LAO#...... ..#LL#...... .#H##L#..... #Y#..##..... ##..........',{L:'#d8d4e2',A:'#4a4654',O:'#ff8a2a',H:'#8a4a2a',Y:'#ffb040'}),
 titanaxe:Q('....#..##... ..###W#RRR#. .#YAA#ORRR#. #YOA#WWRRO#. #YAAOWWRRR#. #YOA#OORRR#. .#YAA#D####. ..###H#..... ....#D#..... ....#H#..... ....#D#..... ....#Y#.....',{W:'#ffffff',Y:'#ffe070',O:'#ff7a1e',A:'#4a4654',R:'#6a6472',D:'#3a2620',H:'#7a4a34'}),
 colhammer:Q('..########.. .#LGALAGLA#. #LAGAOAGAL#. #AOGADAGOA#. #LAGAOAGAL#. #DAGADAGAD#. .#DGDDDGD#.. ..####H###.. ....#D#..... ....#H#..... ....#G#..... .....#......',{L:'#a09cae',A:'#5c5866',D:'#34313c',G:'#d8962e',O:'#ff7a2a',H:'#7a4a34'}),
 boltdag:Q('...##....##. ..#Y#...#Y#. .#YW#..#YW#. .#WY##.#WY## ..#YW#..#YW# .#YW#..#YW#. .#SY#..#SY#. #GGGG##GGGG# .#NB#..#NB#. ..#N#...#N#. ..#B#...#B#. ...#.....#..',{Y:'#ffe650',W:'#ffffff',S:'#c4d4ee',G:'#ffc83a',N:'#40529a',B:'#26305a'})};
const cache={},icon=id=>cache[id]||(cache[id]=(q=>[...Array(N)].map((_,y)=>[...Array(N)].map((_,x)=>{const c=q.r[y]?.[x];return !c||c==='.'?null:c==='#'?'#0c0a10':q.C[c]||null;})))(IC[id]||IC.twig));
return {list,build,icon,N};
})();
