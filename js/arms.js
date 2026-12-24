/* ---------- the newer weapons (chain flails, scythes, twin daggers) and the pixel icons of all weapons ----------
   Loaded before momo.js on both pages. ARMS.list = entries for WPN, ARMS.build = voxels (used by buildWeapon), ARMS.icon(id) = 12x12 colours.
   Owner's choice, one look per branch: flails matched to the worlds (roots, rose thorns, glacier ice), scythes friendly and natural like the older weapons, daggers classic fantasy.
   A first set (rusty ball, burning skull, black star, bone and soul scythes) was rejected as "too sinister": no skulls, bones or souls.
   Shapes (owner: "look at Minecraft Dungeons"): one big blocky silhouette, stepped edges, few colours: a bold pixel drawing (`flat`) with thickness, never thin tubes. The Glacier Star is the exception he liked at once.
   Icons (owner: "keep the icon quality as before"): chunky 12x12 pixels in the old style, but every weapon has its own drawing. */
window.ARMS=(()=>{
const PI=Math.PI,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const list=[
 {id:'rootflail',type:'flail',n:'Rootclod Flail',r:0,d:'Hold to whirl the ball over your head, let go and it crashes down',s:'Hold to whirl, let go to crash. The longer you whirl, the further and harder it hits'},
 {id:'roseflail',type:'flail',n:'Rose Flail',r:1,d:'A great thorny rose on a vine: its thorns poison, its crash scatters petals',s:'Whirl and crash. The thorns poison every foe they touch'},
 {id:'icestar',type:'flail',n:'Glacier Star',r:2,d:'Whirling chills foes, the crash freezes them and raises a ring of ice',s:'The crash freezes foes. A full whirl also raises a wide ring of ice spikes'},
 {id:'harvest',type:'scythe',n:'Harvest Scythe',r:0,d:'Wide, slow cuts that pull foes in',s:'Wide, slow cuts pull foes in. The third one sweeps all around you'},
 {id:'gale',type:'scythe',n:'Gale Scythe',r:1,d:'The finisher throws a spinning blade of wind that comes back to you',s:'The third cut throws a spinning blade of wind that flies out and comes back'},
 {id:'lantern',type:'scythe',n:'Firefly Scythe',r:2,d:'Beaten foes let a firefly go, and it hunts the next one',s:'Every foe you beat frees a firefly that hunts the next one. The third cut sends out a wave of warm light'},
 {id:'steeldag',type:'daggers',n:'Steel Daggers',r:0,d:'Very fast stabs and a dash through foes; twice the damage from behind',s:'Very fast. The fourth hit dashes through foes. Double damage from behind or on stunned foes'},
 {id:'silverdag',type:'daggers',n:'Silver Daggers',r:1,d:'Triple damage from behind, and the dash throws a fan of silver knives',s:'Triple damage from behind. The dash ends in a fan of thrown knives'},
 {id:'sunmoon',type:'daggers',n:'Sun and Moon',r:2,d:'The sun dagger burns, the moon dagger stuns; together they make an eclipse',s:'The sun dagger burns, the moon dagger stuns. The dash ends in an eclipse that hits all around'}];

/* ===== voxels: hand at 0, shaft along +z ===== */
const kit=P=>{const el=(cx,cy,cz,rx,ry,rz,f,g)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q>1)continue;const c=typeof f==='function'?f(x,y,z,q):f;if(c)Array.isArray(c)?P(x,y,z,c[0],c[1]):P(x,y,z,c,g);}};
 const horn=(a,b,c,r0,r1,f,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*2)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=r0+(r1-r0)*t,q=typeof f==='function'?(x,y,z)=>f(x,y,z,t):f;el(p(0),p(1),p(2),Math.max(.5,r),Math.max(.5,r),Math.max(.5,r),q,g);const c2=typeof f==='function'?f(Math.round(p(0)),Math.round(p(1)),Math.round(p(2)),t):f;if(c2)Array.isArray(c2)?P(p(0),p(1),p(2),c2[0],c2[1]):P(p(0),p(1),p(2),c2,g);}};return {el,horn};};
