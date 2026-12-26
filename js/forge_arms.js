/* ---------- broadswords and the weapons of Emberforge Depths ----------
   The broadsword family (owner, Dec 26): a plain one and two specials, slower than all other swords, both hands (Rusty: one).
   broad    Broadsword: a knight's sword, wide worn steel, groove, iron guard, leather grip, no glow. Two wide cuts, then a heavy blow from above that knocks foes over.
   shift    1st special, see below.
   bulwark  2nd special, second look: a long fortress blade of layered dark steel and old gold with a glowing core and a thick hilt. Tap = shield bash (stuns), tap again = heavy chop.
            Hold = blade upright like a wall: blows and shots from the front are thrown back, no limit, open from behind; every blocked hit lights up more cracks (3 steps).
            Let go = battering ram: carries foes along, breaks the floor, ends in a burst of light. Rare find from world 4 on (epic chests, strong foes).
   Loaded after arms.js, before momo.js on both pages. The owner's answers (Dec 26):
   shift    Shifting Sword: broad greatsword, plates of black iron like scales, lava light in the gaps. Grows with every blow (three steps longer and hotter),
            the last blow snaps shut with a blast. Heavy but flowing. Reward of the Forge Colossus.
   titanaxe Colossus Axe: his hammer-axe at the hero's size (black iron, lava, volcanic rock, a piece of the sun). Tap = wide cuts, hold = the sun grows, let go = a burning crack
            races forward and erupts. The reward instead of the sword if he is beaten in less than three minutes.
   colhammer Column Hammer (blueprint behind the Basalt Wyrmling): every slam raises a row of basalt columns.
   One voxel = one voxel of the hero, few flat colours, light above, dark below. Hand at 0, shaft along +z, edges along y.
   base(id,P) = what never moves; mv(id) = {part name: draw} = parts that move or are switched on and off (rig(...) says how). */
window.FARMS=(()=>{
const hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const list=[
 {id:'colhammer',type:'hammer',n:'Column Hammer',r:2,bp:1,lk:1,d:'Every slam raises a row of basalt columns out of the floor. They throw foes into the air'},
 {id:'broad',type:'broad',n:'Broadsword',r:0,d:'Wide, heavy steel. Two sweeping cuts, then a blow from above that knocks foes over'},
 {id:'bulwark',type:'broad',n:'Bulwark',r:2,sp:2,from:4,d:'Hold to stand behind the blade: blows and shots from the front are thrown back, and each one lights up more of the steel. Let go to ram forward, carry foes along and smash them. Tap to bash and stun, tap again for a heavy chop'},
 {id:'shift',type:'broad',sp:1,n:'Shifting Sword',r:2,bp:1,lk:1,d:'Its iron plates slide apart: every blow is longer and hotter than the one before, the fourth snaps shut with a blast'},
 {id:'titanaxe',type:'hammer',n:'Colossus Axe',r:2,bp:1,lk:1,d:'Tap for wide cuts. Hold and the sun in its head grows, let go and a burning crack races forward and erupts'}];
const IR=['#24222a','#34323c','#474452','#6a6678'],cross=(P,z,c,m,g)=>{for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])P(x,y,z,c);P(0,0,z,m||c,g);};
/* ----- the sword: four plates, each hides the lava of the next one ----- */
const W=[3,3,3,3],PLATE=(P,k,hot)=>{const z0=5+4*k,last=k===3,L=last?7:4;
 for(let i=0;i<L;i++){const z=z0+i,w=last?[3,3,3,2,2,1,0][i]:3,lip=i===L-1&&!last,foot=i===0;
  for(let y=-w;y<=w;y++){const e=Math.abs(y)===w,x1=e||last&&i>4?0:1;
   for(let x=-x1;x<=x1;x++){let c,g=0;
    if(e){c=hot>1?'#fff0b0':hot?'#ffb040':y>0?'#d8d4e2':'#9a96a8';g=hot?1:0;}
    else if(lip){c=hot>1?'#ff9a2a':hot?'#c84a14':IR[0];g=hot>1?1:0;}
    else if(y===0&&!foot&&!lip){c=hot>1?'#ffffff':hot?'#ffd860':'#b8400e';g=hot||i===1?1:0;}
    else c=hot>1?(y>0?'#e05a1a':'#a8300c'):hot?(y>0?'#7a3a2c':'#5a2822'):y>0?IR[3]:y<-1?IR[1]:IR[2];
    P(x,y,z,c,g);}}
  if(foot)for(const s of [-1,1])P(0,s*(w+1),z,s>0?IR[3]:IR[1]);}
 // the lava that shows when the plate slides out
 for(let z=z0-4;z<z0;z++)for(let y=-1;y<=1;y++)P(0,y,z,y?'#ff7a1e':(z+k)%3===0?'#ffffff':'#ffe070',1);};
