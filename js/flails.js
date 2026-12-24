/* ---------- the three chain flails: models ----------
   Loaded after arms.js, before momo.js, on both pages.
   Built like the normal weapons (owner: "Look EXACTLY at what features the normal weapons have", "PIXEL SIZE!"): one voxel = one voxel of the hero, never finer; handle one voxel thick in two-tone stripes;
   pommel and collar are small crosses; 4 to 6 clean flat colours, light above and dark below, no noise; single glowing voxels, more with the rarity. Still real 3D objects, not flat drawings.
   FLAILS.part(id,what,P): what = 'handle' (hand at 0, chain starts at z = tip), 'ball' (centre 0, hangs from +y), 'link' (along z). P(x,y,z,colour,glow,glass) */
window.FLAILS=(()=>{
const PI=Math.PI,nrm=d=>{const n=Math.hypot(...d)||1;return d.map(k=>k/n);};
const vol=(R,f)=>{for(let z=-R;z<=R;z++)for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++)f(x,y,z,Math.hypot(x,y,z));};
const cross=(P,z,c,g,mid)=>{for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]])P(x,y,z,c,g);P(0,0,z,mid||c,g);};
// six-sided crystal from p along d; C(face 0..5, t along it, tip) -> [colour, glow] (effects only)
const shard=(P,p,d,L,w,C,glass)=>{const D=nrm(d),ref=Math.abs(D[1])>.9?[1,0,0]:[0,1,0],dt=ref[0]*D[0]+ref[1]*D[1]+ref[2]*D[2],W=nrm(ref.map((k,i)=>k-D[i]*dt)),U=[D[1]*W[2]-D[2]*W[1],D[2]*W[0]-D[0]*W[2],D[0]*W[1]-D[1]*W[0]],E=[0,1,2].map(i=>[Math.floor(Math.min(p[i],p[i]+D[i]*L)-w-1),Math.ceil(Math.max(p[i],p[i]+D[i]*L)+w+1)]);
 for(let z=E[2][0];z<=E[2][1];z++)for(let y=E[1][0];y<=E[1][1];y++)for(let x=E[0][0];x<=E[0][1];x++){const r=[x-p[0],y-p[1],z-p[2]],q=r[0]*D[0]+r[1]*D[1]+r[2]*D[2];if(q<-.5||q>L)continue;const a=r[0]*U[0]+r[1]*U[1]+r[2]*U[2],b=r[0]*W[0]+r[1]*W[1]+r[2]*W[2],t=q/L,R=Math.max(.6,w*(t<.6?.85+t*.25:Math.max(0,1-(t-.6)/.4)));if(Math.max(Math.abs(a)*.87+Math.abs(b)*.5,Math.abs(b))>R)continue;const c=C(Math.floor((Math.atan2(b,a)+PI)/1.0473)%6,t,L-q<1.3,x,y,z);if(c)P(x,y,z,c[0],c[1]||0,glass);}};