const BK2=(x,y,z)=>{const h=hx(x,y>>1,z)%8;return h===0?'#9a7a54':h<4?'#6e4c30':'#5a3c26';},ICE=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%6;return h===0?'#e8faff':h<3?'#9adcfc':h<5?'#6abcec':'#4a98d4';};
// the ball at the end of the chain, centred on 0
const ball=(id,P)=>{const {el,horn}=kit(P),dirs=n=>[...Array(n)].map((_,i)=>{const u=1-2*(i+.5)/n,a=i*2.39996,r=Math.sqrt(1-u*u);return [Math.cos(a)*r,u,Math.sin(a)*r];});
 // a cube of earth with its corners knocked off, a slab of moss on top, four blunt roots and one fat glowing mushroom
 if(id==='rootflail'){for(let z=-3;z<=3;z++)for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const n=(Math.abs(x)===3)+(Math.abs(y)===3)+(Math.abs(z)===3);if(n===3||n===2&&hx(x,y,z)%3===0)continue;P(x,y,z,y>=2||y===1&&hx(x,7,z)%3===0?(hx(x>>1,y,z>>1)%3?'#5fa84a':'#7cc45c'):hx(x>>1,y>>1,z>>1)%4===0?'#8a6440':hx(x>>1,y>>1,z>>1)%4===1?'#5a3c26':'#6e4c30');}
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){for(let q=4;q<=6;q++)for(let u=0;u<=(q<6?1:0);u++)for(let w=0;w<=(q<6?1:0);w++)P(a?a*q:u,-1+w-(q>5?1:0),b?b*q:u,q===6?'#c89a68':'#8a6440');}
  for(let y=4;y<=5;y++)for(let x=0;x<=1;x++)for(let z=0;z<=1;z++)P(x,y,z,'#f0e4d0');for(let x=-2;x<=3;x++)for(let z=-2;z<=3;z++){const c=(x===-2||x===3)&&(z===-2||z===3);if(!c)P(x,6,z,(x===-1&&z===1)||(x===2&&z===-1)?'#c8f0ff':'#2a9ae0',1);if(x>-2&&x<3&&z>-2&&z<3)P(x,7,z,x===0&&z===0?'#c8f0ff':'#4ab8f0',1);}}
 // a rose out of squares: each side shows the folded petals, four stepped leaves below, thick golden thorns at the corners
 if(id==='roseflail'){const F=['1111112','1444432','1433332','1432132','1432232','1433332','2222222'],C={1:'#ff9ab8',2:'#a82450',3:'#d83a68',4:'#f0608a'};for(let z=-3;z<=3;z++)for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const e=[x,y,z].filter(k=>Math.abs(k)===3).length;if(e>=2&&(e===3||hx(x,y,z)%2))continue;const [u,v]=Math.abs(x)===3?[z,y]:Math.abs(z)===3?[x,y]:[x,z];P(x,y,z,C[F[3-v][u+3]]);}
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])for(let q=0;q<4;q++)for(let u=-1;u<=1;u++){if(q===3&&u)continue;P(a?a*(q+2):u,q<2?-4:-4+q-1,b?b*(q+2):u,q===3?'#a8f08a':u===0?'#4f9a3a':'#6fc050');}
  for(const [x,y,z] of [[1,1,0],[-1,1,0],[0,1,1],[0,1,-1],[1,-.4,1],[-1,-.4,1],[1,-.4,-1],[-1,-.4,-1]])for(let q=0;q<3;q++){const k=3+q;P(x*(y<0?k-.6:k),y*(k-1),z*(y<0?k-.6:k),q===2?'#fff6c0':'#ffc83a');}}
 if(id==='icestar'){el(0,0,0,3,3,3,ICE);for(const d of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1],...[[1,1,1],[1,1,-1],[1,-1,1],[1,-1,-1],[-1,1,1],[-1,1,-1],[-1,-1,1],[-1,-1,-1]].map(q=>q.map(k=>k*.5))]){const L=Math.abs(d[0])+Math.abs(d[1])+Math.abs(d[2])===1?6.8:6.4;horn(d.map(k=>k*2.2),d.map(k=>k*4.4),d.map(k=>k*L),1.6,.5,(x,y,z,t)=>t>.8?'#ffffff':t>.55?'#c8f0ff':ICE(x,y,z));}
  for(const [x,z] of [[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])P(x,3,z,'#ffffff');for(const [x,y,z] of [[1,1,3],[-1,-1,3],[1,-1,-3],[-1,1,-3]])P(x,y,z,'#7af0ff',1);}};