/* ----- the plain broadsword and the Bulwark ----- */
const ST=['#6c7484','#9aa2b2','#c2c9d6','#e6ebf3'];
/* Bulwark, second look (the first one, a white board with a lion's face, was "weak and ugly"): a fortress blade of three armour plates that lie over each other, dark steel, old gold, a glowing core.
   BT(y,z) = [half thickness, plate, distance from the plate's edge]; the cracks of light (BC) are parts of their own: dark seams first, then light runs from the core to the edges */
const DS=['#1c1f27','#2b303b','#3d4452','#555e70','#7a8598'],OG=['#4e3812','#7d5c20','#ab8230','#d8b45c'],LI=['#ffffff','#fff0b8','#ffd060','#ffa82a'];
const PLT=[{z0:4,z1:11,w:z=>4,x:2},{z0:10,z1:18,w:z=>3,x:2},{z0:17,z1:26,w:z=>z<24?2:26-z,x:1}];
const BT=(y,z)=>{const a=Math.abs(y);for(let i=0;i<3;i++){const p=PLT[i],w=p.w(z),top=i<2?p.z1-Math.max(0,a-1)*.5:p.z1;if(z<p.z0||z>top||a>w)continue;return [a===w?p.x-1:p.x,i,Math.min(w-a,i<2?top-z:9)];}return null;};
const BC={};{const ln=(lv,...q)=>{for(let i=1;i<q.length;i++){const [a,b]=q[i-1],[c,d]=q[i],n=Math.max(Math.abs(c-a),Math.abs(d-b))||1;for(let k=0;k<=n;k++)for(const s of [-1,1]){const y=Math.round(a+(c-a)*k/n)*s,z=Math.round(b+(d-b)*k/n);if(BT(y,z)&&!BC[y+','+z])BC[y+','+z]=lv;}}};
 ln(1,[0,10],[0,13]);ln(1,[2,9],[4,11]);ln(2,[0,13],[0,19]);ln(2,[0,13],[2,16]);ln(2,[2,5],[4,4]);ln(3,[0,19],[0,24]);ln(3,[0,20],[1,22]);ln(3,[2,16],[3,17]);}
