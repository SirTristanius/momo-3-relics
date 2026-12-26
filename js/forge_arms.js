/* ---------- broadswords and the weapons of Emberforge Depths ----------
   The broadsword family (owner, Dec 26): a plain one and two specials, slower than all other swords, both hands (Rusty: one).
   broad    Broadsword: a knight's sword, wide worn steel, groove, iron guard, leather grip, no glow. Two wide cuts, then a heavy blow from above that knocks foes over.
   shift    1st special, see below.
   bulwark  2nd special: white steel and gold with a lion's crest, 11 pixels wide. Tap = wide cuts. Hold = stand behind it: everything from the front is swallowed, no limit, very slow steps, open from behind;
            blocked hits charge it (3 steps, crest and edges light up). Let go = charge forward behind the blade. Rare find from world 4 on (epic chests, strong foes).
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
 {id:'bulwark',type:'broad',n:'Bulwark',r:2,sp:2,from:4,d:'Hold to stand behind the blade: nothing gets through from the front, and every blocked hit charges it. Let go to charge forward and run foes over. Tap for wide cuts'},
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
const ST=['#6c7484','#9aa2b2','#c2c9d6','#e6ebf3'],GO=['#8a5a1a','#c88a24','#f0b83c','#ffe08a'],bw=z=>z<5?4:z<16?5:z<18?4:z<19?3:z<20?2:z<21?1:0;
const LION=['..M.M.M..','.MMMMMMM.','MMFFFFFMM','MFEFFFEFM','MFFEFEFFM','MMFFNFFMM','MFWNNNWFM','MMWKKKWMM','.MMKWKMM.','..MMMMM..'];
// the rim and the crest are parts of their own: cold gold, or lit up to a third, two thirds, all of it. The crest turns round when the blade is planted tip down, so that the lion always looks at the foe upright
const RIM=(P,h)=>{for(let z=4;z<=21;z++){const w=bw(z),lit=h&&z<=[0,9,15,99][h];for(const s of [-1,1])for(let y=Math.max(0,bw(z+1)+(z>=16?0:1));y<=w;y++)if(y===w||z>=16)P(0,s*y,z,lit?(h===3?'#ffffff':'#ffe98a'):s>0?GO[3]:GO[1],lit?1:0);}};
const CREST=(P,h)=>{for(const s of [-1,1])LION.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='.')return;const z=15-j,y=i-4,lit=h===3||h&&j>=[9,6,3][h],hi=c==='N'||c==='W'||c==='F'&&j>4;if(hi)P(s*2,y,z,GO[2],lit?1:0);
  P(s*(hi?3:2),y,z,c==='E'?(h===3?'#ffffff':'#2a1a10'):c==='K'?(lit?'#d8560c':'#4a1c10'):c==='M'?(lit?'#ffb430':(i+j)%2?GO[1]:GO[2]):c==='F'?(lit?'#fff0b0':GO[3]):c==='N'?(lit?'#ffd860':'#a8641c'):'#ffffff',lit||c==='E'&&h===3?1:0);}));};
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
 if(id==='bulwark'){for(let z=-8;z<=1;z++)P(0,0,z,z%2?'#3a4a86':'#28345f');cross(P,-9,GO[2],GO[3]);P(0,0,-10,'#ffe98a',1);
  for(let y=-6;y<=6;y++){const a=Math.abs(y);for(let x=-1;x<=1;x++)if(!(a>4&&x))P(x,y,a>4?3:2,y>0?GO[2]:GO[1]);if(a===6)P(0,y,4,GO[3]);if(a<3)for(let x=-1;x<=1;x++)P(x,y,3,GO[2]);}
  for(let z=4;z<=20;z++){const w=bw(z)-1;for(let y=-w;y<=w;y++){const x1=z>17||Math.abs(y)===w&&w>2?0:1;for(let x=-x1;x<=x1;x++)P(x,y,z,Math.abs(y)===2&&z<17?ST[2]:y>1?'#ffffff':y<-2?ST[2]:ST[3]);}}}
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
 if(id==='bulwark'){for(let h=0;h<4;h++){o['qg'+h]=P=>RIM(P,h);o['qc'+h]=P=>CREST(P,h);}
  // light licks off the edges when it is full
  for(let f=0;f<4;f++)o['qr'+f]=P=>{for(let z=5;z<=21;z++)for(const s of [-1,1]){const w=bw(z),H=Math.max(0,Math.round(1.4+1.7*Math.sin(z*2.3+f*1.57+s)));for(let i=1;i<=H;i++)P(0,s*(w+i),z+(i>1?1:0),i<2?'#ffffff':'#ffe070',1);}};}
 if(id==='titanaxe'){SUN.forEach((R,i)=>{o['qs'+i]=P=>{const r=Math.ceil(R);for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++){const d=Math.hypot(x,y,z);if(d>R||i<2&&Math.abs(x)>2)continue;const h=hx(x+9,y+9,z+i*5)%7;P(x,y,z+12,d>R-1&&h===0?'#ff8a2a':d>R-1&&h<3?'#ffc040':h<5?'#ffe880':'#ffffff',1);}};});
  // fire on the edge: tongues stand out of the rim, white at the root, red at the tips
  for(let f=0;f<6;f++)o['qf'+f]=P=>{for(let z=4;z<=20;z++){const e=edge(z),H=Math.max(0,Math.round(2.4+2.6*Math.sin(z*1.9+f*1.05)+1.6*Math.sin(z*.8-f*2.09)));for(let i=1;i<=H;i++){const t=i/(H+1);if(i===H&&(z+f)%3===0)continue;P(0,e-i,z+(i>2?(f+z)%3-1:0),t<.3?'#ffffff':t<.55?'#ffe070':t<.8?'#ff8a2a':'#d8360c',1);}}};}
 return o;};
/* how the moving parts stand. x = {k: how far open 0..3, or how big the sun is 0..3, t: time, fire: flames on the edge} */
const Z=[0,0,0],rig=(id,S,x)=>{const k=x.k||0,on=[1,1,1],off=[0,0,0];
 if(id==='shift'){const h=k<.35?0:k<2.35?1:2;for(let i=0;i<4;i++){const d=(i+1)*k*1.0+(k>.1?Math.sin(x.t*30+i*1.7)*.06*k:0);for(let j=0;j<3;j++)S('q'+j+i,Z,[0,0,d],j===h?on:off);}}
 else if(id==='bulwark'){const h=Math.max(0,Math.min(3,Math.floor(k+.05))),f=Math.floor(x.t*11)%4;for(let i=0;i<4;i++){const a=(x.turn||0)*Math.PI,q=10.5;S('qg'+i,Z,Z,i===h?on:off);S('qc'+i,[a,0,0],[0,q*Math.sin(a),q-q*Math.cos(a)],i===h?on:off);S('qr'+i,Z,Z,h===3&&i===f?on:off);}}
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
 // plain steel, and gold for the Bulwark
 [['xars','#ffffff','#dfe6f0','#aab4c6'],['xarg','#ffffff','#fff0b0','#ffc84a']].forEach(([id,a,b,c])=>C3(id,'way of the blade',2,P=>{for(let q=-140;q<=140;q++){const an=q/140*1.4,t=(q+140)/280;for(let r=23+Math.round((1-t)*3);r<=27;r++)if(!((t<.35||r<25)&&hx(q,r)%3))P(Math.sin(an)*r,0,Math.cos(an)*r,r>26?a:r>24?b:c,1);}}));
 // a blocked hit: a star of light on the blade
 for(const i of [0,1])C3('xblk'+i,'blocked hit',12,P=>{for(let k=0;k<12;k++){const an=k*.5236+i*.26,L=(k%2?6:11)-i*2;for(let r=i?4:0;r<=L;r++)P(Math.cos(an)*r,Math.sin(an)*r,0,r<L*.5?'#ffffff':r<L*.8?'#fff0a0':'#ffc040',1);}});
 // the light in front of the charging blade: two bows of light, at full strength the head of a lion
 [[9,7,0],[14,11,0],[18,14,1]].forEach(([w,h,two],i)=>C3('xlit'+i,'bow of light',h,P=>{for(const o of two?[0,-6]:[0])for(let x=-w;x<=w;x++)for(let y=0;y<=h*2;y++){const u=x/w,v=(y-h)/h,d=Math.hypot(u,v);if(d>1)continue;const rim=d>.8;if(!rim&&hx(x,y,o)%4)continue;const z=Math.round((1-d*d)*w*.55)+o;P(x,y,z,rim?'#ffffff':'#ffe070',1);if(rim)P(x,y,z-1,'#ffc040',1);}}));
 for(const f of [0,1])C3('xlion'+f,'lion of light',30,P=>{const cy=15;
  // mane: tongues of light all round, blown back
  for(let k=0;k<26;k++){const an=k/26*6.283,L=(k+f)%2?16:13,c=Math.cos(an),s=Math.sin(an);for(let r=7;r<=L;r++){const z=-Math.round((r-7)*.85),t=(r-7)/(L-7),w=t<.6?1:0;for(let a=-w;a<=w;a++)P(c*r-s*a,cy+s*r+c*a,z,t<.35?'#ffd860':t<.75?'#ffb430':'#ff8a1a',1);}}
  const E=(x0,y0,z0,rx,ry,rz,g)=>{for(let x=-Math.ceil(rx);x<=rx;x++)for(let y=-Math.ceil(ry);y<=ry;y++)for(let z=-Math.ceil(rz);z<=rz;z++)if((x/rx)**2+(y/ry)**2+(z/rz)**2<=1)P(x0+x,y0+y,z0+z,g(x,y,z),1);},face=(x,y,z)=>y>4?'#ffb430':z>4?'#ffe08a':Math.abs(x)>5?'#f09a20':'#ffc850';
  E(0,cy+2,0,8,8,6,face);for(const s of [-1,1]){E(s*7,cy+10,-2,2.6,2.6,1.6,()=>'#ffc040');E(s*2.4,cy-1,6,3,2.4,3.4,()=>'#fff0b0');}
  // brow, burning eyes, nose, roaring jaws with fangs
  for(const s of [-1,1]){for(let k=0;k<4;k++)P(s*(2+k),cy+5+(k>>1),6-(k>1?1:0),'#c86a10',1);for(const [a,b] of [[3,4],[4,4],[4,3]])P(s*a,cy+b-1,6,'#ffffff',1);P(s*3,cy+2,6,'#8a3a08',1);}
  for(let x=-1;x<=1;x++)for(let y=0;y<=1;y++)P(x,cy+1+y,9,'#8a3a08',1);for(let y=2;y<=5;y++)P(0,cy+1+y,7,'#ffffff',1);
  E(0,cy-5,2,4.6,3.2,4,()=>'#a8480c');E(0,cy-8-f,2,4.6,1.8,4.6,(x,y,z)=>y>0?'#c85a10':'#ffe9a0');for(const s of [-1,1]){for(let k=0;k<3;k++)P(s*3,cy-3-k,7,'#ffffff',1);for(let k=0;k<2;k++)P(s*2,cy-7-f+k,6,'#ffffff',1);}});
 for(const i of [0,1])C3('xstr'+i,'trail of light',2,P=>{for(const [x,l] of [[-6,5],[-3,6],[0,6],[3,6],[6,5]])for(let z=-l;z<=l;z++)if(!(i&&hx(x+9,z+9)%2))P(x,0,z,x?'#ffd860':'#ffffff',1);});};
const is=id=>list.some(w=>w.id===id);
return {list,is,base,mv,rig,fx,own:id=>is(id)&&id!=='colhammer',hx};
})();
