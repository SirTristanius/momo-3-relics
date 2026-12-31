/* ---------- tools for the creatures of the Haunted Grove (world 8): drawing with few clean materials, and a real skeleton for the movement ----------
   GKIT(A)   = drawing: materials (letters) get their light in lit(); D = one part, T = a pair (n+'R', n+'L') from one half
   GRIG(m,S) = moving: s() turns a part, rch() puts a hand or foot on a point in space (two bones, knee/elbow bends by itself), flat() sets a part level, w() = where a point of a part is now.
   Hands and feet are placed in space, never by tables of angles. */
(()=>{
const R=Math.round,sn=Math.sin,cs=Math.cos,PI=Math.PI,hx=(a,b,c=0)=>{let h=Math.imul(a|0,374761393)^Math.imul(b|0,668265263)^Math.imul(c|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
// materials: [dark, shade, middle, light, bright edge]
const PAL={W:['#1f181f','#2e252d','#43363f','#5a4851','#7a636a'],S:['#262230','#3b3648','#575168','#7a738c','#aaa3b8'],B:['#6e6454','#948871','#bfb296','#ddd2b8','#fff8e4'],I:['#17141c','#25212c','#3a3544','#544e60','#837c90'],G:['#063236','#0d565a','#189088','#46c8bc','#b8f4ea'],
 A:['#4a3210','#7a5618','#ab7c26','#d6a53c','#f6dc8c'],E:['#1a1420','#261d2c','#352a38','#473a46','#5c4c56'],M:['#2f3a2c','#45543c','#5f724c','#80945e','#a8b87a'],C:['#16131f','#221d30','#322b44','#463d5c','#655a80'],K:['#4c3a26','#6a5236','#8c6f48','#ad8f60','#d2b684'],
 Y:['#7a5a1c','#a8802a','#d0a63c','#ecca62','#fff0a8'],R:['#3c1220','#5c1a2c','#84283c','#ac3e50','#d8707a'],P:['#54606a','#73828a','#97a6aa','#bccac8','#e6f0ea'],L:['#2a1c18','#3e2a22','#5a4030','#7a5a42','#a07e5c'],V:['#2a1840','#42286a','#6a3ab0','#9a68dc','#d0a8ff'],
 X:['#0a1a20','#0f2c34','#16464e','#22686e','#3e9a98'],Z:['#4a3d48','#6e5d69','#96848f','#bba9b0','#e2d5d6']};
const CODE=Object.fromEntries(Object.keys(PAL).map((k,i)=>[k,'#0101'+(i+1).toString(16).padStart(2,'0')])),PH=Object.fromEntries(Object.entries(CODE).map(([k,c])=>[parseInt(c.slice(1),16),PAL[k]]));
const lum=c=>((c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11)/255;
window.GKIT=A=>{const {V,put:put0,part,model,reg}=A;
 const put=(v,x,y,z,c,g)=>{let q=c;while(typeof q==='function')q=q(R(x),R(y),R(z));if(q===undefined)return;if(q===null)put0(v,R(x),R(y),R(z),null);else if(Array.isArray(q))put0(v,R(x),R(y),R(z),CODE[q[0]]||q[0],q[1]);else put0(v,R(x),R(y),R(z),CODE[q]||q,g);},
  raw=(v,x,y,z)=>x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?0:v.a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h],
  lit=(v,glow)=>{const L=[];for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){const c=raw(v,x,y,z);if(!c)continue;const P=PH[c&0xffffff];if(!P)continue;const up=!raw(v,x,y+1,z),dn=!raw(v,x,y-1,z),side=!raw(v,x-1,y,z)||!raw(v,x,y,z-1)||!raw(v,x+1,y,z)||!raw(v,x,y,z+1),up2=!raw(v,x,y+2,z);L.push([x,y,z,P[up?(side?4:3):dn?0:up2&&side?3:side?2:1],c>>24&1]);}for(const [x,y,z,c,g] of L)put0(v,x,y,z,c,glow||g?1:0);return v;},
  box=(v,x0,x1,y0,y1,z0,z1,c,g)=>{for(let z=Math.min(z0,z1);z<=Math.max(z0,z1);z++)for(let y=y0;y<=y1;y++)for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++)put(v,x,y,z,c,g);},
  el=(v,cx,cy,cz,rx,ry,rz,c,g,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1&&(!f||f(x,y,z)))put(v,x,y,z,c,g);},
  // a curved, tapering stem from a over b to c; m may be a function of (x,y,z,t)
  horn=(v,a,b,c,r0,r1,m,g)=>{const n=Math.ceil((Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])+Math.hypot(c[0]-b[0],c[1]-b[1],c[2]-b[2]))*1.6)+1;for(let i=0;i<=n;i++){const t=i/n,u=1-t,q=k=>u*u*a[k]+2*u*t*b[k]+t*t*c[k],r=Math.max(.5,r0+(r1-r0)*t);el(v,q(0),q(1),q(2),r,r,r,typeof m==='function'?(x,y,z)=>m(x,y,z,t):m,g);}},
  seg=(v,a,b,r0,r1,m,g)=>horn(v,a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b,r0,r1,m,g),
  crop=v=>{let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,i=0;for(let z=0;z<v.d;z++)for(let y=0;y<v.h;y++)for(let x=0;x<v.w;x++)if(v.a[i++]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z;}if(x1<x0)return V(0,0,0,0,0,0);const o=V(v.x0+x0,v.y0+y0,v.z0+z0,v.x0+x1,v.y0+y1,v.z0+z1);for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++){const q=x0+y*v.w+z*v.w*v.h;o.a.set(v.a.subarray(q,q+o.w),(y-y0)*o.w+(z-z0)*o.w*o.h);}return o;},
  mir=v=>{const o=V(-v.x1,v.y0,v.z0,-v.x0,v.y1,v.z1);let i=0;for(let z=0;z<v.d;z++)for(let y=0;y<v.h;y++)for(let x=0;x<v.w;x++)o.a[(v.w-1-x)+y*v.w+z*v.w*v.h]=v.a[i++];return o;},
  // copy the half with x >= 0 to the other side
  sym=v=>{for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=1;x<=Math.min(v.x1,-v.x0);x++){const w=v.w,o=(y-v.y0)*w+(z-v.z0)*w*v.h;v.a[-x-v.x0+o]=v.a[x-v.x0+o];}return v;},
  tidy=(v,n=8)=>{const S0=new Uint8Array(v.a.length),w=v.w,wh=v.w*v.h;for(let i=0;i<v.a.length;i++){if(!v.a[i]||S0[i])continue;const c=[i];S0[i]=1;for(let q=0;q<c.length;q++){const k=c[q],x=k%w,y=(k/w|0)%v.h,z=k/wh|0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let e=-1;e<=1;e++){if(x+a<0||x+a>=w||y+b<0||y+b>=v.h||z+e<0||z+e>=v.d)continue;const j=k+a+b*w+e*wh;if(v.a[j]&&!S0[j]){S0[j]=1;c.push(j);}}}if(c.length<n)for(const k of c)v.a[k]=0;}return v;},
  // the same body as a ghost: every colour by its brightness in cold light
  ghost=(v,P=PAL.G,g=1)=>{const o={...v,a:v.a.slice()};for(let i=0;i<o.a.length;i++){const c=o.a[i];if(!c)continue;const l=lum(c&0xffffff),q=c>>24&1&&l>.55?'#f0fffa':P[Math.min(4,Math.max(0,Math.floor(l*6.4)))];o.a[i]=(parseInt(q.slice(1),16)|1<<25|(g?1<<24:0))>>>0;}return o;};
 const k={A,V,put,raw,lit,box,el,horn,seg,crop,mir,sym,tidy,ghost,PAL,hx};
 k.B=[30,-4,70,30];// room to draw in: ±x, y0..y1, ±z
 const room=()=>V(-k.B[0],k.B[1],-k.B[3],k.B[0],k.B[2],k.B[3]);
 k.P=(n,v,piv=[0,0,0],par=-1,o={})=>part(n,v,piv,par,{noise:.03,...o});
 k.D=(n,piv,par,f,o={})=>{const v=room();f(v);if(o.sym)sym(v);if(o.crumb!==0)tidy(v,o.crumb||k.cr||4);lit(v,o.glow);return k.P(n,crop(o.keep?v:v),piv,par,o);};
 k.T=(n,piv,par,f,o={})=>{const v=room();f(v);if(o.crumb!==0)tidy(v,o.crumb||k.cr||4);const c=crop(lit(v,o.glow));return [['R',1,c],['L',-1,mir(c)]].map(([s,q,w])=>k.P(n+s,w,[q*piv[0],piv[1],piv[2]],typeof par==='string'&&par[0]==='*'?par.slice(1)+s:par,o));};
 // pictures of cold or warm fire: balls of gas that rise, swell, tear off (a small particle simulation, loops)
 k.fire=(q,n,S,C,piv,par,o={})=>{const out=[];for(let f=0;f<n;f++){const M=new Map();for(const [x0,y0,z0,H0,r0,N,sd] of S)for(let i=0;i<N;i++){const rn=q=>(hx(i*7+q,Math.round(sd*31),N)%997)/997,a=((f/n-(i/N+sd*.37))%1+1)%1,H=H0*(.62+.5*rn(1)),y=y0+H*a**1.12,w=a*r0*1.1,cx=x0+sn(a*7+sd+i*2.1)*w,cz=z0+cs(a*6+sd*2+i*1.7)*w+(o.lean||0)*H0*a*a,r=r0*(.72+.5*rn(2))*(a<.28?.75+a:1.03*Math.pow(1-(a-.28)/.72,.85)+.1),ry=r*(1.3+a);
   for(let Y=Math.floor(y-ry);Y<=y+ry;Y++)for(let X=Math.floor(cx-r);X<=cx+r+1;X++)for(let Z=Math.floor(cz-r);Z<=cz+r+1;Z++){const d=((X-cx)/r)**2+((Y-y)/ry)**2+((Z-cz)/r)**2;if(d>=1)continue;const w2=(1-d)*(1-d),q2=X+','+Y+','+Z,c=M.get(q2);if(c){c[0]+=w2;c[1]+=w2*a;}else M.set(q2,[w2,w2*a]);}}
   const L=[...M].filter(([,[w]])=>w>=.12).map(([q2,[w,wa]])=>[...q2.split(',').map(Number),wa/w-Math.min(.2,(w-.12)*.09)+(w<.3?.07:0)]);if(!L.length)L.push([0,y0||0,0,.5]);const b=[0,1,2].map(i=>[Math.min(...L.map(p=>p[i])),Math.max(...L.map(p=>p[i]))]),v=V(b[0][0],b[1][0],b[2][0],b[0][1],b[1][1],b[2][1]);for(const [x,y,z,h] of L)put(v,x,y,z,C[h<.13?0:h<.36?1:h<.6?2:h<.8?3:4],1);out.push(k.P(q+f,v,piv,par,{noise:0}));}return out;};
 k.COLD=['#ffffff','#d8fff6','#7ff4e2','#2fc8c0','#14707a'];k.HOT=['#ffffff','#fff2b0','#ffc64a','#ff9430','#c8481a'];k.VIO=['#ffffff','#f0dcff','#c08aff','#8a4ae0','#4a2090'];
 k.mk=(id,name,h,parts,info,lights,anims,cat,x={})=>{const o=Object.assign(model(name,x.kind||'grf',h,parts,{cat,info:'Haunted Grove · '+info,anims,gho:1,lights:lights.map(l=>[...l.slice(0,5),typeof l[5]==='string'?Math.max(0,parts.findIndex(p=>p.n===l[5])):l[5]])}),x.m||{});reg(id,o);(window.__greg=window.__greg||{})[id]=o;if(anims.includes('Crumble')&&window.CRUMBLE)window.CRUMBLE.add(id,o,parts.slice());return o;};
 k.add=(M,o,q)=>{if(!o)return;const n=M.parts.length;for(const p of o.parts)M.parts.push({...p,n:q+p.n,par:typeof p.par==='number'&&p.par>=0?p.par+n:p.par});};
 // a whole posed creature inside another model (viewer only); its root is moved with q+'root'
 k.addR=(M,o,q)=>{if(!o)return;const n=M.parts.length,t=M.parts[0];M.parts.push({n:q+'root',mesh:{...t.mesh,n:0,nq:0},alt:null,piv:[0,0,0],par:-1});for(const p of o.parts)M.parts.push({...p,n:q+p.n,par:typeof p.par==='number'&&p.par>=0?p.par+n+1:n});M[q]=o;};
 return k;};