const CZ=7,core=(y,z)=>Math.abs(y)+Math.abs(z-CZ);
// t = 0: hilt and lower blade (never moves), 1: the upper blade; it is left out while the blade is rammed into the floor (CUT = where the floor is)
const CUT=19,BUL=(P0,t)=>{const P=(x,y,z,c,g)=>{if((z>CUT)===!!t)P0(x,y,z,c,g);};// grip, a heavy pommel, the guard: a beam of steel shod with gold, two thick horns
 // (owner: "the hilt is too feeble": the one weapon whose grip is three voxels thick)
 for(let z=-6;z<=0;z++){const ring=z===-6||z===0;for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++){const k=(z+9+(y>0?1:0))%2;P(x,y,z,ring?(y>0?OG[3]:OG[1]):k?(y>0?'#8a4438':'#6a3229'):(y>0?'#55271f':'#3a1a16'));}if(ring)for(const q of [-2,2]){P(q,0,z,OG[2]);P(0,q,z,q>0?OG[3]:OG[1]);}}
 for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-11;z<=-7;z++){const az=Math.abs(z+9),q=Math.abs(x)+Math.abs(y)+az;if(q>4)continue;const gem=Math.abs(x)===2&&q<3;P(x,y,z,gem?LI[2]:az===2?OG[3]:y>0?DS[4]:y<0?DS[1]:DS[2],gem?1:0);}
 // the guard: a beam as thick as a fist, gold shoes, two broad horns bent forward
 for(let y=-6;y<=6;y++){const a=Math.abs(y),X=a<3?3:2;for(let x=-X;x<=X;x++)for(let z=1;z<=4;z++){if(Math.abs(x)===X&&(z===1||z===4))continue;const g=a===3||a===6;P(x,y,z,g?(z>2?OG[3]:z>1?OG[2]:OG[1]):z===4?DS[4]:z===3?DS[3]:z===2?DS[2]:DS[1]);}}
 for(const s of [-1,1])for(let z=2;z<=9;z++){const y0=z<5?7:8,t=z<5?1:0,w=z<7?1:0;for(let x=-t;x<=t;x++)for(let q=0;q<=w;q++)P(x,s*(y0+q),z,z>7?'#f2e2b0':z>5||q===w?OG[3]:s>0?OG[2]:OG[1]);}
 // the plates: three calm faces of dark steel, a bright cutting edge, a gold band on the upper end of each plate; one dark groove down the middle
 for(let z=4;z<=26;z++)for(let y=-4;y<=4;y++){const t=BT(y,z);if(!t)continue;const [X,i,d]=t,a=Math.abs(y),e=a===PLT[i].w(z);for(let x=-X;x<=X;x++){const f=Math.abs(x)===X;if(f&&(BC[y+','+z]||core(y,z)<3))continue;
  P(x,y,z,e?(i===2?(y>=0?'#f2f6fa':'#c9d2de'):y>0?'#a9b4c4':'#7a8598'):f&&d<1&&i<2?(y>0?OG[3]:OG[2]):y>1?DS[3]:y<-1?DS[1]:DS[2]);}}
 // the setting of the core: a diamond frame of gold that stands out
 for(let y=-3;y<=3;y++)for(let z=CZ-3;z<=CZ+3;z++){const q=core(y,z);if(q===3)for(const s of [-1,1])for(const x of [2,3])P(s*x,y,z,z>=CZ?OG[3]:OG[1]);}};
// core and cracks, h = 0 cold .. 3 full
const GLO=(P0,h,t)=>{const P=(x,y,z,c,g)=>{if((z>CUT)===!!t)P0(x,y,z,c,g);};for(const s of [-1,1]){for(let y=-2;y<=2;y++)for(let z=CZ-2;z<=CZ+2;z++){const q=core(y,z);if(q>2)continue;const X=q<1?4:q<2?3:2;for(let x=2;x<=X;x++)P(s*x,y,z,h===3?(q<2?LI[0]:LI[1]):h===2?(q<1?LI[0]:q<2?LI[1]:LI[2]):h?(q<1?LI[1]:q<2?LI[2]:LI[3]):q<1?LI[2]:q<2?LI[3]:'#b86a14',h||q<2?1:0);}
  for(const k in BC){const [y,z]=k.split(',').map(Number);if(core(y,z)<3)continue;const X=BT(y,z)[0],lit=h>=BC[k];P(s*X,y,z,lit?(BC[k]<h?LI[1]:LI[2]):y?(y>1?DS[3]:DS[1]):DS[0],lit?1:0);}}
 if(h===3)for(let z=12;z<=26;z++){const w=PLT[z>18?2:1].w(z)+1;for(const s of [-1,1])P(0,s*w,z,LI[1],1);if(z===26)P(0,0,27,LI[1],1);}};
