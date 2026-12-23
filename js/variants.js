/* ---------- world variants of the universal enemies ----------
   The benchmark is the ice bat (owner's choice): the animal stays what it is (a slime is a hopping blob with an angry fanged grin, a bat is a furry bat,
   a burr is a spiky ball that rolls) and keeps its size, timing and behaviour, but it is sculpted anew for its world: own silhouette, skin, collar, wings, details.
   Not a repainted original (too equal), not a new creature (no toads, mushrooms or crabs). Models `<base>_<world>`. */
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
 const mk=(id,name,h,parts,info,lights,kind='mobv')=>reg(id,model(name,kind,h,parts,{cat:'Enemy variants',info,anims:['Idle','Move','Attack','Hurt'],lights}));
 const BR0=(x,y,z)=>hx(x,y,z)%3?'#6a4a30':'#7c5a3a';
 const BONE=(x,y,z)=>hx(x,y,z)%5?'#e6dcc4':'#c8b898';

 /* ===== slimes: always a hopping blob of something with an angry, fanged grin =====
    blob(v,H,R,lean,mat): solid whose radius is R(y,a) and whose middle drifts with lean(y); face(): carved mouth, sculpted teeth, slanted eyes under heavy brows */
 const blob=(v,H,R,lean,mat)=>{for(let y=0;y<=H;y++){const [lx,lz]=lean?lean(y):[0,0];for(let z=-13;z<=13;z++)for(let x=-13;x<=13;x++){const a=Math.atan2(z-lz,x-lx),d=Math.hypot(x-lx,z-lz),r=R(y,a);if(d<=r)pt(v,x,y,z,mat(x,y,z,d/r,a));}}};
 // the face sits on a gently curved front plane, so eyes, brows and teeth stay whole: o.z = plane, o.mat = skin, o.x = distance of the eyes from the middle
 const EYE=['....bb','..bbbb','bbbbss','bbseeS','.sewes','.seees','..sss.'];
 const face=(v,o)=>{const Z=x=>Math.round(o.z-x*x*(o.cv??.035)),yc=o.yc||6,ry=o.ry||6.4,rx=o.rx||8.6;
  for(let x=-10;x<=10;x++)for(let y=0;y<=13;y++){const q=(x/rx)**2+((y-yc)/ry)**2;if(q>1)continue;const zz=Z(x)-(q>.8?1:0)-(q>.93?1:0);for(let z=zz;z>-3&&!get(v,x,y,z);z--)pt(v,x,y,z,o.mat);if(y<=(o.cap??13))for(let z=zz+1;z<15;z++)put(v,x,y,z,null);}
  // mouth: a wide grin, cut two deep, with single fangs that interlock
  const W=o.mw,top=x=>Math.round(o.my+1.2+x*x*(o.mk||.028)),bot=x=>Math.round(o.my-1.6*Math.sqrt(Math.max(0,1-(x/(W+1))**2))+x*x*(o.mk||.028));
  for(let x=-W;x<=W;x++)for(let y=bot(x);y<=top(x);y++){const z=Z(x);for(let k=0;k<2;k++)put(v,x,y,z-k,null);put(v,x,y,z-2,y<=bot(x)?o.gum:o.throat);put(v,x,y,z-3,o.throat);}
  for(let x=-W-1;x<=W+1;x++)if(o.lip&&Math.abs(x)<=W-2)put(v,x,top(Math.max(-W,Math.min(W,x)))+1,Z(x)+(Math.abs(x)<W?1:0),o.lip);
  for(const [x,L,up] of o.teeth)for(let k=0;k<L;k++)put(v,x,up?top(x)-k:bot(x)+k,Z(x),k===L-1&&L>1?o.tip||'#ffffff':o.tooth||'#f0e6cc',k===L-1&&o.tipg?1:0);
  for(const s of [-1,1])for(let r=0;r<EYE.length;r++)for(let c=0;c<6;c++){const k=EYE[r][c],x=s*(c+(o.x||1)),y=o.ey+3-r;if(k==='.')continue;const z=Z(x);if(k==='b'){put(v,x,y,z,o.brow);put(v,x,y,z+1,o.brow);if(r<2)put(v,x,y,z+2,o.brow);}else put(v,x,y,z,k==='e'?o.eye:k==='w'?'#ffffff':o.sock,k==='e'||k==='w'?1:0);}
 };
 // Glowroot Mine: pale fungus jelly under a melting purple cap skin
 {const b=V(-14,-1,-14,14,14,15),c=V(-14,4,-14,14,24,14),dr=a=>2.2+Math.max(0,sn(a*5+.6))*2.6+Math.max(0,sn(a*8+2))*1.6;
  blob(b,12,(y,a)=>y===0?10.2+sn(a*7)*.8:y===1?9.2+sn(a*7)*.5:8.7-Math.max(0,y-6)*.12+sn(a*4+y*.3)*.25,null,(x,y,z,q)=>{const h=hx(x,y,z)%100,w=sn(x*.6+sn(y*.5)*1.6)+cs(z*.55+y*.3);return y===0?(h<50?'#3f7f78':'#4a918a'):q<.8?'#d8fff0':w>1.15?['#8affe0',1]:h<8?'#f0fff8':y<4?(h<50?'#7fc4b4':'#8cd0c0'):h<50?'#a8e4d4':'#b8eede';});
  face(b,{z:10,yc:5.4,ry:5.4,ey:8,my:2.6,mw:6,eye:'#18e0b0',brow:'#5a2f94',sock:'#140c26',gum:'#6a2f78',throat:'#120a22',lip:'#7fc4b4',mat:(x,y,z)=>hx(x,y,z)%3?'#b0e8d8':'#a0dccc',teeth:[[-6,2,1],[-4,3,1],[-2,2,1],[0,1,1],[2,2,1],[4,3,1],[6,2,1],[-5,2,0],[-3,1,0],[-1,2,0],[1,2,0],[3,1,0],[5,2,0]]});
  for(let y=6;y<=17;y++)for(let z=-12;z<=12;z++)for(let x=-12;x<=12;x++){const a=Math.atan2(z,x),d=Math.hypot(x,z),R=y>=10?10*Math.sqrt(Math.max(0,1-((y-10)/7.4)**2)):10-(10-y)*.12,R0=y>=10?0:8.9;if(d>R||d<R0||y<10&&y<10.4-dr(a)*(sn(a)>.42?-.2:1))continue;const h=hx(x,y,z)%100;let sp=0;for(let k=0;k<9;k++){const w=k*2.4+.5,r=k<3?3.2+k:6.6+k*.3;if(Math.hypot(x-cs(w)*r,z-sn(w)*r)<(k%3?1.3:1.9))sp=1;}put(c,x,y+1,z,sp&&y>10?(h<60?'#8affe0':'#5ae8c8'):y<10&&(y<11.4-dr(a))?'#a678e0':h<14?'#9a62d8':h<55?'#6a38a8':'#7844b8',sp&&y>10?1:0);}
  for(const [x,z,H,R] of [[-3,-3,4,2],[4,-4,3,1]]){let y=20;while(y>8&&!get(c,x,y,z))y--;for(let q=1;q<=H;q++)put(c,x,y+q,z,'#cfeee0');for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++)if(Math.hypot(i,j)<=R+.3){put(c,x+i,y+H,z+j,Math.hypot(i,j)>R-.6?'#3fc8a8':'#8affe0',1);if(Math.hypot(i,j)<R-.4)put(c,x+i,y+H+1,z+j,'#d8fff4',1);}}
  for(const [a,y,r] of [[.15,5,2.6],[-.35,7,2],[PI-.1,4,2.4],[PI+.5,6,2],[-1.6,5,3]])for(let i=-3;i<=3;i++)for(let j=0;j<=3;j++)if(Math.hypot(i,j)<=r){const x=cs(a)*(8.6+j)-sn(a)*i,z=sn(a)*(8.6+j)+cs(a)*i;put(b,x,y,z,Math.hypot(i,j)>r-1?'#ffe0a0':'#e89a4a');put(b,x,y-1,z,'#fff0d0');}
  mk('slime_mine','Glowcap slime',19,[P('body',b),P('top',c,[0,9,0],0)],'Slime of the Glowroot Mine · pale fungus jelly under a purple skin that melts down its sides. Spores glow inside it',[[0,12,6,'#7affdc',20,0]]);}yield;
 // Thornwood: a wide, sagging bog blob
 {const b=V(-15,-1,-14,15,17,15),p=V(-12,4,-13,12,20,8);
  const SK=(x,y,z,q)=>{const h=hx(x,y,z)%100,w=sn(x*.42+z*.2)+sn(z*.5-y*.4+1);return y===0?(h<50?'#3a3018':'#4a3e20'):q!==undefined&&q<.8?'#b8c860':w>.95?(h<50?'#6fae3e':'#5f9a34'):w<-1?'#39441e':h<7?'#c8d46a':h<50?'#6d7a30':'#7a8838';};
  blob(b,9,(y,a)=>y===0?12.6+sn(a*6)*.7:y===1?12+sn(a*6)*.4:11.6*Math.sqrt(Math.max(0,1-((y-1.5)/9)**2))+sn(a*5+y)*.25,null,SK);
  for(const s of [-1,1])el(b,s*5,9,5,4,3.6,4.4,(x,y,z)=>SK(x,y,z));
  face(b,{z:11,yc:5,ry:6,rx:10,cv:.028,ey:8,x:2,my:2.4,mw:8,mk:.022,eye:'#ffc81a',brow:'#3c5220',sock:'#171c08',gum:'#8a3a3a',throat:'#1a1408',lip:'#8c9a40',tooth:'#e8dca0',tip:'#fbf4d0',mat:(x,y,z)=>SK(x,y,z),teeth:[[-7,2,1],[-5,3,1],[-2,2,1],[1,2,1],[5,3,1],[7,2,1],[-6,2,0],[-3,2,0],[0,1,0],[3,2,0],[6,1,0]]});
  // moss that hangs over the back and sides, bubbles, a bone
  for(let i=0;i<46;i++){const a=i/46*6.283;if(sn(a)>.62)continue;const L=2+hx(i,3)%5;for(let q=0;q<L;q++){const y=6-q,r=11.7*Math.sqrt(Math.max(0,1-((y-1.5)/9)**2))+.8;put(b,cs(a)*r,y,sn(a)*r,q===L-1?'#a8d85a':(i+q)%2?'#5f9a34':'#7ab440');}}
  for(const [a,y,r] of [[.5,3,1.6],[2.4,4,1.3],[-.4,5,1.9],[3.6,3,1.6],[-1.8,4,1.4]]){const R=11.4*Math.sqrt(1-((y-1.5)/9)**2);el(b,cs(a)*R,y,sn(a)*R,r,r,r,(x,yy,z,q)=>yy>y&&q>.4?'#f4ffb0':'#b8cc50');}
  horn(b,[8,6,-3],[11,9,-4],[12.4,12,-3],.9,.9,BONE);for(const [x,z] of [[11.6,-3.6],[13,-2.6]])put(b,x,13,z,'#f4ecd8');
  // tilted lily pad with its flower, and two reeds
  for(let z=-7;z<=6;z++)for(let x=-7;x<=7;x++){const r=Math.hypot(x,z),a=Math.atan2(z,x);if(r>6.4+sn(a*6)*.3||Math.abs(a-2.2)<.24&&r>1.5)continue;const X=x-1,Z=z-5;let y=11.4-Z*.0-x*.16;put(p,X,y,Z,Math.abs(sn(a*4))<.17?'#b8ec8a':r>5.4?'#256a34':(hx(x,z)%3?'#3f9a48':'#4aac52'));if(r>5.6)put(p,X,y+1,Z,'#2f7a3c');}
  for(let k=0;k<8;k++){const a=k*PI/4;for(let q=1;q<3;q++)put(p,-4+cs(a)*q,12+q,-6+sn(a)*q,q>1?'#ffd8ec':'#ff94c8');}put(p,-4,13,-6,'#ffe48a',1);
  for(const [x,z,H] of [[3,-9,6],[6,-8,4]]){for(let q=0;q<H;q++)put(p,x+1,7+q,z,'#7aa83e');for(let q=0;q<3;q++)put(p,x+1,7+H+q,z,'#6a3e20');}
  mk('slime_thorn','Bog slime',16,[P('body',b),P('top',p,[0,9,-4],0)],'Slime of Thornwood Hollow · a wide, sagging blob of bog water with bulging eyes. Moss hangs down its back and a lily pad has stuck to it',[[0,9,8,'#ffd034',12,0]]);}yield;
 // Crystal Hollows: cut like a gem, with a crest of crystals and a crust of rock
 {const b=V(-14,-1,-14,14,16,15),c=V(-14,4,-16,14,26,10),K=['#4a2488','#5f32a8','#7a48c8','#9a66e4','#bd90fa'];
  const hex=a=>{const s=6.283/8,m=((a%s)+s)%s-s/2;return .93/Math.cos(m);},RY=y=>y<=2?8.8+y*.55:y<=6?9.9:9.9-(y-6)*1.02;
  blob(b,12,(y,a)=>RY(y)*hex(a+.39),null,(x,y,z,q,a)=>{const s=6.283/8,i=Math.floor((a+.39+PI)/s),m=(((a+.39)%s)+s)%s,e=m<.09||m>s-.09,t=y<=2?0:y<=6?1:2,ed=q>.86&&(e||y===6||y===2);if(ed)return ['#ecd8ff',hx(x,y,z)%4===0?1:0];if(q<.86&&y<12)return ['#e07aff',1];const d=[2,3,1,4,2,0,3,1][((i%8)+8)%8]+(t===2?1:t===0?-1:0);return K[Math.max(0,Math.min(4,d))];});
  face(b,{z:10,ey:8,my:2.6,mw:6,cv:.02,eye:'#1cc4ff',brow:'#c08cff',sock:'#12062a',gum:'#c04ae0',throat:'#1a0838',lip:'#a878f0',tooth:'#a8ecff',tip:'#ffffff',mat:(x,y,z)=>(x+y*1.4+40)%7<.9?'#cdb0ff':(x+y*1.4+40)%14<7?'#6a3cb4':'#7a4ac8',teeth:[[-6,2,1],[-4,3,1],[-2,2,1],[0,1,1],[2,2,1],[4,3,1],[6,2,1],[-5,2,0],[-3,1,0],[-1,2,0],[1,2,0],[3,1,0],[5,2,0]]});
  const RK=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%100;return h<14?'#8a80a0':h<50?'#4a4260':h<80?'#5a5272':'#3c3452';};
  for(let i=0;i<17;i++){const a=i/17*6.283;if(sn(a)>.72)continue;const r=9.6+hx(i,1)%2,H=1.6+hx(i,2)%4*.8*(sn(a)<0?1.4:.8);el(b,cs(a)*r,H*.3,sn(a)*r,2.3,H,2.1,RK);}
  // crest: long crystals fanning from the crown to the back
  const xt=(v,x,y,z,L,w,dx,dy,dz,q0)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;for(let q=-2;q<=L;q+=.45){const t=q/L,r=t<.65?w:w*(1-(t-.65)/.35);for(let i=-r;i<=r;i+=.6)for(let j=-r;j<=r;j+=.6){if(Math.abs(i)+Math.abs(j)*.6>r+.15)continue;const X=x+dx*q+i,Y=y+dy*q-(i*dx+j*dz)*.5,Z=z+dz*q+j;put(v,X,Y,Z,t>.86?'#ffffff':i>.2?q0[0]:j>0?q0[1]:q0[2],t>.6?1:0);}}};
  const PK=['#ffb0f4','#f070e0','#b03ac0'],BL=['#c8fbff','#7adcff','#3a8ad8'],VI=['#d8b8ff','#a878ff','#6a3ad0'];
  xt(c,0,11,-1,10,1.8,0,1,-.25,PK);xt(c,-4,10,-1,8,1.5,-.45,1,-.2,BL);xt(c,4,10,-2,8.5,1.5,.45,1,-.3,VI);xt(c,-2,10,-5,8,1.5,-.2,1,-.8,VI);xt(c,3,9,-6,7,1.4,.35,1,-1.1,PK);xt(c,-6,7,-5,6.5,1.3,-.9,.8,-.6,PK);xt(c,7,7,-4,6,1.3,1,.7,-.4,BL);xt(c,0,7,-8,6.5,1.4,0,.6,-1.2,BL);
  mk('slime_crystal','Geode slime',22,[P('body',b,[0,0,0],-1,{noise:.015}),P('top',c,[0,10,-2],0,{noise:.015})],'Slime of the Crystal Hollows · hardened into a cut gem. A crest of crystals runs down its back, and bits of its geode still cling to its feet',[[0,8,0,'#d070ff',22,0],[0,18,-3,'#ff9af0',18,1]]);}yield;
 // Windy Dunes: a heap of living sand with a curling crest
 {const b=V(-15,-1,-14,15,14,15),c=V(-12,7,-13,12,25,13),SA=(x,y,z,q,a)=>{const h=hx(x,y,z)%100,l=(y*1.0+(a||0)*1.1+20)%3.2,g=l<.7;return h<4?['#fff4c0',1]:g?(h<50?'#b87a34':'#c4863c'):l<1.6?(h<50?'#f4cc70':'#ecc062'):h<50?'#dca24c':'#e4ae56';};
  const lean=y=>y<9?[0,0]:[sn((y-9)*.16)*1.2,-((y-9)**1.35)*.18],R=(y,a)=>y===0?12.4+sn(a*5+1)*.9:y===1?11.2+sn(a*5+1)*.6:10.6-(y-1)*.42-(y>8?(y-8)*.08:0)+(((y+a*1.1+20)%3.2)<.7?-.7:0);
  blob(b,10,R,null,(x,y,z,q,a)=>y===0?(hx(x,z,y)%3?'#c08a40':'#b07c36'):SA(x,y,z,q,a));
  blob({...c},22,(y,a)=>y<10?0:y>19?Math.max(.8,1.9-(y-19)*.4):R(y,a)*(y<12?1:1-(y-12)*.03),lean,SA);for(let k=0;k<7;k++){const t=k/6,y=20.5+sn(t*2.4)*2.2-t*1.6,z=-4.6+t*7.5;el(c,sn(1.7)*1.1,y,z,1.8-t*.9,1.6-t*.7,1.6,(x,yy,zz)=>SA(x,yy,zz,1,t*3));}
  face(b,{z:10,yc:5.6,ry:6.4,ey:8,my:2.6,mw:6,eye:'#0ed8bc',brow:'#96581e',sock:'#331808',gum:'#b0562a',throat:'#2a1206',lip:'#c4863c',tooth:'#f4e2b4',tip:'#fffaf0',mat:(x,y,z)=>SA(x,y,z,1,Math.atan2(z,x)),teeth:[[-6,2,1],[-4,3,1],[-2,2,1],[0,1,1],[2,2,1],[4,3,1],[6,2,1],[-5,2,0],[-3,1,0],[-1,2,0],[1,2,0],[3,1,0],[5,2,0]]});
  // a broken urn sunk into one side, a rib, sand trickling off the edges
  for(let y=1;y<=9;y++)for(let i=0;i<40;i++){const a=i/40*6.283,r=y<6?2.2+sn(y/6*PI/2)*2:y<8?2.6:3.4,X=8.6+cs(a)*r+y*.34,Z=-4+sn(a)*r;if(y>7&&sn(a*2)>.5)continue;for(const q of [0,1])put(b,X-cs(a)*q,y+1,Z-sn(a)*q,y===3||y===8?'#2a7a9a':y===4||y===5?((i>>2)%2?'#f0d8a0':'#c8643a'):y===7?'#e8b83a':'#c8643a');}el(b,11.4,8,-4,2.2,1,2.2,(x,y,z)=>hx(x,z)%4?'#ecc062':'#fff4c0');
  for(const [x,z,h] of [[-9,-3,6],[-10,-6,5]])horn(b,[x,1,z],[x-3,h,z],[x+.6,h+3,z+.4],.9,.6,BONE);
  for(let i=0;i<11;i++){const a=i*.6+1.9;if(sn(a)>.6)continue;const L=2+hx(i,6)%4,y0=8-hx(i,7)%3;for(let q=0;q<L;q++){const y=y0-q,r=R(y,a)+.7;put(b,cs(a)*r,y,sn(a)*r,q===L-1?'#fff4c0':'#f0c668');}}
  mk('slime_dunes','Dune slime',24,[P('body',b),P('top',c,[0,10,0],0)],'Slime of the Windy Dunes · a heap of living sand that curls over like the crest of a dune. It rolls over old graves and keeps what it finds',[[0,8,8,'#4affe0',12,0]]);}yield;
 // Frostbite Peaks: glacier ice with a mane of snow and icicle fangs, brother of the ice bat
 {const b=V(-14,-1,-14,14,18,16),c=V(-14,3,-15,14,24,14),ok=typeof glaze==='function',FI=[];for(let i=0;i<10;i++)for(let y=-3;y<=3;y++)if(Math.abs(y)<=(i<3?2.6-i*.8:i<9?2.6-Math.abs(i-5.5)*.5:.8))FI.push([i-6,y+6]);
  blob(b,12,(y,a)=>{const n=3.2,k=(Math.abs(cs(a))**n+Math.abs(sn(a))**n)**(-1/n);return (y===0?9.6:y<9?9.2:9.2-(y-8)**1.5*.42)*k;},null,()=>'#010203');
  if(ok)glaze(b,{cell:7,snow:.0,cut:0,tone:.3,dark:(x,y,z)=>Math.abs(x)>7&&FI.some(([p,q])=>p===z&&q===y)?(z===4&&y===7?'#0a1428':(z*2+y)%4===0?'#b8482a':z>2?'#e07a4a':'#f0a060'):0});
  face(b,{z:10,cv:.02,ey:8,my:2.6,mw:6,eye:'#18a8f8',brow:'#f4f9ff',sock:'#081c34',gum:'#2a6aa0',throat:'#081c34',lip:'#aee1f9',tooth:'#dff6ff',tip:'#ffffff',mat:(x,y,z)=>(x*.8-y+40)%8<1?'#aee1f9':(x*.8-y+40)%16<8?'#4794cc':'#5aa6d8',teeth:[[-6,3,1],[-4,2,1],[-2,3,1],[0,2,1],[2,3,1],[4,2,1],[6,3,1],[-5,2,0],[-1,1,0],[1,1,0],[5,2,0]]});
  // the mane: rows of snow tufts round the crown and down the back
  for(let r=0;r<3;r++)for(let i=0;i<34;i++){const a=i/34*6.283+r*.1;if(r<2&&sn(a)>.3)continue;const R=[9.6,8.6,6.4][r],y0=[8,10,12][r],L=[4,3,2][r]+hx(i,r)%2,k0=(Math.abs(cs(a))**3.2+Math.abs(sn(a))**3.2)**(-1/3.2);for(let q=0;q<L;q++){const o=q<L-1?q*.5:q*.35;for(const w of [0,.09])put(c,cs(a+w)*(R*k0+o),y0-q,sn(a+w)*(R*k0+o),q===L-1?'#c4d8ee':hx(i,q,r)%4?'#f4f9ff':'#dfeaf8');}}
  for(let y=11;y<=15;y++)for(let z=-9;z<=9;z++)for(let x=-9;x<=9;x++)if(Math.hypot(x/8.8,(y-10.6)/4.4,(z-.6)/9)<=1)put(c,x,y,z,hx(x,y,z)%7===0?'#dfeaf8':'#f7fbff');
  if(ok){const h=V(-14,3,-15,14,24,14);for(const s of [-1,1]){shardV(h,s*5,11,0,9,1.8,s*.6,1,-.15);shardV(h,s*8.4,7,-4,6,1.4,s*1,.7,-.5);}shardV(h,0,12,-4,7,1.7,0,1,-.6);shardV(h,-2,9,-8,6.5,1.5,-.2,.8,-1);shardV(h,4,8,-8,5,1.3,.4,.7,-1);glaze(h,{cell:4,snow:0,cut:0,tone:1.2});for(let i=0;i<h.a.length;i++)if(h.a[i])c.a[i]=h.a[i];}
  mk('slime_frost','Floe slime',22,[P('body',b,[0,0,0],-1,{noise:.02}),P('top',c,[0,10,-1],0,{noise:.02})],'Slime of Frostbite Peaks · frozen to clear glacier ice, with a mane of snow, horns of ice and icicle fangs. There is still a fish inside',[[0,8,9,'#7af0ff',14,0]]);}yield;

 /* ===== bats: skeleton, wing joints and movement of the ice bat (kind 'ibat'); fur, wings, ears and collar of their own world ===== */
 const ln2=(v,s,a,b,c,g,z=0)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*1.7);for(let i=0;i<=n;i++){const t=i/n;put(v,s*(a[0]+(b[0]-a[0])*t),a[1]+(b[1]-a[1])*t,z,c,g);}};
 const WR=[10.5,8.5],wingV=s=>[V(Math.min(0,s*14),-6,-3,Math.max(0,s*14),13,3),V(Math.min(s*8,s*30),-10,-3,Math.max(s*8,s*30),19,3)];
 const wing=(s,o)=>{const [a,b]=wingV(s);poly(a,s,o.inn,o.mem);ln2(a,s,[2,7],[11,8.5],o.bone);ln2(a,s,[2,7.7],[11,9.2],o.bone2||o.bone);poly(b,s,o.out,o.mem);for(const t of o.T){ln2(b,s,WR,t,o.bone);const u=[Math.sign(t[0]-WR[0]),Math.sign(t[1]-WR[1])];put(b,s*t[0],t[1],0,o.tip[0],o.tip[1]);put(b,s*(t[0]+u[0]*.9),t[1]+u[1]*.9,0,o.tip[2],o.tip[1]);}if(o.more)o.more(a,b,s);return [a,b];};
 const batM=(id,name,b,ft,ey,eyR,W,info,lc)=>{const [l,r]=W;mk(id,name,24,[P('body',b,[0,4,0]),P('wl',l[0],[-2,7,0],0),P('wl2',l[1],[-10.5,8.5,0],1),P('wr',r[0],[2,7,0],0),P('wr2',r[1],[10.5,8.5,0],3),P('eyes',ey,[0,4,0],0,{alt:eyR,noise:0}),P('ft',ft,[0,0,0],0)],info,[[0,9,4,lc,8,5]],'ibat');};
 const eyes=(c,r,ys=9,x=2,z=4)=>[c,r].map(k=>{const v=V(-6,-5,-6,6,16,8);for(const s of [-1,1]){put(v,s*x,ys,z,k,1);put(v,s*x,ys,z-1,k,1);put(v,s*(x+1),ys+.6,z-1,k,1);}return v;}),BBV=()=>V(-11,-7,-9,11,24,12);
 const feet=(c,cl)=>{const f=V(-5,-7,-4,5,0,5);for(const s of [-1,1]){for(let y=-3;y<=-1;y++)put(f,s*1.6,y,0,c);for(const d of [-1,0,1])horn(f,[s*1.6+d*.7,-3,0],[s*1.6+d,-3.4,1.6],[s*1.6+d,-4.6,2],.5,.45,cl);}return f;};
 // Glowroot Mine
 {const b=BBV(),FU=(x,y,z,q)=>q>.72?(hx(x,y,z)%3?'#5c4c68':'#6e5c7a'):hx(x,y,z)%4?'#443850':'#382e44';el(b,0,3.4,0,3.9,4.6,3.4,FU);el(b,0,9,1,3.5,3.1,3.3,FU);
  for(let i=0;i<26;i++){const a=i/26*6.283;for(let k=0;k<3;k++)put(b,sn(a)*(3.6+k*.6),6.6-k*.9,cs(a)*(3.3+k*.6),k===2?'#a890b4':'#84709a');}
  for(const s of [-1,1]){for(let k=0;k<=9;k++){const w=2.5*sn(Math.min(1,.3+k*.078)*PI)+.3,cx=s*(3+k*.42);for(let d=-w;d<=w;d+=.7){put(b,cx+d,10.5+k,-.6,'#382e44');if(Math.abs(d)<w-.8&&k<8)put(b,cx+d,10.5+k,.4,k%3===0?'#c8688a':'#e08aa4');}}put(b,s*1,5.8,4,'#fff6e8');put(b,s*1,5,4,'#fff6e8');put(b,s*1,4.2,4,'#ffffff');}
  box(b,-1,7,3,1,7,5,'#6e5c7a');box(b,-1,6,4,1,6,4,'#1a0e1c');for(const [x,y,z,c] of [[0,8,5,1],[0,9,5,1],[0,10,4.6,1],[-1,8,5,0],[1,8,5,0],[-1,9,4.6,0],[1,9,4.6,0],[0,11,4,0]])put(b,x,y,z,c?'#5affd0':'#2a9a88',c);
  for(const [x,y,z] of [[-2,3,3],[1,4,3.4],[2,1,3],[-1,0,3],[0,2,3.6],[-3,1,-2],[2,3,-3]])put(b,x,y,z,'#5affd0',1);
  const mem=(x,y)=>hx(x>>1,y>>1,4)%13===0?['#5affd0',1]:[hx(x,y,3)%5?'#7a4a6a':'#8c5a7c'],o={inn:[[2,7],[11,8.5],[11,1],[8.6,3.4],[6,.4],[3.4,3],[2,1]],out:[WR,[26,13],[22,7],[27,3],[21,1],[21,-6],[15.6,-1],[13,-6],[10.5,1]],T:[[26,13],[27,3],[21,-6],[13,-6]],mem,bone:'#2c2436',bone2:'#443850',tip:['#d8c8b0',0,'#fff6e8'],more:(a,v,s)=>{for(let k=0;k<4;k++)put(v,s*(11+k*.3),10+k,0,k>2?'#fff6e8':'#d8c8b0');}};
  const [e,r]=eyes('#ffd86a','#ff4d5d',9,2.4,3.6);batM('bat_mine','Echo bat',b,feet('#382e44','#d8c8b0'),e,r,[wing(-1,o),wing(1,o)],'Bat of the Glowroot Mine · soot-black fur, huge ears for the dark, a glowing nose and glowing spores on broad, ragged wings','#5affd0');}yield;
 // Thornwood
 {const b=BBV(),BK=(x,y,z,q)=>(Math.floor(Math.atan2(z,x)*2.6+20)+(y>>2))%3===0?'#3e2a1a':hx(x,y>>1,z)%3?'#6a4a30':'#7c5a3a';el(b,0,3.4,0,3.8,4.8,3.4,BK);el(b,0,8.9,1,3.4,3,3.2,BK);
  for(let i=0;i<30;i++){const a=i/30*6.283;for(let k=0;k<3+hx(i,2)%2;k++)put(b,sn(a)*(3.7+k*.45),6.9-k,cs(a)*(3.4+k*.45),['#7ab84e','#5f9a38','#4a7e30','#a8d86a'][k]);}
  const LV=(v,s,x,y,z,a,L,w,c,z2)=>{for(let q=0;q<=L;q+=.5){const u=q/L,Wd=w*sn(Math.min(1,.1+u*.93)*PI)**.8;for(let d=-Wd;d<=Wd;d+=.6)put(v,s*(x+cs(a)*q-sn(a)*d),y+sn(a)*q+cs(a)*d,z,Math.abs(d)<.45?c[2]:Math.abs(d)>Wd-.9?c[1]:c[0]);}},G=['#5fa446','#3f7a30','#d0ec8a'],G2=['#7ab84e','#4f8a34','#e4f4a0'],Y=['#d0a03a','#9a7424','#ffe08a'],O=['#c0682e','#8a4620','#f4b06a'];
  for(const s of [-1,1]){LV(b,s,2.4,10.5,0,1.15,8,1.9,G,0);LV(b,s,2,10.5,-1,1.75,4.5,1.3,Y,0);put(b,s*1,6,4,'#f0e6c0');put(b,s*1,5,4,'#f0e6c0');put(b,s*1,4,4,'#c8e87a');}
  box(b,-1,7,3,1,8,4,'#7c5a3a');put(b,0,8,5,'#2a1a10');put(b,0,7,5,'#3e2a1a');for(const [x,z] of [[0,1],[-1,0],[1,-1]])put(b,x,12,z,'#8a9a4a');
  const o={inn:[[2,7],[11,8.5],[10,6],[2,5]],mem:()=>['#4a7034'],out:[WR,[12,9],[12,7],[10.5,7]],T:[[14,10]],bone:'#5a3e28',bone2:'#7c5a3a',tip:['#8a5a34',0,'#e8d8a0'],more:(a,v,s)=>{LV(a,s,4,7,0,-1.75,7,1.9,G2);LV(a,s,7,7.6,0,-1.55,8.5,2.1,G);LV(a,s,10,8,0,-1.4,9,2,G2);LV(v,s,11,8.5,0,-1.2,13,2.5,G);LV(v,s,11.4,8.6,0,-.78,16,2.8,G2);LV(v,s,11.8,9,0,-.32,17,2.8,Y);LV(v,s,12,9.4,0,.16,16.5,2.5,O);ln2(a,s,[2,7],[11,8.5],'#5a3e28');ln2(a,s,[2,7.8],[11,9.3],'#7c5a3a');ln2(v,s,[10.5,8.5],[14,10],'#5a3e28');for(let k=0;k<3;k++)put(v,s*11,10+k,0,k>1?'#e8d8a0':'#8a5a34');}};
  const [e,r]=eyes('#d8ff4a','#ff5a3a');batM('bat_thorn','Leaf bat',b,feet('#5a3e28','#e8d8a0'),e,r,[wing(-1,o),wing(1,o)],'Bat of Thornwood Hollow · bark for skin, a collar of moss, ears and wings of autumn leaves on twig bones','#d8ff4a');}yield;
 // Crystal Hollows
 {const b=BBV(),K=['#4a2f9c','#6446c0','#8362de','#a888f8','#cbb6ff'],FA=(cy,ry)=>(x,y,z,q)=>{const s=6.283/6,a=Math.atan2(z,x)+.52,i=((Math.floor(a/s)%6)+6)%6,m=((a%s)+s)%s;return m<.16&&q>.6?'#e8dcff':K[Math.max(0,Math.min(4,[1,3,2,0,2,1][i]+(y>cy+1?1:y<cy-2?-1:0)))];};el(b,0,3.2,0,3.9,5.2,3.6,FA(3,5));el(b,0,9,1,3.5,3.1,3.3,FA(9,3));
  const xt=(v,x,y,z,L,w,dx,dy,dz,c)=>{const n=Math.hypot(dx,dy,dz);for(let q=0;q<=L;q+=.45){const t=q/L,r=t<.6?w:w*(1-(t-.6)/.4);for(let i=-r;i<=r;i+=.6)for(let j=-r;j<=r;j+=.6)if(Math.abs(i)+Math.abs(j)<=r+.3)put(v,x+dx/n*q+i,y+dy/n*q,z+dz/n*q+j,t>.8?'#ffffff':i>.2?c[0]:c[1],t>.55?1:0);}},BL=['#c8fbff','#6ad0f8'],PK=['#ffc0f8','#e070e0'];
  for(const s of [-1,1]){xt(b,s*2.2,10.5,0,8,1.2,s*.42,1,-.1,BL);xt(b,s*2.8,10,-1,4,.9,s*1,.9,-.3,PK);put(b,s,6,4,'#e8fbff');put(b,s,5,4,'#c8f6ff',1);put(b,s,4,4,'#ffffff',1);}xt(b,0,11,0,4,1,0,1,-.3,PK);xt(b,0,8,-3,5,1,0,.5,-1,PK);xt(b,0,4,-3,4,1,0,.3,-1,BL);
  for(let i=0;i<13;i++){const a=i/13*6.283;xt(b,sn(a)*3.4,6.6,cs(a)*3.1,2.6+i%2,.6,sn(a),-.75,cs(a),i%2?BL:PK);}box(b,-1,7,3,1,8,4,'#6446c0');put(b,0,8,5,'#1e0f3a');
  const mem=(x,y)=>{const k=(Math.floor((x+y*.8)/3.4)+Math.floor((x*.6-y)/4.2)+40)%5;return [['#7ad8ff','#a888f8','#8a6af0','#c0a4ff','#6a50d8'][k]];},ED='#f0fbff',edge=(v,s,Pn)=>{for(let i=0;i<Pn.length;i++)ln2(v,s,Pn[i],Pn[(i+1)%Pn.length],ED,1);};
  const B1=[WR,[17,16],[28,17],[22,10]],B2=[WR,[23,8.6],[28,3],[18,4]],B3=[WR,[17.4,3],[19,-7],[13,-1]],o={inn:[[2,7],[11,8.5],[9,1],[6,3],[4,-1],[2,2]],out:B1,mem,T:[],bone:'#4a2f9c',bone2:'#cbb6ff',tip:[ED,1,ED],more:(a,v,s)=>{edge(a,s,[[2,7],[11,8.5],[9,1],[6,3],[4,-1],[2,2]]);poly(v,s,B2,mem);poly(v,s,B3,mem);for(const q of [B1,B2,B3])edge(v,s,q);}};
  const [e,r]=eyes('#6af4ff','#ff4a6a');batM('bat_crystal','Prism bat',b,feet('#6446c0','#c8f6ff'),e,r,[wing(-1,o),wing(1,o)],'Bat of the Crystal Hollows · a body of cut amethyst, crystal ears and ruff, and wings of three glass blades each','#6af4ff');}yield;
 // Windy Dunes
 {const b=BBV(),BA=(x,y,z)=>{const k=(y+Math.floor((x+z)*.4)+40)%4;return k===0?'#9a8250':hx(x,y,z)%6===0?'#c8b27c':k===1?'#f0e2b8':'#dcca98';},GO=(x,y,z)=>hx(x,y,z)%3?'#e8b22e':'#ffdc62';el(b,0,3.2,0,3.8,4.9,3.4,BA);el(b,0,9,.6,3.5,3.1,3.2,BA);
  horn(b,[0,8.6,3],[0,7.6,5],[0,6.8,7],2,1.1,BONE);put(b,0,7.6,8.4,'#2a1c18');put(b,-1,7.4,8,'#4a3830');put(b,1,7.4,8,'#4a3830');for(const s of [-1,1]){put(b,s*1.4,5.4,7,'#fffaf0');put(b,s*1.4,4.4,7,'#ffffff');put(b,s*1.8,5.8,5,'#e6dcc4');for(let x=1;x<=3;x++)put(b,s*x,9,3.6,'#1c120e');put(b,s*2,10,3.4,'#1c120e');
   for(let k=0;k<=12;k++){const w=2.1*sn(Math.min(1,.32+k*.055)*PI)+.3,cx=s*(2.6+k*.36);for(let d=-w;d<=w;d+=.7){put(b,cx+d,11+k,-.8,k===4||k===5?GO(d,k,1):k>10?'#2a2028':'#5a4448');if(Math.abs(d)<w-.7&&k<10)put(b,cx+d,11+k,.2,k===4||k===5?'#ffdc62':'#d09468');}}}
  for(let i=0;i<34;i++){const a=i/34*6.283;for(let k=0;k<3;k++)put(b,sn(a)*(3.8+k*.75),6.8-k*.75,cs(a)*(3.5+k*.7),k===1?((i>>1)%3===0?'#d84a3a':'#22b0b8'):GO(i,k,2));}el(b,0,4.6,5,1.2,1.2,.9,'#22d8d0',1);for(let k=0;k<3;k++)for(let q=0;q<6-k;q++)put(b,(k-1)*2.2+sn(q*.7+k)*.6,-1-q*.8,-3-q*.45,q%3===2?'#9a8250':'#e8d8aa');
  const mem=(x,y)=>hx(x>>1,y>>1,11)%7===0?null:[hx(x,y,2)%5?'#7a3e34':'#93503f'],o={inn:[[2,7],[11,8.5],[10,3],[8.4,4.6],[7,-.6],[5.4,3],[3.6,-1.4],[2,2]],out:[WR,[25,15.4],[19,8.6],[25,4],[18,3],[18,-5],[14.4,1],[12,-4],[10.5,2]],T:[[28,17],[28,3.4],[20.4,-8],[12.6,-8]],mem,bone:'#efe4c8',bone2:'#c8b892',tip:['#ffdc62',1,'#e8b22e'],more:(a,v,s)=>{el(v,s*10.5,8.5,0,1.5,1.5,1,GO);for(let k=0;k<4;k++)put(v,s*11,10+k,0,k>2?'#ffdc62':'#e8b22e');for(const x of [4,6,8]){for(let q=-1;q<=1;q++)put(a,s*x,7.6+q*.8,1,'#e8d8aa');for(let q=0;q<3+x%3;q++)put(a,s*(x+q*.2),6-q,1,q%2?'#c8b27c':'#e8d8aa');}}};
  const [e,r]=eyes('#4affe8','#ff5a3a',9,2.2,4.2);batM('bat_dunes','Tomb bat',b,feet('#c8b892','#e8b22e'),e,r,[wing(-1,o),wing(1,o)],'Bat of the Windy Dunes · wrapped for the grave, with a gold and turquoise collar, long ears and torn wings on bare bones','#4affe8');}yield;

 /* ===== spiky burrs: a prickly ball on two feet that curls up and rolls round [0,7,0] ===== */
 const CY=7;
 // Glowroot Mine: bent iron plates, spikes and a bear-trap grin
 {const IR=(x,y,z)=>{const h=hx(x,y,z)%100;return h<12?'#a85a30':h<24?'#7c452a':h<64?'#5c5a66':'#4c4a56';},b=V(-13,-6,-13,13,20,13),j=V(-9,-1,1,9,9,13),f=V(-9,-2,-7,9,5,9);
  for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const r=Math.hypot(x,y,z);if(r>6.8)continue;if(z>2&&y<0&&y>-5&&Math.abs(x)<5){if(z<4)put(b,x,CY+y,z,y<-3?['#ff7a2a'][0]:'#1a1214',y<-3?1:0);continue;}const a=(Math.atan2(z,x)+PI)/1.0472+(y>1?.5:0),i=Math.floor(a),m=a-i,ov=m<.16||Math.abs(y-1.5)<.6;if(r>6.1&&((i+(y>1?1:0))%2===0||ov&&r>6.1))put(b,x,CY+y,z,ov?'#2c2a34':(m>.3&&m<.42||m>.74&&m<.86)&&Math.abs((y+20)%4-1)<.6?'#c8c4cc':IR(x,y,z));else if(r<=6.1)put(b,x,CY+y,z,r>5.2?(hx(x,y,z)%5?'#6a4430':'#84573a'):'#2c2a34');}
  for(let i=0;i<24;i++){const u=1-2*(i+.5)/24,a=i*2.4,r=Math.sqrt(1-u*u),d=[cs(a)*r,u,sn(a)*r];if(d[2]>.5&&Math.abs(d[0])<.8&&d[1]<.75||u<-.8)continue;const L=8.6+hx(i,2)%3*.7,w=i%3===0?1:.55;for(let q=5.6;q<=L;q+=.45){const k=w*(1-(q-5.6)/(L-5.6)*.75);el(b,d[0]*q,CY+d[1]*q,d[2]*q,Math.max(.5,k),Math.max(.5,k),Math.max(.5,k),q>L-1?'#f0ecf4':i%3===0?'#7a7884':'#9a96a2');}}
  for(const s of [-1,1]){el(b,s*3,CY+2.8,5,2.1,1.9,1.7,'#2c2a34');for(const [x,y] of [[2,2],[3,2],[4,3],[3,3],[2,3]])put(b,s*x,CY+y,6.8,x===3&&y===2?'#fff6c0':'#ffc83a',1);horn(b,[s*1,CY+4,6.6],[s*3,CY+4.6,6.8],[s*5.4,CY+5.8,5.6],.9,.8,'#5c5a66');}
  for(let i=0;i<44;i++){const a=i/44*6.283,t=Math.floor(i/2.75)%2?4.2:3.2;for(let q=1.5;q<=t;q+=.5)for(const s of [1])put(b,s*7.1,CY+.6+cs(a)*q,-1.5+sn(a)*q,q>3?'#e8a83a':q>2.4?'#b87a30':'#d8983a');}
  for(let x=-4;x<=4;x+=2){put(b,x,CY-1,6.6-Math.abs(x)*.3,'#f0ecf4');put(b,x,CY-2,6.6-Math.abs(x)*.3,'#b8b4bc');}
  for(let a=0;a<=22;a++){const w=a/22*PI,x=cs(w)*6.2,z=1.6+sn(w)*6.2;for(const y of [1,2,3])put(j,x,y,z,y===2?'#2c2a34':IR(a,y,3));if(a%2===0)for(let k=0;k<2+(a%4===0?1:0);k++)put(j,x*.97,4+k,z,k>1?'#ffffff':'#c8c4cc');}
  for(const s of [-1,1]){box(f,s*3.2-2,0,-2,s*3.2+2,2,3,(x,y,z)=>y===0?'#2c2a34':z>1?'#8a8690':IR(x,y,z));for(const d of [-1,1])put(f,s*3.2+d,1,4,'#c8c4cc');}
  mk('burr_mine','Scrap burr',19,[P('body',b,[0,CY,0]),P('jaw',j,[0,3,1],'body'),P('feet',f)],'Spiky Burr of the Glowroot Mine · bent iron plates bristling with spikes and nails, lamps for eyes and a bear-trap grin over hot coals',[[0,10,8,'#ffc050',14,0],[0,4,8,'#ff7a2a',12,0]]);}yield;
 // Thornwood: a ball of living bramble with a flower open round its face
 {const b=V(-14,-6,-14,14,21,14),j=V(-9,-1,0,9,10,13),f=V(-12,-2,-12,12,7,12);
  for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){const r=Math.hypot(x,y,z);if(r>7)continue;if(z>2&&y<=0&&y>-5&&Math.abs(x)<5){if(z<4)put(b,x,CY+y,z,y<-2?'#a82a4a':'#3a0c1c');continue;}const la=Math.atan2(y,Math.hypot(x,z)),lo=Math.atan2(z,x),a=((lo*1.6+la*2)%1+1)%1,q=((lo*1.6-la*2.2)%1+1)%1,v1=a<.42,v2=q<.38;if(r>6.1){if(v1)put(b,x,CY+y,z,a<.1?'#a4cc62':a<.3?'#6a9440':'#4a6e30');else if(v2&&r<=6.7)put(b,x,CY+y,z,q<.1?'#8ab450':'#54783a');continue;}put(b,x,CY+y,z,r>5.3?(v2?'#3e5a2c':'#1c2c16'):'#14200f');}
  for(let i=0;i<24;i++){const u=1-2*(i+.5)/24,a=i*2.4,r=Math.sqrt(1-u*u),d=[cs(a)*r,u,sn(a)*r];if(d[2]>.45&&Math.abs(d[0])<.85&&d[1]<.8||u<-.8)continue;const L=9.8;horn(b,[d[0]*6.4,CY+d[1]*6.4,d[2]*6.4],[d[0]*8.4,CY+d[1]*8.4,d[2]*8.4],[d[0]*L,CY+d[1]*L+1.4,d[2]*L],1,.45,(x,y,z,t)=>t>.72?'#f4e4a8':t>.35?'#b0683a':'#6a4228');}
  // petals round the face
  for(let i=0;i<9;i++){const a=.1+i/8*2.95,cx=cs(a)*6.6,cy=CY+sn(a)*6.4-.4;for(let q=0;q<=3.6;q+=.5){const w=1.7*sn(Math.min(1,.25+q/3.6*.75)*PI)+.3;for(let d=-w;d<=w;d+=.6)put(b,cx+cs(a)*q-sn(a)*d,cy+sn(a)*q+cs(a)*d,3.4+q*.55,Math.abs(d)<.4?'#ffe0ee':q>2.6?'#ffb0d4':'#f0609c');}}
  for(const s of [-1,1]){el(b,s*3,CY+2.6,5,2,1.8,1.7,'#14200f');for(const [x,y] of [[2,2],[3,2],[3,3],[4,3],[2,3]])put(b,s*x,CY+y,6.8,x===3&&y===2?'#fffbd0':'#ffe03a',1);horn(b,[s*1,CY+3.8,6.8],[s*3,CY+4.4,7],[s*5.4,CY+5.6,5.8],.9,.8,'#3e5a2c');}
  for(const [x,L] of [[-4,2],[-2,3],[0,2],[2,3],[4,2]])for(let k=0;k<L;k++)put(b,x,CY-k*.95,6.8-Math.abs(x)*.25,k===L-1?'#ffffff':'#f0e4b0');
  for(let a=0;a<=20;a++){const w=a/20*PI,x=cs(w)*5.8,z=1.4+sn(w)*6;for(const y of [1,2])put(j,x,y,z,(a+y)%3?'#54783a':'#8ab450');if(a%3===1)for(let k=0;k<3;k++)put(j,x*.98,3+k,z,k>1?'#ffffff':'#f0e4b0');}
  for(const s of [-1,1]){seg(f,[s*2.6,3,0],[s*3.6,1,1],1.6,1.4,BR0);for(const [dx,dz] of [[-1.6,4],[1,4.6],[3.4,2.4],[1.6,-3]])horn(f,[s*3.4,1.4,1],[s*(3.4+dx*.7),1.8,1+dz*.6],[s*(3.4+dx),-.2,1+dz],1,.5,BR0);}
  mk('burr_thorn','Bramble burr',19,[P('body',b,[0,CY,0]),P('jaw',j,[0,3,1],'body'),P('feet',f)],'Spiky Burr of Thornwood Hollow · a tangle of living bramble with hooked thorns. A flower opens around its face, and roots carry it',[[0,10,8,'#ffe03a',12,0]]);}yield;
 // Windy Dunes: a ribbed cactus with needles, pups and a crown of flowers
 {const RB=(x,y,z)=>{const a=Math.atan2(z,x),k=((a+PI)/6.283*12)%1;return k<.18?'#255a40':k<.42?'#479a58':k<.7?'#6cc070':'#3a8450';},b=V(-14,-6,-13,14,22,13),j=V(-8,-1,0,8,9,12),f=V(-9,-2,-8,9,5,9);
  for(let z=-8;z<=8;z++)for(let y=-7;y<=7;y++)for(let x=-8;x<=8;x++){const a=Math.atan2(z,x),R=6.8*Math.sqrt(Math.max(0,1-(y/7.2)**2))*(1+cs(a*12)*.08)+.3;if(Math.hypot(x,z)>R)continue;if(z>2&&y<=0&&y>-5&&Math.abs(x)<5){if(z<4)put(b,x,CY+y,z,y<-2?'#ff9a3a':'#7a2e14',y<-2?1:0);continue;}put(b,x,CY+y,z,RB(x,y,z));}
  for(let i=0;i<12;i++){const a=(i+.5)/12*6.283-PI;for(let k=-2;k<=2;k++){const y=k*2.5+(i%2),R=6.9*Math.sqrt(Math.max(0,1-(y/7.6)**2));if(sn(a)>.42&&k<2)continue;for(const [e,t] of [[0,0],[.18,1],[-.18,-1]])for(let q=0;q<=(e?1.6:2.6);q+=.5)put(b,cs(a+e*q*.35)*(R+q),CY+y+(k*.3+t*.4)*q,sn(a+e*q*.35)*(R+q),q>1.4?'#ffffff':'#ecd8a0');}}
  for(const [r,n,y,c] of [[4,10,6.8,'#e83a74'],[2.8,8,8,'#ff6a9a'],[1.4,5,9,'#ffb0c8']])for(let i=0;i<n;i++){const a=i/n*6.283+r;for(const q of [0,.8,1.5])put(b,cs(a)*(r-q),CY+y-(q?.0:0),sn(a)*(r-q)-.5,q?c:'#ffd0e0');}el(b,0,CY+9.2,-.5,1.1,1,1.1,'#ffd84a',1);
  for(const [x,y,z,r] of [[-6.4,CY+4,-1,2.4],[6.6,CY+3.4,-2,2.1]]){el(b,x,y,z,r,r*1.1,r,(X,Y,Z)=>(X+Z+40)%3===0?'#255a40':'#6cc070');for(let i=0;i<7;i++){const a=i*.9;put(b,x+cs(a)*(r+.8),y+(i%3)-.6,z+sn(a)*(r+.8),'#ffffff');}put(b,x,y+r+.6,z,'#ff6a9a');put(b,x+.8,y+r+.4,z,'#ffb0c8');}
  for(const s of [-1,1]){for(let x=1;x<=5;x++)for(let y=1;y<=4;y++){const u=x-3,w=y-2.4;if(Math.hypot(u/2.1,w/1.6)>1||w>u*.45+.9)continue;put(b,s*x,CY+y,7,null);put(b,s*x,CY+y,6,'#1c2a14');put(b,s*x,CY+y,5.4,'#1c2a14');if(Math.hypot(u/1.5,w/1.1)<=1)put(b,s*x,CY+y,6,Math.abs(u)<.5?'#fff0a0':'#ffb03a',1);}horn(b,[s*1,CY+3.2,7],[s*3,CY+4.2,7],[s*5.6,CY+5.4,5.6],.9,.8,'#255a40');}
  for(const [x,L] of [[-4,2],[-2,2],[0,3],[2,2],[4,2]])for(let k=0;k<L;k++)put(b,x,CY-k*.95,6.8-Math.abs(x)*.25,k===L-1?'#ffffff':'#ecd8a0');for(let a=0;a<=20;a++){const w=a/20*PI,x=cs(w)*5.9,z=1.2+sn(w)*6;for(const y of [1,2])put(j,x,y,z,a%3===0?'#255a40':'#479a58');if(a%4===2)for(let k=0;k<2;k++)put(j,x*.98,3+k,z,k?'#ffffff':'#ecd8a0');}
  for(const s of [-1,1]){el(f,s*3.2,1.2,.6,2.1,1.6,2.8,(x,y,z)=>hx(x,y,z)%3?'#8a6a44':'#a07e54');for(const d of [-1.5,0,1.5])horn(f,[s*3.2+d,1,2.4],[s*3.2+d*1.4,1,4.4],[s*3.2+d*1.7,0,5.8],.8,.45,'#8a6a44');}
  mk('burr_dunes','Cactus burr',20,[P('body',b,[0,CY,0]),P('jaw',j,[0,3,1],'body'),P('feet',f)],'Spiky Burr of the Windy Dunes · a ribbed barrel cactus with bunches of needles, two pups growing on it and a crown of flowers. Embers glow in its mouth',[[0,5,8,'#ff9a3a',16,0]]);}yield;
};