/* ---------- skeleton ---------- */
const mm=(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return o;},tr=a=>[a[0],a[3],a[6],a[1],a[4],a[7],a[2],a[5],a[8]],mv=(a,p)=>[a[0]*p[0]+a[1]*p[1]+a[2]*p[2],a[3]*p[0]+a[4]*p[1]+a[5]*p[2],a[6]*p[0]+a[7]*p[1]+a[8]*p[2]],
 ad=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ml=(a,q)=>[a[0]*q,a[1]*q,a[2]*q],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a)||1;return [a[0]/l,a[1]/l,a[2]/l];},ID=[1,0,0,0,1,0,0,0,1];
const eu=([x,y,z])=>{const a=cs(x),b=sn(x),c=cs(y),d=sn(y),e=cs(z),f=sn(z);return mm([c,0,d,0,1,0,-d,0,c],mm([1,0,0,0,a,-b,0,b,a],[e,-f,0,f,e,0,0,0,1]));},// same order as partMats: Y, X, Z
 un=m=>{const x=Math.asin(Math.max(-1,Math.min(1,-m[5])));return Math.abs(m[5])<.9999?[x,Math.atan2(m[2],m[8]),Math.atan2(m[3],m[4])]:[x,Math.atan2(-m[6],m[0]),0];},
 frm=(d,p)=>{const y=nm(d);let q=sb(p,ml(y,dt(p,y)));if(Math.hypot(...q)<1e-4)q=Math.abs(y[1])<.9?[0,1,0]:[1,0,0],q=sb(q,ml(y,dt(q,y)));const z=nm(q),x=cr(y,z);return [x[0],y[0],z[0],x[1],y[1],z[1],x[2],y[2],z[2]];};