/* ----- the axe ----- */
const HAFT=(P,a,b)=>{for(let z=a;z<=b;z++)P(0,0,z,z%2?'#5a3a2c':'#3a2620');};
const edge=z=>{const u=(z-12)/8;return -10+Math.round(3.4*u*u);};
const base=(id,P)=>{
 if(id==='shift'){for(let z=-8;z<=1;z++)P(0,0,z,z%2?'#8a4a2a':'#5a2c1c');cross(P,-9,IR[3],'#ffb040',1);P(0,0,-10,'#ffe070',1);cross(P,-3,IR[2]);
  // the guard: a thick bar of forged iron, its ends bent forward
  for(let y=-5;y<=5;y++)for(let x=-1;x<=1;x++)for(let z=2;z<=3;z++){if(Math.abs(y)===5&&x)continue;P(x,y,z,z===3?(y>0?IR[3]:IR[2]):IR[1]);}
  for(const s of [-1,1]){P(0,s*5,4,IR[3]);P(0,s*5,5,'#ff8a2a',1);}for(const x of [-2,2]){P(x,0,2,IR[3]);P(x,0,3,'#ffb040',1);}
  for(let y=-2;y<=2;y++)for(let x=-1;x<=1;x++)P(x,y,4,Math.abs(y)===2&&x?null:IR[2]);}
 if(id==='broad'){for(let z=-7;z<=1;z++)P(0,0,z,z%2?'#7a5032':'#5a3820');cross(P,-8,ST[0],ST[1]);P(0,0,-9,ST[1]);
  for(let y=-4;y<=4;y++){const e=Math.abs(y)===4;for(let x=-1;x<=1;x++)if(!(e&&x))P(x,y,2,y>0?ST[1]:ST[0]);if(e)P(0,y,3,ST[1]);}
  for(let z=3;z<=20;z++){const w=z<16?3:z<18?2:z<20?1:0;for(let y=-w;y<=w;y++){const e=Math.abs(y)===w,x1=e||z>17?0:1,nick=e&&(z===8&&y<0||z===13&&y>0);if(nick)continue;for(let x=-x1;x<=x1;x++){const gr=y===0&&z<15;if(gr&&x)continue;P(x,y,z,gr?ST[0]:e?(y>0?'#ffffff':ST[1]):y>0?ST[3]:ST[2]);}}}}
 if(id==='bulwark')BUL(P,0);
 if(id==='titanaxe'){HAFT(P,-12,20);cross(P,-13,IR[3],'#ffb040',1);P(0,0,-14,'#ffe070',1);for(const z of [-5,1])cross(P,z,IR[3]);
  // iron cage round the sun: collar below, collar and spike above, four ribs
  for(const z of [7,8,16,17])for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(Math.abs(x)+Math.abs(y)<4)P(x,y,z,z===8||z===16?IR[3]:IR[1]);
  for(let z=9;z<=15;z++)for(const x of [-3,3])P(x,0,z,z===12?'#8a8494':IR[2]);
  P(0,0,18,IR[3]);P(0,0,19,'#8a8494');P(0,0,20,'#d8d4e2');for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])P(x,y,18,IR[2]);
  // the edge: a great half moon, black iron, lava veins that run to a white-hot rim
  for(let z=4;z<=20;z++){const e=edge(z),in0=Math.abs(z-12)<=4?-3:Math.round(-3-(Math.abs(z-12)-4)*.95);
   for(let y=e;y<=in0;y++){const d=y-e,x1=d<1?0:d<3||Math.abs(z-12)>6?0:1;for(let x=-x1;x<=x1;x++){const v=d>1&&(z===12||z===9&&y<-4||z===15&&y<-4);
     P(x,y,z,d===0?'#fff0b0':d===1?'#ff9a2a':v?'#ff6a1a':z>14?IR[3]:z>9?IR[2]:IR[1],d<2||v?1:0);}}}
  // the hammer: a block of volcanic rock bound with iron
  for(let y=3;y<=8;y++)for(let z=8;z<=16;z++)for(let x=-4;x<=4;x++){const band=y===4,face=y===8,ax=Math.abs(x),az=Math.abs(z-12);if((ax===4&&az===4)||(y===3&&(ax>2||az>2))||(!band&&!face&&(ax===4&&az>2||az===4&&ax>2)))continue;
    const cr=!band&&(hx(x>>1,z>>1,3)%5===0)&&(face||ax>=3||az>=3);P(x,y,z,band?(z>12?IR[3]:IR[2]):cr?'#ff7a1e':face?(ax>2||az>2?'#5c5662':'#74707e'):z>13?'#5c5662':z<10?'#38343e':'#4a4650',cr?1:0);}}
 if(id==='colhammer'){HAFT(P,-10,5);cross(P,-11,'#c8862a','#ffb84d',1);for(const z of [-4,1])cross(P,z,'#c8862a');
  // a bundle of basalt columns laid across the shaft, two iron hoops, glowing seams, every column ends at its own height
  const C=[[0,0,7],[3,1,6],[-3,-1,6],[1,3,6],[-1,-3,5],[2,-2,7],[-2,2,5]];
  for(let x=-5;x<=5;x++)for(let q=-5;q<=5;q++){let b=0,bd=9,sd=9;C.forEach(([a,c],i)=>{const d=Math.hypot(x-a,q-c);if(d<bd){sd=bd;bd=d;b=i;}else if(d<sd)sd=d;});if(bd>2.1)continue;const seam=sd-bd<.35,H=C[b][2];
   for(let y=-H;y<=H;y++){const top=Math.abs(y)===H,hoop=Math.abs(y)===3;if(seam&&Math.abs(y)>H-1)continue;P(x,y,q+10,hoop?(q>0?'#ffb84d':'#a86a20'):seam?'#ff7a2a':top?'#8a8696':q>1?'#5c5866':q<-1?'#34313c':b%2?'#4c4856':'#444050',seam&&!hoop?1:0);}}}
};
const SUN=[2.3,3,3.8,4.7];
const mv=id=>{const o={};
 if(id==='shift')for(let k=0;k<4;k++)for(let h=0;h<3;h++)o['q'+h+k]=P=>PLATE(P,k,h);
 if(id==='bulwark'){o.qt0=P=>BUL(P,1);for(let h=0;h<4;h++){o['qg'+h]=P=>GLO(P,h,0);o['qh'+h]=P=>GLO(P,h,1);}
  // full: light bursts out of the edges
  for(let f=0;f<4;f++)o['qr'+f]=P=>{for(let z=12;z<=26;z++)for(const s of [-1,1]){const w=PLT[z>18?2:1].w(z)+1,H=Math.max(0,Math.round(1+2.4*Math.sin(z*1.3+f*1.57+s)));for(let i=1;i<=H;i++)P(0,s*(w+i),z+(i>2?1:0),i<2?LI[1]:i<3?LI[2]:LI[3],1);}};}
 if(id==='titanaxe'){SUN.forEach((R,i)=>{o['qs'+i]=P=>{const r=Math.ceil(R);for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++){const d=Math.hypot(x,y,z);if(d>R||i<2&&Math.abs(x)>2)continue;const h=hx(x+9,y+9,z+i*5)%7;P(x,y,z+12,d>R-1&&h===0?'#ff8a2a':d>R-1&&h<3?'#ffc040':h<5?'#ffe880':'#ffffff',1);}};});
  // fire on the edge: tongues stand out of the rim, white at the root, red at the tips
  for(let f=0;f<6;f++)o['qf'+f]=P=>{for(let z=4;z<=20;z++){const e=edge(z),H=Math.max(0,Math.round(2.4+2.6*Math.sin(z*1.9+f*1.05)+1.6*Math.sin(z*.8-f*2.09)));for(let i=1;i<=H;i++){const t=i/(H+1);if(i===H&&(z+f)%3===0)continue;P(0,e-i,z+(i>2?(f+z)%3-1:0),t<.3?'#ffffff':t<.55?'#ffe070':t<.8?'#ff8a2a':'#d8360c',1);}}};}
 return o;};
