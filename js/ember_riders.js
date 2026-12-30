/* ---------- the enemies of the steam train ride (Emberforge Depths): bodies and movement; how they fight is in momo.js (EM.batStep, EM.bomberStep, EM.brkStep) ----------
   Owner's answers (Dec 30): Lava bats (dive, burning drops), Track breaker (stands on the rails; ram him with full coal), Goblin bomber (sits on a rock, bombs are hit back).
   Every body from a blank page; what comes in pairs is built once and mirrored. In the viewer an attack is shown from start to end. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const HT=['#5a1c10','#a8380e','#f0601a','#ffa82e','#ffe9a0'],IL='#5d5864',IE='#7d7784',RV='#a89e98',DK='#17151b';
window.emberRidersG=function*(A,K,X){const {V,put,get,part,model}=A,{pt,el,flesh}=K,VW=document.documentElement.dataset.app==='viewer';
 const horn=(v,a,b,c,r0,r1,f,g)=>{K.horn(v,a,b,c,r0,r1,f,g);const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*2)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,p=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k];pt(v,p(0),p(1),p(2),typeof f==='function'?(x,y,z)=>f(x,y,z,t):f,g);}},
  seg=(v,a,b,r0,r1,f,g)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r0,r1,f,g);
 const G=()=>V(-3,-4,-36,40,64,40),P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o});
 const cut=f=>{const t=G(),L=[];f(t);for(let z=-36;z<=40;z++)for(let y=-4;y<=64;y++)for(let x=0;x<=40;x++){const c=get(t,x,y,z);if(c==null||c===0)continue;L.push([x,y,z,...(typeof c==='number'?['#'+(c&0xffffff).toString(16).padStart(6,'0'),c>>24&1]:[c,0])]);}return L;};
 const lay=(L,Q)=>{const b=[99,99,99,-99,-99,-99];for(const [x,y,z] of L)for(const q of Q){const p=[q*x,y,z];for(let i=0;i<3;i++){b[i]=Math.min(b[i],p[i]);b[i+3]=Math.max(b[i+3],p[i]);}}const v=V(...b);for(const [x,y,z,c,g] of L)for(const q of Q)put(v,q*x,y,z,c,g);return v;};
 const W=(n,piv,par,f,o)=>P(n,lay(cut(f),[1,-1]),piv,par,o),O=(n,piv,par,q,f,o)=>P(n,lay(cut(f),[q]),[q*piv[0],piv[1],piv[2]],par,o);
 const T=(n,piv,par,f,o)=>{const L=cut(f);return [['R',1],['L',-1]].map(([s,q])=>P(n+s,lay(L,[q]),[q*piv[0],piv[1],piv[2]],typeof par==='string'&&par[0]==='*'?par.slice(1)+s:par,o));};
 const bx=(t,x0,x1,y0,y1,z0,z1,f,g)=>{for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)pt(t,x,y,z,f,g);};
 const front=(t,x,y,z1=34)=>{for(let z=z1;z>-10;z--)if(get(t,x,y,z))return z;return 0;};
 const mk=(id,name,h,parts,info,lights,anims)=>{const o=model(name,'mobv',h,parts,{cat:'Enemies',info:'Emberforge Depths · '+info,anims,lights:lights.map(l=>[...l.slice(0,5),typeof l[5]==='string'?Math.max(0,parts.findIndex(p=>p.n===l[5])):l[5]])});A.reg(id,o);if(anims.includes('Crumble')&&window.CRUMBLE)window.CRUMBLE.add(id,o,parts.slice());return o;};
 // the viewer borrows whole models (bomb, blast, burning ground) to show what an attack sets off
 const add=(M,o,q)=>{const n=M.parts.length;for(const p of o.parts)M.parts.push({...p,n:q+p.n,par:typeof p.par==='number'&&p.par>=0?p.par+n:p.par});};
 const IR=(x,y,z)=>{const h=hx(x>>1,y>>1,z>>1)%9;return h===0?'#46424d':h<3?'#2b2930':'#37343d';},LV=(x,y,z)=>{const w=sn(x*.8+sn(y*.6)*1.4)+sn(z*.75-y*.45);return [w>1.1?HT[4]:w>.3?HT[3]:w>-.9?HT[2]:'#d8480e',1];},
  BA=(x,y,z)=>{const h=hx(x,y>>1,z)%10;return h===0?'#4d444c':h<4?'#29242b':'#352f37';},CK=(x,y,z,k=.17)=>Math.abs(sn(x*.75+y*.5+1)+sn(z*.8-y*.62))<k;

 /* ===== LAVA BAT: a furnace with wings. Its belly is a sack of liquid fire held by ribs of black stone, the skin of the wings glows like a hot iron sheet, the edges burn away ===== */
 {const FU=(x,y,z)=>hx(x,y,z)%7===0?'#4c4148':hx(x,y>>1,z)%2?'#241f26':'#302a32',BO=(x,y,z,t)=>t>.86?'#8a7a78':y%4===0?'#5a4f56':'#3e363e',
   sheet=(t,a,b,c,f)=>{const n=Math.ceil(Math.max(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),Math.hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2]),Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.7);for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,k=1-u-w,p=q=>k*a[q]+u*b[q]+w*c[q],col=f(k,u,w,p(0),p(2));if(col&&!get(t,Math.round(p(0)),Math.round(p(1)),Math.round(p(2))))put(t,Math.round(p(0)),Math.round(p(1)),Math.round(p(2)),col[0],col[1]);}},
   // e = 0 at the bones, 1 at the free edge of the wing
   skin=(e,x,z)=>{const h=hx(Math.round(x),Math.round(z),7)%100,v=Math.abs(sn(x*.55+z*.8))<.16;if(e>.9&&h<46)return null;return e>.86?[h%2?HT[4]:HT[3],1]:e>.76?[HT[2],1]:e>.66?[v?HT[2]:'#7a2412',v?1:0]:v&&h<70?['#a8380e',1]:[e>.32?'#3a1c1c':'#251a20',0];};
  const S0=[3.2,17,1.5],E1=[13.5,20,3.5],F1=[31,19.4,4.5],F2=[29.5,17.6,-7],F3=[21,17,-14.5],R1=[3,14.6,-6],M1=[12.4,16.8,-12];
  const parts=[W('body',[0,15,0],-1,t=>{el(t,0,16.2,0,4,3.6,5.6,FU);el(t,0,17.6,1.4,4.6,2.8,3.4,FU);
     el(t,0,12.2,-.4,3.9,3.9,4.7,LV);for(let z=-5;z<=4;z++)for(let y=8;y<=15;y++)for(let x=0;x<=4;x++)if(((z+20)%3===0||x===0&&y<10)&&get(t,x,y,z)){const q=Math.hypot(x/3.9,(y-12.2)/3.9,(z+.4)/4.7);if(q>.78)put(t,x,y,z,y>12?'#352f37':'#4d444c');}
     for(let i=0;i<4;i++)horn(t,[0,18.6,2-i*2.4],[0,20.6,1-i*2.6],[0,21.8-i*.3,-1-i*2.7],1,.45,BA);
     horn(t,[0,15.6,-5],[0,15.4,-9],[0,17.4,-13.4],1.3,.6,FU);for(const d of [0,1,2,3])bx(t,0,2-Math.abs(d-1.4)|0,18,18,-14-d,-14-d,d>2?HT[3]:HT[2],1);bx(t,0,0,17,18,-15,-13,BA);}),
   W('head',[0,17.4,4.6],'body',t=>{el(t,0,18.2,7.4,4.4,3.7,4,FU);el(t,0,16.8,10.4,2.7,2,2.5,'#4c4148');
     // nose leaf of split stone, eyes like two holes in a furnace
     horn(t,[0,17.8,12],[0,20,12.6],[0,22,11],1.25,.5,(x,y,z,q)=>q>.7?'#8a7a78':'#5a4f56');for(let x=2;x<=4;x++)for(let y=18;y<=19;y++){const z=front(t,x,y);if(y===19&&x===2||y===18&&x===4)continue;put(t,x,y,z,y===18?HT[3]:HT[4],1);put(t,x,20,front(t,x,20),'#17151b');}
     for(let x=0;x<=2;x++)for(let z=8;z<=11;z++)put(t,x,15,z,HT[z>10?2:1],1);for(const z of [12,11,10,9,8])put(t,2,14,z,z%2?null:'#ffe9c8');for(let y=11;y<=14;y++)put(t,2,y,12,'#ffe9c8');put(t,0,14,13,'#ffe9c8');}),
   W('jaw',[0,16.2,7],'head',t=>{for(let z=6;z<=12;z++)for(let x=0;x<=2;x++){if(x===2&&z>11)continue;put(t,x,13,z,'#302a32');put(t,x,14,z,x===2||z===12?(z%2?'#ffe9c8':'#302a32'):HT[2],x===2||z===12?0:1);}bx(t,2,3,14,17,6,8,'#302a32');}),
   ...T('ear',[2.6,20.4,6.4],'head',t=>{for(let k=0;k<=22;k++){const u=k/22,w=2.5*Math.sqrt(1-u)*(.7+u*.6);for(let d=-w;d<=w;d+=.5){const x=2.8+u*3.4+d*.75,y=20+u*11,z=6.2-u*3.6-Math.abs(d)*.3,e=Math.abs(d)>w-.8;put(t,x,y,z,e?'#302a32':'#241f26');if(!e)put(t,x,y,z+1,u<.7?'#a8380e':'#6a2414',u<.7?1:0);}}}),
   ...T('w1',S0,'body',t=>{seg(t,S0,E1,1.7,1.25,FU);seg(t,E1,M1,.75,.6,BO);sheet(t,S0,E1,M1,(k,u,w,x,z)=>skin(w*.35*(1-Math.abs(u-.4)),x,z));sheet(t,S0,M1,R1,(k,u,w,x,z)=>skin(Math.max(0,1-k*1.05),x,z));horn(t,E1,[14.4,22.6,5],[15.4,23,7.4],1,.5,'#ffe9c8');el(t,...E1,1.7,1.6,1.7,'#5a4f56');}),
   ...T('w2',E1,'*w1',t=>{for(const [f,r] of [[F1,1],[F2,.8],[F3,.8]]){seg(t,E1,f,r,.5,BO);horn(t,f,[f[0]+.8,f[1]-.6,f[2]-.5],[f[0]+1.2,f[1]-2,f[2]-1],.55,.45,'#ffe9c8');}
     for(const [a,b] of [[F1,F2],[F2,F3],[F3,M1]])sheet(t,E1,a,b,(k,u,w,x,z)=>skin(Math.max(0,(1-k)*1.06-.42*(Math.abs(u-w)/(u+w+.01))),x,z));}),
   ...T('ft',[2,11.4,-3.4],'body',t=>{seg(t,[2,11.6,-3.4],[2.6,8.4,-4.4],.9,.7,FU);for(const d of [-1,0,1])horn(t,[2.6+d*.5,8.2,-4.2],[2.7+d,7,-3.4],[2.8+d*1.2,5.8,-4],.55,.45,'#ffe9c8');})];
  // a burning drop in five pictures: it hangs, grows, tears off and falls as a tear of lava
  for(let k=0;k<4;k++){const v=V(-3,-3,-3,3,9,3),r=[1.2,1.8,2.3,2.3][k],L=[0,1,3,6][k];for(let y=-3;y<=9;y++)for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const w=y<=0?Math.sqrt(Math.max(0,r*r-y*y)):r*(1-y/(L+r));if(y>=-r&&y<=L+r&&Math.hypot(x,z)<=Math.max(w,y>0&&y<L?.5:0))put(v,x,y,z,y>r+1?HT[2]:y>0?HT[3]:HT[4],1);}parts.push(P('x7d'+k,v,[0,0,0],-1,{noise:0}));}
  for(let k=0;k<5;k++){const v=V(-1,-1,-1,1,1,1);put(v,0,0,0,HT[4-k%3],1);if(k%2)put(v,0,1,0,HT[2],1);parts.push(P('x6p'+k,v,[0,0,0],-1,{noise:0}));}
  const M=mk('lbat','Lava bat',30,parts,'a furnace with wings. Three of them fly beside the steam train. One after the other flies over the wagon and lets burning drops fall, or folds its wings and dives. Strike it when it comes down',[[0,12,0,'#ff7a1e',40,'body'],[0,18,11,'#ffb040',18,'head']],['Fly','Burning drops','Dive','Hurt','Crumble']);
  if(VW)for(let i=0;i<3;i++)add(M,X.REG.e_fire,'x8f'+i+'_');}yield;

 /* ===== TRACK BREAKER: a troll of basalt who eats railways. Shoulders = two railway buffers, chest = the cow catcher of an engine he has stopped, weapon = a torn-out rail with a sleeper still on it ===== */
 {const BT=(x,y,z)=>{const h=hx(x,y>>1,z)%10;return h===0?'#7e727c':h<4?'#4c4450':'#5f5561';},SK=(x,y,z)=>CK(x*.62,y*.62,z*.62,.085)?[y<16||hx(x,y,z)%3?HT[2]:HT[3],1]:BT(x,y,z),PL=(x,y,z)=>CK(x*.62,y*.62,z*.62,.17)?'#2a242c':hx(x>>2,y>>2,z>>2)%4===0?'#857984':BT(x,y,z),RD=['#4a1a14','#74261a','#94382a'];
  const parts=[W('hip',[0,14,0],-1,t=>{el(t,0,14,-.5,7.4,5,6.2,SK);bx(t,0,8,15,17,-6,6,(x,y,z)=>Math.hypot(x/8.6,z/6.8)<=1.02&&Math.hypot(x/8.6,z/6.8)>.78?(x%4===0&&y===16?RV:y===17?IE:IR(x,y,z)):null);
     for(let k=0;k<7;k++){const y=14-k;bx(t,0,3-(k>>1),y,y,6,6,k%2?'#3e2a1e':'#5a3c28');}}),
   W('body',[0,16,0],'hip',t=>{flesh(t,[[0,20,-.5,7],[0,26,-1.6,8.4],[6,28,-1,6],[0,31,-4,5.4]],SK,14);
     // spine of glowing vents
     for(let i=0;i<5;i++)horn(t,[0,20+i*3.4,-8+(i>2?1:0)],[0,22+i*3.4,-11],[0,25+i*3.2,-12+(i>2?2:0)],1.7,.5,(x,y,z,q)=>q>.75?'#7d7278':q<.2?[HT[2],1]:BA(x,y,z));
     // the cow catcher, bolted to his chest
     for(let x=0;x<=9;x++)for(let y=16;y<=29;y++){const z=Math.round(13.5-x*.75-(y-16)*.22),top=y>=27,bar=x%3===0||y===16;if(!(top||bar))continue;for(let d=0;d<=(top?2:1);d++)put(t,x,y,z-d,top?(y===29?IE:x%4===2&&y===28?RV:RD[y===27?0:1+(x>>2)%2]):d?IR(x,y,z):y%5===0?IE:RD[1+(y>>2)%2]);}
     for(let x=1;x<=9;x++)for(let y=18;y<=26;y++)if(x%3&&!get(t,x,y,9-(x>>1)))put(t,x,y,9-(x>>1),y<21?HT[2]:HT[1],1);bx(t,8,9,22,28,-2,6,(x,y,z)=>y%3===0?IL:IR(x,y,z));}),
   W('head',[0,31,4],'body',t=>{el(t,0,33,7.6,5.2,4.6,5,PL);// a welded boiler plate instead of a face, one slit for both eyes
     for(let x=0;x<=6;x++)for(let y=31;y<=38;y++){const z=Math.round(13.6-x*x*.13);if(x>5&&(y>37||y<32))continue;const slit=y>=33&&y<=34&&x>0&&x<5;for(let d=0;d<=1;d++)put(t,x,y,z-d,slit?(d?HT[y===34?4:3]:null):y===38||y===31?IE:(x===0||x===6)&&y%3===1?RV:x===3&&y===36?HT[1]:IR(x,y,z),slit&&d?1:0);}
     bx(t,0,5,38,39,5,12,(x,y,z)=>y===39&&(x<1||z%3===0)?IL:IR(x,y,z));for(let i=0;i<3;i++)horn(t,[4.4,36-i*2.6,4-i],[7.4,37.4-i*2.8,2.4-i*1.6],[9.6,40-i*3.6,-1-i*2],1.6-i*.2,.5,(x,y,z,q)=>q>.72?'#8a7f86':BA(x,y,z));bx(t,0,4,28,30,3,8,(x,y,z)=>[HT[1],1]);}),
   W('jaw',[0,30.4,5],'head',t=>{for(let z=4;z<=13;z++)for(let x=0;x<=5;x++){const q=Math.hypot(x/5.6,Math.max(0,z-6)/7.4);if(q>1)continue;put(t,x,27,z,BA(x,27,z));put(t,x,28,z,PL(x,28,z));if(q>.7&&z>5)put(t,x,29,z,(x+z)%2?'#e8dcc8':'#29242b');else put(t,x,29,z,HT[1],1);}bx(t,4,5,28,32,4,6,BA);horn(t,[4,29,11],[5.2,31.6,13],[4.8,34.6,13],1.25,.5,(x,y,z,q)=>q>.7?'#fff4e0':'#d8c8b0');}),
   ...T('buf',[12.5,31,0],'body',t=>{// railway buffers
     for(let z=-6;z<=10;z++)for(let x=6;x<=19;x++)for(let y=24;y<=38;y++){const r=Math.hypot(x-12.5,y-31),pl=z>=8,R=pl?6.4-(z>9?.7:0):z>3?2.6:z===3||z===-4||z===-6?5:4.4;if(r>R)continue;put(t,x,y,z,pl?(r>R-1.2?IE:r<1.4?RV:z>9?'#4b4752':IL):z>3?IE:z===3||z===-4?((x+y)%4===0?RV:IL):r>R-1?RD[1+(z&1)]:DK);}}),
   ...T('arm',[12,27,0],'body',t=>{seg(t,[11.5,27.5,0],[16.4,19,1.4],4,3.3,SK);}),
   ...T('fore',[16.4,19,1.4],'*arm',t=>{el(t,16.4,19,1.4,3.5,3.4,3.5,PL);seg(t,[16.4,18,2],[17,10.4,6],3.2,4.1,SK);for(const y of [15,12])for(let a=0;a<44;a++){const w=a/44*6.283,cx=16.7,cz=4+(15-y)*.45;put(t,cx+cs(w)*(y===15?4.2:4.7),y,cz+sn(w)*(y===15?4.2:4.7),a%4<2?IE:IL);}
     el(t,17,8,7.4,4.5,4,4.5,PL);for(const d of [-1,0,1,2])el(t,14.4+d*1.9,6.2,11,1.3,1.9,1.5,(x,y,z)=>z>11?RV:'#5d525a');}),
   O('rail',[17,8,8],'foreR',1,t=>{const X=17,Y=8;// a rail with an I shape, bent at the end, a sleeper and a lump of the causeway still on it
     for(let z=-8;z<=38;z++){const u=Math.max(0,z-26),dy=Math.round(u*u*.055);for(let y=-3;y<=3;y++)for(let x=-2;x<=2;x++){const top=y>=2,ft=y<=-2;if(!(top&&Math.abs(x)<2||ft||!top&&!ft&&!x))continue;if(z===38&&(x+y)&1)continue;put(t,X+x,Y+y+dy,z,z<0&&(z+40)%5===0?RV:y===3?'#c4bec9':top?'#8f8897':ft?(y===-3?'#322e39':'#625c69'):'#454049');}}
     bx(t,X-9,X+9,Y-7,Y-4,27,31,(x,y,z)=>x===X-9&&(y+z)%2?null:y===Y-4?(z===27?'#8a6040':'#6d4a30'):y===Y-7?'#2a1c14':'#573a26');for(const s of [-1,1])bx(t,X+s*3-1,X+s*3+1,Y-4,Y-2,28,30,(x,y)=>y===Y-2?'#d6a53c':'#7a5618');
     el(t,X+5,Y-8,29,4,2.8,3.6,(x,y,z)=>LV(x,y,z)[0]===HT[4]?[HT[2],1]:BA(x,y,z));el(t,X-5,Y-8,30,3,2.2,3,BA);}),
   ...T('leg',[5.6,13,0],'hip',t=>seg(t,[5.6,12.6,0],[8,7,2],4.2,3.7,SK)),
   ...T('shin',[8,7,2],'*leg',t=>{seg(t,[8,7,2],[8.4,3.4,.4],3.8,3.6,SK);el(t,8.4,2.4,2.4,4.6,2.6,5.6,(x,y,z)=>y<1?DK:PL(x,y,z));for(const d of [-1.6,.8,3.2])el(t,7.4+d,1.6,7.6,1.4,1.6,1.7,'#5d525a');bx(t,4,12,5,6,-3,5,(x,y,z)=>{const r=Math.hypot(x-8.2,z-1);return r<4.7&&r>3.4?(y===6?IE:(x+z)%3?IR(x,y,z):RV):null;});})];
  for(let k=0;k<4;k++){const v=V(-7,-7,-7,7,7,7),Q=[2.6,4,5,5.6][k],sp=[0,20,52,80][k],B=[[0,0,0,1],[.7,.25,.3,.7],[-.65,.1,-.35,.7],[.1,.6,-.4,.6]];for(let x=-7;x<=7;x++)for(let y=-7;y<=7;y++)for(let z=-7;z<=7;z++){let q=9,up=0;for(const [a,b,c,r] of B){const d=Math.hypot(x-a*Q,y-b*Q,z-c*Q)/(Q*r);if(d<q){q=d;up=(y-b*Q)/(Q*r);}}if(q<=1&&hx(x>>1,y>>1,z>>1)%100>=sp)put(v,x,y,z,k<1&&up<.2?HT[2]:up>.3?'#6a6066':'#453d43',k<1&&up<.2?1:0);}parts.push(P('x4s'+k,v,[0,0,0],-1,{noise:0}));}
  mk('tbrk','Track breaker',44,parts,'a troll of black stone who eats railways. He climbs out of the lava onto the rails and waits for the train. Throw coal in time and the engine rams him into the lava, else he stops it, climbs over and you have to beat him on the wagon',[[0,34,14,'#ffa82e',26,'head'],[0,23,11,'#ff7a1e',40,'body']],['Idle','Walk','Out of the lava','Hold the train','Leap','Smash','Sweep','Rammed','Hurt','Crumble']);}yield;

 /* ===== GOBLIN BOMBER: round, short legs, iron pot on the head with a candle on it, goggles, a powder keg on the back. Uses his own bombs carelessly ===== */
 {const SK=(x,y,z)=>hx(x,y,z)%8===0?'#98a44c':hx(x,y>>1,z)%2?'#6c7834':'#7f8c3e',LE=(x,y,z)=>y%5===0?'#5e3a24':hx(x>>1,y,z)%5===0?'#3a241a':'#4a2e1f',WD=['#3f2a1c','#573a26','#6d4a30','#8a6040'];
  const parts=[W('hip',[0,6,0],-1,t=>el(t,0,7,0,5.4,3.4,4.8,LE)),
   W('body',[0,7,0],'hip',t=>{el(t,0,11,.4,6.4,5.6,5.8,SK);// apron with tools, belt with a brass buckle
     for(let y=7;y<=14;y++)for(let x=0;x<=4;x++){const z=front(t,x,y);put(t,x,y,z+1,x===4||y===14?'#6a4630':LE(x,y,z));}for(let a=0;a<60;a++){const w=a/60*6.283,x=Math.abs(cs(w))*6.5,z=sn(w)*5.9+.4;put(t,x,9,z,'#241812');put(t,x,8,z,'#352218');}bx(t,0,1,8,9,7,7,(x,y)=>x?'#d6a53c':'#f6dc8c');
     for(const x of [3,4]){const z=front(t,x,11)+1;put(t,x,10,z,IE);put(t,x,11,z,IE);put(t,x,12,z,WD[3]);}el(t,0,15.4,.4,3.4,2,3,SK);for(let y=11;y<=16;y++)put(t,5,y,front(t,5,y)+1,'#352218');}),
   // the keg with three spare bombs
   W('keg',[0,11,-5],'body',t=>{for(let y=5;y<=17;y++)for(let z=-13;z<=-4;z++)for(let x=0;x<=5;x++){const R=4.4+.7*sn((y-5)/12*PI),r=Math.hypot(x,z+8.6);if(r>R)continue;const hp=y===7||y===15||y===11;put(t,x,y,z,y===17?(r>R-1.1?WD[2]:DK):hp?(r>R-1?((x+z)&1?IL:IE):DK):r>R-1?WD[(x+(z>>1)+20)%3+(y>12?1:0)]:DK);}
     for(const [x,z,y] of [[0,-10.4,18],[2.6,-7,18.2]]){el(t,x,y,z,2.3,2.3,2.3,(a,b,c)=>b>19?'#46424d':'#221f27');horn(t,[x,y+2,z],[x+.2,y+3.4,z],[x+.8,y+4.2,z-.6],.5,.45,'#8a7258');}bx(t,0,0,10,12,-14,-14,HT[2],1);}),
   W('head',[0,16.4,1],'body',t=>{el(t,0,20,2,5.6,4.7,5,SK);el(t,0,18.4,6,3.6,2.4,2,SK);
     for(let x=0;x<=4;x++){const z=front(t,x,17);put(t,x,17,z,x%2?'#ffe9c8':'#2a120c');put(t,x,16,z-(x>3?1:0),x%2===0?'#e8d0a0':'#2a120c');}horn(t,[0,19.6,7.4],[0,19.8,10.6],[0,18.2,11.4],1.5,.95,(x,y,z,q)=>q>.7?'#9a5a34':SK(x,y,z));
     // pot helmet, dented, with a candle in its own wax
     for(let y=22;y<=28;y++)for(let x=0;x<=7;x++)for(let z=-6;z<=10;z++){const r=Math.hypot(x,z-1.8),R=y===22?7.6:y===23?6.9:6.4-(y-23)*.24-(y===28?1:0);if(r>R)continue;put(t,x,y,z,y===22?(r>6.6?IE:IL):y===24?((x*2+z+20)%5===0?RV:IL):y===28?'#524e59':IR(x,y,z));}el(t,0,29,1.8,1.9,.9,1.9,'#e8dcc8');bx(t,0,0,30,32,1,2,(x,y)=>y===32?'#fff4e0':'#d8c8b0');}),
   ...T('gog',[2.9,20.4,6.6],'head',t=>{for(let z=5;z<=9;z++)for(let y=17;y<=24;y++)for(let x=0;x<=6;x++){const r=Math.hypot(x-3,y-20.6);if(r>2.7)continue;if(r>1.75)put(t,x,y,z,r>2.3?'#ab7c26':'#f6dc8c');else if(z===8)put(t,x,y,z,x<3&&y>20?HT[4]:r<.8?HT[3]:HT[2],1);}}),
   ...T('ear',[5,19.6,1.4],'head',t=>{horn(t,[4.8,19.6,1.4],[9.6,20.4,.4],[13.8,17,-2],1.9,.5,SK);horn(t,[6,19.6,2.6],[9.6,20,1.6],[11.6,18.6,-.4],.8,.45,'#9a5a34');for(let a=0;a<10;a++){const w=a/10*6.283;put(t,11.4+cs(w)*.3,16.9+sn(w)*1.6,-1.2+cs(w)*1.2,'#f6dc8c');}}),
   ...T('arm',[5.4,14.4,.6],'body',t=>seg(t,[5.4,14.4,.6],[9,10.6,1.4],1.7,1.3,SK)),
   ...T('hand',[9,10.6,1.4],'*arm',t=>{seg(t,[9,10.4,1.4],[9.4,6,3.4],1.25,1.4,SK);el(t,9.4,7,3,1.9,.8,1.9,'#4a2e1f');el(t,9.5,4.8,4,1.9,1.7,2,'#4a2e1f');for(const d of [-1,0,1])seg(t,[9.5+d,4,5.2],[9.5+d*1.2,3.2,6.2],.7,.55,'#352218');}),
   ...T('leg',[3,6,0],'hip',t=>{seg(t,[3,6,0],[3.8,3,.4],2,1.8,LE);el(t,4,1.6,1.6,2.8,1.9,3.8,(x,y,z)=>y<1?DK:z>3?IL:'#352218');bx(t,2,6,3,3,-1,3,(x,y,z)=>Math.hypot(x-4,z-1)<2.6?'#6a4630':null);})];
  for(let k=0;k<4;k++){const v=V(-2,32,-1,2,40,5);[[0,2,3.6],[.4,2,4.8],[-.4,2,4.2],[.2,2,5.2]].slice(k,k+1).forEach(([o,z,H])=>{for(let y=0;y<=H;y++){const u=y/H,w=u<.3?1.2:1.3*(1-u);for(let x=-2;x<=2;x++)for(let c=-1;c<=5;c++)if(Math.hypot(x-o*u*2,c-z)<=Math.max(.5,w))put(v,x,33+y,c,u<.3?HT[4]:u<.65?HT[3]:HT[2],1);}});parts.push(P('x1c'+k,v,[0,33,2],'head',{noise:0}));}
  const M=mk('gbomb','Goblin bomber',34,parts,'sits on a rock beside the rails and throws one bomb after the other into the wagon. Strike a bomb before it goes off and it flies back to him',[[0,35,2,'#ffb040',30,'head'],[0,20,9,'#ff9a2a',14,'head']],['Idle','Throw','Panic','Hurt','Crumble']);
  add(M,X.REG.e_bomb,'x7');if(VW)add(M,X.REG.e_boom,'');}yield;
};

