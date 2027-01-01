/* ---------- the enemies of the Haunted Grove (world 8): bodies and movement; how they fight is in momo.js (HG.foe) ----------
   Owner's answers (Dec 31): Lantern ghosts = a broken lantern with a ghost pouring out of it. Scarecrow reaper = one huge scythe cut, comes up behind you in jerks, freezes while you look at him.
   Bone knights = shield wall, three side by side, stand up again unless beaten in both worlds. Root witch = half woman, half trunk, walks on her roots; root walls and puppets.
   Ghost bat = the bat of this world, from scratch. Willow wisp = the old model tr_wisp. Every body from a blank page; hands and feet are placed in space (js/grove_kit.js). */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
window.groveFoesG=function*(A,X){const k=GKIT(A),{V,put,raw,lit,box,el,horn,seg,crop,D,T,P,mk,PAL,ghost}=k,VW=document.documentElement.dataset.app==='viewer',ST='Stitched';
 const glass=(n,v,piv,par)=>{const c=crop(v);return k.P(n,c,piv,par,{gl:1,bk:[{v:c,mx:I4}]});},bark=(x,y,z)=>{const q=(x+Math.floor(sn(y*.22+z*.3)*1.6)+40)%4;return q===0?'E':'W';};
 const straw=(v,x,y,z,dx,dy,dz,n,l)=>{for(let i=0;i<n;i++){const a=hx(i,R(x*3+y),R(z))%100/100-.5,b=hx(i,R(y),7)%100/100-.5,L=l*(.7+(hx(i,3)%50)/100);for(let q=0;q<L;q++)put(v,x+a*2.4+(dx+a*.7)*q,y+(dy)*q-q*q*.03,z+b*2.4+(dz+b*.7)*q,q>L-2?PAL.Y[4]:PAL.Y[1+hx(i,q>>1)%3]);}};

 /* ===== LANTERN GHOST: an old iron storm lantern, one side smashed in. The ghost is fastened inside it and pours out through the hole like smoke from a bottle ===== */
 {const parts=[D('la',[0,9,0],-1,t=>{// base, four posts, a roof with a dent, broken glass
    for(const [y,r,c] of [[2,5,'I'],[3,5.6,'I'],[4,4.6,'A'],[16,5,'A'],[17,5.8,'I'],[18,4.9,'I'],[19,3.7,'I'],[20,2.4,'I'],[21,1.6,'A']])for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){const q=Math.max(Math.abs(x),Math.abs(z),(Math.abs(x)+Math.abs(z))*.72);if(q<=r&&!(y>16&&y<20&&x>2&&z>1&&hx(x,y,z)%3))put(t,x,y,z,c);}
    for(const sx of [-4,4])for(const sz of [-4,4])for(let y=5;y<16;y++){if(sx>0&&sz>0&&y>8&&y<13)continue;put(t,sx,y,sz,'I');}
    for(let y=5;y<16;y++)for(let q=-3;q<=3;q++){put(t,q,y,-4,(q+y)%4?PAL.X[2]:PAL.X[4]);put(t,-4,y,q,(q-y+40)%4?PAL.X[2]:PAL.X[4]);if(y<7+Math.abs(q)%3||y>14)put(t,q,y,4,PAL.G[3]);if(y<8+(q+3)%3)put(t,4,y,q,PAL.X[3]);}
    put(t,5,12,5,'I');put(t,6,13,6,'I');put(t,5,9,5,'I');// the post is bent outwards
    for(const [x,z] of [[-5,-5],[5,-5],[-5,5],[5,5]]){put(t,x,1,z,'I');put(t,x,2,z,'I');}for(let y=6;y<15;y+=4)for(let q=-4;q<=4;q++){put(t,q,y,-5,'I');put(t,-5,y,q,'I');}}),
   D('ri',[0,21,0],'la',t=>{for(let a=0;a<26;a++){const w=a/26*6.283;put(t,cs(w)*3.4,24.6+sn(w)*3.2,0,'I');}put(t,0,28,0,'A');put(t,0,21,0,'A');}),
   ...k.fire('f',6,[[0,5,0,9,2.3,7,.3],[1,5,1,6,1.5,4,1.7]],k.COLD,[0,5,0],'la')];
  const GB=(x,y,z)=>{const h=sn(x*.7+z*.4)+sn(y*.5+x*.3);return h>1.1?['#9af0e2',1]:h>-.4?['#4fd2c4',1]:['#2aa79c',1];},g=(n,piv,par,f)=>{const v=V(-20,0,-20,20,56,24);f(v);return glass(n,v,piv,par);};
  parts.push(g('g1',[0,11,2],-1,v=>{horn(v,[0,9,1],[1,13,8],[0,20,8],1.6,3.2,GB);horn(v,[-2,10,1],[-4,14,5],[-2,19,7],.7,1,GB);}),
   g('g2',[0,20,8],'g1',v=>{horn(v,[0,18,8],[0,25,8.4],[0,33,5],3.2,5.2,GB);el(v,0,31,5,7.2,4.4,4.6,GB);// ribs shine through
     for(let i=0;i<4;i++)for(let a=-1.25;a<=1.25;a+=.12)put(v,sn(a)*(5.6-i*.7),31-i*3-Math.abs(a)*1.2,5.4+cs(a)*(4.2-i*.35),PAL.G[4],1);for(let y=20;y<34;y++)put(v,0,y,9-(y>27?(y-27)*.4:0),PAL.G[4],1);}),
   g('hd',[0,34,5],'g2',v=>{el(v,0,40,6,4.7,5.6,5,GB);el(v,0,37,8.4,3.3,3.4,3,GB);horn(v,[0,44,4],[0,47,-1],[0,43,-7],3,.6,GB);
     for(const s of [-1,1]){for(let y=39;y<=42;y++)for(let x=1;x<=3;x++)if(!(y===42&&x===1)&&!(y===39&&x===3))for(let z=8;z<=12;z++)put(v,s*x,y,z,z>9?null:'#04181c');put(v,s*2,41,10,'#ffffff',1);put(v,s*2,40,10,'#b8f4ea',1);}
     for(let y=34;y<=37;y++)for(let x=-2;x<=2;x++)for(let z=9;z<=13;z++)put(v,x,y,z,z>9?null:'#04181c');for(const x of [-2,0,2])put(v,x,37,10,'#e6fff8',1);}),
   g('jw',[0,36,6],'hd',v=>{for(let x=-3;x<=3;x++)for(let z=6;z<=11;z++){const q=Math.hypot(x/3.4,(z-6)/5.6);if(q<=1){put(v,x,34,z,GB(x,34,z));if(q>.6)put(v,x,35,z,(x+z)%2?'#e6fff8':PAL.G[2],1);}}for(const s of [-1,1])box(v,s*3,s*3,34,37,5,7,PAL.G[2]);}));
  const arm=(q,n)=>{const m=v=>{if(q<0)return k.mir(v);return v;},v1=V(-2,10,-14,28,46,26),v2=V(-2,4,-14,34,46,34);horn(v1,[6,31.5,5],[10,31,4],[13,26,5],2,1.4,GB);horn(v2,[13,26,5],[15,24,9],[14,25,15],1.5,1.1,GB);for(const [d,e] of [[-1.6,0],[0,1.4],[1.6,.4]])horn(v2,[14+d*.6,25,15],[14+d*1.5,26+e,19],[14+d*1.7,21.5+e,22],.8,.45,(x,y,z,t)=>t>.6?'#e6fff8':PAL.G[3]);
    return [glass('a1'+n,m(crop(v1)),[q*6,31.5,5],'g2'),glass('a2'+n,m(crop(v2)),[q*13,26,5],'a1'+n)];};parts.push(...arm(1,'R'),...arm(-1,'L'));
  // torn cloth that hangs from his shoulders and back
  [[-5,30,1],[-2,31,0],[2,31,0],[5,30,1]].forEach(([x,y,z],i)=>parts.push(g('sh'+i,[x,y,z],'g2',v=>{const L=12+i%2*4;for(let q=0;q<L;q++)for(let a=-1;a<=1;a++)if(q<L-2||a===0&&q%2===0)put(v,x+a+sn(q*.5+i)*.8,y-q,z-q*.34,q%5===4?PAL.G[4]:q>L*.6?PAL.G[2]:PAL.G[3],1);})));
  mk('lghost','Lantern ghost',40,parts,'a broken storm lantern. In the living world it only drifts about and rattles. In the ghost world the ghost pours out of it and hunts in groups, straight through walls. When its claws have missed, the lantern pulls it back: strike then',[[0,9,0,'#5af0e0',42,'la'],[0,38,10,'#9affee',26,'hd']],['Idle','Drift','Swoop','Lantern swing','Pulled back','Living world','Hurt','Crumble'],'Enemies');}yield;

 /* ===== SCARECROW REAPER: a stake with a crossbar in an old grave coat. He has one leg only, the stake; so he jerks forward ===== */
 {const sack=(x,y,z)=>hx(x>>1,y,z>>1)%9===0?PAL.K[1]:'K';
  const parts=[D('post',[0,0,0],-1,t=>{for(let y=-3;y<=15;y++)for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1]])if(y>-1||Math.abs(a)+Math.abs(b)<1)put(t,a,y,b,bark);for(const y of [5,6])for(let a=0;a<9;a++)put(t,cs(a*.7)*2,y,sn(a*.7)*2,'K');horn(t,[0,8,1],[3,10,3],[4,13,3],.7,.4,'W');put(t,4,14,3,PAL.M[3]);put(t,5,14,3,PAL.M[4]);}),
   D('bd',[0,14,0],'post',t=>{// the crossbar, a sack stuffed with straw, the open coat over it
     for(let x=-9;x<=9;x++)for(const [a,b] of [[0,0],[1,0],[0,1]])put(t,x,27+a,-1+b,bark);el(t,0,20.5,0,5.2,7,4,sack);el(t,0,25.4,0,6.2,3.4,4,sack);
     for(let y=11;y<=28;y++){const w=y>25?7.4-(y-25)*.7:5.8+(25-y)*.16,d=4.7+(25-y)*.05;for(let a=0;a<64;a++){const b=a/64*6.283,x=cs(b)*w,z=sn(b)*d;if(z>2.4&&Math.abs(x)<3.4-(y-18)*.06)continue;if(y<14&&hx(a>>1,y)%5<14-y)continue;put(t,x,y,z,(a+(y>>3))%11===0?PAL.C[1]:'C');put(t,x*.86,y,z*.86,'C');}}
     for(const s of [-1,1])for(let y=20;y<=28;y++){const x=3.4-(y-20)*.12;put(t,s*x,y,5.2,'C');put(t,s*(x+1),y,5,PAL.C[4]);}// collar
     for(let a=0;a<30;a++){const b=a/30*6.283;put(t,cs(b)*5.7,16+(a%2),sn(b)*4.6,'K');}put(t,1,15,5,'K');put(t,1,14,5,'K');put(t,-1,15,5,PAL.K[3]);put(t,-2,14,5,'K');
     for(const [x,y] of [[0,24],[0,21],[0,18]]){put(t,x-1,y,4,'#1a1218');put(t,x+1,y-1,4,'#1a1218');put(t,x,y,5,'#1a1218');}box(t,3,5,21,23,-5,-5,PAL.R[2]);put(t,3,23,-6,PAL.R[4]);put(t,5,21,-6,PAL.R[4]);
     straw(t,2,13,2,.15,-1,.35,6,6);straw(t,-2,13,1,-.2,-1,.2,6,6);straw(t,0,13,-2,0,-1,-.3,5,5);straw(t,0,28,2,.1,.4,.9,7,4);}),
   ...[[-5,13,-2],[0,13,-4.6],[5,13,-2]].map(([x,y,z],i)=>D('ct'+i,[x,y,z],'bd',t=>{for(let q=0;q<9+i%2*2;q++)for(let a=-3;a<=3;a++){if(q>5&&hx(a+i*7,q)%4<q-5)continue;const e=i===1?0:(i?1:-1);put(t,x+(e?0:a),y-q,z+(e?a*.8:0)-q*.12,(a+i)%3?'C':PAL.C[1]);if(q<6)put(t,x+(e?e:a),y-q,z+(e?a*.8:-1)-q*.12,'C');}})),
   D('nk',[0,28,0],'bd',t=>{box(t,0,1,27,31,0,1,bark);for(let a=0;a<22;a++){const b=a/22*6.283;for(let j=0;j<3;j++)put(t,cs(b)*(3.6+j*.3),28+j-(sn(b)>.6?1:0),sn(b)*(3.4+j*.3),j===2?PAL.R[4]:'R');}}),
   ...[0,1].map(i=>D('sc'+i,[i?-3:-2,i?21:28,i?-7:-4],i?'sc0':'bd',t=>{for(let q=0;q<8;q++)for(let a=0;a<4;a++){if(i&&q>5&&a%2)continue;put(t,-4+a,(i?21:28)-q,(i?-7:-4)-(i?0:q*.4),q%4===3?PAL.R[4]:'R');}})),
   D('hd',[0,31,0],'nk',t=>{// a sack, tied off below; button eye, torn eye, a mouth of big stitches with light behind it
     el(t,0,36,0,5.4,5.6,5,sack);el(t,0,33,1,4.2,3,4,sack);const fr=(x,y)=>{for(let z=9;z>-3;z--)if(raw(t,x,y,z))return z;return 0;};
     for(let x=-4;x<=4;x++){const y=32+R(Math.abs(x)*.55),z=fr(x,y);put(t,x,y,z,'#ff9a30',1);put(t,x,y-1,z,x%2?'#2a1410':'#ffce5a',x%2?0:1);if(x%2){put(t,x,y+1,z+1,PAL.L[1]);put(t,x,y,z+1,PAL.L[1]);put(t,x,y-1,z+1,PAL.L[1]);}}
     for(let y=36;y<=38;y++)for(let x=1;x<=3;x++){const z=fr(x,y);put(t,x,y,z,y===38&&x===3||y===36&&x===1?'#2a1410':x===2&&y===37?'#ffffff':'#ffb440',x===2&&y===37||!(y===38&&x===3||y===36&&x===1)?1:0);}
     for(let y=36;y<=38;y++)for(let x=-3;x<=-1;x++)put(t,x,y,fr(x,y)+(x===-2||y===37?1:0),x===-2&&y===37?'#1a1218':PAL.L[3]);for(let q=0;q<5;q++){put(t,-4+q*.5,40-q*.2,fr(-4+R(q*.5),40),PAL.L[1]);}for(const [x,y] of [[4,33],[4,35],[5,34]])put(t,x,y,fr(x,y),PAL.L[1]);
     straw(t,4,32,1,.9,-.5,.2,5,4);straw(t,-4,32,1,-.9,-.5,.2,5,4);straw(t,0,31,-3,0,-.8,-.6,5,4);}),
   D('ht',[0,40,-1],'hd',t=>{// wide hat with a broken brim and a crooked tip
     for(let x=-11;x<=11;x++)for(let z=-11;z<=11;z++){const q=Math.hypot(x,z),a=Math.atan2(z,x),e=10+sn(a*3+1)*.9;if(q>e||x>5&&z>3&&q>7)continue;put(t,x,40-R((q/10)**2*2.2*(1+.4*sn(a*2))),z-1,q>e-1?PAL.C[4]:'C');}
     horn(t,[0,40,-1],[0,49,-2],[4,53,-7],5.4,1.1,'C');horn(t,[4,53,-7],[6,54,-10],[8,51,-11],1,.6,'C');for(let a=0;a<36;a++){const b=a/36*6.283;put(t,cs(b)*5.6,42,sn(b)*5.6-1.2,'R');put(t,cs(b)*5.5,43,sn(b)*5.5-1.3,'R');}box(t,-3,-1,45,46,3,3,PAL.K[3]);put(t,-3,47,2,PAL.L[1]);}),
   ...T('a1',[7,27,0],'bd',t=>{for(let x=6;x<=15;x++){const r=2.5+(x-6)*.08;for(let a=0;a<22;a++){const b=a/22*6.283;put(t,x,27+sn(b)*r,cs(b)*r,'C');put(t,x,27+sn(b)*(r-1),cs(b)*(r-1),'C');}}el(t,7,27.4,0,3,3.2,3.2,'C');straw(t,6,30,0,.3,.7,.2,4,3);}),
   ...T('a2',[15,27,0],'*a1',t=>{for(let x=14;x<=21;x++){const r=2.7+(x-14)*.16;for(let a=0;a<26;a++){if(x>19&&hx(a>>1,x)%3===0)continue;const b=a/26*6.283;put(t,x,27+sn(b)*r-(x>17?(x-17)*.2:0),cs(b)*r,x>19?PAL.C[1]:'C');}}seg(t,[15,27,0],[24,27,0],1.1,1,bark);straw(t,20,27,0,.9,-.25,0,10,5);
     for(const [a,b] of [[-1.5,.6],[0,1.2],[1.5,.6]])horn(t,[24,27+b*.2,a*.6],[27,28.4+b,a*1.5],[28.4,25.6+b,a*1.3],.7,.45,'W');horn(t,[24,26.5,0],[25,24.4,.6],[27,24,.4],.7,.45,'W');}),
   // his scythe: a pole grown crooked, the blade as long as he is
   D('sy',[0,0,0],-1,t=>{horn(t,[-24,1,0],[-4,-2.4,0],[19,1.6,0],1,1.25,(x,y,z)=>(x+60)%7===0?PAL.W[1]:'W');for(const x of [-9,5]){for(let a=0;a<8;a++)put(t,x,(x<0?-.6:-.4)+sn(a*.785)*1.9,cs(a*.785)*1.9,a%2?'K':'L');horn(t,[x,0,1],[x,0,3.4],[x+1,0,4.6],.8,.6,'W');}
     box(t,18,21,0,3,-1,1,'I');for(let q=0;q<=27;q++){const u=q/27,z=1+q*1,x=20+sn(u*1.9)*4.4-u*u*3.4,w=4.8*(1-u)**.62+.5;for(let j=0;j<=w;j++){const e=j/w;put(t,x-j,1,z,e>.72?PAL.P[4]:e>.45?PAL.P[3]:PAL.I[3]);if(e<.5&&q<20)put(t,x-j,2,z,e<.2?PAL.I[2]:PAL.I[3]);}if(q===8||q===9||q===15)put(t,x-w,1,z,null);if(q%6===2&&q<20)put(t,x-1,2,z,PAL.R[2]);}
     for(let q=0;q<6;q++)put(t,17-(q%2),-1-q*.6,0,PAL.R[2+q%2]);},{glow:0}),
   D('st',[0,0,0],-1,t=>{for(let q=0;q<9;q++)put(t,(hx(q,1)%7)-3,(hx(q,2)%4),(hx(q,3)%7)-3,PAL.Y[2+q%3]);})];
  mk('scare','Scarecrow reaper',42,parts,'he stands still as long as you look at him. Turn your back and he jerks closer on his one wooden leg, until he can swing: one single, huge cut. Turn round in time and he freezes in the middle of it. A hit makes him wake up for a moment',[[1,36,7,'#ffb040',22,'hd']],['Still','Jerk','Reap','Awake','Hurt','Crumble'],'Enemies');}yield;

 /* ===== BONE KNIGHT: three of them make a wall of shields. Rusted plate over bare bones, a crest of thorns ===== */
 {const bone=(x,y,z)=>hx(x,y>>1,z)%11===0?PAL.B[0]:'B',plate=(x,y,z)=>hx(x>>1,y>>1,z>>1)%7===0?PAL.L[2]:hx(x,y,z)%13===0?PAL.K[2]:'S';
  const make=gh=>{const Z=[D('hip',[0,14,0],-1,t=>{el(t,0,14.4,0,3.6,2,2.4,bone);for(const s of [-1,1]){el(t,s*2.6,15,0,1.6,1.8,2,bone);for(let a=0;a<9;a++)for(let y=9;y<=14;y++)if(!(y<11&&a%3===0))put(t,s*(4.4-Math.abs(a-4)*.1+(14-y)*.16),y,(a-4)*.7,y===14?PAL.L[2]:'L');}for(let a=0;a<30;a++){const b=a/30*6.283;put(t,cs(b)*4.4,14.6,sn(b)*3.4,'L');put(t,cs(b)*4.4,15.4,sn(b)*3.4,a%5?'L':PAL.A[3]);}
     for(let y=4;y<=14;y++)for(let x=-2;x<=2;x++){if(y<7&&hx(x,y)%3===0)continue;put(t,x,y,3.4+(14-y)*.1,x===0&&y>8?PAL.P[3]:'V');}}),
    D('bd',[0,16,0],'hip',t=>{for(let y=16;y<=27;y++)put(t,0,y,-1.4,bone);for(let i=0;i<4;i++)for(let a=-1.9;a<=1.9;a+=.13){const w=4.9-i*.45;put(t,sn(a)*w,25.6-i*2.3-Math.abs(a)*.5,cs(a)*3.6-.4,bone);}
     // half a breastplate is left, the ribs show on the other side
     for(let y=18;y<=28;y++)for(let x=-6;x<=3;x++){const q=1-(x/6.2)**2;if(q<=0)continue;const z=4.6*Math.sqrt(q)-(y<20?(20-y)*.5:0);if(x>1&&hx(x,y)%2||y<20&&x>-1)continue;put(t,x,y,z,x===0?PAL.S[4]:plate);put(t,x,y,-z*.9,plate);}
     el(t,0,28,-.4,5.4,1.6,3,plate);for(let a=0;a<18;a++){const b=a/18*6.283;put(t,cs(b)*3.4,29.4,sn(b)*3,'S');}
     // ragged cape on the shoulders
     for(let y=15;y<=28;y++)for(let x=-5;x<=5;x++){if(y<19&&hx(x>>1,y)%4<19-y)continue;put(t,x,y,-4.6-(28-y)*.14,(x+20)%4===0?PAL.V[0]:'V');}}),
    D('hd',[0,29.4,0],'bd',t=>{el(t,0,34,0,3.7,3.7,3.8,bone);box(t,-2,2,30,31,0,3,bone);for(const s of [-1,1]){box(t,s*1,s*2,33,34,3,5,'#120c14');put(t,s*1.6,33,3,gh?'#ffffff':'#8af8ee',1);}put(t,0,32,3.6,'#120c14');for(let x=-2;x<=2;x++)put(t,x,31,3,x%2?PAL.B[4]:PAL.B[1]);
     // helmet: open face, nose guard, broken horn, crest
     for(let y=33;y<=39;y++)for(let a=0;a<44;a++){const b=a/44*6.283,r=4.5*Math.sqrt(Math.max(0,1-((y-34)/5.4)**2)),x=cs(b)*r,z=sn(b)*r;if(z>1.6&&y<36&&Math.abs(x)<3.4)continue;if(y<35&&x>2&&z<0&&hx(a,y)%2)continue;put(t,x,y,z,y===36?PAL.A[2]:plate);put(t,x*.8,y,z*.8,plate);}for(let y=32;y<=36;y++)put(t,0,y,4.8,'S');
     horn(t,[-4,37,0],[-8,38,0],[-9,43,1],1.4,.5,(x,y,z,u)=>u>.75?PAL.B[4]:'B');horn(t,[4,37,0],[6,38,0],[7,39,0],1.4,1.1,(x,y,z,u)=>u>.8?PAL.B[0]:'B');for(let q=0;q<9;q++){put(t,0,39.4-(q>5?(q-5)*.8:0)+(q%2),3-q,'R');put(t,0,40.4-(q>5?(q-5)*.8:0),3-q,PAL.R[3+q%2]);}}),
    D('jw',[0,31.4,.6],'hd',t=>{for(let x=-2;x<=2;x++)for(let z=0;z<=3;z++)if(Math.abs(x)===2||z===3){put(t,x,29.6,z,bone);if(z===3)put(t,x,30.5,z,x%2?PAL.B[4]:PAL.B[2]);}}),
    ...T('a1',[6,27,0],'bd',t=>{el(t,6.6,27.6,0,3,2.6,3.1,plate);for(let a=0;a<18;a++){const b=a/18*6.283;put(t,6.6+cs(b)*3.2,26,sn(b)*3.2,PAL.A[2]);}seg(t,[6.4,26,0],[7.4,19.4,0],1.3,1,bone);}),
    ...T('a2',[7.4,19.4,0],'*a1',t=>{el(t,7.4,19.4,0,1.5,1.5,1.5,plate);seg(t,[7.4,19,0],[7.4,12.6,0],1,.9,bone);for(let y=13;y<=17;y++)for(let a=0;a<14;a++){const b=a/14*6.283;put(t,7.4+cs(b)*1.9,y,sn(b)*1.9,y===17||y===13?PAL.S[4]:'S');}el(t,7.4,11.6,0,1.5,1.5,1.6,bone);}),
    ...T('l1',[2.8,13.6,0],'hip',t=>{seg(t,[2.8,13.4,0],[3,7.4,.4],1.3,1,bone);for(let y=9;y<=12;y++)for(let x=1.6;x<=4.4;x+=.7)put(t,x,y,2,plate);}),
    ...T('l2',[3,7.4,.4],'*l1',t=>{el(t,3,7.4,.6,1.6,1.6,1.7,plate);seg(t,[3,7,.3],[3,1.6,0],1.1,.9,bone);for(let y=2;y<=6;y++)for(let a=0;a<14;a++){const b=a/14*6.283;if(sn(b)<-.4)continue;put(t,3+cs(b)*1.9,y,sn(b)*1.9,y===6?PAL.S[4]:'S');}}),
    ...T('ft',[3,1.6,0],'*l2',t=>{el(t,3,.9,1,1.9,1.3,3,plate);put(t,3,1,4,'S');}),
    // long shield of black oak with a pale moon, long notched sword; both hang in space, the hands follow
    D('sd',[0,0,0],-1,t=>{for(let y=-13;y<=11;y++)for(let x=-7;x<=7;x++){const w=y>6?7:y>-4?7-(6-y)*.08:6.2*(1-((-4-y)/9.6)**1.7);if(Math.abs(x)>w)continue;const z=2.4-x*x*.05,e=Math.abs(x)>w-1||y===11||y===-13,m=Math.hypot(x,y-2),mo=m<4.4&&Math.hypot(x-2,y-3)>3.6;if(y<-8&&x>3)continue;if(x>5&&y>8)continue;put(t,x,y,z,e?'I':mo?PAL.B[4]:(x+20)%4===0?PAL.V[0]:'V');put(t,x,y,z-1,e?'I':'W');if(e&&(x+y+40)%5===0)put(t,x,y,z+1,PAL.S[4]);}
     for(const [x,y] of [[-5,7],[-4,6],[-3,5],[3,-3],[4,-2],[4,-1]])put(t,x,y,2.4-x*x*.05,PAL.W[4]);for(let y=-2;y<=3;y++)put(t,0,y,-.6,'L');}),
    D('sw',[0,0,0],-1,t=>{for(let y=4;y<=29;y++){const w=y>26?(29-y)*.4:1.5;for(let x=-2;x<=2;x++)if(Math.abs(x)<=w){if(hx(x,y>>1)%9===0&&Math.abs(x)>1)continue;put(t,x,y,0,Math.abs(x)<1?PAL.S[2]:x<0?PAL.P[4]:PAL.P[2]);}if(y<18&&y%5===1)put(t,0,y,0,PAL.G[4],1);}for(let x=-4;x<=4;x++)put(t,x,3,0,Math.abs(x)===4?PAL.A[4]:'A');put(t,-4,4,0,'A');put(t,4,4,0,'A');for(let y=-2;y<=2;y++)put(t,0,y,0,y%2?'L':PAL.L[4]);el(t,0,-3.4,0,1.2,1.2,1.2,'A');})];
   if(gh)for(const p of Z){p.v=ghost(p.v,PAL.G,1);p.gl=1;p.bk=[{v:p.v,mx:I4}];}return Z;};
  const mo=(id,name,ps,info,gh)=>mk(id,name,36,ps,info,[[0,33,5,'#6af4e8',gh?34:18,'hd']],['Guard','March','Stab','Shield bash','Fall apart','Stand up','Hurt','Crumble'],'Enemies');
  mo('bknight','Bone knight',make(0),'three of them walk side by side behind their shields and stab one after the other. Beaten, a knight falls to bones and stands up again, unless you also beat his ghost in the other world. Heavy blows push the shield aside');yield;
  mo('bknight_g','Bone knight, his ghost',make(1),'what is left of a beaten knight in the other world. No time to lose: beat him here too, or he stands up again',1);}yield;

 /* ===== ROOT WITCH: from the hips up a woman of pale bark, from the hips down a trunk that walks on six roots ===== */
 {const skin=(x,y,z)=>{const q=sn(y*.5+x*.3)+sn(x*.9-y*.2);return q>1.3?PAL.Z[1]:'Z';},rb=(x,y,z,t)=>t>.9?PAL.W[1]:(R(t*14)%4===0?PAL.E[2]:'W');
  const parts=[D('tr',[0,16,0],-1,t=>{for(let y=9;y<=27;y++){const r=3.4+((27-y)/18)**1.8*5.2;for(let a=0;a<64;a++){const b=a/64*6.283,q=r*(1+.13*sn(b*5+y*.13)+.06*sn(b*9)),c=(sn(b*5+y*.13)<-.55)?PAL.E[1]:bark;for(let j=0;j<2.4;j++)put(t,cs(b)*(q-j),y,sn(b)*(q-j),c);}}
     // a hollow in the trunk with light in it
     for(let y=13;y<=21;y++)for(let x=-2;x<=2;x++){const q=Math.hypot(x/2.6,(y-17)/4.6);if(q>1)continue;for(let z=4;z<=10;z++)put(t,x,y,z,null);put(t,x,y,4,q>.6?PAL.V[2]:q>.3?PAL.V[4]:'#ffffff',1);}for(const [x,y] of [[-3,19],[3,14],[-3,14]])put(t,x,y,6.4,PAL.W[4]);
     for(let i=0;i<5;i++){const a=i*1.3+.4;horn(t,[cs(a)*6,11,sn(a)*6],[cs(a)*8,15,sn(a)*8],[cs(a+.3)*6,21,sn(a+.3)*6],1,.5,'W');}for(const [a,y] of [[2.3,19],[2.9,15],[4.4,17]]){const x=cs(a)*6,z=sn(a)*6;for(let q=-2;q<=2;q++)for(let e=0;e<=2;e++)put(t,x+q*sn(a)+cs(a)*e,y,z-q*cs(a)+sn(a)*e,e===2?'#ff9ab8':'#a83a5a',e===2?1:0);}
     for(let a=0;a<14;a++){const b=a/14*6.283;for(let q=0;q<3+a%3;q++)put(t,cs(b)*(4.2+q*.5),26-q*1.3,sn(b)*(4.2+q*.5),'M');}}),
   D('bd',[0,27,0],'tr',t=>{horn(t,[0,26,0],[0,31,.6],[0,39,0],3.3,3.1,skin);el(t,0,37.5,.2,5,3.4,3.3,skin);for(const s of [-1,1])el(t,s*2.2,35.6,2,1.9,2,1.8,skin);
     // bark grows up over one side of her, moss round the hips
     horn(t,[-3,26,1],[-5,33,2],[-3.6,40,1],1.6,1,'W');horn(t,[-2,27,3],[-2.6,31,4.4],[.6,35,4.6],.9,.5,'W');horn(t,[3,27,2],[4,30,2.8],[2.4,33,3.6],.8,.4,'W');put(t,0,33.6,4,PAL.V[3],1);put(t,0,32.6,3.8,PAL.V[4],1);for(const s of [-1,1]){horn(t,[s*4.6,39.6,-1],[s*7,43,-2],[s*8,47,-1],1.1,.45,'W');horn(t,[s*5.6,41,-1],[s*8,42,1],[s*10,44,1],.7,.4,'W');put(t,s*8,48,-1,PAL.M[4]);put(t,s*10,45,1,PAL.M[4]);}}),
   D('hd',[0,41,0],'bd',t=>{seg(t,[0,39,0],[0,43,0],1.5,1.4,skin);el(t,0,46.4,.6,3.4,4.3,3.5,'Z');const fr=(x,y)=>{for(let z=7;z>-2;z--)if(raw(t,x,y,z))return z;return 0;};
     for(let x=-4;x<=-1;x++)for(let y=43;y<=51;y++){const z=fr(x,y);if(z)put(t,x,y,z+(x<-1?1:0),(y+x+20)%3===0?PAL.E[1]:'W');}// half of her face is bark
     for(let x=1;x<=2;x++){put(t,x,47,fr(x,47),'#ffd070',1);put(t,x,48,fr(x,48),'#1a1218');}put(t,3,48,fr(3,48),'#1a1218');put(t,-2,47,fr(-2,47),'#c08aff',1);put(t,-2,46,fr(-2,46),'#120c14');for(let x=-1;x<=2;x++)put(t,x,44,fr(x,44),x===2?PAL.Z[1]:'#3c1220');put(t,1,45,fr(1,45)+0,PAL.Z[4]);
     // crown of branches with small lights
     for(const [x,b,c,l] of [[-3,[-7,54,-1],[-6,60,1],1],[3,[7,54,-1],[6.6,59,1],1],[-1.4,[-3,56,-2],[-1.6,63,-1],0],[1.6,[3,55,-2],[2.6,61,-2],0]]){horn(t,[x,49,0],b,c,1.1,.45,'W');if(l){horn(t,[(x+b[0])/2,53,-.6],[b[0]*1.3,54,1],[b[0]*1.5,57,2],.7,.4,'W');put(t,c[0],c[1]+1,c[2],PAL.V[4],1);}}for(let x=-4;x<=4;x++)put(t,x,50-Math.abs(x)*.2,2.8-Math.abs(x)*.5,'W');put(t,0,51,3,PAL.V[3],1);}),
   // hair of moss and thin roots
   ...[[-3.4,48,-1],[-2.4,49,-3],[0,49.5,-3.6],[2.4,49,-3],[3.4,48,-1]].map(([x,y,z],i)=>D('ha'+i,[x,y,z],'hd',t=>{const L=17+(i*5)%7;for(let q=0;q<L;q++)for(let a=-1;a<=1;a++){if(q>L-5&&(a+q)%2)continue;const s=sn(q*.35+i*2)*.9;put(t,x+a+s,y-q,z-Math.min(3,q*.3),a?(q%4?'M':PAL.M[1]):q%5===0?PAL.W[3]:'M');}})),
   ...T('a1',[5,38.4,0],'bd',t=>{seg(t,[5,38.4,0],[9.6,31.4,0],1.5,1.15,skin);horn(t,[5,40,0],[8,38,1],[9.4,33,1],.7,.45,'W');}),
   ...T('a2',[9.6,31.4,0],'*a1',t=>{seg(t,[9.6,31.4,0],[11,23,2.4],1.2,.9,skin);horn(t,[9,31,1],[11.4,28,2.4],[11.6,24,3.6],.7,.45,'W');for(const [d,e] of [[-1.6,0],[-.5,.8],[.7,.9],[1.8,.1]])horn(t,[11,23,2.6],[11+d,20,4+e],[11+d*1.5,15.6-e,4.4+e],.75,.42,(x,y,z,u)=>u>.7?PAL.W[1]:'W');})];
  // six roots, each of two pieces; the feet are set down one after the other
  for(let i=0;i<6;i++){const a=i/6*6.283+.52,c=cs(a),s=sn(a);parts.push(D('r'+i,[c*4,12,s*4],'tr',t=>{horn(t,[c*4,12,s*4],[c*9,17,s*9],[c*14,13,s*14],2.6,2,rb);horn(t,[c*7,14.4,s*7],[c*9+s*2,17.4,s*9-c*2],[c*11+s*3,16.4,s*11-c*3],.7,.4,'W');}),D('q'+i,[c*14,13,s*14],'r'+i,t=>{horn(t,[c*14,13,s*14],[c*18,8,s*18],[c*19,0,s*19],2.1,1,rb);horn(t,[c*18.4,5,s*18.4],[c*20+s*2,2,s*20-c*2],[c*23+s*2,.4,s*23-c*2],.9,.45,'W');horn(t,[c*18.4,4,s*18.4],[c*20-s*2,2,s*20+c*2],[c*22-s*3,.4,s*22+c*3],.8,.45,'W');}));}
  const RW=mk('rwitch','Root witch',62,parts,'half woman, half trunk. She keeps away and lets the wood fight for her: walls of roots that you have to cut or slip past in the other world, rows of thorns, and puppets on threads. When she falls, her puppets fall too',[[0,17,6,'#b06aff',40,'tr'],[1,47,5,'#ffd070',14,'hd']],['Idle','Walk','Root wall','Thorn row','Raise puppet','Into the ground','Hurt','Crumble'],'Enemies');window.__rw=RW;}yield;

 /* ===== ROOT PUPPET: a doll of twigs with a walnut for a head; three threads go up into nothing ===== */
 {const parts=[D('bd',[0,8,0],-1,t=>{horn(t,[0,7,0],[1,11,.5],[0,14,0],1.7,2.1,bark);for(let a=0;a<14;a++){const b=a*.45;put(t,cs(b)*2.4,9+(a>>2),sn(b)*2.2,'K');}put(t,0,11.4,2.4,PAL.V[4],1);put(t,0,10.4,2.4,PAL.V[3],1);}),
   D('hd',[0,14.6,0],'bd',t=>{el(t,0,18,0,3.4,3.7,3.3,(x,y,z)=>x===0||(sn(y*1.4+x)>.6)?PAL.K[1]:'K');for(const s of [-1,1]){put(t,s*1.6,18,3,'#120c14');put(t,s*1.6,19,3,'#120c14');put(t,s*1.6,18.4,2.2,'#c08aff',1);}for(let x=-1;x<=1;x++)put(t,x,16,3.1,x%2?'#120c14':PAL.B[3]);horn(t,[0,21,0],[1,23,0],[3,24,-1],.7,.4,'W');put(t,3,25,-1,PAL.M[4]);put(t,4,24,-1,PAL.M[3]);}),
   ...T('a1',[2.4,13,0],'bd',t=>{seg(t,[2.4,13,0],[5.4,10.4,0],.9,.8,'W');}),...T('a2',[5.4,10.4,0],'*a1',t=>{seg(t,[5.4,10.4,0],[6.4,6.8,1],.8,.7,'W');for(const d of [-1,0,1])horn(t,[6.4,6.8,1],[6.6+d,5.4,1.8],[6.4+d*1.4,4,1.6],.5,.4,(x,y,z,u)=>u>.6?PAL.B[4]:'W');}),
   ...T('l1',[1.3,8,0],'bd',t=>seg(t,[1.3,8,0],[1.8,4.4,.6],.9,.8,'W')),...T('l2',[1.8,4.4,.6],'*l1',t=>{seg(t,[1.8,4.4,.6],[1.8,.8,0],.8,.8,'W');box(t,1,2,0,0,0,2,'W');}),
   D('th',[0,14,0],-1,t=>{for(const [x,y0,z] of [[0,24,0],[-6,14,0],[6,14,0]])for(let y=y0;y<=58;y++)if((y+Math.abs(x))%4!==3||y<50)put(t,x*(1-(y-y0)*.012),y,z,y>50?'#4a2a7a':'#c08aff',1);})];
  mk('rpup','Root puppet',26,parts,'a doll of twigs that a Root witch pulls out of the ground. It hangs on her threads and jumps at you. Weak alone; it falls apart when she is beaten',[[0,11,3,'#b06aff',12,'bd']],['Idle','Run','Leap','Out of the ground','Hurt','Crumble'],'Enemies');}yield;

 /* ===== GHOST BAT: thin bones, the skin of the wings is only cold light; ears like torn leaves ===== */
 {const bo=(x,y,z)=>'B',SK=(e,h)=>e>.86?PAL.G[4]:e>.5?PAL.G[3]:h%3?PAL.G[2]:PAL.X[4],g=(v,n,piv,par)=>glass(n,v,piv,par);
  const parts=[D('bd',[0,13,0],-1,t=>{for(let z=-6;z<=3;z++)put(t,0,14.6-Math.abs(z)*.1,z,'B');for(let i=0;i<4;i++)for(let a=-2;a<=2;a+=.2)put(t,sn(a)*(3.2-i*.4),12.4+cs(a)*2.4,2-i*2,'B');el(t,0,12.4,-1,1.5,1.5,2.6,(x,y,z)=>[PAL.G[(x+z+8)%2?4:3],1]);for(let z=0;z<7;z++)put(t,0,14-z*.35,-7-z,z>4?PAL.B[1]:'B');for(const s of [-1,1])horn(t,[s*2,12,2],[s*3,14,1],[s*2,15.6,1],.8,.6,'B');}),
   D('hd',[0,14.6,3.4],'bd',t=>{el(t,0,15.6,6,2.9,2.8,3,'B');el(t,0,14.4,8.6,1.6,1.3,1.6,'B');for(const s of [-1,1]){box(t,s*1,s*2,15,16,7,9,null);box(t,s*1,s*2,15,16,7,7,'#0a0810');put(t,s*2,16,7,'#ffffff',1);put(t,s*1,15,7,PAL.G[4],1);put(t,s*1,12.6,9,PAL.B[4]);put(t,s*1,11.6,9,PAL.B[4]);}put(t,0,15,10,'#120c14');}),
   D('jw',[0,13.4,6],'hd',t=>{for(let z=5;z<=9;z++)for(const s of [-1,1]){put(t,s,12.6,z,'B');if(z===9)put(t,0,12.6,z,'B');if(z%2)put(t,s,13.4,z,PAL.B[4]);}})];
  const ear=V(-1,14,-4,10,30,8);for(let q=0;q<=9;q++){const w=2.1*sn(Math.min(1,q/9*1.15+.12)*PI)+.4;for(let a=-w;a<=w;a+=.5)put(ear,2+q*.42+a*.7,17.6+q*.95,4-q*.35-Math.abs(a)*.2,Math.abs(a)>w-.7?PAL.G[4]:PAL.G[2]);}{const e=crop(ear);parts.push(glass('erR',e,[2,17.6,4],'hd'),glass('erL',k.mir(e),[-2,17.6,4],'hd'));}
  const tri=(v,a,b,c,f)=>{const n=Math.ceil(Math.max(Math.hypot(...a.map((q,i)=>q-b[i])),Math.hypot(...a.map((q,i)=>q-c[i])),Math.hypot(...b.map((q,i)=>q-c[i])))*1.8);for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,q=1-u-w,p=o=>q*a[o]+u*b[o]+w*c[o],col=f(q,u,w,p(0),p(2));if(col)put(v,p(0),p(1),p(2),col);}};
  const S=[2,15,1],E=[10,17,3],F1=[23,16,4],F2=[22,15,-5],F3=[15,14.6,-11],M=[2,13,-6],hole=(x,z)=>(hx(R(x/2),R(z/2),5)%13===0),skin=(q,u,w,x,z)=>{const e=1-q;if(hole(x,z)&&e>.25)return null;if(e>.93&&hx(R(x),R(z))%3===0)return null;return SK(e,hx(R(x),R(z)));};
  const b1=V(-1,8,-14,26,24,10),b2=V(-1,8,-14,28,24,10),s1=V(-1,8,-14,26,24,10),s2=V(-1,8,-14,28,24,10);seg(b1,S,E,1,.8,'B');seg(b2,E,F1,.8,.5,'B');seg(b2,E,F2,.6,.45,'B');seg(b2,E,F3,.6,.45,'B');horn(b2,E,[10.6,20,4],[11.6,20,6],.7,.45,'B');for(const f of [F1,F2,F3])put(b2,...f,PAL.B[4]);lit(b1);lit(b2);tri(s1,E,F3,M,skin);tri(s1,S,E,M,(q,u,w,x,z)=>skin(.6,u,w,x,z));tri(s2,E,F1,F2,skin);tri(s2,E,F2,F3,skin);
  for(const [q,n] of [[1,'R'],[-1,'L']]){const m=v=>q>0?crop(v):k.mir(crop(v)),pv=p=>[q*p[0],p[1],p[2]];parts.push(k.P('w1'+n,m(b1),pv(S),'bd'),glass('s1'+n,m(s1),pv(S),'w1'+n),k.P('w2'+n,m(b2),pv(E),'w1'+n),glass('s2'+n,m(s2),pv(E),'w2'+n));}
  parts.push(...T('ft',[1.6,11.6,-3],'bd',t=>{seg(t,[1.6,11.6,-3],[2,9,-3.6],.6,.5,'B');for(const d of [-1,0,1])horn(t,[2,9,-3.6],[2+d,8,-2.4],[2+d*1.2,6.6,-3],.5,.4,PAL.B[4]);}));
  mk('bat_ghost','Bat, long dead',26,parts,'the bat of this wood died many years ago and never noticed. Thin bones, its wings are only light now. It still behaves like a bat',[[0,12,0,'#5af0e0',26,'bd']],['Idle','Move','Attack','Hurt','Crumble'],'Enemies');}yield;

 /* ---------- what they set off ---------- */
 // thorns that shoot up in a row; the root wall is made of the same wood
 {const mkT=(sd)=>D('b',[0,0,0],-1,t=>{for(let i=0;i<5;i++){const a=i*1.256+sd,h=i?11+hx(i,sd)%7:21,x=i?cs(a)*3.4:0,z=i?sn(a)*3.4:0;horn(t,[x,-2,z],[x*1.5,h*.5,z*1.5],[x*(i?2.2:1)+sn(sd+i),h,z*(i?2.2:1)],i?1.4:2.2,.5,(X,y,Z,u)=>u>.8?PAL.B[4]:u>.68?'B':bark);}for(let i=0;i<7;i++)put(t,cs(i*.9)*5,0,sn(i*.9)*5,PAL.E[2]);});
  mk('g_thorn','Thorn row',22,[mkT(0)],'the Root witch and the old tree drive them out of the ground, one behind the other',[],['Shoot up'],'Traps & machines');
  mk('g_rwall','Root wall of the witch',34,[D('b',[0,0,0],-1,t=>{for(let i=0;i<4;i++){const x=-6+i*4,h=27+hx(i,4)%7;horn(t,[x,-3,(i%2)*2-1],[x+(i%2?5:-5),h*.5,(i%2?-3:3)],[x+(i%2?-3:3),h,0],2.5,.8,(X,y,Z,u)=>u>.88?PAL.M[3]:bark);horn(t,[x,h*.55,0],[x+3,h*.6,4],[x+2,h*.72,7],.9,.4,'W');}for(let y=6;y<26;y+=6)horn(t,[-7,y,1],[0,y+3,3],[7,y+1,0],1,.8,'W');put(t,0,16,4,PAL.V[4],1);put(t,-3,12,3,PAL.V[3],1);put(t,3,21,3,PAL.V[3],1);k.tidy(t,6);})],'raised by the Root witch, stands in one world only. Strike it three times or step into the other world',[[0,16,5,'#b06aff',20,0]],['Grow'],'Traps & machines');
  mk('g_bones','Heap of bones',10,[D('b',[0,0,0],-1,t=>{const bn=(x,y,z,a,l,d=0)=>{for(let q=-l;q<=l;q++)put(t,x+cs(a)*q,y+d*q,z+sn(a)*q,'B');for(const s of [-1,1])el(t,x+cs(a)*l*s,y+d*l*s,z+sn(a)*l*s,1.3,1,1.3,'B');};bn(-3,1,2,.4,4);bn(3,1,-2,1.8,4);bn(1,2,3,2.6,4,.1);bn(-2,3,-1,1.1,4,.12);bn(3,3,1,.1,3);for(let i=0;i<4;i++)for(let a=0;a<2.6;a+=.2)put(t,-5+i*2.6+cs(a)*.4,1+sn(a)*3.4,-4+cs(a)*3,'B');el(t,1,5,0,3.2,3,3.2,'B');for(const s of [-1,1]){put(t,1+s*1.4,5,3,'#120c14');put(t,1+s*1.4,6,3,'#120c14');}for(let x=0;x<=2;x++)put(t,x,3,3,x%2?PAL.B[4]:PAL.B[1]);el(t,1,7.4,-.4,3.8,1.6,3.8,'S');el(t,-6,1,-3,3.4,1.4,3,'S');box(t,5,7,0,1,3,9,'V');for(let q=0;q<13;q++)put(t,-9+q,.6,6-q*.3,q<3?'L':q===3?'A':PAL.P[3]);}),
    ...k.fire('f',6,[[1,7,0,9,1.6,6,.4]],k.COLD,[1,7,0],-1)],'what is left of a Bone knight. He is not finished: go to the other world and beat his ghost too',[[1,8,0,'#6af4e8',26,0]],['Waiting','Still'],'Traps & machines',{m:{}});
  mk('g_bfire','Ghost fire',14,[...k.fire('f',8,[[0,0,0,12,2.4,8,.2],[3,0,1,7,1.6,5,1.1],[-3,0,-1,8,1.7,5,2.3]],k.COLD,[0,0,0],-1)],'burns cold. Willow wisps and the tree king leave it on the ground',[[0,5,0,'#5af0e0',34,0]],['Burn'],'Traps & machines');
  if(VW&&window.__rw){const M=window.__rw,Q=window.__greg;for(let i=0;i<5;i++)k.add(M,Q.g_thorn,'x5t'+i);k.add(M,Q.g_rwall,'x5w0');k.add(M,Q.g_rwall,'x5w1');k.add(M,Q.g_rwall,'x5w2');k.addR(M,Q.rpup,'x7p');}}yield;
};