/* how the moving parts stand. x = {k: how far open 0..3, or how big the sun is 0..3, t: time, fire: flames on the edge} */
const Z=[0,0,0],rig=(id,S,x)=>{const k=x.k||0,on=[1,1,1],off=[0,0,0];
 if(id==='shift'){const h=k<.35?0:k<2.35?1:2;for(let i=0;i<4;i++){const d=(i+1)*k*1.0+(k>.1?Math.sin(x.t*30+i*1.7)*.06*k:0);for(let j=0;j<3;j++)S('q'+j+i,Z,[0,0,d],j===h?on:off);}}
 else if(id==='bulwark'){const h=Math.max(0,Math.min(3,Math.floor(k+.05))),f=Math.floor(x.t*11)%4,up=!(x.turn>.6);S('qt0',Z,Z,up?on:off);for(let i=0;i<4;i++){S('qg'+i,Z,Z,i===h?on:off);S('qh'+i,Z,Z,up&&i===h?on:off);S('qr'+i,Z,Z,up&&h===3&&i===f?on:off);}}
 else if(id==='titanaxe'){const n=Math.max(0,Math.min(3,Math.floor(k+.01))),f=Math.floor(x.t*13)%6;for(let i=0;i<4;i++)S('qs'+i,Z,Z,i===n?on:off);for(let i=0;i<6;i++)S('qf'+i,Z,Z,i===f&&(x.fire||k>.4)?on:off);}};