/* ---------- movement ---------- */
const IDS=new Set(['lbat','tbrk','gbomb']);
window.RIDER_POSE=(inst,S,t,a,m)=>{const id=m.id;if(!IDS.has(id))return false;const cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},NO=[0,0,0],hu=a==='Hurt'?sn((t%1)*PI):0,VW=!inst.ig;
 const on=(n,s,q=NO,r=NO)=>S(n,r,q,s?[1,1,1]:NO),T2=(n,r,q=NO)=>{S(n+'R',r,q);S(n+'L',[r[0],-r[1],-r[2]],[-q[0],q[1],q[2]]);},kf=(p,K)=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a0,x0]=K[i],[a1,x1]=K[i+1],k=ez((p-a0)/(a1-a0));return x0+(x1-x0)*k;},
  // blow = hard and straight, no soft end; used for everything that hits
  hit=(p,K)=>{let i=0;while(i<K.length-2&&p>K[i+1][0])i++;const [a0,x0]=K[i],[a1,x1,h]=K[i+1],u=cl((p-a0)/(a1-a0));return x0+(x1-x0)*(h?u*u*u:u*u*(3-2*u));};
 if(inst.ig&&(!inst.tint||inst.tint.lm)&&a!=='Crumble'){inst.tint=[1,.62,.42,id==='tbrk'?.17:.1];inst.tint.lm=1;}if(hu)inst.tint=[1,1,1,hu*.6];
 if(id==='lbat'){
  // the wing beats down fast and up slowly; the outer half follows a little later and folds on the way up. The body answers every beat
  const D=a==='Dive',R=a==='Burning drops',c=VW?t%3.4:t,f=D?0:(t*(R?2.7:2.2))%1,dn=f<.42,w=dn?1-2*ez(f/.42):-1+2*ez((f-.42)/.58),g=(f+.88)%1,w2=g<.42?1-2*ez(g/.42):-1+2*ez((g-.42)/.58);
  let y=-w*1.6,p=.1+sn(t*1.1)*.06,z=0,r1=w*.62+.12,r2=w2*.5+(dn?-.05:-.5),sw=0,jw=.12+Math.max(0,sn(t*2.1))**8*.5,h=[-.1+w*.06,sn(t*1.3)*.25,0],ft=.3+w*.15,up=VW?(R||D?34:16):0,ry=0;
  if(D){const k=kf(c,[[0,0],[.45,1],[.62,1],[.95,2],[1.35,3],[3.4,3]]);// rears up, folds the wings, falls like a stone, opens them over the floor
   const T=inst.dv??(c<.5?c/.5:c<1.05?1+(c-.5)/.55:c<1.5?2+(c-1.05)/.45:3),u=cl(T-1),e=cl(T-2);p=T<1?-.55*ez(T):-.55+1.75*Math.min(1,u*2.2)-1.1*ez(e);const fo=T<1?0:Math.min(1,u*2.5)*(1-ez(e*1.6));r1=T<1?.95*ez(T):.95*(1-fo)-.1*fo;sw=-1.15*fo;r2=T<1?.35*ez(T):-1*fo+.3*(1-fo);jw=T<1?.2+.5*T:.75;h=[T<1?.3*T:-.35*fo,0,0];ft=T>1.4?-1.1:.3;
   if(VW){const q=c<.5?0:cl((c-.5)/.6);y=(c<.5?4*ez(c/.5):4-34*q*q)+(c>1.1?30*ez((c-1.1)/1.6):0);z=-26+(c<.5?-3*ez(c/.5):46*q)+(c>1.1?-20*ez((c-1.1)/1.8)*0:0);if(c>1.5){const b=(t*2.6)%1,bw=b<.42?1-2*ez(b/.42):-1+2*ez((b-.42)/.58);r1=bw*.7+.1;r2=bw*.4-.2;sw=0;}}}
  if(R){p=-.12+w*.05;jw=.5;h=[.45,0,0];ft=.9;}
  y-=hu*3;p-=hu*.5;S('body',[p,ry,sn(t*1.7)*.07*(D?0:1)],[0,y+up,z]);S('head',[h[0]-p*.55+hu*.4,h[1],0]);S('jaw',[jw+hu*.4,0,0]);T2('ear',[-.12+w*.1-(D?.5:0),0,sn(t*4)*.06+Math.max(0,sn(t*1.9))**14*sn(t*44)*.3]);T2('w1',[0,-sw,r1]);T2('w2',[0,-sw*.7,r2]);T2('ft',[ft,0,0]);
  const B=[0,.55,1.1];// drops: in the viewer from the belly to the burning floor, in the game the real ones are separate instances
  for(let k=0;k<4;k++)on('x7d'+k,false);if(R){const u=inst.ig?inst.dr:null;if(inst.ig){if(u>0&&u<1)on('x7d'+Math.min(2,Math.floor(u*3)),true,[0,y+7.4-u*1.5,-.4]);}
   else{let i=-1;for(let j=0;j<3;j++)if(c>=B[j]&&c<B[j]+.55)i=j;const q=i<0?9:c-B[i];if(q<.3)on('x7d'+Math.floor(q*10),true,[0,y+up+7.6-q*4,(i-1)*20]);else if(q<.55){const e=(q-.3)/.25;on('x7d3',true,[0,Math.max(0,(up+7)*(1-e*e)),(i-1)*20]);}S('body',[p,0,0],[0,y+up,c<1.65?(c/.55-.5-1)*20*1:kf(c,[[1.65,20],[3.4,-30]])]);}}
  if(m.parts.some(q=>q.n==='x8f0_base'))for(let j=0;j<3;j++){const q=R&&VW?c-B[j]-.55:-1,g2=q>0&&c<3.3?Math.min(1,q/.2,(3.3-c)/.4):0;S('x8f'+j+'_base',NO,[0,0,(j-1)*20],g2>0?[g2,1,g2]:NO);for(let i=0;i<5;i++)S('x8f'+j+'_fl'+i,[sn(t*7+i*2+j)*.12,0,sn(t*9+i)*.14],NO,g2>0?[1,(.75+.35*sn(t*(9+i)+i*1.7))*g2,1]:NO);}
  for(let k=0;k<5;k++){const q=(t*1.1+k*.2)%1,n=Math.floor(t*1.1+k*.2);on('x6p'+k,q<.85&&!hu,[(hx(n,k)%9-4)*1.2,up+y+9-q*13,z-4-q*14+(hx(k,n)%5-2)]);}
  return true;}
 if(id==='tbrk'){// heavy: shoulders lead, everything stops dead and trembles. Local time of an attack is inst.t in the game, a loop in the viewer
  let hy=0,hz=0,rt=NO,hr=[.06,0,0],b=[.2,0,0],h=[-.25,0,0],jw=.08+Math.max(0,sn(t*1.4))**6*.3,aR=[-.35,0,.12],fR=-.55,rl=[.55,0,0],aL=[.1,0,.16],fL=-.45,lR=[0,0],lL=[0,0],dust=-1;const br=sn(t*1.9),J=(u,k=1)=>u>0&&u<.35?sn(u*70)*.05*k*Math.exp(-u*9):0;
  if(a==='Idle'){hy=br*.35-.3;b=[.2+br*.025,sn(t*.7)*.1,0];h=[-.25-br*.03,sn(t*.9)*.35,sn(t*.6)*.08];aL=[.1+br*.05,0,.16+br*.03];// weighs the rail in his hand
   const q=t%2.4;if(q<.5){aR[0]-=sn(q/.5*PI)*.22;rl[0]+=sn(q/.5*PI)*.2;}}
  if(a==='Walk'){const w=t*5.2,q=sn(w);hy=Math.abs(cs(w))*1.6-1.6;b=[.3,q*.14,q*.06];h=[-.32,-q*.1,-q*.05];hr=[.06,-q*.1,q*.05];lR=[-q*.55,Math.max(0,-cs(w))*.7];lL=[q*.55,Math.max(0,cs(w))*.7];aL=[.1+q*.4,0,.18];aR=[-.35-q*.18,0,.12];}
  if(a==='Out of the lava'){const p=inst.ig?t:t%3.4;const u=ez(p/.75);hy=-46*(1-u)+(p>.75?-2.6*Math.exp(-(p-.75)*6)*cs((p-.75)*18):0);b=[.5-.75*ez((p-.9)/.35)+.5*ez((p-1.9)/.3),0,0];h=[-.2-.45*ez((p-.95)/.3)*(1-ez((p-1.9)/.3)),0,p>1.1&&p<1.9?sn(t*46)*.05:0];jw=p>1&&p<1.95?.75:.1;const w=ez((p-.9)/.35)*(1-ez((p-1.9)/.3));aR=[-.35-1.5*w,0,.12+.85*w];aL=[.1-1.4*w,0,.16+.95*w];fL=-.45-.5*w;rl=[.55+.9*w,0,0];lR=lL=[-.35*(1-u),.6*(1-u)];dust=p-.62;}
  if(a==='Hold the train'){const s=sn(t*31)*.022;hy=-2.6+s*8;hz=-1;hr=[.22,0,0];b=[.5+s,0,0];h=[-.6,0,s*2];jw=.5+s*4;aR=aL=[-1.45+s,0,.05];fR=fL=-.12;rl=[1.5,0,.9];const q=(t*1.7)%1;lR=[-.75+s,.55];lL=[.5-s,.35];hz+=q<.5?-.6*q:0;dust=(t*1.7)%1*.6;}
  if(a==='Leap'){const p=inst.ig?Math.min(1.35,t):t%2.1,c=ez(p/.3)*(1-ez((p-.32)/.1)),f=cl((p-.34)/.66),fl=p>.34&&p<1.0?1:0;hy=-c*5+(VW&&fl?sn(f*PI)*26:0)-(p>=1?4*Math.exp(-(p-1)*7):0);rt=[fl?-.3+f*.75:0,0,0];b=[.2+c*.45-fl*.25+(p>1?.35*Math.exp(-(p-1)*4):0),0,0];h=[-.25-c*.3,0,0];const u=fl*(1-ez((f-.7)/.3));aR=[-.35-2.1*u+c*.5,0,.12+.3*u];rl=[.55+1*u,0,0];aL=[.1-2*u+c*.5,0,.16+.5*u];lR=lL=[-c*.5-.8*u,c*.8+1*u];jw=.2+.5*u;dust=p-1;}
  if(a==='Smash'){const p=inst.ig?t:t%2.2;// both hands go up over the head, he stands on his toes, then the rail comes down with everything he has (floor at .95 s)
   const u=hit(p,[[0,0],[.5,1],[.84,1.12],[.95,-1,1],[1.35,-.9],[1.8,0],[2.2,0]]),k=Math.max(0,u),d=Math.max(0,-u);aR=[-.35-2.35*k-.72*d+J(p-.95),0,.12-.1*k];fR=-.55+.1*k+.35*d;rl=[.55+.35*k-.42*d,0,0];aL=[.1-2.5*k-.85*d,-.25*(k+d),.16-.1*k];fL=-.45+.2*d;b=[.2-.5*k+.55*d,.12*k,0];h=[-.25+.3*k-.45*d,0,J(p-.95,2)];hy=1.4*k-4*d+J(p-.95,30);hz=3*d-1.4*k;hr=[.06-.12*k+.14*d,0,0];lR=[-.45*d,.5*d];lL=[.35*d,.3*d];jw=.1+.65*k*(p>.5?1:.4)+.3*d;dust=p-.95;}
  if(a==='Sweep'){const p=inst.ig?t:t%2;// turns away with the whole body, then the rail runs round low over the floor (.72 to .95 s)
   const u=hit(p,[[0,0],[.45,-1],[.7,-1.12],[.95,1.15,1],[1.3,1],[1.75,0],[2,0]]);hr=[.1,u*.55,0];b=[.34,u*.75,u<0?.12:-.1];h=[-.35,-u*.7,0];aR=[-.62,0,.35-.1*u];fR=-.3;rl=[.4,-u*.35,0];aL=[-.1-.3*Math.abs(u),0,.5];hy=-1.8*Math.abs(u);lR=[-.3*u,.25*Math.abs(u)];lL=[.3*u,.25*Math.abs(u)];jw=.15+.4*Math.abs(u);dust=p-.95;}
  if(a==='Rammed'){const p=inst.ig?t:t%2.2;rt=[-p*5.2,0,p*1.4];aR=[-2.2+sn(p*13)*.4,0,.9];aL=[-2-sn(p*11)*.4,0,1];lR=[-.8+sn(p*12)*.4,.7];lL=[.3-sn(p*12)*.4,.6];b=[-.3,0,0];h=[-.5,0,0];jw=.8;rl=[1.1,sn(p*9)*.5,0];if(VW){hy=8+62*p-44*p*p;hz=-p*34;if(p>1.7)hy-=60*(p-1.7);}}
  hy-=hu*1.4;hz-=hu*2;b=[b[0]-hu*.3,b[1],b[2]];jw+=hu*.4;S('hip',[hr[0]+rt[0],hr[1],hr[2]+rt[2]],[0,hy,hz]);S('body',b);S('head',h);S('jaw',[jw,0,0]);T2('buf',NO,[0,0,-J(dust,14)]);S('armR',aR);S('foreR',[fR,0,0]);S('rail',rl);S('armL',[aL[0],-aL[1],-aL[2]]);S('foreL',[fL,0,0]);
  // the feet stay on the ground: what the hips do, the legs take back
  const fly=rt[0]?1:0,L=(s,q)=>{const k=fly?0:cl(-hy/11,0,1);S('leg'+s,[q[0]-hr[0]-k*.75,-hr[1]*1,0]);S('shin'+s,[q[1]+k*1.35,0,0]);};L('R',lR);L('L',lL);
  for(let k=0;k<4;k++){const E=[0,.1,.24,.42,.7];on('x4s'+k,dust>=E[k]&&dust<E[k+1],a==='Smash'?[17,3+dust*14,34+dust*8]:a==='Sweep'?[-14,3+dust*12,26]:[k%2?10:-10,3+dust*16,-2]);}return true;}
 // Goblin bomber
 const P0=a==='Throw',c=VW&&P0?t%5.6:t;let hy=-Math.abs(sn(t*2.8))*.5,b=[.06,0,sn(t*2.8)*.05],h=[0,sn(t*1.1)*.45,sn(t*2.2)*.08],aR=[.1,0,.3],aL=[.1,0,.3],nR=-.7,nL=-.7,l=[0,0],hb=0,ea=sn(t*3)*.08+Math.max(0,sn(t*1.6))**12*sn(t*38)*.3,ke=sn(t*2.8)*.03;
 if(P0){// pulls a bomb out of the keg, lifts it over his head, bends back with his whole belly and hurls it (leaves the hands at .85 s)
  const u=kf(c,[[0,0],[.22,.55],[.42,1],[.7,1.25],[.85,-.9],[1.15,-.6],[1.5,0],[6,0]]),k=Math.max(0,u),d=Math.max(0,-u);hb=c>.12&&c<.85?1:0;aR=aL=[.1-2.75*Math.min(1,k)-1.35*d,0,.3-.22*Math.min(1,k)];nR=nL=-.7+.5*k+.5*d;b=[.06-.42*k+.62*d,0,0];h=[-.1-.15*k-.35*d,0,0];hy=k*.8-d*1.4;l=[.25*k-.4*d,-.2*k+.3*d];ke=-.1*k+.25*d;}
 if(a==='Panic'){// the bomb comes back: he hops, waves both arms and tries to hide under his pot
  const w=t*17;hy=Math.abs(sn(w*.5))*3;aR=[-2.7+sn(w)*.35,0,.5];aL=[-2.7-sn(w)*.35,0,.5];nR=nL=-.3;h=[-.35,sn(w*.5)*.5,sn(w)*.12];b=[-.1,sn(w*.5)*.2,0];l=[sn(w*.5)*.5,-sn(w*.5)*.5];ea=.45+sn(w)*.2;ke=sn(w)*.1;}
 hy-=hu*.6;b[0]-=hu*.5;S('hip',NO,[0,hy,-hu*2]);S('body',b);S('keg',[ke,0,0]);S('head',h);T2('gog',NO,[0,Math.max(0,hu)*1.2,0]);T2('ear',[0,ea,ea*1.4]);S('armR',aR);S('handR',[nR,0,0]);S('armL',[aL[0],0,-aL[2]]);S('handL',[nL,0,0]);S('legR',[l[0],0,0],[0,-hy,0]);S('legL',[l[1],0,0],[0,-hy,0]);
 const fr=Math.floor(t*12)%4;for(let k=0;k<4;k++)S('x1c'+k,[-(b[0]+h[0])*.8,0,-(h[2]||0)],NO,k===fr?[1,1,1]:NO);
 {// the bomb: over his head; in the viewer also flight, landing, fuse, drawing in, burst
  const T=c-.85,L=1.1,DZ=64,fly=VW&&P0&&T>=0,im=T-L-1.33,sh=im>0?Math.max(.01,1-im*3.2):1,live=hb||fly&&im<.17;let y=30+hy,z=-1,r=0;if(hb){const k=ez((c-.12)/.3);y=14+18*k+hy-3*ez((c-.42)/.3);z=-9+9*k-5*ez((c-.42)/.28)+16*cl((c-.74)/.11);}
  if(fly){const q=Math.min(1,T/L);y=(1-q)*31+sn(q*PI)*24+(T>L?Math.max(0,sn(Math.min(1,(T-L)/.28)*PI))*5*(T-L<.28?1:0):0);z=11+(DZ-11)*q+(T>L?8*(1-Math.exp(-(T-L)*2.4)):0);r=z/5.5;}
  const g=live?sh:0;S('x7ball',[r,0,0],[0,y,z],[g,g,g]);S('x7fuse',[0,0,sn(t*20)*.1],NO,live?[1,1,1]:NO);
  if(m.parts.some(q=>q.n==='x8s')){const Q=fly&&im>=0?im:9,ZZ=DZ+8,O=[0,0,ZZ],B=[.17,.23,.3,.38,.48,.6,.74,.9,1.07,1.25];for(let k=0;k<3;k++)on('x8i'+k,Q>=k*.057&&Q<(k+1)*.057,O,[0,Q*3,0]);for(let k=0;k<9;k++)on('x8b'+k,Q>=B[k]&&Q<B[k+1],O);on('x8s',Q>=.2&&Q<1.7,O);for(let i=0;i<9;i++){const u=Q-.17,an=i*2.4+.5,v=26+hx(i,1)%18,yy=8+(46+hx(i,2)%26)*u-75*u*u;on('x9d'+i,u>0&&u<1.4&&yy>0,[cs(an)*v*u*1.3,yy,ZZ+sn(an)*v*u*1.3],[u*9,u*7,0]);}}}
 return true;};
})();
