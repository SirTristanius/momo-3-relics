/* ---------- The old village: seven buildings, each a ruin and three levels, in the style of every world (models and their movement). What they do is the object VL in momo.js ----------
   The owner's answers: an old ruined village that is rebuilt one by one, the same progress in all seven villages; one person to find per world, only every third one brings something special
   (Hedda = weapon forge, Quill = shop, Falk = task lodge); every building has three levels and each one looks bigger.
   One voxel = one unit of the world, like the other houses. Front = +z. A building is written once as a plan (PLAN) with the materials of a style (ST); the weather of the world (snow, moss, crystals, sand, ash ...) is put on afterwards. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,cl=x=>x<0?0:x>1?1:x,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const pick=(C,x,y,z)=>C[hx(x,y,z)%C.length];
// the seven styles: wall pattern, colours, shape of the roof
const ST={
 meadow:{w:'timber',W:['#f4e6c4','#ecdcb4','#f8eed2'],B:['#7a4a26','#6a3e1e'],S:['#a8a2b0','#98929f','#b8b2c0'],R:['#d8483c','#c23c34','#e25c48'],r:'gable',T:['#ffd34e','#e8b434'],G:'#ffe08a',C:['#4a8ae0','#ffffff'],d:'#8a5426',f:'#5cbf4a'},
 mine:{w:'stone',W:['#6a6478','#5e586c','#767086'],B:['#8a5a30','#74481f'],S:['#4e485a','#443e50','#5a5468'],R:['#3e6a80','#345a70','#4a7a90'],r:'low',T:['#d89a3a','#b87a26'],G:'#ffb84d',C:['#c8762a','#f0d8a0'],d:'#6a4220',f:'#c46bff'},
 thorn:{w:'log',W:['#6a4c30','#5c4028','#785838'],B:['#4a3220','#3e2a1a'],S:['#5c6656','#50594a','#6a7464'],R:['#8a8a3a','#76782e','#9c9a48'],r:'thatch',T:['#d8a83c','#b88a2a'],G:'#b8ff6a',C:['#8a3a5a','#e8d8a8'],d:'#53381f',f:'#4f8f36'},
 crystal:{w:'stone',W:['#a89ac8','#9a8abc','#b8acd4'],B:['#5a4888','#4c3c78'],S:['#6e6290','#625684','#7c709e'],R:['#7a4ad0','#6a3cbc','#8c5ce0'],r:'spire',T:['#7ae8ff','#5ac8ee'],G:'#9af4ff',C:['#5ac8ee','#f4ecff'],d:'#4c3c78',f:'#c8a0ff'},
 dunes:{w:'block',W:['#e4c284','#dab676','#ecce94'],B:['#a8743c','#946230'],S:['#c89a5c','#bc8e50','#d4a86a'],R:['#2aa0a0','#208c90','#38b4b0'],r:'dome',T:['#ffd34e','#e8b02c'],G:'#ffd880',C:['#d84a3a','#fff0d0'],d:'#8a5426',f:'#5a9a3a'},
 frost:{w:'log',W:['#8a5e3a','#7a5030','#986a44'],B:['#5a3a24','#4c301c'],S:['#7a8498','#6c768a','#8892a6'],R:['#3a5a88','#304e7a','#466898'],r:'steep',T:['#e8f4ff','#c0dcf4'],G:'#ffd078',C:['#c83c3c','#f4f8ff'],d:'#5a3a24',f:'#2e5a46'},
 ember:{w:'iron',W:['#38333e','#2e2934','#443e4a'],B:['#1e1b22','#26222b'],S:['#4a4450','#403a46','#565060'],R:['#8a3e26','#76321e','#9c4c30'],r:'horn',T:['#d6a53c','#ab7c26'],G:'#ff9a2a',C:['#b8301e','#d6a53c'],d:'#241f28',f:'#ff7a22'},
 haunt:{w:'timber',W:['#8a7c94','#7c6e88','#988aa2'],B:['#3e303c','#32262f'],S:['#625c72','#565066','#706a80'],R:['#4e3a72','#433162','#5a4482'],r:'steep',T:['#d6a53c','#ab7c26'],G:'#ffb347',C:['#6a3ab0','#e8dcc8'],d:'#2e222c',f:'#7a5ab0'},
 sky:{w:'timber',W:['#f8f0da','#efe4c8','#fffaf0'],B:['#7e5432','#6b4c3a'],S:['#c2bcc8','#b2abb8','#dcd8de'],R:['#3e7cb0','#2e6090','#5a9ccc'],r:'gable',T:['#ecc054','#d09c38'],G:'#ffd27a',C:['#c0404a','#f8f0da'],d:'#624026',f:'#5cac40'}};
const NM={ruin:'ruin',1:'level 1',2:'level 2',3:'level 3'},TITLE={forge:'Weapon forge',shop:'Trading post',board:'Ranger lodge',mason:'Mason\'s house',herbs:'Herb house',music:'Music hall',inn:'The inn',bell:'Bell tower'};
const SITES=['forge','shop','board','mason','herbs','music','inn','bell'],BIG=new Set(['forge','shop','board']);
// ---------- tools ----------
function kit(A,st,site){const {V,put}=A,S=ST[st],B=BIG.has(site),R=B?[-18,0,-13,18,64,16]:[-13,0,-12,13,48,14],v=V(...R),P=[];
 const p=(x,y,z,c,g)=>{x=Math.round(x);y=Math.round(y);z=Math.round(z);if(x<R[0]||x>R[3]||y<0||y>R[4]||z<R[2]||z>R[5])return;const q=typeof c==='function'?c(x,y,z):Array.isArray(c)?pick(c,x,y,z):c;if(q!==undefined)put(v,x,y,z,q,g);},
  at=(x,y,z)=>x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?0:v.a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h],
  bx=(x0,y0,z0,x1,y1,z1,c,g)=>{for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)p(x,y,z,c,g);},
  stone=(x,y,z)=>{const r=y>>2,o=r%2*3,u=x+z+o;return y%4===3||((u%6)+6)%6===0?S.S[1]:pick(S.S,(u/6)|0,r,x>0?1:2);},
  gold=(x,y,z)=>S.T[hx(x,y,z)%5?0:1],wood=(x,y,z)=>S.B[(y+x*3+z)%4===0?1:0],
  // a wall voxel: u runs along the wall, L = its length, h = height inside the storey, H = height of the storey
  wm=(x,y,z,u,L,h,H)=>{const edge=u===0||u===L;
   if(S.w==='timber')return edge||h===0||h===H||u%8===0&&h>4||h===4?wood(x,y,z):h<4?stone(x,y,z):Math.abs((u%8)-(h-4))<.5&&u<8?wood(x,y,z):pick(S.W,x>>1,y>>1,z>>1);
   if(S.w==='log')return edge?S.B[h%3===2?1:0]:h%3===2?S.B[0]:pick(S.W,u>>2,h/3|0,L);
   if(S.w==='block')return h===H||h===H-2?(h===H?S.S[0]:u%4<2?S.C[0]:S.T[0]):h%4===3||(u+(h>>2)%2*4)%8===0?S.S[1]:pick(S.W,(u+(h>>2)%2*4)>>3,h>>2,L);
   if(S.w==='iron')return edge||h===0||h===H?(hx(x,y,z)%6?S.T[1]:S.T[0]):h%5===4?S.B[0]:(u+h*3)%17===0?S.S[2]:pick(S.W,u>>2,h>>2,L);
   return edge?stone(x,y,z):h===H?(u%3?S.B[0]:S.B[1]):h%4===3||(u+(h>>2)%2*3)%6===0?S.S[0]:pick(S.W,(u+(h>>2)%2*3)/6|0,h>>2,L);},
  // four walls
  walls=(x0,z0,x1,z1,y0,H)=>{for(let y=y0;y<=y0+H;y++){const h=y-y0;for(let x=x0;x<=x1;x++){p(x,y,z0,wm(x,y,z0,x-x0,x1-x0,h,H));p(x,y,z1,wm(x,y,z1,x-x0,x1-x0,h,H));}for(let z=z0;z<=z1;z++){p(x0,y,z,wm(x0,y,z,z-z0,z1-z0,h,H));p(x1,y,z,wm(x1,y,z,z-z0,z1-z0,h,H));}}
   bx(x0+1,y0,z0+1,x1-1,y0,z1-1,S.B);bx(x0+1,y0+H,z0+1,x1-1,y0+H,z1-1,S.B);if(S.w==='log')for(let h=0;h<H;h++)if(h%3!==2)for(const [x,z] of [[x0-1,z1],[x1+1,z1],[x0-1,z0],[x1+1,z0],[x0,z1+1],[x1,z1+1]])p(x,y0+h,z,S.W[1]);},
  tile=(x,y,z,k,u)=>k%3===2?S.R[1]:(u+(k%6<3?0:2))%4===0?S.R[1]:S.R[hx(u>>2,k/3|0)%3],
  // the roof over x0..x1, z0..z1 with its foot at y; the ridge runs along x
  roof=(x0,z0,x1,z1,y,o={})=>{const sh=o.r||S.r,hz=(z1-z0)/2,mz=(z0+z1)/2,hw=(x1-x0)/2,mx=(x0+x1)/2;
   if(sh==='dome'){bx(x0-1,y,z0-1,x1+1,y,z1+1,S.S);for(let x=x0-1;x<=x1+1;x++)for(const z of [z0-1,z1+1])if((x-x0+40)%4<2)bx(x,y+1,z,x,y+2,z,S.W);for(let z=z0-1;z<=z1+1;z++)for(const x of [x0-1,x1+1])if((z-z0+40)%4<2)bx(x,y+1,z,x,y+2,z,S.W);
    const r=Math.min(hw,hz)-1;for(let q=0;q<=r+1;q++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const e=(a*a+b*b)/(r*r)+q*q/((r+1)*(r+1));if(e<=1&&e>.62)p(mx+a,y+1+q,mz+b,(((Math.atan2(b,a)/PI*8+16)|0)%2)?S.R[0]:q%4===0?S.T[0]:S.R[2]);}
    bx(Math.round(mx),y+r+2,Math.round(mz),Math.round(mx),y+r+5,Math.round(mz),gold,1);return y+r+5;}
   if(sh==='spire'){const n=o.h||Math.round(Math.min(hw,hz)*2.1);for(let k=0;k<=n;k++){const t=1-k/n,a=(hw+1.4)*t,b=(hz+1.4)*t;for(let x=Math.round(mx-a);x<=mx+a;x++)for(let z=Math.round(mz-b);z<=mz+b;z++){const ex=Math.abs(x-mx)>a-1.3,ez=Math.abs(z-mz)>b-1.3;if(ex||ez||k===0)p(x,y+k,z,ex&&ez?S.T[0]:k%5===4?S.R[1]:pick(S.R,x>>2,k>>2,z>>2),ex&&ez&&k%2?1:0);}}
    for(let k=0;k<4;k++)p(mx,y+n+k,mz,k===3?'#ffffff':S.T[0],1);return y+n+4;}
   if(sh==='thatch'){const n=Math.round(hz*1.25);for(let k=0;k<=n;k++){const t=Math.sqrt(Math.max(0,1-(k/n)**1.7)),b=(hz+2.4)*t,a=hw+2-(k>n-3?k-n+3:0);for(let x=Math.round(mx-a);x<=mx+a;x++)for(let z=Math.round(mz-b);z<=mz+b;z++)if(Math.abs(z-mz)>b-2.4||Math.abs(x-mx)>a-1||k===n)p(x,y+k,z,(z*3+x)%5===0||k%4===3?S.R[1]:pick(S.R,x,k,z));}
    for(let x=Math.round(mx-hw-2);x<=mx+hw+2;x++)for(const s of [-1,1]){const z=mz+s*(hz+2.4);for(let q=0;q<=hx(x,s+3)%3;q++)p(x,y-q,z,S.R[hx(x,q)%3]);}bx(Math.round(mx-hw),y+n+1,Math.round(mz),Math.round(mx+hw),y+n+1,Math.round(mz),S.B);return y+n+1;}
   const sl=o.sl||(sh==='steep'?1.7:sh==='low'?.55:1),ov=2;let top=y;for(let z=Math.ceil(z0-ov);z<=z1+ov;z++){const d=hz+ov-Math.abs(z-mz),h=Math.round(d*sl);top=Math.max(top,y+h-2);for(let x=x0-ov;x<=x1+ov;x++){const e=x===x0-ov||x===x1+ov;for(let q=0;q<Math.max(2,Math.ceil(sl)+1);q++)p(x,y+h-2-q,z,e?(q?S.B[0]:S.T[sh==='horn'?0:1]):q?S.B[1]:tile(x,y,z,Math.round(d),x+40));}
    for(const x of [x0,x1])for(let q=y;q<y+h-3;q++)p(x,q,z,Math.abs(z-mz)<=hz?wm(x,q,z,z-z0,z1-z0,2+(q-y)%6,9):undefined);}
   for(let x=x0-ov;x<=x1+ov;x++)p(x,top+1,mz,sh==='horn'?S.T[0]:S.R[1]);
   if(sh==='horn')for(const s of [-1,1])for(let k=0;k<6;k++)for(const w of [0,1])p((s<0?x0-ov:x1+ov)+s*(k<3?k*.7:2),top+k+w,mz,k>4?'#fff0c0':S.T[0]);
   return top+1;},
  // door and windows in the front wall (z) or in a side wall
  door=(x,y,z,w=5,h=11)=>{for(let a=-1;a<=w;a++)for(let b=0;b<=h;b++){const f=a<0||a===w||b===h;p(x+a,y+b,z+(f?1:0),f?S.T[1]:a%2?S.d:A.mix(S.d,'#000000',.22));if(f)p(x+a,y+b,z,S.B[0]);}p(x+w-2,y+5,z+1,S.T[0],1);bx(x-1,y-1,z+1,x+w,y-1,z+2,S.S);},
  win=(x,y,z,w=3,h=4,s=1)=>{for(let a=-1;a<=w;a++)for(let b=-1;b<=h;b++){const f=a<0||a===w||b<0||b===h;p(x+a,y+b,z+(f?s:0),f?S.B[0]:(a===(w>>1)&&w>3)||b===(h>>1)&&h>4?S.B[1]:S.G,f?0:1);}for(let a=0;a<w;a++)p(x+a,y-1,z+s,S.T[1]);},
  winX=(x,y,z,w=3,h=4,s=1)=>{for(let a=-1;a<=w;a++)for(let b=-1;b<=h;b++){const f=a<0||a===w||b<0||b===h;p(x+(f?s:0),y+b,z+a,f?S.B[0]:S.G,f?0:1);}},
  post=(x,z,y0,y1)=>{bx(x,y0,z,x+1,y1,z+1,wood);bx(x-0,y1,z,x+1,y1,z+1,S.T);},
  chim=(x0,z0,x1,z1,y0,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)if(x===x0||x===x1||z===z0||z===z1||y<y1-1)p(x,y,z,stone);for(let x=x0-1;x<=x1+1;x++)for(let z=z0-1;z<=z1+1;z++)if(x<x0||x>x1||z<z0||z>z1)p(x,y1-1,z,S.S[2]);},
  crate=(x,y,z,s=4)=>bx(x,y,z,x+s-1,y+s-1,z+s-1,(a,b,c)=>{const e=(a===x||a===x+s-1)+(b===y||b===y+s-1)+(c===z||c===z+s-1);return e>1?S.B[1]:S.B[(a+b)%2]||S.B[0];}),
  barrel=(x,y,z,c)=>{for(let b=0;b<6;b++)for(let a=-2;a<=2;a++)for(let d=-2;d<=2;d++)if(a*a+d*d<=(b===0||b===5?4:5.2))p(x+a,y+b,z+d,b===1||b===4?S.S[1]:b===5&&a*a+d*d<3?(c||S.B[1]):(a+d+8)%2?S.B[0]:S.B[1]);},
  lamp=(x,y,z)=>{bx(x-1,y,z-1,x+1,y+2,z+1,S.G,1);p(x,y+3,z,S.B[1]);bx(x-1,y+3,z-1,x+1,y+3,z+1,S.B[1]);p(x,y-1,z,S.B[1]);},
  // sign on an iron arm: a part of its own that swings
  // (stands across the street side, so it hides neither door nor window)
  sign=(x,y,z,pic,C)=>{const q=V(-5,-9,-1,5,2,1);for(let a=-4;a<=4;a++)for(let b=-8;b<=-2;b++)put(q,a,b,0,Math.abs(a)===4||b===-8||b===-2?S.T[0]:S.B[0]);pic.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=C[r[i]];if(c)for(const k of [1,-1])put(q,k>0?i-(r.length>>1):(r.length>>1)-i,-3-j,k,c,/[*]/.test(r[i])?1:0);}});for(const a of [-3,3])for(let b=-1;b<2;b++)put(q,a,b,0,'#2a2630');bx(x,y+2,z-6,x,y+2,z+5,S.B[1]);p(x,y+2,z+5,S.T[0]);p(x,y+1,z-5,S.B[1]);p(x,y,z-6,S.B[1]);P.push(A.part('sg'+P.length,q,[0,0,0],-1,{noise:.03,at:[x,y,z],ry:PI/2}));},
  flag=(x,y,z,n,h,c)=>{for(let i=0;i<n;i++){const q=V(-1,-1,-1,3,h+1,1);for(let b=0;b<h;b++)for(let a=0;a<2;a++)if(!(i===n-1&&Math.abs(b-h/2)<h/4))put(q,a,b,0,b===0||b===h-1?S.T[0]:(c||S.C)[(b>>1)%2]);P.push(A.part('fl'+(i<10?'0':'')+i,q,[0,0,0],-1,{noise:0,at:[x+i*2,y,z]}));}},
  // fire in a hearth: four pictures; smoke: four pictures of rising puffs
  fire=(x,y,z,r,h,k='')=>{for(let f=0;f<4;f++){const q=V(-r-2,-1,-r-2,r+2,h+3,r+2);for(let i=0;i<5;i++){const a=i*1.26,x0=cs(a)*r*.5*(i?1:0),z0=sn(a)*r*.5*(i?1:0),H=h*(i?.55+.35*sn(i*2+f*1.6):1-.12*sn(f*1.57));for(let b=0;b<=H;b++){const t=b/H,w=(r*.62)*(1-t)**.7+.3,sx=sn(b*.6+f*1.57+i)*t*1.4;for(let c=-Math.ceil(w);c<=w;c++)for(let d=-Math.ceil(w);d<=w;d++)if(c*c+d*d<=w*w){const e=t+Math.hypot(c,d)/w*.25;put(q,Math.round(x0+c+sx),b,Math.round(z0+d),e<.22?'#ffffff':e<.45?'#fff0a0':e<.7?'#ffb43c':e<.92?'#ff7a1c':'#d83a10',1);}}}P.push(A.part('fi'+f+k,q,[0,0,0],-1,{noise:0,at:[x,y,z]}));}},
  smoke=(x,y,z,k='',C=['#d8d4dc','#c0bac6','#a8a2b0'])=>{for(let f=0;f<6;f++){const q=V(-7,0,-7,9,24,7);for(let i=0;i<4;i++){const h=((i+f/6)/4)%1,r=(1.1+h*2.8)*(h>.8?(1-h)/.2:1);if(r<.7)continue;const cx=sn(i*2+h*3)*h*2+h*4,cz=cs(i*1.7+h*2)*h*2;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)if(a*a+b*b+c*c<=r*r)put(q,Math.round(cx+a),Math.round(2+h*17+b),Math.round(cz+c),C[(hx(a,b,c+i)%2)+(h>.5?1:0)]);}P.push(A.part('sm'+f+k,q,[0,0,0],-1,{noise:.02,at:[x,y,z]}));}},
  cog=(x,y,z,r,n,ax)=>{const q=V(-r-3,-r-3,-1,r+3,r+3,1);for(let a=-r-2;a<=r+2;a++)for(let b=-r-2;b<=r+2;b++){const d=Math.hypot(a,b),t=((Math.atan2(b,a)/(2*PI/n))%1+1)%1;if(d>(t<.5?r+2:r))continue;if(d>r-2||d<2.2||Math.abs(a)<1||Math.abs(b)<1)for(let k=-1;k<=1;k++)put(q,a,b,k,d<1.2?S.T[0]:k?S.S[hx(a,b)%3]:S.T[1]);}P.push(A.part('cg'+P.length,q,[0,0,0],-1,{noise:.03,at:[x,y,z],ry:ax==='x'?PI/2:0}));};
 return {A,V,put,v,P,S,R,p,at,bx,stone,gold,wood,walls,roof,door,win,winX,post,chim,crate,barrel,lamp,sign,flag,fire,smoke,cog,st};}
const PIC={anvil:[['.......','#######','.#####.','..###..','.#####.'],{'#':'#d8dce8'}],coin:[['..***..','.*###*.','.*#*#*.','.*###*.','..***..'],{'*':'#ffd34e','#':'#c8962a'}],scroll:[['#######','#-----#','#--*--#','#-----#','#######'],{'#':'#e8d8b0','-':'#fff6dc','*':'#d83a3a'}],mug:[['.www...','.####..','.####.#','.####.#','.####..'],{'w':'#ffffff','#':'#e8a83a'}],leaf:[['...#...','..###..','.##-##.','..#-#..','...-...'],{'#':'#6fd05a','-':'#3a8a3a'}],note:[['..####.','..#..#.','..#..#.','.##.##.','.##.##.'],{'#':'#ffffff'}],hammer:[['.#####.','.#####.','...-...','...-...','...-...'],{'#':'#c8ccd8','-':'#a86a34'}]};
// ---------- the plans ----------
const PLAN={
 forge(K,L){const {bx,walls,roof,door,win,winX,post,chim,p,S,stone,fire,smoke,sign,cog,crate,barrel,lamp,gold,flag}=K;bx(-15,0,-11,15,0,9,stone);
  const H=L>1?19:11;walls(-14,-10,-2,3,1,H);if(L>1){bx(-15,11,-11,-1,12,4,S.B);win(-12,14,3,3,4);win(-7,14,3,3,4);}door(-11,1,3,5,9);if(L<2)win(-5,5,3,2,3);winX(-14,5,-6,4,4,-1);const t=roof(-14,-10,-2,3,H+2);
  // the open bay with the great hearth
  chim(3,-10,12,-3,1,L>2?26:L>1?20:15);bx(5,2,-3,10,8,-3,'#1c1418');bx(4,9,-2,11,9,-2,S.T);bx(5,1,-4,10,2,-2,S.S);for(const x of [4,11])bx(x,1,-2,x,9,-2,S.S[2]);bx(5,3,-4,10,3,-4,['#ff7a1c','#ffb43c'],1);fire(7.5,3,-3,3,L>1?8:6);
  chim(5,-9,10,-5,L>2?26:L>1?20:15,L>2?44:L>1?31:22);smoke(7,L>2?44:L>1?31:22,-7);if(L>2){bx(4,35,-10,11,36,-4,S.T);bx(4,26,-11,11,27,-3,S.T);for(const x of [6,9])bx(x,30,-4,x,32,-4,S.G,1);fire(7.5,42,-7,3,7,'b');}
  for(const [x,z] of [[13,7],[1,7]])post(x,z,1,L>1?14:12);{const y=L>1?15:13;for(let z=-4;z<=9;z++)for(let x=0;x<=15;x++)p(x,y+Math.round((5-z)*.22),z,z===9||x===0||x===15?S.T[1]:(x%4===0)||z%3===0?S.R[1]:S.R[hx(x>>2,z>>1)%3]);}
  // anvil on its block, water trough, weapons
  bx(5,1,5,8,3,7,S.B);bx(4,4,5,9,4,7,'#5a5f72');bx(5,5,5,8,5,7,'#4a4e60');bx(3,6,5,10,7,7,'#8a90a4');p(2,7,6,'#aab0c4');bx(6,8,6,8,8,6,['#ffb43c','#ff7a1c'],1);
  if(L>1){bx(11,1,2,14,3,6,S.B);bx(12,3,3,13,3,5,'#5ac8ff');for(let k=0;k<4;k++){const z=-9+k*2;bx(15,3,z,15,10,z,k%2?'#c8ccd8':S.B[0]);p(15,11,z,S.T[0],1);p(15,5,z,S.T[0]);}barrel(-12,1,7);}
  if(L>2){cog(-15.5,13,-4,6,10,'x');cog(-15.5,22,-7,4,8,'x');bx(-15,12,-5,-14,14,-3,S.S);if(S.r!=='dome'&&S.r!=='spire')roof(-10,-6,-6,-2,t-1,{r:'spire',h:9});lamp(1,11,9);lamp(14,11,9);barrel(-7,1,7);}
  sign(-15,L>1?15:11,8,...PIC.anvil);},
 shop(K,L){const {bx,walls,roof,door,win,winX,post,p,S,stone,smoke,sign,crate,barrel,lamp,flag,chim}=K;bx(-14,0,-10,14,0,10,stone);
  walls(-11,-9,9,1,1,11);door(4,1,1,4,9);bx(-9,5,1,0,9,1,S.G,1);bx(-10,4,2,1,4,2,S.B);
  // the counter under its striped awning
  bx(-11,1,5,1,4,6,(x,y,z)=>y===4?S.T[1]:(x+40)%4<2?S.B[0]:S.B[1]);for(const x of [-12,2])bx(x,1,7,x,11,7,S.B);for(let x=-13;x<=3;x++)for(let z=1;z<=9;z++){const y=13-Math.round((z-1)*.35);p(x,y,z,S.C[((x+40)>>1)%2]);if(z===9)p(x,y-1,z,(x+40)%4<2?S.C[0]:undefined);}
  for(const [x,c] of [[-10,'#ff5a5a'],[-8,'#ffd34e'],[-6,'#6fd05a'],[-3,'#5ac8ff'],[-1,'#c46bff']]){bx(x,5,5,x+1,6,6,c,x===-3||x===-1?1:0);}
  crate(5,1,6,5);crate(6,6,7,3);barrel(12,1,4,'#6fd05a');
  if(L===1){roof(-11,-9,9,1,13);}
  else{bx(-13,12,-10,11,13,3,S.B);walls(-12,-9,10,2,13,10);for(const x of [-9,-2,5])win(x,17,2,3,4);winX(-12,17,-5,3,4,-1);bx(-10,14,3,8,14,6,S.B);for(let x=-10;x<=8;x+=3)bx(x,15,6,x,17,6,S.T);bx(-10,18,6,8,18,6,S.T);for(const x of [-10,8])bx(x,2,6,x,13,6,S.B);const t=roof(-12,-9,10,2,25);chim(-9,-7,-6,-4,24,L>2?t+3:t+1);smoke(-8,L>2?t+3:t+1,-6);lamp(-12,8,8);lamp(3,8,8);barrel(12,1,-2,'#ff9a4a');}
  if(L>2){// the round corner tower with its flag
   for(let y=1;y<=34;y++)for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++){const d=Math.hypot(a,b);if(d<=5.6&&d>4.2)p(11+a,y,-5+b,y%12===0||y===34?S.T[0]:stone);}for(const y of [16,27])for(const [a,b] of [[0,5],[5,0],[-1,5],[5,1]])bx(11+a,y,-5+b,11+a,y+3,-5+b,S.G,1);
   for(let k=0;k<=15;k++){const r=6.8*(1-k/15);for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const d=Math.hypot(a,b);if(d<=r&&(d>r-1.6||!k))p(11+a,35+k,-5+b,k%4===3?S.R[1]:pick(S.R,a>>1,k>>1,b>>1));}}bx(11,50,-5,11,60,-5,S.T);flag(12,54,-5,4,6);crate(12,1,6,3);bx(-13,1,8,-10,2,10,S.B);for(let k=0;k<5;k++)p(-12+k%3,3,8+(k>>1),['#ff5a5a','#ffd34e'][k%2]);}
  sign(10,L>1?20:12,L>1?8:7,...PIC.coin);},
 board(K,L){const {bx,walls,roof,door,win,winX,post,p,S,stone,smoke,sign,crate,barrel,lamp,flag,chim,fire}=K;bx(-15,0,-10,1,0,6,stone);bx(2,0,-10,15,0,8,(x,y,z)=>hx(x,z)%3?S.S[0]:S.S[2]);
  walls(-14,-9,-1,3,1,L>2?19:11);door(-6,1,3,4,9);win(-12,5,3,3,4);if(L>2){bx(-15,12,-10,0,13,4,S.B);win(-12,15,3,3,4);win(-6,15,3,3,4);}const t=roof(-14,-9,-1,3,L>2?21:13);chim(-12,-7,-9,-4,L>2?20:12,t+2);smoke(-11,t+2,-6);
  // the notice board with the tasks
  for(const x of [3,13])bx(x,1,6,x+1,14,7,S.B);bx(2,4,6,15,12,6,(x,y)=>(x+y)%5?S.B[0]:S.B[1]);bx(1,13,5,16,14,8,S.R);bx(2,15,6,15,15,7,S.R[1]);[[4,8,3,3],[8,9,2,3],[11,8,3,3],[4,5,2,2],[7,5,3,3],[11,5,2,2]].forEach(([x,y,w,h],i)=>{if(L===1&&i>2)return;bx(x,y,7,x+w-1,y+h-1,7,i%2?'#fff6dc':'#f0dfb4');bx(x,y+h-1,8,x,y+h-1,8,['#d83a3a','#3a8ad8','#ffd34e'][i%3],1);p(x+1,y+1,8,'#8a7a5a');});
  // camp fire
  if(L<3){for(let k=0;k<7;k++){const a=k*.9;bx(Math.round(8+cs(a)*3),1,Math.round(-4+sn(a)*3),Math.round(8+cs(a)*3)+1,2,Math.round(-4+sn(a)*3)+1,S.S);}}
  if(L===1)fire(8.5,1,-3.5,2.4,6);
  if(L>1){const H=L>2?38:21,x0=3,z0=-10,x1=13,z1=-1;for(const [x,z] of [[x0,z0],[x1,z0],[x0,z1],[x1,z1]])bx(x,1,z,x+1,H,z+1,S.B);for(let y=2;y<H-2;y++){const u=y%10,q=Math.round(u);for(const z of [z1+1])p(x0+1+q,y,z,S.B[1]);p(x1-q,y,z1+1,S.B[1]);p(x0-0,y,z0+1+Math.round(u*.8),S.B[1]);}for(let y=10;y<H;y+=10){bx(x0,y,z0,x1+1,y,z0,S.B);bx(x0,y,z1+1,x1+1,y,z1+1,S.B);bx(x0,y,z0,x0,y,z1+1,S.B);bx(x1+1,y,z0,x1+1,y,z1+1,S.B);}
   bx(x0-1,H,z0-1,x1+2,H+1,z1+2,(x,y,z)=>y===H?S.T[1]:(x%3?S.B[0]:S.B[1]));for(let x=x0-1;x<=x1+2;x++)for(const z of [z0-1,z1+2]){p(x,H+5,z,S.T[0]);if((x-x0+1)%4===0)bx(x,H+2,z,x,H+4,z,S.B);}for(let z=z0-1;z<=z1+2;z++)for(const x of [x0-1,x1+2]){p(x,H+5,z,S.T[0]);if((z-z0+1)%4===0)bx(x,H+2,z,x,H+4,z,S.B);}
   for(let y=1;y<H;y++)for(const x of [8,11])p(x,y,z1+3,S.B[0]);for(let y=2;y<H;y+=2)bx(8,y,z1+3,11,y,z1+3,S.T[1]);
   for(const [x,z] of [[x0,z0],[x1+1,z0],[x0,z1+1],[x1+1,z1+1]])bx(x,H+2,z,x,H+12,z,S.B);
   if(L===2)roof(x0,z0,x1+1,z1+1,H+13,{r:S.r==='dome'?'low':S.r==='spire'?'low':S.r,sl:.6});else{for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a*a+b*b<11)bx(8+a,H+2,-5+b,8+a,H+(a*a+b*b>5?5:3),-5+b,a*a+b*b>5?S.T[0]:'#3a1a10');fire(8.5,H+4,-5,3,9);for(const x of [x0,x1+1])lamp(x,H+13,z1+1);bx(x0,H+6,z0,x0,H+20,z0,S.B);flag(x0+1,H+13,z0,5,7);bx(-1,15,-6,3,15,-3,S.B);for(const z of [-6,-3])bx(-1,16,z,3,18,z,S.T);
    for(const [i,x] of [[0,x0+2],[1,x1-2]])for(let y=H-12;y<H;y++)for(let a=0;a<3;a++)if(y>H-12+(a===1?0:1))p(x+a,y,z1+2,(y+i)%6<1?S.T[0]:S.C[0]);}
   crate(-13,1,5,3);barrel(-9,1,7);}
  sign(-15,L>2?17:11,8,...PIC.scroll);},
 mason(K,L){const {bx,walls,roof,door,win,winX,p,S,stone,smoke,sign,crate,chim,cog,V,put,P,A,lamp}=K;bx(-11,0,-9,10,0,9,stone);const H=L>1?17:10;walls(-9,-8,L>1?3:5,3,1,H);for(let y=1;y<=H;y+=1)for(const x of [-9,L>1?3:5])for(const z of [3])p(x+(y%4<2?(x<0?-1:1):0),y,z+1,S.S[y%3]);
  door(-6,1,3,5,8);win(1-(L>1?1:0),4,3,2,3);if(L>1){bx(-10,10,-9,4,10,4,S.T);win(-7,12,3,3,3);win(-2,12,3,3,3);}const t=roof(-9,-8,L>1?3:5,3,H+2,{sl:S.r==='steep'?1.2:0});if(L>1){chim(-7,-6,-4,-3,H,t+2);smoke(-6,t+2,-5);}
  // cut stones and the crane
  const b=(x,y,z)=>bx(x,y,z,x+3,y+2,z+2,(a,c,d)=>a===x||c===y+2?S.S[2]:S.S[0]);b(6,1,3);b(6,1,6);if(L>1){b(6,4,4);b(2,1,7);}if(L>2){b(6,1,-3);b(6,1,-7);b(6,4,-5);
   bx(8,1,0,9,25,1,S.B);bx(1,25,0,10,26,1,S.B);for(let k=0;k<5;k++){p(7-k,24-k*0+0,0,S.B[1]);p(8-k,20+k,0,S.B[1]);}bx(8,27,0,9,28,1,S.T);const q=V(-3,-14,-3,3,1,3);for(let y=-9;y<=0;y++)put(q,0,y,0,'#c8b890');for(let x=-2;x<=2;x++)for(let y=-13;y<=-10;y++)for(let z=-2;z<=2;z++)put(q,x,y,z,y===-10||x===-2?S.S[2]:S.S[0]);P.push(A.part('sg9',q,[0,0,0],-1,{noise:.04,at:[2,25,.5]}));}
  sign(-10,L>1?15:10,8,...PIC.hammer);},
 herbs(K,L){const {bx,walls,roof,door,win,winX,p,S,stone,smoke,sign,barrel,chim,lamp}=K;bx(-10,0,-9,2,0,5,stone);bx(3,0,-9,11,0,10,(x,y,z)=>hx(x,z)%4?'#6a4a30':'#5a3e28');walls(-9,-8,1,3,1,10);door(-7,1,3,4,8);win(-2,4,3,2,3);
  const FC=['#ff5a7a','#ffd34e','#c46bff','#ffffff','#5ac8ff','#ff9a4a'];for(let r=0;r<(L>1?5:4);r++)for(let k=0;k<4;k++){const z=9-r*3,x=4+k*2;if(L>1&&z<2)continue;bx(3,1,z-1,11,1,z-1,S.B);bx(x,1,z,x,2+(r+k)%2,z,'#4f9a3a');p(x,3+(r+k)%2,z,FC[(r*2+k)%6],r===1?1:0);}
  let t=roof(-9,-8,1,3,12,{sl:S.r==='steep'?1.4:0});chim(-7,-6,-5,-4,11,t+2);smoke(-6,t+2,-5,'',['#d8f0c8','#b8e0a8','#98c888']);
  if(L>1){// the glass house
   for(let y=1;y<=9;y++)for(let x=3;x<=11;x++)for(let z=-9;z<=0;z++){const e=(x===3||x===11)+(z===-9||z===0);if(!e)continue;const f=e>1||y===1||y===9||(x+1)%4===0&&(z===0||z===-9)||z%3===0&&(x===3||x===11);p(x,y,z,f?'#f4f0e8':'#a8e8f0',f?0:1);}for(let k=0;k<=4;k++)for(let z=-9;z<=0;z++)for(const x of [3+k,11-k])p(x,10+k,z,z%3===0||k===4?'#f4f0e8':'#c8f4f8',z%3===0?0:1);bx(6,1,0,8,7,0,'#f4f0e8');bx(7,1,1,7,6,1,'#5a9a4a');}
  if(L>2){// a flowering tree grows through the roof
   const G=[S.f,A(S.f,.2),A(S.f,-.18)];function A(c,k){return K.A.mix(c,k>0?'#ffffff':'#000000',Math.abs(k));}bx(-4,t-4,-4,-3,t+5,-3,S.B);for(const [x,y,z,r] of [[-4,t+8,-3,5.4],[-8,t+6,-2,3.6],[1,t+6,-4,3.8],[-3,t+11,-4,3.6]])for(let a=-6;a<=6;a++)for(let b=-5;b<=5;b++)for(let c=-6;c<=6;c++){const d=Math.hypot(a,b*1.2,c)+hx(x+a,b,c)%3*.35;if(d<=r)p(x+a,y+b,z+c,d>r-1.2&&hx(a,b,c)%7===0?FC[hx(a,c)%3]:G[b>1?1:b<-1?2:0],d>r-1.2&&hx(a,b,c)%7===0?1:0);}lamp(-9,9,6);bx(-9,13,4,-9,13,6,S.B);barrel(1,1,6,'#5ac8ff');}
  sign(-10,L>2?14:11,8,...PIC.leaf);},
 music(K,L){const {bx,walls,roof,p,S,stone,sign,lamp,V,put,P,A,flag,win,door}=K;const N=L>2?10:9;for(let a=-N;a<=N;a++)for(let b=-N;b<=N;b++)if(a*a+b*b<=N*N+4){bx(a,0,b,a,0,b,stone);if(a*a+b*b<=(N-1.5)**2)bx(a,1,b,a,2,b,(x,y,z)=>y===2?(((x+40)>>1)%2?S.B[0]:A.mix(S.B[0],'#ffffff',.14)):S.T[1]);}
  const H=L>2?19:L>1?16:12;for(let k=0;k<8;k++){const a=k*PI/4+PI/8,x=Math.round(cs(a)*(N-2)),z=Math.round(sn(a)*(N-2));bx(x,3,z,x+(L>2?1:0),H,z,S.w==='timber'?'#ffffff':S.S[2]);p(x,3,z,S.T[0]);p(x,H-1,z,S.T[0]);}
  const Q=L>2?15:L>1?12:9;for(let k=0;k<=Q;k++){const u=k/Q,r=(N+1.4)*(S.r==='dome'||S.r==='thatch'?Math.sqrt(1-u*u*.97):(1-u)**(S.r==='spire'||S.r==='steep'?.85:1.25)+.04);for(let a=-13;a<=13;a++)for(let b=-13;b<=13;b++){const d=Math.hypot(a,b);if(d<=r&&(d>r-1.7||k===0)){const sec=((Math.atan2(b,a)/PI*8+16)|0)%2;p(a,H+1+k,b,k===0?S.T[0]:sec?S.R[0]:L>1&&S.w!=='iron'?S.C[1]:S.R[2]);}}}
  // the bell hangs from the roof and swings
  {const q=V(-5,-10,-5,5,1,5);for(let y=-9;y<=0;y++){const r=y===-9?4.4:y>-2?1.4:2.2+(-y-2)*.26;for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const d=Math.hypot(a,b);if(d<=r&&(d>r-1.4||y>-3))put(q,a,y,b,y===-8?S.T[1]:S.T[0]);}}put(q,0,-10,0,'#5a4a3a');if(L>1)P.push(A.part('sg9',q,[0,0,0],-1,{noise:.03,at:[0,H+1,0]}));}
  // drums, harp, organ pipes
  bx(-5,3,1,-2,6,4,(x,y)=>y===6?'#fff6e0':(x+y)%2?S.C[0]:S.T[0]);bx(3,3,2,5,3,4,S.B);for(let k=0;k<7;k++){p(3,4+k,3,S.T[0]);p(4+(k>>1),10-(k>>2),3,S.T[0]);if(k===1||k===3)bx(4+k,4,3,4+k,9-(k>>1),3,'#fff6c0');}
  if(L>1)for(let k=0;k<5;k++){const h=[6,9,11,9,6][k];bx(-4+k*2,3,-5,-4+k*2,3+h,-5,S.T[0]);p(-4+k*2,5,-4,'#1c1418');}
  if(L>2){for(let k=0;k<4;k++){const a=k*PI/2+PI/4;lamp(Math.round(cs(a)*8),H-5,Math.round(sn(a)*8));}bx(0,H+Q,0,0,H+Q+7,0,S.T);flag(1,H+Q+3,0,4,5);}
  if(L>0){for(let k=0;k<3;k++){const q=V(-2,-1,-1,3,6,1),n=[[0,0],[1,0],[0,1],[1,1],[1,2],[1,3],[1,4],[1,5],[2,5],[2,4]];for(const [a,b] of n)put(q,a,b,0,k%2?S.T[0]:'#ffffff',1);P.push(A.part('nt'+k,q,[0,0,0],-1,{noise:0,at:[-4+k*4,H-4,4]}));}}},
 inn(K,L){const {bx,walls,roof,door,win,winX,p,S,stone,smoke,sign,barrel,crate,chim,lamp,fire}=K;bx(-10,0,-9,11,0,9,stone);const H=L>1?18:10;walls(-9,-8,L>1?6:3,3,1,H);door(-7,1,3,5,8);win(1,4,3,L>1?3:2,3);
  if(L>1){bx(-10,10,-9,7,11,5,S.B);walls(-9,-8,6,4,11,7);for(const x of [-7,-2,3])win(x,13,4,2,3);}const t=roof(-9,-8,L>1?6:3,L>1?4:3,H+2,{sl:S.r==='steep'?1.2:0});
  // the bread oven outside
  for(let y=1;y<=(L>1?7:6);y++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){const r=4.3*Math.sqrt(Math.max(0,1-(y/8)**2));if(Math.hypot(a,b)<=r)p(7+a*(L>1?.8:1),y,(L>1?7:0)+b*(L>1?.8:1),stone);}const oz=L>1?10:4;bx(6,2,oz,8,4,oz,'#1c1418');bx(6,2,oz,8,2,oz,['#ff7a1c','#ffb43c'],1);
  chim(L>1?-7:6,-6,L>1?-4:8,-3,L>1?H:5,L>1?t+3:13);smoke(L>1?-6:7,L>1?t+3:13,-5);
  bx(-9,1,6,-3,3,7,(x,y)=>y===3?S.B[0]:x===-9||x===-3?S.B[1]:undefined);p(-7,4,6,'#ffd34e',1);p(-5,4,7,'#e8a83a');barrel(L>1?0:-1,1,7);
  if(L>2){for(const x of [-6,2]){walls(x,1,x+4,6,H+1,5);bx(x+1,H+2,6,x+3,H+5,6,S.G,1);for(let k=0;k<4;k++)bx(x-1+k,H+6+k,0,x+5-k,H+6+k,7,k===3?S.T[0]:S.R);}for(let k=0;k<4;k++)lamp(-7+k*5,8,8);bx(-10,12,8,8,12,8,S.B);for(const x of [-10,8])bx(x,1,8,x,12,8,S.B);crate(9,1,-6,3);barrel(10,1,-1);}
  sign(L>1?-11:-10,L>1?17:10,L>1?9:8,...PIC.mug);},
 // person 8 (owner: old bell ringer, a small tower with a bell): stands in the middle of the lane, so it is narrow
 bell(K,L){const {bx,walls,roof,door,win,winX,p,S,stone,lamp,V,put,P,A,flag}=K,E=L>1?5:4;bx(-6,0,-6,6,0,6,stone);bx(-6,1,-6,6,1,6,(x,y,z)=>Math.abs(x)<6&&Math.abs(z)<6?undefined:(x+z+40)%3?undefined:S.S[2]);
  let y=1;if(L>1){walls(-5,-5,5,5,1,L>2?12:9);door(-2,1,5,4,8);winX(-5,5,-1,2,3,-1);winX(5,5,-1,2,3,1);y=L>2?14:11;bx(-6,y-1,-6,6,y-1,6,S.B);}if(L>2){walls(-4,-4,4,4,14,10);win(-1,18,4,3,4);winX(-4,18,-1,3,4,-1);winX(4,18,-1,3,4,1);y=25;bx(-6,y-1,-6,6,y-1,6,S.T);}
  const H=L===2?16:L>2?13:15,T=y+H,W=L>2?5:E;for(const x of [-W,W-1])for(const z of [-W,W-1])bx(x,y,z,x+1,T,z+1,(a,b,c)=>b===T||b===y?S.T[0]:S.B[(a+b+c+40)%5===0?1:0]);for(const q of [-W,W]){bx(-W,T-1,q,W,T,q,S.B);bx(q,T-1,-W,q,T,W,S.B);if(L>1)for(let e=-W;e<=W;e++){p(e,y+3,q,S.T[1]);p(q,y+3,e,S.T[1]);if(e%2)bx(e,y,q,e,y+2,q,S.B),bx(q,y,e,q,y+2,e,S.B);}}
  for(let k=0;k<4;k++)for(const s of [-1,1]){p(s*(W-1-k),T-2-(3-k),-W,S.B[1]);p(s*(W-1-k),T-2-(3-k),W,S.B[1]);}bx(-W,T-1,0,W,T-1,0,S.B[1]);
  const t=roof(-W,-W,W,W,T+1,L>2?{r:S.r==='dome'?'dome':'spire',h:11}:{r:S.r==='dome'||S.r==='spire'?'low':S.r,sl:.75});
  // the bell: small and cracked at first, then a great one that shines
  {const M=[0,.72,.95,1.12][L],h=Math.round(9*M),q=V(-7,-h-3,-7,7,2,7);for(let b=-h;b<=0;b++){const u=-b/h,w=(u>.93?5.2:u<.2?1.6:2.2+u*2.4)*M;for(let a=-7;a<=7;a++)for(let c=-7;c<=7;c++){const d=Math.hypot(a,c);if(d<=w&&(d>w-1.5||b>-3)){if(L===1&&a===1&&c>0&&b<-h+4)continue;put(q,a,b,c,b===-h?'#7a5618':b===-h+3||b===-2?'#7a5618':d>w-1.5&&a<0?'#f6dc8c':L===1?'#ab7c26':'#d6a53c',L>2&&(b===-h+3)?1:0);}}}for(let b=0;b<2;b++)put(q,0,b,0,'#3a3544');for(let b=-h-2;b<-h+3;b++)put(q,0,b,0,b<-h?'#837c90':'#544e60');P.push(A.part('sg9',q,[0,0,0],-1,{noise:.03,at:[0,T-(L>2?1:4),0]}));if(L<3)bx(0,T-3,0,0,T-2,0,'#3a3544');}
  if(L>1){for(const x of [-6,6])lamp(x,L>2?16:12,6);for(let k=0;k<(L>2?18:9);k++)p(3,y+2-k,3,k%2?'#c8b890':'#a89868');}if(L>2){bx(0,Math.min(47,t),0,0,Math.min(48,t+3),0,S.T);}else p(0,t+1,0,S.T[0],1);}};
// ---------- weather of the world, ruins ----------
function weather(K,o={}){const {v,p,at,S,R,st}=K,top=[];for(let x=R[0];x<=R[3];x++)for(let z=R[2];z<=R[5];z++)for(let y=R[4]-1;y>0;y--)if(at(x,y,z)&&!at(x,y+1,z)){let open=1;for(let q=y+2;q<=Math.min(R[4],y+16);q++)if(at(x,q,z)){open=0;break;}if(open)top.push([x,y,z]);}
 const base=[];for(let x=R[0]+1;x<R[3];x++)for(let z=R[2]+1;z<R[5];z++)if(!at(x,1,z)&&!at(x,2,z)&&(at(x+1,2,z)||at(x-1,2,z)||at(x,2,z+1)||at(x,2,z-1)))base.push([x,z]);
 if(st==='frost'){for(const [x,y,z] of top){if((at(x,y,z)>>24)&1)continue;p(x,y+1,z,hx(x,z)%5?'#f4f8ff':'#dce8f6');if(y>6&&!at(x,y-1,z)&&!at(x,y-3,z)&&hx(x,z,3)%3===0)for(let q=1;q<=1+hx(x,z)%4;q++)p(x,y-q,z,'#bfe8ff',1);}for(const [x,z] of base)p(x,1,z,'#f4f8ff');}
 else if(st==='thorn'){for(const [x,y,z] of top)if(sn(x*.4)+cs(z*.5+x*.2)>.7&&y>5)p(x,y,z,['#4f8f36','#5fa844','#3f7a2e'][hx(x,z)%3]);for(const [x,y,z] of top)if(y>8&&hx(x,z,5)%9===0&&!at(x,y-3,z))for(let q=1;q<=2+hx(x,z)%6;q++)p(x,y-q,z,q%3?'#4f8f36':'#6fb84a');for(const [x,z] of base)if(hx(x,z)%3===0)p(x,1,z,'#5fa844');}
 else if(st==='haunt'){for(const [x,y,z] of top)if(sn(x*.4)+cs(z*.5+x*.2)>1.05&&y>5)p(x,y,z,['#5f724c','#45543c','#80945e'][hx(x,z)%3]);for(const [x,y,z] of top)if(y>8&&hx(x,z,5)%11===0&&!at(x,y-3,z))for(let q=1;q<=2+hx(x,z)%6;q++)p(x,y-q,z,q%3?'#5f724c':'#80945e');for(const [x,z] of base)if(hx(x,z)%7===0){p(x,1,z,'#e4dccc');p(x,2,z,'#c890ff',1);}}
 else if(st==='meadow'){for(const [x,z] of base){const h=hx(x,z)%6;if(h<3)p(x,1,z,'#5cbf4a');if(h===0)p(x,2,z,['#ff8ab0','#ffd34e','#ffffff'][hx(x,z,2)%3]);}for(let x=R[0]+2;x<R[3]-1;x++)for(let y=2;y<13;y++)for(let z=R[2]+2;z<R[5]-1;z++)if(x<R[0]+8&&at(x,y,z)&&!at(x-1,y,z)&&hx(x,y>>1,z>>1)%5===0&&y<4+hx(z>>1,3)%9)p(x-1,y,z,hx(x,y,z)%6?'#4f9a3a':'#ff8ab0');}
 else if(st==='mine'){for(const [x,z] of base)if(hx(x,z)%7===0){p(x,1,z,'#e8dcc8');p(x,2,z,'#c46bff',1);p(x+1,2,z,'#8a4ad0',1);}for(const [x,y,z] of top)if(hx(x,z)%23===0)p(x,y,z,'#8a8498');}
 else if(st==='crystal'){for(const [x,y,z] of top)if(hx(x,z,1)%61===0&&y>8){for(let q=1;q<=3;q++)p(x,y+q,z,q===3?'#ffffff':'#9af4ff',1);p(x+1,y+1,z,'#c8a0ff',1);}for(const [x,z] of base)if(hx(x,z)%9===0)for(let q=1;q<=2+hx(x,z)%3;q++)p(x,q,z,q>2?'#ffffff':hx(x,z)%2?'#c8a0ff':'#7ae8ff',1);}
 else if(st==='dunes'){for(const [x,z] of base)if(hx(x,z)%3)p(x,1,z,hx(x,z)%2?'#f0d894':'#e4c884');for(const [x,y,z] of top)if(hx(x>>1,z>>1)%9===0&&y<30)p(x,y+1,z,'#f0d894');}
 else if(st==='ember'){for(const [x,y,z] of top)if(sn(x*.5+z*.3)>.75)p(x,y,z,['#6a6468','#5a5458'][hx(x,z)%2]);for(let x=R[0]+1;x<R[3];x++)for(let y=1;y<16;y++)for(let z=R[2]+1;z<R[5];z++)if(at(x,y,z)&&(x*2+y*3+z*5)%29===0&&hx(x>>1,y>>1,z>>1)%3===0&&!((at(x,y,z)>>24)&1))p(x,y,z,'#ff7a22',1);}}
function ruin(K,site){const {v,at,S,R,p,put,bx,P,stone}=K;P.length=0;const n=(x,z)=>sn(x*.42+site.length)*2.4+cs(z*.5+x*.13)*2.2+hx(x>>1,z>>1,7)%4,tall=BIG.has(site)?[-13,-9]:[-8,-7],lim=(x,z)=>{const d=Math.hypot(x-tall[0],z-tall[1]);return 3.4+n(x,z)*.75+Math.max(0,(BIG.has(site)?11:9)-d)*1.05;};
 for(let z=R[2];z<=R[5];z++)for(let x=R[0];x<=R[3];x++)for(let y=1;y<=R[4];y++)if(at(x,y,z)&&(y>lim(x,z)||y>13||hx(x>>1,y>>1,z>>1)%13===0))put(v,x,y,z,null);
 for(let z=R[2];z<=R[5];z++)for(let x=R[0];x<=R[3];x++){if(at(x,0,z)&&hx(x>>1,z>>1,2)%6===0)put(v,x,0,z,S.f);for(let y=1;y<=13;y++){const c=at(x,y,z);if(c&&(c>>24)&1)put(v,x,y,z,'#1e1a20');else if(c&&hx(x>>1,y>>1,z>>1)%5===0)put(v,x,y,z,hx(x,y,z)%2?'#3a3436':S.S[1]);}}
 // fallen beams, heaps of stones, weeds
 const beam=(a,b)=>{const N=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));for(let i=0;i<=N;i++){const t=i/N,q=a.map((k,j)=>k+(b[j]-k)*t);for(const [e,f] of [[0,0],[1,0],[0,1]])p(q[0]+e,q[1]+f,q[2],i>N-2?'#2a2224':S.B[i%4===0?1:0]);}},w=BIG.has(site)?1:.7;
 beam([-10*w,11*w,-6*w],[4*w,1,3*w]);beam([10*w,1,-5*w],[2*w,8*w,-8*w]);beam([-3*w,1,7*w],[9*w,2,5*w]);
 for(const [x,z,r] of [[8*w,-3*w,4],[-4*w,1,3.4],[3*w,7*w,2.6],[11*w,5*w,2.4]])for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++){const h=(r-Math.hypot(a,b))*.95+hx(x+a,z+b)%2;for(let y=1;y<=h;y++)p(x+a,y,z+b,hx((x+a)>>1,y>>1,(z+b)>>1)%5===0?S.R[0]:hx((x+a)>>1,y>>1,(z+b)>>1)%4===0?S.B[0]:stone);}
 for(let x=R[0]+1;x<R[3];x++)for(let z=R[2]+1;z<R[5];z++)if(hx(x,z,9)%19===0&&at(x,0,z)&&!at(x,1,z)){const h=1+hx(x,z)%3;for(let y=1;y<=h;y++)p(x,y,z,S.f,K.st==='ember'||K.st==='mine'?1:0);}
 for(let x=R[0]+1;x<R[3];x++)for(let z=R[2]+1;z<R[5];z++)for(let y=12;y>2;y--)if(at(x,y,z)&&!at(x,y+1,z)&&hx(x,z,11)%6===0){p(x,y+1,z,S.f);break;}
 // whatever hangs in the air falls down
 const W=v.w,WH=v.w*v.h,ok=new Uint8Array(v.a.length),Q=[];for(let i=0;i<v.a.length;i++)if(v.a[i]&&Math.floor(i/W)%v.h<=1-v.y0){ok[i]=1;Q.push(i);}for(let q=0;q<Q.length;q++){const i=Q[q],x=i%W,y=Math.floor(i/W)%v.h,z=Math.floor(i/WH);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){if(x+a<0||x+a>=W||y+b<0||y+b>=v.h||z+c<0||z+c>=v.d)continue;const j=i+a+b*W+c*WH;if(v.a[j]&&!ok[j]){ok[j]=1;Q.push(j);}}}for(let i=0;i<v.a.length;i++)if(!ok[i])v.a[i]=0;}
// ---------- a building as parts: four slices of the walls (they drop into place one after the other when it is built), and everything that moves ----------
function make(A,site,st,l){const K=kit(A,st,site),{v,V,P,R}=K;PLAN[site](K,Math.max(1,l));if(!l)ruin(K,site);weather(K);const out=[];let hi=0;for(let i=0;i<v.a.length;i++)if(v.a[i])hi=Math.max(hi,Math.floor(i/v.w)%v.h);const n=l?4:1;
 for(let k=0;k<n;k++){const y0=Math.floor(hi*k/n)+(k?1:0),y1=Math.floor(hi*(k+1)/n),q=V(R[0],y0,R[2],R[3],y1,R[5]);for(let z=0;z<v.d;z++)for(let y=y0;y<=y1;y++)for(let x=0;x<v.w;x++)q.a[x+(y-y0)*v.w+z*v.w*q.h]=v.a[x+y*v.w+z*v.w*v.h];out.push(A.part('a'+k,q,[0,0,0],-1,{noise:.06}));}
 const at=[];for(const q of P){at[out.length]=[q.at,q.ry||0];out.push(q);}
 const G=K.S.G,big=BIG.has(site),lights=!l?[]:[[site==='forge'?7:-3,site==='forge'?8:9,site==='forge'?5:9,site==='forge'?'#ff8a2a':G,big?60:42,0],...(l>2&&big?[[8,44,-5,'#ffa040',70,0]]:[])];
 const m=A.model(TITLE[site]+' · '+NM[l||'ruin'],'vil',hi+2,out,{cat:'Blocks',info:l?'The old village, rebuilt':'The old village waits for its people',anims:l?['Idle','Build']:['Idle'],lights});m.vat=at;m.hi=hi;return m;}
window.VLG={SITES,BIG,ST,TITLE,make};
window.VIL_POSE=(I,S,t,a,m)=>{const g=I.grow!=null?I.grow:a==='Build'?(t%4)/2.2:9,T=t+(I.x||0)*.01;
 m.parts.forEach((q,i)=>{const n=q.n;if(n[0]==='a'){const k=+n[1],u=cl((g*1.3-k*.26)/.34);if(u<=0){S(n,[0,0,0],[0,0,0],[.001,.001,.001]);return;}const b=u<.7?1-(u/.7)**2:-.02*sn((u-.7)/.3*PI)*2;S(n,[0,0,0],[0,Math.max(-.4,b*46),0]);return;}
  const [p,ry]=m.vat[i],OF=[.001,.001,.001];if(g<1.05){S(n,[0,0,0],p,OF);return;}const w=n.slice(0,2);
  if(w==='fi')S(n,[0,0,0],p,(Math.floor(T*9)%4)===+n[2]?null:OF);else if(w==='sm')S(n,[0,0,0],p,(Math.floor(T*5)%6)===+n[2]?null:OF);
  else if(w==='sg')S(n,[0,ry,sn(T*1.7+i)*.09],p);else if(w==='cg')S(n,[0,ry,T*(i%2?-.9:.6)],p);
  else if(w==='fl'){const k=+n.slice(2);S(n,[0,0,0],[p[0],p[1]+sn(T*4-k*.8)*.25*k,p[2]+sn(T*5-k*.9)*.5*k]);}
  else if(w==='nt'){const k=+n[2],u=(T*.32+k/3)%1;S(n,[0,sn(T+k)*.4,sn(T*2+k)*.2],[p[0]+sn(T*1.3+k*2)*3,p[1]+u*20,p[2]+4],u>.92?OF:null);}
  else S(n,[0,0,0],p);});return true;};
// the viewer shows every building in all its levels, and the weapon forge in the style of every world. The game builds only what stands in the village (VL.models)
window.villageG=function*(A){for(const s of SITES)for(const l of [0,1,2,3]){A.reg('vl_'+s+'_'+l,make(A,s,'meadow',l));yield;}for(const st of Object.keys(ST))if(st!=='meadow'){for(const s of ['forge','shop',...(st==='haunt'?['bell']:[])]){A.reg('vl_'+s+'_3_'+st,make(A,s,st,3));yield;}}};
})();
