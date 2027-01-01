/* ---------- forest versions of the universal enemies in the Haunted Grove (world 8): bodies and movement; how they fight: HG.mob in momo.js ----------
   Owner's answers (Jan 1): slime, spiky burr and shardling get their own version here (not beetle, owl, scorpion, wolf, yeti, warlock); "made of the forest"; in the ghost world "they show their ghost": body see-through, a glowing soul inside, one stronger move.
   slime_moss = a heap of moss (soul: a frog) · burr_root = a knot of thorn roots (soul: a hedgehog) · shard_stump = a mole with a tree stump on its back (soul: the mole). Each from a blank page, own pose.
   Every joint n is empty and carries two drawings: L+n the living body, x4+n the same as clear ghost light. x5… = the soul, x7… = what the attack sets off (viewer only). I.gh 0..1 = how much ghost. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),ez=x=>{x=cl(x);return x*x*(3-2*x);},I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001];
window.groveMobsG=function*(A){const k=GKIT(A),{V,put,raw,lit,box,el,horn,seg,crop,mir,tidy,ghost,P,mk,PAL,hx}=k,VW=document.documentElement.dataset.app==='viewer';k.B=[22,-3,30,22];
 const room=()=>V(-22,-3,-22,22,30,22),none=()=>V(0,0,0,0,0,0),EYE='#ffc64a',
  bark=(x,y,z)=>{const q=Math.abs(sn(Math.atan2(z,x)*6+y*.3));return q<.2?PAL.W[1]:'W';},
  glass=(n,v,piv,par)=>P(n,v,piv,par,{gl:1,bk:[{v,mx:I4}]}),
  // the see-through body: one calm cold light (it has to glow, or it turns grey in the ghost world), the soul inside is brighter
  veil=(c,lo=-99,hi=99)=>{const H=(x,y,z)=>y<lo||y>hi||x>=c.x0&&x<=c.x1&&y>=c.y0&&y<=c.y1&&z>=c.z0&&z<=c.z1&&c.a[(x-c.x0)+(y-c.y0)*c.w+(z-c.z0)*c.w*c.h]>0;const g={...c,a:new Uint32Array(c.a.length)};for(let i=0;i<c.a.length;i++){const q=c.a[i];if(!q)continue;const x=c.x0+i%c.w,y=c.y0+(i/c.w|0)%c.h,z=c.z0+(i/(c.w*c.h)|0);/* only a shell: nothing stands in front of the soul but one thin skin */if(H(x+1,y,z)&&H(x-1,y,z)&&H(x,y+1,z)&&H(x,y-1,z)&&H(x,y,z+1)&&H(x,y,z-1)){g.a[i]=0;continue;}const l=((q>>16&255)*.3+(q>>8&255)*.6+(q&255)*.1)/255,glo=q>>24&1;g.a[i]=(parseInt((glo?'e6fff8':l>.72?'a8f0e6':l>.42?'58c8c0':l>.2?'48b4ae':'2c8a88'),16)|1<<25|1<<24)>>>0;}return g;},
  two=(n,piv,par,c,lim=[])=>[P(n,none(),piv,par,{noise:0}),P('L'+n,c,piv,n),glass('x4'+n,veil(c,...lim),piv,n)],
  J=(n,piv,par,f,o={})=>{const v=room();f(v);if(o.sym)k.sym(v);tidy(v,o.crumb??6);lit(v);return two(n,piv,par,crop(v),o.lim);},
  JT=(n,piv,par,f,o={})=>{const v=room();f(v);tidy(v,o.crumb??6);lit(v);const c=crop(v);return [...two(n+'R',piv,par,c),...two(n+'L',[-piv[0],piv[1],piv[2]],par,mir(c))];},
  // the soul: solid, bright, drawn from clean shapes
  SO=(n,piv,par,f,sym=1)=>{const v=room();f(v);if(sym)k.sym(v);return P(n,crop(v),piv,par,{noise:0});},
  G0='#1c9a90',G1='#46d8ca',G2='#a4fff0',G3='#ffffff',
  sg=(v,cx,cy,cz,rx,ry,rz)=>el(v,cx,cy,cz,rx,ry,rz,(x,y,z)=>y>cy+ry*.35?G2:y<cy-ry*.45?G0:G1,1);
 yield;
 /* ===== MOSS SLIME: a soft hill that gets up. Three shaggy tiers of moss, the mouth opens between them like a hole under a tree ===== */
 {const tier=(t,y0,y1,r0,r1,sd,zs=0)=>{for(let y=y0;y<=y1;y++)for(let x=-16;x<=16;x++)for(let z=-16;z<=16;z++){const a=Math.atan2(z-zs,x),q=Math.hypot(x,(z-zs)*1.04),u=(y-y0)/(y1-y0||1),rr=(r0+(r1-r0)*u)*(1+.05*sn(a*3+sd)+.03*sn(a*7+sd*2));if(q<=rr)put(t,x,y,z,y<=0?'E':'M');}
   // the lower edge hangs down in shags
   for(let i=0;i<30;i++){const a=i/30*6.283,r=r0*(1+.05*sn(a*3+sd)+.03*sn(a*7+sd*2))+.4,l=1+hx(i,sd)%3;for(let q=0;q<l;q++)for(const w of [0,.07])put(t,cs(a+w)*r,Math.max(0,y0-q),sn(a+w)*r+zs,'M');}};
  const body=J('bd',[0,0,0],-1,t=>{tier(t,0,5,11.6,10.4,1);
    for(let x=-6;x<=6;x++)for(let z=3;z<=14;z++)for(let y=3;y<=6;y++)if(Math.abs(x)<=6-(y<4?1:0))put(t,x,y,z,z<5?'#0d120e':null);for(let x=-6;x<=6;x++)for(let z=5;z<=9;z++)put(t,x,2,z,'#1a1216');
    for(const [x,h] of [[-5,2],[-2,3],[1,2],[4,3]])for(let q=0;q<h;q++)put(t,x,3+q,9.4-Math.abs(x)*.22,q===h-1?PAL.B[4]:'B');
    // a snail shell and a stone that it has picked up
    for(let q=0;q<22;q++){const a=q*.42,r=3-q*.12;put(t,-10.5,4+sn(a)*r,1+cs(a)*r,q%4===0?PAL.A[4]:'A');put(t,-9.6,4+sn(a)*r*.9,1+cs(a)*r*.9,'A');}el(t,9.6,1,-4,2.6,2.2,2.4,'S');},{lim:[0,5]}),
   mid=J('md',[0,5,-3],'bd',t=>{tier(t,6,11,10.2,8.2,2.4,-.4);for(let x=-5;x<=5;x++)for(let z=4;z<=14;z++)for(let y=6;y<=7;y++)if(Math.abs(x)<=(y>6?4:5))put(t,x,y,z,z<5?'#0d120e':null);
    for(const [x,h] of [[-4,2],[-1,2],[2,3],[5,2]])for(let q=0;q<h;q++)put(t,x,7-q,9-Math.abs(x)*.25,q===h-1?PAL.B[4]:'B');
    for(const s of [-1,1]){for(let x=3;x<=5;x++)for(let y=9;y<=11;y++)for(let z=5;z<=12;z++)put(t,s*x,y,z,z<7?'#0d120e':null);for(const [a,b] of [[3,9],[4,9],[4,10],[3,10]])put(t,s*a,b,7,b>9&&a<4?'#fff2b0':EYE,1);}},{lim:[6,11]}),
   top=J('tp',[0,11,-3],'md',t=>{for(let y=11;y<=17;y++)for(let x=-10;x<=10;x++)for(let z=-11;z<=10;z++){const u=(y-11)/6.6,r=8.6*Math.sqrt(Math.max(0,1-u*u))*(1+.06*sn(Math.atan2(z,x)*4));if(Math.hypot(x,z+.8)<=r)put(t,x,y,z,'M');}
    for(let x=-7;x<=7;x++){const l=1+(hx(x,7)%3===0?1:0);for(let q=0;q<l;q++)put(t,x,11-q+(Math.abs(x)<2?0:0),7.6-Math.abs(x)*.28,'M');}// heavy brow of moss
    for(let q=0;q<7;q++)put(t,-6+q,15+R(sn(q*.5)*1.4),-3+q*.3,'W');},{lim:[11,99]}),// a twig across its back
   capm=(n,x,y,z,h,r)=>J(n,[x,y,z],'tp',t=>{for(let q=0;q<h;q++)put(t,x,y+q,z,'Z');for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const q=Math.hypot(a,b);if(q<=r+.3){put(t,x+a,y+h,z+b,'V');if(q<=r-1)put(t,x+a,y+h+1,z+b,(a+b)%3===0&&q>0?PAL.V[4]:'V');}}},{crumb:1}),
   spr=J('sp',[0,17,1],'tp',t=>{for(let q=0;q<6;q++)put(t,sn(q*.5)*.8,17+q,1+q*.15,'W');for(const s of [-1,1])for(let q=1;q<5;q++){put(t,s*q,20+q*.7,1.6,PAL.M[q>2?4:3]);if(q>1&&q<4)put(t,s*q,20+q*.7,2.6,PAL.M[3]);}},{crumb:1});
  const frog=[SO('x5a',[0,2,0],'bd',v=>{sg(v,0,6,-1,5.4,3.6,5.6);sg(v,4.6,4,-3.6,2.4,2.4,3.4);horn(v,[5,3.6,-4],[8,5,-1],[6.4,1.6,1.4],1.2,.8,G1,1);horn(v,[3.4,5,3],[6,3.6,4],[5,1.4,6],1,.7,G1,1);for(const d of [-1,0,1])put(v,5+d,1,7,G2,1);}),
   SO('x5h',[0,7,2],'x5a',v=>{sg(v,0,8,4,4.6,2.8,3.8);sg(v,3,11,3.4,1.9,1.9,1.9);for(const [a,b] of [[3,11],[4,11],[3,12]])put(v,a,b,5,'#04181c');put(v,3,12,5,G3,1);for(let x=0;x<=3;x++)put(v,x,7,8-x*.3,G0);}),
   SO('x5t',[0,6,6],'x5h',v=>sg(v,0,5.6,5.4,2.6,1.8,2,1))];
  mk('slime_moss','Moss slime',18,[...body,...mid,...top,...capm('ka',-3,15,-4,3,2),...capm('kb',3,16,-2,2,1),...capm('kc',5,13,-5,2,2),...spr,...frog],'Slime of this wood: a hill of moss that gets up when you come near. In the ghost world you see the frog that sleeps in it, and it leaps far and lands in a ring of ghost fire',[[0,8,8,'#ffc060',20,0],[0,9,0,'#5af0e0',34,0]],['Idle','Hop','Hurt','Ghost','Ghost leap','Crumble'],'Enemies');
  if(VW){const M=window.__greg.slime_moss;for(let i=0;i<7;i++)k.add(M,window.__greg.g_bfire,'x7'+'abcdefg'[i]);}}yield;
 /* ===== ROOT BURR: one root that has tied itself into a knot, thorns outside, something small inside that looks out ===== */
 {const CY=11,eyeGap=(x,y,z)=>z>2&&Math.hypot(Math.abs(x)-2.6,y-CY-1)<2.9;
  const knot=J('bd',[0,CY,0],-1,t=>{const ring=(n1,n2,r,w,ph)=>{for(let q=0;q<170;q++){const a=q/170*6.283,c=cs(a),s=sn(a),rr=r+sn(a*3+ph)*.7,p=[0,1,2].map(i=>(n1[i]*c+n2[i]*s)*rr);el(t,p[0],CY+p[1],p[2],w,w,w,(x,y,z)=>(q%9===0?PAL.W[1]:'W'));}};
    ring([1,0,0],[0,.25,.97],8.1,1.7,0);ring([.6,.8,0],[.1,0,1],7.9,1.5,1.4);ring([0,1,0],[.86,0,.5],8.2,1.6,2.2);ring([0,1,.2],[.3,-.2,.93],7.7,1.4,3.6);
    for(let i=0;i<34;i++){const u=1-2*(i+.5)/34,a=i*2.39996,r=Math.sqrt(1-u*u),d=[Math.abs(cs(a)*r),u,sn(a)*r];if(eyeGap(d[0]*8,CY+d[1]*8,d[2]*8)||d[1]<-.8)continue;const b=[d[0]*7.4,CY+d[1]*7.4,d[2]*7.4],l=3.6+hx(i,3)%3;seg(t,b,[d[0]*9,CY+d[1]*9,d[2]*9],1.3,.9,'W');horn(t,[d[0]*8.6,CY+d[1]*8.6,d[2]*8.6],[d[0]*(9.6+l*.5),CY+d[1]*(9.6+l*.5)+.5,d[2]*(9.6+l*.5)],[d[0]*(9+l),CY+d[1]*(9+l)+.4,d[2]*(9+l)],.9,.5,(x,y,z,q)=>q>.45?'B':'W');}
    for(let x=-12;x<=12;x++)for(let y=0;y<=24;y++)for(let z=3;z<=14;z++)if(eyeGap(x,y,z))put(t,x,y,z,null);
    for(const [x,y,z] of [[3,20,-2],[7,17,1],[5,18,-5],[1,20,2]])el(t,x,y-.6,z,2.2,1,2,'M');for(const [x,y,z,c] of [[9,18,-3,'#8a4c34'],[10,13,-6,'#6d3348'],[4,22,1,'#8a4c34']])for(const [a,b] of [[0,0],[1,0],[0,1],[1,1],[2,1]])put(t,x+a,y,z+b,c);},{sym:1}),
   core=[P('Lco',(()=>{const v=room();el(v,0,CY,0,6.2,6.2,6,'#130d14');for(const s of [-1,1])for(const [a,b,c] of [[2,1,EYE],[3,1,EYE],[2,2,'#fff2b0'],[3,2,EYE],[3,0,'#c8781a'],[2,0,'#c8781a']])put(v,s*a,CY+b,6,c,1);return crop(v);})(),[0,CY,0],'bd',{noise:0})],
   legs=[];for(const [n,x,z] of [['lf',5.4,5],['lb',5.4,-5]])legs.push(...JT(n,[x,7,z],-1,t=>{horn(t,[x,7,z],[x+4.6,8.5,z*1.5],[x+4.4,0,z*1.55],1.7,1,'W');for(const [a,b] of [[1.4,.6],[-.4,1.6],[.8,-1.2]])put(t,x+4.4+a,0,z*1.55+b*Math.sign(z),PAL.W[3]);put(t,x+5.6,4,z*1.5,'B');}));
  const hog=[SO('x5a',[0,CY,0],'bd',v=>{for(let i=0;i<70;i++){const u=1-2*(i+.5)/70,a=i*2.39996,r=Math.sqrt(1-u*u),d=[Math.abs(cs(a)*r),u,sn(a)*r];if(d[2]>.35&&d[1]<.5)continue;seg(v,[d[0]*3,CY+d[1]*3,-.6+d[2]*3],[d[0]*5.6,CY+d[1]*5.4,-.6+d[2]*5.6],.6,.45,i%3?G1:G2,1);}sg(v,0,CY-.4,0,3.8,3.6,4);}),
   SO('x5h',[0,CY,2],'x5a',v=>{sg(v,0,CY-.6,3.4,2.6,2.3,2.4);horn(v,[0,CY-1,5],[0,CY-1.4,6.4],[0,CY-.8,7.2],1.1,.7,G2,1);put(v,0,CY-.6,8,'#04181c');put(v,2,CY,5,'#04181c');put(v,2,CY+1,5,G3,1);el(v,2.4,CY+2,2.6,1,1.2,.7,G2,1);})];
  mk('burr_root','Root burr',23,[...knot,...core,...legs,...hog],'Spiky Burr of this wood: a knot of thorn roots that walks on four root ends, curls up and rolls at you. In the ghost world a hedgehog looks out, and when it stops its thorns fly in all directions',[[0,12,9,'#ffc060',18,0],[0,11,0,'#5af0e0',34,0]],['Idle','Walk','Curl up','Move','Hurt','Ghost','Ghost thorns','Crumble'],'Enemies');
  mk('g_spine','Ghost thorn',4,[P('b',(()=>{const v=V(-3,-3,-8,3,3,8);horn(v,[0,0,-7],[0,.6,0],[0,0,7],1.5,.5,(x,y,z,t)=>t>.7?'#ffffff':t>.35?'#a4fff0':'#2fc8c0',1);for(const [z,a] of [[-4,1],[-1,-1]]){put(v,a,1,z,'#46d8ca',1);put(v,a*2,2,z-1,'#a4fff0',1);}return crop(v);})(),[0,0,0],-1,{noise:0})],'the Root burr throws eight of them at once, in all directions. Jump over them',[[0,0,0,'#5af0e0',22,0]],['Fly'],'Traps & machines');
  if(VW){const M=window.__greg.burr_root;for(let i=0;i<8;i++)k.add(M,window.__greg.g_spine,'x7'+'abcdefgh'[i]);}}yield;
 /* ===== STUMP MOLE (shardling): only an old stump among the leaves, until it gets up ===== */
 {const body=J('bd',[0,6,0],-1,t=>{el(t,0,6,0,7.4,4.6,9,(x,y,z)=>z%4===0&&y>4?PAL.L[1]:'L');el(t,0,3.6,.6,5.6,2.6,7.4,'Z');
    // the stump: flaring foot that grips the back, bark with deep grooves, year rings on the cut
    for(let y=7;y<=16;y++)for(let x=-12;x<=12;x++)for(let z=-13;z<=11;z++){const a=Math.atan2(z+1,x),q=Math.hypot(x,z+1),r=6.3+Math.max(0,1-(y-7)/4)**2*3.4*(1+.5*cs(a*5))+.35*sn(a*9);if(q>r)continue;const top=y===16||y===15&&x>2&&z>1,e=r-q;if(y===16&&x>2&&z>1)continue;put(t,x,y,z,top?(e<1.3?PAL.W[3]:R(q+sn(a*3)*.4)%3===0?PAL.K[1]:PAL.K[3]):Math.abs(sn(a*6))<.25?PAL.W[1]:'W');}
    for(let i=0;i<6;i++){const a=i*1.047+.5,c=cs(a),d=sn(a);horn(t,[c*7,9,d*7-1],[c*10,8,d*10-1],[c*9.4,3.4,d*11-1],1.6,.8,'W');}
    for(const [x,z] of [[-4,-4],[-5,0],[-2,-6],[4,-5]])el(t,x,16.6,z,2,1,1.8,'M');for(const [x,y,z] of [[-7,12,-1],[-6.6,10,3]])for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<6)put(t,x+a*.6,y,z+b,'V');put(t,-3,17,-3,'Z');put(t,-3,18,-3,'Z');for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])put(t,-3+a,19,-3+b,'R');}),
   head=J('hd',[0,6,7],'bd',t=>{el(t,0,6.6,9.6,4.6,3.8,4.4,'L');horn(t,[0,6.6,11],[0,6.8,14],[0,6,16.4],3.2,1.9,'L');for(let i=0;i<8;i++){const a=i*.785;seg(t,[cs(a)*1.2,6+sn(a)*1.2,17.4],[cs(a)*3.4,6+sn(a)*3.2,18.6],.7,.5,i%2?'#d8848a':'#b8606c');}put(t,0,6,18,'#5a2430');
     for(const x of [3])for(const [a,b] of [[0,0],[0,1],[1,0]])put(t,x+a,8+b,13-a,b?'#fff2b0':EYE,1);put(t,3,10,12,PAL.L[0]);put(t,4,10,12,PAL.L[0]);put(t,2,9,13,PAL.L[0]);for(const q of [0,1,2])put(t,1+q*.9,4.4,15-q*.8,'B');},{sym:1}),
   jaw=J('jw',[0,4.4,8.6],'hd',t=>{for(let z=8;z<=15;z++)for(let x=-3;x<=3;x++)if(Math.abs(x)<=3.2-(z-8)*.24)put(t,x,3,z,'L');for(const z of [11,13,15])put(t,z===15?1:2,4,z,PAL.B[4]);for(let z=9;z<14;z++)put(t,0,4,z,'#8a3444');},{sym:1}),
   arm=JT('ar',[6,6,5],'bd',t=>{horn(t,[6,6,5],[10,7,6],[10.4,2.6,8],2.4,1.9,'L');}),claw=[...J('cwR',[10.4,2.6,8],'arR',t=>{el(t,10.4,1.8,9,2.6,1.6,2.4,'L');for(const a of [-2,0,2])horn(t,[10.4+a,1.8,10.6],[10.4+a*1.4,2.6,13.4],[10.4+a*1.5,0,15],.9,.5,(x,y,z,q)=>q>.6?PAL.B[4]:'B');})],
   leg=JT('lg',[5.4,4,-6],'bd',t=>{horn(t,[5.4,4,-6],[8.4,4,-7],[7.6,.8,-5],1.8,1.2,'L');for(const a of [-1,0,1])put(t,7.6+a,0,-3,'B');}),tail=J('tl',[0,5,-8],'bd',t=>{horn(t,[0,5,-8],[1,7,-13],[-2,5,-17],1.2,.5,'W');put(t,-2,7,-15,'M');put(t,-1,7,-14,'M');});
  // mirror the right claw for the left hand
  const cR=claw[1].v||claw[1],cL=(()=>{const v=room();el(v,10.4,1.8,9,2.6,1.6,2.4,'L');for(const a of [-2,0,2])horn(v,[10.4+a,1.8,10.6],[10.4+a*1.4,2.6,13.4],[10.4+a*1.5,0,15],.9,.5,(x,y,z,q)=>q>.6?PAL.B[4]:'B');lit(v);return two('cwL',[-10.4,2.6,8],'arL',mir(crop(v)));})();
  const mole=[SO('x5a',[0,6,0],'bd',v=>{sg(v,0,6.4,-1,5.2,4,7);sg(v,4,3.6,-5,1.6,1.4,2.2);horn(v,[4.6,6,4],[7.4,6,6],[7.6,3.6,8.6],1.5,1.1,G1,1);for(const a of [-1,0,1])horn(v,[7.6+a,3.4,9],[7.6+a*1.5,4,11],[7.6+a*1.7,2.4,12.4],.7,.45,G3,1);horn(v,[0,5,-7],[0,5,-10],[0,7,-12],.8,.45,G1,1);}),
   SO('x5h',[0,6.6,5],'x5a',v=>{sg(v,0,7,7.6,3.3,2.8,3.4);horn(v,[0,6.8,10],[0,7,12],[0,6.4,13.6],1.9,1,G1,1);for(let i=0;i<8;i++){const a=i*.785;put(v,cs(a)*1.8,6.4+sn(a)*1.8,15,G3,1);}put(v,2,8.6,10,'#04181c');put(v,2,9.4,10,G3,1);})];
  mk('shard_stump','Stump mole',20,[...body,...head,...jaw,...arm,...claw,...cL,...leg,...tail,...mole],'Shardling of this wood: digs under the leaves until only the old stump on its back shows, then bites from below. In the ghost world a ring of thorns shoots up around it',[[0,8,14,'#ffc060',16,0],[0,10,0,'#5af0e0',34,0]],['Idle','Move','Dig','Bite','Hurt','Ghost','Ghost bite','Crumble'],'Enemies');
  if(VW){const M=window.__greg.shard_stump;for(let i=0;i<7;i++)k.add(M,window.__greg.g_thorn,'x7'+'abcdefg'[i]);}}yield;
};
const IDS=new Set(['slime_moss','burr_root','shard_stump','g_spine']),jolt=(p,f=38,k=7)=>p>0&&p<.8?sn(p*f)*Math.exp(-p*k):0;
window.GMOB_POSE=(I,S,t,a,m)=>{const id=m.id;if(!IDS.has(id))return false;const ig=I.ig;if(id==='g_spine'){S('b',[0,0,t*9]);return true;}
 const gh=ig?I.gh??0:a==='Crumble'?0:/^Ghost/.test(a)?1:0,gs=gh>.5,hr=I.hr??(a==='Hurt'?t%1.2:9),hu=hr<.05?hr/.05:hr<.9?Math.exp(-(hr-.05)*5.5)*cs((hr-.05)*13):0,w0=I.wt??t;
 if(a==='Hurt'&&!ig)I.tint=[1,1,1,Math.max(0,hu)*.6];
 for(const p of m.parts){const c=p.n;if(c[0]==='L')S(c,NO,NO,gs?OF:ON);else if(c[0]==='x'){if(c[1]==='4')S(c,NO,NO,gs?ON:OF);else if(c[1]==='7')S(c,NO,NO,OF);}}
 const br=sn(w0*2.1),B0=gs?ON:OF;I.lk=1;
 if(id==='slime_moss'){let y=0,sq=0,lean=0,mo=.04+Math.max(0,sn(w0*.8))**8*.14,T=t;
  if(a==='Hop'){const p=t%1,c=p<.25?ez(p/.25):p<.34?1-ez((p-.25)/.09):0,u=cl((p-.25)/.5);sq=c*.24;y=sn(u*PI)*(p>.25&&p<.75?10:0);if(p>.25&&p<.75){sq=-.16*sn(u*PI);lean=.16*cs(u*PI);mo=.17;}if(p>=.75)sq=.3*jolt(p-.75+.04,15,6)+.1*Math.exp(-(p-.75)*9);}
  if(a==='Ghost leap'){const p=ig?t:t%3.2;if(p<.55){sq=.34*ez(p/.4);mo=.02;lean=-.06*ez(p/.4)+(p>.3?sn(p*70)*.02:0);}else if(p<1.15){const u=(p-.55)/.6;y=sn(u*PI)*(ig?0:30);sq=-.22*sn(u*PI);lean=.5*cs(u*PI);mo=.26;}else{const u=p-1.15;sq=.42*Math.exp(-u*3.2)*cs(u*13)+.06;mo=.1;}
   if(!ig&&p>1.15&&p<2.9)for(let i=0;i<7;i++){const q='x7'+'abcdefg'[i],f=Math.floor(t*14+i*3)%8,A=i/7*6.283;for(let j=0;j<8;j++)S(q+'f'+j,NO,[sn(A)*22,0,cs(A)*22],j===f?ON:OF);}}
  if(hu){sq+=.2*hu;lean-=.4*hu;mo+=.4*Math.abs(hu);}
  const s=1+sq*.55,h=1-sq,lag=ig?(I.lg=(I.lg||0)+(sq-(I.lg||0))*.25):sq*.7;S('bd',[lean*.5,0,br*.015],[0,y,0],[s,h*(1+br*.012),s]);S('md',[lean*.4-mo,sn(w0*.7)*.1,br*.02],[0,mo*3,0]);S('tp',[lean*.5-mo*.35+lag*.1,sn(w0*.7-.5)*.07,-br*.03]);
  for(const [q,o] of [['ka',0],['kb',1.7],['kc',3.1]])S(q,[sn(w0*2.6+o)*.06-lean*.8+lag*.5,0,sn(w0*2.1+o)*.07]);S('sp',[-lean*1.3+sn(w0*2.3)*.12+lag,0,sn(w0*1.7)*.16]);
  // the frog sleeps, blinks, and stretches its legs in the leap
  const fl=y>2?1:0;S('x5a',[lean*.6-.1*fl,0,0],[0,sn(w0*1.6)*.4+fl*1.5,0],B0);S('x5h',[sn(w0*1.1)*.08-.2*fl,sn(w0*.6)*.2,0]);const th=1+Math.max(0,sn(w0*5))*.3;S('x5t',NO,NO,[th,th,th]);return true;}
 if(id==='burr_root'){let y=0,an=0,cu=0,b=[br*.03,sn(w0*.7)*.14,0],wk=0,ph=t*9;if(a==='Walk'){wk=1;b=[.06,sn(ph)*.1,cs(ph)*.07];y=Math.abs(sn(ph))*.8;}
  if(a==='Curl up'){const p=ig?t:t%1.4;cu=ez(p/.35);b=[-.3*ez(p/.5)+(p>.3?sn(p*60)*.03:0),0,0];y=-2.6*cu;}
  if(a==='Move'){cu=1;an=ig?I.ra??t*11:t*11;y=-2.4+Math.abs(sn(an*1.5))*1.3;b=[an,0,0];}
  if(a==='Ghost thorns'){const p=ig?t+.0:t%3.4,q=ig?p:p-1.3;if(!ig&&p<1.3){cu=p<.35?ez(p/.35):1;an=p<.4?0:(p-.4)*12;b=[an,0,0];y=-2.4*cu;}else{cu=1-ez((q-.9)/.4);const sw=q<.5?ez(q/.45):1-ez((q-.5)/.12);b=[sn(q*64)*.05*sw,sn(q*51)*.05*sw,0];y=-2.4*cu+sw*1.4+jolt(q-.5)*1.6;const g=1+.12*sw;S('bd',b,[0,y,0],[g,g,g]);
    if(!ig&&q>.5&&q<1.7)for(let i=0;i<8;i++){const A=i/8*6.283+.39,d=8+(q-.5)*70;S('x7'+'abcdefgh'[i]+'b',[0,A,q*9],[sn(A)*d,9,cs(A)*d],d<74?ON:OF);}}}
  if(hu){b[0]-=.5*hu;y+=Math.abs(hu)*1.5;}
  if(a!=='Ghost thorns'||!ig&&t%3.4<1.3)S('bd',b,[0,y,0]);
  for(const [n,q,o] of [['lfR',1,0],['lfL',-1,PI],['lbR',1,PI],['lbL',-1,0]]){const l=wk?Math.max(0,cs(ph+o)):Math.max(0,sn(w0*1.1+o+q))**12*.4;S(n,[wk?-sn(ph+o)*.35:0,0,q*(l*.28-cu*1.5)],[-q*cu*4,l*1.4+cu*4+(wk?0:br*.15),0],cu>.8?OF:ON);}
  S('x5a',[-b[0]*(a==='Move'||an?1:.5)+sn(w0*1.9)*.05,0,0],[0,sn(w0*1.6)*.3,0],B0);S('x5h',[sn(w0*6)*.06,sn(w0*1.1)*.3,0]);const bl=(w0%3.3)>3.18;if(!gs)S('Lco',a==='Move'?[-b[0],0,0]:NO,NO,bl?[1,.99,.96]:ON);else S('Lco',NO,NO,OF);return true;}
 // stump mole
 {let y=0,b=[br*.02,0,0],h=[sn(w0*1.7)*.07,sn(w0*.8)*.25,0],jw=.05,wk=0,ph=t*10,dg=0,ac=0,z=0;if(a==='Move'){wk=1;b=[.03,sn(ph)*.05,cs(ph)*.05];y=Math.abs(sn(ph))*.6;}
  if(a==='Dig'){const p=ig?I.dig??0:t%3<.6?(t%3)/.6:t%3<2.4?1:1-(t%3-2.4)/.6;dg=ez(p);ac=p>0&&p<1?1:0;b=[.3*sn(dg*PI),0,ac*sn(t*34)*.04];}
  if(a==='Bite'||a==='Ghost bite'){const L=a==='Bite'?2.2:3.4,p=ig?t:t%L,q=ig?p:p-(a==='Bite'?.5:1.1);if(q<0){dg=1;if(!ig&&a==='Ghost bite'&&p<.5)dg=ez(p/.5);b=[0,0,sn(t*40)*.03];}else{const u=q/.34;dg=1-ez(q/.16);y=u<1?sn(cl(u)*PI)*11:0;b=[q<.4?-.7*(1-ez(q/.34)):.12*jolt(q-.34),0,0];jw=q<.16?.95:q<.24?.95*(1-(q-.16)/.08):.05;h=[q<.16?-.5:.25*Math.exp(-(q-.2)*4),0,0];
     if(!ig&&a==='Ghost bite'&&q<1)for(let i=0;i<7;i++){const A=i/7*6.283,U=q<.08?q/.08:q>.75?Math.max(0,(1-q)/.25):1;S('x7'+'abcdefg'[i]+'b',[0,A,0],[sn(A)*22,-26*(1-U),cs(A)*22],U>.03?ON:OF);}}}
  if(hu){b[0]-=.35*hu;h[0]-=.5*hu;jw+=.5*Math.abs(hu);}
  S('bd',b,[0,y-dg*11.6,z]);S('hd',[h[0]+dg*.5,h[1]*(1-dg),h[2]]);S('jw',[jw,0,0]);S('tl',[dg*-.6,sn(w0*2.4)*.3+(wk?sn(ph-1)*.3:0),0]);
  for(const [n,q,o] of [['R',1,0],['L',-1,PI]]){const l=wk?Math.max(0,cs(ph+o)):0;S('ar'+n,[wk?-sn(ph+o)*.5:ac?sn(t*30+o)*.9:y>3?-.9:0,0,q*(l*.3+(y>3?.6:0))]);S('cw'+n,[wk?sn(ph+o)*.3:ac?sn(t*30+o-.8)*.6:0,0,0]);S('lg'+n,[wk?sn(ph+o)*.5:y>3?.8:0,0,0],[0,wk?Math.max(0,-cs(ph+o))*1:0,0]);}
  S('x5a',[sn(w0*1.3)*.04,0,0],[0,sn(w0*1.9)*.25,0],B0);S('x5h',[h[0]*.5,sn(w0*.8)*.25,0]);return true;}
};
})();