const make={
 minerflail:{
  handle:P=>{cross(P,-7,'#5a6878',0,'#9aa4b4');for(let z=-6;z<=6;z++)P(0,0,z,z<1?(z%2?'#4a3020':'#6a4428'):z%3?'#a8743f':'#8a5a2a');for(const z of [-4,-2,0]){P(1,0,z,'#5a3820');P(-1,0,z,'#5a3820');}cross(P,1,'#5a6878');cross(P,7,'#6a7a8a',0,'#5a6878');P(1,0,8,'#8a96a8');P(-1,0,8,'#6a7a8a');P(0,0,9,'#9aa4b4');},
  // a round iron ball of four plates: brass seams with a rivet on every plate edge
  ball:P=>{vol(4,(x,y,z,r)=>{if(r>4.4)return;const seam=x===0||y===0||z===0,ax=Math.abs(x),ay=Math.abs(y),az=Math.abs(z);const rivet=seam&&(y===0&&ax===az||x===0&&ay===az||z===0&&ax===ay);
    P(x,y,z,seam?(rivet?'#ffd88a':y>1?'#d89a3a':y<-1?'#8a5a1e':'#c8862a'):y>=3?'#8a96a8':y>=1?'#6a7a8a':y>=-2?'#525e6e':'#3e4856');});
   P(-2,3,2,'#c8d2e0');P(-1,3,2,'#a8b4c4');for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)P(x,5,z,x||z?'#525e6e':'#6a7a8a');P(1,6,0,'#8a96a8');P(-1,6,0,'#6a7a8a');P(0,7,0,'#9aa4b4');},
  link:P=>{P(0,0,-2,'#5a6878');P(0,0,2,'#8a96a8');for(let z=-1;z<=1;z++){P(0,1,z,z?'#7a8898':'#9aa4b4');P(0,-1,z,'#525e6e');}}},
 geodeflail:{
  handle:P=>{P(0,0,-8,'#ffffff',1);cross(P,-7,'#9a4ad8',1,'#e0b8ff');for(let z=-6;z<=6;z++)P(0,0,z,z<1?(z%2?'#8a78b8':'#5a4a8e'):(z+40)%3===0?'#c46bff':'#3a3450',z>=1&&(z+40)%3===0?1:0);cross(P,1,'#b8a8e0',0,'#d8ceff');cross(P,7,'#b8a8e0',0,'#d8ceff');P(0,0,8,'#d8ceff');},
  // a round grey rock, one side broken away: pale rim, violet band, a hollow with crystals growing out of it
  ball:P=>{vol(5,(x,y,z,r)=>{const lump=((x+5)>>1)*3+((y+5)>>1)*5+((z+5)>>1)*7,R=lump%4===0?4.75:4.35;if(r>R||z>1)return;const q=Math.hypot(x,y);if(z>=0&&q<2.3)return;
    if(z===1)return P(x,y,z,q>=3.6?(y>0?'#8a8496':'#6a6478'):q>=2.9?'#f4ecff':'#9a4ad8',q<2.9?1:0);if(z===0&&q<3)return P(x,y,z,'#7a34b8',1);P(x,y,z,z===-1&&q<2.3?'#5a2490':y>=3?'#8a8496':y>=0?'#6a6478':y>=-2?'#565066':'#443e54',z===-1&&q<2.3?1:0);});
   for(const [x,y,h] of [[0,0,5],[1,1,3],[-1,1,3],[1,-1,3],[-1,-1,2],[0,2,2],[-2,0,3],[2,0,2],[0,-2,3]])for(let z=0;z<=h;z++)P(x,y,z,z===h?(h>3?'#ffffff':'#e0b8ff'):(x+y+4)%2?'#8a3ec8':'#b45cf0',z===h&&h>3?1:0);
   P(1,0,3,'#a050e0');P(-1,0,2,'#8a3ec8');P(0,1,3,'#d08cff');P(0,-1,2,'#7a34b8');
   // two small crystals that broke through the back
   for(const [a,b,c] of [[-4,2,-2],[3,-3,-2]]){const s=Math.sign(a);for(let k=0;k<3;k++)P(a+s*k,b+(k>1?Math.sign(b):0),c,k===2?'#ffffff':k?'#c98aff':'#9a4ad8',k===2?1:0);P(a+s,b,c-1,'#9a4ad8');}
   for(let x=-1;x<=1;x++)for(let z=-2;z<=0;z++)P(x,5,z,x||z+1?'#5a4a8e':'#b8a8e0');P(0,5,0,'#b8a8e0');P(1,6,0,'#b8a8e0');P(-1,6,0,'#8a78b8');P(0,7,0,'#d8ceff');},
  link:P=>{cross(P,0,'#9a4ad8',0,'#c46bff');P(0,1,0,'#c98aff');for(const s of [-1,1]){P(0,0,s,'#b45cf0');P(0,0,s*2,'#e0b8ff');}}},
 icestar:{
  handle:P=>{P(0,0,-9,'#ffffff',1);cross(P,-8,'#7af0ff',1,'#ffffff');for(let z=-7;z<=0;z++){const d=(z+40)%2;P(0,0,z,d?'#2a4a78':'#e8f4ff');P(0,1,z,'#1e3a5e');P(0,-1,z,'#1e3a5e');}cross(P,1,'#9adcfc',0,'#ffffff');for(let z=2;z<=5;z++)P(0,0,z,z%2?'#9adcfc':'#c8f0ff');cross(P,6,'#9adcfc',0,'#5a78a8');
   for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){P(x*2,y*2,7,'#9adcfc');P(x*2,y*2,8,'#c8f0ff');P(x*2,y*2,9,'#ffffff',1);P(x*2,y*2,6,'#7ac8f0');}P(0,0,7,'#7af0ff',1);},
  // clear ice round an ember that froze in, long spikes along the axes, short ones between
  ball:P=>{vol(3,(x,y,z,r)=>{if(r<=1.8)return P(x,y,z,r<1.2?'#ffd34e':'#ff7a2a',1);if(r<=3.2&&r>1.8)P(x,y,z,y>=2?'#e8fbff':y>=0?'#9adcfc':'#6ab8ec',0,1);});
   for(let a=0;a<3;a++)for(const s of [-1,1]){const at=(k,u,v)=>{const p=[0,0,0];p[a]=k*s;p[(a+1)%3]=u;p[(a+2)%3]=v;return p;};for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]])P(...at(4,u,v),v+u>0?'#c8f0ff':'#7ac8f0');P(...at(4,0,0),'#9adcfc');P(...at(5,0,0),'#9adcfc');P(...at(6,0,0),'#c8f0ff');P(...at(7,0,0),'#ffffff',1);}
   for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){P(x*2,y*2,z*2,'#ffffff',1);}},
  // a loose shard with a thread of cold light at both ends
  link:P=>{cross(P,0,'#9adcfc',0,'#c8f0ff');P(0,1,0,'#ffffff');P(0,0,1,'#c8f0ff');P(0,0,-1,'#7ac8f0');P(0,0,2,'#7af0ff',1);P(0,0,-2,'#7af0ff',1);}}};