/* ----- what they leave behind (drawn by FGX in momo.js) ----- */
// tongues of fire that stand apart, lick up and tear off; f = picture 0..5
const fire=(P,f,H0,w,n)=>{for(let i=0;i<n;i++){const an=i*2.4+.4,r=i?w*(.35+.65*((i*7)%5)/4):0,bx=Math.cos(an)*r,bz=Math.sin(an)*r,ph=(f/6+i*.37)%1,H=H0*(i?.45+.4*((i*3)%4)/3:1)*(.72+.34*Math.sin(ph*6.283)),R0=i?w*.42:w*.6;
  for(let y=0;y<=H;y++){const t=y/H,R=R0*Math.pow(1-t,.75)+.25,sx=Math.sin(y*.42-f*1.047+i*2)*t*2.2,sz=Math.cos(y*.36-f*1.047+i)*t*1.6,m=Math.ceil(R);for(let x=-m;x<=m;x++)for(let z=-m;z<=m;z++){const d=Math.hypot(x,z);if(d>R)continue;const q=t+d/(R+.4)*.28;P(bx+sx+x,y,bz+sz+z,q<.26?'#ffffff':q<.45?'#fff0a0':q<.66?'#ffb430':q<.88?'#ff6a1a':'#c82a0a',1);}}
  const ty=H+1+ph*H0*.3,s=ph<.6?1:0;for(let a=0;a<=s;a++)for(let b=0;b<=s;b++)P(bx+Math.sin(ty)*2+a,ty+b,bz,ph<.5?'#ff8a2a':'#d8360c',1);}};