/* ---------- movement ---------- */
const NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001],IDS=new Set(['lghost','scare','bknight','bknight_g','rwitch','rpup','bat_ghost','g_thorn','g_rwall','g_bones','g_bfire']);
// keys [time, value, 1 = hard blow]: soft between keys, a blow gets faster until it hits
const hit=(p,K)=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a0,x0]=K[i],[a1,x1,h]=K[i+1],u=cl((p-a0)/(a1-a0));return x0+(x1-x0)*(h?u*u*u:u*u*(3-2*u));},mx=(a,b,q)=>a.map((v,i)=>v+(b[i]-v)*q),jolt=(p,f=38,k=7)=>p>0&&p<.6?sn(p*f)*Math.exp(-p*k):0;
window.GFOE_POSE=(I,S,t,a,m)=>{const id=m.id;if(window.CINE_POSE&&CINE_POSE(I,S,t,a,m))return true;if(window.GMOB_POSE&&GMOB_POSE(I,S,t,a,m))return true;if(window.GBOSS_POSE&&GBOSS_POSE(I,S,t,a,m))return true;if(!IDS.has(id))return false;const ig=I.ig,g=GRIG(m,S),on=(n,q,r=NO,o=NO)=>S(n,r,o,q?ON:OF),L=(n)=>ig?t:t%n,w0=I.wt??t,hr=I.hr??(a==='Hurt'?t%1.2:9),hu=hr<.05?hr/.05:hr<.9?Math.exp(-(hr-.05)*5.5)*cs((hr-.05)*13):0;
 if(a==='Hurt'&&!ig)I.tint=[1,1,1,Math.max(0,hu)*.6];
 if(id==='lghost'){let p=0,gh=ig?I.gh??1:a==='Living world'?0:1,b1=[.1,0,0],b2=[.08,0,0],h=[-.1,sn(t*.9)*.35,sn(t*.7)*.12],jw=.12+Math.max(0,sn(t*1.7))**6*.5,aU=[-.5,0,.1],aF=[-.5,0,0],P=[0,5+sn(t*1.8)*1.4,0],lr=[sn(t*1.5)*.12,0,sn(t*1.9+1)*.14],phi=null,st=1;
  if(a==='Drift'){b1=[.42+sn(t*2.2)*.06,0,sn(t*1.6)*.12];b2=[.18,0,0];h=[-.45,sn(t*1.1)*.2,0];aU=[-1.1,0,.05];aF=[-.35,0,0];lr=[.5+sn(t*2.6)*.12,0,sn(t*1.9)*.16];}
  if(a==='Swoop'){p=L(2.4);const u=hit(p,[[0,0],[.45,-1],[.72,-1.15],[.92,1.2,1],[1.25,1],[1.8,0],[9,0]]),d=Math.max(0,u),k=Math.max(0,-u);b1=[.1-.55*k+.85*d,0,0];b2=[.08-.35*k+.2*d,0,0];h=[-.1+.3*k-.75*d,0,jolt(p-.3,60,2)*.1];jw=.15+.5*k+.75*d;aU=[-.5-2.1*k-.95*d,0,.1+.55*k-.05*d];aF=[-.5+.1*k+.35*d,0,0];lr=[.2-.4*k+.7*d,0,jolt(p-.92)*.5];st=1+.28*d;P[2]=(ig?0:1)*9*d-4*k;P[1]+=3*k-1.5*d;}
  if(a==='Lantern swing'){p=L(3);const on1=ez(p/.5)*(1-ez((p-2.3)/.5)),sp=p<.7?0:Math.min(1.6,p-.7);phi=p<.7?-1.2*ez(p/.7):-1.2+sp*8.4-(sp>1.4?0:0);const r=15*on1;P=[sn(phi)*r,5+on1*2,cs(phi)*r];b1=[.1-1.35*on1,0,0];b2=[.08-.1*on1,0,0];h=[-.1+.75*on1,0,0];lr=[-1*on1,phi*on1,0];aU=[-.5-1.4*on1,0,.5*on1];aF=[-.2,0,0];jw=.7*on1;}
  if(a==='Pulled back'){p=L(1.9);gh=ig?gh:.42+.1*sn(t*17)*Math.exp(-p*1.4);b1=[.1+sn(t*13)*.22,sn(t*11)*.3,sn(t*9)*.25];b2=[sn(t*12)*.25,0,sn(t*14)*.2];h=[.35,sn(t*10)*.4,0];jw=.8;aU=[-1.6+sn(t*15)*.4,0,.7];aF=[-.8,0,0];lr=[sn(t*21)*.16,0,sn(t*26)*.18];P[1]=2.2+Math.abs(sn(t*9))*1.2;}
  if(a==='Living world'||gh<.02){P=[0,1+Math.max(0,sn(t*1.4))*2.4,0];lr=[sn(t*1.4)*.1,0,sn(t*2.1)*.12+(Math.floor(t*.7)%4===0?sn(t*34)*.09:0)];}
  if(hu){b1[0]-=.7*hu;b2[0]-=.4*hu;h[0]-=.4*hu;lr[2]+=.5*hu;jw+=.4*Math.abs(hu);}
  g.s('la',lr,P);S('ri',[sn(t*3.1)*.12+(a==='Drift'?.5:0),0,0]);const A=g.w('la',[0,11,2]);const q=ez(gh),sc=q<.03?OF:[q*(1+.0*st),q*(a==='Swoop'?st:1),q];S('g1',[b1[0],(phi??0)+b1[1],b1[2]],[A[0],A[1]-11,A[2]-2],sc);S('g2',b2);S('hd',h);S('jw',[jw,0,0]);
  for(const [n,q2] of [['R',1],['L',-1]]){const w=sn(t*2+q2)*.12;S('a1'+n,[aU[0]+w,q2*-aU[1],q2*aU[2]]);S('a2'+n,[aF[0]+sn(t*2.3+q2)*.15,0,0]);}for(let i=0;i<4;i++)S('sh'+i,[.25+sn(t*2.6-i*1.3)*.22+b1[0]*.7,0,sn(t*1.9+i*2)*.16]);const f=Math.floor(t*13)%6;for(let i=0;i<6;i++)S('f'+i,NO,NO,i===f?(gh<.5?[.7,.55,.7]:ON):OF);I.lk=.35+.65*gh;return true;}

 if(id==='scare'){let ps=[0,0,0],py=0,b=[0,0,0],h=[.12,0,.14],C=[0,29.4,-3.6],r=[PI/2,0,0],pz=0,gr=0,df=0;const wb=sn(w0*1.6)*.05+sn(w0*2.7)*.03;let p=0;
  const still=()=>{h=[.16+wb*.3,0,.16];};still();
  if(a==='Jerk'||a==='Awake'){const dur=a==='Awake'?.2:.3,n=Math.floor(t/dur),u=ez(cl((t-n*dur)/.09)),rn=(q,s)=>((hx(q,s,3)%100)/50-1),v=(s,k)=>k*(rn(n-1,s)+(rn(n,s)-rn(n-1,s))*u);ps=[v(1,.16)+.1,v(2,.12),v(3,.2)];b=[v(4,.12)+.12,v(5,.28),0];h=[v(6,.35),v(7,.7),v(8,.45)];C=[0,29,-3.6];r=[PI/2+v(9,.3),v(5,.12),v(10,.16)];py=sn(cl((t-n*dur)/(dur*.6))*PI)*3.4;}
  if(a==='Reap'){p=L(2.6);// swings back with the whole body, stands on edge for a breath, then one cut through everything
   const f=hit(p,[[0,1.2],[.55,2.5],[.95,2.75],[1.14,-2.1,1],[1.5,-2.2],[2.1,-1.4],[2.6,1.2],[99,1.2]]),k=hit(p,[[0,0],[.45,1],[2,1],[2.5,0],[99,0]]),d=hit(p,[[0,0],[.95,0],[1.14,1,1],[1.7,1],[2.3,0],[99,0]]);const ph=f,H=26-12.5*d-(1-k)*0,o=11.5;b=[.05+.42*d,f*.42*k,0];ps=[.06*d,f*.12*k,-.14*k+.24*d];h=[-.05+.1*d,-f*.32*k+jolt(p-.6,70,1)*.06,.2-.4*d];
   const S0=[sn(ph)*o+0,H,cs(ph)*o*.8+1],R0=[.08-.16*d,ph-PI/2,.42*(1-d)*k];C=mx([0,29.4,-3.6],S0,k);r=[mx([PI/2],[R0[0]],k)[0],mx([0],[R0[1]],k)[0],R0[2]];gr=k;py=k*1.2*(1-d)+jolt(p-1.14)*1.4;df=d;}
  if(hu){ps[0]-=.35*hu;b[0]-=.3*hu;h[2]+=.7*hu;}
  g.s('post',ps,[0,py,pz]);g.s('bd',b);S('nk',[0,0,0]);S('hd',h);S('ht',[-.04+wb*.6+df*.25,0,.06]);g.s('sy',r,C);
  const G1=gr>.5?g.w('sy',[5,0,2.5]):null,G2=gr>.5?g.w('sy',[-9,0,2.5]):null,oR=mx(g.w('sy',[15,1.4,0]),G1||g.w('sy',[15,1.4,0]),gr),oL=mx(g.w('sy',[-15,1.4,0]),G2||g.w('sy',[-15,1.4,0]),gr);g.rch('a1R','a2R',[25,26.6,0],oR,[.2,.9-gr*1.6,-.6],[0,1,-.2]);g.rch('a1L','a2L',[-25,26.6,0],oL,[-.2,.9-gr*1.6,-.6],[0,1,-.2]);
  for(let i=0;i<3;i++)S('ct'+i,[(i===1?.12:0)+wb*2+sn(w0*2.1+i)*.08+df*.5,0,(i-1)*(.12+wb)+b[1]*.3]);S('sc0',[.25+wb*3+Math.abs(b[1])*.4,0,sn(w0*2.2)*.2-b[1]*.6]);S('sc1',[.2+wb*3,0,sn(w0*2.2-1)*.3-b[1]*.5]);for(let i=0;i<1;i++)S('st',NO,NO,py>.4||!ig&&a==='Jerk'?ON:OF);return true;}

 if(id==='bknight'||id==='bknight_g'){let hy=0,hz=0,hr2=[.04,0,0],b=[.12,.22,0],h=[-.1,-.2,0],jw=.05+Math.max(0,sn(t*1.6+(I.sl||0)))**10*.35,sP=[-4.5,16,9.5],sR=[0,.05,0],wP=[8.5,22,6],wR=[1.32,-.12,0],fR=[3.4,0,-2.4],fL=[-3.4,0,3],kr=0,fall=0,br=sn(t*1.7)*.2;
  if(a==='March'){const w=(I.wp??t*1.15),st=(w%1),s1=w%2<1;// one foot after the other, the whole weight falls on it, shields clatter
   const u=ez(cl((st-.18)/.5)),z=q=>q*8.6,A1=z(-1+2*u)*.5,B1=z(1-2*st)*.5;const lift=sn(cl((st-.18)/.5)*PI)*3;if(s1){fR=[3.4,lift,A1];fL=[-3.4,0,B1];}else{fL=[-3.4,lift,A1];fR=[3.4,0,B1];}const lnd=st>.68?Math.exp(-(st-.68)*14):st<.1?.0:0;hy=-1.3-lnd*1.1+.5*sn(st*PI);hr2=[.06,(s1?1:-1)*.12*(u*2-1),(s1?-1:1)*.05];b=[.18+lnd*.05,.2,0];sP[1]-=lnd*1.1;sP[2]+=.4*u;sR=[.04*lnd,.05,(s1?1:-1)*.03];h=[-.14+lnd*.08,-.2,0];wP[1]-=lnd*.8;}
  if(a==='Stab'){const p=L(1.9),u=hit(p,[[0,0],[.42,-1],[.62,-1.1],[.74,1.2,1],[1.05,1.1],[1.5,0],[99,0]]),d=Math.max(0,u),k=Math.max(0,-u);wP=[8.5-2*d,22+2.4*k-1.5*d,6-9*k+15*d];wR=[1.32+.06*k+.14*d,-.12-.05*d,0];b=[.12-.12*k+.26*d,.22-.5*k*-1-.55*d,0];sP=[-4.5-2.5*(d+k),16,9.5-1.5*k+1*d];sR=[0,.05-.35*k+.1*d,0];hz=-1.5*k+4*d;hy=-.6*k-2*d;fL=[-3.4,0,3+4.5*d];fR=[3.4,0,-2.4-2*d];h=[-.1-.1*d,-.2+.3*d,0];jw=.6*d;}
  if(a==='Shield bash'){const p=L(1.8),u=hit(p,[[0,0],[.45,-1],[.6,-1.08],[.72,1.2,1],[1,1.05],[1.4,0],[99,0]]),d=Math.max(0,u),k=Math.max(0,-u);sP=[-3,16+k*1.5,9.5-3.5*k+11*d];sR=[-.22*k+.12*d,.05,.18*k];wP=[9,17,0-3*d];wR=[.9,.2,0];b=[.12-.16*k+.35*d,.22+.35*k-.35*d,0];hz=-2*k+6*d;hy=-1.2*k-2.4*d;fL=[-3.4,0,3+6*d];jw=.5*d;}
  if(a==='Fall apart'||a==='Stand up'){const p=L(2.2);fall=a==='Fall apart'?cl(p/.62):1-cl((p-.1)/.95);const q=fall*fall;hy=-12.6*q;b=[.12+1.2*q,.22+.5*q,.3*q];h=[-.1+.6*q,-.2-1.1*q,.6*q];sP=mx(sP,[-9,3.4,10],q);sR=[1.45*q,.6*q,0];wP=mx(wP,[11,1.2,2],q);wR=[1.32+.2*q,-.12+1.1*q,0];kr=q;jw=.9*q;if(fall>.98)h[2]+=.0;}
  if(hu){b[0]-=.35*hu;h[0]-=.4*hu;hz-=2.4*Math.abs(hu);sP[2]-=2*hu;sR[0]-=.2*hu;}if(I.open>0){const q=ez(I.open);sP=mx(sP,[-15,13,-2],q);sR=[.2,-1.2*q,.6*q];b[0]-=.3*q;b[1]-=.6*q;}
  g.s('hip',hr2,[0,hy+br*.3,hz]);g.s('bd',b);S('hd',[h[0]-b[0]*.4,h[1],h[2]]);S('jw',[jw,0,0]);g.s('sd',sR,[sP[0],sP[1]+br*.4,sP[2]]);g.s('sw',wR,[wP[0],wP[1]+br*.4,wP[2]]);if(id==='bknight_g')S('sd',NO,NO,OF);
  const HR=g.w('sw',[0,0,0]),HL=g.w('sd',[0,1,-1.6]);g.rch('a1R','a2R',[7.4,11.6,0],HR,[.8,-.5,-.6],[0,0,-1]);g.rch('a1L','a2L',[-7.4,11.6,0],id==='bknight_g'?[-9,19+sn(t*3)*1.5,8]:HL,[-.8,-.5,-.6],[0,0,-1]);
  g.rch('l1R','l2R',[3,1.6,0],mx([fR[0],fR[1]+1.6,fR[2]+hz*.0],[7,1.6,6],kr),[.3,0,1],[0,0,1]);g.rch('l1L','l2L',[-3,1.6,0],mx([fL[0],fL[1]+1.6,fL[2]],[-7,1.6,5],kr),[-.3,0,1],[0,0,1]);g.flat('ftR',[0,.15,0]);g.flat('ftL',[0,-.15,0]);return true;}

 if(id==='rwitch'){let hy=sn(t*1.1)*.7,b=[.05+sn(t*1.1)*.03,sn(t*.5)*.12,sn(t*.8)*.04],h=[-.05,sn(t*.6)*.3,sn(t*.9)*.07],R1=[13,24+sn(t*1.2)*1.6,9],L1=[-13,26+sn(t*1.2+1)*1.6,8],wk=a==='Walk'?1:0,w=I.wp??t*1.1,sink=0,yw=0,T=0,ev=null;
  if(a==='Root wall'){const p=T=L(4);const u=hit(p,[[0,0],[.5,-1],[.8,-1.1],[1.02,1,1],[1.9,1],[2.6,0],[99,0]]),d=Math.max(0,u),k=Math.max(0,-u);R1=mx(mx(R1,[12,8,16],k),[17,56,8],d);L1=mx(mx(L1,[-12,8,16],k),[-17,56,8],d);b=[.05+.55*k-.3*d,0,jolt(p-1.02)*.1];h=[-.05+.2*k-.35*d,0,0];hy-=3.5*k-2*d;ev='wall';}
  if(a==='Thorn row'){const p=T=L(3.4);const u=hit(p,[[0,0],[.5,-1],[.82,-1.12],[.98,1,1],[1.5,1],[2.1,0],[99,0]]),d=Math.max(0,u),k=Math.max(0,-u);R1=mx(mx(R1,[19,52,-10],k),[6,13,24],d);L1=mx(L1,[-19,38,6],k+d*.6);b=[.05-.25*k+.7*d,.5*k-.35*d,0];h=[-.05+.1*k-.5*d,-.3*k+.2*d,0];hy+=2*k-3.5*d;ev='row';}
  if(a==='Raise puppet'){const p=T=L(4.6);const u=hit(p,[[0,0],[.5,1],[.8,1.05],[1.7,-1],[2.2,-1],[2.8,0],[99,0]]),d=Math.max(0,u),k=Math.max(0,-u);L1=mx(mx(L1,[-9,7,21],d),[-9,54,16],k);b=[.05+.75*d-.18*k,-.25*(d+k),0];h=[-.05-.2*d+.1*k,.15,.12*k];L1[0]+=sn(t*23)*.5*(d>.5?1:0);ev='pup';}
  if(a==='Into the ground'){const p=T=L(3);const k=p<1.1?ez(p/1):1-ez((p-1.7)/.9);sink=-66*k;yw=k*2.4;R1=mx(R1,[7,60,3],Math.min(1,k*1.6));L1=mx(L1,[-7,60,3],Math.min(1,k*1.6));}
  if(hu){b[0]-=.45*hu;h[0]-=.4*hu;hy-=2*Math.abs(hu);}
  g.s('tr',[wk*.08,yw,sn(w*PI)*.05*wk],[0,hy+sink,0]);g.s('bd',b);g.s('hd',h);const Y=p=>[p[0],p[1]+sink,p[2]];g.rch('a1R','a2R',[11.4,17,4],Y(R1),[.9,-.5,-.5],[0,0,-1]);g.rch('a1L','a2L',[-11.4,17,4],Y(L1),[-.9,-.5,-.5],[0,0,-1]);
  for(let i=0;i<6;i++){const an=i/6*6.283+.52,c=cs(an),s=sn(an),tp=(w+(i%2?.5:0))%1,sw=cl(tp/.42),off=wk?(tp<.42?-1+2*ez(sw):1-2*(tp-.42)/.58)*7:0,up=wk&&tp<.42?sn(sw*PI)*7:0,tw=ig||wk?0:Math.max(0,sn(t*.7+i*1.05))**20*4;g.rch('r'+i,'q'+i,[c*19,0,s*19],[c*19,up+tw+sink*.95,s*19+off],[c*.5,1,s*.5],[c*.3,1,s*.3]);}
  for(let i=0;i<5;i++)S('ha'+i,[.05+sn(t*1.6-i*.7)*.07-b[0]*.8-h[0]*.6+(wk?.15:0),0,(i-2)*.05+sn(t*1.3+i)*.06]);
  if(g.has('x5t0b')){for(let i=0;i<5;i++){const q=T-1.02-i*.1,y=ev==='row'&&q>0?Math.min(1,q/.09)*(1-ez((q-1)/.4)):0;S('x5t'+i+'b',[0,i,0],[0,(1-y)*-24,30+i*13],y>.01?ON:OF);}for(let i=0;i<3;i++){const q=T-1.02,y=ev==='wall'&&q>0?ez(q/.22)*(1-ez((q-2.1)/.5)):0;S('x5w'+i+'b',NO,[(i-1)*14,(1-y)*-36,38],y>.01?ON:OF);}
   const G=(n,r=NO,q=NO,s=ON)=>S('x7p'+n,r,q,s),q=T-.85,vis=ev==='pup'&&q>0;if(vis&&m.x7p){G('root',NO,[-9,0,26]);GFOE_POSE({ig:1},G,q<1?q:t,q<1?'Out of the ground':'Idle',m.x7p);}else{if(m.x7p)for(const o of m.x7p.parts)G(o.n,NO,NO,OF);S('x7proot',NO,NO,OF);}}return true;}

 if(id==='rpup'){let y=sn(t*2.2)*.5,b=[.05,0,sn(t*1.8)*.08],h=[.1,sn(t*1.1)*.5,sn(t*1.4)*.25],U=[-.3,0,.35],F=[-.5,0,0],lR=[0,0],lL=[0,0],up=0,sk=0;if(a==='Run'){const w=t*13,q=sn(w)>0?1:-1,v=Math.abs(sn(w));y=v*2.6;b=[.3,q*.2*v,q*.12];h=[-.2,0,-q*.3];U=[-.9,0,.5];lR=[-q*.8*v,.5*v];lL=[q*.8*v,.5*v];}
  if(a==='Leap'){const p=L(1.5),k=ez(p/.35)*(1-ez((p-.4)/.08)),f=p>.4&&p<.95?1:0;y=-2.6*k+(ig?0:f*sn((p-.4)/.55*PI)*13);b=[.5*k-.2*f+.05,0,0];U=[-.3-2.4*f+.5*k,0,.4];F=[-.2,0,0];lR=lL=[.6*f-.6*k,.9*k+.4*f];h=[-.3*f,0,jolt(p,50,2)*.3];}
  if(a==='Out of the ground'){const p=L(1.6),k=ez(p/.7);y=-26*(1-k)+(k>.99?0:0);U=[-2.7*(1-ez((p-.7)/.3)),0,.3];h=[.4*(1-k),0,sn(t*26)*.2*(1-k)];sk=1;}
  if(hu){b[0]-=.8*hu;h[0]-=.7*hu;y+=Math.abs(hu)*2;}
  g.s('bd',b,[0,y,0]);S('hd',h);for(const [n,q] of [['R',1],['L',-1]]){S('a1'+n,[U[0]+sn(t*2.4+q)*.15,0,q*U[2]]);S('a2'+n,[F[0],0,0]);const l=q>0?lR:lL;S('l1'+n,[l[0]-b[0]*.8,0,0]);S('l2'+n,[l[1],0,0]);}S('th',NO,[0,y+(a==='Hurt'?2:0),0],[1,1,1]);return true;}

 if(id==='bat_ghost'){// slow heavy beats of long thin wings: hard down, folded up
  const fl=a==='Attack'?2.4:a==='Move'?2:1.45,f=(t*fl)%1,dn=f<.36,w=dn?1-2*ez(f/.36):-1+2*ez((f-.36)/.64),g1=(f+.86)%1,w2=g1<.36?1-2*ez(g1/.36):-1+2*ez((g1-.36)/.64),li=sn((f-.1)*6.283);let y=li*1.6,z=0,x=0,r=[.1-li*.1,0,0],r1=w*.7+.12,r2=w2*.4+(dn?0:-.55*sn((f-.36)/.64*PI)),sw=dn?.1:-.12,jw=.15+Math.max(0,sn(t*2.3))**8*.6;
  if(a==='Move'){r[0]=.3-li*.1;if(!ig){x=sn(t*1.2)*8;z=cs(t*1.2)*4;r[1]=cs(t*1.2)*.6;r[2]=-cs(t*1.2)*.3;}}
  if(a==='Attack'){const p=(t%1.6)/1.6;if(p<.4){const k=ez(p/.4);y=k*6;z=-k*4;r=[-.55*k,0,0];r1=.2+1*k;r2=.3*k;}else if(p<.6){const q=ez((p-.4)/.2);y=6-q*14;z=-4+q*14;r=[-.55+1.5*q,0,0];r1=1.2-1.7*q;r2=.3-1.3*q;sw=-1.1*q;}else{const q=ez((p-.6)/.4);y=-8+q*8;z=10-q*10;r=[.95-.85*q,0,0];r1=-.5+.6*q;r2=-1+1*q;sw=-1.1*(1-q);}jw=.8;}
  if(hu){r[0]-=1*hu;r[2]+=.6*hu;y-=4*Math.abs(hu);}
  g.s('bd',r,[x,y+8,z]);S('hd',[-r[0]*.6,sn(t*1.3)*.2,0]);S('jw',[jw,0,0]);for(const [n,q] of [['R',1],['L',-1]]){S('er'+n,[-.15+li*.12,0,q*(sn(t*3.3)*.08+Math.max(0,sn(t*1.7))**14*sn(t*40)*.3)]);S('w1'+n,[0,-sw*q,r1*q]);S('w2'+n,[0,-sw*.7*q,r2*q]);S('s1'+n,NO);S('s2'+n,NO);S('ft'+n,[.4+li*.2,0,0]);}return true;}

 if(id==='g_thorn'||id==='g_rwall'){const T=L(2.6),u=ig?I.u??1:id==='g_thorn'?(T<.5?0:Math.min(1,(T-.5)/.08)*(1-ez((T-1.8)/.4))):ez((T-.4)/.3)*(1-ez((T-2.1)/.4));S('b',[ig?0:0,0,(I.hitW||0)*sn(t*60)*.06],[u>0&&u<1?sn(t*70)*.4:0,(1-u)*(id==='g_thorn'?-23:-36),0],u<.01?OF:ON);return true;}
 if(id==='g_bones'){const f=Math.floor(t*12)%6,l=a==='Waiting';S('b',NO);for(let i=0;i<6;i++)S('f'+i,NO,NO,l&&i===f?ON:OF);I.lk=l?1:.15;return true;}
 if(id==='g_bfire'){const f=Math.floor(t*14)%8;for(let i=0;i<8;i++)S('f'+i,NO,NO,i===f?ON:OF);return true;}
 return true;};
})();