/* ---------- poses (kind 'mobv'): the hop and the roll keep the timing of the original, soft parts lag behind ---------- */
window.VAR_POSE=(inst,S,t,a,m)=>{const base=m.id.split('_')[0],w=m.id.split('_')[1],ez=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);},hurt=sn((t%1)*PI);
 if(base==='slime'){let y=0,sq=1,rx=0,z=0,lag=0;const D=a==='Move'?1:1.4,p=(t%D)/D,hard=w==='crystal'||w==='frost'?.55:1;
  if(a==='Idle')sq=1+(sn(t*4)*.055+sn(t*9)*.01)*hard;
  else if(a==='Move'||a==='Attack'){const H=a==='Move'?10:18;if(p<.25){sq=1-ez(p/.25)*.3*hard;lag=-ez(p/.25);}else if(p<.75){const q=(p-.25)/.5;y=sn(q*PI)*H;sq=1+(.18-q*.2)*hard;lag=cs(q*PI);if(a==='Attack')rx=q*PI*2;}else{const q=(p-.75)/.25;sq=1-sn(q*PI)*.26*hard;lag=-(1-q)*cs(q*9);}if(a==='Attack')z=sn(p*PI)*6;}
  else{sq=1-hurt*.3*hard;y=hurt*2;z=-hurt*2;inst.tint=[1,1,1,hurt*.7];}
  const iv=1/Math.sqrt(sq);S('root',[rx,0,a==='Idle'?sn(t*2.3)*.04:0],[0,y,z],[iv,sq,iv]);
  const k={mine:.8,thorn:.9,crystal:.12,dunes:1.4,frost:.35}[w];S('top',[(lag*.16+sn(t*2.1)*.045)*k,sn(t*1.1)*.05*k,sn(t*1.7)*.06*k],[0,(-lag*1.1+(sq-1)*3)*k,0],[1+(1-sq)*.3*k,1+(sq-1)*.5*k,1+(1-sq)*.3*k]);return;}
 const roll=a==='Move'||a==='Attack';if(roll){const sp=a==='Attack'?14:6,p=a==='Attack'?(t%1.6)/1.6:0;S('body',[t*sp,0,0],[0,-.4,a==='Attack'?sn(p*PI*2)*8:0]);S('feet',[0,0,0],[0,0,0],[0,0,0]);S('jaw',[0,0,0],[0,1.4,-1]);return;}
 const hu=a==='Hurt'?hurt:0,c=t%3,o=c<2?ez(c/1.6)*.34:c<2.1?.34*(1-ez((c-2)/.1)):0;S('body',[-hu*.4+sn(t*1.4)*.04,sn(t*.7)*.2*(1-hu),sn(t*2)*.07],[0,1.4+Math.abs(sn(t*2))*.5+hu*2,-hu*2]);S('jaw',[o+hu*.4,0,0],[0,c>2.1&&c<2.4?.5:0,0]);S('feet',[0,0,0]);if(hu)inst.tint=[1,1,1,hu*.7];
};
})();