// in voxels: pitch = one link, turn = how much each link is turned against the next, tip = where the chain starts on the handle, mount = from the ball's centre to its ring, rv = radius of the ball.
// n = links that hang out at rest, nv = in the viewer. g = gravity (voxels/s2), w = 1/weight of the ball compared with a link, drag = air, rub = friction on the floor. rb = radius in world units
const CFG={minerflail:{n:5,nv:4,mount:6,pitch:3,turn:PI/2,tip:9,rv:4.5,rb:2.7,g:420,w:.02,drag:.35,rub:16},geodeflail:{n:2,nv:1.6,mount:6.4,pitch:4.4,turn:PI/4,tip:8.4,rv:4.8,rb:2.8,g:340,w:.05,drag:1.5,rub:5},icestar:{n:2.4,nv:2.4,mount:7.4,pitch:5.4,turn:PI/4,tip:9.4,rv:5,rb:3.2,g:14,w:.12,drag:2.2,rub:1}};
/* A real chain: every joint between two links and the ball is a body of its own with weight and speed (position based dynamics, eight small steps per frame).
   q[0] = ring of the ball, q[1].. = joints up to the hand, which holds the last link at T. The links never stretch, they fall, swing, lie on the floor and drag behind the heavy ball.
   `len` = links that are out of the hand (may be a fraction: the chain runs through the fist). s = size of one voxel.
   step(T,dt,o): o.B = the ball is swung to this place (attacks), o.len, o.floor(x,z), o.body = [x,y,z,radius,height] of the fighter, o.pull = extra acceleration of the ball, o.wall = [x,z,r] */