const TIP={rootflail:7,roseflail:7,icestar:8},LK={rootflail:['#6e4c30','#8a6440','#a8845c'],roseflail:['#3a7a2e','#4f9a3a','#8ad86a'],icestar:['#4a98d4','#8ad0f4','#e8faff']};
const link=(id,P)=>{const C=LK[id];for(let z=-3;z<=3;z++)for(let x=-2;x<=2;x++)if(Math.abs(z)===3?Math.abs(x)<2:Math.abs(x)===2){P(x,0,z,Math.abs(z)===3?C[1]:C[0]);P(x,1,z,C[2]);}};
function build(id,P,part){const {el,horn}=kit(P);
 if(part==='ball')return ball(id,P);if(part==='link')return link(id,P);
 // chain and ball as they hang in the hand (viewer and loadout only: in the game they swing freely)
 if(part==='hang'||part==='lay'){const z0=TIP[id],C=LK[id],Q=(k)=>part==='hang'?[0,-k,z0]:[0,0,z0+k];for(let k=0;k<=7;k++){const [x,y,z]=Q(k),e=k%4===0||k%4===3;for(const s of e?[0]:[-1,1])part==='hang'?P(k<4?s:0,y,k<4?z:z+s,e?C[2]:C[0]):P(k<4?s:0,k<4?0:s,z,e?C[2]:C[0]);}
  const c=Q(id==='icestar'?11:10);return ball(id,(x,y,z,col,g)=>part==='hang'?P(x,y+c[1],z+c[2],col,g):P(x,-z,y+c[2]+0,col,g));}
 // `flat`: a pixel drawing turned into a thick slab. rows from the top (z1) down, column i -> across x0+i, C = colours, ax 'x' or 'y' = the direction across
 const flat=(R,C,x0,z1,ax,t0,t1)=>R.forEach((r,j)=>[...r].forEach((ch,i)=>{const c=C[ch];if(!c)return;const [col,g]=Array.isArray(c)?c:[c,0];for(let t=t0;t<=t1;t++)ax==='x'?P(x0+i,t,z1-j,col,g):P(t,x0+i,z1-j,col,g);}));
 const pole=(z0,z1,f)=>{for(let z=z0;z<=z1;z++)for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)P(x,y,z,f(z,x+y));};
 if(id==='rootflail'){for(let z=-8;z<=6;z++){const g=z>=-6&&z<=-1,k=z===-8||z===-7||z===6||z===5;for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){const c=Math.abs(x)+Math.abs(y);if(c>(k?2:1))continue;P(x,y,z,g?((z+40)%2?'#7cc45c':'#4f8a3a'):k?(c===2?'#5a3c26':'#8a6440'):c?'#6e4c30':'#8a6440');}}P(2,0,2,'#7cc45c');P(2,0,3,'#7cc45c');P(3,0,3,'#a8e080');P(0,0,7,'#8a6440');}
 if(id==='roseflail'){for(let z=-8;z<=6;z++){const g=z>=-6&&z<=-1,k=z>=5||z<=-7;for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){const c=Math.abs(x)+Math.abs(y);if(c>(k?2:1))continue;P(x,y,z,g?((z+40)%3?'#d83a68':'#ff9ab8'):k?(c===2?'#ffc83a':'#ffe080'):c?'#4f9a3a':'#3a7a2e');}}for(const q of [-1,1]){P(q*2,0,2,'#6fc050');P(q*2,0,3,'#6fc050');P(q*3,0,3,'#a8f08a');P(q*3,0,4,'#a8f08a');}P(0,0,7,'#4f9a3a');}
 if(id==='icestar'){for(let z=-8;z<=7;z++){const g=z>=-6&&z<=-1;for(const [x,y] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])P(x,y,z,g?((z+x+y+40)%2?'#2a4a78':'#e8f4ff'):ICE(x*3,y*3,z));if(z===0||z===7||z===-8)for(const [x,y] of [[1,1],[-1,1],[1,-1],[-1,-1]])P(x,y,z,'#ffffff');}P(0,0,8,'#c8f0ff');P(0,0,-9,'#7af0ff',1);}
 /* scythes: the blade reaches out to the left (-x); shaft x 0..1 */
 if(id==='harvest'){pole(-12,10,(z,q)=>z>=-5&&z<=-2||z>=3&&z<=5?(q===2?'#d84444':'#a83036'):(z+40)%6===0?'#6a4526':q===0?'#c0905a':'#9a6c3c');
  flat(['....WWWWWWWWWW......','..WWLLLLLLLLLLWW....','.WLLLLLLLLLLLLLLGGG.','WLLLLDDDDDDLLLLLGgG.','WLLDD......DDDDDGGG.','WLD.............PPG.','WD.................Y','W.................Yy'],{W:'#ffffff',L:'#c4cad8',D:'#7a8498',G:'#ffc83a',g:'#fff0a0',P:'#9a6c3c'},-16,16,'x',0,1);flat(['Y.','Yy','yY','Y.'],{Y:'#ffd34e',y:'#c8922a'},2,12,'x',0,1);}
 if(id==='gale'){pole(-12,9,(z,q)=>(z+40)%5===0?'#2a9aa4':q===0?'#ffffff':'#d4dee4');
  flat(['.....WWWWWWWWWW.....','...WWLLLLLLLLLLWT...','.WWLLLLMMMMLLLLLTTT.','WLLLMMMMWMMMWLLLTwT.','WLLMMW.MMMW.MMWLTTT.','WLMW..WMM..WMM..TTT.','WL...WLM..WLM...PP..','W....WL...WL........','.....W....W.........'],{W:'#ffffff',L:'#8aeae0',M:'#3ab8c0',T:'#1f7a86',w:'#ffffff',P:'#d4dee4'},-16,16,'x',0,1);}
 if(id==='lantern'){pole(-12,10,(z,q)=>z>=-5&&z<=-2?(q===0?'#ffd860':'#c8963a'):(z+40)%5===0?'#a8d86a':q===0?'#8aac5a':'#5e7e3c');
  flat(['......YYYYYYYY......','...YYYGGGGGGGGYY....','.YYGGGGGGGGGGGGGCCC.','YGGGGgggggggGGGGCcC.','YGGgg.......ggggCCCCC','YGg.............PP..C','Yg..................C'],{Y:['#fff2a8',1],G:'#cfe870',g:'#8ab440',C:'#c8963a',c:'#ffe08a',P:'#8aac5a'},-16,16,'x',0,1);
  // the lantern: a chunky box with a light in it
  for(let x=2;x<=6;x++)for(let y=-2;y<=3;y++)for(let z=4;z<=9;z++){const cap=z===4||z===9,ed=(x===2||x===6)&&(y===-2||y===3),skin=x===2||x===6||y===-2||y===3;if(cap||ed)P(x,y,z,cap?'#c8963a':'#8a6420');else if(skin)P(x,y,z,z===6||z===7?'#fff6c0':'#ffd840',1);}P(4,0,10,'#c8963a');P(4,1,10,'#c8963a');}
 /* daggers: part 'L' = the left one */
 if(id==='steeldag')flat(['....W....','...WLD...','...WLD...','..WLLDD..','..WLLDD..','..WLLDD..','.WLLMMDD.','.WLLMMDD.','..WLMMD..','..WLMMD..','GGGGGGGGG','gg.BbB.gg','...bBb...','...BbB...','...bBb...','..GGGGG..','...ggg...'],{W:'#ffffff',L:'#d0d6e2',M:'#8a92a4',D:'#a4acbc',G:'#e8b040',g:'#a8741c',B:'#7a4a2a',b:'#56321a'},-4,11,'y',0,1);
 if(id==='silverdag')flat(['....W....','....WL...','...WLL...','...WSLD..','...WSLD..','...WSLD..','...WSLD..','...WSLD..','W..WSLD.W','WW.WSLDWW','.WLLSSLW.','..LLSSL..','...NnN...','...nNn...','...NnN...','...nNn...','...LSL...'],{W:'#ffffff',L:'#dce6f8',S:['#6ac8ff',1],D:'#98a8cc',N:'#4a62ac',n:'#2e3f78'},-4,12,'y',0,1);
 if(id==='sunmoon'&&part!=='L')flat(['....W....','...WY....','...WYO...','..WYYO...','..WYYOO..','...WYYO..','...WYYOO.','..WYYYOO.','.WYYYOO..','..WYYOO..','Y..OOO..Y','.YOwwwOY.','.OwwYwwO.','.OwYYYwO.','.YOwwwOY.','Y..BbB..Y','...bBb...','...BbB...','...OYO...'],{W:'#fff8d8',Y:'#ffd84e',O:'#f0952a',w:['#fff0a0',1],B:'#9a4e18',b:'#6a3010'},-4,13,'y',0,1);
 if(id==='sunmoon'&&part==='L')flat(['.......W.','......WL.','.....WLL.','....WLLD.','...WLLD..','..WLLD...','..WLLD...','.WLLD....','.WLLD....','.WLLDD...','..WLLDDS.','..WLLLDDS','...SwwSS.','....SS...','...NnN...','...nNn...','...NnN...','...SwS...'],{W:'#ffffff',L:'#c4ccff',D:'#7a84d8',S:'#e8ecff',w:['#ffffff',1],N:'#4a4a9a',n:'#30306a'},-4,12,'y',0,1);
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
 bramblebow:Q('.PP#........ PYP#........ .#GA#....... .#AG#.#..... G#A#...#.... #AB#....#... #YB#....#... G#A#...#.... .#AG#.#..... .#GA#....... PYP#........ .PP#........',{A:'#7a5030',B:'#4a2e1a',G:'#5fc04a',P:'#ff8aa8',Y:'#ffd34e'}),
 clay:Q('..########.. .#LLAAAAAD#. #LLAAAAAADD# #LBAAAAAABD# #LBAAAAAABD# #ABAAAAAABD# .#DDDDDDDD#. ..###WD###.. ....#WD#.... ....#WD#.... ....#WD#.... ....####....',{L:'#f0c09a',A:'#c8906a',D:'#8a5a3a',B:'#9a6442',W:'#b07a44'}),
 quake:Q('.##########. #LLLAAXAAAD# #LAAAXXAAAD# #LAAAAXXAAD# #LAXXAAXAAD# #AAAXXXAADD# #DDDDDDDDDD# .####GG####. ....#EG#.... ....#GG#.... ....#EG#.... ....#XX#....',{L:'#b8c4d4',A:'#6a7a8a',D:'#465060',X:'#8fe0ff',G:'#4a4a5a',E:'#6e6e84'}),
 star:Q('..########.. .#GNNSSNNG#. .#NNNSSNNN#. .#SSSSSSSS#. .#NSSWWSSN#. .#NNSSSSNN#. .#NSSNNSSN#. .#GNNNNNNG#. ..###GN###.. ....#NN#.... ....#GN#.... ....#SS#....',{N:'#3a3080',S:'#ffe860',W:'#ffffff',G:'#c89a20'}),
 glowpick:Q('...######... .##AAXXAA##. #AAA#CC#AAA# #AX##LW##XA# #A#.#WD#.#A# #P#.#LW#.#P# .#..#WD#..#. ....#LW#.... ....#WD#.... ....#LW#.... ....#WD#.... .....##.....',{A:'#8a84a4',X:'#c46bff',C:'#5ff0ff',P:'#f0d0ff',L:'#ffb84d',W:'#6a4a28',D:'#4a3018'}),
 ash:Q('.........### .......##LA# ......#LLA#. ......#LAA#. .....#LAAD#. .....##DD#.. ....#D###... ...#D#...... ..#D#....... .#X#........ #D#......... ##..........',{A:'#cfd8e0',L:'#f4f8ff',D:'#a8743f',X:'#5a3a1a'}),
 tide:Q('.#...##...#. #L#.#LL#.#L# #A#.#LA#.#A# #A#.#LA#.#A# #AA##LA##AA# .#AAAAAAAA#. ..###XX###.. ....#DD#.... ....#XD#.... ....#DD#.... ....#XD#.... .....##.....',{L:'#ffffff',A:'#8fd8ff',D:'#2a6a7a',X:'#5ab0c0'}),
 fang:Q('..........## ........##G# .......#LG#. ......#LLA#. .....#LLAA#. ....#VLAAB#. .....#VAB#.. ....#D#V#... ...#G#.#.... ..#D#....... .#G#........ .##.........',{L:'#ffffff',A:'#f0e6d0',B:'#c0b090',G:'#7aff6a',V:'#4fa844',D:'#e0d4bc'}),
 prismlance:Q('.......####. ......#LLC#. .....#LLCV#. ....#LLCVV#. ....#LCVVV#. ....#PVVV#.. ...#PPP##... ..#D#PP#.... ..#C##...... .#D#........ #C#......... ##..........',{L:'#ffffff',C:'#8ae8ff',V:'#b090f0',P:'#ff6ad8',D:'#3a3870'}),
 rootflail:Q('......####.. .....#BTBB#. ....#BBBBTB# ....###WW### ...#GGGGGG#. ..R#GAAGAG#R ...#AADAAD#. ..R#ADDAAD#R .#H#######.. #GG#........ #DG#........ .##.........',{B:'#2a9ae0',T:'#c8f0ff',W:'#f0e4d0',G:'#6fb850',A:'#8a6440',D:'#5a3c26',R:'#c89a68',H:'#a8845c'}),
 roseflail:Q('...#######.. ..#LLLLLAD#. .Y#LAAAAD#Y. ..#LALLDD#.. ..#LALDAD#.. .Y#LADDAD#Y. ..#ADDDDD#.. .#GG#GG#GG#. .#V######.#. #RR#........ #RP#........ .##.........',{L:'#ff9ab8',A:'#f0608a',D:'#b02a58',Y:'#ffc83a',G:'#6fc050',V:'#4f9a3a',R:'#d83a68',P:'#ff9ab8'}),
 icestar:Q('......#..... ..#..#L#..#. .#L##LA##L#. ..#LLAAAL#.. ..#LAXAAA#.. .#LAAXXAAL#. ..#AAAAAD#.. ..#LAAADL#.. .#D##AD##D#. #XD#.#L#.##. #LX#..#..... .##.........',{L:'#ffffff',A:'#8ad4f8',X:'#c8f4ff',D:'#4a98d4'}),
 harvest:Q('...######... .##LLLLLL#.. #LLLAAAAYY#. #LAA####YY#. #LA#..#RW#.. #A#...#RR#.. .#....#LW#.. ......#WD#.. ......#RR#.. ......#WD#.. ......#WD#.. ......####..',{L:'#ffffff',A:'#aab2c4',Y:'#ffc83a',R:'#d84444',W:'#b88850',D:'#84592e'}),
 gale:Q('...#######.. .##LLLLLLT#. #LLLAAALTT#. #LAALAALTW#. #LA#LAA#TT#. #A#LA#LA#W#. .##A##A##W#. ..##.##.#D#. ........#W#. ........#W#. ........#D#. ........###.',{L:'#ffffff',A:'#6adcd4',T:'#1f7a86',W:'#e8f0f4',D:'#2a9aa4'}),
 lantern:Q('...######... .##YYYYYY#.. #YYGGGGCC##. #YGg###CCCC# #Gg#..#WD#C# .##...#Wg### ......#D#CC# ......#WYYLY ......#DYLLY ......#WYLYY ......#D#CC# ......######',{Y:'#ffe050',G:'#cfe870',g:'#8ab440',C:'#c8963a',L:'#ffffff',W:'#8aac5a',D:'#5e7e3c'}),
 steeldag:Q('##........## #L#......#L# #LA#....#LA# .#LA#..#LA#. ..#LA##LA#.. ...#LA#A#... .GG##LA##GG. .#GG####GG#. ..#GG##GG#.. .#D#G##G#D#. #D#......#D# ##........##',{L:'#ffffff',A:'#a4acbc',G:'#e8b040',D:'#7a4a2a'}),
 silverdag:Q('..#......#.. .#L#....#L#. .#LA#..#LA#. .#LA#..#LA#. .#LA#..#LA#. ##LA####LA## #LBBL##LBBL# .#LL#..#LL#. ..#N#..#N#.. ..#N#..#N#.. ..#B#..#B#.. ...#....#...',{L:'#ffffff',A:'#a8b8dc',B:'#5ac8ff',N:'#3c5290'}),
 sunmoon:Q('..#......##. .#Y#....#M#. .#YO#..#MB#. #YYO#.#MB#.. .#YO#.#MB#.. #YYO#.#MB#.. #OYYO##MMB#. #YWWYO##MMB# .#OYO#..#S#. ..#R#...#N#. ..#R#...#N#. ..##....##..',{Y:'#ffd84e',O:'#f0952a',W:'#ffffff',R:'#9a4e18',M:'#eef0ff',B:'#8a94e0',S:'#ffffff',N:'#4a4a9a'})};
const cache={},icon=id=>cache[id]||(cache[id]=(q=>[...Array(N)].map((_,y)=>[...Array(N)].map((_,x)=>{const c=q.r[y]?.[x];return !c||c==='.'?null:c==='#'?'#0c0a10':q.C[c]||null;})))(IC[id]||IC.twig));
return {list,build,icon,TIP,N};
})();
