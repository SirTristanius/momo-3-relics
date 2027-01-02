/* ---------- the living grass of Skyreef Isles (world 9) ----------
   Owner (Jan 2): tall thick meadows, natural colours, soft hills, more kinds of plants; waves of wind, bends under feet, can be cut and grows back; "wild sides, clear path".
   Every plant is a handful of small boxes in the pixel size of the world, written straight into a mesh of its own (11 numbers per corner like all meshes).
   The length of a corner's normal minus 1 = its height above the root: the shader in momo.js bends it by that (uniforms gr, ft).
   lim = how high the plant may be right now (cut grass): corners above it are pressed down to it, so a block always has the same number of corners and can be written again in place. */
(()=>{
const hx=(a,b=0,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;},rn=(a,b=0,c=0)=>hx(a,b,c)%9973/9973,sn=Math.sin,cs=Math.cos,R=Math.round,cl=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)),sm=x=>{x=cl(x);return x*x*(3-2*x);};
const C=s=>{const n=parseInt(s.slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];},CC=new Map(),col=s=>{let c=CC.get(s);if(!c)CC.set(s,c=C(s));return c;};
// four natural kinds of ground: [floor, root, blade, tip]
const PAL={d:['#36602f','#2e552a','#3a6a33','#52843f'],g:['#42702f','#386230','#477634','#6a9444'],o:['#566a30','#4c5f2e','#617536','#8a9648'],y:['#7c7438','#6e6834','#8c7e3e','#b8a358']};
const tone=(x,z)=>{const q=sn(x*.021+z*.013+1)+sn(z*.027-x*.011+2)+.8*sn((x+z)*.017+4),j=(rn(x,z,5)-.5)*.34;return q+j>1.28?'y':q+j>.42?'o':q+j<-.85?'d':'g';};
const FL=[['#f2f0e6','#e8c04a','#cfcabc'],['#c8413c','#3a2226','#a0302e'],['#5a7cc8','#e8e4f0','#405ca4'],['#d884a8','#f4dc8a','#b8628a'],['#e4b63c','#8a5a22','#c0902a']];
class Wr{constructor(){this.a=[];this.rx=this.rz=0;}/* the root of the plant that is being drawn: the whole plant bends as one, so nothing is torn apart */at(x,z){this.rx=x;this.rz=z;}
 // one box; root = height of the ground it stands on, L = cut height
 b(x,y,z,w,h,d,c,root,L,stiff){const a=this.a,k=col(c),H=v=>{const t=v-root;return t>L?root+L:v;},y0=H(y),y1=H(y+h),x1=x+w,z1=z+d;
  const P=(px,py,pz,nx,ny,nz)=>{const t=stiff?0:Math.max(0,py-root),s=1+t,ao=.5+.5*cl(t/5+(stiff?1:0));a.push(px,py,pz,nx*s,ny*s,nz*s,k[0],k[1],k[2],ao,(cl(R(px-this.rx),-7,8)+7)*16+cl(R(pz-this.rz),-7,8)+7);};
  P(x,y0,z,-1,0,0);P(x,y0,z1,-1,0,0);P(x,y1,z1,-1,0,0);P(x,y0,z,-1,0,0);P(x,y1,z1,-1,0,0);P(x,y1,z,-1,0,0);
  P(x,y0,z,0,0,-1);P(x1,y0,z,0,0,-1);P(x1,y1,z,0,0,-1);P(x,y0,z,0,0,-1);P(x1,y1,z,0,0,-1);P(x,y1,z,0,0,-1);
  P(x,y1,z,0,1,0);P(x1,y1,z,0,1,0);P(x1,y1,z1,0,1,0);P(x,y1,z,0,1,0);P(x1,y1,z1,0,1,0);P(x,y1,z1,0,1,0);}}
const S=(x,z,k)=>hx(x,z,k);
// a bundle of blades: the middle stands high, the outer ones are shorter and hang outwards
const OUT=[[0,0,0,0],[1,0,1,0],[-1,1,-1,0],[0,-1,0,-1],[1,1,0,1],[-1,-1,-1,0],[2,1,1,0]];
function tuft(w,x,y,z,h,n,sd,L){const p=PAL[tone(x,z)];for(let i=0;i<n;i++){const [a,b,ox,oz]=OUT[(i+(i?sd%3:0))%7],H=Math.max(2,R(h*(i?.55+.4*rn(sd,i):1))),X=x+a,Z=z+b,t=Math.max(1,R(H*.3));
  w.b(X,y,Z,1,H-t,1,i%2?p[1]:p[2],y,L);w.b(X+(i?ox:sd%2),y+H-t,Z+(i?oz:0),1,t,1,i%3===1?p[2]:p[3],y,L);}}