class Chain{
 constructor(id,s,T,dir){Object.assign(this,{id,s,C:CFG[id],len:CFG[id].n,q:[],v:[],T:[...T],B:null,bv:[0,0,0],X:[1,0,0],gr:0});this.reset(T,dir);}
 reset(T,dir=[0,-1,0]){T=T.slice(0,3);const d=nrm(dir),p=this.C.pitch*this.s,k=Math.ceil(this.len-1e-6);this.T=[...T];this.q=[];this.v=[];for(let i=0;i<k;i++){const r=(this.len-i)*p;this.q.push(T.map((t,a)=>t+d[a]*r));this.v.push([0,0,0]);}const r=this.len*p+this.C.mount*this.s;this.B=T.map((t,a)=>t+d[a]*r);this.bv=[0,0,0];}
 setLen(L){this.len=Math.max(.6,L);const k=Math.ceil(this.len-1e-6);while(this.q.length<k){const a=this.q[this.q.length-1];this.q.push(a.map((x,i)=>x+(this.T[i]-x)*.98));this.v.push([...this.v[this.v.length-1]]);}while(this.q.length>k){this.q.pop();this.v.pop();}}
 step(T,dt,o={}){if(!(dt>0))return;T=T.slice(0,3);const C=this.C,s=this.s,p=C.pitch*s,m=C.mount*s,rb=C.rv*s,q=this.q,v=this.v;if(Math.hypot(T[0]-this.T[0],T[1]-this.T[1],T[2]-this.T[2])>26*s/.6)this.reset(T,o.dir);if(o.len!=null)this.setLen(o.len);
  const N=8,h=dt/N,T0=this.T,B0=[...this.B],w=o.B?0:C.w,g=C.g*s,fl=o.floor?q.map(a=>o.floor(a[0],a[2])):null,fb=o.floor?o.floor(this.B[0],this.B[2]):-1e9,k=q.length,sv=1e3*s;
  const pair=(a,b,r,wa,wb)=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.hypot(dx,dy,dz)||1e-6,e=(L-r)/L/(wa+wb||1);a[0]+=dx*e*wa;a[1]+=dy*e*wa;a[2]+=dz*e*wa;b[0]-=dx*e*wb;b[1]-=dy*e*wb;b[2]-=dz*e*wb;},rope=(a,A,r)=>{const L=Math.hypot(a[0]-A[0],a[1]-A[1],a[2]-A[2]);if(L>r)for(let i=0;i<3;i++)a[i]=A[i]+(a[i]-A[i])*r/L;};
  this.gr=0;this.hit=0;
  for(let n=1;n<=N;n++){const A=T.map((t,i)=>T0[i]+(t-T0[i])*n/N),B=this.B,pb=[...B],pq=q.map(a=>[...a]);
   if(o.B)for(let i=0;i<3;i++)B[i]=B0[i]+(o.B[i]-B0[i])*n/N;else{const f=Math.exp(-C.drag*h);for(let i=0;i<3;i++){this.bv[i]=this.bv[i]*f+((i===1&&!(o.pull&&o.free)?-g:0)+(o.pull?o.pull[i]:0))*h;B[i]+=this.bv[i]*h;}}
   for(let j=0;j<k;j++){const f=Math.exp(-(this.id==='icestar'?4:1.2)*h);v[j]=v[j].map(a=>a*f);v[j][1]-=g*h;for(let i=0;i<3;i++)q[j][i]+=v[j][i]*h;}
   for(let it=0;it<10;it++){
    if(w)rope(B,A,this.len*p+m);for(let j=0;j<k;j++)rope(q[j],A,(this.len-j)*p);
    pair(q[k-1],A,(this.len-k+1)*p,1,0);for(let j=k-1;j>0;j--)pair(q[j-1],q[j],p,1,1);pair(B,q[0],m,w,1);for(let j=1;j<k;j++)pair(q[j-1],q[j],p,1,1);pair(q[k-1],A,(this.len-k+1)*p,1,0);
    if(o.body){const [x,y,z,r,H]=o.body,out=(a,R)=>{const dx=a[0]-x,dz=a[2]-z,L=Math.hypot(dx,dz)||1e-6;if(L<R&&a[1]<y+H&&a[1]>y-R){a[0]=x+dx/L*R;a[2]=z+dz/L*R;}};if(w)out(B,r+rb);for(let j=0;j<k-2;j++)out(q[j],r+.8*s);}
    if(o.wall&&w){const [x,z,r]=o.wall,L=Math.hypot(B[0]-x,B[2]-z);if(L>r){B[0]=x+(B[0]-x)*r/L;B[2]=z+(B[2]-z)*r/L;}}
    if(fl){for(let j=0;j<k;j++)if(q[j][1]<fl[j]+1.3*s)q[j][1]=fl[j]+1.3*s;if(w&&B[1]<fb+rb)B[1]=fb+rb;}}
   const vy=this.bv[1];for(let i=0;i<3;i++)this.bv[i]=Math.max(-sv,Math.min(sv,(B[i]-pb[i])/h));for(let j=0;j<k;j++)for(let i=0;i<3;i++)v[j][i]=Math.max(-sv,Math.min(sv,(q[j][i]-pq[j][i])/h));
   if(fl){const f=Math.exp(-9*h),f2=Math.exp(-C.rub*h);for(let j=0;j<k;j++)if(q[j][1]<fl[j]+1.4*s){v[j][0]*=f;v[j][2]*=f;}if(w&&B[1]<fb+rb+.05*s){if(vy<-60*s)this.hit=Math.max(this.hit,-vy/s);this.gr=1;this.bv[0]*=f2;this.bv[2]*=f2;if(this.bv[1]>0)this.bv[1]=0;}}}
  if(o.B){// keep the swing's speed, so the ball flies on when it is let go
   const f=1/dt;this.bv=this.B.map((b,i)=>Math.max(-sv*.3,Math.min(sv*.3,(b-B0[i])*f)));}
  this.T=[...T];if(this.B.concat(...q).some(a=>!isFinite(a))){this.reset(T);}}
 // positions and directions for drawing: [x axis, y axis, z axis, centre] of the ball (its ring at +y) and of every link (along z). Frames are carried on from frame to frame, so nothing flips
 frames(spin=0){const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],per=(x,d)=>{const e=dot(x,d),y=x.map((a,i)=>a-d[i]*e);return Math.hypot(...y)>.05?nrm(y):nrm(Math.abs(d[0])<.8?[1-d[0]*d[0],-d[0]*d[1],-d[0]*d[2]]:[-d[2]*d[0],-d[2]*d[1],1-d[2]*d[2]]);},turn=(x,d,a)=>{const y=crs(d,x);return x.map((k,i)=>k*Math.cos(a)+y[i]*Math.sin(a));};
  const u=nrm(sub(this.q[0],this.B));let x=per(this.X,u);if(spin)x=turn(x,u,spin);this.X=x;const o=[[x,u,crs(x,u),this.B]],p=this.C.pitch*this.s,k=this.q.length;
  for(let i=0;i<k;i++){if(i===k-1&&this.len-i<.45)break;const a=this.q[i],d=nrm(sub(i<k-1?this.q[i+1]:this.T,a));x=per(x,d);const y=turn(x,d,this.C.turn*i);o.push([y,crs(d,y),d,a.map((c,j)=>c+d[j]*p/2)]);}return o;}
}
return {ids:Object.keys(make),CFG,Chain,shard,part:(id,what,P)=>make[id][what](P),is:id=>!!make[id]};
})();
