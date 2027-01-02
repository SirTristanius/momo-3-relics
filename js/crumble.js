/* ---------- harden and crumble: how the enemies of Emberforge Depths die (owner: the first version "looks fake": a grey tint, then the body was squashed flat) ----------
   When the models are built every enemy is broken into pieces along its own voxels. Beaten, it stays frozen in the pose it had:
   0 s stone creeps up from the feet, the eyes go out · .62 s it trembles, cracks run through it · .78 s it breaks: every piece falls with its own weight, bounces, piles up, still glowing inside
   · 1.8 s piece after piece rots to ash and trickles away, the pile sinks · 3.6 s the wind takes the last heap. One voxel stays one voxel, nothing is ever scaled.
   momo.js sets CRUMBLE.env and calls draw() for every instance with anim 'Crumble'; start() freezes the pose of a beaten enemy. */
(()=>{
const hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;},rn=(a,b)=>hx(a,b,7)%1000/1000;
const CS={cjump:5,fhawk:5,iguard:7,cimp:4.2,lcent:6,mortar:6.4,lbat:4.6,tbrk:7.6,gbomb:5,slime_ember:5.4,beetle_ember:5,lmage:8.6,hound:8.4,wyrml:8,forge3:18,lghost:4.4,scare:6,bknight:5,bknight_g:5,rwitch:8,rpup:3.6,bat_ghost:4,slime_moss:4.6,burr_root:4.4,shard_stump:5,gkeep:8,hollow:12,hydra:15,a_pil:8,a_wall:12,a_bell:11,a_low:8,a_gwall:8,a_tomb:8,a_cross:6,a_angel:8,a_maus:11,a_st0:9,a_st1:10,a_st2:12,a_gst:9,a_gst1:10,a_giant:14,a_dtree:9},ON=1<<25,GL=1<<24,L4=4.7,DG=-150;
const C=window.CRUMBLE={env:null,q:[],L4,add(id,m,parts){this.q.push([id,m,parts]);},
 *build(){const E=this.env;if(!E){this.q=[];return;}const {V,put,upload}=E,one=(c,g,n=1)=>{const v=V(-1,-1,-1,1,1,1);put(v,0,0,0,c,g);if(n>1)put(v,1,0,0,c,g);return upload(v,.03);};
  this.bit=[one('#4d4549',0),one('#3b3539',0,2),one('#7a7174',0),one('#8d8487',0)];this.emb=[one('#f0601a',1),one('#ffa82e',1)];this.embG=[one('#46c8bc',1),one('#b8f4ea',1)];
  // a puff of dust: thick, then torn apart
  this.dust=[[[1.8,52],[2.6,66],[3.4,82],[4,93]],[[2.8,55],[4.2,70],[5.6,84],[6.4,94]]].map(L=>L.map(([Q,ho])=>{const v=V(-9,-9,-9,9,9,9),B=[[0,0,0,1],[.7,.1,.3,.72],[-.65,0,-.35,.7],[.1,.45,-.45,.62],[-.2,-.25,.65,.6]];for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)for(let z=-9;z<=9;z++){let q=9,up=0;for(const [a,b,c,r] of B){const d=Math.hypot(x-a*Q,y-b*Q,z-c*Q)/(Q*r);if(d<q){q=d;up=(y-b*Q)/(Q*r);}}if(q<=1&&hx(x,y,z)%100>=ho)put(v,x,y,z,up>.3?'#8d8487':up>-.35?'#756c6f':'#5d5558');}return upload(v,.03);}));
  for(const [id,m,parts] of this.q){const k2=parts.some(p=>p.vc)?2:1,cs=(CS[id]||6)/k2,ls=[],memo=new Map();let top=1,wide=6;
   parts.forEach((p,pi)=>{if(/^x\d/.test(p.n)&&p.n!=='x1c0'||m.gho&&/^(f\d|m\d|th$|st$|s\d$|q\d$)/.test(p.n))return;const v=p.vc||p.v;/* many necks share one drawing */if(memo.has(v)){for(const e of memo.get(v))ls.push({...e,p:pi});return;}const n0=ls.length,at=(a,x,y,z)=>x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?0:a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h];
    // which piece does a voxel belong to: nearest of scattered points (same index as in momo.js ix())
    const G=new Map(),own=new Map(),K=(x,y,z)=>x+','+y+','+z;for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){const c=E.get(v,x,y,z);if(!c)continue;const X=Math.floor(x/cs),Y=Math.floor(y/cs),Z=Math.floor(z/cs);let b=1e9,k='';for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let q=-1;q<=1;q++){const h=hx(X+i,Y+j,Z+q),d=Math.hypot((X+i+(h%97)/97)*cs-x,(Y+j+((h>>7)%89)/89)*cs-y,(Z+q+((h>>14)%83)/83)*cs-z);if(d<b){b=d;k=K(X+i,Y+j,Z+q);}}if(!G.has(k))G.set(k,[]);G.get(k).push([x,y,z,c]);own.set(K(x,y,z),k);}
    const mid=L=>[0,1,2].map(i=>L.reduce((s,q)=>s+q[i],0)/L.length+.5);
    for(const [k,L] of [...G])if(L.length<10&&G.size>1){const c=mid(L);let b=1e9,o=null;for(const [k2,L2] of G)if(k2!==k){const e=mid(L2),d=Math.hypot(e[0]-c[0],e[1]-c[1],e[2]-c[2]);if(d<b){b=d;o=k2;}}G.get(o).push(...L);for(const q of L)own.set(K(q[0],q[1],q[2]),o);G.delete(k);}
    for(const [k,L] of G){const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const q of L)for(let i=0;i<3;i++){b[i]=Math.min(b[i],q[i]);b[i+3]=Math.max(b[i+3],q[i]);}const mk=f=>{const w=V(...b);for(const q of L){const r=f(q);if(r)put(w,q[0],q[1],q[2],r[0],r[1]);}return k2>1?E.uploadB({bk:[{v:w,mx:[2,0,0,0,0,2,0,0,0,0,2,0,-.5,-.5,-.5,1]}],noise:p.noise??.05}):upload(w,p.noise??.05);},hex=c=>'#'+(c&0xffffff).toString(16).padStart(6,'0');
     const N=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],stone=([x,y,z,c])=>{let edge=0,open=0;for(const [i,j,q] of N){const o=own.get(K(x+i,y+j,z+q));if(o==null)open++;else if(o!==k)edge=o>k?2:Math.max(edge,1);}
       if(edge&&!open)return hx(x,y,z)%5<2?[m.gho?'#2fc8c0':'#a8380e',1]:['#2b2427',0];if(edge===2)return ['#1e1a1d',0];if(c&GL)return [open?'#2a2528':m.gho?'#0d565a':'#5a1c10',0];
       const l=((c>>16&255)*.3+(c>>8&255)*.6+(c&255)*.1)/255,h=hx(x>>1,y>>1,z>>1)%3,g=(52+h*7+l*52+(own.get(K(x,y+1,z))==null?16:0))|0;return ['#'+[g+3,g-3,g].map(q=>Math.max(0,q).toString(16).padStart(2,'0')).join(''),0];};
     const ash=ho=>([x,y,z])=>hx(x,y,z)%100<ho?null:[['#5d5558','#6d6467','#7a7174','#857b7e'][hx(x>>1,y,z>>1)%4],0];
     const c0=mid(L),c=k2>1?c0.map(q=>q*2-.5):c0,e={p:pi,c,r:Math.cbrt(L.length)*.5*k2,n:L.length,live:mk(q=>[hex(q[3]),q[3]&GL?1:0]),hot:p.alt?mk(q=>{const a=E.get(p.alt,q[0],q[1],q[2])||q[3];return [hex(a),a&GL?1:0];}):null,st:mk(stone),a1:mk(ash(34)),a2:mk(ash(72))};ls.push(e);}
    memo.set(v,ls.slice(n0));});
   // the heap of ash that is left
   const R=Math.min(20,Math.max(8,m.h*.3));const heap=(k,ho)=>{const v=V(-24,0,-24,24,6,24);for(let z=-24;z<=24;z++)for(let x=-24;x<=24;x++){const a=Math.atan2(z,x),q=Math.hypot(x,z)/(R*k*(1+.12*Math.sin(a*3+1)+.08*Math.sin(a*7)));if(q>1)continue;const h=Math.round((1-q*q)*3.6*k*(.7+.3*Math.sin(x*.6)*Math.cos(z*.5)));for(let y=0;y<=h;y++)if(hx(x>>1,y,z>>1)%100>=ho)put(v,x,y,z,hx(x,z,y)%19===0?(m.gho?'#189088':'#a8380e'):['#4d4549','#5d5558','#6d6467','#7a7174'][Math.min(3,y+hx(x,z)%2)],hx(x,z,y)%19===0?1:0);}return upload(v,.04);};
   m.crum={ls,k2,heap:[heap(.45,20),heap(.75,6),heap(1,0),heap(1.05,38),heap(1.12,68),heap(1.2,88)]};yield;}
  this.q=[];},
 // freeze the pose of a beaten enemy. fl(x,z) = height of the floor in the enemy's own space
 start(I,fl){const {M,partMats,pose}=this.env,J=Object.assign({},I,{x:0,y:0,z:0,ry:0,s:1,sc:null,tint:null,alt:null});if(J.anim==='Crumble'){J.anim='Idle';J.t=.5;}const P=pose(J),mt=partMats(J,P),seed=I.fxs||hx(Math.round((I.x||0)*7),Math.round((I.z||0)*7))%997;let lo=1e9,hi=-1e9;
  const ks=I.m.crum.ls.map((e,i)=>{const m=mt[I.m.parts[e.p].n==='x1c0'?Math.max(0,I.m.parts.findIndex((p,j)=>/^x1c/.test(p.n)&&Math.abs(mt[j][5])>.3)):e.p],q=M.xf(m,e.c);if(Math.abs(m[5])+Math.abs(m[4])+Math.abs(m[6])<.05)return null;lo=Math.min(lo,q[1]);hi=Math.max(hi,q[1]);return {e,i,m,p:q,o:[...q],v:[0,0,0],an:0,ax:null,w:0,sl:0};}).filter(Boolean);
  for(const k of ks){const h=(k.p[1]-lo)/Math.max(1,hi-lo),a=rn(k.i,seed),b=rn(k.i+99,seed),r=Math.hypot(k.p[0],k.p[2])||1,u=6+a*14+(1-h)*9;k.ts=.03+h*.5+a*.07;k.tr=.78+b*.1+h*.2;k.ta=k.tr+1+rn(k.i+7,seed)*1.05;k.v0=[k.p[0]/r*u+(a-.5)*8,4+b*12*(1-h),k.p[2]/r*u+(b-.5)*8];const x=[a-.5,rn(k.i+3,seed)-.5,b-.5],l=Math.hypot(...x)||1;k.ax=x.map(q=>q/l);k.w=(2+a*5)*(b>.5?1:-1)*Math.min(1.4,5/(k.e.r+1));}
  // crumbs that jump out where it breaks
  const cr=[];for(let i=0;i<26&&ks.length;i++){const k=ks[hx(i,seed)%ks.length],a=rn(i+50,seed)*6.283,u=14+rn(i+60,seed)*24;cr.push({p:[...k.p],v:[Math.cos(a)*u,14+rn(i+70,seed)*26,Math.sin(a)*u],t0:k.tr+.02,g:i%4===0,q:i%2,on:1});}
  return {t:0,ks,cr,fl:fl||(()=>0),hot:!!I.hot,cell:{},gone:0,R:Math.max(6,I.m.h*.3)};},
 step(S,T){if(T<S.t-1e-6)return false;const d=1/60;while(S.t+d<=T+1e-9){S.t+=d;const t=S.t;
   for(const k of S.ks){if(t<k.tr||k.dead)continue;if(t>k.ta+.42){k.dead=1;S.gone++;if(k.cl){const L=S.cell[k.cl];L.splice(L.indexOf(k),1);}continue;}if(!k.go){k.go=1;k.v=[...k.v0];}
    if(k.sl){const L=S.cell[k.cl];let y=S.fl(k.p[0],k.p[2])+k.e.r*.75;for(const o of L){if(o===k)break;y=Math.max(y,o.p[1]+(o.e.r+k.e.r)*.44);}if(y<k.p[1])k.p[1]=Math.max(y,k.p[1]-46*d);continue;}
    k.v[1]+=DG*d;for(let i=0;i<3;i++)k.p[i]+=k.v[i]*d;k.an+=k.w*d;const c=Math.round(k.p[0]/6)+','+Math.round(k.p[2]/6);let y=S.fl(k.p[0],k.p[2])+k.e.r*.75;for(const o of S.cell[c]||[])y=Math.max(y,o.p[1]+(o.e.r+k.e.r)*.44);
    if(k.p[1]<y&&k.v[1]<0){k.p[1]=Math.max(k.p[1],Math.min(y,k.p[1]+70*d));if(k.p[1]<y-1&&!k.hit)k.p[1]=y;k.hit=(k.hit||0)+1;const hp=y-S.fl(k.p[0],k.p[2]);if(hp>S.R*.42+k.e.r&&k.hit<14){const a=rn(k.i,k.hit+3)*6.283;k.v=[Math.cos(a)*24+k.p[0]*.6,9,Math.sin(a)*24+k.p[2]*.6];k.w=(k.w<0?-1:1)*5;}else if(k.v[1]<-34&&k.hit<4){k.v[1]*=-.24;k.v[0]=k.v[0]*.6+(rn(k.i,k.hit)-.5)*14;k.v[2]=k.v[2]*.6+(rn(k.i+5,k.hit)-.5)*14;k.w*=.6;}else{k.sl=1;k.cl=c;(S.cell[c]=S.cell[c]||[]).push(k);}}}
   for(const c of S.cr){if(t<c.t0||!c.on)continue;c.v[1]+=DG*d;for(let i=0;i<3;i++)c.p[i]+=c.v[i]*d;const y=S.fl(c.p[0],c.p[2])+.4;if(c.p[1]<y){c.p[1]=y;if(c.v[1]<-26){c.v[1]*=-.35;c.v[0]*=.6;c.v[2]*=.6;}else c.v=[0,0,0];}}}
  return true;},
 rot(ax,a){const c=Math.cos(a),s=Math.sin(a),t=1-c,[x,y,z]=ax;return [t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1];},
 draw(I,draws,lights){const {M}=this.env,Q=I.m.crum,T=I.cr?I.t:I.t%5.2;let S=I.cr||I.cr0;if(!S||!this.step(S,T)){S=this.start(I);I.cr0=S;this.step(S,T);}
  const KS=Q.k2>1?M.S(2,2,2):null,big=mt=>KS?M.mul(mt,KS):mt,R=M.mul(M.T(I.x,I.y,I.z),M.mul(M.RY(I.ry||0),M.S(I.s||1,I.s||1,I.s||1))),out=(mh,mt,tint)=>draws.push([mh,M.mul(R,mt),tint||(I.cr?[.8,.68,.62,.2]:null),0,false,I,undefined]),sh=T>.62&&T<.98?(T-.62)*.9:0;
  for(const k of S.ks){if(k.dead)continue;const e=k.e,liv=T<k.ts,mh=liv?(S.hot&&e.hot||e.live):T<k.ta?e.st:T<k.ta+.22?e.a1:e.a2,j=k.go?0:sh,jx=j?(hx(k.i,Math.floor(T*40))%7-3)*.09*j*3:0,jz=j?(hx(k.i+9,Math.floor(T*40))%7-3)*.09*j*3:0,L=[...k.m];
   // turn the piece round its own middle, on top of the pose it died in
   L[12]=L[13]=L[14]=0;const mt=M.mul(M.T(k.p[0]+jx,k.p[1],k.p[2]+jz),M.mul(this.rot(k.ax,k.an),M.mul(L,M.T(-e.c[0],-e.c[1],-e.c[2]))));out(mh,mt,!liv&&T<k.ts+.09?[...(I.m.gho?[.4,1,.92]:[1,.42,.1]),.55*(1-(T-k.ts)/.09)]:I.cr&&!liv?[.86,.7,.64,.3]:null);
   if(!liv&&T>=k.ta+.2){const u=T-k.ta-.2;for(let q=0;q<2;q++)out(this.bit[2+q],big(M.T(k.p[0]+Math.sin(u*5+k.i+q*3)*2+u*9,k.p[1]+u*(17+q*9),k.p[2]+Math.cos(u*4+k.i+q*2)*2)));}}
  for(const c of S.cr)if(T>=c.t0&&T<c.t0+1.7){if(c.g&&T<c.t0+.8)out((I.m.gho?this.embG:this.emb)[c.q],big(M.T(...c.p)));else out(this.bit[c.q],big(M.T(...c.p)));}
  // dust where the pieces come down
  for(let i=0;i<16;i++){const t0=.84+i*.045,u=T-t0,k=Math.floor(u/.13);if(u<0||k>3)continue;const a=i*2.4,r=S.R*(.35+.5*(i%3)/2)+u*13;out(this.dust[I.m.h>30?1:0][k],big(M.T(Math.cos(a)*r,S.fl(Math.cos(a)*r,Math.sin(a)*r)+3+u*9,Math.sin(a)*r)));}
  const g=S.gone/Math.max(1,S.ks.length),h=T>4.25?(T<4.4?3:T<4.53?4:T<L4?5:-1):g>.8?2:g>.42?1:g>.12?0:-1;if(h>=0)out(Q.heap[h],big(M.T(0,S.fl(0,0),0)));if(T>4.15&&T<5)for(let i=0;i<14;i++){const u=T-4.15-i*.02;if(u>0)out(this.bit[2+i%2],big(M.T(Math.cos(i*2.4)*S.R*.6+u*26,1.5+u*(9+i%5*3),Math.sin(i*2.4)*S.R*.6+Math.sin(u*7+i)*2)));}
  const s=I.s||1,b=T<.6?1-T/.6:T>.78&&T<1.7?.8*(1-(T-.78)/.92):0;if(b>.02)lights.push([I.x,I.y+I.m.h*s*.35,I.z,I.m.gho?'#5af0e0':'#ff7a1e',I.m.h*1.3*s*b]);}
};
})();
