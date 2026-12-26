/* ---------- Emberforge Depths: machines, rides and puzzles (models and their movement). What they do is in the block "rides, puzzles and quest" of momo.js ----------
   The owner's answers: ore wagon = you fight on it (goblins jump on, a second wagon rides beside you); chain lift = a duel with one strong guard on the way down;
   gears and steam; lava cooled with water so it can be walked on for a while; three great furnaces bring the lift back to life.
   "The objects look plain" (first version: clean boxes): all objects of this world are now ANCIENT DWARVEN FORGE: black iron and old gold, carved beast heads, huge cogs that really turn, fire, smoke and glow, rust, coal and scratches.
   Every machine has a face or a strong outline, at least one moving part and something that glows. One voxel = one unit of the world. */
(()=>{
const PI=Math.PI,sn=Math.sin,cs=Math.cos,cl=x=>x<0?0:x>1?1:x,ez=x=>{x=cl(x);return x*x*(3-2*x);},NO=[0,0,0],ON=[1,1,1],OF=[.001,.001,.001],hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
const IR=['#141218','#221f27','#322e39','#454049','#625c69','#918b95'],OG=['#4a3210','#7a5618','#ab7c26','#d6a53c','#f6dc8c'],HOT=['#ffffff','#fff0a8','#ffc040','#ff8a22','#e4500f','#9c2a0c'],RU=['#4a271a','#6e3b24','#8a4c2a'],CO=['#17151a','#232027','#302c35'];
const nz=(x,y,z)=>sn(x*.31+y*.17+1.3)+sn(z*.27-y*.23+x*.11)+sn((x+z)*.13+y*.37);
// worn black iron: rust in patches, a few bright scratches; old gold with dark hollows
let FLAT=0;// 1 = plain colours that relief() (js/detail.js) lights by the shape
const iron=(x,y,z)=>{if(FLAT)return IR[2];const n=nz(x,y,z),h=hx(x,y,z)%100;return n>1.7?RU[h<40?2:h<80?1:0]:h<4?IR[5]:n<-1.4?IR[1]:h<30?IR[2]:IR[3];},dark=(x,y,z)=>FLAT?IR[1]:hx(x,y,z)%6?IR[1]:IR[0],gold=(x,y,z)=>{if(FLAT)return OG[2];const n=nz(z,x,y),h=hx(x,y,z)%100;return h<6?OG[4]:n<-1.5?OG[1]:h<34?OG[2]:OG[3];},goldD=(x,y,z)=>FLAT?OG[1]:hx(x,y,z)%3?OG[1]:OG[0];
window.depthsG=function*(A){const {V,put:put0,box,get,part,model,reg}=A,R=Math.round,put=(v,x,y,z,c,g)=>{let q=c;while(typeof q==='function')q=q(R(x),R(y),R(z));if(q===null)put0(v,R(x),R(y),R(z),null);else if(Array.isArray(q))put0(v,R(x),R(y),R(z),q[0],q[1]);else if(q)put0(v,R(x),R(y),R(z),q,g);},raw=(v,x,y,z,c)=>{if(x>=v.x0&&y>=v.y0&&z>=v.z0&&x<=v.x1&&y<=v.y1&&z<=v.z1)v.a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h]=c;},P=(n,v,piv=NO,par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o}),mk=(id,name,h,parts,info,lights=[],anims=['Play'],cat='Props')=>reg(id,model(name,'dep',h,parts,{cat,info:'Emberforge Depths · '+info,lights,anims}));
 const bx=(v,x0,y0,z0,x1,y1,z1,c,g)=>{for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)for(let y=y0;y<=y1;y++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)put(v,x,y,z,c,g);},
  el=(v,cx,cy,cz,rx,ry,rz,c,g,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1&&(!f||f(x,y,z)))put(v,x,y,z,c,g);},
  // curved, tapering: horns, tusks, pipes
  horn=(v,a,b,c,r0,r1,m,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.5)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,q=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.5,r0+(r1-r0)*t);el(v,q(0),q(1),q(2),r,r,r,typeof m==='function'&&m.length>3?(x,y,z)=>m(x,y,z,t):m,g);}},
  pipe=(v,a,b,r,m)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r,r,m),
  ringHorn=(x,y,z,t)=>t>.9?OG[4]:Math.floor(t*11)%2?gold(x,y,z):goldD(x,y,z),
  // cog standing in the x/y plane (ax='z'), or in y/z (ax='x'), or lying (ax='y')
  cog=(v,ax,c,Ro,n,w,o={})=>{const th=o.t||2.6;for(let a=-Math.ceil(Ro+th);a<=Ro+th;a++)for(let b=-Math.ceil(Ro+th);b<=Ro+th;b++){const q=Math.hypot(a,b),an=Math.atan2(b,a),f=((an/(2*PI/n))%1+1)%1,R1=f<.46?Ro+th:Ro;if(q>R1)continue;const rim=q>Ro-3.2,hub=q<Math.max(2,Ro*.26),sp=Math.abs(sn(an*(o.s||2)))*q<(o.sw||1.6);if(!rim&&!hub&&!sp)continue;
    for(let k=-w;k<=w;k++){const e=Math.abs(k)===w,m=rim?(q>Ro-1?(e?OG[2]:iron(a,b,k)):e?(Math.abs(q-Ro+2)<.8?OG[4]:OG[3]):OG[1]):hub?(q<1.2?IR[0]:e?OG[3]:IR[3]):e?iron(a+9,b,k):IR[1],p=ax==='z'?[c[0]+a,c[1]+b,c[2]+k]:ax==='x'?[c[0]+k,c[1]+a,c[2]+b]:[c[0]+a,c[1]+k,c[2]+b];put(v,...p,m);}}},
  // flames: separate tongues, white at the root, red at the tips
  flames=(v,f,n,L,H0,r0,lean=0)=>{L.forEach(([x0,y0,z0,k],i)=>{const H=H0*(k||1)*(.78+.3*sn(i*2.1+f/n*6.283));for(let y=0;y<=H;y++){const t=y/H,r=r0*(1-t)**.8+.35,x=x0+sn(y*.42+f/n*6.283+i*1.7)*t*2.2,z=z0+lean*t*t*H*.5;for(let a=-Math.ceil(r);a<=r;a++)for(let b=-Math.ceil(r);b<=r;b++)if(a*a+b*b<=r*r)put(v,x+a,y0+y,z+b,t<.2?HOT[0]:t<.4?HOT[1]:t<.6?HOT[2]:t<.8?HOT[3]:t<.93?HOT[4]:HOT[5],1);}const q=(f/n+i*.37)%1;if(q<.7)put(v,x0+sn(i+q*5)*2,y0+H+2+q*8,z0+lean*H*.5,HOT[q<.35?3:4],1);});},
  smoke=(v,f,n,x0,y0,z0,H,r0,C=['#5a545c','#413c44','#2c2830'])=>{for(let i=0;i<6;i++){const h=((i+f/n)/6)%1,r=r0*(.6+h*1.3)*(h>.82?(1-h)/.18:1),x=x0+sn(i*2.3+h*4)*h*r0*1.2,z=z0+cs(i*1.9+h*3)*h*r0;if(r<.6)continue;for(let a=-Math.ceil(r);a<=r;a++)for(let b=-Math.ceil(r);b<=r;b++)for(let c=-Math.ceil(r);c<=r;c++){const q=Math.hypot(a,b,c);if(q<=r&&q>r-1.7&&hx(a+i,b,c)%7>h*3)put(v,x+a,y0+h*H+b,z+c,C[b>r*.3?0:b>-r*.4?1:2]);}}},
  coal=(v,x0,x1,y,z0,z1,n,h)=>{for(let k=0;k<n;k++){const x=x0+hx(k,1)%(x1-x0+1),z=z0+hx(k,2)%(z1-z0+1),q=y+hx(k,3)%h,g=k%7===0;el(v,x,q,z,1.5,1.3,1.5,(a,b,c)=>g?[hx(a,b,c)%2?HOT[3]:HOT[4],1]:CO[hx(a,b,c)%3]);}},
  // runes: small signs of gold in a row
  RN=['101','111','010','110','011','121'],rune=(v,x,y,z,k,ax,c=OG[4],g=0)=>{const S=[['#.#','.#.','.#.','#.#'],['##.','#.#','##.','#..'],['#..','##.','#.#','#..'],['.#.','#.#','.#.','.#.'],['#.#','###','#.#','#.#'],['##.','.#.','.##','.#.']][k%6];S.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')ax==='x'?put(v,x,y+3-j,z+i-1,c,g):put(v,x+i-1,y+3-j,z,c,g);}));};
 // a beast of black iron with golden horns that looks towards -z; s = scale, mouth open by `mo`
 const beast=(v,cx,cy,cz,s,o={})=>{const K=o.k||'ram',M=o.m||iron,e=(x,y,z,a,b,c,m,g)=>el(v,cx+x*s,cy+y*s,cz+z*s,a*s,b*s,c*s,m||M,g);
  e(0,0,2,6.4,6.6,6);e(0,-1.6,-4,4.4,4,5.2);e(0,-2.4,-8.2,3.6,3,2.6);// skull, muzzle
  for(const q of [-1,1]){e(q*3.4,2.6,-3.2,2.6,1.1,2.4,gold);e(q*2.8,1.1,-4.6,1.25,1.05,1.1,[HOT[1],1]);e(q*1.6,-1.6,-10.4,.8,.8,.9,[HOT[3],1]);e(q*4.4,-1.6,-1,2,3.4,3.4);}
  for(let k=0;k<4;k++)e(0,4.6-k*1.5,-2-k*2,1,.9,1.3,gold);// ridge of the nose
  if(K==='ram')for(const q of [-1,1])horn(v,[cx+q*4*s,cy+4.6*s,cz+2*s],[cx+q*15*s,cy+10*s,cz+5*s],[cx+q*11*s,cy-4*s,cz-3*s],2.5*s,.9*s,ringHorn);
  if(K==='bull')for(const q of [-1,1])horn(v,[cx+q*5*s,cy+3*s,cz+1*s],[cx+q*14*s,cy+2*s,cz-2*s],[cx+q*13*s,cy+13*s,cz-5*s],2.4*s,.7*s,ringHorn);
  if(K==='dragon'){for(const q of [-1,1]){horn(v,[cx+q*3*s,cy+5*s,cz+3*s],[cx+q*6*s,cy+11*s,cz+7*s],[cx+q*5*s,cy+12*s,cz+15*s],1.9*s,.6*s,ringHorn);horn(v,[cx+q*5*s,cy+0*s,cz+4*s],[cx+q*9*s,cy+1*s,cz+7*s],[cx+q*9*s,cy+4*s,cz+12*s],1.3*s,.5*s,ringHorn);}}
  if(K!=='ram')for(const q of [-1,1])for(const [z,h] of [[-8.6,2.6],[-6,1.8]])for(let y=0;y<h*s;y++)put(v,cx+q*2.6*s,cy-4.6*s-y,cz+z*s,'#efe6d0');};
 yield;
 // ---------- layers: the second look (owner: "still not detailed enough"; same pixel size; depth and layers, small working parts, things lying around) ----------
 // no noise on the surfaces: every plate has a bright upper edge, a dark lower one, a quiet middle, rivets that stick out; plates lie over plates
 const ax3=(ax,c,u,w)=>ax==='x'?[c,w,u]:ax==='y'?[u,c,w]:[u,w,c],
  // material by distance from the edge: M = [dark, low, mid, light, bright]
  FE=[IR[0],IR[1],IR[2],IR[3],IR[4]],AU=OG,ST2=['#2b2831','#45404c','#6a6472','#8f8897','#c4bec9'],WD=['#2a1c14','#3f2a1c','#573a26','#6d4a30','#8a6040'],CU=['#4a2010','#7a3818','#a8522a','#cf7440','#f0a878'],
  // a raised plate on a wall: from u0,w0 to u1,w1, its outer face lies at c, n = direction it faces, th = thickness; o.m material, o.r rivets every r pixels, o.cut = corners cut off
  slab=(v,ax,c,n,u0,w0,u1,w1,o={})=>{const M=o.m||FE,th=o.th||1,cu=o.cut||0;for(let w=w0;w<=w1;w++)for(let u=u0;u<=u1;u++){const a=u-u0,b=u1-u,d=w-w0,e=w1-w;if(Math.min(a,b)+Math.min(d,e)<cu)continue;const E=Math.min(a,b,d,e,cu?Math.min(a,b)+Math.min(d,e)-cu:9);
     const col=E===0?(e===0?M[4]:d===0?M[0]:a===0?M[3]:M[1]):E===1&&e===1?M[3]:hx(u+w1,w,c)%37===0?M[3]:o.rust&&d<3&&hx(u>>1,w,7)%4===0?RU[1]:M[2];
     for(let k=0;k<th;k++)put(v,...ax3(ax,c-n*k,u,w),k?M[1]:col);
     if(o.r&&E===1&&((e===1||d===1)?a%o.r===1:d%o.r===1))put(v,...ax3(ax,c+n,u,w),o.rm||OG[3]);}},
  // a round bar, pipe or boiler along an axis, lit from above; o.b = rings every b pixels
  tube=(v,ax,a,b,p,q,r,o={})=>{const M=o.m||FE,lo=Math.min(a,b),hi=Math.max(a,b);for(let t=lo;t<=hi;t++){const rg=o.b&&(t-lo)%o.b===(o.o||0)||(t===lo||t===hi)&&o.cap,R1=r+(rg?1:0),N=rg?(o.bm||AU):M;for(let i=-Math.ceil(R1);i<=R1;i++)for(let j=-Math.ceil(R1);j<=R1;j++){const d=Math.hypot(i,j);if(d>R1+.25||o.h&&d<r-1.1)continue;const f=ax==='y'?(-i-j*.6)/(R1||1):j/(R1||1),c=f>.62?N[4]:f>.15?N[3]:f>-.45?N[2]:N[1];
     put(v,...(ax==='x'?[t,q+j,p+i]:ax==='z'?[p+i,q+j,t]:[p+i,t,q+j]),c);}
     if(rg&&o.rv)for(const [i,j] of [[0,R1+1],[0,-R1-1],[R1+1,0],[-R1-1,0]])put(v,...(ax==='x'?[t,q+j,p+i]:ax==='z'?[p+i,q+j,t]:[p+i,t,q+j]),OG[4]);}},
  // a chain that hangs down from x,y,z
  chain=(v,x,y,z,n)=>{for(let k=0;k<n;k++){const y0=y-k*3;if(k%2)for(const s of [-1,1]){put(v,x,y0-1,z+s,IR[4]);put(v,x,y0-2,z+s,IR[3]);}else for(const s of [-1,1]){put(v,x+s,y0-1,z,IR[4]);put(v,x+s,y0-2,z,IR[3]);}put(v,x,y0,z,IR[5]);put(v,x,y0-3,z,IR[2]);}},
  // a spoked wheel with teeth and a hub that stands out; ax = 'x'
  wheel=(v,x,y,z,r,n,s)=>{for(let a=-r-2;a<=r+2;a++)for(let b=-r-2;b<=r+2;b++){const q=Math.hypot(a,b),an=Math.atan2(b,a),f=((an/(2*PI/n))%1+1)%1;if(q>r+(f<.5?1.6:.3))continue;const rim=q>r-1.8,sp=Math.min(...[0,1,2].map(k=>Math.abs(sn(an+k*PI/3))*q))<.75,hub=q<2.5;if(!rim&&!sp&&!hub)continue;
     put(v,x,y+a,z+b,rim?(q>r-.6?ST2[3]:ST2[1]):hub?AU[2]:FE[3]);put(v,x-s,y+a,z+b,rim?ST2[1]:FE[1]);if(rim&&q>r-1.2&&q<r+.2)put(v,x+s,y+a,z+b,f<.5?AU[3]:AU[1]);if(hub)put(v,x+s,y+a,z+b,q<1.2?AU[4]:AU[2]);if(q<1.2)put(v,x+2*s,y+a,z+b,q<.5?ST2[4]:AU[3]);}};
 /* ore wagon: a small armoured steam engine you stand on (y = 0 is the floor, bow at +z).
    Below: girders, leaf springs, spoked wheels with coupling rods and steam cylinders. Sides: ribs over frames over sunken panels. Bow: an iron ram in layered armour above a plough.
    Stern: riveted boiler with fire door, gauge, valve wheel and pipes, chimney with a flapping lid. Coal box, shovel, pickaxe, bucket, rope, crate with ore. */
 {const D=()=>V(-30,-18,-40,30,34,50),b=D();
  // floor: bevelled tread plates on a dark frame, in the middle a sunken grate over the fire
  for(let x=-15;x<=15;x++)for(let z=-22;z<=22;z++){const cu=Math.abs(x)+Math.abs(z);if(cu>34)continue;for(let y=-4;y<=-2;y++)put(b,x,y,z,FE[y===-2?0:1]);
    const px=((x+15)%10+10)%10,pz=((z+22)%9+9)%9,E=Math.min(px,9-px,pz,8-pz),q=Math.hypot(x,z);
    if(q<6.4){if(q>4.9)put(b,x,-1,z,(x+z)%3?AU[3]:AU[2]);else if(x%2===0)put(b,x,-1,z,FE[3]);else{put(b,x,-1,z,null);put(b,x,-2,z,hx(x,z)%2?HOT[3]:HOT[4],1);}continue;}
    if(px===0||pz===0){put(b,x,-1,z,IR[0]);continue;}
    const tr=E>1&&((x+z)&3)===0&&(x&1),tl=E>1&&((x-z)&3)===2&&(x&1);put(b,x,-1,z,px===1||pz===8?FE[4]:px===9||pz===1?FE[1]:tr||tl?FE[4]:hx(x>>2,z>>2)%9===0?RU[0]:FE[2]);
    if((px===2||px===8)&&(pz===2||pz===7))put(b,x,-1,z,AU[3]);}
  // a hatch with hinges and a ring
  for(let x=-13;x<=-7;x++)for(let z=8;z<=14;z++){const e=Math.min(x+13,-7-x,z-8,14-z);put(b,x,-1,z,e===0?AU[1]:(z&1)?WD[2]:WD[3]);}for(const z of [9,13])bx(b,-13,0,z,-11,0,z,FE[3]);for(const [x,z] of [[-9,10],[-8,11],[-9,12]])put(b,x,0,z,ST2[4]);
  // side walls in layers: sunken panel, frame, rib, cap rail
  for(const s of [-1,1]){for(let z=-18;z<=18;z++)for(let y=-3;y<=5;y++){put(b,s*16,y,z,FE[1]);}
    for(let k=0;k<4;k++){const z0=-18+k*9;slab(b,'x',s*17,s,z0+1,-2,z0+8,4,{m:FE,rust:1});for(let z=z0+2;z<=z0+7;z++)for(let y=-1;y<=3;y++)put(b,s*17,y,z,null);for(let z=z0+2;z<=z0+7;z++)for(let y=-1;y<=3;y++)put(b,s*16,y,z,y===-1?FE[0]:z===z0+2?FE[0]:FE[1]);
      rune(b,s*16,0,z0+4+(s>0?0:1),k+(s>0?2:0),'x',HOT[2],1);slab(b,'x',s*15,-s,z0+1,0,z0+8,4,{m:FE,r:3});}
    for(let k=0;k<=4;k++){const z=-18+k*9;slab(b,'x',s*18,s,z-1,-4,z+1,5,{m:AU,th:2});put(b,s*19,4,z,OG[4]);put(b,s*19,-3,z,OG[4]);put(b,s*19,1,z,OG[2]);slab(b,'x',s*15,-s,z,0,z,5,{m:AU});}
    for(let z=-19;z<=19;z++){for(let x=15;x<=18;x++)put(b,s*x,6,z,x===18?AU[2]:x===15?AU[1]:AU[3]);if((z+19)%9===1)put(b,s*17,7,z,OG[2]);}}
  // cut corners and the two short walls
  for(const e of [-1,1]){for(let x=-15;x<=15;x++){const ax=Math.abs(x),z=ax<=11?22:22-(ax-11);for(let y=-3;y<=5;y++){put(b,x,y,e*z,FE[1]);put(b,x,y,e*(z-1),y<0?FE[0]:FE[1]);}put(b,x,6,e*z,AU[3]);put(b,x,6,e*(z-1),AU[1]);put(b,x,6,e*(z+1),AU[2]);if(ax>11&&ax%2)for(const y of [-1,2,4])put(b,x,y,e*(z+1),OG[3]);}
    for(let k=0;k<3;k++)slab(b,'z',e*20,-e,-11+k*8,0,-5+k*8,5,{m:FE,r:3});
    for(let k=0;k<3;k++)slab(b,'z',e*23,e,-11+k*8,-2,-5+k*8,4,{m:FE,r:3,rust:1});}
  // girders with flanges, cross beams, springs
  for(const s of [-1,1]){for(let z=-21;z<=21;z++){for(let x=8;x<=12;x++){put(b,s*x,-5,z,x===12?FE[4]:FE[2]);put(b,s*x,-9,z,x===12?FE[3]:FE[1]);}for(let y=-8;y<=-6;y++)put(b,s*10,y,z,(z+21)%7===0?AU[2]:FE[y===-6?1:2]);}
    for(const z of [-13,13]){for(let k=0;k<4;k++)for(let i=-8+k*2;i<=8-k*2;i++)put(b,s*12,-5-k-(Math.abs(i)>5-k?-1:0),z+i,k%2?ST2[1]:ST2[3]);slab(b,'x',s*12,s,z-1,-11,z+1,-5,{m:AU});}}
  for(let z=-18;z<=18;z+=9)bx(b,-8,-7,z,8,-5,z,(x,y)=>y===-5?FE[3]:FE[1]);
  // steam cylinders at the bow, with bands, covers and a feed pipe
  for(const s of [-1,1]){tube(b,'z',15,23,s*16,-7,2.6,{b:4,bm:AU,cap:1});tube(b,'z',24,25,s*16,-7,1.2,{m:AU});for(let y=-4;y<=0;y++)put(b,s*17,y,21,y%2?CU[3]:CU[2]);put(b,s*17,1,21,CU[4]);put(b,s*17,-4,17,ST2[4]);put(b,s*17,-3,17,HOT[3],1);}
  // bow: plough of slats, then the ram in layered armour
  for(let k=0;k<=8;k++)for(let y=-14;y<=-5;y++){const x=k*2,z=34-k*1.4-(y+14)*.35;for(const s of [-1,1]){put(b,s*x,y,z,y===-5||y===-14?AU[2]:k%2?FE[3]:FE[1]);put(b,s*(x+1),y,z-1,y===-14?AU[1]:FE[0]);}}
  {const t=D(),e=(x,y,z,a,q,c,m,g)=>el(t,x,y,z,a,q,c,m,g);// drawn looking to +z
   const sh=(cx,cy,cz)=>(x,y,z)=>{const d=(y-cy)*.8+(z-cz)*.35;return d>3.4?FE[4]:d>.8?FE[3]:d>-2.4?FE[2]:FE[1];};
   e(0,5,25,7,7,6,sh(0,5,25));e(0,3,32,5,5,6,sh(0,3,32));e(0,1.6,37,4,3.4,3,sh(0,2,37));e(0,-3,32,3.6,2,5.6,FE[1]);// skull, muzzle, nose, lower jaw
   for(let i=0;i<5;i++)for(let x=-3+(i>>1);x<=3-(i>>1);x++){const z=26+i*2.6,y=12.4-i*1.55;put(t,x,y,z,Math.abs(x)===3-(i>>1)?AU[1]:AU[3]);put(t,x,y,z+1,AU[2]);put(t,x,y-1,z+1.6,AU[0]);if(!x)put(t,0,y+1,z,OG[4]);}// overlapping plates down the nose
   for(const s of [-1,1]){for(let k=0;k<3;k++)for(let i=-2;i<=2;i++)for(let j=0;j<2;j++)put(t,s*(6.6-k*.1),3-k*3+j,24+i+k*1.5,j?AU[3-(k&1)]:AU[1]);// cheek plates
    e(s*4.4,6.8,29.4,2.4,1.3,2,AU[2]);bx(t,Math.min(s*3,s*5),5,31,Math.max(s*3,s*5),5,31,HOT[1],1);put(t,s*4,4,31,HOT[3],1);put(t,s*5,6,31,AU[4]);// brow, sunken eye
    put(t,s*2,1,39.4,HOT[3],1);put(t,s*2,2,39,FE[0]);for(const z of [33,35,37])put(t,s*3,-1,z,'#efe6d0');
    horn(t,[s*5,9,24],[s*17,15,20],[s*15,2,28],2.7,1.1,(x,y,z,q)=>q>.9?OG[4]:Math.floor(q*13)%2?AU[y%2?3:2]:AU[1]);horn(t,[s*15,2,28],[s*13,-3,33],[s*17,-2,36],1.2,.6,(x,y,z,q)=>q>.6?'#fff4d0':AU[3]);}
   for(let a=0;a<24;a++)put(t,cs(a*PI/12)*2.4,-1.2+sn(a*PI/12)*2.4,40,a%6?AU[3]:OG[4]);// ring in the nose
   for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(c&&z>22)raw(b,x,y,z,c);else if(c&&y>6&&z>17)raw(b,x,y,z,c);}}
  // stern: the boiler lies across, bands and rivets, a fire door that stands open a hand wide
  tube(b,'x',-3,14,-18,5,4.4,{m:FE,b:6,o:1,bm:AU,rv:1});for(const x of [-1,5,12])bx(b,x,0,-21,x+1,1,-15,FE[1]);
  for(const [x,m] of [[-4,AU],[15,AU]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i*i+j*j<20)put(b,x,5+j,-18+i,i*i+j*j>13?m[2]:FE[2]);
  slab(b,'z',-13,1,3,1,10,8,{m:FE,r:3,cut:1,th:2});for(let x=5;x<=8;x++)for(let y=3;y<=6;y++)put(b,x,y,-13,y&1?HOT[x&1?2:3]:FE[0],y&1?1:0);bx(b,10,3,-12,10,6,-12,AU[2]);put(b,9,5,-12,OG[4]);put(b,4,3,-12,AU[3]);put(b,4,6,-12,AU[3]);
  // chimney: stepped foot, bands, crown
  for(let y=9;y<=26;y++){const r=y<11?3.4:y<13?2.8:y>23?3.4:2.3;for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const q=Math.hypot(i,j);if(q>r+.2||y>13&&q<r-1.3)continue;const f=(-i-j*.6)/r,M=y===12||y===19||y===24||y===26?AU:FE;put(b,10+i,y,-18+j,f>.6?M[4]:f>.1?M[3]:f>-.5?M[2]:M[1]);}}for(const [i,j] of [[4,0],[-4,0],[0,4],[0,-4]])put(b,10+i,24,-18+j,OG[4]);
  // copper pipes: from the boiler up into the chimney, along the wall, down to the cylinders; a safety valve
  for(let x=1;x<=7;x++)put(b,x,16,-18,x===4?AU[3]:CU[3]);for(let y=10;y<=16;y++)put(b,0,y,-18,y===13?AU[3]:y&1?CU[3]:CU[2]);put(b,0,16,-18,CU[4]);put(b,8,16,-18,AU[2]);for(let y=9;y<=12;y++)put(b,-2,y,-18,y===12?ST2[4]:AU[2]);bx(b,-3,11,-18,-1,11,-18,AU[3]);
  for(let z=-16;z<=16;z++)put(b,14,1,z,(z+16)%8===0?AU[3]:CU[(z&1)+2]);
  // coal box with boards, shovel stuck in it
  bx(b,-14,0,-20,-6,4,-12,(x,y,z)=>x===-14||x===-6||z===-12||z===-20?(y===4?WD[4]:x===-6&&(z===-12||z===-16||z===-20)||z===-12&&(x===-14||x===-10||x===-6)?FE[3]:y&1?WD[2]:WD[3]):CO[1]);
  for(let k=0;k<14;k++){const x=-13+hx(k,1)%7,z=-19+hx(k,2)%7,g=k%5===0;el(b,x,4+hx(k,3)%3,z,1.4,1.2,1.4,(p,q,r)=>g?[q>5?HOT[2]:HOT[4],1]:q>5?'#4a4650':CO[hx(p,q,r)%3]);}
  for(let k=0;k<=11;k++)put(b,-9+k*.45,6+k,-15,k>9?AU[2]:WD[k%3?3:4]);bx(b,-5,18,-15,-3,18,-15,WD[2]);
  // tools on the inside of the wall: pickaxe, rope, bucket, crate with ore
  for(let k=0;k<10;k++)put(b,13,k,6+k*.35,WD[k%3?3:2]);for(let i=-4;i<=4;i++)put(b,13,10-Math.abs(i)*.45,9+i,Math.abs(i)===4?ST2[4]:ST2[2]);
  for(let a=0;a<20;a++)for(const [r,y] of [[2.6,0],[2.6,1],[1.7,1]])put(b,-12.5+cs(a*PI/10)*r,y,-6+sn(a*PI/10)*r,(a+y)&1?'#c8a870':'#9a7a48');
  bx(b,9,0,15,13,3,19,(x,y,z)=>(x===9||x===13)&&(z===15||z===19)?FE[3]:y===3||y===0?WD[4]:WD[1+(x+z&1)]);for(const [x,y,z,c] of [[10,4,16,'#7ae8ff'],[11,4,18,'#ff7a3a'],[12,4,17,'#c46bff'],[10,4,18,'#ffd34e'],[11,5,17,'#7ae8ff'],[12,5,16,'#ff7a3a']]){put(b,x,y,z,c,1);}
  // outside: rope and hook at the stern, buffers, a spare cog on the wall
  for(const s of [-1,1]){tube(b,'z',-28,-24,s*10,-2,1.3,{m:ST2});for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(i*i+j*j<7)put(b,s*10+i,-2+j,-29,i*i+j*j<2?AU[4]:AU[2]);}
  cog(b,'z',[0,1,-25],3,7,1,{t:1.4,sw:1});bx(b,-1,-3,-28,1,-2,-23,AU[2]);
  // ---------- everything that moves ----------
  const w=[];for(const [i,z] of [[0,-13],[1,13]]){const v=V(-18,-20,z-10,18,3,z+10);for(const s of [-1,1]){wheel(v,s*14,-9,z,6,12,s);put(v,s*16,-9,z+4,AU[4]);put(v,s*17,-9,z+4,AU[3]);}tube(v,'x',-12,12,z,-9,1,{m:ST2,b:6});w.push(P('w'+i,v,[0,-9,z]));}
  // coupling rods (they go round with the pin, always level) and piston rods
  const rod=[-1,1].map((s,i)=>{const v=V(-20,-12,-24,20,-4,26);for(let z=-15;z<=15;z++)for(let y=-10;y<=-8;y++){const e=Math.abs(Math.abs(z)-13)<2.2;if(e||y!==-9||1)if(e||y===-9||y===-8&&Math.abs(z)<11)put(v,s*17,y,z,e?(y===-9&&Math.abs(z)===13?ST2[4]:AU[2]):y===-8?ST2[4]:ST2[2]);}return P('cr'+i,v,NO);}),
   pis=[-1,1].map((s,i)=>{const v=V(-20,-12,0,20,-4,26);for(let z=6;z<=16;z++)put(v,s*16,-7,z,z===6?AU[3]:ST2[z&1?3:4]);bx(v,Math.min(s*15,s*17),-8,5,Math.max(s*15,s*17),-6,6,AU[2]);return P('pi'+i,v,NO);}),
   lid=(()=>{const v=V(4,24,-26,16,31,-10);for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){const q=Math.hypot(i,j);if(q<=4.2)put(v,10+i,q<2?28:27,-18+j,q>3.2?AU[2]:q<1?OG[4]:FE[q<2.4?4:3]);}put(v,10,27,-23,AU[3]);return P('lid',v,[10,27,-22]);})(),
   valve=(()=>{const v=V(-10,2,-26,-2,16,-10);for(let a=0;a<20;a++)put(v,-6,7+cs(a*PI/10)*3,-18+sn(a*PI/10)*3,a%5?'#b8301e':'#e8584a');for(let k=-2;k<=2;k++){put(v,-6,7+k,-18,'#8a2416');put(v,-6,7,-18+k,'#8a2416');}put(v,-6,7,-18,OG[4]);put(v,-5,7,-18,AU[2]);return P('va',v,[-6,7,-18]);})(),
   needle=(()=>{const v=V(-3,8,-16,5,18,-10);for(let k=0;k<=2;k++)put(v,1,12+k,-11,k?'#e03a2a':'#2a2630');return P('nd',v,[1,12,-11]);})(),
   hook=(()=>{const v=V(-4,-18,-32,4,4,-24);chain(v,0,-3,-28,4);for(const [y,z] of [[-15,-28],[-16,-27],[-17,-28],[-16,-29]])put(v,0,y,z,AU[3]);return P('hk',v,[0,-3,-28]);})(),
   buck=(()=>{const v=V(-26,-12,-14,-14,8,2);for(let y=-6;y<=-1;y++)for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const q=Math.hypot(i,j),r=1.8+(y+6)*.25;if(q>r+.3||y>-6&&q<r-.9)continue;put(v,-22+i,y,-4+j,y===-4||y===-1?FE[4]:WD[(i+j)&1?2:3]);}for(let a=0;a<=24;a++)put(v,-22,-1+sn(a*PI/24)*4,-4+cs(a*PI/24)*3,ST2[3]);return P('bu',v,[-22,3,-4]);})();
  bx(b,-22,4,-4,-17,4,-4,FE[3]);put(b,-22,5,-4,AU[3]);
  // the gauge
  tube(b,'y',9,10,1,-14,.8,{m:CU});for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const q=Math.hypot(i,j);if(q<=3.2){put(b,1+i,13+j,-13,AU[1]);put(b,1+i,13+j,-12,q>2.3?AU[3]:j<0&&!i?FE[2]:'#fff6e0',q>2.3?0:1);}}
  // lanterns: roof, cage of bars, a small flame in glass; they swing on their posts
  const L=[-1,1].map((s,i)=>{const X=s*14,Z=-23,v=V(X-5,4,Z-5,X+5,24,Z+5);put(v,X,18,Z,ST2[3]);put(v,X,17,Z,ST2[2]);for(let k=0;k<3;k++)for(let q=-k;q<=k;q++)for(let j=-k;j<=k;j++)put(v,X+q,16-k,Z+j,k===2?AU[2]:k?AU[3]:OG[4]);for(let y=9;y<=13;y++)for(let q=-2;q<=2;q++)for(let j=-2;j<=2;j++){const e=Math.max(Math.abs(q),Math.abs(j));if(e===2){if(Math.abs(q)===2&&Math.abs(j)===2||y===9)put(v,X+q,y,Z+j,AU[1]);}else if(e<2&&y<13)put(v,X+q,y,Z+j,y>11?HOT[2]:q||j?HOT[2]:HOT[0],1);}bx(v,X-1,8,Z-1,X+1,8,Z+1,AU[3]);return P('l'+i,v,[X,19,Z]);});
  for(const s of [-1,1]){bx(b,Math.min(s*16,s*18),3,-22,Math.max(s*16,s*18),5,-18,(x,y,z)=>y===5?AU[3]:y===3?AU[1]:AU[2]);for(let y=6;y<=19;y++)put(b,s*17,y,-21,(y-6)%5===0?AU[3]:FE[y&1?3:2]);for(let k=0;k<=3;k++)put(b,s*(17-k),20,-21-Math.min(k,2),AU[2]);put(b,s*16,19,-21,FE[3]);put(b,s*17,21,-21,OG[4]);}
  const Sm=[0,1,2,3].map(f=>{const v=V(-4,26,-34,26,60,-4);smoke(v,f,4,10,28,-19,15,2.2);return P('s'+f,v);}),St=[0,1,2].map(f=>{const v=V(-26,-14,20,26,8,48);for(const s of [-1,1])smoke(v,f,3,s*17,-7,28,7,1.7,['#ffffff','#e4ecf4','#c4d0dc']);return P('n'+f,v);});
  mk('e_wagon','Ore wagon',34,[P('b',b,NO,-1,{noise:.012}),...w,...rod,...pis,lid,valve,needle,hook,buck,...L,...Sm,...St],'an iron ram on wheels: a small armoured steam engine. It carries the hero over the lava sea; goblins jump on, a second wagon rides beside it',[[0,5,32,'#ff9a3a',46,0],[7,5,-10,'#ff8a2a',34,0]],['Ride','Still'],'Carts');}yield;
 /* the railway: short pieces of rail (one sleeper each, 9 apart) on a causeway of broken basalt columns (18 apart, three kinds). y = 0 is the top of the rail, x across, z along.
    Pieces are longer than their distance, so bends stay closed (owner: "make the tracks lay on something like basalt", "the tracks look broken"). */
 {const BA=['#1b181f','#28242d','#37323c','#48424c','#5c5560'],BR=['#1f1719','#2f2224','#413031','#544040','#6a5250'],VW=document.documentElement.dataset.app==='viewer';
  const railV=(v,oz,k)=>{for(let z=-6;z<=5;z++)for(const s of [-1,1]){put(v,s*13,0,z+oz,ST2[4]);put(v,s*12,0,z+oz,ST2[2]);put(v,s*13,-1,z+oz,ST2[0]);for(const q of [12,13,14])put(v,s*q,-2,z+oz,q===13?FE[2]:FE[3]);}
    // rack in the middle: a tooth every three pixels, on an iron bar
    for(let z=-6;z<=5;z++){for(let x=-1;x<=1;x++)put(v,x,-2,z+oz,x?FE[1]:FE[2]);put(v,0,-1,z+oz,AU[1]);if(((z+6)%3)<2)for(let x=-1;x<=1;x++)put(v,x,-1,z+oz,x?AU[2]:AU[3]);}
    // sleeper: heavy oak with iron shoes, bolts and a split end
    for(let x=-18;x<=18;x++)for(let d=-2;d<=1;d++){const e=Math.abs(x)===18;if(e&&hx(x,d,k)%2)continue;const top=d===-2?WD[1]:d===1?WD[4]:hx(x>>2,d,k)%4===0?WD[2]:WD[3];put(v,x,-3,d+oz,top);put(v,x,-4,d+oz,WD[0]);}
    for(const s of [-1,1]){for(let x=10;x<=16;x++)for(let d=-2;d<=1;d++)put(v,s*x,-3,d+oz,d===1?FE[4]:d===-2?FE[1]:x===10||x===16?FE[3]:FE[2]);for(const x of [11,15]){put(v,s*x,-2,oz-1,AU[3]);put(v,s*x,-2,oz,AU[3]);}bx(v,Math.min(s*17,s*18),-4,oz-3,Math.max(s*17,s*18),-3,oz-3,FE[3]);}};
  // columns: every pixel belongs to the nearest of a set of jittered six-sided cells; each column has its own height, tilt of the top and colour
  const bedV=(v,oz,q,L)=>{const S=[];for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++){const j=n=>(hx(r*7+c,q*31+n,5)%100)/100-.5,X=c*7+(r&1?3.5:0)+j(1)*2.6,Z=r*6+j(2)*2.4,a=Math.abs(X);if(a>27||Math.abs(Z)>L)continue;const out=a>18.5,n=hx(r+9,c+9,q);if(a>22&&n%3===0)continue;S.push({X,Z,h:out?-7-n%6-(a>22?3:0):-5-(n%5===0?1:0),t:n%4,M:n%3?BA:BR,out});}
    for(let x=-30;x<=30;x++)for(let z=-L-4;z<=L+4;z++){let a=null,b=null,A=1e9,B=1e9;for(const s of S){const d=Math.max(Math.abs(x-s.X),Math.abs(x-s.X)*.5+Math.abs(z-s.Z)*.87);if(d<A){B=A;b=a;A=d;a=s;}else if(d<B){B=d;b=s;}}if(!a||A>4.6)continue;const gap=B-A<.7&&a.h>=(b?b.h:-99),edge=B-A<1.7||A>3.6,H=a.h-(gap?2:0)-(a.out&&a.t===1&&x>a.X?1:0);
      for(let y=-30;y<=H;y++){const d=H-y;let c=y===H?(gap?a.M[0]:edge?a.M[4]:hx(x>>1,z>>1,q)%9===0?a.M[2]:a.M[3]):edge?a.M[d<2?3:2]:a.M[d%9===6?0:1];let g=0;
        // red-hot where the lava licks the stone
        if(y<=-13){const w=hx(x>>1,y,z>>1)%5+(-13-y);if(w>3){c=w>7?HOT[3]:w>5?HOT[4]:HOT[5];g=1;}else if(w>2)c='#5a2018';}put(v,x,y,z+oz,g?[c,1]:c);}}
    // things lying around
    const drop=(x,z)=>{let y=-3;while(y>-30&&!get(v,x,y,z+oz))y--;return y+1;};
    for(let k=0;k<7;k++){const x=(hx(k,q,1)%2?1:-1)*(3+hx(k,q,2)%6),z=-L+3+hx(k,q,3)%(2*L-6),y=drop(x,z);put(v,x,y,z+oz,CO[2]);put(v,x+1,y,z+oz,CO[1]);if(k%3===0){put(v,x,y+1,z+oz,'#6a6672');put(v,x,y,z+1+oz,CO[0]);}}
    if(q===1){// a signal lamp on an iron post
      const X=22,y0=-16;for(let y=y0;y<=11;y++){put(v,X,y,oz,y%6===0?AU[3]:FE[3]);put(v,X+1,y,oz,FE[1]);}for(let k=0;k<=3;k++)put(v,X-k,12,oz,k===3?AU[3]:FE[4]);put(v,X-3,11,oz,FE[3]);bx(v,X-5,5,oz-2,X-1,10,oz+2,(a,b,c)=>b===10||b===5?AU[b===10?3:1]:Math.abs(a-X+3)===2&&Math.abs(c-oz)===2?FE[3]:[b>8?HOT[3]:b>6?HOT[1]:HOT[2],1]);bx(v,X-2,-9,oz-2,X+3,-8,oz+2,(a,b,c)=>b===-8?FE[4]:FE[1]);bx(v,X-1,-16,oz-1,X+2,-10,oz+1,BA[2]);}
    if(q===2){// a broken wheel, half sunk between the columns, and a lost chain
      const X=-23,Y=-6;for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){const r=Math.hypot(a,b),an=Math.atan2(b,a);if(r>7||an>.5&&an<1.2)continue;if(!(r>5.2||r<1.8||Math.min(Math.abs(a),Math.abs(b))<.6))continue;for(const k of [0,1])put(v,X+k+Math.round(b*.25),Y+b,oz+a,r>6?ST2[k?3:1]:r<1.8?AU[k?3:1]:r>5.2?RU[2]:FE[k?3:1]);}
      for(let k=0;k<9;k++){const x=19+(k>>2),z=-6+k,y=drop(x,z);put(v,x,y,z+oz,k%2?IR[5]:IR[3]);if(k%2)put(v,x+1,y,z+oz,IR[4]);}}};
  if(VW){const v=V(-31,-30,-50,31,14,50);for(let k=-1;k<=1;k++)bedV(v,k*27,[1,0,2][k+1],13);for(let k=-4;k<=4;k++)railV(v,k*9,k+4);
   mk('e_track','Rails on basalt',24,[P('t',v,NO,-1,{noise:.015})],'a causeway of broken basalt columns, red-hot where the lava licks it; oak sleepers with iron shoes and a toothed bar for the cogs of the ore wagon',[],['Still'],'Platforms');}
  else{const v=V(-19,-4,-7,19,0,6);railV(v,0,3);mk('e_rail','Rail',4,[P('t',v,NO,-1,{noise:.015})],'',[],['Still'],'Platforms');yield;
   for(let q=0;q<3;q++){const w=V(-31,-30,-18,31,14,18);bedV(w,0,q,13);mk('e_bed'+q,'Basalt',14,[P('t',w,NO,-1,{noise:.015})],'',q===1?[[19,8,0,'#ffb040',34,0]]:[],['Still'],'Platforms');yield;}}}yield;
 FLAT=1;const K=DETAIL(A),{relief,line,barrel,crate,lantern,tool,rope,sack,bars,gauge,needle,vwheel,anvil,heap,ST}=K,RL=[[IR[2],FE],[IR[1],['#0e0c11',IR[0],IR[1],IR[2],IR[3]]],[OG[2],AU],[OG[1],['#2e1f0a',OG[0],OG[1],'#946a20',OG[2]]]],CU_=K.CU,WD_=K.WD,RD=K.RD,LI=v=>relief(v,RL),SM={noise:.012};
 /* the great lift: a round shield of iron and gold, a beast head holds every chain, a cog turns in the floor over the fire */
 {const Q=50,d=V(-Q-14,-14,-Q-14,Q+14,16,Q+14);for(let x=-Q-2;x<=Q+2;x++)for(let z=-Q-2;z<=Q+2;z++){const q=Math.hypot(x,z);if(q>Q+1)continue;const a=Math.atan2(z,x),seg=(a/(PI/8)+16.5)%1,g16=Math.min(seg,1-seg)*q*PI/8,band=q>Q-4,r1=Math.abs(q-32)<1.6,r2=Math.abs(q-17)<1.4,kn=Math.abs(sn(a*8+(q>38?q*.35:-q*.35)))*3<1&&q>36&&q<46;if(q<14.5&&q>3)continue;
    for(let y=-7;y<=0;y++){if(y<-3&&!(band||r1||r2))continue;put(d,x,y,z,y===0?(band?(q>Q-1?OG[4]:Math.floor(a*20+60)%2?gold:goldD):r1||r2?gold:kn?OG[2]:g16<.8?IR[0]:g16<1.7?IR[4]:iron):band&&y>-3?gold:y>-3?dark:IR[0]);}}
  for(let k=0;k<16;k++){const a=k*PI/8+PI/16,x=cs(a)*25,z=sn(a)*25;rune(d,R(x),0,R(z),k,'z',OG[4]);for(let i=-2;i<=2;i++)for(let j=-3;j<=3;j++){const u=['#.#','.#.','#.#'][(k+j+9)%3];if(Math.abs(i)<2&&u[i+1]==='#')put(d,x+i,0,z+j,k%2?HOT[3]:OG[4],k%2);}for(let j=0;j<4;j++)put(d,x-1,1+j,z,null);}
  for(let k=0;k<8;k++){const a=k*PI/4+PI/8,t=V(-16,-14,-22,16,18,16);beast(t,0,2,4,.62,{k:'bull'});const C=cs(a),S=sn(a);for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(!c)continue;const r=Q-1-z-0,X=C*r-S*x,Z=S*r+C*x;raw(d,R(X),R(y),R(Z),c);if(Math.abs(x)<7)raw(d,R(X+.5),R(y),R(Z+.5),c);}}
  const g=V(-16,-4,-16,16,2,16);cog(g,'y',[0,-1,0],11.4,14,1,{s:3,t:2.2,sw:2});const un=[0,1].map(on=>{const v=V(-15,-6,-15,15,-2,15);for(let x=-14;x<=14;x++)for(let z=-14;z<=14;z++){const q=Math.hypot(x,z);if(q>14)continue;put(v,x,-5,z,on?[q<5?HOT[1]:q<9?HOT[2]:hx(x,z)%3?HOT[3]:HOT[4],1]:CO[hx(x,z)%3]);}return P('u'+on,v);});
  const F=[0,1,2,3].map(f=>{const v=V(-14,-5,-14,14,14,14);flames(v,f,4,[0,1,2,3,4,5,6].map(i=>[cs(i*.9)*7.5,-4,sn(i*.9)*7.5,.8+i%3*.2]),9,1.6);return P('f'+f,v);});
  const ch=[];for(let k=0;k<8;k++){const a=k*PI/4+PI/8,cx=R(cs(a)*(Q-1)),cz=R(sn(a)*(Q-1)),v=V(cx-4,4,cz-4,cx+4,158,cz+4);for(let i=0;i<19;i++){const y0=6+i*8,f=i%2;for(let y=0;y<10;y++)for(let t=-3;t<=3;t++){const e=Math.abs(t)===3,m=y===0||y===9;if(!(e&&!m||m&&Math.abs(t)<3||(y===1||y===8)&&Math.abs(t)===2))continue;for(const w of [0,1])put(v,cx+(f?t:w),y0+y,cz+(f?w:t),t<0?IR[4]:hx(i,y,t)%7===0?RU[1]:IR[2]);}}ch.push(P('c'+k,v,[cx,4,cz]));}
  // layers: every field of the floor lies a step below its frame: plates with studs, or a grate with the fire under it; the edge is a ring of riveted segments
  for(let x=-Q;x<=Q;x++)for(let z=-Q;z<=Q;z++){const q=Math.hypot(x,z),a=Math.atan2(z,x),n=Math.floor(a/(PI/8)+16.5),seg=(a/(PI/8)+16.5)%1,g=Math.min(seg,1-seg)*q*PI/8;
   if(q>18.8&&q<30&&g>2.2){const gr=n%4===1;put(d,x,0,z,null);if(gr){if((x+z)%3===0)put(d,x,-1,z,FE[4]);else{put(d,x,-1,z,null);put(d,x,-2,z,[hx(x>>1,z>>1)%3?HOT[4]:HOT[3],1]);}}else put(d,x,-1,z,(x%3===0&&z%3===0)?FE[4]:(x%3===1&&z%3===0)?FE[1]:FE[2]);}
   if(q>34.2&&q<45.4&&g>2.6){put(d,x,0,z,null);const e=Math.min(q-34.2,45.4-q,g-2.6);put(d,x,-1,z,e<1?FE[1]:e<2?FE[4]:((x+z)&3)===0&&(x&1)?FE[4]:((x-z)&3)===2&&(x&1)?FE[3]:FE[2]);}
   if(q>Q-4&&q<Q-1&&g<.7)put(d,x,1,z,OG[4]);}
  for(let k=0;k<16;k++){const a=k*PI/8+PI/8*.5;for(const q of [32,Q-2])for(const o of [-.06,.06])put(d,cs(a+o)*q,1,sn(a+o)*q,OG[4]);}
  // four planet cogs run round the big one, each in its own well
  const kc=[0,1,2,3].map(k=>{const a=k*PI/2,x=R(cs(a)*18),z=R(sn(a)*18);for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){const q=Math.hypot(i,j);if(q<=6.6){put(d,x+i,0,z+j,null);put(d,x+i,-1,z+j,null);put(d,x+i,-2,z+j,null);put(d,x+i,-3,z+j,IR[0]);}else if(q<=7.7)put(d,x+i,0,z+j,gold);}const v=V(x-8,-3,z-8,x+8,1,z+8);cog(v,'y',[x,-1,z],3.9,8,1,{s:2,t:1.8,sw:1.2});put(v,x,1,z,OG[4]);return P('k'+k,LI(v),[x,-1,z],-1,SM);});
  // below: ring pipe with clamps, struts to the middle, four weights that swing
  for(let a=0;a<360;a++){const w=a*PI/180;for(const [i,c] of [[-9,CU_[1]],[-8,CU_[3]]])for(const q of [27,28])put(d,cs(w)*q,i,sn(w)*q,a%45<4?OG[2]:c);if(a%45===20)for(let y=-7;y<0;y++)put(d,cs(w)*27.5,y,sn(w)*27.5,FE[3]);}
  // things lying around, close to the edge between the chains
  {const at=(k,q=46)=>[R(cs(k*PI/4)*q),R(sn(k*PI/4)*q)];let [x,z]=at(0);barrel(d,x-1,1,z-3,3,8);barrel(d,x-2,1,z+4,2,6,{open:'#2a2630'});[x,z]=at(1,45);crate(d,x-3,1,z-3,7,5,6,['#6a6672','#8a8494','#d6a53c','#5a5560']);[x,z]=at(2);rope(d,x-3,1,z-2,3);tool(d,'pick',[x+3,1,z-2],[x+5,10,z],[1,0,0]);[x,z]=at(3,45);anvil(d,x,1,z);tool(d,'hammer',[x+3,1,z+4],[x-3,1,z+5],[0,0,1]);
   [x,z]=at(4);sack(d,x+1,1,z-3);sack(d,x+1,1,z+3);sack(d,x+2,4,z);[x,z]=at(5,45);bars(d,x-3,1,z-3,6,AU);[x,z]=at(7,45);heap(d,x,0,z,5,CO,5);tool(d,'shovel',[x,12,z],[x+1,5,z]);
   // the post of the lift master: lever box, gauge, copper pipe into the floor
   [x,z]=at(6,45);bx(d,x-4,1,z-2,x+4,2,z+2,FE[1]);bx(d,x-3,3,z-1,x+3,9,z+2,FE[2]);slab(d,'z',z-2,-1,x-3,3,x+3,9,{m:FE,r:2,cut:1});gauge(d,x-1,12,z-1);bx(d,x-2,9,z,x,10,z+1,AU[1]);bx(d,x+4,1,z+1,x+4,8,z+1,CU_[3]);put(d,x+4,9,z+1,CU_[4]);put(d,x+3,9,z+1,CU_[2]);}
  const LV=(()=>{const x=0,z=-45,v=V(-3,6,-54,8,24,-40);line(v,[x+2,9,z],[x+2,17,z],(i)=>i>6?RD[3]:ST[3]);put(v,x+2,18,z,RD[4]);return P('lv',v,[x+2,9,z]);})(),ND=P('nd',needle(-1,12,-46),[-1,12,-47]);LI(d);LI(g);
  mk('e_lift','The great lift',70,[P('d',d,NO,-1,SM),...un,P('g',g,[0,-1,0],-1,SM),...F,...ch,...kc,LV,ND],'a bull of iron holds every chain. It only moves when all three great furnaces burn',[[0,6,0,'#ff9a3a',100,0]],['Cold','Going down'],'Platforms');}yield;
 /* steam gear: a cog with a burning arrow between two iron axes, two small cogs mesh with it, a horned mask holds the lamp */
 {const b=V(-24,0,-10,24,60,14),cy=23;for(let x=-15;x<=15;x++)for(let z=-6;z<=9;z++)for(let y=0;y<=5;y++){const q=Math.abs(x)*.62+Math.abs(z-1.5);if(q>14-(y>2?1.2:0))continue;put(b,x,y,z,y===5||y===2?gold:y<2?dark:iron);}for(const k of [0,1,2])rune(b,-8+k*8,1,-7,k+1,'z',HOT[2],1);
  for(const s of [-1,1]){pipe(b,[s*16,3,5],[s*17,34,5],1.7,iron);for(const y of [10,18,26])el(b,s*16.4,y,5,2.5,1,2.5,gold);for(let y=30;y<=44;y++)for(let t=0;t<=8;t++){const w=7-Math.abs(y-37)*.62+(Math.abs(y-37)<2?1:0);if(t<=w)for(let z=4;z<=6;z++)put(b,s*(17+t),y,z,t>w-1.2?'#d8d2dc':t>w-2.4?IR[5]:t<2?gold:iron);}el(b,s*17,46,5,1.6,3,1.6,gold);}
  bx(b,-17,40,4,17,43,7,(x,y,z)=>y===43||y===40?gold(x,y,z):iron(x,y,z));{const t=V(-20,-14,-16,20,22,14);beast(t,0,0,4,.62,{k:'bull'});for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(c&&z>-13)raw(b,x,y+45,z+1,c);}}
  const g=V(-20,4,-6,20,42,5);cog(g,'z',[0,cy,0],12.6,12,1,{s:2,t:2.8,sw:2.4});for(let y=1;y<=13;y++){const w=y>7?13-y:2;for(let x=-w;x<=w;x++)put(g,x,cy+y,-2,[y>7?(Math.abs(x)===w?HOT[2]:HOT[0]):Math.abs(x)===2?HOT[3]:HOT[1],1]);}
  const p=[-1,1].map((s,i)=>{const v=V(s*15-8,4,-4,s*15+8,20,5);cog(v,'z',[s*15,11,1],4.4,7,1,{t:2});return P('p'+i,v,[s*15,11,1]);});
  const L=[0,1].map(on=>{const v=V(-5,52,-6,5,64,6);for(let y=53;y<=62;y++)for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const e=Math.abs(x)===3&&Math.abs(z)===3;if(y===53||y===62||y===61&&Math.max(Math.abs(x),Math.abs(z))===3||e)put(v,x,y,z,gold);else if(Math.max(Math.abs(x),Math.abs(z))<3)put(v,x,y,z,on?(y>58?'#f0ffd0':'#6ae84a'):(y>58?'#ffb0a0':'#e0301c'),1);}put(v,0,63,0,OG[4]);return P('l'+on,v);});
  const S=[0,1,2].map(f=>{const v=V(-30,2,-8,30,30,20);for(const s of [-1,1])smoke(v,f,3,s*19,6,9,16,2.2,['#ffffff','#dfe7ef','#bcc8d4']);return P('s'+f,v);});
  // layers on the plinth and round the posts
  for(const s of [-1,1]){slab(b,'z',-7,-1,Math.min(s*5,s*13),0,Math.max(s*5,s*13),4,{m:FE,r:3,cut:1});slab(b,'z',3,-1,Math.min(s*13,s*19),8,Math.max(s*13,s*19),14,{m:AU,cut:1});for(let k=0;k<3;k++)put(b,s*(7+k*2),1,-8,OG[4]);
   // steam cylinder beside the post, copper pipe up to the beam, bolts
   tube(b,'y',4,19,s*21,8,3,{m:FE,b:5,rv:1});for(let y=20;y<=38;y++)put(b,s*13,y,8,y%6===0?AU[3]:CU_[y&1?3:2]);for(let x=13;x<=20;x++)put(b,s*x,20,8,CU_[3]);put(b,s*13,39,7,CU_[4]);bx(b,s*19,0,5,s*23,3,11,(x,y,z)=>y===3?FE[4]:FE[1]);}
  slab(b,'z',3,-1,-12,41,-7,42,{m:AU});slab(b,'z',3,-1,7,41,12,42,{m:AU});gauge(b,-12,37,2);bx(b,-12,40,3,-12,41,3,FE[3]);
  const rd=[-1,1].map((s,i)=>{const v=V(s*21-3,16,4,s*21+3,40,12);tube(v,'y',19,30,s*21,8,.8,{m:ST2});bx(v,s*21-2,31,6,s*21+2,33,10,(x,y,z)=>y===33?AU[4]:y===31?AU[1]:AU[2]);put(v,s*21,34,8,OG[4]);return P('r'+i,v);}),nd=P('nd',needle(-12,37,2),[-12,37,1]),vw=P('va',vwheel('z',12,35,2,2),[12,35,2]);line(b,[12,35,3],[12,40,4],FE[3]);
  // left lying on the plinth
  bx(b,-1,46,2,1,52,3,AU[2]);bx(b,-2,51,-1,2,52,3,AU[1]);heap(b,-9,5,6,3,CO);tool(b,'hammer',[3,6,8],[9,6,5],[0,0,1]);barrel(b,12,6,7,1,3,{open:'#1a1620'});rope(b,6,6,7,2);LI(b);LI(g);p.forEach(q=>q.v&&LI(q.v));
  mk('e_gearv','Steam gear',64,[P('b',b,NO,-1,SM),P('g',g,[0,cy,0],-1,SM),...p,...L,...S,...rd,nd,vw],'strike it: it turns a quarter and takes the next one with it. All arrows up = the steam gate opens',[[0,23,-8,'#ffc84a',30,1]],['Turn','Right'],'Puzzles & switches');}yield;
 /* the steam gate: the head of a giant iron dragon, the door hangs in its jaws; pistons and cogs left and right */
 {const f=V(-60,0,-40,60,84,16);for(const s of [-1,1]){// boiler towers
   for(let y=0;y<=40;y++)for(let x=20;x<=52;x++)for(let z=-6;z<=9;z++){const q=Math.hypot((x-36)/16,(z-1.5)/8),t=y>34?1-(y-34)*.1:1;if(q>t||q<t-.2)continue;put(f,s*x,y,z,y%10===0?gold:y%10===1&&x%4===0?IR[5]:z<-3&&y>10&&y<15&&x>30&&x<42?[(x+y)%3?HOT[3]:HOT[2],1]:iron);}
   pipe(f,[s*44,38,0],[s*44,62,0],2.8,(x,y,z)=>y%9===0?gold(x,y,z):iron(x,y,z));el(f,s*44,62,0,4.4,1.6,4.4,gold);horn(f,[s*30,38,-2],[s*28,54,-3],[s*16,50,-4],2.2,2.2,(x,y,z)=>hx(x,y,z)%9===0?RU[1]:goldD(x,y,z));for(let k=0;k<3;k++)rune(f,s*(30+k*6),20,-8,k+2,'z',OG[4]);
   for(let y=0;y<=46;y++)for(let x=12;x<=20;x++)for(let z=-9;z<=7;z++){const q=z===-9||z===7||x===12||x===20;if(!q)continue;put(f,s*x,y,z,y%12<2?gold:(z===-9&&(x===12||x===20))?OG[2]:iron);}}
  // upper jaw, brow, eyes, horns
  el(f,0,56,-8,21,13,17,iron,0,(x,y,z)=>y>44);el(f,0,48,-20,16,8,14,iron,0,(x,y,z)=>y>43);el(f,0,46,-30,11,6,7,iron,0,(x,y,z)=>y>43);for(const s of [-1,1]){el(f,s*11,60,-18,7,3,8,gold);el(f,s*11,55.5,-22,3.6,2.6,2.6,[HOT[1],1]);el(f,s*11,55.5,-24.4,1.2,2.2,.9,IR[0]);el(f,s*5,49,-36,2,1.8,2,[HOT[3],1]);
   horn(f,[s*13,62,-6],[s*26,84,-2],[s*40,72,10],4.4,1,ringHorn);horn(f,[s*18,54,-4],[s*30,58,0],[s*33,50,8],2.6,.7,ringHorn);for(const [x,z,h] of [[14,-14,11],[11,-24,8],[6,-32,7],[15,-6,8]])for(let y=0;y<h;y++){const r=1.8*(1-y/h);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<=r*r+.3)put(f,s*x+a,43-y,z+b,y>h-3?'#ffffff':'#e6d8b4');}}
  for(let k=0;k<7;k++)el(f,0,68-k*2.2,-6-k*4,2,2.4,2.2,gold);// ridge
  for(let x=-14;x<=14;x++)for(let z=-26;z<=6;z++){const q=Math.abs(x)*.5+Math.max(0,-z-14);if(q>12)continue;put(f,x,0,z,z%5===0?gold:iron);if(q>11&&z<-8)for(let y=1;y<=3+hx(x,z)%3;y++)put(f,x,y,z,y>3?'#ffffff':'#e6d8b4');}
  const d=V(-13,0,-5,13,46,5);for(let x=-11;x<=11;x++)for(let y=0;y<=44;y++)for(let z=-3;z<=3;z++){const D=Math.abs(x)+Math.abs(y-24)*.9,rg=Math.abs(D-10)<1||Math.abs(D-17)<1;put(d,x,y,z,Math.abs(z)<3?IR[1]:Math.abs(x)===11||y<2||y>42?gold:rg?OG[3]:x===0?IR[0]:iron);}for(const s of [-1,1])for(let k=0;k<3;k++)rune(d,s*6,6+k*13,-4,k+(s>0?3:0),'z',HOT[2],1);el(d,0,24,-4,3.4,3.4,1.4,gold);el(d,0,24,-5,1.8,1.8,1,[HOT[1],1]);
  const G=[-1,1].map((s,i)=>{const v=V(s*36-14,12,-14,s*36+14,42,-7);cog(v,'z',[s*36,27,-10],8.6,11,1,{s:3,t:2.4});return P('g'+i,v,[s*36,27,-10]);}),Pi=[-1,1].map((s,i)=>{const v=V(s*24-4,0,-16,s*24+4,30,-8);pipe(v,[s*24,2,-12],[s*24,26,-12],1.4,'#b8b2bc');el(v,s*24,27,-12,3.4,2.4,3.4,gold);return P('p'+i,v);});
  const Sm=[0,1,2,3].map(k=>{const v=V(-58,60,-14,58,96,14);for(const s of [-1,1])smoke(v,k,4,s*44,64,0,26,4,['#f2f6fa','#cfd8e2','#9aa6b4']);return P('s'+k,v);});
  // layers: boilers get plates over plates, the pillars sunken panels, the snout scales; pipes, gauges and lanterns between them
  for(const s of [-1,1]){const S=(a,b)=>s>0?[a,b]:[-b,-a];
   for(let k=0;k<3;k++){const [u,w]=S(27+k*7,32+k*7);slab(f,'z',-8,-1,u,21,w,28,{m:FE,r:3,cut:1,th:3});}{const [u,w]=S(28,44);slab(f,'z',-8,-1,u,2,w,8,{m:FE,r:4,cut:2,th:3});slab(f,'z',-9,-1,u+3,4,w-3,6,{m:AU});}
   for(let k=0;k<4;k++){const y0=k*12+2,[u,w]=S(13,19);bx(f,u,y0,-9,w,y0+9,-9,null);bx(f,u,y0,-8,w,y0+9,-8,FE[1]);bx(f,u,y0,-8,w,y0,-8,FE[4]);bx(f,u+2,y0+3,-8,w-2,y0+6,-8,(x,y)=>(y&1)?[HOT[k?4:3],1]:FE[0]);for(const y of [y0,y0+9])for(const x of [u,w])put(f,x,y,-9,OG[4]);}
   for(let y=2;y<=36;y++)put(f,s*53,y,-2,y%8===0?AU[3]:CU_[y&1?3:2]),put(f,s*53,y,-1,CU_[1]);for(let x=47;x<=53;x++)put(f,s*x,37,-2,CU_[3]);gauge(f,s*48,17,-9);bx(f,s*48-1,16,-8,s*48+1,18,-5,FE[1]);
   for(let k=0;k<5;k++)slab(f,'y',62-k*2-(k>2?k-2:0),1,Math.min(s*3,s*9),-20-k*4,Math.max(s*3,s*9),-17-k*4,{m:FE,cut:1});
   chain(f,s*21,44,-12,4);lantern(f,s*21,31,-12);line(f,[s*21,45,-12],[s*21,47,-6],FE[3]);
   // at the foot: coal, barrels, tools, crates
   heap(f,s*50,0,-14,6,CO,6);tool(f,'shovel',[s*48,13,-17],[s*49,5,-15]);}
  barrel(f,-26,0,-16,4,10);barrel(f,-34,0,-19,3,8,{open:'#3a6a8a'});crate(f,23,0,-19,9,7,8,['#8a8494','#d6a53c','#6a6672','#cf7440']);sack(f,37,0,-18);sack(f,42,0,-15);tool(f,'pick',[33,0,-14],[34,11,-10],[1,0,0]);bars(f,-46,0,-24,6,AU);
  for(const s of [-1,1]){slab(d,'x',s*12,s,-3,2,3,42,{m:AU});for(let k=0;k<4;k++)bx(d,s*3,4+k*11,-4,s*10,6+k*11,-4,(x,y)=>y===6+k*11?FE[4]:y===4+k*11?FE[0]:FE[3]);}for(let k=0;k<4;k++)for(const s of [-1,1])for(const x of [4,9])put(d,s*x,5+k*11,-5,OG[4]);
  const N=[-1,1].map((s,i)=>P('n'+(i?'e':'w'),needle(s*48,17,-9),[s*48,17,-10])),VW=[-1,1].map((s,i)=>{line(f,[s*24,12,-7],[s*24,12,-11],AU[2]);return P('v'+i,vwheel('z',s*24,12,-12,4),[s*24,12,-12]);});LI(f);LI(d);G.forEach(q=>q.v&&LI(q.v));
  mk('e_sgate','Dragon gate',88,[P('f',f,NO,-1,SM),P('d',d,NO,-1,SM),...G,...Pi,...Sm,...N,...VW],'the door hangs in the jaws of an iron dragon. It opens when all three steam gears point up',[[0,56,-28,'#ffb040',60,0],[0,24,-10,'#ff9a3a',36,1]],['Open'],'Boss gates');}yield;
 /* water tower: a tank carried by iron legs, an iron serpent spits the water, a beam pumps on top */
 {const b=V(-20,0,-34,20,74,20);for(const [x,z] of [[-10,-10],[10,-10],[-10,10],[10,10]]){pipe(b,[x*1.25,1,z*1.25],[x*.9,25,z*.9],1.9,iron);el(b,x*1.25,1.4,z*1.25,3.6,1.6,3.6,gold);el(b,x*1.05,13,z*1.05,2.6,1.2,2.6,gold);}for(const s of [-1,1]){pipe(b,[-11,6,s*11],[11,20,s*11],.8,IR[4]);pipe(b,[11,6,s*11],[-11,20,s*11],.8,IR[2]);}
  for(let y=24;y<=54;y++)for(let x=-15;x<=15;x++)for(let z=-15;z<=15;z++){const r=y>49?14-(y-49)*2.4:y<27?11+(y-24):13.6+sn((y-27)/22*PI)*1,q=Math.hypot(x,z);if(q>r+.3||q<r-2.2&&y<50&&y>25)continue;const a=Math.atan2(z,x),st=Math.floor(a/(PI/10)+20),bd=y===27||y===28||y===38||y===48||y===49;put(b,x,y,z,bd?gold:y>49?goldD:Math.abs(sn(a*10))<.16?IR[1]:hx(st,1)%4===0?'#3a6470':hx(x,y,z)%23===0?RU[2]:hx(x>>1,y>>2,z>>1)%3?'#2c5562':'#254852');if(y<27&&q>r-1&&hx(x,z)%9===0)put(b,x,y-1,z,'#8ae0ff',1);}
  for(let y=31;y<=45;y++)for(let x=-2;x<=2;x++)if(Math.abs(x)<2||y>31&&y<45)put(b,x,y,-15,Math.abs(x)===2||y===31||y===45?gold:y>41?'#1a3a44':'#aef0ff',Math.abs(x)<2&&y<=41&&y>31?1:0);
  // serpent: neck out of the tank, head over the lava
  horn(b,[0,28,-13],[0,22,-24],[0,17,-19],3.2,2.8,(x,y,z,t)=>Math.floor(t*9)%2?gold(x,y,z):iron(x,y,z));{const t=V(-14,-12,-20,14,16,16);beast(t,0,0,3,.72,{k:'dragon'});for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(c&&z<12){if(c>>24&1)put0(b,x,y+17,z-20,'#8ae0ff',1);else raw(b,x,y+17,z-20,c);}}}
  const w=V(8,22,-24,26,42,-12),wc=[17,31,-17];for(let x=-8;x<=8;x++)for(let y=-8;y<=8;y++){const q=Math.hypot(x,y),a=Math.atan2(y,x);if(q>8.2)continue;const rim=q>6,sp=Math.abs(sn(a*3))*q<1.2;if(!rim&&!sp&&q>2.2)continue;for(let z=-1;z<=1;z++)put(w,wc[0]+x,wc[1]+y,wc[2]+z,rim?(Math.floor(a*3+20)%2?'#d8442c':'#a82a1a'):q<2.2?gold:iron);}pipe(b,[12,31,-8],[17,31,-16],1.2,IR[4]);
  const bm=V(-22,56,-4,22,72,4);for(let x=-18;x<=18;x++)for(let y=-1-(Math.abs(x)<8?1:0);y<=1+(Math.abs(x)<8?1:0);y++)for(let z=-1;z<=1;z++)put(bm,x,64+y,z,Math.abs(y)>0&&Math.abs(x)%6===0?OG[4]:Math.abs(x)>15?gold:iron);el(bm,0,64,0,3,3,2.4,gold);for(const s of [-1,1])pipe(b,[s*3,54,0],[0,63,0],1.1,iron);
  const rd=V(-20,40,-3,-14,66,3);pipe(rd,[-17,44,0],[-17,63,0],.9,'#b8b2bc');el(rd,-17,44,0,2.6,3,2.6,gold);
  const J=[0,1,2].map(f=>{const v=V(-9,-3,-62,9,18,-26);for(let k=0;k<50;k++){const t=k/49,z=-29-t*28,y=13-t*t*13,r=2.2+t*2.6+sn(k*.8+f*2.1)*.6;for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++)if(i*i+j*j<=r*r)put(v,i,y+j,z,(k+f*3+i)%5===0?'#ffffff':(k+f*2+j)%3?'#7adcff':'#38a4e4',1);}for(let i=0;i<16;i++){const a=i*2.4+f,q=4+(i+f*2)%6;put(v,cs(a)*q,hx(i,f)%6,-57+sn(a)*q*.7,'#e8fbff',1);}return P('j'+f,v);});
  // layers: hoops with bolts, a riveted hatch, a gauge glass in a frame, a ladder; pipes, valve and a pump hose
  for(const y of [28,38,48])for(let k=0;k<16;k++){const a=k*PI/8+.1,r0=y===38?15.2:14.6;put(b,cs(a)*r0,y,sn(a)*r0,OG[4]);}
  for(let y=1;y<=52;y++){for(const z of [-3,3])put(b,-17,y,z,y%5===0?ST2[4]:ST2[2]);if(y%4===2)for(let z=-2;z<=2;z++)put(b,-17,y,z,ST2[3]);}for(const y of [30,46])for(const z of [-3,3])for(const x of [-16,-15])put(b,x,y,z,FE[3]);
  slab(b,'x',15,1,-5,31,5,42,{m:FE,r:3,cut:2,th:2});slab(b,'x',16,1,-3,34,3,39,{m:AU,cut:1});for(let i=-2;i<=2;i++)put(b,17,36,i,Math.abs(i)===2?OG[4]:OG[1]);
  for(let y=4;y<=30;y++)put(b,9,y,12,y%7===0?AU[3]:CU_[y&1?3:2]),put(b,10,y,12,CU_[1]);for(let x=2;x<=9;x++)put(b,x,4,12,CU_[3]);gauge(b,-7,40,-15,2);
  // the floor below: planks between the legs, a tub with water, buckets, a coil of hose
  for(let x=-11;x<=11;x++)for(let z=-11;z<=11;z++){if(Math.abs(x)>9&&Math.abs(z)>9)continue;put(b,x,0,z,(x+12)%4===0?WD_[0]:hx(x>>2,z>>3)%3===0?WD_[2]:WD_[3]);}barrel(b,0,1,5,5,6,{open:'#6ad0f4',glow:1});barrel(b,-8,1,4,2,4,{open:'#5ac0e8'});rope(b,5,1,-5,3);for(let k=0;k<4;k++)put(b,1+k,1+k,-5,'#9a7a48');tool(b,'hammer',[-7,1,-6],[-2,1,-8],[0,0,1]);crate(b,-8,1,8,5,4,4);
  for(const [x,z] of [[-5,-9],[-3,-10],[2,-9],[7,2],[-10,-2]])put(b,x,1,z,'#8ad8f0');
  // moss on the wet side
  for(let k=0;k<26;k++){const a=2.2+(hx(k,3)%140)/100,y=24+hx(k,5)%5,q=y<27?11+(y-24):13.9;for(let j=0;j<=hx(k,7)%3;j++)put(b,cs(a)*q,y-j,sn(a)*q,['#3f7a4a','#5a9a55','#2e5c3c'][k%3]);}
  const bk=(()=>{const v=V(10,30,-2,24,66,12);line(v,[17,62,4],[17,46,4],(i)=>i&1?'#c8a870':'#9a7a48');barrel(v,17,39,4,2,5,{open:'#6ad0f4',glow:1});for(let a=0;a<=10;a++)put(v,17+cs(a*PI/10)*3,43+sn(a*PI/10)*3,4,ST2[3]);return P('bk',v,[17,63,4]);})(),nd=P('nd',needle(-7,40,-15,1),[-7,40,-16]);for(let z=0;z<=4;z++)put(b,17,63,z,FE[3]);for(let x=2;x<=17;x++)put(b,x,63,0,FE[x&1?3:2]);
  LI(b);LI(bm);LI(w);
  mk('e_water','Serpent water tower',74,[P('b',b,NO,-1,SM),P('w',w,wc,-1,SM),P('m',bm,[0,64,0]),P('r',rd),...J,bk,nd],'strike it: the serpent spits water over the lava and turns it to stone for a short time',[[0,36,-18,'#7adcff',40,0]],['Play'],'Puzzles & switches');}yield;
 /* cooled lava: broken columns of basalt with steam cracks; just before they melt the cracks glow */
 {const S=[[-5,-5],[1,-7],[7,-4],[-8,1],[-1,-1],[5,2],[-4,7],[2,7],[8,7]],mkS=h=>{const v=V(-11,-7,-11,11,3,11);for(let x=-10;x<=10;x++)for(let z=-10;z<=10;z++){let a=9e9,b=9e9,k=0;S.forEach(([p,q],i)=>{const d=Math.hypot(x-p,z-q);if(d<a){b=a;a=d;k=i;}else if(d<b)b=d;});if(a>5.4)continue;const cr=b-a<1.1,top=cr?-1:[0,0,1,0,1,0,0,1,0][k]-(a>4.6?1:0);for(let y=-6;y<=Math.min(0,top);y++)put(v,x,y,z,y<-3?[HOT[y<-5?3:4],1]:y===Math.min(0,top)?(cr?(h?[HOT[h>1?1:3],1]:'#100e14'):hx(x,z,2)%19===0?'#8a8494':b-a<2.1||a>4.4?'#6e6878':(k&1)?'#4c4654':'#433d4b'):y===top-1?'#38323f':'#221e28');}for(const [x,z] of [[-6,3],[4,-5],[6,4],[-2,-7],[-7,-3]]){put(v,x,1,z,'#5e5868');put(v,x+1,1,z,'#38323f');}return v;};
  const Z=[0,1,2].map(f=>{const v=V(-12,0,-12,12,18,12);S.forEach(([x,z],i)=>{const q=((f/3+i*.29)%1);if(i%2)el(v,x+sn(q*5+i)*1.5,1+q*13,z,1+q*1.5,1+q,1+q*1.5,q<.5?'#f4f8fb':'#cdd6df');});return P('s'+f,v);});
  mk('e_crust','Cooled lava',8,[P('a',mkS(0),NO,-1,SM),P('b',mkS(1),NO,-1,SM),P('c',mkS(2),NO,-1,SM),...Z],'carries you for a few seconds, then it glows and melts again',[],['Play'],'Platforms');}yield;
 /* the great furnace: the head of a dwarven king out of iron, the fire burns in his mouth, the horns of his helmet are chimneys, bellows breathe on both sides */
 {const b=V(-40,0,-24,40,88,24);for(let x=-26;x<=26;x++)for(let z=-16;z<=18;z++)for(let y=0;y<=5;y++){const q=Math.abs(x)*.6+Math.abs(z-1);if(q>24-(y>2?2:0))continue;put(b,x,y,z,y===5||y===2?gold:y<2?dark:iron);}
  el(b,0,30,2,20,27,15,iron,0,(x,y,z)=>y>5);// skull
  const mouth=(x,y,z)=>z<-2&&y>=8&&y<=26&&Math.abs(x)<=9-Math.max(0,y-20)*1.1;
  for(let z=-20;z<=6;z++)for(let y=8;y<=26;y++)for(let x=-10;x<=10;x++)if(mouth(x,y,z))put(b,x,y,z,null);for(let y=8;y<=27;y++)for(let x=-10;x<=10;x++)if(Math.abs(x)<=9.6)put(b,x,y,-1,(x+y)%2?CO[0]:CO[2]);
  for(const s of [-1,1]){// brow, eyes, cheeks, moustache, beard plates
   for(let k=0;k<14;k++)el(b,s*(2+k),43+k*.42-(k>10?(k-10)*.6:0),-13.4+k*.3,2,2.2,2.6,gold);el(b,s*8,38,-13,4,2.6,2,CO[0]);el(b,s*13,31,-8,5,5,6,iron);
   for(let k=0;k<20;k++){const t=k/19;el(b,s*(3+t*15),30-t*t*16,-14+t*4,3-t*1.4,2.8-t*1.2,2.4,(x,y,z)=>(x+y)%5===0?OG[1]:gold(x,y,z));}
   for(let j=0;j<4;j++)for(let k=0;k<22-j*3;k++){const x=s*(11+j*3.4),y=24-j*1.5-k;if(y<4)continue;for(let a=-1;a<=1;a++)put(b,x+a,y,-13+j*2.2,a?iron:k%5===0?OG[4]:OG[2]);put(b,x,y,-14+j*2.2,k%5===0?OG[4]:null);}
   horn(b,[s*17,44,2],[s*33,46,2],[s*30,74,2],5,3.4,(x,y,z,t)=>Math.floor(t*9)%2?gold(x,y,z):iron(x,y,z));el(b,s*30,75,2,4.8,1.8,4.8,gold);el(b,s*30,76.4,2,2.6,1.2,2.6,IR[0]);}
  for(let k=0;k<9;k++)el(b,0,40-k*1.3,-15-Math.min(k,5)*.7,2.6+k*.16,1.8,2.4,iron);el(b,0,29.5,-18,4,2.6,3,iron);// nose
  // helmet: ribs, a band of runes, a crest of cogs
  for(let x=-21;x<=21;x++)for(let z=-15;z<=18;z++){const q=Math.hypot(x/20.6,(z-2)/15.6);if(q>.9&&q<1.04)for(let y=45;y<=50;y++)put(b,x,y,z,y===45||y===50?gold:dark);}for(let k=-3;k<=3;k++)rune(b,k*5,46,R(-13.2+Math.abs(k)*Math.abs(k)*.55)-1,k+6,'z',HOT[2],1);
  for(let a=-1.2;a<=1.21;a+=.08)for(const w of [-1,0,1])put(b,w,30+cs(a)*28,2+sn(a)*16,w?OG[1]:gold);
  const eye=[0,1].map(on=>{const v=V(-14,34,-20,14,43,-8);for(const s of [-1,1]){el(v,s*8,38,-14,2.8,1.9,1.4,on?[HOT[1],1]:'#3a2018',0);if(on)el(v,s*8,38,-15.2,1,1.2,.8,[HOT[0],1]);}return P('e'+on,v);});
  const cg=V(-14,50,-14,14,78,-4);cog(cg,'z',[0,61,-7],8,10,1,{s:3,t:2.4});
  const bl=[-1,1].map((s,i)=>{const v=V(s*36-8,4,-10,s*36+8,34,14);for(let y=6;y<=30;y++){const f=(y%5)/5,r=6.4+(f<.5?f:1-f)*3;for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const q=Math.max(Math.abs(x),Math.abs(z));if(q<=r-2&&q>r-4.4)put(v,s*36+x*.8,y,2+z,y%5===0?'#8a5a34':'#5a3420');}}for(const y of [5,31])for(let x=-6;x<=6;x++)for(let z=-7;z<=7;z++)put(v,s*36+x,y,2+z,gold);return P('b'+i,v,[s*36,5,2]);});
  for(const s of [-1,1])horn(b,[s*30,7,2],[s*24,10,0],[s*17,13,-2],2.4,2,(x,y,z)=>hx(x,y,z)%7===0?RU[1]:goldD(x,y,z));
  const F=[0,1,2,3,4,5].map(f=>{const v=V(-13,6,-26,13,44,2);flames(v,f,6,[[-7,8,-6,.6],[-4,8,-9,.95],[0,8,-8,1.15],[4,8,-9,.9],[7,8,-6,.65],[-2,8,-4,1],[2,8,-5,1]],17,2.6,-.28);return P('f'+f,v);}),glow=V(-11,7,-4,11,27,-1);for(let y=8;y<=26;y++)for(let x=-9;x<=9;x++)if(Math.abs(x)<=9-Math.max(0,y-20)*1.1)put(glow,x,y,-2,[y<14?HOT[1]:y<19?HOT[2]:y<24?HOT[3]:HOT[4],1]);
  const Sm=[0,1,2,3].map(f=>{const v=V(-44,74,-14,44,122,18);for(const s of [-1,1]){smoke(v,f,4,s*30,80,2,34,4.6);flames(v,f,4,[[s*30,77,2,1]],11,2);}return P('s'+f,v);});coal(b,-22,-14,6,-15,-9,18,3);coal(b,14,22,6,-15,-9,18,3);
  // layers: plates of the helmet, cheek guards, a riveted collar, bars before the fire
  for(const s of [-1,1]){for(let k=0;k<3;k++){const u=s*(4+k*5);slab(b,'z',-15+k*2,-1,Math.min(u,u+s*4),52-k,Math.max(u,u+s*4),57-k*2,{m:FE,r:2,cut:1,th:4});}
   slab(b,'x',s*21,s,-6,22,8,33,{m:FE,r:4,cut:3,th:2});slab(b,'x',s*22,s,-3,25,5,30,{m:AU,cut:2});for(let k=0;k<3;k++)put(b,s*23,27,-1+k*2,HOT[2],1);
   // damper: chain from the chimney to a ring at the side; valve pipes
   chain(b,s*27,58,-4,7);for(let a=0;a<12;a++)put(b,s*27,35+cs(a*PI/6)*2,-4+sn(a*PI/6)*2,AU[3]);line(b,[s*27,59,-4],[s*30,61,0],FE[3]);
   for(let y=6;y<=22;y++)put(b,s*22,y,-10,y%6===0?AU[3]:CU_[y&1?3:2]);for(let x=17;x<=22;x++)put(b,s*x,23,-10,CU_[3]);gauge(b,s*22,15,-13);bx(b,s*22,15,-12,s*22,15,-11,FE[2]);
   for(let k=0;k<5;k++){const a=k*1.26;for(const y of [52,62,71])put(b,s*(31+(y>60?.4:0))+cs(a)*(y>60?3.8:4.2),y,2+sn(a)*(y>60?3.8:4.2),OG[4]);}}
  // hearth: step with a grate, ash tray, sparks; left and right what the smiths left behind
  bx(b,-12,5,-20,12,6,-15,(x,y,z)=>y===6?(z===-20?FE[4]:(x+12)%3===0?[HOT[4],1]:FE[2]):FE[1]);slab(b,'z',-21,-1,-12,2,12,6,{m:AU,r:4,cut:1});for(let x=-8;x<=8;x+=4)for(let y=7;y<=9;y++)put(b,x,y,-19,y===9?AU[3]:FE[3]);
  bx(b,-34,0,-22,-20,1,-12,(x,y,z)=>y?FE[x%4===0?1:3]:FE[1]);anvil(b,-28,2,-18);tool(b,'hammer',[-34,7,-18],[-28,7,-18],[0,0,1]);barrel(b,-22,2,-20,3,7,{open:'#3a88b0',glow:0});tool(b,'tongs',[-22,14,-20],[-21,6,-20]);bars(b,-35,2,-14,3,ST2);
  heap(b,28,0,-16,6,CO,5);tool(b,'shovel',[33,14,-19],[29,6,-17]);crate(b,19,0,-23,7,5,6,['#17151a','#302c35','#232027']);sack(b,35,0,-10);
  bl.forEach((q,i)=>{const s=i?1:-1,v=q.v;for(let y=6;y<=30;y+=5)for(const x of [-5,5])put(v,s*36+x,y,-4,OG[4]);for(const x of [-6,6])for(let y=5;y<=31;y++)if(y%5<2)put(v,s*36+x,y,-5,AU[2]);for(let x=-4;x<=4;x+=4)for(let z=-3;z<=7;z+=5)put(v,s*36+x,32,z,OG[4]);bx(v,s*36-2,32,1,s*36+2,33,3,WD_[3]);LI(v);});
  const nd=[-1,1].map((s,i)=>P('n'+(i?'e':'w'),needle(s*22,15,-13),[s*22,15,-14])),g2=(()=>{const v=V(5,60,-14,26,82,-4);cog(v,'z',[14,69,-7],3.4,5,1,{s:1,t:2,sw:1});bx(v,13,52,-6,15,69,-4,FE[2]);put(v,14,69,-8,AU[4]);return P('h',LI(v),[14,69,-7]);})();LI(b);LI(cg);
  mk('e_furnace','Great furnace',92,[P('b',b,NO,-1,SM),...eye,P('g',cg,[0,61,-7]),...bl,P('w',glow),...F,...Sm,...nd,g2],'the head of a dwarven king. Three of them stand beside the road, each with its guards; when all burn, the great lift wakes up',[[0,16,-18,'#ff8a2a',130,0]],['Cold','Burning'],'Props');}yield;
 /* forge hammer: an iron ram pounds between two pillars, big cogs haul it up */
 {const f=V(-34,0,-12,34,70,12);for(const s of [-1,1]){bx(f,s*20-3,0,-5,s*20+3,54,5,(x,y,z)=>y%13<2?gold(x,y,z):Math.abs(x-s*20)===3&&Math.abs(z)===5?OG[2]:iron(x,y,z));for(let y=0;y<=4;y++)for(let x=-6;x<=6;x++)for(let z=-8;z<=8;z++)put(f,s*20+x,y,z,y===4?gold:iron);for(let k=0;k<4;k++)rune(f,s*20,7+k*12,-6,k+(s>0?2:0),'z',HOT[3],1);horn(f,[s*22,54,0],[s*34,58,0],[s*30,70,-4],3.2,.8,ringHorn);}
  bx(f,-22,53,-6,22,60,6,(x,y,z)=>y===53||y===60||Math.abs(z)===6&&x%8===0?gold(x,y,z):iron(x,y,z));for(let k=0;k<5;k++)rune(f,-12+k*6,55,-7,k,'z',OG[4]);el(f,0,62,0,7,5,6,iron);el(f,0,66,0,3,2.4,3,gold);
  const h=V(-22,0,-28,22,56,14);bx(h,-11,3,-8,11,15,8,(x,y,z)=>y===15||y===6||Math.abs(x)===11&&Math.abs(z)===8?gold(x,y,z):iron(x,y,z));for(let y=0;y<3;y++)for(let x=-11;x<=11;x++)for(let z=-8;z<=8;z++)put(h,x,y,z,[hx(x>>1,z>>1,y)%4===0?HOT[0]:y<1?HOT[1]:y<2?HOT[2]:HOT[3],1]);{const t=V(-22,-14,-20,22,20,14);beast(t,0,0,4,1.05,{k:'ram'});for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(c&&z<8&&y+10>2)raw(h,x,y+10,z-14,c);}}
  bx(h,-3,16,-3,3,54,3,(x,y,z)=>Math.abs(x)===3&&Math.abs(z)===3?null:z===-3&&(y%4<2)?OG[3]:y%9===0?gold(x,y,z):iron(x,y,z));
  const G=[-1,1].map((s,i)=>{const v=V(s*11-10,36,-12,s*11+10,58,-5);cog(v,'z',[s*10,46,-8],6,9,1,{s:2,t:2});return P('g'+i,v,[s*10,46,-8]);}),St=[0,1,2].map(k=>{const v=V(-30,0,-20,30,20,20);for(let i=0;i<10;i++){const a=i*.63,q=13+k*5;el(v,cs(a)*q,2+k*2.5,sn(a)*q*.8,3.4-k*.6,2.6,3,k?'#cfc8cc':'#ffffff');if(i%2)put(v,cs(a)*(q+4),4+k*4,sn(a)*(q+4)*.8,HOT[k+1],1);}return P('s'+k,v);});
  // layers: guide rails, plates and rune fields sunk into the pillars, bolts, lamps, a hoist with its chain
  for(const s of [-1,1]){const u=s*20;bx(f,s*16,5,-2,s*16,52,2,(x,y,z)=>Math.abs(z)===2?ST2[y%8===0?4:2]:FE[0]);for(let k=0;k<4;k++){const y=6+k*12;slab(f,'x',s*23+s,s,-4,y,4,y+8,{m:FE,r:3,cut:1});slab(f,'x',s*25,s,-2,y+2,2,y+6,{m:AU,cut:1});for(const y2 of [y-1,y+9])for(const x of [-2,2])put(f,u+x,y2,-6,OG[4]);}
   for(let k=0;k<4;k++)slab(f,'z',-9,-1,u-5+k*3,0,u-4+k*3,3,{m:AU});tube(f,'y',5,34,s*26,6,1.6,{m:CU_,b:8});line(f,[s*26,35,6],[s*23,40,4],CU_[3]);
   line(f,[s*20,50,-6],[s*20,51,-10],FE[3]);lantern(f,s*20,50,-10);}
  slab(f,'z',-7,-1,-20,53,-15,60,{m:AU,r:2});slab(f,'z',-7,-1,15,53,20,60,{m:AU,r:2});for(let k=0;k<9;k++)put(f,-16+k*4,60,-7,OG[4]);
  slab(h,'z',-9,-1,-11,4,-6,14,{m:FE,r:3,cut:1});slab(h,'z',-9,-1,6,4,11,14,{m:FE,r:3,cut:1});for(const s of [-1,1]){slab(h,'x',s*12,s,-6,5,6,14,{m:FE,r:3,cut:2});slab(h,'x',s*13,s,-3,7,3,12,{m:AU,cut:1});bx(h,s*13,16,-2,s*15,20,2,(x,y,z)=>y===20?ST2[4]:ST2[1]);bx(h,s*12,15,-2,s*13,16,2,FE[2]);}
  // beside the pillars: ingots waiting, finished swords in a tub, tools, sparks of slag
  bars(f,24,0,-11,3,[...AU]);barrel(f,29,0,2,3,7,{open:'#3a88b0'});for(const [x,z] of [[28,1],[30,3],[29,0]]){line(f,[x,7,z],[x+(z&1?1:-1),14,z],ST2[4]);bx(f,x-1,14,z,x+1,14,z,AU[2]);put(f,x,15,z,WD_[3]);}tool(f,'tongs',[-31,0,-9],[-27,8,-7]);anvil(f,-29,0,3);heap(f,-28,0,-5,3,CO,3);tool(f,'hammer',[-33,5,1],[-28,5,3],[0,0,1]);
  const fl=[-1,1].map((s,i)=>{const v=V(s*28-5,38,-2,s*28+5,50,3);cog(v,'z',[s*28,44,0],3.2,6,1,{s:2,t:1.6,sw:1});return P('w'+i,LI(v),[s*28,44,0]);});for(const s of [-1,1])bx(f,s*23,43,0,s*27,45,0,FE[3]);LI(f);LI(h);G.forEach(q=>q.v&&LI(q.v));
  mk('e_hammer','Ram hammer',70,[P('f',f,NO,-1,SM),P('h',h,NO,-1,SM),...G,...St,...fl],'pounds in rhythm, red marks show where',[[0,2,-4,'#ff8a2a',40,1]],['Play'],'Props');}yield;
 /* burning rock with a tail of fire */
 {const v=V(-8,-1,-8,8,14,8);for(let x=-7;x<=7;x++)for(let y=0;y<=13;y++)for(let z=-7;z<=7;z++){const q=Math.hypot(x,(y-6.5)*1.05,z)+(hx(x>>2,y>>2,z>>2)%4)*.7;if(q>7)continue;const cr=Math.abs(nz(x*2.6,y*2.6,z*2.6))<.3;put(v,x,y,z,cr?[q>5.8?HOT[2]:HOT[1],1]:'#443840');}for(let k=0;k<9;k++){const a=k*2.4,y=2+hx(k,3)%9,q=Math.sqrt(Math.max(4,42-(y-6.5)**2));el(v,cs(a)*q,y,sn(a)*q,2,1.4,2,'#443840');}relief(v,[['#443840',['#1d161b','#30272d','#443840','#5e4e56','#847078']]]);const F=[0,1,2,3].map(f=>{const w=V(-9,4,-9,9,34,9);flames(w,f,4,[[-4,8,-2,.8],[0,9,0,1.2],[4,8,2,.8],[1,8,-5,.7],[-2,8,5,.8]],15,2.4);return P('f'+f,w,[0,6,0]);});
  mk('e_rock','Burning rock',14,[P('r',v,[0,6,0]),...F],'falls during an eruption, with a tail of fire',[[0,6,0,'#ff7a2a',34,0]],['Still','Fall'],'Props');}yield;
 /* drifting plate: a shield of iron and gold, the lava glows through its star */
 {const v=V(-10,-9,-10,16,1,16);for(let x=-9;x<=15;x++)for(let z=-9;z<=15;z++){const a=x-3,b=z-3,r=Math.max(Math.abs(a),Math.abs(b),(Math.abs(a)+Math.abs(b))*.74);if(r>11.6)continue;const q=Math.hypot(a,b),an=Math.atan2(b,a),st=Math.abs(sn(an*2))*q<1.1&&q>3&&q<9,rg=Math.abs(q-9.4)<.7;for(let y=-6;y<=0;y++){if(y<-3&&r>9+(y+6)*.8)continue;put(v,x,y,z,y===-6?[HOT[3],1]:y<-3?RU[hx(x,z,y)%2]:y===0?(r>10.4?(Math.floor(an*6+20)%2?OG[3]:OG[2]):st?[HOT[2],1]:rg||q<2.6?gold:Math.abs(Math.abs(a)-Math.abs(b))<.6?IR[0]:iron):r>10.4?OG[1]:dark);}}for(const [x,z] of [[-5,-5],[11,-5],[-5,11],[11,11]])el(v,x,0,z,1.6,.9,1.6,OG[4]);
  for(let k=0;k<8;k++){const a=k*PI/4+PI/8;for(const o of [-.09,.09])put(v,3+cs(a+o)*10.6,1,3+sn(a+o)*10.6,OG[4]);}for(const [a,b] of [[-3,-3],[9,-3],[-3,9],[9,9]]){const n=Math.sign(a-3),m=Math.sign(b-3);for(let k=0;k<3;k++)for(let j=0;j<3;j++)if(k+j<4)put(v,a+n*k-n,0,b+m*j-m,null),put(v,a+n*k-n,-1,b+m*j-m,(k+j)&1?FE[4]:FE[1]);}
  for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){const q=Math.hypot(a,b),st=Math.abs(sn(Math.atan2(b,a)*2))*q;if(q<3.4||q>8.5||st<1.9||Math.abs(Math.abs(a)-Math.abs(b))<1.2)continue;put(v,3+a,0,3+b,null);put(v,3+a,-1,3+b,(a&1)&&(b&1)?FE[4]:FE[2]);}
  for(let k=0;k<4;k++){put(v,13+k*.6,-1-k,3+(k&1),k&1?IR[5]:IR[3]);}LI(v);
  reg('mplat_ember',model('Iron plate','plat',6,[P('c',v,NO,-1,SM)],{cat:'Platforms',info:'Emberforge Depths · a shield of the old smiths that drifts across the lava',anims:['Idle'],lights:[[3,-5,3,'#ff7a2a',30,0]]}));}yield;
 /* the portal home: two basalt pillars with lava in the seams, a bull of iron looks down from the arch */
 {const f=V(-24,-2,-14,24,46,12);for(const s of [-1,1])for(let k=0;k<5;k++){const a=k*1.26,cx=s*13+cs(a)*3.6,cz=sn(a)*3.6,H=[26,30,24,28,22][k];for(let y=0;y<=H;y++)for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){if(Math.max(Math.abs(x)*.87+Math.abs(z)*.5,Math.abs(z))>2.7)continue;const lv=(y+k*4)%11===0;put(f,cx+x,y,cz+z,lv?[HOT[3],1]:y===H?'#5e5868':hx(x+k,y>>2,z)%4===0?'#221f27':'#38333e');}}
  for(let a=0;a<=30;a++){const w=a/30*PI,x=cs(w)*13,y=26+sn(w)*9;el(f,x,y,0,2.6,2.6,3.4,a%5===0?gold:iron);}{const t=V(-20,-14,-18,20,22,14);beast(t,0,0,3,.7,{k:'bull'});for(let z=t.z0;z<t.z0+t.d;z++)for(let y=t.y0;y<t.y0+t.h;y++)for(let x=t.x0;x<t.x0+t.w;x++){const c=get(t,x,y,z);if(c){raw(f,x,y+36,Math.max(z,-13),c);if(z<1)raw(f,x,y+36,Math.min(-z,11),c);};}}
  const VC=['#ff8a22','#ffd060','#c83a0c','#ffffff','#e4500f'],W=[0,1,2].map(q=>{const v=V(-10,1,-1,10,33,1);for(let y=1;y<=32;y++)for(let x=-7;x<=7;x++){if(Math.hypot(x/8.6,Math.max(0,y-24)/9)>1)continue;const rr=Math.hypot(x,(y-14)*.75),an=Math.atan2(y-14,x),w=sn(an*2+rr*.55-q*2.1),n=hx(x+q*31,y,q)%100;put(v,x,y,0,n<4?VC[3]:w>.55?VC[1]:w>0?VC[0]:w>-.5?VC[4]:VC[2],1);}return P('v'+q,v,[0,14,0]);});
  // layers: plinths, iron rings with bolts round the columns, voussoirs on the arch, chains with lanterns, offerings at the foot
  for(const s of [-1,1]){bx(f,s*13-7,0,-7,s*13+7,1,7,(x,y,z)=>Math.abs(Math.abs(x)-13)+Math.abs(z)>11?null:y?gold:iron);for(const y of [9,20])for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const q=Math.hypot(x,z);if(q>5.4&&q<7)for(let k=0;k<3;k++)put(f,s*13+x,y+k,z,k===1?iron:gold);}for(let k=0;k<8;k++)for(const y of [10,21])put(f,s*13+cs(k*PI/4)*7.2,y,sn(k*PI/4)*7.2,OG[4]);
   line(f,[s*20,23,0],[s*22,24,-1],FE[3]);lantern(f,s*21,23,-1);sack(f,s*18,2,-9);}
  for(let a=1;a<=9;a++){const w=a/10*PI;if(a===5)continue;bx(f,R(cs(w)*13)-1,R(26+sn(w)*9)+2,-4,R(cs(w)*13)+1,R(26+sn(w)*9)+4,4,(x,y,z)=>Math.abs(z)===4?gold:iron);}tool(f,'hammer',[-20,2,-9],[-14,2,-10],[0,0,1]);bars(f,9,2,-12,3,AU);LI(f);
  reg('portal7',model('Forge portal','portal',42,[P('frame',f,NO,-1,SM),P('dec',V(-1,0,-1,1,1,1)),...W],{cat:'Blocks',info:'Rises from the ground when the Forge Colossus is beaten',lights:[[0,14,0,'#ff9a3a',90,0]]}));}yield;
 /* steam vent: an open iron mouth in the floor */
 {const Q=[];for(let f=0;f<6;f++){const v=V(-14,0,-14,14,54,14);smoke(v,f,6,0,3,0,46,5,['#ffffff','#e2eaf2','#bfcbd8']);for(let y=2;y<16;y++)for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<6&&(y+f+a)%3)put(v,a,y,b,'#ffffff');Q.push(P('q'+f,v));}
  const v=V(-13,0,-13,13,8,13);for(let x=-11;x<=11;x++)for(let z=-11;z<=11;z++){const q=Math.hypot(x,z),a=Math.atan2(z,x);if(q>11.4)continue;put(v,x,0,z,q>8?(Math.floor(a*5+20)%2?gold:goldD):x%3===0?IR[4]:[HOT[5],hx(x,z)%2]);if(q>8)put(v,x,1,z,q>10?iron:gold);}for(let k=0;k<12;k++){const a=k*PI/6;for(let y=0;y<5;y++){const q=9.4-y*.9;el(v,cs(a)*q,1.5+y,sn(a)*q,1.4-y*.24,.8,1.4-y*.24,y>2?'#ffffff':'#e6d8b4');}}
  // layers: a flange with bolts under the lip, teeth in sockets, two copper feeds with a valve
  for(let x=-13;x<=13;x++)for(let z=-13;z<=13;z++){const q=Math.hypot(x,z),a=Math.atan2(z,x);if(q>11.2&&q<=13.2)put(v,x,0,z,FE[2]);if(q>10.4&&q<11.6&&Math.floor(a*6/PI*2+24)%2)put(v,x,2,z,gold);}for(let k=0;k<12;k++){const a=k*PI/6+.26;put(v,cs(a)*12.2,1,sn(a)*12.2,OG[4]);}
  for(let k=0;k<5;k++){put(v,8+k,2,-9+k*.2,CU_[3]);put(v,-8-k,2,9,CU_[2]);}LI(v);const vw=P('va',vwheel('z',11,5,-9,2),[11,5,-9]);bx(v,11,1,-9,11,3,-9,AU[2]);
  mk('e_vent','Steam maw',50,[P('b',v,NO,-1,SM),...Q,vw],'an iron mouth in the floor. It whistles, then throws a jet of steam into the air',[],['Play'],'Traps & machines');}yield;
};
/* ---------- movement ---------- */
window.DEP_POSE=(I,S,t,a,m)=>{const id=m.id;if(m.kind!=='dep')return false;const on=(n,k)=>S(n,NO,NO,k?ON:OF),pic=(n,c,f,k=1)=>{const q=Math.floor(t*f)%c;for(let i=0;i<c;i++)on(n+i,k&&i===q);},V0=!I.ig;
 if(id==='e_wagon'){const w=I.ws??t*7,r=I.ig&&a!=='Ride'?0:a==='Still'?0:1,up=V0&&document.documentElement.dataset.app==='viewer'?17:0;S('w0',[w,0,0]);S('w1',[w,0,0]);const cy=-sn(w)*4,cz=cs(w)*4;for(const q of [0,1]){S('cr'+q,NO,[0,cy,cz]);S('pi'+q,NO,[0,0,cz]);}/* rods follow the pin of the wheels */
  S('lid',[-Math.max(0,sn(t*13))*.55*r-(r?.1:0),0,0]);S('va',[t*.5*r,0,0]);S('nd',[0,0,.5+sn(t*3.1)*.25*r+sn(t*23)*.08*r]);S('hk',[(.25+sn(t*3.7)*.2)*r,0,sn(t*2.9)*.15*r]);S('bu',[sn(t*4.6)*.28*r,0,sn(t*3.3)*.12*r]);S('root',[sn(t*9)*.007*r,0,sn(t*5.3)*.009*r],[0,up+Math.abs(sn(t*11))*.3*r,0]);for(let i=0;i<2;i++)S('l'+i,[(sn(t*4.2+i)*.3+.1)*r,0,sn(t*3.1+i*2)*.24*r]);pic('s',4,7,r);pic('n',3,5,r&&t%2.4<.9);return true;}
 if(id==='e_track'||id==='e_rail'||id.startsWith('e_bed')){S('root',[I.rx||0,0,0],[0,id==='e_track'?30:0,0]);return true;}
 if(id==='e_lift'){const g=I.ig?I.lit:a!=='Cold',v=I.ig?I.mv||0:g?1:0,up=V0?14:0;on('u0',!g);on('u1',g);pic('f',4,10,g);const ga=t*(g?.5+v*1.4:0);S('g',[0,ga,0]);for(let k=0;k<4;k++)S('k'+k,[0,-ga*14/8+.2,0]);S('lv',[0,0,g?-.6+sn(t*9)*.02*v:.6]);S('nd',[0,0,g?-1+sn(t*5)*.2:1.4]);S('root',[sn(t*1.3)*.005*v,0,sn(t*1.7+1)*.005*v],[0,up,0]);for(let k=0;k<8;k++)S('c'+k,[sn(t*2+k)*.004*v,0,cs(t*1.7+k)*.004*v],[0,-((t*(v?8:0))%16),0]);return true;}
 if(id==='e_gearv'){const q=I.ig?I.q:(a==='Right'?0:Math.floor(t/1.1)+ez((t%1.1)/.28)),ok=I.ig?I.ok:Math.round(q)%4===0,mv=I.ig?Math.abs((I.a0??q)-q)>.001:a!=='Right'&&t%1.1<.3;I.a0=q;S('g',[0,0,-q*PI/2+(mv?0:sn(t*1.7)*.012)]);S('p0',[0,0,q*PI/2*12/7+.2]);S('p1',[0,0,q*PI/2*12/7+.2]);for(let i=0;i<2;i++)S('r'+i,NO,[0,Math.abs(sn(q*PI/2+i*PI/2))*7,0]);S('nd',[0,0,ok?-1.3:.9+sn(t*4)*.15+(mv?sn(t*50)*.3:0)]);S('va',[0,0,q*PI]);on('l0',!ok);on('l1',ok);pic('s',3,8,mv||t%3.7<.5);return true;}
 if(id==='e_sgate'){const c=t%5,k=I.ig?I.open||0:c<1.4?0:c<3?ez((c-1.4)/1.6):c<4.2?1:1-ez((c-4.2)/.5),w=k>0&&k<1;S('d',NO,[w?sn(t*70)*.3:0,k*42,0]);const g=I.ig?k*9+t*.25:t*.25+k*9;S('g0',[0,0,g]);S('g1',[0,0,-g]);for(let i=0;i<2;i++)S('p'+i,NO,[0,(sn(t*(w?9:2.2)+i*PI)*.5+.5)*7,0]);S('nw',[0,0,1-k*2+sn(t*3)*.15+(w?sn(t*40)*.2:0)]);S('ne',[0,0,1-k*2+sn(t*3.7)*.15]);S('v0',[0,0,k*7]);S('v1',[0,0,-k*7]);pic('s',4,w?12:5);return true;}
 if(id==='e_water'){const c=t%5,j=I.ig?I.run>0:c>.6&&c<3.6,k=I.ig?I.tw||0:ez((c-.2)/.7)*5+(c>.9?0:0);S('w',[0,0,k]);const b=sn(t*(j?6:1.6))*(j?.2:.09);S('m',[0,0,b]);S('r',NO,[0,-sn(b)*17,0]);S('bk',[sn(t*1.9)*.05,0,sn(t*1.4)*.07],[0,sn(b)*17,0]);S('nd',[0,0,j?-1.2+sn(t*30)*.15:.7+sn(t*2)*.1]);pic('j',3,12,j);return true;}
 if(id==='e_crust'){const c=t%5,k=I.ig?I.k:c<.5?c/.5:c<4.3?1:1-(c-4.3)/.7,h=I.ig?I.hot||0:c<3?0:Math.floor(c*6)%2?1:2;S('root',NO,[h>1?sn(t*60)*.2:0,-8*(1-ez(k))+(V0?7:0),0]);on('a',h===0);on('b',h===1);on('c',h===2);pic('s',3,4,k>.9&&!h);return true;}
 if(id==='e_furnace'){const g=I.lit??(a==='Burning'||a==='Idle'&&false),br=sn(t*(g?3.4:0));on('e0',!g);on('e1',g);on('w',g);pic('f',6,11,g);pic('s',4,8,g);S('g',[0,0,g?t*1.1:0]);S('h',[0,0,g?-t*2.2+.3:.3]);S('nw',[0,0,g?-1+sn(t*6)*.25:1.5]);S('ne',[0,0,g?-.8+sn(t*7+1)*.25:1.5]);for(let i=0;i<2;i++)S('b'+i,NO,NO,[1,g?.8+.2*(i?br:-br):.62,1]);return true;}
 if(id==='e_hammer'){const T=(performance.now()/1000)%3.2,hy=I.hy??(T<1.5?ez(T/1.5)*20:T<2.35?20:T<2.47?20*(1-((T-2.35)/.12)**2):0);S('h',NO,[0,hy,0]);S('g0',[0,0,hy*.18]);S('g1',[0,0,-hy*.18]);S('w0',[0,0,-hy*.34]);S('w1',[0,0,hy*.34]);const L=I.lh??0,hit=L>4&&hy<.6;if(hit)I.ht=t;I.lh=hy;const u=t-(I.ht??-9);for(let k=0;k<3;k++)on('s'+k,u>=k*.09&&u<(k+1)*.09);return true;}
 if(id==='e_rock'){pic('f',4,12);return true;}
 if(id==='e_vent'){const c=t%3,j=I.ig?I.jt>0:c>1.2&&c<2.3;S('va',[0,0,j?t*7:sn(t*2)*.3]);pic('q',6,14,j);return true;}
 return true;};
})();