const col=(P,cx,cz,R,H,s)=>{for(let x=-R-1;x<=R+1;x++)for(let z=-R-1;z<=R+1;z++){const b=Math.max(Math.abs(x)*.87+Math.abs(z)*.5,Math.abs(z));if(b>R+.2)continue;const rim=b>R-.9,top=H-(hx(cx+x>>1,cz+z>>1,s)%7===0&&rim?1:0);for(let y=0;y<=top;y++){if(!rim&&y<top)continue;const j=(y+s*3)%9===0,c=y===top?(rim?'#a09cae':'#7e7a8c'):j?'#24222a':y<5&&hx(x,z,y+s)%4===0?'#ff7a1e':z>0?'#4a4654':x>0?'#5c5868':'#3a3742';P(cx+x,y,cz+z,c,c==='#ff7a1e'?1:0);}}};
const fx=C3=>{
 for(let f=0;f<6;f++){C3('xfl'+f,'eruption',30,P=>fire(P,f,30,5,6),f===0?{lights:[[0,12,0,'#ff8a2a',60,0]]}:{});C3('xfs'+f,'flames',10,P=>fire(P,f,11,4,5));}
 // a crack that has just torn open, one that cools down, a dead one
 for(const i of [0,1,2])C3('xrf'+i,'burning crack',4,P=>{for(let z=-6;z<=6;z++){const m=Math.round(Math.sin(z*.9)*1.2),w=1+(hx(z,4)%3===0?1:0);for(let x=-w;x<=w;x++)P(m+x,0,z,i===2?(x?'#241a1c':'#4a2018'):x?'#ff7a1e':i?'#ffc040':'#ffffff',i===2?0:1);
   for(const s of [-1,1]){const h=i===2?0:hx(z>>1,s+3)%3;for(let k=1;k<=2;k++)for(let y=0;y<=Math.max(0,h-k+1);y++)P(m+s*(w+k),y,z,y===h?'#5c5662':k===1&&i<2?'#6a2a18':'#34303a');}}});
 [[20,1],[30,2],[42,3]].forEach(([H,n],i)=>C3('bcol'+i,'basalt columns',H,P=>{col(P,0,0,4+(i>1?1:0),H,i);if(n>1)col(P,6+(i>1?1:0),2,3,Math.round(H*.62),i+4);if(n>1)col(P,-5,-4,3,Math.round(H*.42),i+7);if(n>2)col(P,-3,6,3,Math.round(H*.5),i+9);}));
 // the way of the sword's blade: a thin sheet of heat, longer with every step
 [[19,25],[22,30],[25,35]].forEach(([a,b],i)=>C3('xarc'+i,'way of the blade',2,P=>{for(let q=-150;q<=150;q++){const an=q/150*1.45,t=(q+150)/300;for(let r=a+Math.round((1-t)*(b-a)*.8);r<=b;r++){const e=(r-a)/(b-a);if(t<.25&&hx(q,r)%3)continue;P(Math.sin(an)*r,0,Math.cos(an)*r,e>.86?'#ffffff':e>.62?'#ffe070':e>.35?['#ff9a2a','#ff8a2a','#ffb040'][i]:'#e0480e',1);}}}));
 // plain steel
 [['xars','#ffffff','#dfe6f0','#aab4c6']].forEach(([id,a,b,c])=>C3(id,'way of the blade',2,P=>{for(let q=-140;q<=140;q++){const an=q/140*1.4,t=(q+140)/280;for(let r=23+Math.round((1-t)*3);r<=27;r++)if(!((t<.35||r<25)&&hx(q,r)%3))P(Math.sin(an)*r,0,Math.cos(an)*r,r>26?a:r>24?b:c,1);}}));
 // a blocked hit: a star of light on the blade
 // Bulwark. The thrown-back blow: a ring of pressure that opens in three pictures
 [[5,8],[11,14],[17,19]].forEach(([r0,r1],i)=>C3('xprs'+i,'ring of pressure',20,P=>{for(let y=-r1;y<=r1;y++)for(let x=-r1;x<=r1;x++){const d=Math.hypot(x,y),an=Math.atan2(y,x);if(d>r1+.3||d<r0)continue;if(i&&Math.floor((an+3.15)*(i>1?3.2:2.6))%2&&d<r1-.7)continue;if(i>1&&Math.sin(an*7)>.2)continue;P(x,y,-i*2,d>r1-1?LI[0]:d>r1-2?LI[1]:LI[2],1);}
   for(let k=0;k<8;k++){const an=k*.785+.39*i;for(let r=i?r1+1:0;r<=(i?r1+3-i:5);r++)P(Math.cos(an)*r,Math.sin(an)*r,1,r<3?LI[0]:LI[2],1);}}));
 // the battering ram: a plough of light round the blade, four sizes, two pictures; white ribs, golden walls that stream back
 [[24,9,12],[30,12,16],[36,15,20],[44,18,25]].forEach(([L,W,H],n)=>{for(const f of [0,1])C3('xram'+n+f,'battering ram',H,P=>{for(const s of [-1,1])for(let z=0;z<=L;z++){const u=z/L,x=Math.round(W*(1-u*u*.35-u*.65)),h=Math.round(H*(1-.72*u*u));
    for(let y=0;y<=h;y++){const top=h-y,rim=top<2||z>=L-2,q=(z+Math.floor(y*.7)+f*3)%6;if(!rim&&y>1&&q>2)continue;const c=rim?LI[0]:q<1?LI[1]:q<2?LI[2]:LI[3];P(s*x,y,z,c,1);if(rim&&x)P(s*(x-1),y,z,LI[1],1);}
    if(z%6===f*3&&u<.9)for(let k=1;k<=3;k++)P(s*(x+k),Math.max(1,h-k-1),z-k,k<2?LI[1]:LI[3],1);}
   for(let z=Math.round(L*.5);z<=L+3;z++)for(let y=0;y<=(z>L?1:2);y++)P(0,Math.round(H*(1-.72*Math.min(1,z/L)**2))+y-1,z,LI[0],1);
   for(let k=0;k<6+3*n;k++){const s=k%2?1:-1,y=2+hx(k,n)%(H-2),l=6+hx(n,k)%8;for(let z=0;z<l;z++)for(let w=0;w<(z<l/2?2:1);w++)P(s*(W+k%3),y+w,-z-f*3,z<3?LI[1]:LI[3],1);}});});
 // the floor behind it: a torn trench that glows and then goes dark, slabs thrown up on both sides
 for(const i of [0,1])C3('xtrn'+i,'broken floor',6,P=>{for(let z=-6;z<=6;z++){const w=2+hx(z+9,3)%2;for(let x=-w;x<=w;x++)P(x,0,z,i?(Math.abs(x)<1&&z%3?'#c8781e':'#1c1a20'):Math.abs(x)<w?(Math.abs(x)<2?LI[0]:LI[2]):LI[3],i&&!(Math.abs(x)<1)?0:1);}
   for(const [x,z,w,h,sl] of [[-6,-3,2,4,1],[6,1,2,5,-1],[-6,4,1,3,1],[7,-5,1,2,-1]])for(let a=-w;a<=w;a++)for(let y=0;y<=h;y++)for(let q=0;q<2;q++)P(x-sl*Math.round(y*.6)+sl*q,y,z+a,y===h?'#a39c94':q?'#5f5a58':'#7d7772');});
 // stones round the blade while it stands in the floor
 C3('xrub','broken floor',4,P=>{for(let k=0;k<14;k++){const an=k*.449,r=6+hx(k,5)%2,h=1+hx(k,2)%3,x=Math.cos(an)*r*1.15,z=Math.sin(an)*r*.6;for(let y=0;y<=h;y++)for(let q=0;q<2;q++)for(let w=0;w<2;w++)P(x+q-Math.cos(an)*(y>>1),y,z+w,y===h?'#a39c94':q?'#5f5a58':'#7d7772');}});
 // the end: a burst of light in five pictures, core, ball, rays, torn ring, sparks
 [22,40,50,55,58].forEach((R0,i)=>C3('xbst'+i,'burst of light',R0,P=>{const OR='#ff8a1a';for(let k=0;k<22;k++){const an=k*2.4,el=.06+(k*.618%1)*1.3,L=R0*(.7+hx(k,i)%31/100),a=[Math.cos(an)*Math.cos(el),Math.sin(el),Math.sin(an)*Math.cos(el)],r0=[4,13,24,36,48][i];
    for(let r=r0;r<=L;r++){const t=(r-r0)/(L-r0||1),w=i<3?(t<.45?2:t<.8?1:0):t<.5?1:0,c=t<.35&&i<3?LI[0]:t<.6?LI[1]:t<.85?LI[2]:OR;for(let q=-w;q<=w;q++)for(let u=-w;u<=w;u++)if(Math.abs(q)+Math.abs(u)<=w)P(a[0]*r+q,a[1]*r+Math.max(0,-(a[1]*r+u))+u,a[2]*r-q,c,1);}}
   if(i<4){const B=[13,20,19,14][i];for(let x=-B;x<=B;x++)for(let y=0;y<=B;y++)for(let z=-B;z<=B;z++){const d=Math.hypot(x,y,z);if(d>B||d<B-1.6||i>1&&hx((x+40>>1)*3+(y>>1),z+40>>1)%(i>2?5:3)>(i>2?0:1))continue;const h=y/B+hx(x>>2,z>>2)%3*.12;P(x,y+(i>1?(i-1)*5:0),z,i<2?(h>.55?LI[0]:h>.25?LI[1]:LI[2]):h>.5?LI[1]:h>.25?LI[2]:OR,1);}}
   // the floor: a jagged ring of light that runs outwards
   if(i)for(let k=0;k<360;k++){const an=k/360*6.283,r=R0*[0,.72,.95,1.05,1.1][i]+(hx(k>>3,1)%4);if(i>2&&hx(k>>4,i)%2)continue;const H=i<3?1+hx(k>>3,i)%4:1;for(let q=0;q<3;q++)for(let y=0;y<(q?1:H);y++)P(Math.cos(an)*(r-q),y,Math.sin(an)*(r-q),q>1?OR:q?LI[2]:LI[0],1);}}));};
const is=id=>list.some(w=>w.id===id);
return {list,is,base,mv,rig,fx,own:id=>is(id)&&id!=='colhammer',hx};
})();