// a stalk of wild oats: thin and high, its heavy head hangs to one side
function seed(w,x,y,z,h,sd,L){const s=sd%2?1:-1;w.b(x,y,z,1,h,1,'#8a8040',y,L);w.b(x,y+h,z,1,2,1,'#c0a24e',y,L);w.b(x+s,y+h+1,z,1,2,1,'#e0c672',y,L);w.b(x+s*2,y+h,z,1,2,1,'#c9a84e',y,L);}
// fern: fronds that arch out and touch the ground again
function fern(w,x,y,z,sd,L){for(let q=0;q<6;q++){const a=q*1.047+sd%7*.3,dx=cs(a),dz=sn(a);for(let u=1;u<=5;u++){const h=[0,2,3,4,3,2][u];w.b(R(x+dx*u),y+h-1,R(z+dz*u),1,u<3?2:1,1,u===5?'#6ca04e':u%2?'#37693a':'#4a8444',y,L);}}w.b(x,y,z,1,3,1,'#2c5630',y,L);}
// clover: a low soft cushion with white heads
function clover(w,x,y,z,sd,L){for(const [a,b] of [[0,0],[2,1],[-1,2],[1,-2],[-2,-1]]){w.b(x+a,y,z+b,1,1,1,'#2f5c30',y,L);w.b(x+a-(sd%2),y+1,z+b,2,1,1,'#4c8a48',y,L);}if(sd%3===0){w.b(x,y+2,z,1,1,1,'#ece6ee',y,L);}else w.b(x,y+1,z,1,1,1,'#7cae62',y,L);}
function flower(w,x,y,z,k,h,sd,L){const [p,m,d]=FL[k];w.b(x,y,z,1,h,1,'#3c6a34',y,L);w.b(x+(sd%2?1:-1),y+1,z,1,1,1,'#5a8c42',y,L);if(k===2){/* bells on a stem */for(let i=0;i<3;i++)w.b(x+(i%2?1:-1),y+h-1-i*2,z+(i===1?1:0),1,2,1,i%2?d:p,y,L);w.b(x,y+h,z,1,1,1,p,y,L);}
 else{w.b(x-1,y+h,z,3,1,1,p,y,L);w.b(x,y+h,z-1,1,1,1,p,y,L);w.b(x,y+h,z+1,1,1,1,d,y,L);w.b(x,y+h+1,z,1,1,1,m,y,L);}}
// lupin: a tall candle of blossoms
function lupin(w,x,y,z,sd,L){const c=sd%2?['#6a4c9c','#9a76c4']:['#a84c78','#d68aa8'],h=4+sd%3;w.b(x,y,z,1,h,1,'#3c6a34',y,L);w.b(x-1,y+1,z,3,1,1,'#4f8040',y,L);w.b(x-1,y+h,z,3,1,1,c[0],y,L);w.b(x,y+h,z-1,1,2,3,c[0],y,L);w.b(x,y+h+1,z,1,3,1,c[1],y,L);w.b(x-1,y+h+2,z,1,1,1,c[1],y,L);}
function stone(w,x,y,z,sd){const c=sd%2?['#686676','#86839a']:['#5e5a6c','#7c788e'];w.b(x-1,y-1,z-1,3,2,2,c[0],y,99,1);w.b(x-1,y+1,z-1,2,1,2,c[1],y,99,1);if(sd%3)w.b(x+2,y-1,z,1,2,2,c[1],y,99,1);}
/* all plants of one block. W(X,Z) = how wild it is there 0..1, T(X,Z) = height of the ground, K(X,Z) = cut height (99 = not cut), D = how thick 0..1 */
function block(w,bx,bz,W,T,K,D=1){const x0=bx*6,z0=bz*6,g=(x,z)=>sn(x*.045+1.3)+sn(z*.052+.4)+.7*sn((x-z)*.033+2);
 for(let i=0;i<4;i++){const s=S(bx,bz,i+11),x=x0+(i%2)*3+s%3,z=z0+(i>>1)*3+(s>>>3)%3,q=W(x,z);if(q<.06||rn(bx,bz,i+40)>D)continue;w.at(x,z);const m=g(x,z),y=T(x,z),L=K(x,z),k=(s>>>5)%100;
  /* meadows with clearings: m says what grows here, and neighbours agree */
  if(q<.3){if(k<62)tuft(w,x,y,z,2+(s>>>9)%2,2+k%2,s>>>7,L);continue;}
  if(m>.35){/* high grass */tuft(w,x,y,z,R((4.4+Math.min(1.6,m)*2.1+(s>>>9)%2)*(.55+.45*q)),5+(s>>>11)%3,s>>>7,L);if(k<(m>1.3?26:9)&&q>.7)seed(w,x+1,y,z+1,R(7+(s>>>13)%3+m),s>>>6,L);}
  else if(m<-1.25){if(k<46)flower(w,x,y,z,(hx(bx>>2,bz>>2,4)+(bx>>3))%5,3+(s>>>9)%3,s>>>7,L);else if(k<84)tuft(w,x,y,z,3,4,s>>>7,L);}
  else if(m<-.75){if(k<58)clover(w,x,y,z,s>>>7,L);else if(k<66)stone(w,x,y,z,s>>>7);else tuft(w,x,y,z,2+k%2,3,s>>>7,L);}
  else if(k<9)fern(w,x,y,z,s>>>7,L);else if(k<15&&q>.6)lupin(w,x,y,z,s>>>7,L);else if(k<19)stone(w,x,y,z,s>>>7);else tuft(w,x,y,z,3+(s>>>9)%3,4+(s>>>11)%2,s>>>7,L);}}
window.SKYGRASS={Wr,tuft,seed,fern,clover,flower,lupin,stone,block,PAL,tone,rn,sm,cl};
})();
