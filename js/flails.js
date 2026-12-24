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
  handle:P=>{cross(P,-7,'#5a6878',0,'#9aa4b4');for(let z=-6;z<=6;z++)P(0,0,z,z<1?(z%2?'#4a3020':'#6a4428'):z%3?'#a8743f':'#8a5a2a');for(const z of [-4,-2,0]){P(1,0,z,'#5a3820');P(-1,0,z,'#5a3820');}cross(P,1,'#5a6878');cross(P,7,'#6a7a8a',0,'#5a6878');P(0,0,8,'#9aa4b4');},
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
// in voxels: pitch = one link, turn = how much each is turned, tip = where the chain starts, mount = distance from the ball's centre to the chain, show = chain in the viewer. L and rb (radius) in world units. Drawn at the hero's own scale
const CFG={minerflail:{L:13,mount:7,pitch:3,turn:PI/2,tip:8,show:6,rb:2.7},geodeflail:{L:9.5,mount:7,pitch:4.4,turn:PI/4,tip:8,show:4.4,rb:2.7},icestar:{L:11,mount:7,pitch:5.4,turn:PI/4,tip:9,show:10.8,rb:4}};
return {ids:Object.keys(make),CFG,shard,part:(id,what,P)=>make[id][what](P),is:id=>!!make[id]};
})();