window.GV={mm,tr,mv,ad,sb,ml,dt,cr,nm,eu,un};
window.GRIG=(m,S)=>{let IX=m._ix;if(!IX)IX=m._ix=Object.fromEntries(m.parts.map((p,i)=>[p.n,i]));const Wd={},par=n=>{const p=m.parts[IX[n]];return p&&p.par>=0?wd(m.parts[p.par].n):{R:ID,o:[0,0,0]};},wd=n=>Wd[n]||(Wd[n]=par(n)),piv=n=>m.parts[IX[n]].piv;
 const g={has:n=>IX[n]!=null,piv,
  s(n,r=[0,0,0],t=[0,0,0],sc){if(IX[n]==null)return;S(n,r,t,sc||[1,1,1]);const P=par(n),v=piv(n),Rl=eu(r),o=sb(ad(v,t),mv(Rl,v));Wd[n]={R:mm(P.R,Rl),o:ad(mv(P.R,o),P.o)};},
  w(n,p){const q=wd(n);return ad(mv(q.R,p),q.o);},
  dir(n,d){return mv(wd(n).R,d);},
  // turn a part so that it stands in the world with rotation r
  flat(n,r=[0,0,0]){g.s(n,un(mm(tr(par(n).R),eu(r))));},
  // two bones: nU from its pivot to the pivot of nF, nF to the point h (rest position). tg = point in space, pole = where knee or elbow point to
  rch(nU,nF,h,tg,pole,rp){const P=par(nU),a=piv(nU),b=piv(nF),A=ad(mv(P.R,a),P.o),u1=sb(b,a),u2=sb(h,b),L1=Math.hypot(...u1),L2=Math.hypot(...u2),v=sb(tg,A),D=Math.max(Math.abs(L1-L2)+.05,Math.min(L1+L2-.05,Math.hypot(...v))),n=nm(v);let q=sb(pole,ml(n,dt(pole,n)));q=nm(q);const c=(L1*L1+D*D-L2*L2)/(2*L1*D),s=Math.sqrt(Math.max(0,1-c*c)),E=ad(A,ad(ml(n,L1*c),ml(q,L1*s))),H=ad(A,ml(n,D));rp=rp||pole;
   const r0=rp,R1=mm(frm(sb(E,A),q),tr(frm(u1,r0))),R2=mm(frm(sb(H,E),q),tr(frm(u2,r0))),l1=mm(tr(P.R),R1),l2=mm(tr(R1),R2);g.s(nU,un(l1));g.s(nF,un(l2));return H;}};
 return g;};
})();
