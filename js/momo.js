{
/* ================= math ================= */
const M={id:()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],
mul(a,b){const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s;}return o;},
T:(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],S:(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],
RX(a){const c=Math.cos(a),s=Math.sin(a);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1];},
RY(a){const c=Math.cos(a),s=Math.sin(a);return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1];},
RZ(a){const c=Math.cos(a),s=Math.sin(a);return [c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1];},
persp(f,a,n,fr){const t=1/Math.tan(f/2);return [t/a,0,0,0,0,t,0,0,0,0,(fr+n)/(n-fr),-1,0,0,2*fr*n/(n-fr),0];},
ortho(l,r,b,t,n,f){return [2/(r-l),0,0,0,0,2/(t-b),0,0,0,0,-2/(f-n),0,-(r+l)/(r-l),-(t+b)/(t-b),-(f+n)/(f-n),1];},
look(e,c,u){let z=[e[0]-c[0],e[1]-c[1],e[2]-c[2]];const n=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);};z=n(z);let x=n([u[1]*z[2]-u[2]*z[1],u[2]*z[0]-u[0]*z[2],u[0]*z[1]-u[1]*z[0]]);const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
 return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-(x[0]*e[0]+x[1]*e[1]+x[2]*e[2]),-(y[0]*e[0]+y[1]*e[1]+y[2]*e[2]),-(z[0]*e[0]+z[1]*e[1]+z[2]*e[2]),1];},
xf(m,p){const x=p[0],y=p[1],z=p[2];return [m[0]*x+m[4]*y+m[8]*z+m[12],m[1]*x+m[5]*y+m[9]*z+m[13],m[2]*x+m[6]*y+m[10]*z+m[14],m[3]*x+m[7]*y+m[11]*z+m[15]];}};
const hx=(a,b,c=0)=>{let h=(a*374761393+b*668265263+c*2147483647)|0;h=(h^(h>>>13))*1274126177|0;return (h^(h>>>16))>>>0;};
const CC={};const col=h=>CC[h]||(CC[h]=parseInt(h.slice(1),16));
const mix=(a,b,t)=>{a=a.length===4?'#'+a[1]+a[1]+a[2]+a[2]+a[3]+a[3]:a;b=b.length===4?'#'+b[1]+b[1]+b[2]+b[2]+b[3]+b[3]:b;const q=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=q(a),B=q(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};

/* ================= voxel grids ================= */
function V(x0,y0,z0,x1,y1,z1){const w=x1-x0+1,h=y1-y0+1,d=z1-z0+1;return {x0,y0,z0,x1,y1,z1,w,h,d,a:new Uint32Array(w*h*d)};}
const ix=(v,x,y,z)=>(x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1)?-1:(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h;
function put(v,x,y,z,c,g){x=Math.round(x);y=Math.round(y);z=Math.round(z);const i=ix(v,x,y,z);if(i<0)return;if(c===null){v.a[i]=0;return;}v.a[i]=(col(c)&0xffffff)|(g?1<<24:0)|(1<<25);}
const get=(v,x,y,z)=>{const i=ix(v,x,y,z);return i<0?0:v.a[i];};
function box(v,x0,y0,z0,x1,y1,z1,c,g){if(x0>x1)[x0,x1]=[x1,x0];if(y0>y1)[y0,y1]=[y1,y0];if(z0>z1)[z0,z1]=[z1,z0];for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)put(v,x,y,z,typeof c==='function'?c(x,y,z):c,g);}
function ball(v,cx,cy,cz,r,c,g,sy=1){const R=Math.ceil(r);for(let z=-R;z<=R;z++)for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const d=x*x+(y/sy)*(y/sy)+z*z;if(d<=r*r)put(v,cx+x,cy+y,cz+z,typeof c==='function'?c(cx+x,cy+y,cz+z):c,g);}}
const line=(v,a,b,c,th=0,g)=>{const n=Math.ceil(Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]),Math.abs(b[2]-a[2])))+1;for(let i=0;i<=n;i++){const t=i/n,p=a.map((q,k)=>q+(b[k]-q)*t),tt=typeof th==='function'?th(t):th;for(let dz=-tt;dz<=tt;dz++)for(let dy=-tt;dy<=tt;dy++)for(let dx=-tt;dx<=tt;dx++)if(dx*dx+dy*dy+dz*dz<=tt*tt+.5)put(v,p[0]+dx,p[1]+dy,p[2]+dz,typeof c==='function'?c(t,i):c,g);}};
function recol(v,f){for(let i=0;i<v.a.length;i++)if(v.a[i]){const x=v.x0+i%v.w,y=v.y0+Math.floor(i/v.w)%v.h,z=v.z0+Math.floor(i/(v.w*v.h));const r=f(x,y,z,'#'+(v.a[i]&0xffffff).toString(16).padStart(6,'0'));if(r)v.a[i]=(col(r[0])&0xffffff)|(r[1]?1<<24:0)|(1<<25);}}

/* ================= meshing ================= */
const DIRS=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],AOF=[.42,.62,.82,1];
// GL mesher: 6 vertices × 11 floats per visible voxel face (position, normal, colour, ao, glow). A generator, so big chunks can be built in
// small time slices; `mask` = bits of DIRS faces to leave out. The software renderer keeps its own compact format (meshSoft).
function* meshG(v,noise,lim,mask){const A=v.a,{w,h}=v,wh=w*h,X0=v.x0,Y0=v.y0,Z0=v.z0,X1=v.x1,Y1=v.y1,Z1=v.z1,ST=[1,w,wh],q=[0,0,0],co=new Float64Array(12),ao=[0,0,0,0];
 let buf=new Float32Array(8192),n=0;const lx0=lim?Math.max(X0,lim[0]):X0,lx1=lim?Math.min(X1,lim[1]):X1,lz0=lim?Math.max(Z0,lim[2]):Z0,lz1=lim?Math.min(Z1,lim[3]):Z1;
 for(let z=lz0;z<=lz1;z++){for(let y=Y0;y<=Y1;y++){let i=(lx0-X0)+(y-Y0)*w+(z-Z0)*wh;for(let x=lx0;x<=lx1;x++,i++){const c=A[i];if(!c)continue;
  const inn=x>X0&&x<X1&&y>Y0&&y<Y1&&z>Z0&&z<Z1;if(inn&&A[i+1]&&A[i-1]&&A[i+w]&&A[i-w]&&A[i+wh]&&A[i-wh])continue;let r=-1,g=0,b=0,gl=0;
  for(let f=0;f<6;f++){if(mask>>f&1)continue;const ax=f>>1,s=f&1?0:1,sg=s?1:-1,u=(ax+1)%3,vv=(ax+2)%3,j=i+sg*ST[ax];
   if(inn?A[j]:get(v,x+(ax===0?sg:0),y+(ax===1?sg:0),z+(ax===2?sg:0)))continue;
   if(r<0){const nz=1+(((hx(x,y,z)&255)/255)-.5)*2*noise;r=((c>>16)&255)/255*nz;g=((c>>8)&255)/255*nz;b=(c&255)/255*nz;gl=(c>>24)&1;}
   for(let k=0;k<4;k++){const du=k===1||k===2?1:0,dv=k>1?1:0,su=du?1:-1,sv=dv?1:-1;co[k*3]=x;co[k*3+1]=y;co[k*3+2]=z;co[k*3+ax]+=s;co[k*3+u]+=du;co[k*3+vv]+=dv;let s1,s2,s3;
    if(inn){const a=j+su*ST[u],b2=sv*ST[vv];s1=A[a]?1:0;s2=A[j+b2]?1:0;s3=A[a+b2]?1:0;}
    else{q[0]=x;q[1]=y;q[2]=z;q[ax]+=sg;q[u]+=su;s1=get(v,q[0],q[1],q[2])?1:0;q[vv]+=sv;s3=get(v,q[0],q[1],q[2])?1:0;q[u]-=su;s2=get(v,q[0],q[1],q[2])?1:0;}
    ao[k]=AOF[s1&&s2?0:3-(s1+s2+s3)];}
   if(n+66>buf.length){const nb=new Float32Array(buf.length*2);nb.set(buf);buf=nb;}
   const flip=ao[0]+ao[2]<ao[1]+ao[3],nx=ax===0?sg:0,ny=ax===1?sg:0,nz2=ax===2?sg:0;
   for(let e=0;e<6;e++){const k=flip?ORDB[e]:ORDA[e];buf[n++]=co[k*3];buf[n++]=co[k*3+1];buf[n++]=co[k*3+2];buf[n++]=nx;buf[n++]=ny;buf[n++]=nz2;buf[n++]=r;buf[n++]=g;buf[n++]=b;buf[n++]=ao[k];buf[n++]=gl;}}}}
  if((z-lz0)%3===2)yield;}
 return buf.slice(0,n);}
const ORDA=[0,1,2,0,2,3],ORDB=[1,2,3,1,3,0];
function runG(g){let r;do r=g.next();while(!r.done);return r.value;}
function mesh(v,noise=.08,soft,lim,noDown){return soft?meshSoft(v,noise,soft,lim,noDown):runG(meshG(v,noise,lim,noDown?8:0));}
function meshSoft(v,noise=.08,soft,lim,noDown){const out=[];const A=v.a,{w,h}=v;
 for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++){const c=A[(x-v.x0)+(y-v.y0)*w+(z-v.z0)*w*h];if(!c)continue;if(lim&&(x<lim[0]||x>lim[1]||z<lim[2]||z>lim[3]))continue;
  const nz=1+(((hx(x,y,z)&255)/255)-.5)*2*noise,r=((c>>16)&255)/255*nz,g=((c>>8)&255)/255*nz,b=(c&255)/255*nz,gl=(c>>24)&1;
  for(let f=0;f<6;f++){const n=DIRS[f];if(noDown&&n[1]<0)continue;if(get(v,x+n[0],y+n[1],z+n[2]))continue;const ax=f>>1,s=n[ax]>0?1:0,u=(ax+1)%3,vv=(ax+2)%3;const cs=[],ao=[];
   for(const [du,dv] of [[0,0],[1,0],[1,1],[0,1]]){const p=[x,y,z];p[ax]+=s;p[u]+=du;p[vv]+=dv;cs.push(p);
    const q=[x+n[0],y+n[1],z+n[2]],su=du?1:-1,sv=dv?1:-1;const a1=[...q],a2=[...q],a3=[...q];a1[u]+=su;a2[vv]+=sv;a3[u]+=su;a3[vv]+=sv;
    const s1=get(v,...a1)?1:0,s2=get(v,...a2)?1:0,s3=get(v,...a3)?1:0;ao.push(AOF[s1&&s2?0:3-(s1+s2+s3)]);}
   const ord=(ao[0]+ao[2]<ao[1]+ao[3])?[1,2,3,1,3,0]:[0,1,2,0,2,3];
   if(soft){for(let k=0;k<4;k++)out.push(cs[k][0],cs[k][1],cs[k][2]);out.push(f+(ord[0]===1?8:0),r,g,b,ao[0],ao[1],ao[2],ao[3],gl);}
   else for(const k of ord)out.push(cs[k][0],cs[k][1],cs[k][2],n[0],n[1],n[2],r,g,b,ao[k],gl);}}
 return new Float32Array(out);}

/* ================= GL ================= */
const cv=document.getElementById('gl'),hc=document.getElementById('halo'),hg=hc.getContext('2d'),stage=document.getElementById('stage');
let gl=null;try{if(location.hash!=='#soft')gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});}catch(e){gl=null;}
const SOFT=!gl;let PM,PD,SM=2048,stex,fbo;
if(!SOFT){
const VS=`attribute vec3 p,n,c;attribute vec2 a;uniform mat4 VP,Mm,LV;varying vec3 vn,vc,vw;varying vec2 va;varying vec4 vl;
void main(){vec4 w=Mm*vec4(p,1.);vw=w.xyz;vn=normalize(mat3(Mm)*n);vc=c;va=a;vl=LV*w;gl_Position=VP*w;}`;
const FS=`precision highp float;varying vec3 vn,vc,vw;varying vec2 va;varying vec4 vl;uniform sampler2D sh;uniform vec3 sd,sc,sk,gd,lp[8],lc[8];uniform float lr[8],li;uniform int nl;uniform vec4 tn;uniform float glw;uniform vec3 eye;uniform vec2 fog;
float up(vec4 c){return dot(c,vec4(1.,1./255.,1./65025.,1./16581375.));}
void main(){vec3 n=normalize(vn);vec3 b=mix(vc,tn.rgb,tn.a);float ao=va.x;
 vec3 s=vl.xyz/vl.w*.5+.5;float shd=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){shd+=(s.z-.0025>up(texture2D(sh,s.xy+vec2(i,j)/2048.)))?0.:1.;}shd/=9.;
 if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)shd=1.;
 vec3 L=mix(gd,sk,n.y*.5+.5)*ao+sc*max(dot(n,sd),0.)*shd*(.55+.45*ao);
 for(int i=0;i<8;i++){if(i>=nl)break;vec3 d=lp[i]-vw;float dl=length(d);float at=clamp(1.-dl/lr[i],0.,1.);at*=at;L+=lc[i]*li*at*(max(dot(n,d/dl),0.)*.85+.15)*ao;}
 vec3 o=b*L+b*va.y*glw;float fa=1.-smoothstep(fog.x,fog.y,length(vw-eye));if(fa<=0.)discard;gl_FragColor=vec4(o,fa);}`;
const DVS=`attribute vec3 p;uniform mat4 LV,Mm;void main(){gl_Position=LV*Mm*vec4(p,1.);}`;
const DFS=`precision highp float;void main(){vec4 e=fract(vec4(1.,255.,65025.,16581375.)*gl_FragCoord.z);e-=e.yzww*vec4(1./255.,1./255.,1./255.,0.);gl_FragColor=e;}`;
function prog(vs,fs){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(sh);gl.attachShader(p,sh);}gl.linkProgram(p);const U={},A={};
 for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const nm=gl.getActiveUniform(p,i).name.replace('[0]','');U[nm]=gl.getUniformLocation(p,nm);}
 for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i++){const nm=gl.getActiveAttrib(p,i).name;A[nm]=gl.getAttribLocation(p,nm);}return {p,U,A};}
PM=prog(VS,FS);PD=prog(DVS,DFS);
stex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,stex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,SM,SM,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
fbo=gl.createFramebuffer();const rb=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,SM,SM);
gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,stex,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}
function upload(v,noise){if(SOFT){const q=mesh(v,noise,1);return {q,nq:q.length/21};}const d=mesh(v,noise);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return {b,n:d.length/11};}

/* ================= model building ================= */
// a model = {name,kind,h,parts:[{n,mesh,alt,piv,par}],lights:[[x,y,z,'#col',r,part]]}
function model(name,kind,h,parts,extra={}){const ps=parts.map(p=>({n:p.n,mesh:upload(p.v,p.noise??.08),alt:p.alt?upload(p.alt,p.noise??.08):null,piv:p.piv||[0,0,0],par:p.par??-1}));
 ps.forEach(p=>{if(typeof p.par==='string')p.par=ps.findIndex(q=>q.n===p.par);});return {name,kind,h,parts:ps,lights:extra.lights||[],info:extra.info||'',anims:extra.anims,cat:extra.cat,opt:extra.opt};}
const part=(n,v,piv,par,o={})=>({n,v,piv,par,...o});

/* ---- weapons ---- */
const WPN=[
 {id:'twig',type:'blade',n:'Twig Blade',d:'The quickest blade: a snappy 3-hit combo'},{id:'ember',type:'blade',n:'Ember Fang',d:'Every slash sets foes on fire; the finisher bursts into a ring of flame'},{id:'moon',type:'blade',n:'Moonsplitter',d:'The finisher throws a big crescent wave'},
 {id:'pebble',type:'bow',n:'Pebble Bow',d:'Hold to charge a power shot'},{id:'thorn',type:'bow',n:'Triple Thorn',d:'Fires a quick volley of three arrows in a row'},{id:'comet',type:'bow',n:'Comet Bow',d:'Burning arrows pierce and explode'},
 {id:'clay',type:'hammer',n:'Clay Mallet',d:'Slow, heavy slam'},{id:'quake',type:'hammer',n:'Quake Maul',d:'Every slam sends a second, wider shockwave rolling out'},{id:'star',type:'hammer',n:'Starforge',d:'Slams stun every foe nearby'},
 {id:'ash',type:'spear',n:'Ash Spear',d:'Long reach thrusts and a charging lunge'},{id:'tide',type:'spear',n:'Tide Trident',d:'Thrusts reach further, the lunge throws a wave'},{id:'fang',type:'spear',n:'Mossjaw Fang',d:'Every hit poisons'},
 {id:'scim',type:'blade',n:'Sunscorch Scimitar',d:'Sun Cut blinds foes, Dune Dash slices through a whole line, Solar Whirl spins up a sand twister that ends in a solar flare',bp:1},{id:'prismlance',type:'spear',n:'Prism Lance',d:'The lunge fires a fan of five crystal shards',bp:1},
 {id:'glowpick',type:'hammer',n:'Glowroot Pick',d:'Slams leave a pool of glowroot light that keeps burning foes',bp:1},{id:'bramblebow',type:'bow',n:'Bramble Bow',d:'A fan of thorn arrows that tangle foes in brambles',bp:1},{id:'rimeblade',type:'blade',n:'Rimefang Blade',d:'Every hit freezes foes; the finisher raises a line of ice spikes',bp:1}];
function buildWeapon(id,v,ox,oy,oz){const P=(x,y,z,c,g)=>put(v,x+ox,y+oy,z+oz,c,g),B=(a,b,c2,d,e,f,c,g)=>box(v,a+ox,b+oy,c2+oz,d+ox,e+oy,f+oz,c,g);
 const star5=(u,w,rO,rI)=>{const r=Math.hypot(u,w);if(r<.01)return true;let a=Math.atan2(w,u)-PI/2;a=((a%(2*PI/5))+2*PI/5)%(2*PI/5)-PI/5;const t=Math.abs(a)/(PI/5);return r<=rO+(rI-rO)*t;};
 if(id==='twig'){for(let z=-3;z<=1;z++)P(0,0,z,z%2?'#7a4a2a':'#5e7a34');P(0,0,-4,'#9a6a3a');P(0,1,-4,'#6a4220');P(0,-1,-4,'#6a4220');
  for(const sd of [-1,1]){P(0,sd,2,'#4f9a3a');P(0,sd*2,2,'#6ee06e');P(0,sd*3,3,'#7be36b');P(0,sd*2,3,'#4f9a3a');}P(0,0,2,'#3a6a2a');
  for(let z=3;z<=13;z++){const w=z<11?1:z<13?1:0;for(let y=-w;y<=w;y++){const tip=z>=12;P(0,y,z,y===w&&w?'#ffffff':y===-w&&w?'#a8a2c0':y===0&&z<11?'#8ad07a':tip?'#e8e4f8':'#d8d2ea');}if(z<11){P(1,0,z,'#c8c2dc');P(-1,0,z,'#c8c2dc');}}P(0,0,14,'#ffffff');}
 if(id==='rimeblade'){for(let z=-5;z<=1;z++){const d=(z+40)%2;P(0,0,z,d?'#2a4a78':'#e8f4ff');P(0,1,z,'#1e3a5e');P(0,-1,z,'#1e3a5e');}for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)P(x,y,-6,Math.abs(x)+Math.abs(y)===0?'#ffffff':'#7af0ff',1);
  for(let y=-5;y<=5;y++){const ay=Math.abs(y);P(0,y,2+(ay>=3?1:0)+(ay>=5?1:0),ay>=4?'#ffffff':ay>=2?'#9adcfc':'#5a78a8',ay>=4?1:0);if(ay<=1){P(1,y,2,'#9adcfc');P(-1,y,2,'#9adcfc');}}P(1,0,2,'#7af0ff',1);P(-1,0,2,'#7af0ff',1);
  for(let z=3;z<=15;z++){const w=z<12?1:z<14?1:0;for(let y=-w;y<=w;y++){const edge=y===w&&w,rune=(z===6||z===9)&&y===0;P(0,y,z,edge?'#ffffff':rune?'#7af0ff':y===-w&&w?'#7ac8f0':z>=14?'#e8fbff':'#9adcfc',edge||rune||z>=14?1:0);}if(z<12){P(1,0,z,'#c8f0ff');P(-1,0,z,'#c8f0ff');}}P(0,0,16,'#ffffff',1);}
 if(id==='glowpick'){
  // haft: dark mine-wood bound with copper, a glowroot vine winding up it, amber lamp-stone pommel
  for(let z=-9;z<=5;z++){const band=z===-7||z===-2||z===3;P(0,0,z,band?'#c8862a':(z+40)%2?'#3a2614':'#4a3420');if(band){for(const [a2,b2] of [[1,0],[-1,0],[0,1],[0,-1]])P(a2,b2,z,'#a86a20');P(1,0,z,'#ffb84d',1);}}
  for(let z=-8;z<=4;z++){const an=z*1.05,rx=Math.round(Math.cos(an)),ry=Math.round(Math.sin(an));if((rx||ry)&&z!==-7&&z!==-2&&z!==3)P(rx,ry,z,z%3===0?'#e0a0ff':'#6a2e98',z%3===0?1:0);}
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)P(x,y,-10,(x+y)%2?'#a86a20':'#c8862a');P(0,0,-11,'#ffb84d',1);P(0,0,-12,'#fff2c0',1);
  // socket: a tight iron collar with copper rims
  for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=6;z<=9;z++)P(x,y,z,z===6||z===9?'#c8862a':'#4a4458');
  // the pick: a long curved crystal-tipped spike on one side, a broad chisel on the other, both sweeping back
  for(let y=2;y<=6;y++){const t=(y-1)/5,zc=8-Math.round(t*t*3),th=y<=4?1:0;for(let x=-th;x<=th;x++)for(let z=zc;z<=zc+(y<=4?1:0);z++){const tip=y>=5,vein=!tip&&x===0&&z===zc+1;P(x,y,z,tip?(y===6?'#ffffff':'#e0b8ff'):vein?'#c46bff':Math.abs(x)===1?'#5a5468':'#6a6478',tip||vein?1:0);}}
  for(let y=-6;y<=-2;y++){const t=(-y-1)/5,zc=8-Math.round(t*t*2),edge=y===-6;for(let x=-1;x<=1;x++)for(let z=zc-(y<=-4?1:0);z<=zc+1;z++)P(x,y,z,edge?'#c8f4ff':Math.abs(x)===1?'#5a5468':'#7a7490',edge?1:0);}
  for(const y of [2,4,-3,-5]){const t=(Math.abs(y)-1)/5,zc=8-Math.round(t*t*(y>0?3:2));P(0,y,zc+2,y===4||y===-5?'#ffffff':'#c46bff',1);P(1,y,zc+(y<0?0:1),'#9a4ad8',1);P(-1,y,zc+(y<0?0:1),'#9a4ad8',1);}
  // glowroot crystals growing from the top of the head
  for(const [cx,cy,h,c] of [[0,0,3,'#c46bff'],[0,1,2,'#5ff0ff'],[0,-1,1,'#c46bff']])for(let k=1;k<=h;k++)P(cx,cy,9+k,k===h?'#ffffff':c,1);
 }
 if(id==='bramblebow'){const cy=z=>(z/10)**2*4.2;for(let z=-10;z<=10;z++){const y=cy(z),Y=Math.round(y),grip=Math.abs(z)<=1;for(let k=0;k<=1;k++){const bark=(z+k+40)%3===0?'#3a2414':(z*7+k)%5===0?'#4f8f36':'#5a3a22';P(0,Y-k,z,grip?(k?'#e8c06a':'#7a4a2a'):bark);}
   const vine=Math.round(Math.sin(z*.9)*1.2);P(vine===0?1:vine>0?1:-1,Y-(vine>0?0:1),z,'#3fae4a');if(!grip&&Math.abs(z)%4===2){P(0,Y+1,z,'#f4ecd8');P(0,Y+2,z,'#ff8aa8',1);}if(Math.abs(z)%5===3){for(const [a,b] of [[1,0],[2,1],[1,1],[-1,0],[-2,1],[-1,1]])P(a,Y-2-b,z,b?'#4f8f36':'#3f7a2e');}}
  for(const sz of [-10,10]){const Y=Math.round(cy(sz));for(const [a,b,c2] of [[0,1,'#ffd34e'],[1,1,'#ff8aa8'],[-1,1,'#ff8aa8'],[0,2,'#ff8aa8'],[0,0,'#ff8aa8']])P(a,Y+b,sz+(sz>0?1:-1),c2,1);}
  for(const [a,b] of [[1,0],[-1,0],[0,1]])P(a,-1+b,0,'#ff8aa8',1);P(0,-1,0,'#ffd34e',1);
  for(let z=-10;z<=10;z++)P(0,5,z,(z+40)%4===0?'#c8ff9a':'#9be36b',1);}
 if(id==='scim'){// Sunscorch Scimitar: ruby pommel and silk tassel, gold-wired grip, a blazing sun-disc guard and a broad, flaring sunsteel blade with glowing sun runes
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){P(x,y,-10,Math.abs(x)+Math.abs(y)===0?'#ff4a3a':'#c81e2a',Math.abs(x)+Math.abs(y)<=1?1:0);}P(0,0,-11,'#ffd34e');for(const [x,y] of [[1,1],[-1,1],[1,-1],[-1,-1]])P(x,y,-9,'#ffd34e');
  for(let k=0;k<4;k++){P(0,-2-k,-10+(k>>1),k%2?'#d63a3a':'#ff6a5a');if(k===3){P(1,-5,-9,'#d63a3a');P(-1,-5,-9,'#d63a3a');}}
  for(let z=-8;z<=-1;z++){P(0,0,z,'#4a2a14');P(1,0,z,(z+40)%3===0?'#ffd34e':'#5a3418');P(-1,0,z,(z+41)%3===0?'#ffd34e':'#5a3418');P(0,1,z,(z+42)%3===0?'#ffd34e':'#5a3418');P(0,-1,z,(z+40)%3===0?'#ffd34e':'#5a3418');}
  for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.hypot(x,y);if(r>4.4)continue;P(x,y,0,r<1.2?'#fff6d0':r<2.2?'#ff9a2a':r<3.2?'#ffd34e':Math.abs(Math.sin(Math.atan2(y,x)*4))<.45?'#ffe680':'#c88a1a',r<2.4||r>3.2?1:0);}
  for(let k=0;k<8;k++){const a=k/8*6.283,L=k%2?5:6;for(let q=5;q<=L;q++)P(Math.round(Math.cos(a)*q),Math.round(Math.sin(a)*q),0,q===L?'#fff6d0':'#ffd34e',1);}P(0,0,1,'#ffd34e');P(1,0,1,'#c88a1a');P(-1,0,1,'#c88a1a');
  for(let z=2;z<=14;z++){const t=(z-2)/12,top=Math.round(1.5+2.2*t+3.2*t*t*t),bot=Math.round(-1.5+2.6*t*t-(t>.55?(t-.55)*3.6:0)),mid=Math.round((top+bot)/2);
   for(let y=bot;y<=top;y++){const edge=y===top,belly=y===bot,fuller=y===mid&&t>.08&&t<.7,clip=t>.82&&y<bot+1,rune=(z===5||z===8||z===11)&&Math.abs(y-mid)<=1&&y!==mid,rdot=(z===5||z===8||z===11)&&y===mid;
    const g=t<.3?'#d8901e':t<.65?'#f0b030':'#ffcc48';P(0,y,z,edge?(t>.85?'#ffffff':'#fff2b0'):rdot?'#ff5a10':rune?'#ff9a2a':fuller?'#9a5a14':belly&&!clip?'#c87818':g,edge||rune||rdot?1:0);
    if(!edge&&!belly&&t<.88){P(1,y,z,fuller?'#9a5a14':rune?'#ff7a1a':t<.5?'#e8a028':'#f8c040',rune?1:0);P(-1,y,z,fuller?'#9a5a14':rune?'#ff7a1a':t<.5?'#e8a028':'#f8c040',rune?1:0);}}}
  P(0,7,14,'#ffffff',1);P(0,6,13,'#ffffff',1);}
 if(id==='prismlance'){for(let z=-8;z<=6;z++){const a=z*.9,sx=Math.round(Math.cos(a)),sy=Math.round(Math.sin(a));P(0,0,z,'#2a2850');P(sx,sy,z,'#7ae8ff',1);if(z%5===0){for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])P(x,y,z,Math.abs(x)+Math.abs(y)===2?'#ff6ad8':'#c8a8ff',1);}}
  for(let z=-11;z<=-9;z++){const w=z<-10?0:1;for(let x=-w;x<=w;x++)for(let y=-w;y<=w;y++)if(Math.abs(x)+Math.abs(y)<=w)P(x,y,z,z===-11?'#ffffff':'#c8a8ff',1);}
  for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(Math.abs(x)+Math.abs(y)<=2)P(x,y,7,Math.abs(x)+Math.abs(y)===2?'#7ae8ff':'#3a3870',Math.abs(x)+Math.abs(y)===2?1:0);
  for(let z=8;z<=14;z++){const w=z<=9?z-6:Math.max(0,Math.round((14-z)*.75));for(let x=-w;x<=w;x++)for(let y=-w;y<=w;y++){const q=Math.abs(x)+Math.abs(y);if(q>w)continue;const core=q<=Math.max(0,w-2),face=(x>=0)===(y>=0);P(x,y,z,z>=14?'#ffffff':core?'#ffffff':q===w?(face?'#7ae8ff':'#c8a8ff'):(face?'#a8f4ff':'#e0d0ff'),1);}}
  for(const s2 of [-1,1])for(let k=0;k<4;k++){P(0,s2*(3+k),8-k,k===3?'#ffffff':'#ff6ad8',1);P(0,s2*(3+k),7-k,'#c8a8ff',1);}}
 if(id==='ember'){for(let z=-2;z<=1;z++)P(0,0,z,z%2?'#3a1a10':'#5a2a14');P(0,0,-3,'#ff5a1a',1);B(0,-1,2,0,2,2,'#7a2a10');P(0,-1,2,'#ff7a2e',1);P(0,2,2,'#ff7a2e',1);for(let z=3;z<=11;z++){const t=(z-3)/8,top=Math.round(1+t*t*3),bot=Math.round(t*t*2.5);for(let y=bot;y<=top;y++){const edge=y===top,crack=(y*3+z*2)%5===0,hot=t>.75;P(0,y,z,edge?(hot?'#fff2b0':'#ffb347'):y===bot?'#ff5a1a':crack?'#ff7a2e':hot?'#c8401a':'#3a1a12',edge||crack||y===bot||hot?1:0);}}P(0,4,12,'#ffffff',1);P(0,4,12,'#ffd34e',1);}
 if(id==='moon'){for(let z=-3;z<=1;z++)P(0,0,z,z%2?'#3a2a5e':'#5a4a8e');P(0,0,-4,'#d8ceff',1);P(0,1,-4,'#8f7ae0');P(0,-1,-4,'#8f7ae0');
  for(let y=-3;y<=3;y++)P(0,y,2,Math.abs(y)===3?'#d8ceff':'#9aa0c8',Math.abs(y)===3?1:0);P(0,0,2,'#ffffff',1);P(1,0,2,'#b8a8ff',1);P(-1,0,2,'#b8a8ff',1);
  for(let z=3;z<=15;z++)for(let y=-4;y<=5;y++){const o=((y+.5)/4.6)**2+((z-9)/6.2)**2<=1,i=((y+3.4)/4.4)**2+((z-9.6)/5.9)**2<=1;if(!o||i)continue;const edge=((y+.5)/4.6)**2+((z-9)/6.2)**2>.72;P(0,y,z,edge?'#ffffff':y>1?'#e0d8ff':'#b8a8ff',1);if(!edge&&y>0&&y<3){P(1,y,z,'#9a8ae8');P(-1,y,z,'#9a8ae8');}}}
 if(id==='thorn'){for(let z=-8;z<=8;z++){const y=Math.round((z/8)**2*3.6),t=Math.abs(z)/8,c=t<.25?'#2d6b35':t<.7?'#4fae4a':'#7be36b';P(0,y,z,c);P(0,y-1,z,Math.abs(z)<2?'#2d6b35':mix(c,'#000000',.2));if(Math.abs(z)%3===1&&Math.abs(z)>2){P(0,y-2,z,'#e8f0c0');}}
  for(const sz of [-1,1]){P(0,5,sz*9,'#ff7aa8',1);P(0,4,sz*9,'#ff9ec4',1);P(0,4,sz*8,'#4fae4a');P(1,4,sz*9,'#ff7aa8');P(-1,4,sz*9,'#ff7aa8');}
  for(let z=-7;z<=7;z++)P(0,4,z,'#f0e6d0');for(let z=-1;z<=1;z++){P(0,-1,z,'#8a5a2a');P(1,-1,z,'#a8743f');P(-1,-1,z,'#a8743f');}
  for(const zz of [-2,0,2]){for(let y=0;y<=4;y++)P(0,y,zz,y===0?'#c8ffb8':'#c8a070',y===0?1:0);P(0,5,zz,'#ff7aa8');}}
 if(id==='comet'){for(let z=-8;z<=8;z++){const y=Math.round((z/8)**2*3.6),t=Math.abs(z)/8;P(0,y,z,t<.25?'#c89a20':t<.8?'#ffd34e':'#fff3a0',t>.8?1:0);P(0,y-1,z,t<.25?'#8a6a10':'#c89a20');if(t>.4&&Math.abs(z)%2===0)P(0,y+(z>0?-2:-2),z,t>.7?'#ff8a3c':'#ffb347',1);}
  for(const sz of [-1,1]){P(0,5,sz*9,'#ffffff',1);P(0,4,sz*9,'#fff3a0',1);P(0,3,sz*10,'#ff8a3c',1);P(0,2,sz*10,'#ff5a2a',1);}
  for(let z=-7;z<=7;z++)P(0,4,z,'#fff3a0',1);
  for(let y=-3;y<=-1;y++)for(let z=-1;z<=1;z++){const r=Math.hypot(y+2,z);if(r<=1.2)P(0,y,z,r<.5?'#ffffff':'#ffd34e',1);}for(let k=0;k<4;k++){P(0,-4-k,0,['#ffb347','#ff8a3c','#ff5a2a','#c83a1a'][k],1);if(k<3){P(0,-4-k,k%2?1:-1,'#ff8a3c',1);}}}
 if(id==='pebble'){const wc=['#c8a070','#8a6040'];
  for(let z=-7;z<=7;z++){const y=Math.round((z/7)**2*3.4);P(0,y,z,Math.abs(z)<2?wc[1]:wc[0]);}
  for(let z=-7;z<=7;z++)P(0,4,z,'#f0e6d0');}
 if(id==='ash'||id==='tide'||id==='fang'){const sh=id==='ash'?['#a8743f','#8a5a2a']:id==='tide'?['#2a6a7a','#1e4a58']:['#e8dcc8','#5aa84a'];for(let z=-9;z<=8;z++)P(0,0,z,z%4===0?sh[1]:sh[0]);P(0,0,-10,id==='fang'?'#5aa84a':'#5a3a1a');
  if(id==='ash'){B(0,-1,9,0,1,9,'#5a3a1a');B(0,-1,10,0,1,11,'#cfd8e0');P(0,0,12,'#f4f8ff');P(0,2,10,'#cfd8e0');P(0,-2,10,'#cfd8e0');}
  if(id==='tide'){B(0,-2,9,0,2,9,'#8fd8ff');for(const y of [-2,0,2])B(0,y,10,0,y,y?11:12,'#8fd8ff');for(const y of [-2,0,2])P(0,y,y?12:12,'#e8fbff',1);P(0,0,8,'#ffffff',1);}
  if(id==='fang'){for(let z=-9;z<=8;z++){P(0,0,z,z%5===0?'#4fa844':(z%5===1||z%5===-4)?'#3f8a3a':z%2?'#e8dcc8':'#d8ccb4');}for(let k=0;k<4;k++)P(0,-1-k%2,-2-k,'#4fa844');
   for(const sd of [-1,1]){P(0,sd,8,'#3a6a2a');P(0,sd*2,8,'#4fa844');P(0,sd*2,7,'#ffb020',1);}
   for(let z=9;z<=17;z++){const t=(z-9)/8,c=Math.round(Math.sin(t*1.4)*2),w=t<.35?1:t<.75?1:0;for(let y=-w;y<=w;y++){const yy=y+c,tip=t>.8;P(0,yy,z,tip?'#9aff7a':y===w&&w?'#fffaf0':y===-w&&w?'#c8bca0':'#f4ede0',tip?1:0);}if(t<.6){P(1,c,z,'#e8dcc8');P(-1,c,z,'#e8dcc8');}}
   P(0,2,18,'#c8ffb8',1);P(0,2,17,'#7aff6a',1);P(0,3,16,'#7aff6a',1);}}
 if(id==='clay'){for(let z=-3;z<=8;z++)P(0,0,z,z<1?(z%2?'#4a3020':'#6a4428'):z%3?'#a8743f':'#8a5a2a');P(0,0,-4,'#c8906a');
  for(let x=-4;x<=4;x++)for(let y=-3;y<=3;y++)for(let z=8;z<=14;z++){const r=Math.hypot(y,(z-11)*1.05);if(r>3.1)continue;const end=Math.abs(x)===4,band=Math.abs(x)===2,top=y+ (z-11)>2;P(y,x,z,end?(r<1.6?'#e0b088':'#c8906a'):band?'#8a5a3a':top?'#e0a87a':y<-1?'#a8744e':'#c8906a');}}
 if(id==='quake'){for(let z=-3;z<=8;z++)P(0,0,z,z<1?(z%2?'#2a2a36':'#3a3a4a'):'#4a4a5a');P(0,0,-4,'#8fd0ff',1);P(0,1,8,'#6a7a8a');P(0,-1,8,'#6a7a8a');
  for(let x=-5;x<=5;x++)for(let y=-3;y<=3;y++)for(let z=9;z<=15;z++){const edgeY=Math.abs(y)===3,edgeZ=z===9||z===15,end=Math.abs(x)===5,band=Math.abs(x)===4;if(edgeY&&edgeZ)continue;const crack=!end&&!band&&((Math.abs(y)===0&&z>=10&&z<=14)||(z===12&&Math.abs(y)<=2)||(Math.abs(x)===1&&(edgeY||edgeZ)&&(z+y)%2===0));
   P(y,x,z,band?'#9aa4b4':end?(Math.abs(y)<2&&z>=11&&z<=13?'#8fd0ff':'#5a6474'):crack&&(edgeY||edgeZ)?'#8fd0ff':(edgeY||edgeZ)?(hx(x+9,y+9,z)%4?'#6a7a8a':'#5a6878'):'#5a6878',end&&Math.abs(y)<2&&z>=11&&z<=13||crack&&(edgeY||edgeZ)?1:0);}}
 if(id==='star'){
  for(let z=-3;z<=8;z++){P(0,0,z,(z+40)%3===0?'#ffd34e':'#2a2244');if((z+40)%3===0){P(1,0,z,'#c89a20');P(-1,0,z,'#c89a20');}}
  for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)if(star5(x,y,2.4,1))P(x,y,-4,x===0&&y===0?'#ffffff':'#ffd34e',x===0&&y===0?1:0);
  for(let z=9;z<=15;z++)for(let y=-3;y<=3;y++)for(let x=-6;x<=6;x++){const ey=Math.abs(y)===3,ez=z===9||z===15,ex=Math.abs(x)===6;if(ey&&ez)continue;const gold=(ey||ez)&&(ex||Math.abs(x)===5)||ex&&(ey||ez),h=hx(x+9,y+9,z)%100;
   P(y,x,z,gold?'#ffd34e':ex?'#1e1a3a':h<5?'#ffffff':h<8?'#8ae8ff':(x+z)%4===0&&h<40?'#4a3a9a':'#241e44',h<8?1:0);}
  for(const sx of [-7,7])for(let z=9;z<=15;z++)for(let y=-3;y<=3;y++){const inS=star5(y,z-12,3.3,1.35),rim=Math.abs(y)===3||z===9||z===15;if(inS)P(y,sx,z,Math.hypot(y,z-12)<1?'#ffffff':'#fff07a',1);else if(rim)P(y,sx,z,'#c89a20');}
  for(const sy of [-4,4])for(let z=9;z<=15;z++)for(let x=-3;x<=3;x++){if(star5(x,z-12,3.3,1.35))P(sy,x,z,Math.hypot(x,z-12)<1?'#ffffff':Math.hypot(x,z-12)<2?'#fff4b0':'#ffd34e',1);}
  for(const [x,h] of [[-4,1],[0,2],[4,1]])for(let k=1;k<=h;k++)P(0,x,15+k,k===h?'#fff4b0':'#ffd34e',k===h?1:0);}
 // glow tags so the shader brightens the weapon
 if(id==='quake')for(let i=0;i<v.a.length;i++)if((v.a[i]&0xffffff)===col('#8fd0ff'))v.a[i]|=1<<24;}

/* ---- humanoids ---- */
function face(v,o){const Z=3;const E=o.eye||'#2b1d2e';
 if(o.big){for(const ex of [-3,1]){box(v,ex,12,Z,ex+1,13,Z,E);put(v,ex,13,Z,'#ffffff');}}
 else for(const ex of [-2,1]){put(v,ex,12,Z,E);put(v,ex,13,Z,E);put(v,ex+(ex<0?-1:1),13,Z,'#ffffff');}
 if(o.blush){put(v,-3,11,Z,o.blush);put(v,2,11,Z,o.blush);}
 put(v,-1,10,Z,o.mouth||mix(o.skin,'#802040',.5));put(v,0,10,Z,o.mouth||mix(o.skin,'#802040',.5));}
function hair(v,c,style,o={}){const top=()=>box(v,-4,17,-4,3,17,3,c),back=y0=>box(v,-5,y0,-5,4,17,-5,c),sides=y0=>{box(v,-5,y0,-4,-5,17,3,c);box(v,4,y0,-4,4,17,3,c);},fringe=()=>{box(v,-4,15,4,3,16,4,c);for(const x of [-4,-3,2,3])put(v,x,14,4,c);};
 if(style==='bald'){back(11);box(v,-5,11,-4,-5,14,1,c);box(v,4,11,-4,4,14,1,c);box(v,-5,15,-5,4,15,-5,null);return;}
 top();back(o.long?3:10);sides(o.side??12);fringe();
 if(style==='momo'){ball(v,-4,18,-2,2.6,c);ball(v,3,18,-2,2.6,c);put(v,0,18,1,c);put(v,1,19,1,c);put(v,1,20,0,c);box(v,-5,9,-4,-5,11,-2,c);box(v,4,9,-4,4,11,-2,c);}
 if(style==='bun')ball(v,0,19,-3,2.8,c);
 if(style==='cap'){box(v,-5,17,-5,4,18,4,o.cap);box(v,-4,19,-4,3,19,3,o.cap);box(v,-4,16,5,3,16,7,mix(o.cap,'#000',.25));put(v,0,20,0,'#ffffff');}
 if(style==='bandana'){for(let x=-5;x<=4;x++){put(v,x,15,4,o.band);put(v,x,16,4,o.band);put(v,x,15,-5,o.band);put(v,x,16,-5,o.band);}box(v,-5,15,-4,-5,16,3,o.band);box(v,4,15,-4,4,16,3,o.band);put(v,0,15,-6,o.band);put(v,-1,14,-7,o.band);put(v,1,14,-7,o.band);}
 if(style==='helmet'){const st='#a7b0c0',dk='#7a8294';box(v,-5,14,-5,4,18,4,(x,y,z)=>y===14?dk:st);box(v,-4,15,-4,3,17,3,null);box(v,-4,13,4,3,13,4,null);box(v,-5,14,4,4,16,4,null);box(v,-4,17,4,3,18,4,st);box(v,-1,11,4,0,15,4,dk);box(v,-1,19,-4,0,19,2,'#d63a3a');box(v,-1,20,-3,0,20,0,'#d63a3a');}
 if(style==='miner'){const y='#e8c34a';box(v,-5,16,-5,4,18,4,y);box(v,-4,19,-4,3,19,3,y);box(v,-5,15,-5,4,15,5,'#c8a030');box(v,-1,16,5,0,17,5,'#fff3a0',1);}
 if(style==='captain'){box(v,-6,17,-6,5,17,5,o.hat);box(v,-4,18,-4,3,20,3,o.hat);box(v,-4,18,-4,3,18,3,'#ffd34e');box(v,-5,16,-5,4,16,4,'#6a4a2a');box(v,-3,16,5,-2,17,5,'#7fe0ff',1);box(v,1,16,5,2,17,5,'#7fe0ff',1);}
 if(o.beard){const b=o.beardC||c;for(let x=-4;x<=3;x++)for(let y=8;y<=11;y++){if(y===11&&(x===-1||x===0))continue;const w=y===8?2:y===9?3:4;if(x>=-w&&x<w)put(v,x,y,4,b);}box(v,-1,6,4,0,7,4,b);box(v,-5,10,0,-5,13,3,b);box(v,4,10,0,4,13,3,b);}
 if(o.glasses){const g='#2b2b33';for(const x0 of [-4,0]){box(v,x0,11,4,x0+3,11,4,g);box(v,x0,14,4,x0+3,14,4,g);box(v,x0,12,4,x0,13,4,g);box(v,x0+3,12,4,x0+3,13,4,g);}}
 if(o.stache)box(v,-3,11,4,2,11,4,c);
 if(o.scar){put(v,2,13,3,'#f6d6c6');put(v,3,12,3,'#f6d6c6');put(v,2,14,3,'#f6d6c6');}}
function skinC(a,part,x,y,z){const c=a.c,h=hx(x+7,y*3+part,z+11)%100,s=a.skin;
 if(s==='leather'){if(y%3===0&&(x+z)%2===0)return [c.l];if(h<10)return [c.d];return [c.b];}
 if(s==='plate'){if(y%4===0)return [c.d];if((x+y+z)%7===0&&h<40)return [c.a];if(h<14)return [c.l];return [c.b];}
 if(s==='engraved'){if((x+y)%4===0||(x-y)%4===0&&h<50)return [c.d];if(h<10)return [c.l];return [c.b];}
 if(s==='petal'){if(h<12)return [c.l];if(h<18)return [c.a];if(h<26)return [c.d];return [c.b];}
 if(s==='facet'){const f=((x+y)>>1)+((z-y)>>1);return f%3===0?[c.l,1]:f%3===1?[c.b]:[c.d];}
 if(s==='warden'){if(part===2&&Math.abs(x+.5)>=1&&y%2===0&&y>=5&&y<=8)return [c.a,1];if(h<8)return [c.a,1];if(h<30)return [c.d];return [c.b];}
 if(s==='ember'){if(h<9)return [c.a,1];if(h<12)return ['#ffd34e',1];if(h<35)return [c.d];return [c.b];}
 if(s==='glitch'){if(h<10)return [c.a,1];if(h<16)return ['#2bff88',1];if(h<22)return ['#5ff0ff',1];if(h<45)return [c.d];return [c.b];}
 if(s==='bark'){if(x%3===0)return [c.d];if(h<8)return ['#4f7a3a'];if(h<14)return [c.l];return [c.b];}
 if(s==='gloop'){if(y%3===2&&h<40)return [c.l];if(h<12)return [c.d];return [c.b];}
 return [c.b];}
function armorVox(p,eq,style){
 const A=k=>{const a=ARMOR[eq[k]];return a&&a.c?a:null;},SK=(a,part)=>(x,y,z)=>skinC(a,part,x,y,z),PUT=(v,x,y,z,cg)=>{if(cg)put(v,x,y,z,cg[0],cg[1]);};
 const hShell=(h,y0,y1,col,open)=>{for(let x=-5;x<=4;x++)for(let z=-5;z<=4;z++)for(let y=y0;y<=y1;y++){const sh=x===-5||x===4||z===-5||z===4||y===y1;if(!sh||open&&open(x,y,z))continue;PUT(h,x,y,z,col(x,y,z));}};
 const ring=(h,y,r,col,cx=-.5,cz=-.5)=>{for(let k=0;k<64;k++){const an=k/64*6.283;PUT(h,Math.round(cx+Math.cos(an)*r),y,Math.round(cz+Math.sin(an)*r),col(k));}};
 let a;
 // ---------------- helmets ----------------
 if(a=A('helmet')){const h=p.head,c=a.c,s=a.skin,sk=SK(a,1);
  if(!['engraved','petal','facet'].includes(s))for(let x=h.x0;x<=h.x1;x++)for(let y=14;y<=h.y1;y++)for(let z=h.z0;z<=h.z1;z++)if(x<-5||x>4||z<-5||z>4||y>18||(s!=='leather'&&(z===-5||x===-5||x===4)&&y<14))put(h,x,y,z,null);
  if(!['engraved','petal','facet','leather'].includes(s))for(let x=h.x0;x<=h.x1;x++)for(let y=9;y<14;y++)for(let z=h.z0;z<=h.z1;z++)if(x<-5||x>4||z<-5||z>5)put(h,x,y,z,null);
  if(s==='leather'){hShell(h,14,18,sk,(x,y,z)=>z===4&&y<15&&x>-5&&x<4);for(const x of [-5,4])for(let y=10;y<=14;y++)for(let z=-1;z<=2;z++)put(h,x,y,z,y===10?c.d:c.b);
   for(let z=-4;z<=3;z++)if(z%2===0)put(h,-1,19,z,c.l);box(h,-4,15,5,3,15,6,c.d);for(const x0 of [-3,1]){box(h,x0,16,5,x0+1,17,5,'#2a2a34');put(h,x0,17,5,'#9fe8ff',1);put(h,x0+1,16,5,'#7fd0ff',1);}box(h,-4,16,5,-4,16,5,'#2a2a34');box(h,3,16,5,3,16,5,'#2a2a34');put(h,-1,16,5,'#2a2a34');put(h,0,16,5,'#2a2a34');}
  else if(s==='plate'){hShell(h,9,18,sk,(x,y,z)=>z===4&&((y>=12&&y<=13&&x>=-3&&x<=2)||(x>=-1&&x<=0&&y>=9&&y<=11)));box(h,-5,14,4,4,14,4,c.d);for(const x of [-3,2])put(h,x,10,4,'#3a3a48');for(const x of [-5,4])for(const y of [10,13,16])put(h,x,y,3,c.a);
   for(let z=-5;z<=4;z++){put(h,-1,19,z,c.l);put(h,0,19,z,c.l);if(z<=1)put(h,-1,20,z,c.d);}for(let k=0;k<5;k++)put(h,-1,21+(k>2?1:0),-4+k,'#d63a3a');}
  else if(s==='engraved'){ring(h,15,5.2,k=>[k%8<4?c.b:c.d]);ring(h,16,5.2,k=>[k%6===0?c.l:c.b]);for(const x of [-3,-1,1])for(let y=17;y<=18+(x===-1?1:0);y++)put(h,x+(x>0?1:0),y,4,c.b);put(h,-1,20,4,c.l);
   put(h,-1,16,5,c.a,1);put(h,0,16,5,c.a,1);for(const s2 of [-1,1]){const x0=s2<0?-6:5;for(let k=0;k<4;k++)for(let j=0;j<=k;j++)put(h,x0+s2*j,15+k,-1-k+j,k===3?'#ffffff':c.l);put(h,x0,14,0,c.d);}}
  else if(s==='petal'){ring(h,16,5,k=>[k%5===0?'#3f8a3a':'#5cbf4a']);for(let i=0;i<6;i++){const an=i/6*6.283+.3,fx=Math.round(-.5+Math.cos(an)*5.6),fz=Math.round(-.5+Math.sin(an)*5.6),pc=i%2?c.b:'#ffffff';
    for(const [dx,dy,dz] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]])put(h,fx+dx,17+dy,fz+dz,pc);put(h,fx,17,fz,'#ffd34e');}for(const [x,z] of [[-6,1],[5,-2],[1,5]])put(h,x,16,z,'#3f8a3a');}
  else if(s==='facet'){ring(h,15,5,k=>[k%4?c.d:c.b]);const sh=[[-1,4,7],[2,4,5],[-4,4,4],[4,1,5],[-5,-2,5],[3,-4,4],[-2,-5,4],[1,-2,3]];for(const [x,z,hh] of sh)for(let y=0;y<hh;y++){const w=y<hh-2?1:0;box(h,x,16+y,z,x+w,16+y,z,y===hh-1?'#ffffff':y%2?c.l:c.b,1);}put(h,-1,15,5,c.a,1);put(h,0,15,5,c.a,1);}
  else if(s==='warden'){hShell(h,9,18,sk,(x,y,z)=>false);for(const x0 of [-3,1]){put(h,x0,12,4,c.a,1);put(h,x0+1,12,4,c.a,1);put(h,x0+(x0<0?0:1),13,4,c.a,1);}for(let y=9;y<=11;y++)put(h,-1,y,4,c.d);
   for(const s2 of [-1,1]){const x0=s2<0?-5:4;for(let k=0;k<7;k++){const x=x0+s2*(1+k),y=15+Math.round(k*.8),z=-1-Math.round(k*.5);box(h,x,y,z,x,y+1,z+1,k>=5?c.a:k%2?c.b:c.d,k>=5);}}
   for(let z=-5;z<=4;z++)put(h,-1,19,z,z%2?c.a:c.d,z%2!==0);}
  else if(s==='ember'){hShell(h,10,18,sk,(x,y,z)=>z===4&&y<=11&&x>-4&&x<3);box(h,-4,12,4,3,12,4,c.a,1);put(h,-1,13,4,'#ffd34e',1);
   for(let z=-5;z<=4;z++){const hh=2+Math.round((4-z)*.5)+hx(z,1)%2;for(let y=0;y<hh;y++){put(h,-1,19+y,z,y>hh-2?'#ffd34e':y>1?'#ff8a2a':'#ff5a1a',1);if(y<hh-1)put(h,0,19+y,z,y>1?'#ff8a2a':'#c83a10',1);}}}
  else if(s==='glitch'){for(let x=-5;x<=4;x++)for(let z=-5;z<=4;z++)for(let y=10;y<=18;y++){const sh=x===-5||x===4||z===-5||z===4||y===18;if(!sh)continue;const off=y>=15&&y<=16?1:y>=17?-1:0;PUT(h,x+off,y,z,sk(x,y,z));}
   box(h,-5,12,4,4,12,4,c.a,1);for(let i=0;i<9;i++)put(h,-8+hx(i,1)%16,11+hx(i,2)%11,-7+hx(i,3)%14,['#ff2d9a','#2bff88','#5ff0ff'][i%3],1);}
  else if(s==='bark'){hShell(h,15,18,sk,(x,y,z)=>false);for(let x=-4;x<=3;x++)for(let y=9;y<=15;y++){const eye=(y===12||y===13)&&((x>=-3&&x<=-2)||(x>=1&&x<=2)),mouth=y===10&&x>=-2&&x<=1;if(mouth)continue;put(h,x,y,4,eye?c.a:(x+y)%3===0?c.d:c.b,eye);}
   for(const s2 of [-1,1]){let x=s2<0?-3:2,y=19,z=-1;for(let k=0;k<7;k++){put(h,x,y,z,'#4a3020');put(h,x,y,z-1,'#3a2418');if(k===3){for(let j=1;j<=3;j++)put(h,x+s2*j,y+j,z,'#4a3020');put(h,x+s2*4,y+4,z,'#5cbf4a');}x+=s2*(k%2);y++;}put(h,x,y,z,'#5cbf4a');put(h,x+s2,y,z,'#6fd05a');}for(let k=0;k<6;k++)put(h,-4+hx(k,4)%8,19,-4+hx(k,5)%8,'#4f7a3a');}
  else if(s==='gloop'){for(let x=-7;x<=6;x++)for(let y=12;y<=21;y++)for(let z=-7;z<=6;z++){const d=Math.hypot(x+.5,(y-14)*1.1,z+.5);if(d>6.6||d<5.7)continue;if(z>=3&&y<16)continue;put(h,x,y,z,y>=19&&x<0?c.l:hx(x,y,z)%6?c.b:c.d);}
   ring(h,21,3.2,k=>[c.a]);for(const [x,z] of [[-1,2],[-3,-1],[2,-1],[-1,-3]])box(h,x,22,z,x,23,z,c.a);put(h,-1,22,3,'#ff4d6d',1);for(const x of [-6,5])for(let y=11;y<=13;y++)put(h,x,y,1,c.l);}}
 // ---------------- chestplates ----------------
 if(a=A('chest')){const b=p.body,c=a.c,s=a.skin,sk=SK(a,2);
  const shell=(x0,x1,z0,z1,y0,y1,col,skip)=>{for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){if(!(x===x0||x===x1||z===z0||z===z1||y===y1))continue;if(skip&&skip(x,y,z))continue;PUT(b,x,y,z,col(x,y,z));}};
  const pad=(fn)=>{for(const [ar,x0,sd] of [[p.armL,-6,-1],[p.armR,3,1]])fn(ar,x0,sd);};
  if(s==='leather'){shell(-4,3,-3,2,5,8,sk);box(b,-4,5,-3,3,5,2,c.d);put(b,-1,5,3,'#ffd34e');put(b,0,5,3,'#ffd34e');for(let y=6;y<=8;y++){put(b,-1,y,3,(y%2)?c.a:c.d);put(b,0,y,3,(y%2)?c.d:c.a);}pad((ar,x0)=>{box(ar,x0+1,4,-2,x0+2,5,1,c.d);});}
  else if(s==='plate'){shell(-4,3,-3,2,5,9,sk);for(let y=6;y<=9;y++){put(b,-1,y,3,c.l);put(b,0,y,3,c.l);}pad((ar,x0,sd)=>{for(let l=0;l<3;l++)box(ar,x0-(sd<0?l:0),9-l,-2,x0+2+(sd>0?l:0),9-l,1,l===0?c.l:c.b);box(ar,x0,10,-1,x0+2,10,0,c.l);put(ar,sd<0?x0-2:x0+4,7,0,c.a);});}
  else if(s==='engraved'){shell(-4,3,-3,2,5,9,sk);for(let x=-5;x<=4;x++)for(let z=-4;z<=3;z++)if(x===-5||x===4||z===-4||z===3)put(b,x,9,z,c.l);for(let x=-4;x<=3;x++)if(x%2===0)put(b,x,4,2,c.b);
   for(const [x,y] of [[-1,8],[-2,7],[1,7],[-1,6],[0,8],[0,6]])put(b,x,y,3,c.l);put(b,-1,7,3,c.a,1);put(b,0,7,3,c.a,1);for(let x=-3;x<=2;x++)for(let y=2;y<=8;y++)put(b,x,y,-4,x===-3||x===2?c.b:'#b02a3a');pad((ar,x0)=>box(ar,x0,8,-2,x0+2,9,1,c.b));}
  else if(s==='petal'){shell(-4,3,-3,2,5,9,sk);for(let i=0;i<22;i++){const x=-4+hx(i,7)%8,y=5+hx(i,8)%5,z=hx(i,9)%2?3:-4;put(b,x,y,z,i%3?c.b:'#ffffff');}put(b,-1,8,3,'#ffd34e');for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])put(b,-1+dx,8+dy,4,'#ffffff');
   pad((ar,x0,sd)=>{for(let k=0;k<4;k++)box(ar,sd<0?x0-k:x0+2+k,9,-1+(k>>1),sd<0?x0-k:x0+2+k,9,0,k===3?'#6fd05a':'#3f8a3a');});}
  else if(s==='facet'){shell(-4,3,-3,2,5,9,sk);box(b,-1,6,3,0,8,3,c.a,1);put(b,-1,7,4,'#ffffff',1);put(b,0,7,4,c.l,1);
   pad((ar,x0,sd)=>{box(ar,x0,8,-2,x0+2,9,1,c.d);for(const [ox,oz,hh] of [[0,0,4],[1,-1,3],[2,1,2]])for(let y=0;y<hh;y++)put(ar,x0+(sd<0?ox-y:2-ox+y),10+y,oz,y===hh-1?'#ffffff':c.l,1);});}
  else if(s==='warden'){shell(-4,3,-3,2,5,9,(x,y,z)=>[c.b]);for(let y=5;y<=8;y++){if(y%2)continue;for(let x=-4;x<=3;x++){if(x===-1||x===0)continue;put(b,x,y,3,'#d8e8e8');}}for(let y=5;y<=9;y++){put(b,-1,y,3,c.d);put(b,0,y,3,c.d);}
   box(b,-1,6,4,0,7,4,c.a,1);put(b,-1,7,5,'#ffffff',1);for(const x of [-4,3])for(let y=5;y<=9;y++)if(y%2)put(b,x,y,-3,c.a,1);
   pad((ar,x0,sd)=>{box(ar,x0,8,-2,x0+2,9,1,c.d);let x=sd<0?x0:x0+2,y=10;for(let k=0;k<5;k++){put(ar,x,y,0,k===4?c.a:c.l,k===4);if(k<2)y++;else x+=sd;}});}
  else if(s==='ember'){shell(-4,3,-3,2,5,9,sk);box(b,-2,6,3,1,8,3,c.d);box(b,-1,6,3,0,8,3,c.a,1);put(b,-1,7,4,'#ffd34e',1);for(const [x,y] of [[-2,9],[1,5],[-3,6],[2,8]])put(b,x,y,3,c.a,1);
   pad((ar,x0)=>{box(ar,x0,8,-2,x0+2,9,1,c.d);box(ar,x0,10,-1,x0+1,11,0,'#3a3a48');for(let k=0;k<3;k++)put(ar,x0+(k%2),12+k,-1+(k>>1),k===2?'#ffd34e':'#ff8a2a',1);});}
  else if(s==='glitch'){for(let x=-4;x<=3;x++)for(let y=5;y<=9;y++)for(let z=-3;z<=2;z++){if(!(x===-4||x===3||z===-3||z===2||y===9))continue;const off=y<=6?-1:y>=8?1:0;PUT(b,x+off,y,z,sk(x,y,z));}box(b,-4,7,3,3,7,3,c.a,1);
   for(let i=0;i<8;i++)put(b,-7+hx(i,11)%14,4+hx(i,12)%8,-5+hx(i,13)%10,['#ff2d9a','#2bff88','#5ff0ff','#14001c'][i%4],i%4!==3);pad((ar,x0)=>box(ar,x0,8,-2,x0+2,9,1,c.d));}
  else if(s==='bark'){shell(-4,3,-3,2,5,9,sk);box(b,-1,6,3,0,7,3,'#3a2418');put(b,-1,7,4,c.a,1);put(b,0,6,4,c.a,1);for(let i=0;i<6;i++)put(b,-4+hx(i,14)%8,9,-3+hx(i,15)%6,'#4f7a3a');
   pad((ar,x0,sd)=>{box(ar,x0,8,-2,x0+2,9,1,c.d);let x=sd<0?x0+1:x0+1,y=10,z=-1;for(let k=0;k<6;k++){put(ar,x,y,z,'#4a3020');y++;if(k%2)x+=sd;}put(ar,x,y,z,'#5cbf4a');put(ar,x+sd,y,z,'#6fd05a');put(ar,x,y,z+1,'#5cbf4a');});}
  else if(s==='gloop'){for(let x=-5;x<=4;x++)for(let y=4;y<=9;y++)for(let z=-4;z<=3;z++){const e=((x+.5)/5)**4+((z+.5)/4)**4;if(e>1.05||e<.45&&y<9)continue;put(b,x,y,z,y>=8&&x<-1?c.l:hx(x,y,z)%7?c.b:c.d);}box(b,-5,5,-4,4,5,3,c.a);put(b,-1,5,4,'#ff4d6d',1);put(b,0,5,4,c.a);
   for(const [x,z,l] of [[-5,1,2],[4,-2,3],[2,3,2]])for(let k=0;k<l;k++)put(b,x,4-k,z,c.b);pad((ar,x0)=>box(ar,x0,8,-2,x0+2,9,1,c.b));}}
 // ---------------- leggings ----------------
 if(a=A('legs')){const c=a.c,s=a.skin,sk=SK(a,4);for(const [lg,x0,sd] of [[p.legL,-3,-1],[p.legR,1,1]]){
  const wrap=(col)=>{for(let x=x0-1;x<=x0+2;x++)for(let y=2;y<=3;y++)for(let z=-2;z<=1;z++){if(!(x===x0-1||x===x0+2||z===-2||z===1))continue;PUT(lg,x,y,z,col(x,y,z));}};
  if(s==='leather'){for(let x=x0;x<=x0+1;x++)for(let y=2;y<=3;y++)for(let z=-1;z<=0;z++)PUT(lg,x,y,z,sk(x,y,z));put(lg,x0,3,1,c.d);put(lg,x0+1,2,1,c.d);put(lg,x0,2,1,c.l);}
  else if(s==='plate'){wrap(sk);box(lg,x0,2,2,x0+1,2,2,c.l);put(lg,x0,3,2,c.a);}
  else if(s==='engraved'){wrap(sk);for(let x=x0-1;x<=x0+2;x++){put(lg,x,4,2,c.b);put(lg,x,3,2,x%2?c.l:c.b);}}
  else if(s==='petal'){for(let x=x0-1;x<=x0+2;x++)for(let z=-2;z<=1;z++){if(!(x===x0-1||x===x0+2||z===-2||z===1))continue;put(lg,x,3,z,(x+z)%2?c.b:'#ffffff');put(lg,x+(x<x0?-1:x>x0+1?1:0),2,z+(z<-1?-1:z>0?1:0),c.b);}}
  else if(s==='facet'){wrap(sk);for(let k=0;k<3;k++)put(lg,x0+(k%2),2+k,2+(k>>1),k===2?'#ffffff':c.l,1);}
  else if(s==='warden'){wrap(()=>[c.b]);for(let y=2;y<=3;y++)put(lg,x0+(sd<0?0:1),y,2,c.a,1);box(lg,x0,4,2,x0+1,4,2,'#d8e8e8');put(lg,x0+(sd<0?0:1),5,2,'#d8e8e8');}
  else if(s==='ember'){wrap(sk);box(lg,x0,2,2,x0+1,2,2,c.a,1);put(lg,x0,3,2,'#ffd34e',1);}
  else if(s==='glitch'){for(let x=x0-1;x<=x0+2;x++)for(let y=2;y<=3;y++)for(let z=-2;z<=1;z++){if(!(x===x0-1||x===x0+2||z===-2||z===1))continue;PUT(lg,x+(y===3?sd:0),y,z,sk(x,y,z));}put(lg,x0+sd*3,1,0,c.a,1);}
  else if(s==='bark'){for(let k=0;k<10;k++){const an=k*.9,x=Math.round(x0+.5+Math.cos(an)*1.6),z=Math.round(-.5+Math.sin(an)*1.6);put(lg,x,1+Math.floor(k/3),z,k%3?'#4a3020':'#5a3a28');}put(lg,x0,3,2,'#5cbf4a');}
  else if(s==='gloop'){wrap(()=>[c.b]);for(const [dx,l] of [[0,2],[1,1]])for(let k=0;k<l;k++)put(lg,x0+dx,1-k,2,c.l);}}}
 // ---------------- boots ----------------
 if(a=A('boots')){const c=a.c,s=a.skin;for(const [lg,x0,sd] of [[p.legL,-3,-1],[p.legR,1,1]]){
  const base=(col,d)=>{for(let x=x0;x<=x0+1;x++)for(let z=-1;z<=1;z++){put(lg,x,0,z,d);put(lg,x,1,z,col);}put(lg,x0,0,2,d);put(lg,x0+1,0,2,d);};
  if(s==='leather'){base(c.b,c.d);for(let x=x0-1;x<=x0+2;x++)for(let z=-2;z<=2;z++)if(x===x0-1||x===x0+2||z===-2||z===2)put(lg,x,2,z,hx(x,z)%3?'#f4ede0':'#d8ccb8');}
  else if(s==='plate'){base(c.b,c.d);put(lg,x0,0,3,c.l);put(lg,x0+1,0,3,c.l);put(lg,x0,1,2,c.l);put(lg,x0+1,1,2,c.l);}
  else if(s==='engraved'){base(c.b,c.d);const wx=sd<0?x0-1:x0+2;for(let k=0;k<3;k++)for(let j=0;j<=k;j++)put(lg,wx+sd*j,1+k,-1-k+j,k===2?'#ffffff':c.l);}
  else if(s==='petal'){base('#5cbf4a','#3f8a3a');for(let z=-2;z<=3;z++){put(lg,x0-1,0,z,'#6fd05a');put(lg,x0+2,0,z,'#6fd05a');}put(lg,x0,1,2,c.b);put(lg,x0+1,1,2,'#ffffff');put(lg,x0,2,2,'#ffd34e');}
  else if(s==='facet'){base(c.b,c.d);for(let k=0;k<3;k++)put(lg,x0+(sd<0?0:1),1+k,-2-k,k===2?'#ffffff':c.l,1);put(lg,x0,0,2,c.a,1);put(lg,x0+1,0,2,c.a,1);}
  else if(s==='warden'){base(c.b,c.d);for(const x of [x0-1,x0,x0+1,x0+2])if(x!==x0-1&&x!==x0+2||true){put(lg,x,0,3,'#d8e8e8');}put(lg,x0,0,4,'#d8e8e8');put(lg,x0+1,0,4,'#d8e8e8');put(lg,x0,1,1,c.a,1);}
  else if(s==='ember'){base(c.b,c.d);for(let k=0;k<4;k++)put(lg,x0+(k%2),1+k,-2-(k>>1),k>2?'#ffd34e':'#ff8a2a',1);}
  else if(s==='glitch'){for(let x=x0;x<=x0+1;x++)for(let z=-1;z<=2;z++){put(lg,x+(z>0?sd:0),0,z,c.d);put(lg,x,1,z,z===2?c.a:c.b,z===2);}}
  else if(s==='bark'){base(c.b,c.d);for(const [dx,dz] of [[-1,2],[2,2],[-1,-2],[2,-2],[0,3]])put(lg,x0+dx,0,dz,'#4a3020');}
  else if(s==='gloop'){base(c.b,c.d);for(let x=x0-1;x<=x0+2;x++)for(let z=-2;z<=3;z++)if(x===x0-1||x===x0+2||z===-2||z===3)put(lg,x,0,z,c.l);}}}}

function humanoid(o){const mk=()=>V(-12,-2,-12,12,36,12);const legL=mk(),legR=mk(),body=mk(),armL=mk(),armR=mk(),head=mk(),wep=mk(),extra=mk();
 for(const [v,x] of [[legL,-3],[legR,1]]){box(v,x,1,-1,x+1,3,0,o.pants);box(v,x,0,-1,x+1,0,1,o.shoe);}
 box(body,-3,4,-2,2,8,1,o.cloth);box(body,-3,4,-2,2,4,1,o.belt||mix(o.cloth,'#000',.3));
 for(const [v,x] of [[armL,-5],[armR,3]]){box(v,x,5,-1,x+1,8,0,o.sleeve||o.cloth);box(v,x,4,-1,x+1,4,0,o.hand||o.skin);}
 box(head,-4,9,-4,3,16,3,o.skin);face(head,o);if(o.hair)hair(head,o.hair,o.style,o);
 if(o.decor)o.decor({legL,legR,body,armL,armR,head,extra});
 if(o.wep)buildWeapon(o.wep,wep,4,4,0);
 if(o.armor)armorVox({legL,legR,body,armL,armR,head},o.armor,o.style);if(o.after)o.after({body,armL,armR,head});
 const P=[part('legL',legL,[-2,4,0]),part('legR',legR,[2,4,0]),part('body',body,[0,4,0]),part('armL',armL,[-4,9,0],'body'),part('armR',armR,[4,9,0],'body'),part('head',head,[0,9,0],'body')];
 if(o.wep)P.push(part('wep',wep,[4,4.5,0.5],'armR'));
 if(o.extra)P.push(part(o.extra,extra,o.exPiv||[0,8,0],o.exPar||'body'));
 if(o.more)o.more(P);
 return P;}
const MOMO={skin:'#ffe0c2',hair:'#ff7aa8',style:'momo',eye:'#2b1d2e',big:1,blush:'#ff9aa0',cloth:'#5ac8fa',belt:'#3a8ac8',pants:'#3a2a4a',shoe:'#2b1d2e',side:9,
 decor:p=>{box(p.body,-1,6,1,0,7,1,'#ffd34e',1);box(p.body,-3,5,1,2,5,1,'#ffffff');box(p.armL,-5,8,-1,-4,8,0,'#7fd8ff');box(p.armR,3,8,-1,4,8,0,'#7fd8ff');}};
const ROOK={skin:'#2e5c6e',cloth:'#3e4a5e',pants:'#1d2430',shoe:'#14202a',hand:'#8a93a8',sleeve:'#3e4a5e',extra:'cape',exPiv:[0,8.5,-2.5],
 decor:p=>{const h=p.head;box(h,-4,11,3,3,13,3,'#14202a');for(const x of [-3,-2,1,2])put(h,x,12,3,'#ffd34e',1);box(h,-4,13,-3,-4,16,3,'#6fb8c8');box(h,-3,16,-3,3,16,-3,'#6fb8c8');put(h,-4,9,3,'#ffd34e');put(h,3,9,3,'#ffd34e');
  for(let z=-4;z<=3;z++){const t=Math.round(1+(3-z)*.3);box(h,-1,17,z,0,16+t,z,'#3a2a5a');}box(h,-1,21,-4,0,21,-3,'#ff7aa8');
  box(p.body,-2,6,1,1,8,1,'#8a93a8');box(p.body,-1,7,1,0,7,1,'#ffd34e',1);box(p.armL,-6,8,-1,-4,9,1,'#8a93a8');box(p.armR,3,8,-1,5,9,1,'#8a93a8');
  for(let x=-3;x<=2;x++)for(let y=0;y<=8;y++)if(y>(x%2===0?0:1))put(p.extra,x,y,-3,y===8?'#5a3a7a':'#3a2a5a');}};

/* ---- villagers (from the game's villager sheet) ---- */
const NPC={
 elder:{n:'Elder Bramble',d:'Village elder. Becomes Bramble Unbound',skin:'#f1c9a5',hair:'#e8e8f0',style:'bald',beard:1,eye:'#3a5a8a',cloth:'#4f8a4f'},
 pip:{n:'Pip',d:'Slime-stomping kid',skin:'#ffd9b8',hair:'#c0603a',style:'cap',cap:'#3a7bd5',cloth:'#f4a259'},
 smith:{n:'Oda the Smith',d:'Upgrades relics for gems',skin:'#8d5a3b',hair:'#2a1a14',style:'bandana',band:'#d63a3a',beard:1,cloth:'#5a4a3a',apron:'#7a4a2a'},
 zahra:{n:'Zahra',d:'Charm trader of the dunes',skin:'#b07a50',hair:'#1a1410',style:'bun',cloth:'#3ad8c8',eye:'#3a2a1a'},
 nima:{n:'Nima',d:'Worried dune guide',skin:'#c88a5a',hair:'#2a1a10',style:'bandana',band:'#ffd34e',cloth:'#c8603a'},
 tarek:{n:'Tarek',d:'Nima\'s lost brother',skin:'#c88a5a',hair:'#2a1a10',style:'cap',cap:'#3a7bd5',cloth:'#e8c070'},
 brom:{n:'Brom',d:'Crystal hunter',skin:'#e8b898',hair:'#8a5a3a',style:'helmet',beard:1,cloth:'#4a4880'},
 dorn:{n:'Dorn',d:'Pump-works miner',skin:'#e8b898',hair:'#3a2a1a',style:'miner',beard:1,cloth:'#7a5a3a'},
 fern:{n:'Fern',d:'Pell\'s little sister',skin:'#ffe0c2',hair:'#c8603a',style:'bun',cloth:'#4f8f36'},
 lumi:{n:'Lumi',d:'Lost miner at the deep camp',skin:'#ffe0c2',hair:'#ffd34e',style:'miner',cloth:'#7a5a9a'},
 lila:{n:'Lila',d:'Tulip gardener',skin:'#ffe0c2',hair:'#ff8fb8',style:'bun',glasses:1,eye:'#3a7a4a',cloth:'#9b6bd6'},
 sven:{n:'Sven',d:'Mountain ranger of Snowhollow',skin:'#f1c9a5',hair:'#d8a050',style:'helmet',beard:1,eye:'#3a5a8a',cloth:'#3a6a8a'},
 olga:{n:'Olga',d:'Fur trader of Snowhollow',skin:'#f4d0b0',hair:'#e8e8f0',style:'bun',eye:'#3a5a8a',cloth:'#b8483a'},
 nils:{n:'Nils',d:'Sven\'s lost apprentice',skin:'#ffd9b8',hair:'#c8a050',style:'cap',cap:'#d63a3a',cloth:'#4a7ab8'},
 tamsin:{n:'Guard Tamsin',d:'Watches the cave road',skin:'#e8b48a',hair:'#3a3a48',style:'helmet',scar:1,eye:'#4a2a1a',cloth:'#6b7a8f'},
 pell:{n:'Pell the Innkeeper',d:'Runs Lantern Rest',skin:'#f3c7a0',hair:'#7a4a2a',style:'short',stache:1,cloth:'#c8553d',apron:'#f4ede0'},
 gus:{n:'Old Gus',d:'Retired skyreef miner',skin:'#d9a27a',hair:'#bfbfbf',style:'miner',beard:1,cloth:'#6b5a3a'},
 wren:{n:'Captain Wren',d:'Airship captain',skin:'#ffd2b0',hair:'#2a2a3a',style:'captain',hat:'#2a3a6a',eye:'#3a7bd5',cloth:'#2f4a6a'},
 ivo:{n:'Scholar Ivo',d:'Studies the creatures of the realm',skin:'#c68f6a',hair:'#1a1a1a',style:'long',long:1,glasses:1,cloth:'#7a3a6a'},
 nan:{n:'Mossy Nan',d:'Bog herbalist',skin:'#e8c8a0',hair:'#9aa88a',style:'bun',eye:'#4a6a3a',cloth:'#4a6a4a',apron:'#8a6a4a'}};
function villager(id,extra={}){const q=NPC[id];return humanoid({...q,pants:mix(q.cloth,'#1a1020',.45),shoe:'#4a3020',...extra,
 decor:p=>{if(q.apron){box(p.body,-2,4,1,1,8,1,q.apron);}if(id==='elder'){box(p.legL,-3,1,-1,-2,3,0,q.cloth);box(p.legR,1,1,-1,2,3,0,q.cloth);box(p.body,-3,4,-2,2,4,1,'#c9a27a');}
  if(id==='wren'){box(p.body,-1,5,1,0,8,1,'#ffd34e');}if(id==='tamsin'){box(p.body,-2,5,1,1,8,1,'#a7b0c0');}if(extra.decor2)extra.decor2(p);}});}

/* ---- enemies, using the game's palettes ---- */
const ME=['#d23cff','#2bff88'];
function mp(pal,t){if(!t)return pal;const o={};for(const k in pal){const c=pal[k];o[k]=(k==='e'||k==='y')?(t>1?'#ff2d4d':c):(k==='o'||k==='w'||k==='k')?c:mix(c,ME[t-1],t===1?.45:.6);}return o;}
const SLP={o:'#123a1c',g:'#6ee06e',l:'#c8ffb0',w:'#ffffff',k:'#0c2410',m:'#1d5a2a',h:'#3fae4f'};
const BTP={o:'#1a0f2e',v:'#7d4dff',p:'#a36cff',e:'#ffe066',k:'#ffd0e0'};
const SKP={s:'#fff4e0',o:'#3a1a0a',r:'#ff8a3c',w:'#ffffff',k:'#2a0a00',m:'#7a2a0a',d:'#5a2a10'};
const OWP={o:'#0f1a26',u:'#3c6e8f',l:'#a8d0e6',w:'#ffffff',y:'#c06bff',q:'#ffb347'};
function glitchBits(t,R=10,cy=8,n=10){const v=V(-30,-5,-30,30,40,30);if(!t)return v;const r=rnd(77+t);for(let i=0;i<n*t;i++){const a=r()*6.28,d=R+r()*5,c=['#ff2d9a','#2bff88','#5ff0ff','#14001c'][i%4];const x=Math.cos(a)*d,z=Math.sin(a)*d,y=cy+(r()-.5)*R*1.4,s=r()<.4?1:0;box(v,x,y,z,x+s,y+s,z+s,c,c!=='#14001c');}return v;}
function slime(t,o={}){const P=mp(SLP,t),v=V(-10,-1,-10,10,18,10),R=k=>((Math.abs(k+.5))/7),dark=mix(P.g,'#0c2410',.25);
 const inside=(x,y,z)=>{const e=R(x)**4+R(z)**4;if(e>1.02)return false;if(y>10)return false;if(y===10&&e>.45)return false;if(y===9&&e>.75)return false;return y>=0;};
 for(let z=-8;z<=8;z++)for(let y=0;y<=10;y++)for(let x=-8;x<=8;x++){if(!inside(x,y,z))continue;const h=hx(x,y,z)%100;let c=dark;
  if(y<=1)c=P.m;else if(y<=3&&h<45)c=P.h;else if(y>=8&&x<=-1&&z>=0)c=P.g;if(y>=9&&x>=-4&&x<=-3&&z>=2&&z<=3)c=mix(P.l,'#ffffff',.3);
  if(h<5&&y>2&&y<8)c=mix(dark,'#000000',.3);put(v,x,y,z,c);}
 // toxic goo puddle and drips
 for(let z=-9;z<=8;z++)for(let x=-9;x<=8;x++){const e=R(x)**4+R(z)**4;if(e>1.02&&e<1.9&&hx(x,z,3)%5)put(v,x,0,z,P.m);}
 for(const [x,z,l] of [[-7,-2,4],[6,3,3],[-3,-7,5],[2,-7,3],[6,-4,4],[-7,4,3]]){for(let k=0;k<l;k++)put(v,x+(x>4?1:x<-6?-1:0),7-k,z+(z<-6?-1:0),k===l-1?P.l:P.g);}
 // angry face: heavy brows, glowing slit eyes, jagged grin full of fangs
 const eye=t>1?'#ff2d4d':t?'#ff6bf0':'#e8ff4a';
 for(const [ex,dir] of [[-5,1],[2,-1]]){for(let k=0;k<4;k++)put(v,ex+k,8-(dir>0?k>>1:(3-k)>>1),7,'#0c1a0e');box(v,ex,5,7,ex+3,6,7,'#0c1a0e');put(v,ex+(dir>0?2:1),5,7,eye,1);put(v,ex+(dir>0?1:2),6,7,eye,1);}
 box(v,-5,1,7,4,3,7,'#140a10');for(let x=-5;x<=4;x++){if(x%2===0)put(v,x,3,7,'#f4ede0');else put(v,x,1,7,'#f4ede0');}put(v,-5,4,7,'#140a10');put(v,4,4,7,'#140a10');put(v,-1,2,7,'#a83a4a');put(v,0,2,7,'#a83a4a');
 for(const [x,z] of [[-3,-2],[2,1],[-1,4],[3,-4],[-5,2],[4,3]])box(v,x,10,z,x,11+((x+z)&1),z,t>1?'#2bff88':mix(P.h,'#000000',.2),t>1);
 if(t===1){box(v,-8,4,-6,-8,5,-3,'#14001c');box(v,7,6,1,7,7,3,'#ff2d9a',1);box(v,-3,9,-6,-2,9,-5,'#14001c');}
 return [part('body',v,[0,0,0],-1,{noise:.05}),part('gl',glitchBits(t,11,6),[0,6,0])];}
function bat(t){const P=mp(BTP,t),b=V(-4,-2,-4,4,9,4),wl=V(-14,-2,-2,0,10,2),wr=V(0,-2,-2,14,10,2),ey=V(-4,-2,-4,4,9,4),eyR=V(-4,-2,-4,4,9,4);
 box(b,-3,0,-2,2,5,2,(x,y)=>y<=1?mix(P.p,'#000',.25):P.p);box(b,-3,6,-1,-2,6,0,P.o);put(b,-3,7,0,P.o);box(b,1,6,-1,2,6,0,P.o);put(b,2,7,0,P.o);
 box(b,-1,1,2,0,1,2,P.k);put(b,-1,0,2,'#ffffff');put(b,0,0,2,'#ffffff');box(b,-2,-1,0,-2,-1,0,P.o);box(b,1,-1,0,1,-1,0,P.o);
 for(const [v,e] of [[ey,P.e],[eyR,'#ff4d6d']]){put(v,-2,3,3,e,1);put(v,1,3,3,e,1);}
 for(const [v,s] of [[wl,-1],[wr,1]])for(let i=1;i<=10;i++){const top=3+Math.round(Math.sin(i/10*Math.PI)*3.5),bot=1+(i%3===0?1:0)+Math.round(i*.25);for(let y=bot;y<=top;y++)put(v,s*(2+i),y,0,(i%3===0||y===top)?P.o:P.v);}
 if(t>1)for(let i=0;i<4;i++){put(b,-2+i,6,-2,'#2bff88',1);}
 return [part('body',b,[0,3,0]),part('wl',wl,[-3,4,0],'body'),part('wr',wr,[3,4,0],'body'),part('eyes',ey,[0,3,0],'body',{alt:eyR}),part('gl',glitchBits(t,9,4),[0,4,0])];}
function burr(t){const P=mp(SKP,t),b=V(-10,-4,-10,10,18,10),f=V(-6,-1,-6,6,4,6);const cy=7;
 for(let z=-6;z<=6;z++)for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++)if(x*x+y*y+z*z<=37)put(b,x,cy+y,z,y<-3?mix(P.r,'#000',.25):(y>3&&x<0)?mix(P.r,'#fff',.25):P.r);
 for(let dz=-1;dz<=1;dz++)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy&&!dz)continue;if(dz===1&&dy<=0&&Math.abs(dx)<1)continue;if(dy===-1&&!dx&&!dz)continue;const l=Math.hypot(dx,dy,dz);for(let r=6;r<=9;r++)put(b,dx/l*r,cy+dy/l*r,dz/l*r,r>=8?'#ffffff':P.s);}
 for(const ex of [-3,1]){box(b,ex,cy+1,6,ex+1,cy+2,6,P.k);put(b,ex,cy+2,6,P.w);}if(t>1){put(b,-2,cy+1,6,'#ff2d4d',1);put(b,2,cy+1,6,'#ff2d4d',1);}
 box(b,-3,cy-3,6,2,cy-2,6,P.m);put(b,-2,cy-2,6,'#ffffff');put(b,1,cy-2,6,'#ffffff');put(b,-1,cy-3,6,'#ffffff');
 box(f,-4,0,-1,-2,1,2,P.d);box(f,1,0,-1,3,1,2,P.d);
 return [part('body',b,[0,cy,0]),part('feet',f,[0,0,0]),part('gl',glitchBits(t,11,7),[0,7,0])];}
function owl(t){const P=mp(OWP,t),b=V(-9,-1,-6,9,18,8),wl=V(-9,0,-5,-5,14,5),wr=V(5,0,-5,9,14,5),ey=V(-9,-1,-6,9,18,8),eyA=V(-9,-1,-6,9,18,8),orb=V(-4,-4,-4,4,4,4);
 box(b,-6,2,-4,5,14,4,(x,y,z)=>{if(z===4&&y>=3&&y<=8&&x>=-4&&x<=3)return (x+y)%3===0?P.u:P.l;return y>=12&&x<-2?mix(P.u,'#fff',.15):P.u;});
 for(const [x,z] of [[-6,-4],[5,-4],[-6,4],[5,4]]){put(b,x,14,z,null);put(b,x,2,z,null);}
 box(b,-6,15,-2,-5,16,1,P.o);put(b,-6,17,-1,P.o);box(b,4,15,-2,5,16,1,P.o);put(b,5,17,-1,P.o);
 box(b,-1,8,5,0,9,5,P.q);put(b,-1,7,5,P.q);box(b,-3,0,0,-2,1,2,P.q);box(b,1,0,0,2,1,2,P.q);put(b,-3,0,3,P.o);put(b,2,0,3,P.o);
 for(const [v,w,iy] of [[ey,P.w,P.y],[eyA,'#ffd0ff','#ff6bf0']])for(const cx of [-3,2]){for(let y=9;y<=13;y++)for(let x=cx-2;x<=cx+2;x++){const d=Math.abs(x-cx)+Math.abs(y-11);if(d<=3)put(v,x,y,5,d<=1?iy:w,d<=1);}put(v,cx,11,6,'#1a0a24');}
 for(const [v,x] of [[wl,-7],[wr,6]]){box(v,x,4,-3,x,12,3,(xx,y,z)=>y<=5&&(z+y)%2?P.o:mix(P.u,'#000',.2));}
 ball(orb,0,0,0,3.2,'#ff6bf0',1);box(orb,-1,-1,-1,1,1,1,'#ffffff',1);
 return [part('body',b,[0,0,0]),part('wl',wl,[-6,12,0],'body'),part('wr',wr,[6,12,0],'body'),part('eyes',ey,[0,11,5],'body',{alt:eyA}),part('orb',orb,[0,0,0],'body'),part('gl',glitchBits(t,11,9),[0,9,0])];}
function bramble(){const T=V(-34,-6,-30,34,58,30),jaw=V(-16,-14,-4,16,30,22),aL=V(-60,0,-14,0,50,14),aR=V(0,0,-14,60,50,14),can=V(-62,40,-40,62,100,40),gl=V(-60,-6,-40,60,100,40);
 const rr=rnd(9),R=y=>y<8?12+(8-y)*1.4:y<30?12-Math.sin((y-8)/22*Math.PI)*1.2:12+(y-30)*.1;
 for(let y=-4;y<=56;y++){const r=R(y);for(let z=-20;z<=20;z++)for(let x=-24;x<=24;x++){const d=Math.hypot(x,z*1.12);if(d>r)continue;const th=Math.atan2(z,x),g=((th*7/Math.PI+Math.sin(y*.13)*.25)%1+1)%1;
  let c=g<.16?'#2e1c12':g<.24?'#7f5639':['#5a3a28','#4a3020','#634130'][hx(x,y,z)%3];if(y<10&&hx(x,y,z)%7===0)c='#4f7a3a';put(T,x,y,z,c);}}
 for(let k=0;k<7;k++){const a=k/7*6.283+.3,ln=18+rr()*10;line(T,[Math.cos(a)*10,4,Math.sin(a)*9],[Math.cos(a)*(10+ln),-3,Math.sin(a)*(9+ln)],'#4a3020',t=>Math.max(1,3.2-t*2.4));}
 const fz=(x,y)=>{for(let z=20;z>=0;z--)if(get(T,x,y,z))return z;return 12;};
 for(const ex of [-6,6]){for(let y=34;y<=42;y++)for(let x=ex-5;x<=ex+5;x++){const e=((x-ex)/5)**2+((y-38)/4.2)**2;if(e<=1){const z=fz(x,y);put(T,x,y,z,'#140a06');put(T,x,y,z-1,'#140a06');}}
  const z0=fz(ex,38)+1;for(let y=35;y<=41;y++)for(let x=ex-2;x<=ex+2;x++){const k=Math.abs(x-ex)+Math.abs(y-38)*.6;if(k<2.6)put(T,x,y,z0-1,k<1?'#fff4d0':y>38?'#ffb347':'#ffd34e',1);}
  for(let x=ex-3;x<=ex+3;x+=2)box(T,x,34,z0,x,42,z0,'#26262e');box(T,ex-3,42,z0,ex+3,42,z0,'#26262e');box(T,ex-3,34,z0,ex+3,34,z0,'#26262e');box(T,ex,36,z0,ex,40,z0,'#1a0006');}
 for(let i=0;i<=12;i++){for(const s of [-1,1]){const x=s*(13-i),y=44-Math.round(i*.35),z=fz(x,y)+1;box(T,x,y,z,x,y+1,z+1,'#2a180e');if(i%4===0)box(T,x,y+2,z,x,y+4,z,'#2a180e');}}
 box(T,-2,29,fz(0,30)+1,1,32,fz(0,30)+2,'#2a180e');
 for(let y=20;y<=27;y++)for(let x=-10;x<=10;x++){const z=fz(x,y);put(T,x,y,z,y<23?'#ff9a3c':'#140608',y<23);put(T,x,y,z-1,'#ffb347',1);}
 for(let x=-10;x<=9;x+=3)for(let k=0;k<3;k++)box(T,x+k*.5,27-k,fz(x,27)+1,x+2-k*.5,27-k,fz(x,27)+1,'#e8e0d0');
 // jaw: lower teeth and the V beard
 const jz=fz(0,19)+1;for(let x=-10;x<=10;x++){box(jaw,x,16,jz-3,x,19,jz,'#3a2418');if(x%3===0)for(let k=0;k<3;k++)put(jaw,x,20+k,jz,'#d8cfbf');if(x%2===0){const ln=Math.max(3,Math.round(15-Math.abs(x)*1.2));box(jaw,x,16-ln,jz,x,15,jz,(Math.abs(x)%4===0)?'#9a9aa8':'#c9c9d4');put(jaw,x,16-ln-1,jz,'#7a7a8a');}}
 // glowing veins
 for(let k=0;k<5;k++){let a=rr()*6.283,y=2;if(Math.sin(a)>.55)a+=1.4;for(let i=0;i<26;i++){const r=R(y),x=Math.cos(a)*r,z=Math.sin(a)*r/1.12;if(!(z>6&&y>14&&y<48))put(T,x,y,z,'#e0782a',1);y+=1.6;a+=(rr()-.5)*.12;}}
 // arms
 for(const [v,s] of [[aL,-1],[aR,1]]){let p=[s*10,34,0];for(let i=0;i<30;i++){const q=[s*(12+i*1.7),34+Math.sin(i*.12)*7-i*.55,Math.sin(i*.2)*2];line(v,p,q,'#4a3020',Math.max(.8,3.4-i*.09));p=q;
   if(i%7===5){line(v,q,[q[0]+s*2,q[1]+7,q[2]],'#3a2418',.6);ball(v,q[0]+s*2,q[1]+9,q[2],2.4,'#6fbf4a');}}
  for(let k=-1;k<=1;k++)line(v,p,[p[0]+s*7,p[1]-4+k*4,p[2]+k*2],(t)=>t>.7?'#e8e0d0':'#3a2418',.5);}
 // canopy with blossoms and hanging moss
 for(const [x,y,z,r] of [[0,70,0,20],[-22,64,4,15],[22,64,4,15],[-12,82,-4,14],[12,82,-4,14],[0,62,16,12],[-36,58,0,11],[36,58,0,11],[0,86,8,10]])
  for(let k=0;k<2;k++)ball(can,x,y,z,r-k*3,(X,Y,Z)=>{const h=hx(X,Y,Z)%100;return h<6?'#ff9ec4':h<10?'#ffd34e':Y>y+r*.4?'#8ee060':Y<y-r*.3?'#3f8a3a':'#5cbf4a';},0,.85);
 for(let i=0;i<26;i++){const a=i/26*6.283,x=Math.cos(a)*24,z=Math.sin(a)*18,l=4+hx(i,3)%9;box(can,x,56-l,z,x,56,z,i%2?'#4f7a3a':'#6a9a4a');}
 // boughs and hanging houses
 const houses=[];for(const [s,hxp,len,c] of [[-1,-44,10,'#e9c46a'],[-1,-30,16,'#8ecae6'],[1,30,15,'#f4a3c0'],[1,46,9,'#c3e88d']]){line(can,[s*12,54,0],[s*56,60,0],'#4a3020',t=>2.6-t*1.8);
  const hv=V(hxp-8,10,-8,hxp+8,62,8);const by=58-(hxp*s-30)*.05;box(hv,hxp,by-len,0,hxp,by,0,'#c9a27a');const hy=by-len-8;
  box(hv,hxp-4,hy,-3,hxp+3,hy+6,3,c);for(let r=0;r<4;r++)box(hv,hxp-5+r,hy+7+r,-4,hxp+4-r,hy+7+r,4,r%2?'#8a3434':'#a84444');box(hv,hxp-1,hy,3,hxp,hy+3,3,'#5a3a2a');put(hv,hxp+2,hy+4,3,'#ffd98a',1);put(hv,hxp-3,hy+4,3,'#ffd98a',1);
  houses.push(part('house'+houses.length,hv,[hxp,by,0],'canopy'));}
 const r2=rnd(4);for(let i=0;i<40;i++){const x=(r2()-.5)*100,y=r2()*80,z=(r2()-.5)*60,c=['#ff2d9a','#2bff88','#5ff0ff','#14001c'][i%4],s=r2()<.3?1:0;box(gl,x,y,z,x+s,y+s,z+s,c,c!=='#14001c');}
 for(let i=0;i<18;i++){const y=8+r2()*44,a=r2()*6.283,x=Math.cos(a)*R(y),z=Math.sin(a)*R(y)/1.12;box(T,x,y,z,x+1,y+1,z,i%2?'#14001c':'#ff2d9a',i%2===0);}
 return [part('trunk',T,[0,0,0],-1,{noise:.06}),part('jaw',jaw,[0,19,jz-1],'trunk'),part('armL',aL,[-11,34,0],'trunk'),part('armR',aR,[11,34,0],'trunk'),part('canopy',can,[0,50,0],'trunk',{noise:.12}),...houses,part('gl',gl,[0,40,0])];}

/* ---- blocks and town ---- */
const THM=[
 {n:'Petal Meadow',top:'#7be36b',fill:'#b06a3b',dk:'#7a4426',brick:'#c9764a',stone:'#8f8a9c'},
 {n:'Glowroot Caves',top:'#6fe3c8',fill:'#4a3a6e',dk:'#2e2350',brick:'#5a4a80',stone:'#3a3058',crystal:1},
 {n:'Skyreef Isles',top:'#9af07a',fill:'#d9a66b',dk:'#a8743f',brick:'#e0b070',stone:'#f0f6ff',cloud:1},
 {n:'Grumble Keep',top:'#a9a4b8',fill:'#5b5468',dk:'#3a3446',brick:'#6e6680',stone:'#4a4458',lava:1}];
const BS=6;
function block(v,x0,y0,z0,kind,th,r){const S=BS-1;
 for(let z=0;z<=S;z++)for(let y=0;y<=S;y++)for(let x=0;x<=S;x++){let c;const h=hx(x+x0,y+y0,z+z0)%100;
  if(kind==='grass'){const drip=(hx(x+x0,z+z0,7)%3)+1;c=(y>=S-1||(y>=S-drip&&(x===0||x===S||z===0||z===S)))?(h<12?mix(th.top,'#fff',.25):h<24?mix(th.top,'#000',.15):th.top):(h<15?th.dk:th.fill);}
  else if(kind==='dirt')c=h<18?th.dk:h<26?mix(th.fill,'#fff',.15):th.fill;
  else if(kind==='stone')c=h<20?mix(th.stone,'#000',.2):h<30?mix(th.stone,'#fff',.15):th.stone;
  else if(kind==='brick'){const row=y>>1,off=row%2?3:0;c=(y%2===1||((x+off)%6===0&&(z===0||z===S))||((z+off)%6===0&&(x===0||x===S)))?th.dk:(h<20?mix(th.brick,'#fff',.12):th.brick);}
  else if(kind==='path')c=y>=S?(h<20?'#b8925a':'#c9a46a'):(h<15?th.dk:th.fill);
  put(v,x0+x,y0+y,z0+z,c);}
 if(th.crystal&&kind!=='grass'){for(let i=0;i<4;i++){const x=hx(x0,i,z0)%6,y=hx(i,y0,x0)%5;put(v,x0+x,y0+y,z0+(i%2?0:S),'#6fe3c8',1);}}
 if(th.lava&&kind==='brick'){put(v,x0+2,y0+1,z0+S,'#ff7a2e',1);put(v,x0+3,y0+1,z0+S,'#ffb347',1);}}
function blockModel(kind,th){const v=V(-4,0,-4,10,12,10);block(v,-3,0,-3,kind,th);
 if(th.cloud&&kind==='grass')for(let i=0;i<6;i++)put(v,-3+hx(i,1)%6,-1+0,-3+hx(i,2)%6,'#ffffff');return [part('b',v,[0,0,0],-1,{noise:.1})];}
function propModel(k){const v=V(-12,-2,-12,12,30,12);let lights=[];
 if(k==='platform'){box(v,-6,4,-6,5,5,5,(x,y,z)=>y===5?(z%3===0?'#8a5a2a':'#c8904a'):'#7a4a24');box(v,-6,3,-6,-5,3,5,'#6a3a1a');box(v,4,3,-6,5,3,5,'#6a3a1a');}
 if(k==='spikes'){box(v,-6,0,-6,5,1,5,'#4a4458');for(const x of [-4,1])for(const z of [-4,1])for(let y=0;y<5;y++)box(v,x+Math.floor(y/2),2+y,z+Math.floor(y/2),x+1+Math.ceil(y/2)-Math.floor(y/2)*0+(y<2?1:0)-(y>=2?1:0)+Math.floor(y/2),2+y,z+1+(y<2?1:0)-(y>=2?1:0)+Math.floor(y/2),y>=4?'#ffffff':'#c8c8d8');}
 if(k==='gem'){for(let y=-3;y<=3;y++){const r=3-Math.abs(y)+(y>0?0:0);for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++)if(Math.abs(x)+Math.abs(z)<=r)put(v,x,8+y,z,y>1?'#ffffff':'#5ff0ff',1);}lights=[[0,8,0,'#5ff0ff',30,0]];}
 if(k==='heart'){const H=['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'];H.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='x')box(v,i-3,12-j,-1,i-3,12-j,1,(i===1&&j===1)?'#ffb0c0':'#ff4d6d',1);}));lights=[[0,10,0,'#ff4d6d',24,0]];}
 if(k==='torch'){box(v,0,0,0,0,9,0,'#7a4a24');box(v,-1,10,-1,1,10,1,'#3a2418');box(v,-1,11,-1,1,12,1,'#ff9a3c',1);put(v,0,13,0,'#ffd34e',1);put(v,0,14,0,'#fff3a0',1);lights=[[0,13,0,'#ff9a4a',60,0]];}
 if(k==='lamp'){box(v,0,0,0,0,16,0,'#3a3446');box(v,0,17,0,3,17,0,'#3a3446');box(v,2,13,-1,4,16,1,'#26262e');box(v,2,14,-1,4,15,1,'#ffd98a',1);put(v,3,14,0,'#fff3a0',1);box(v,-1,0,-1,1,0,1,'#4a4458');lights=[[3,14.5,0,'#ffc070',70,0]];}
 if(k==='tree'){box(v,-1,0,-1,1,12,1,(x,y,z)=>hx(x,y,z)%4?'#7a4a24':'#5a3a1a');put(v,2,5,0,'#7a4a24');put(v,3,6,0,'#7a4a24');for(const [x,y,z,r] of [[0,16,0,7],[-4,13,2,4.5],[4,13,-2,4.5],[0,21,0,4.5]])for(let k2=0;k2<2;k2++)ball(v,x,y,z,r-k2*2.2,(X,Y,Z)=>{const h=hx(X,Y,Z)%100;return h<5?'#ff9ec4':Y>y+2?'#8ee060':Y<y-2?'#3f8a3a':'#5cbf4a';});}
 if(k==='well'){// round stone shaft; the water stays inside the stones
  for(let y=0;y<=4;y++)for(let z=-6;z<=6;z++)for(let x=-6;x<=6;x++){const d=Math.hypot(x,z);if(d>5.6||d<3.6)continue;put(v,x,y,z,y===4?(hx(x,z)%3?'#b8b2c4':'#a8a2b4'):stoneC(Math.round(Math.atan2(z,x)*4),y,0));}
  for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,z);if(d<3.6){put(v,x,0,z,'#1a2a4a');put(v,x,1,z,'#1a2a4a');put(v,x,2,z,d<1.4?'#7ab8ff':(x+z)%3?'#3a7bd5':'#4a8ae5',1);}}
  for(const x of [-5,5]){box(v,x,5,0,x,13,0,'#7a4a24');box(v,x,5,-1,x,5,1,'#6a3e1e');}box(v,-5,11,0,5,11,0,'#5a3a1a');box(v,6,11,0,6,11,0,'#5a5a66');box(v,7,9,0,7,11,0,'#5a5a66');put(v,8,9,0,'#7a4a24');
  for(let y=6;y<=10;y++)put(v,0,y,0,'#c8a870');box(v,-1,4,-1,1,5,1,(x,y,z)=>y===5&&x===0&&z===0?'#3a7bd5':y===4?'#7a4a24':'#5a5a66');box(v,-1,6,0,1,6,0,'#4a4a5a');
  for(let r=0;r<4;r++)box(v,-7+r,14+r,-4+r,6-r,14+r,4-r,(x,y,z)=>((x+r*2+40)%4===0?'#6e2a2a':r%2?'#8a3434':'#a84444'));box(v,-7,17,0,6,17,0,'#5a2a1a');}
 if(k==='fence'){for(const x of [-6,-1,4]){box(v,x,0,0,x,6,0,'#c8904a');put(v,x,7,0,'#e0b070');}box(v,-6,2,0,4,2,0,'#a8743f');box(v,-6,5,0,4,5,0,'#a8743f');}
 if(k==='rift'){const r=rnd(3);for(let y=0;y<=18;y++){const w=Math.round(Math.sin(y/18*Math.PI)*4);for(let x=-w;x<=w;x++)put(v,x+Math.round(Math.sin(y*.7)*1.5),y,0,Math.abs(x)===w?'#ff2d9a':x%2?'#14001c':'#2bff88',1);}for(let i=0;i<18;i++){const x=(r()-.5)*16,y=r()*20,z=(r()-.5)*10;put(v,x,y,z,['#ff2d9a','#2bff88','#5ff0ff','#14001c'][i%4],i%4!==3);}lights=[[0,9,1,'#ff2d9a',70,0]];}
 return {parts:[part('b',v,[0,0,0],-1,{noise:.08})],lights};}
// stone courses with mortar lines
function stoneC(x,y,z){const row=Math.floor(y/2),c=Math.floor((x+z+(row%2)*2)/3);if(y%2===1&&(x+z+(row%2)*2)%3===0)return '#6e6880';const h=hx(c,row,7)%4;return h===0?'#a8a2b4':h===1?'#8a8496':h===2?'#9a94a8':'#7e788e';}
// half-timbered cottage: stone plinth, plaster walls in colour c, timber frame with braces, shuttered windows with flower boxes,
// framed door with a step and a lantern, gable roof with overhanging shingles and a ridge beam, brick chimney, rain barrel
function house(c){const v=V(-15,-1,-13,15,30,13),T='#6a3e1e',T2='#7a4a24',sh=mix(c,'#3a2a1a',.45);
 box(v,-11,0,-8,10,1,8,(x,y,z)=>stoneC(x,y,z));
 box(v,-10,2,-7,9,11,7,(x,y,z)=>hx(x,y,z)%11?c:mix(c,'#ffffff',.18));
 // frame: corner posts, sill, mid rail, top plate, braces on the side walls
 for(const [x,z] of [[-10,-7],[9,-7],[-10,7],[9,7]])box(v,x,2,z,x,11,z,T);
 for(const y of [2,7,11]){box(v,-10,y,7,9,y,7,T2);box(v,-10,y,-7,9,y,-7,T2);box(v,-10,y,-7,-10,y,7,T2);box(v,9,y,-7,9,y,7,T2);}
 for(const x of [-10,9])for(let k=0;k<4;k++){put(v,x,3+k,-6+k,T);put(v,x,3+k,6-k,T);put(v,x,8+k%3,-1-k%3,T);}
 for(const x of [-6,5])box(v,x,2,7,x,11,7,T);
 // door with frame, planks, handle, step stone
 box(v,-3,2,7,1,9,7,T);box(v,-2,2,7,0,8,7,(x,y)=>x===-1?'#4a2a14':'#5a3a2a');put(v,0,5,8,'#ffd34e');box(v,-3,0,9,1,1,10,'#9a94a8');
 put(v,-4,8,8,'#3a3446');box(v,-4,6,8,-4,7,9,'#ffd98a',1);put(v,-4,8,9,'#3a3446');
 // windows: glow, mullion cross, open shutters, flower box
 const win=(x0,z,dz,sx)=>{for(let y=4;y<=7;y++)for(let x=x0;x<=x0+3;x++){const fr=y===4||y===7||x===x0||x===x0+3,mul=(x===x0+1&&y>4&&y<7)||y===5&&!fr;put(v,sx?z:x,y,sx?x:z,fr?T:mul?'#7a4a24':'#ffd98a',fr||mul?0:1);}
  for(let y=4;y<=7;y++){put(v,sx?z+dz:x0-1,y,sx?x0-1:z+dz,sh);put(v,sx?z+dz:x0+4,y,sx?x0+4:z+dz,sh);}
  for(let x=x0-1;x<=x0+4;x++){put(v,sx?z+dz:x,3,sx?x:z+dz,'#7a4a24');if(x>=x0&&x<=x0+3)put(v,sx?z+dz:x,4,sx?x:z+dz,['#ff6a8a','#ffd34e','#5cbf4a','#ff9ec4'][(x+20)%4]);}};
 win(-9,8,0,0);win(3,8,0,0);win(-2,-11,-1,1);win(-2,10,1,1);win(-5,-8,0,0);win(2,-8,0,0);
 // roof: overhanging shingle courses, gable walls with a round vent, ridge beam
 for(let r=0;r<8;r++)box(v,-13,12+r,-10+r,12,12+r,10-r,(x,y,z)=>{const st=(x+(r%2)*2+40)%4===0;return st?'#6e2a2a':(hx(x,r,z)%5===0?'#b45050':(r%2?'#8a3434':'#a84444'));});
 for(const x of [-11,10])for(let y=12;y<=18;y++)for(let z=-7+(y-12);z<=7-(y-12);z++)put(v,x,y,z,hypot2(z,y-15)<1.6?'#3a2418':c);
 box(v,-14,19,0,13,19,0,'#5a2a1a');put(v,-14,18,0,'#5a2a1a');put(v,13,18,0,'#5a2a1a');
 box(v,5,14,-4,7,22,-2,(x,y,z)=>(y+(x+z)%2)%2?'#a85a4a':'#8a4a3a');box(v,4,23,-5,8,23,-1,'#4a4458');box(v,5,24,-4,7,24,-2,'#2a2630');
 // rain barrel and woodpile
 for(let y=0;y<=4;y++)for(let z=-4;z<=-1;z++)for(let x=11;x<=13;x++){if((x===11||x===13)&&(z===-4||z===-1))continue;put(v,x,y,z,y===1||y===3?'#5a5a66':y===4&&x===12&&z>-4&&z<-1?'#3a7bd5':'#8a5a2a');}
 for(let z=2;z<=6;z++)for(let y=0;y<=2;y++)for(let x=11;x<=12;x++)put(v,x,y,z,(z+y)%2?'#a8743f':'#c8904a');
 return {parts:[part('b',v,[0,0,0],-1,{noise:.06})],lights:[[-4,7,9.5,'#ffc070',40,0],[-7,6,8.5,'#ffc070',30,0]]};}
function hypot2(a,b){return Math.hypot(a,b);}
// a jet for launch pads. Water: a slim frothy core that tapers, a spray crown at its top, ten falling droplets and a mist ring.
// Steam: a short hot nozzle jet and eight billowing puffs that rise, swirl and swell.
function JETP(c1,c2,c3,steam){const P=[];const dr=V(-1,-1,-1,1,1,1);for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)for(let z=-1;z<=1;z++)if(Math.abs(x)+Math.abs(y)+Math.abs(z)<=1)put(dr,x,y,z,x||y||z?c1:c3,1);
 if(steam){const j=V(-2,0,-2,2,8,2);for(let y=0;y<=7;y++){const r=.9+y*.12;for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)if(Math.hypot(x,z)<=r)put(j,x,y,z,y<3?'#ffe8c0':'#ffffff',1);}P.push(part('jet',j,[0,3,0],-1,{noise:0}));
  for(let i=0;i<8;i++){const v=V(-4,-4,-4,4,4,4);for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,y*1.1,z)+(hx(x+i,y,z)%3)*.35;if(d>3.1)continue;put(v,x,y,z,d<1.6?'#ffffff':(x+y+z+i)%3?c1:c2,d<2.2?1:0);}P.push(part('pf'+i,v,[0,0,0],-1,{noise:0}));}
  return P;}
 const j=V(-3,0,-3,3,25,3);for(let y=0;y<=24;y++){const r=1.9-y*.045+Math.sin(y*1.3)*.25;for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,z);if(d>r)continue;if(d>r-.8&&hx(x+9,y,z+9)%3===0)continue;put(j,x,y,z,d<r*.45?c3:(x*3+y+z)%4===0?c3:(x+y+z)%3?c1:c2,1);}}
 P.push(part('jet',j,[0,3,0],-1,{noise:0}));
 const cr=V(-8,-5,-8,8,3,8);for(let a=0;a<48;a++){const an=a/48*6.283;for(let r=1;r<=7;r+=.7){const y=1.6-(r/7)**2*5.2;if(hx(a,Math.round(r*3))%3===0)continue;put(cr,Math.cos(an)*r,y,Math.sin(an)*r,r<2.5?c3:(a+Math.round(r))%3?c1:c3,1);}}
 P.push(part('crown',cr,[0,0,0],-1,{noise:0}));
 const ms=V(-8,-1,-8,8,2,8);for(let a=0;a<36;a++){const an=a/36*6.283;for(let r=3;r<=6.5;r+=.8)if(hx(a,Math.round(r*2))%3===0)put(ms,Math.cos(an)*r,(a%3)*.4,Math.sin(an)*r,(a+r)%2>1?'#ffffff':c2,1);}
 P.push(part('mist',ms,[0,0,0],-1,{noise:0}));
 for(let k=0;k<10;k++)P.push(part('dp'+k,dr,[0,0,0],-1,{noise:0}));return P;}
// a faceted crystal from (bx,by,bz) along (dx,dy,dz): diamond cross-section, light and dark facets, white tip
function xtalV(v,bx,by,bz,L,R0,dx,dy,dz,c){const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;let ux=dy*0-dz*1,uy=0,uz=dx;if(Math.hypot(ux,uz)<.2){ux=1;uy=0;uz=0;}let m=Math.hypot(ux,uy,uz);ux/=m;uy/=m;uz/=m;const wx=dy*uz-dz*uy,wy=dz*ux-dx*uz,wz=dx*uy-dy*ux;
 for(let q=0;q<=L;q+=.4){const tq=q/L,rr=tq<.65?R0:R0*Math.max(0,1-(tq-.65)/.35);for(let a=-R0;a<=R0;a+=.4)for(let b=-R0;b<=R0;b+=.4){const k=Math.abs(a)+Math.abs(b);if(k>rr+.15)continue;const ed=k>rr-.55,col=tq>.88?'#ffffff':ed?(a>0?mix(c,'#ffffff',.4):mix(c,'#141030',.35)):(b>0?c:mix(c,'#3a2a7a',.2));put(v,bx+dx*q+ux*a+wx*b,by+dy*q+uy*a+wy*b,bz+dz*q+uz*a+wz*b,col,tq>.7?1:0);}}}
let CARTW=[];
const FLAGON={flag:1,f1:1,f2:1,f3:1};
// smithy: open workshop with a stone forge and chimney, bellows, anvil on a stump, quench barrel, weapon rack, tools, grindstone
function smithy(){const v=V(-15,-1,-13,15,30,13),T='#6a3e1e';
 box(v,-11,0,-8,10,0,8,(x,y,z)=>(x+z)%5===0?'#6e6880':'#8a8496');
 for(const [x,z] of [[-10,-7],[9,-7],[-10,7],[9,7],[0,7]])box(v,x,1,z,x,11,z,T);
 box(v,-10,1,-7,9,10,-7,(x,y,z)=>x%3===0?'#8a5a2a':(hx(x,y)%3?'#a8743f':'#9a6838'));box(v,-10,1,-7,-10,6,7,(x,y,z)=>stoneC(x,y,z));
 for(const y of [11])box(v,-11,y,7,10,y,7,T);
 for(let r=0;r<6;r++)box(v,-13,12+r,-10+r,12,12+r,10-r,(x,y,z)=>((x+(r%2)*2+40)%3===0?'#4a3a5a':hx(x,r,z)%4?'#5a4a6a':'#6e6680'));box(v,-13,17,0,12,17,0,'#3a2e4a');
 // forge: stone hearth, glowing coals, arch mouth, tall chimney
 box(v,-9,1,-6,-3,5,-2,(x,y,z)=>stoneC(x,y,z));box(v,-8,5,-5,-4,5,-3,(x,y,z)=>hx(x,z)%3?'#ff7a2e':'#ffd34e',1);box(v,-7,2,-2,-5,3,-2,'#ff9a3c',1);put(v,-6,4,-2,'#3a2630');
 for(let y=6;y<=24;y++){const w=y<9?2:1.5;box(v,Math.round(-6-w),y,-6,Math.round(-6+w),y,-4,(x,yy,z)=>stoneC(x,yy,z));}box(v,-8,25,-7,-4,25,-3,'#4a4458');
 for(let k=0;k<6;k++)put(v,-9+k%3,1,-1+(k>>1)%2,k%2?'#2a2630':'#3a3446');
 // bellows
 box(v,-2,2,-5,-1,2,-3,'#5a3a1a');box(v,-2,3,-5,-1,3,-3,'#3a2418');box(v,-2,4,-5,-1,4,-3,'#5a3a1a');put(v,-3,3,-4,'#6a6a7a');box(v,-1,5,-4,-1,7,-4,T);
 // anvil on a stump
 box(v,2,1,0,4,3,2,(x,y,z)=>y===3?'#c8904a':'#7a4a24');box(v,2,4,0,4,4,2,'#3a3a48');box(v,1,5,0,5,5,2,'#4a4a5a');box(v,0,6,0,6,6,2,'#5a5a6a');put(v,7,6,1,'#5a5a6a');put(v,8,6,1,'#4a4a5a');put(v,3,7,1,'#ff9a3c',1);
 box(v,2,8,1,2,9,1,'#7a4a24');box(v,1,10,1,3,10,1,'#3a3a48');
 // quench barrel
 for(let y=1;y<=4;y++)for(let z=-6;z<=-4;z++)for(let x=6;x<=8;x++){put(v,x,y,z,y===2||y===4?'#5a5a66':'#8a5a2a');}box(v,7,4,-5,7,4,-5,'#3a7bd5',1);
 // weapon rack on the back wall, tools
 box(v,0,3,-6,8,3,-6,T);box(v,0,9,-6,8,9,-6,T);
 for(const [x,c] of [[1,'#d8dce8'],[3,'#c8ccd8'],[5,'#e8ecf4'],[7,'#b8bcc8']]){box(v,x,4,-6,x,8,-6,c);put(v,x,9,-6,'#ffd34e');put(v,x,10,-6,'#5a3a1a');}
 box(v,-3,6,-6,-3,9,-6,'#4a4a5a');put(v,-4,9,-6,'#4a4a5a');put(v,-2,9,-6,'#4a4a5a');box(v,-1,7,-6,-1,9,-6,'#7a4a24');box(v,-1,9,-6,0,9,-6,'#5a5a6a');
 // grindstone
 for(let a2=0;a2<24;a2++){const an=a2/24*6.283;for(let r=0;r<=2.4;r+=.6)put(v,8,4+Math.sin(an)*r,4+Math.cos(an)*r,r>2?'#7e788e':'#a8a2b4');}box(v,8,1,2,8,3,2,T);box(v,8,1,6,8,3,6,T);box(v,8,4,2,8,4,6,'#5a5a66');
 // coal pile and a horseshoe sign
 for(let i=0;i<10;i++)put(v,-9+i%4,1+(i>6?1:0),2+(i>>2),i%3?'#1a1a22':'#2a2a36');
 box(v,-12,0,9,-12,9,9,T);box(v,-12,9,9,-9,9,9,T);for(let k=0;k<7;k++){const an=k/6*PI;put(v,-10+Math.cos(an)*1.5,6+Math.sin(an)*1.5,9,'#c8ccd8');}box(v,-10,6,9,-10,8,9,null);
 return {parts:[part('b',v,[0,0,0],-1,{noise:.06})],lights:[[-6,6,-4,'#ff8a3a',80,0],[3,7,1,'#ff9a3c',14,0]]};}

/* ================= model registry ================= */
const MODELS={};let built=false;
const HA=['Idle','Run','Jump','Attack','Hurt','Victory'],EA=['Idle','Move','Attack','Hurt'];
// Rusty, the fallen knight: a hollow, rusted suit of armour with a fire burning in its chest cage. Bucket helm with one burning eye, a big and a broken horn,
// one huge spiked shoulder, a broken sword in the back and a chain with a hook on the left arm. `after` is drawn over the equipped armour, so he never looks like the others.
const RUC=(x,y,z)=>{const h=hx((x+16)>>1,(y+9)>>1,(z+16)>>1)%100,g=hx(x+15,y+7,z+15)%100;if(h<20)return g<18?'#c06a36':'#96492a';if(h<30)return g<50?'#7c4a36':'#6a5c56';return g<14?'#6e6762':'#5a5451';},RUD='#2b1f1c';
const RUSTY={skin:'#59524e',cloth:'#59524e',pants:'#3a302c',shoe:'#59524e',hand:'#403834',sleeve:'#59524e',extra:'relic',exPiv:[0,7,-3],lights:[[-.5,7,6,'#ff7a2a',26,2]],
 decor:p=>{const h=p.head,b=p.body;
  for(let x=-4;x<=3;x++)for(let y=9;y<=17;y++)for(let z=-4;z<=3;z++){const e=(x===-4||x===3)&&(z===-4||z===3);if(e)continue;put(h,x,y,z,y===9?'#7e3c22':y===15?'#3e3936':RUC(x,y,z));}
  box(h,-3,18,-3,2,18,2,RUC);box(h,-1,19,-3,0,19,2,'#7e3c22');
  box(b,-4,4,-3,3,9,2,RUC);box(b,-4,3,-3,3,4,2,'#4a3a30');for(const x of [-4,-2,1,3])box(b,x,1,2,x,3,2,RUC);
  for(const [l,x] of [[p.legL,-4],[p.legR,1]]){box(l,x,0,-2,x+2,2,1,RUC);box(l,x,0,2,x+2,0,2,'#87401f');}
  // broken sword and two arrows in the back
  const q=p.extra;for(let k=0;k<=13;k++){const x=5-Math.round(k*.75),y=16-k;if(k<3)put(q,x,y,-5,'#5a2c1c');else if(k===3)for(let w=-2;w<=2;w++)put(q,x+w,y+Math.round(w*.6),-5,'#87401f');else{put(q,x,y,-5,RUC(x,y,3));put(q,x-1,y,-5,'#8f8880');put(q,x,y,-4,'#59524e');}}
  put(q,5,17,-5,'#d6813e');for(const [x,y] of [[-3,11],[-1,5]]){for(let k=0;k<=5;k++)put(q,x-Math.floor(k*.4),y+Math.floor(k*.5),-4-k,k>3?'#8a2a24':'#6a4a30');}},
 after:p=>{const h=p.head,b=p.body;
  // black eye slit with one burning eye, a nose ridge and breathing holes
  for(let x=-5;x<=4;x++)for(let y=9;y<=14;y++)for(const z of [4,5,6])put(h,x,y,z,null);
  box(h,-3,9,3,2,14,3,'#5a5451');box(h,-3,12,3,2,13,3,'#0e0909');box(h,-4,14,4,3,14,4,'#3e3936');box(h,-4,11,4,3,11,4,'#3e3936');box(h,-1,9,4,0,14,4,'#96492a');box(h,-1,9,5,0,10,5,'#7e3c22');
  put(h,1,12,4,'#ff5a1e',1);put(h,2,12,4,'#ff8a2a',1);put(h,1,13,4,'#ffe090',1);put(h,2,13,4,'#ffb040',1);put(h,3,14,5,'#ff5a1e',1);put(h,-3,12,3,'#4a1008');
  for(const x of [-3,2])for(const y of [9,10])put(h,x,y,3,'#0e0909');
  // one big curved horn, one broken stump
  [[4,14],[5,14],[6,15],[7,15],[8,16],[8,17],[9,18],[9,19],[9,20],[8,21],[8,22],[7,23]].forEach(([x,y],k)=>{const c=k>9?'#f0e4cc':k>6?'#d4bfa0':k>3?'#a88e70':'#806650',w=k<7?1:0;for(let a=0;a<=w;a++)for(let z=-1;z<=w-1;z++)put(h,x,y+a,z,c);});
  for(const [x,y,c] of [[-5,14,'#806650'],[-6,14,'#806650'],[-7,15,'#a88e70']])box(h,x,y,-1,x,y+1,0,c);put(h,-8,16,-1,'#e8dcc4');put(h,-7,17,0,'#e8dcc4');
  // chest cage with the fire inside, chain across the chest
  box(b,-3,5,3,2,9,3,'#170d0b');for(let x=-2;x<=1;x++)for(let y=5;y<=8;y++)if(Math.abs(x+.5)+(y-5)*.6<2.6)put(b,x,y,3,y===5?'#fff0b0':y===6?'#ffb040':'#ff5a1e',1);
  for(const x of [-3,-1,2])box(b,x,5,4,x,9,4,x===-1?'#87401f':'#6d6560');box(b,-3,4,4,2,4,4,'#87401f');box(b,-3,10,3,2,10,3,'#6d6560');
  for(let k=0;k<=8;k++)put(b,-5+k,3+Math.round(k*.8),k>1&&k<8?5:4,k%2?'#a8a098':'#4a4440');
  // shoulders: one huge with spikes, one torn
  for(let x=-12;x<=-4;x++)for(let y=6;y<=12;y++)for(let z=-5;z<=4;z++){const r=((x+7.5)/4.4)**2+((y-6.5)/5.6)**2+((z+.5)/4.8)**2;if(r<=1&&(r>.4||y<8))put(p.armL,x,y,z,y<=7?'#7e3c22':y===10?'#3e3936':RUC(x,y,z));}
  for(const [x,y,z] of [[-11,10,-1],[-8,12,-1],[-6,12,-3],[-6,12,2]]){box(p.armL,x,y,z,x,y+1,z,'#8f8880');put(p.armL,x-(x<-9?1:0),y+2,z,'#ece4d6');}
  for(let x=3;x<=6;x++)for(let z=-2;z<=1;z++)if((x+z)%4!==3)put(p.armR,x,9,z,RUC(x,9,z));
  // heavy gauntlets, the left one wrapped in chain
  for(let y=4;y<=6;y++)for(let x=-6;x<=-3;x++)for(let z=-2;z<=1;z++)if(x===-6||x===-3||z===-2||z===1)put(p.armL,x,y,z,(x+y+z)%2?'#a8a098':'#4a4440');box(p.armR,3,4,-2,5,5,1,RUC);},
 more:P=>{const f=V(-4,2,2,4,16,7);for(const [x,y,c] of [[-1,8,'#ffb040'],[0,8,'#ff7a2a'],[-1,9,'#ff7a2a'],[0,9,'#ffb040'],[0,10,'#ff5a1e'],[-1,10,'#ff3a10'],[0,11,'#ff3a10']])put(f,x,y,4,c,1);P.push(part('coal',f,[-.5,7,4],'body',{noise:0}));
  // the chain hangs coiled round the forearm with the hook below; in the viewer it can also fly (cn) and circle over his head (cw)
  const k=V(-12,-12,-6,2,8,6);for(let q=0;q<26;q++){const a=q/26*6.283*3,y=1.5+q/26*5;linkVox(k,-4.5+Math.sin(a)*2.7,y,-.5+Math.cos(a)*2.7,q);}for(let y=1;y>=-2;y--)linkVox(k,-7,y,0,y+4);hookVox(k,-7,-2,0);P.push(part('hk',k,[-4.5,4,0],'armL',{noise:.03}));
  const c=V(-12,-44,-7,4,6,7);for(let y=4;y>=-28;y--)linkVox(c,-4.5,y,0,y+40);hookVox(c,-4,-28,0,1);P.push(part('cn',c,[-4.5,4,0],'armL',{noise:.03}));
  const w=V(-24,22,-24,24,36,24);for(let q=0;q<=22;q++){const t=q/22,a=t*2.1,R=2+t*13;linkVox(w,Math.sin(a)*R,29+t*1.5,Math.cos(a)*R,q);}{const a=2.1,x=Math.sin(a)*15,z=Math.cos(a)*15,tx=Math.cos(a),tz=-Math.sin(a);for(let i=0;i<=22;i++){const u=i/22*4.3,r=4.4,px=Math.sin(u)*r+u*.4,py=(1-Math.cos(u))*r;for(let e=0;e<2;e++)put(w,x+tx*(py+1)+Math.sin(a)*(px-2),30+e,z+tz*(py+1)+Math.cos(a)*(px-2),HOT(1-i/22),1);}}P.push(part('cw',w,[0,29,0],-1,{noise:.02}));}};
// burning chain: dark iron links with fire in every joint, white-hot towards the hook
const HOT=t=>t<.18?'#fff6c8':t<.4?'#ffd05a':t<.65?'#ff9a2e':t<.85?'#ff5a1e':'#c02c10';
function linkVox(v,x,y,z,q){const j=((q%3)+3)%3;if(j===0){put(v,x,y,z,'#ff7a2a',1);put(v,x+1,y,z,'#ffb040',1);}else for(const [a,b] of q%2?[[-1,0],[2,0]]:[[0,-1],[1,1]])put(v,x+a,y,z+b,j===1?'#2b1f1c':'#5a4a42');}
// the hook hangs at x,y,z and points down: thick iron shank with a skull-like knuckle, a wide curved blade with a white-hot edge, one barb
function hookVox(v,x,y,z,big){const r=big?5:3.4,n=big?34:24;box(v,x-1,y-2,z-1,x+1,y,z+1,'#3a2a26');put(v,x-1,y-1,z+1,'#ff8a2a',1);put(v,x+1,y-1,z+1,'#ff8a2a',1);
 for(let i=0;i<=n;i++){const t=i/n,u=t*4.2,cy=y-3-(big?3:1.5)-r,cz=z+r*.0,px=cz+Math.sin(u)*r,py=cy+Math.cos(u)*r,th=(big?1.5:1.1)*(1-t*.7);for(let a=-th;a<=th;a+=.5)for(let w=0;w<=(t<.6?1:0);w++)put(v,x+w-.5,py-Math.cos(u)*a,px-Math.sin(u)*a,a<-th+.6||t>.85?HOT(1-t):t>.55?'#ff5a1e':a>th-.5?'#87401f':'#3a2a26',a<-th+.6||t>.55?1:0);}
 box(v,x-1,y-(big?7:4),z,x,y-2,z,'#3a2a26');}
const HB={momo:MOMO,rook:ROOK,rusty:RUSTY};
function reg(id,m){MODELS[id]=m;m.id=id;}
function buildAll(){for(const _ of buildAllG());}
function* buildAllG(){yield;
 reg('momo',model('Momo','hero',20,humanoid({...MOMO,wep:'twig'}),{cat:'Heroes',info:'5 hearts · glides by holding jump',anims:HA}));yield;
 reg('rook',model('Rook','hero',22,humanoid({...ROOK,wep:'twig'}),{cat:'Heroes',info:'4 hearts · fast run · double jump',anims:HA}));yield;
 reg('rusty',model('Rusty','hero',25,humanoid({...RUSTY,wep:'twig'}),{cat:'Heroes',info:'7 hearts · slow · throws a chain hook in the air',anims:[...HA,'Hook'],lights:RUSTY.lights}));
 {const v=V(-9,-3,-9,9,3,13);/* flying hook: shank along z, two mirrored blades like a claw, tips and inner edges white-hot */
  box(v,-1,-1,-8,1,1,3,(x,y,z)=>z%3===0?'#87401f':'#3a2a26');for(let z=-7;z<=2;z+=3){put(v,0,2,z,'#ff8a2a',1);put(v,0,-2,z,'#ff8a2a',1);}box(v,-2,-2,1,2,2,5,(x,y,z)=>Math.abs(x)===2&&Math.abs(y)===2?'#5a4a42':'#4a332c');put(v,-1,2,5,'#ffe090',1);put(v,1,2,5,'#ffe090',1);
  for(const sd of [-1,1])for(let i=0;i<=34;i++){const t=i/34,u=t*3.5,px=1+(1-Math.cos(u))*3.5,pz=5+Math.sin(u)*6.2*(u>PI?1.4:1),th=1.7*(1-t*.75);for(let a=-th;a<=th;a+=.5)for(let y=-1;y<=(t<.7?1:0);y++)put(v,sd*(px+Math.cos(u+1.57)*0+a*Math.abs(Math.cos(u))*.0+a*.7),y,pz+a*.5,t>.75?HOT((1-t)*1.6):a<-th+.7?HOT(.3+t*.4):'#4a332c',t>.75||a<-th+.7?1:0);}
  reg('rhook',model("Rusty's burning hook",'chn',18,[part('h',v,[0,0,0],-1,{noise:.03})],{cat:'Relics',info:'Forged in the fire of his chest. Yanks Rusty to a ledge or a big foe, or drags small foes to his boots',anims:['Spin','Still'],lights:[[0,0,8,'#ff8a2a',30,0]]}));
  const l=V(-3,-3,-5,3,3,5);for(let z=-4;z<=4;z++)for(let x=-2;x<=2;x++){const e=Math.abs(z)===4?Math.abs(x)<2:Math.abs(x)===2;if(!e)continue;const hot=Math.abs(z)>=3;for(let y=0;y<=1;y++)put(l,x,y,z,hot?(Math.abs(z)===4?'#ffb040':'#ff6a1e'):y?'#4a3a34':'#2b1f1c',hot?1:0);}reg('rlink',model('Burning chain link','chn',9,[part('l',l,[0,0,0],-1,{noise:.03})],{cat:'Relics',info:'Every link of the chain glows where it joins the next',anims:['Spin','Still']}));}yield;
 for(const w of WPN){const MV={};if(APP==='viewer')for(const h in HB)MV[h]=model(h,'hero',20,humanoid({...HB[h],wep:w.id}));w.held=MV;
  const v=V(-6,-6,-11,6,6,14);buildWeapon(w.id,v,0,0,0);const wp=[part('w',v,[0,0,0],-1,{noise:.05})];
  if(w.id==='ember'){const FC=f=>f<.18?'#ffffff':f<.38?'#fff2b0':f<.6?'#ffb347':f<.8?'#ff6a1a':'#c81e0a';let k=0;for(const [z0,y0,L,R0] of [[4,2.2,4,1.1],[6,2.8,6,1.4],[8,3.4,7,1.5],[10,4.3,5,1.2],[11.5,5,3,.9],[5,-.2,3,.8],[9,.8,4,.9]]){const fv=V(-4,-4,-1,4,10,14);for(let q=0;q<=L;q+=.5){const f=q/L,r=R0*(f<.25?.75+f:1-f*.85),wob=Math.sin(f*5+z0)*.6;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){const dd=Math.hypot(a,b);if(dd>r+.1)continue;const fc=Math.min(.99,f+dd/(r+.01)*.25);put(fv,a,Math.round(y0+b+wob*.5),Math.round(z0+q),FC(fc),1);}}wp.push(part('f'+(++k),fv,[0,y0,z0],0,{noise:0}));}}
  if(w.id==='scim')for(let k=1;k<=4;k++){const mv=V(-1,-1,-1,1,1,1);put(mv,0,0,0,k%2?'#fff6d0':'#ffd34e',1);if(k<3)put(mv,0,1,0,'#ffd34e',1);wp.push(part('m'+k,mv,[0,3,9],0,{noise:0}));}
  if(w.id==='glowpick')for(let k=1;k<=5;k++){const sv=V(-1,-1,-1,1,1,1);put(sv,0,0,0,k%2?'#c46bff':'#ffb84d',1);if(k===1||k===4)put(sv,0,1,0,'#ffffff',1);wp.push(part('sp'+k,sv,[0,4,8],0,{noise:0}));}
  if(w.id==='prismlance')for(let k=1;k<=3;k++){const sv=V(-1,-1,-2,1,1,2);for(let z=-2;z<=2;z++){const ww=Math.abs(z)===2?0:1;for(let x=-ww;x<=ww;x++)if(Math.abs(x)<=ww)put(sv,x,0,z,z===2?'#ffffff':k===2?'#ff6ad8':'#7ae8ff',1);}wp.push(part('o'+k,sv,[0,0,11],0,{noise:0}));}
  reg('w_'+w.id,model(w.n,'weapon',16,wp,{cat:'Relics',info:w.d,anims:['Spin','Still'],lights:w.id==='ember'?[[0,4,8,'#ff7a2e',26,0]]:w.id==='prismlance'?[[0,0,11,'#7ae8ff',22,0]]:w.id==='scim'?[[0,3,9,'#ffd34e',18,0]]:w.id==='glowpick'?[[0,4,10,'#c46bff',22,0],[0,4,-11,'#ffb84d',12,0]]:[]}));}yield;
 reg('slime',model('Slime','slime',12,slime(0),{cat:'Enemies',info:'Hops at you. Stomp it',anims:EA}));yield;
 reg('bat',model('Bat','bat',20,bat(0),{cat:'Enemies',info:'Flashes red, then dives',anims:EA}));yield;
 reg('burr',model('Spiky Burr','burr',18,burr(0),{cat:'Enemies',info:'Curls up and rolls',anims:EA}));yield;
 reg('owl',model('Hex Owl','owl',18,owl(0),{cat:'Enemies',info:'Eyes glow pink before a hex orb',anims:EA}));yield;
 const pup=humanoid({...NPC.pip,pants:mix(NPC.pip.cloth,'#1a1020',.45),shoe:'#4a3020',extra:'strings',exPiv:[0,9,0],decor:p=>{for(const x of [-4,4])box(p.extra,x,9,0,x,34,0,'#e8d8ff',1);box(p.extra,0,17,0,0,34,0,'#e8d8ff',1);for(const x of [-2,1])put(p.head,x,12,3,'#ff2d9a',1);}});yield;
 reg('puppet',model('Puppet','puppet',22,pup,{cat:'Enemies',info:'A villager pulled by Bramble\'s strings',anims:['Idle','Move','Attack']}));yield;
 for(const t of [1,2])for(const [id,f,n] of [['slime',slime,'Slime'],['bat',bat,'Bat'],['burr',burr,'Spiky Burr'],['owl',owl,'Hex Owl']])
  reg(id+t,model(n+(t===1?' · loop 5':' · loop 10'),id,MODELS[id].h,f(t),{cat:'Mutated',info:t===1?'Purple corruption, glitch fragments':'Green glitch mutation, red eyes',anims:EA}));yield;
 reg('bramble',model('Bramble Unbound','bramble',96,bramble(),{cat:'Bosses',info:'Final boss after the 10th loop',anims:['Idle','Swipe','Roar','Ultimate'],lights:[[-6,38,16,'#ffb347',70,0],[6,38,16,'#ffb347',70,0],[0,23,15,'#ff9a3c',50,0]]}));yield;
 for(const id in NPC)reg('v_'+id,model(NPC[id].n,'villager',20,villager(id),{cat:'Villagers',info:NPC[id].d,anims:['Idle','Walk','Talk']}));yield;
 THM.forEach((th,i)=>{for(const k of ['grass','dirt',th.cloud?'stone':'brick'])reg(`b_${i}_${k}`,model(`${['Meadow','Cave','Skyreef','Keep'][i]} ${k==='stone'?'cloud':k}`,'block',8,blockModel(k,th),{cat:'Blocks',info:th.n,anims:['Still','Spin']}));});yield;
 for(const k of ['platform','spikes','gem','heart','torch','lamp','rift']){const p=propModel(k);reg('p_'+k,model({platform:'Plank platform',spikes:'Spikes',gem:'Gem',heart:'Heart',torch:'Torch',lamp:'Lamp post',rift:'Glitch rift'}[k],'prop',k==='lamp'||k==='rift'?20:14,p.parts,{cat:'Blocks',lights:p.lights,info:{gem:'Smiths trade gems for upgrades',heart:'Restores one heart',rift:'Tears open before the keep each loop'}[k]||'',anims:['Still','Spin']}));}yield;
 for(const [k,f,n] of [['house1',()=>house('#e9c46a'),'Cottage'],['house2',()=>house('#8ecae6'),'Blue cottage'],['smithy',smithy,'Smithy'],['well',()=>propModel('well'),'Well'],['tree',()=>propModel('tree'),'Tree'],['fence',()=>propModel('fence'),'Fence']]){const p=f();reg('t_'+k,model(n,'town',k==='tree'?26:22,p.parts,{cat:'Town',lights:p.lights,anims:['Still','Spin']}));}yield;
 reg('ring',model('ring','fx',1,[(()=>{const v=V(-9,0,-9,9,1,9);for(let a=0;a<60;a++){const an=a/60*6.283;put(v,Math.cos(an)*8,0,Math.sin(an)*8,'#ffffff',1);}return part('r',v,[0,0,0]);})()]));yield;
 reg('arrow',model('arrow','fx',1,[(()=>{const v=V(-2,-2,-2,2,2,10);box(v,0,0,0,0,0,8,'#c8a070');put(v,0,0,9,'#d8d8e8');put(v,0,1,0,'#ff7aa8');put(v,0,-1,0,'#ff7aa8');return part('a',v,[0,0,0]);})()]));yield;
 {const v=V(-15,-1,-3,15,2,16);for(let a=-28;a<=28;a++){const an=a/28*1.25,f=1-Math.abs(a)/28;for(let r=8;r<=13;r++){const k=(r-8)/5;if(k<.15&&f<.5)continue;put(v,Math.sin(an)*r,f>.7&&r===11?1:0,Math.cos(an)*r,k>.8?'#fff6d0':k>.55?'#ffd34e':k>.3?'#ffa030':'#ff6a1a',1);}}reg('sunarc',model('sun arc','fx',1,[part('s',v,[0,0,0])]));
  const tw=V(-11,0,-11,11,30,11);for(let y=0;y<=29;y++){const r=1.5+y*.3+Math.sin(y*.5)*.5;for(let a=0;a<40;a++){const an=a/40*6.283+y*.32,band=(Math.floor((an+y*.18)/.52)%3+3)%3;if(band===2&&hx(a,y,3)%3)continue;put(tw,Math.cos(an)*r,y,Math.sin(an)*r,y>25?'#fff0c0':band===0?'#e8b860':band===1?'#c8904a':'#ffd98a',y>25||band===2&&hx(a,y,4)%5===0?1:0);}}
  for(let i=0;i<26;i++){const y=3+hx(i,1)%25,an=hx(i,2)%628/100,r=3+y*.3+2;put(tw,Math.cos(an)*r,y,Math.sin(an)*r,i%3?'#8a6a4a':'#ffd34e',i%3?0:1);}reg('sandtwister',model('sand twister','fx',30,[part('s',tw,[0,0,0])]));}yield;
 reg('slash',model('slash','fx',1,[(()=>{const v=V(-12,-1,-2,12,1,14);for(let a=-12;a<=12;a++){const an=a/12*1.1;put(v,Math.sin(an)*10,0,Math.cos(an)*10,'#ffffff',1);put(v,Math.sin(an)*9,0,Math.cos(an)*9,'#d8ceff',1);}return part('s',v,[0,0,0]);})()]));yield;
 reg('orbfx',model('orb','fx',1,[(()=>{const v=V(-4,-4,-4,4,4,4);ball(v,0,0,0,3.2,'#ff6bf0',1);return part('o',v,[0,0,0]);})()]));yield;
 built=true;}

/* ================= animation ================= */
const P0=()=>({});
const sn=Math.sin,cs=Math.cos,PI=Math.PI,ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
// Rusty is broader than the others and stoops a little; his fire flickers, the hanging hook is hidden while it flies
const NOPE={r:[0,0,0],t:[0,0,0],s:[.001,.001,.001]};
function pose(inst){const o=pose0(inst),m=inst.m;if(m.rusty==null)m.rusty=m.kind==='hero'&&m.parts.some(p=>p.n==='coal');if(m.rusty){const t=inst.t,f=.85+.3*Math.sin(t*11)+.15*Math.sin(t*23+1),r=o.root||(o.root={r:[0,0,0],t:[0,0,0],s:[1,1,1]}),b=o.body||(o.body={r:[0,0,0],t:[0,0,0],s:[1,1,1]}),h=o.head||(o.head={r:[0,0,0],t:[0,0,0],s:[1,1,1]});
  r.s=[r.s[0]*1.16,r.s[1]*1.08,r.s[2]*1.16];b.r=[b.r[0]+.05,b.r[1],b.r[2]];h.r=[h.r[0]-.02,h.r[1],h.r[2]];o.coal={r:[0,0,0],t:[0,0,0],s:[1,f,1]};const out=inst.player?G.p&&G.p.hk:o.cn||o.cw;if(!o.cn)o.cn=NOPE;if(!o.cw)o.cw=NOPE;o.hk=out?NOPE:{r:[Math.sin(t*3)*.15,0,Math.sin(t*2.3)*.1],t:[0,0,0],s:[1,1,1]};}return o;}
function pose0(inst){if(inst.player)return posePlayer(inst);const m=inst.m,t=inst.t,a=inst.anim,o={};const S=(k,r,tr,s)=>{o[k]={r:r||[0,0,0],t:tr||[0,0,0],s:s||[1,1,1]};};
 if(m.kind==='hero'||m.kind==='villager'||m.kind==='puppet'){const wt=inst.wtype||'blade',hold=wt==='bow'?-.5:-.35,tt=m.kind==='puppet'?Math.floor(t*7)/7:t;
  if(a==='Idle'){S('root',[0,0,0],[0,sn(tt*2.2)*.15,0]);S('head',[sn(tt*1.1)*.04,sn(tt*.7)*.18,0]);S('armL',[sn(tt*2.2)*.06,0,-.08]);S('armR',[hold+sn(tt*2.2)*.05,0,.08]);S('body',[0,0,0],[0,0,0],[1,1+sn(tt*2.2)*.02,1]);
   if(m.kind==='puppet'){S('armL',[-.4,0,-.6]);S('armR',[-.4,0,.6]);S('head',[.25,0,sn(tt*3)*.2]);}}
  else if(a==='Hook'){/* swing it overhead, throw with the whole body, yank */const T=t%2.6,wi=ease(T/.2)*(1-ease((T-.78)/.1)),th=ease((T-.8)/.12),yk=ease((T-1.2)/.13),bk=ease((T-1.9)/.45),q=1-bk,cir=T*13,out=th*(1-ease((T-1.22)/.2));
   S('root',[(-.12*wi+.3*th-.5*yk)*q,0,0],[0,(-.8*th-.9*yk)*q,(1.5*th-3*yk)*q]);S('body',[(-.1*wi+.35*th-.75*yk)*q+sn(cir)*.08*wi,(-.75*wi+.95*th-1.5*yk)*q,Math.cos(cir)*.08*wi]);S('head',[(.05-.25*th+.4*yk)*q,(.5*wi-.6*th+.9*yk)*q,0]);
   S('armL',[(-2.85*wi-1.6*th*(1-yk)+.55*yk)*q,0,(-.2*wi+sn(cir)*.18*wi-.35*yk)*q]);S('armR',[hold+(.5*wi+.7*th-.6*yk)*q,0,(.35+.5*th)*q]);S('legL',[(.35*wi-.85*th-.35*yk)*q,0,0]);S('legR',[(-.4*wi+.75*th+.1*yk)*q,0,0]);S('cape',[.3+.6*th*q,0,0]);
   if(wi>.05)S('cw',[sn(cir)*.12,-cir,Math.cos(cir)*.12],[-4,-7,0],[wi,1,wi]);if(out>.04)S('cn',[0,0,0],[0,0,0],[1,out,1]);}
  else if(a==='Run'&&m.id==='rook'){const r0=rookSprint(S,tt*13,1,tt,hold);S('root',r0.r,r0.t,r0.s);}
  else if(a==='Run'||a==='Walk'||a==='Move'){const w=a==='Run'?11:6.5,k=a==='Run'?1:.6,s=sn(tt*w);S('root',[0,0,0],[0,Math.abs(s)*(a==='Run'?1.1:.4),0]);S('legL',[s*.9*k,0,0]);S('legR',[-s*.9*k,0,0]);S('armL',[-s*.8*k,0,-.1]);S('armR',[m.kind==='hero'?hold+s*.35:s*.8*k,0,.1]);S('body',[a==='Run'?.16:.03,0,0]);S('head',[a==='Run'?-.12:0,0,0]);S('cape',[.5+Math.abs(s)*.3,0,0]);
   if(m.kind==='puppet'){S('armL',[-.6+s*.3,0,-.5]);S('armR',[-.6-s*.3,0,.5]);}}
  else if(a==='Jump'){const D=m.id==='rook'?1.5:1.6,p=(t%D)/D;let y=0,sq=1,ar=-.2,lg=0,spin=0;
   if(p<.12){sq=1-ease(p/.12)*.15;y=0;}
   else if(p<.82){const q=(p-.12)/.7;if(m.id==='rook'){y=q<.5?18*sn(q/.5*PI*.5):18+8*sn((q-.5)/.5*PI)*1-((q-.5)/.5)**2*18;if(q>.5)spin=(q-.5)/.5*PI*2;}else{y=q<.45?20*sn(q/.45*PI/2):20-20*((q-.45)/.55)**1.6;}
    ar=m.id==='momo'&&q>.45?-1.55:-2.6;lg=q<.6?-.7:0;sq=q<.15?1.12:1;}
   else{const q=(p-.82)/.18;sq=1-sn(q*PI)*.18;}
   S('root',[0,spin,0],[0,y,0],[1/sqrt(sq),sq,1/sqrt(sq)]);S('armL',[m.id==='momo'&&ar>-2?0:ar,0,m.id==='momo'&&ar>-2?-1.45:-.3]);S('armR',[m.id==='momo'&&ar>-2?0:ar,0,m.id==='momo'&&ar>-2?1.45:.3]);S('legL',[lg,0,0]);S('legR',[lg*.4,0,0]);S('cape',[1.1,0,0]);}
  else if(a==='Attack'&&m.kind==='puppet'){const p=(t%1.4)/1.4;const l=p<.4?-ease(p/.4)*.3:p<.55?ease((p-.4)/.15)*1:1-ease((p-.55)/.45);S('root',[0,0,0],[0,0,l*6]);S('body',[l*.4,0,0]);S('armL',[-1.6*l-.4,0,-.4]);S('armR',[-1.6*l-.4,0,.4]);}
  else if(a==='Attack'){if(wt==='blade'){const D=1.5,p=(t%D)/D;let ar=-1.4,by=0,bx=0,y=0;
    if(p<.3){const q=ease(p/.3);by=.9-q*1.8;ar=-1.5;}else if(p<.55){const q=ease((p-.3)/.25);by=-.9+q*1.8;ar=-1.3;}else if(p<.7){ar=-3+ease((p-.55)/.15)*.2;by=0;bx=-.2;y=sn((p-.55)/.15*PI)*4;}else{const q=ease((p-.7)/.12);ar=-2.8+q*2.6;bx=q*.35;}
    S('body',[bx,by,0]);S('armR',[ar,0,.1]);S('armL',[-.5,0,-.3]);S('root',[0,0,0],[0,y,0]);S('legL',[-.3,0,0]);S('legR',[.3,0,0]);}
   else if(wt==='bow'){const D=1.6,p=(t%D)/D,dr=p<.6?ease(p/.6):1-ease((p-.6)/.4);S('body',[0,-.35,0]);S('armR',[-1.57,.35,0]);S('armL',[-1.45,.2-dr*.25,0],[0,0,-dr*2.5]);S('head',[0,.3,0]);S('legL',[.3,0,0]);S('legR',[-.25,0,0]);}
   else{const D=1.7,p=(t%D)/D;let ar=-.3,b=0,y=0;if(p<.45){const q=ease(p/.45);ar=-.3-q*2.8;b=-q*.25;}else if(p<.58){const q=ease((p-.45)/.13);ar=-3.1+q*2.05;b=-.25+q*.6;y=sn(q*PI)*3;}else{const q=ease((p-.58)/.42);ar=-1.05+q*.75;b=.35-q*.35;}
    S('body',[b,0,0]);S('armR',[ar,0,.05]);S('wep',[0,0,0]);S('armL',[ar*.9,0,-.05]);S('root',[0,0,0],[0,y,0]);S('legL',[-.35,0,0]);S('legR',[.35,0,0]);}}
  else if(a==='Hurt'){const p=(t%1.1)/1.1,k=p<.5?sn(p/.5*PI):0;S('root',[-k*.35,0,0],[0,k*2,-k*3]);S('armL',[-k*1.2,0,-k*.8]);S('armR',[-k*1.2,0,k*.8]);S('head',[-k*.3,0,0]);inst.tint=[1,.25,.3,k*.6];}
  else if(a==='Victory'){const p=t*5;S('root',[0,sn(t*2)*.4,0],[0,Math.abs(sn(p))*4,0]);S('armL',[-2.9+sn(p)*.3,0,-.3]);S('armR',[-2.9-sn(p)*.3,0,.3]);S('head',[0,0,sn(p)*.15]);S('legL',[sn(p)*.4,0,0]);S('legR',[-sn(p)*.4,0,0]);}
  else if(a==='Talk'){S('root',[0,0,0],[0,sn(t*2)*.12,0]);S('armR',[-1.9+sn(t*6)*.25,0,.5+sn(t*6)*.25]);S('armL',[-.5+sn(t*3)*.2,0,-.15]);S('head',[sn(t*5)*.12,sn(t*1.3)*.25,0]);}
  if(m.kind==='puppet'&&a!=='Attack'){const j=hx(Math.floor(t*7),5)%3-1;o.root=o.root||{r:[0,0,0],t:[0,0,0],s:[1,1,1]};o.root.r=[o.root.r[0],o.root.r[1],j*.05];o.root.t=[o.root.t[0],o.root.t[1]+2+sn(t*1.5),o.root.t[2]];}}
 else if(m.kind==='slime'){if(a==='Idle'){const q=sn(t*4)*.07;S('root',[0,0,sn(t*2.3)*.04],[0,0,0],[1-q,1+q+sn(t*9)*.015,1-q]);}
  else if(a==='Move'||a==='Attack'){const D=a==='Move'?1:1.4,p=(t%D)/D,H=a==='Move'?10:18;let y=0,sq=1,rx=0;if(p<.25)sq=1-ease(p/.25)*.3;else if(p<.75){const q=(p-.25)/.5;y=sn(q*PI)*H;sq=1.18-q*.2;if(a==='Attack')rx=q*PI*2;}else sq=1-sn((p-.75)/.25*PI)*.25;S('root',[rx,0,0],[0,y,a==='Attack'?sn(p*PI)*6:0],[1/Math.sqrt(sq),sq,1/Math.sqrt(sq)]);}
  else if(a==='Hurt'){const k=sn((t%1)*PI);S('root',[0,0,0],[0,k*2,-k*2],[1+k*.3,1-k*.3,1+k*.3]);inst.tint=[1,1,1,k*.7];}}
 else if(m.kind==='rime'){// Rimefang: driven by inst fields set in stepRime (walk, spd, fly, flap, wingOpen, rear, breath, jaw, look, tailYaw, dazed, plates); the viewer animates by name.
  // Loose, overlapping motion: every chain (neck→head→jaw, wing→hand, tail1→3) lags the part before it; wingbeats are asymmetric; the gait is a four-beat walk.
  const E=x=>x<=0?0:x>=1?1:x*x*(3-2*x),C=x=>x<0?0:x>1?1:x,V2=inst.st!=null,TP=2*PI;
  let w=inst.walk??0,spd=inst.spd??0,fly=inst.fly??0,flap=inst.flap??0,wo=inst.wingOpen??0,rear=inst.rear??0,br=inst.breath??0,jaw=inst.jaw??0,look=inst.look??0,ty=inst.tailYaw??0,dz=inst.dazed??0;
  let inh=0,imp=0,chg=0,gust=0,lookP=0;// inhale (breath wind-up), impact (stomp landing), charge lean, gust brace, head-leads-neck offset
  if(!V2){w=t*(a==='Charge'?9:5.2);spd=a==='Walk'?1:a==='Charge'?1.6:0;chg=a==='Charge'?1:0;fly=a==='Fly'?1:0;flap=t*(a==='Gust'?6.5:5.5);wo=a==='Fly'||a==='Gust'?1:0;gust=a==='Gust'?1:0;dz=a==='Dazed'?1:0;
   // idle look: holds, then the head snaps to a new target and the neck follows more slowly
   const R=k=>(Math.sin(k*78.233)*43758.5453%1+1)%1*1.2-.6,k=Math.floor(t/3.2),u=t%3.2,L0=R(k-1),L1=R(k);
   look=L0+(L1-L0)*E(u/1.3);lookP=(L0+(L1-L0)*E(u/.45))-look;jaw=Math.max(0,Math.sin(t*.7))*.12;
   if(a==='Breath'){const q=t%3.4;inh=E(q/.8)*(1-E((q-.8)/.12));const on=E((q-.85)/.1)*(1-E((q-2.7)/.5));br=on;look=on*Math.sin((q-.9)*1.5)*.75;lookP=-Math.cos((q-.9)*1.5)*.12*on;jaw=Math.max(.1*inh,.85*on+Math.sin(t*28)*.05*on);}
   if(a==='Stomp'){const q=t%2;const up=E(q/.6),dn=E((q-.75)/.12),st=C((q-.87)/.9);rear=up*(1-dn)*.92-dn*(1-E(st))*.14;imp=dn*Math.exp(-st*5)*Math.cos(st*22);inh=E(q/.25)*(1-up)*.6;jaw=.55*up*(1-dn)+.3*imp;}
  }else{chg=inst.st==='charge'?1:0;gust=inst.st==='gust'?1:0;inh=inst.inh||0;{const s2=inst.impT??9;imp=s2<1.2?Math.exp(-s2*5)*Math.cos(s2*22):0;}if(inst.st==='roar')gust=.4;
   // follow-through on turns: the tail swings out, the neck leads
   const tn=performance.now()/1000,dt=C(tn-(inst._tn??tn));inst._tn=tn;const ry=inst.ry||0,rate=dt>0?wrapA(ry-(inst._ry??ry))/Math.max(dt,1e-3):0;inst._ry=ry;inst._tr=(inst._tr||0)+(clamp(rate,-4,4)-(inst._tr||0))*Math.min(1,dt*4);}
  const tr=V2?inst._tr||0:0,bre=Math.sin(t*1.25),sp=spd*(1-fly);
  // four-beat walk (BL, FL, BR, FR a quarter apart); a bounding gallop when charging. Stance pushes the foot back slowly, the swing lifts it forward fast.
  const LEG={legBL:0,legFL:chg?.35*TP:.25*TP,legBR:chg?.12*TP:.5*TP,legFR:chg?.47*TP:.75*TP};
  const step=ph=>{const u=((w+ph)/TP%1+1)%1;return u<.62?{x:-1+2*E(u/.62),y:0}:{x:1-2*E((u-.62)/.38),y:Math.sin((u-.62)/.38*PI)};};
  const roll=Math.sin(w-.4)*.045*sp,sway=Math.sin(w-.8)*.06*sp,bob=Math.cos(2*w-.5)*.7*sp;
  // wings: asymmetric beat (b = +1 wings down): a fast downstroke, a slow upstroke; the hand trails the arm and folds in on the way up
  const ws=E(Math.max(wo,fly)),fold=1-ws,beat=ph=>{const u=((ph/TP)%1+1)%1;return u<.38?-1+2*E(u/.38):1-2*E((u-.38)/.62);},uf=((flap/TP)%1+1)%1;
  const b=beat(flap)*ws,b2=beat(flap-.9)*ws,upk=(uf>.38?Math.sin((uf-.38)/.62*PI):0)*ws,heave=beat(flap-1.5)*ws;
  const amp=gust?1:.8,rustle=fold*Math.max(0,Math.sin(t*.9))**12*.12;
  const body=[-.5*rear+.12*chg+fly*.06-dz*.1+bre*.012*(1-fly)-inh*.08+imp*.05-gust*.25+heave*.03*fly,sway+Math.sin(t*.45)*.04*(1-sp)*(1-fly)-tr*.05,roll+dz*(.3+Math.sin(t*1.1)*.08)+Math.sin(flap*.5)*.05*fly-tr*.06*fly];
  S('body',body,[0,bob+rear*3.2-dz*5+bre*.35+inh*1.2-imp*2.2+heave*1.4*fly-chg*1.5,0]);
  for(const nm in LEG){const front=nm[3]==='F',s=step(LEG[nm]),A=(chg?.62:.5)*sp;
   const brace=front?-.9*rear-.35*gust+.25*imp:.5*rear+.2*gust,tuck=front?-1.1-.12*Math.sin(flap-2)*fly:1.05+.15*Math.sin(flap-2.6),dzk=dz*(front?.2:-.1)*Math.sin(t*1.1+(nm[4]==='L'?0:PI));
   S(nm,[(s.x*A+brace)*(1-fly)+tuck*fly+dzk,0,(nm[4]==='L'?-1:1)*(roll*.6)],[0,s.y*spd*(chg?2.2:1.5)*(1-fly),s.y*A*1.2*(1-fly)]);}
  const FA=[.35,-1.25,.95],FH=[0,2.45,-.5],zL=FA[2]*fold+((b>0?b*.5:b*.9)*amp-.12*ws)+rustle+Math.sin(2*w-1.2)*.03*sp*fold+.15*dz,yL=FA[1]*fold-.15*ws+(fly?Math.sin(flap*.5)*.05:0);
  const hz=FH[2]*fold+(b2>0?b2*.3:b2*.5)*ws-.05*ws+rustle*.6,hy=FH[1]*fold+.55*upk+.1*Math.sin(flap-.6)*ws;
  S('wingL',[FA[0]*fold+.08*b*ws,yL,zL]);S('wingL2',[FH[0]*fold,hy,hz]);
  S('wingR',[FA[0]*fold+.08*b*ws,-yL,-zL]);S('wingR2',[FH[0]*fold,-hy,-hz]);
  // neck and head: the neck carries the body's counter-motion so the head stays steady while walking; the head leads looks and lags bobs
  const nk=[-.15*rear+.25*br+.3*chg-.18*fly+dz*.45+Math.sin(2*w-1.1)*.05*sp-.3*inh+.15*imp+Math.sin(flap-1.2)*.07*fly+gust*.1+bre*.015+Math.sin(t*2.2)*.06*dz,look*.55-sway*.7+tr*.18+Math.sin(t*2.2)*.25*dz,-roll*.6];
  const hd=[.3*br-.2*rear-.25*chg+dz*.25+Math.sin(2*w-1.7)*.05*sp-.2*inh+.2*imp+Math.sin(flap-1.9)*.06*fly-gust*.15,look*.45+lookP*.9+Math.sin(t*2.2-.9)*.15*dz,dz*(.25+Math.sin(t*2.2-.8)*.3)-roll*.3];
  S('neck',nk);S('head',hd);S('jaw',[Math.max(jaw,br*.75,chg*.3,gust*.45)*.6+(br?Math.sin(t*31)*.03:0)+dz*(.2+Math.abs(Math.sin(t*2.2))*.1),0,0]);
  // tail: a travelling wave that grows toward the mace, swings against the gait and flies out on turns
  for(let i=0;i<3;i++){const k=i+1,f=1.6+.8*fly+1.2*chg;
   S('tail'+k,[(.12*fly-.1*rear)*(i?.8:1)+Math.sin(t*f*.7-i*.9)*.04*k+(i?.07*dz:.1*dz)-.06*chg+Math.sin(flap-2.2-i*.6)*.06*fly,Math.sin(t*f-i*.95)*(.1+.06*k)*(1-.5*dz)+Math.sin(w-1.1-i*.7)*.09*k*sp+ty*(.45-.05*i)-tr*(.12+.08*i),0]);}
  const n=inst.plates??6;for(let i=0;i<6;i++)S('pl'+i,[0,0,0],[0,Math.sin(t*1.25-i*.4)*.15+imp*(.4+i*.1),0],i<n?[1,1,1]:[0,0,0]);}
 else if(m.kind==='yeti'){// hunched ape: knuckle-walk gallop, heavy breathing, a chest beat now and then; the jaw roars on throws and slams
  const E=x=>x<=0?0:x>=1?1:x*x*(3-2*x),C=x=>x<0?0:x>1?1:x,br=Math.sin(t*2.1),HU=.16;S('ball',[0,0,0],[0,0,0],[0,0,0]);
  let body=[HU+br*.025,0,0],bt=[0,br*.45,0],head=[-HU-.05,0,0],jaw=.08+Math.max(0,br)*.06,aL=[-HU,0,-.06],aR=[-HU,0,.06],tL=[0,0,0],tR=[0,0,0],lL=[0,0,0],lR=[0,0,0],tlL=[0,0,0],tlR=[0,0,0];
  if(a==='Move'){const w=t*7,s1=Math.sin(w),s2=Math.sin(w+PI),lift=k=>Math.max(0,-Math.sin(w+k));
   body=[HU+.14+Math.sin(2*w-.6)*.04,Math.sin(w-.5)*.06,Math.sin(w)*.05];bt=[0,Math.abs(Math.sin(w))*1.6,Math.sin(2*w)*.4];head=[-HU-.2-Math.sin(2*w-1.2)*.05,-Math.sin(w-.5)*.08,0];jaw=.15+Math.abs(Math.sin(w))*.1;
   aL=[-HU-.14+s2*.85,0,-.1];aR=[-HU-.14+s1*.85,0,.1];tL=[0,lift(PI+.4)*1.6,0];tR=[0,lift(.4)*1.6,0];
   lL=[s1*.75,0,0];lR=[s2*.75,0,0];tlL=[0,lift(0)*1.6,0];tlR=[0,lift(PI)*1.6,0];}
  else if(a==='Throw'){const q=Math.min(1,t/1.05),up=E(q/.55),hu=E((q-.6)/.14),bk=E((q-.8)/.2);
   body=[HU-.35*up+.75*hu-.4*bk,0,0];bt=[0,up*1.8-hu*2.2,0];aL=[-2.8*up+2.7*hu-.15*bk,0,-.3*up];aR=[-2.8*up+2.7*hu-.15*bk,0,.3*up];head=[-.45*up+.5*hu-HU,0,0];jaw=.15+.75*hu*(1-bk)+.2*up;lL=[.25*hu,0,0];lR=[-.35*hu,0,0];
   const k=q<.66?Math.min(1,q*4):0;S('ball',[0,0,0],[0,-26*(1-up),12*(1-up)],[k,k,k]);}
  else if(a==='Slam'){const q=Math.min(1,t/1.1),up=E(q/.55),sl=E((q-.55)/.12),rec=E((q-.8)/.2),sh=sl*(1-rec);
   body=[HU-.4*up+1*sl-.6*rec,0,0];bt=[0,up*2.4-sl*4.5+rec*2,sl*3-rec*3];aL=[-3*up+3.7*sl-.7*rec,0,-.25+.35*sl];aR=[-3*up+3.7*sl-.7*rec,0,.25-.35*sl];head=[-.55*up+.6*sl-.1*rec-HU+Math.sin(t*40)*.04*sh,0,0];jaw=.2+.8*up*(1-sl)+.5*sh;lL=[-.35*sl+.35*rec,0,0];lR=[.35*sl-.35*rec,0,0];}
  else if(a==='Hurt'){const k=Math.sin(Math.min(1,t/.5)*PI);body=[HU-.45*k,0,.18*k];head=[-HU-.45*k,0,-.2*k];aL=[-HU-.7*k,0,-.6*k];aR=[-HU-.7*k,0,.6*k];jaw=.2+.6*k;bt=[0,0,-2*k];}
  else{// idle: breathing, looking around, and every ~7 s a chest beat with a roar
   const lp=(t%4.5)/4.5,side=Math.floor(t/4.5)%2?1:-1,lk=(lp<.12?E(lp/.12):lp<.55?1:lp<.67?1-E((lp-.55)/.12):0)*.6*side;head[1]=lk;head[2]=-lk*.15;
   aL[0]+=Math.sin(t*1.05)*.06;aR[0]+=Math.sin(t*1.05+1)*.06;aL[2]-=br*.03;aR[2]+=br*.03;
   const cb=t%7,on=cb>5?E((cb-5)/.25)*(1-E((cb-6.6)/.4)):0;if(on>0){const hit=Math.sin((cb-5)*16);aL=[-1.45*on+Math.max(0,hit)*.3*on,.5*on,-.1-.35*on];aR=[-1.45*on+Math.max(0,-hit)*.3*on,-.5*on,.1+.35*on];body[0]=HU-.25*on;bt[1]+=on*.8;head[0]=-HU-.45*on;jaw=.1+.85*on;}}
  S('body',body,bt);S('head',head);S('jaw',[jaw*.55,0,0]);S('armL',aL,tL);S('armR',aR,tR);S('legL',lL,tlL);S('legR',lR,tlR);}
 else if(m.kind==='ibat'){// ice bat: fast downstroke, the outer wing folds on the way up; ears and feet trail the motion
  const E=x=>x<=0?0:x>=1?1:x*x*(3-2*x),TP=2*PI,fl=a==='Attack'?15:a==='Move'?12:9.5,ph=t*fl,beat=q=>{const u=((q/TP)%1+1)%1;return u<.38?-1+2*E(u/.38):1-2*E((u-.38)/.62);},u0=((ph/TP)%1+1)%1;
  const b=beat(ph),b2=beat(ph-.8),upk=u0>.38?Math.sin((u0-.38)/.62*PI):0;let tr=[0,10+sn(t*2.6)*1.4+beat(ph-1.6)*.9,0],r=[.1,0,0],fold=0;
  if(a==='Move'){tr=[sn(t*1.2)*8,10+sn(t*2.4)*2+beat(ph-1.6),cs(t*1.2)*4];r=[.25,cs(t*1.2)*.6,-cs(t*1.2)*.35];}
  if(a==='Attack'){const p=(t%1.6)/1.6;if(p<.4){const k=E(p/.4);tr=[0,10+k*6,-k*4];r=[-.45*k,0,0];}else if(p<.6){const q=E((p-.4)/.2);tr=[0,16-q*14,-4+q*14];r=[.9*q,0,0];fold=q;}else{const q=E((p-.6)/.4);tr=[0,2+q*8,10-q*10];r=[.9*(1-q),0,0];fold=1-q;}inst.alt={eyes:1};}
  if(a==='Hurt'){const k=sn((t%1)*PI);tr=[0,10-k*3,-k*3];r=[-k,0,k*.5];inst.tint=[1,1,1,k*.7];}
  S('root',r,tr);const am=1-fold*.75;
  S('wl',[0,.55*fold,(b*.8+.1)*am+.9*fold]);S('wr',[0,-.55*fold,-((b*.8+.1)*am+.9*fold)]);
  S('wl2',[0,-.55*upk*am+.6*fold,(b2*.45+.5*upk)*am+1.2*fold]);S('wr2',[0,.55*upk*am-.6*fold,-((b2*.45+.5*upk)*am+1.2*fold)]);
  S('ft',[.35*Math.sin(ph-1.4)*.5+.3+.6*fold,0,0]);}
 else if(m.kind==='frost'||m.kind==='sledge'||m.kind==='wave'||m.kind==='cube'||m.kind==='prism'||m.kind==='bell'||m.kind==='mirror'||m.kind==='wolf'||m.kind==='fmage'||m.kind==='jarl')FR_POSE(inst,S,t,a,m);
 else if(m.kind==='tour'){if(window.TOUR_POSE)TOUR_POSE(inst,S,t,a,m);}
 else if(m.kind==='brazier'){const tt=performance.now()/1000+(inst.x||0)*.1;S('f',[Math.sin(tt*7)*.05,tt*2,Math.cos(tt*6)*.05],[0,0,0],[1+Math.sin(tt*11)*.08,1+Math.sin(tt*9)*.15,1+Math.cos(tt*10)*.08]);}
 else if(m.kind==='beacon'){const tt=performance.now()/1000+(inst.x||0)*.1,lit=inst.lit??(a==='Lit'?1:0),k=lit*(1+Math.sin(tt*9)*.07);S('f',[Math.sin(tt*5)*.04,tt*1.6,Math.cos(tt*4)*.04],[0,0,0],[k*(1+Math.sin(tt*12)*.06),k*(1+Math.sin(tt*8)*.14),k*(1+Math.cos(tt*11)*.06)]);inst.lk=.12+.88*lit;}
 else if(m.kind==='bat'){const fl=a==='Attack'?20:a==='Move'?16:13,w=sn(t*fl);let tr=[0,10+sn(t*3)*1.5,0],r=[0,0,0];
  if(a==='Move'){tr=[sn(t*1.2)*8,10+sn(t*2.4)*2,cs(t*1.2)*4];r=[0,cs(t*1.2)*.6,-cs(t*1.2)*.3];}
  if(a==='Attack'){const p=(t%1.6)/1.6;if(p<.4){tr=[0,10+ease(p/.4)*6,-ease(p/.4)*4];r=[-.4*ease(p/.4),0,0];}else if(p<.6){const q=ease((p-.4)/.2);tr=[0,16-q*14,-4+q*14];r=[.8*q,0,0];}else{const q=ease((p-.6)/.4);tr=[0,2+q*8,10-q*10];}inst.alt={eyes:1};}
  S('root',r,tr);S('wl',[0,0,-w*.9]);S('wr',[0,0,w*.9]);if(a==='Hurt'){const k=sn((t%1)*PI);S('root',[-k,0,k*.5],[0,10-k*3,-k*3]);inst.tint=[1,1,1,k*.7];}}
 else if(m.kind==='matri'){const act=inst.act||({Volley:'volley',Nova:'nova',Feathers:'feathers',Dive:'dive',Beam:'beam',Summon:'summon'})[a]||'',at=inst.actT??(t%({volley:2.2,nova:2.6,feathers:3,dive:3.8,beam:3.6,summon:1.6}[act]||3)),br=Math.sin(t*1.6),ph=inst.ph||1;
  const L=(A,B,k)=>A.map((v,i)=>v+(B[i]-v)*k),E=x=>x<=0?0:x>=1?1:x*x*(3-2*x),C=x=>Math.max(0,Math.min(1,x));
  // wing poses (left wing; the right one is mirrored): rest = folded along the flanks
  const REST=[[.4,-1.45,-.4],[0,.3,2.6]],MANT=[[0,.3,-.28],[0,.35,-.1]],UP=[[0,.05,-1.15],[0,.1,-.45]],DOWN=[[0,-.1,.6],[0,0,.35]],FLAT=[[0,-.05,.05],[0,0,0]],TUCK=[[.25,-1.55,-.1],[0,.2,2.75]];
  let W=REST,hd=[0,0,Math.sin(t*.7)*.14],jaw=0,root=[0,0,0],tr=[0,0,0],legs=0,halo=1,hs=.9,orb=0,eyes=0,cape=Math.sin(t*1.3)*.05,tail=0;
  // idle: owl head snaps to look aside and back, wings shuffle with breathing
  const hp=(t%5)/5,side=Math.floor(t/5)%2?1:-1;hd[1]=(hp<.08?E(hp/.08):hp<.42?1:hp<.5?1-E((hp-.42)/.08):0)*.95*side;W=[[REST[0][0],REST[0][1],REST[0][2]+br*.03],REST[1]];
  if(a==='Move'){const q=(t%.8)/.8,j=Math.sin(q*PI),f=Math.sin(q*PI*2);tr=[0,j*7,0];legs=q<.2?-E(q/.2)*.3:j*.35;W=[L(UP[0],DOWN[0],(f+1)/2),L(UP[1],DOWN[1],(f+1)/2)];hd=[-.15,0,0];cape=j*.35;}
  if(act==='volley'){// mantle: wings spread and curl forward, a pulse with every shot
   const k=E(C(at/.6)),out=E(C((at-1.6)/.5)),pulse=Math.max(0,Math.sin(C((at-.8)/.12)*PI))+(ph>1?Math.max(0,Math.sin(C((at-1.3)/.12)*PI)):0);
   W=[L(L(REST[0],MANT[0],k),REST[0],out),L(L(REST[1],MANT[1],k),REST[1],out)];W[0]=[W[0][0],W[0][1]+pulse*.35,W[0][2]-pulse*.15];hd=[.2*k-pulse*.15,0,0];jaw=k*.5+pulse*.5;orb=k*(1-out)*(1+pulse*.4);eyes=1;halo=1+k*.25;hs=3+k*6;cape=.2*k;tr=[0,0,-pulse*1.5];}
  if(act==='nova'){// rise with wings overhead, slam them down: a ring bursts out
   const up=E(C(at/.85)),sl=E(C((at-.85)/.12)),rec=E(C((at-1.3)/.6)),up2=ph===3?E(C((at-1.15)/.3))*(1-E(C((at-1.45)/.1))):0;
   const raise=Math.max(up*(1-sl),up2),down=sl*(1-rec)*(1-up2);W=[L(L(L(REST[0],UP[0],raise),DOWN[0],down),REST[0],rec*(1-raise)),L(L(L(REST[1],UP[1],raise),DOWN[1],down),REST[1],rec*(1-raise))];
   tr=[0,raise*9-down*2,0];legs=raise*.5-down*.3;hd=[-.4*raise+.25*down,0,0];jaw=raise*.9;eyes=1;halo=1+raise*.7;hs=2+raise*10;cape=-.4*raise+.3*down;tail=.3*raise;}
  if(act==='feathers'||inst.spin){// lift, spread flat and spin into a storm
   const k=E(C(at/.5)),o=1-E(C((at-2.3)/.5));W=[L(REST[0],FLAT[0],k*o),L(REST[1],FLAT[1],k*o)];W[0]=[W[0][0],W[0][1],W[0][2]+Math.sin(t*16)*.06*k*o];
   root=[0,(inst.spinA??t*12)*(k*o>0?1:0),0];tr=[0,k*o*6+Math.sin(t*6)*.8*k*o,0];jaw=.5*k;eyes=1;cape=.4*k;legs=.4*k;hs=8;}
  if(act==='summon'){// screech: head thrown back, wings raised and trembling
   const k=E(C(at/.35)),o=1-E(C((at-1.1)/.4)),tr2=Math.sin(t*40)*.05;W=[L(REST[0],[UP[0][0],UP[0][1]+.25,UP[0][2]+.35+tr2],k*o),L(REST[1],UP[1],k*o)];hd=[-.7*k*o,0,0];jaw=1*k*o;halo=1+.5*k*o;hs=12;eyes=1;}
  if(act==='beam'){// hex-eye beam: head locks on, wings half spread and steady, the halo whirls
   const k=E(C(at/.5)),o=1-E(C((at-3.1)/.4));W=[L(REST[0],L(MANT[0],FLAT[0],.5),k*o),L(REST[1],MANT[1],k*o)];hd=[.12*k,inst.beamA??0,0];jaw=.25*k;eyes=1;halo=1+k*.35;hs=14*k+1;tr=[Math.sin(t*35)*.25*k*o,0,0];}
  if(act==='trans'){W=[L(REST[0],UP[0],.8),L(REST[1],UP[1],.8)];W[0][2]+=Math.sin(t*22)*.08;hd=[-.5,0,Math.sin(t*30)*.06];jaw=1;halo=1.3+Math.sin(t*20)*.2;hs=16;eyes=1;tr=[Math.sin(t*50)*.6,0,0];}
  if(act==='dive'||inst.tuck){// crouch, a huge launch flap, hover beating slowly, then tuck and plunge talons first; land with wings slammed down
   const dp=inst.dphase??(at<.5?0:at<1.1?1:at<2.4?2:at<2.62?3:4);
   if(dp===0){const k=E(C(at/.5));W=[L(REST[0],UP[0],k),L(REST[1],UP[1],k)];legs=-.4*k;tr=[0,-2*k,0];hd=[.3*k,0,0];}
   else if(dp===1||dp===2){const f=(Math.sin(t*(dp===1?14:7))+1)/2;W=[L(UP[0],DOWN[0],f),L(UP[1],DOWN[1],f)];legs=.8;hd=[.35,0,0];tail=.3;}
   else if(dp===3){W=TUCK;root=[.75,0,0];legs=-1.2;hd=[-.5,0,0];jaw=.6;tail=-.4;}
   else{const k=1-E(C((at-2.62)/.9));W=[L(REST[0],DOWN[0],k),L(REST[1],DOWN[1],k)];legs=-.3*k;tr=[0,-1.5*k,0];hd=[.2*k,0,0];}
   eyes=1;cape=-.2;}
  if(a==='Hurt'){const k=Math.sin((t%1)*PI);root=[-k*.4,0,k*.2];tr=[0,k*2,-k*3];W=[L(W[0],UP[0],.5*k),L(W[1],UP[1],.5*k)];jaw=.6*k;inst.tint=[1,1,1,k*.7];}
  const bl=(t%3.6)>3.45&&!eyes?.12:1;
  S('wl',W[0]);S('wl2',W[1]);S('wr',[W[0][0],-W[0][1],-W[0][2]]);S('wr2',[W[1][0],-W[1][1],-W[1][2]]);
  S('head',hd);S('jaw',[jaw*.55,0,0]);S('eyes',[0,0,0],[0,0,0],[1,bl,1]);S('cape',[cape-Math.abs(br)*.02,0,0]);S('tail',[Math.sin(t*1.1)*.06+tail,Math.sin(t*.8)*.12,0]);
  inst._ha=(inst._ha||0)+Math.min(.1,Math.max(0,t-(inst._hp??t)))*hs;inst._hp=t;S('halo',[0,0,inst._ha],[0,0,0],[halo,halo,halo]);S('orb',[t*3,t*2,0],[0,26,16],[orb,orb,orb]);
  S('body',[0,0,0],[0,br*.25,0],[1+br*.012,1-br*.008,1+br*.012]);
  S('root',root,tr,[1,1,1]);inst.alt=(inst.red||eyes||ph>1)?{eyes:1}:null;}
 else if(m.kind==='burr'){if(a==='Idle'){S('body',[0,0,sn(t*2)*.08],[0,Math.abs(sn(t*2))*.4,0]);S('feet',[0,0,0],[0,0,0],[1,1,1]);}
  else if(a==='Move'||a==='Attack'){const sp=a==='Attack'?14:6,p=a==='Attack'?(t%1.6)/1.6:0;S('body',[t*sp,0,0],[0,-1,a==='Attack'?sn(p*PI*2)*8:0]);S('feet',[0,0,0],[0,0,0],[0,0,0]);}
  else{const k=sn((t%1)*PI);S('body',[-k*.4,0,0],[0,k*2,-k*2]);inst.tint=[1,1,1,k*.7];}}
 else if(m.kind==='owl'){const bl=(t%3.2)>3.05?.1:1;S('eyes',[0,0,0],[0,0,0],[1,bl,1]);S('orb',[0,0,0],[0,0,0],[0,0,0]);S('crown',[0,0,Math.sin(t*1.1)*.05],[0,Math.sin(t*2)*.5,0],[1,1,1]);S('tail',[Math.sin(t*1.3)*.06-(a==='Attack'?.35:0),Math.sin(t*.9)*.15,0],[0,0,0],[a==='Attack'?1.35:1,1,1]);
  if(a==='Idle'){S('root',[0,sn(t*.9)*.35,sn(t*1.3)*.06]);S('wl',[0,0,-.05]);S('wr',[0,0,.05]);}
  if(a==='Move'){const p=(t%.8)/.8;S('root',[0,0,0],[0,sn(p*PI)*5,0]);S('wl',[0,0,-.4*sn(p*PI)]);S('wr',[0,0,.4*sn(p*PI)]);}
  if(a==='Attack'){const p=(t%2)/2,k=ease(p/.3);S('wl',[0,0,-1.3*k]);S('wr',[0,0,1.3*k]);S('root',[0,0,0],[0,k*3,0]);inst.alt={eyes:1};const g=p<.7?ease((p-.2)/.4):0;S('orb',[t*3,t*2,0],[0,10,8],[g,g,g]);}
  if(a==='Hurt'){const k=sn((t%1)*PI);S('root',[-k*.5,0,0],[0,k*2,-k*2]);inst.tint=[1,1,1,k*.7];}
  if(inst.tuck){S('wl',[-.4,.6,-.9]);S('wr',[-.4,-.6,.9]);S('root',[.5,0,0]);S('tail',[.4,0,0],[0,0,0],[.7,1,1]);}
  if(inst.spin){S('root',[0,t*14,0]);S('wl',[0,0,-1.4]);S('wr',[0,0,1.4]);}}
 else if(m.kind==='bramble'){S('canopy',[sn(t*.8)*.025,0,sn(t*.6)*.03]);for(let i=0;i<4;i++)S('house'+i,[sn(t*1.4+i)*.12,0,sn(t*1.1+i*2)*.15]);S('armL',[sn(t*.9)*.08,0,-.05+sn(t*1.1)*.06]);S('armR',[sn(t*.9+1)*.08,0,.05-sn(t*1.1)*.06]);S('gl',[0,t*.2,0],[0,sn(t*2)*1.5,0]);S('jaw',[.05+sn(t*1.7)*.04,0,0]);
  if(a==='Swipe'){const p=(t%2.2)/2.2;const k=p<.4?ease(p/.4):p<.55?1-ease((p-.4)/.15)*2:-1+ease((p-.55)/.45);S('armR',[-.2*k,k>0?-.5*k:.9*-k,.9*k-(k<0?.6*k:0)]);S('jaw',[.15+(k<0?-k*.25:0),0,0]);}
  if(a==='Roar'){const p=(t%2.4)/2.4,k=p<.25?ease(p/.25):p<.75?1:1-ease((p-.75)/.25);S('jaw',[.05+k*.5,0,0]);S('root',[0,0,0],[k*sn(t*60)*.6,0,0]);S('armL',[0,0,-.4*k]);S('armR',[0,0,.4*k]);S('canopy',[0,0,sn(t*30)*.04*k]);}
  if(a==='Ultimate'){const p=(t%3.4)/3.4;const up=p<.45?ease(p/.45):p<.55?1-ease((p-.45)/.1)*1.6:-.6+ease((p-.55)/.45)*.6;S('armL',[0,0,-up*.9]);S('armR',[0,0,up*.9]);S('jaw',[.1+Math.max(0,up)*.45,0,0]);S('root',[0,0,0],[p>.45&&p<.6?sn(t*70)*1:0,up>0?up*3:0,0]);S('gl',[0,t*2,0],[0,0,0],[1+up*.4,1+up*.4,1+up*.4]);inst.tint=[1,.6,.2,Math.max(0,up)*.12];}}
 else if(m.kind==='chest'){const o=inst.open??(a==='Open'?clamp(Math.sin(t*1.4)*1.5+.3,0,1):0),sh=inst.shake||0;S('lid',[-1.75*o,0,Math.sin(t*60)*.04*sh],[0,Math.sin(Math.min(1,o*2)*PI)*1.2+Math.abs(Math.sin(t*40))*.5*sh,0]);S('hideT',[0,0,0],[0,0,0],[1,1,1]);}
 else if(m.kind==='beetle'){const c=inst.charge??(a==='Fuse'?(t%1.6)/1.6:0),mv=a==='Move'||c>0?1:0,ph=t*(c>0?26:20);
  for(let i=0;i<6;i++){const sd=i%2?1:-1,row=(i/2)|0,g=(row+(sd>0?1:0))%2,w=ph+(g?PI:0);S('l'+i,[Math.sin(w)*.5*mv,0,-sd*Math.max(0,Math.cos(w))*.5*mv]);}
  const pu=c?Math.abs(Math.sin(t*(8+30*c))):0,op=c*(.8+.25*pu);
  S('body',[Math.sin(ph*2)*.03*mv,0,Math.sin(ph)*.05*mv],[0,Math.abs(Math.sin(ph))*.35*mv,0]);
  S('el',[-op*.25,0,op*.95]);S('er',[-op*.25,0,-op*.95]);
  S('sac',[0,0,0],[0,c*.6,-c*.4],[1+c*.35*pu+c*.2,1+c*.35*pu+c*.2,1+c*.3*pu+c*.15]);
  S('head',[Math.sin(t*2.1)*.08,Math.sin(t*1.3)*.15+(c?Math.sin(t*60)*.08*c:0),0]);
  if(c)inst.tint=[1,.62,.15,c*.45*pu];}
 else if(m.kind==='gwing'){const fr=inst.flap||(a==='Swoop'?5:8),w=Math.sin(t*fr),w2=Math.sin(t*fr-.8),hg=inst.hang??(a==='Hang'?1:0),dv=inst.dive??(a==='Swoop'?.5+.5*Math.sin(t*2):0),sc=inst.screech??(a==='Screech'?Math.abs(Math.sin(t*1.6)):0);if(inst.red==null&&a==='Rage')inst.tint=[1,.2,.35,.12+.08*Math.sin(t*8)];
  const amp=hg?0:(1-dv*.75),wr=Math.max(inst.wrap||0,hg),flare=dv>.85?(dv-.85)/.15:0;
  // flight: the arm leads, the hand lags so the wing ripples; diving sweeps both back; hanging wraps them around the body
  // hanging: the wings are wrapped round the front like a cloak; now and then one wing peeks open, breathing shifts them
  const hp=(t%7)/7,pkL=hg*Math.max(0,Math.sin(Math.min(1,Math.max(0,(hp-.55)/.3))*PI)),pkR=hg*Math.max(0,Math.sin(Math.min(1,Math.max(0,(hp-.15)/.22))*PI))*.6,br=Math.sin(t*1.4)*.04*hg;
  const wrp=hg?0:(inst.wrap||0);
  S('wl',[0,-dv*.85+wrp*1.35+hg*(.78-pkL*.75+br),-w*.75*amp+dv*.25-wrp*.15+flare*.3-hg*(1.32-pkL*.35)]);S('wl2',[0,-dv*.7+wrp*1.7+hg*(.7-pkL*.6),-w2*.55*amp+dv*.15-wrp*.2-hg*(.05-pkL*.25)]);
  S('wr',[0,dv*.85-wrp*1.35-hg*(.78-pkR*.75+br),w*.75*amp-dv*.25+wrp*.15-flare*.3+hg*(1.32-pkR*.35)]);S('wr2',[0,dv*.7-wrp*1.7-hg*(.7-pkR*.6),w2*.55*amp-dv*.15+wrp*.2+hg*(.05-pkR*.25)]);
  S('perch',[0,0,0],[0,0,0],hg>.97?[1,1,1]:[0,0,0]);
  S('head',[-sc*.7-hg*(.55+Math.sin(t*.5)*.1)-dv*.25,Math.sin(t*.7)*.25*(1-sc)*(hg?1.6:1),hg?Math.sin(t*.9)*.18+(pkL-pkR)*.2:0]);S('jaw',[.15+sc*.8+dv*.35+Math.max(0,Math.sin(t*1.1))*.12,0,0]);
  S('ft',[hg?0:.45+dv*.7,0,0]);
  S('body',[hg?Math.sin(t*1.2)*.03:0,0,0],[0,hg?0:-w*1.2*amp,0],hg?[1+br,1,1+br]:[1,1,1]);
  S('root',[hg?PI+Math.sin(t*.7)*.05:dv*1.05,0,hg?Math.sin(t*.9)*.07:(inst.bank||0)],[0,hg?44:Math.sin(t*fr*.5)*1.2*(1-dv),0],[1,1,1]);inst.alt=(inst.red??(a==='Rage'))?{eyes:1}:null;}
 else if(m.kind==='scorp'){const emp=inst.m.parts.length>14,mv=inst.spd??(a==='Move'?1:0),bur=inst.bur??(a==='Burrow'?Math.min(1,t/.8):0);
  const st=inst.sting??(a==='Sting'?Math.max(0,Math.sin(t*3)):0),cock=st<=.7?st/.7:0,strike=st>.7?(st-.7)/.3:0;
  // clamp: 0..1 rear and open the claws, 1..2 lunge and snap shut; grip keeps squeezing
  const cq=inst.clamp??(a==='Clamp'?(t%1.8)/.9:0),grip=inst.grip||0,open=cq<1?cq:Math.max(0,1-(cq-1)*5),reach=cq<1?cq*.5:Math.min(1,.5+(cq-1)*2.5),sq=grip?Math.sin(t*30)*.06:0;
  const ph=t*(emp?11:15)*(bur>.5?1.5:1),gt=Math.max(mv,bur>.5?1:0);
  for(let i=0;i<8;i++){const sd=i%2?1:-1,row=(i/2)|0,g=(row+(sd>0?1:0))%2,w=ph+(g?PI:0)+row*.4;S('l'+i,[Math.sin(w)*.4*gt,Math.sin(w)*.1*gt*sd,-sd*Math.max(0,Math.cos(w))*.42*gt]);}
  const idle=Math.sin(t*2.4)*.1*(1-mv)*(1-reach),wob=Math.sin(ph)*.06*mv;
  S('cl',[-reach*.35-open*.1,.3+idle+wob-reach*.42,0],[0,open*.8,reach*3.4]);S('cr',[-reach*.35-open*.1,-.3-idle-wob+reach*.42,0],[0,open*.8,reach*3.4]);
  S('clf',[0,-open*.75+(grip?.12:0)+sq,0]);S('crf',[0,open*.75-(grip?.12:0)-sq,0]);
  S('body',[st*.12-reach*.06+grip*.04,0,Math.sin(ph)*.035*mv],[0,Math.abs(Math.sin(ph))*.35*mv,-reach*1.2]);
  if(emp){const fq=mv?4:2.2,lash=a==='Lash'?Math.sin(t*5):0,up=bur*.55;
   for(let i=1;i<=7;i++){const ph2=i*.7;S('t'+i,[-cock*(i<3?.22:.04)+strike*(i===1?1.25:i===2?.3:.04)+Math.sin(t*fq-ph2)*.06*(1+mv)-up*(i<3?.35:-.05)+Math.sin(t*30)*bur*.02,Math.sin(t*1.3-ph2*.7)*.07+lash*.16*Math.sin(-ph2*.3+1)+(bur?Math.sin(t*3-ph2)*.12:0),lash*.04]);}
   S('sting',[-cock*.3+strike*.55+Math.sin(t*3)*.08,0,0],[0,0,0],[1+st*.12,1+st*.12,1+st*.12]);}
  else S('tail',[-cock*.3+strike*1.35+Math.sin(t*2)*.08-bur*.4,Math.sin(t*1.3)*.15,0],[0,0,strike*2]);
  // burrowing: the body sinks into the sand, only the tail stays up like a periscope
  S('root',[0,0,0],[0,-bur*(emp?11:8),0]);}
 else if(m.kind==='door'){const tt=performance.now()/1000,o2=inst.open??window.__PVo??(a==='Open'?Math.min(1,(t%4)/2.2):0),cl=x=>Math.max(0,Math.min(1,x));
  if(m.parts.some(p=>p.n==='lock')){const k1=cl(o2*3),b=cl(o2*3-1),l=cl((o2-.5)*2);S('lock',[0,0,k1*PI*.5]);S('bolt',[0,0,0],[-b*7,0,0]);const sw=l<=0?0:l>=1?1:1+2.2*(l-1)**3+1.2*(l-1)**2;S('L',[0,sw*PI/2,0]);S('R',[0,-sw*PI/2,0]);}
  else if(m.parts.some(p=>p.n==='g')){const e=o2*o2*(3-2*o2),sh=o2>0&&o2<1?Math.sin(tt*45)*.25:0;S('g',[0,0,0],[sh,e*22,0]);S('gr',[0,0,o2*9]);S('gb',[0,0,-o2*9]);}
  else if(m.parts.some(p=>p.n==='twL')){const hs=inst.hearts??(a==='Open'?3:Math.floor((t%6)/1.5));
   for(let i=1;i<=3;i++){const beat=1+Math.max(0,Math.sin(tt*5+i))**6*.18,k=hs>=i?Math.max(0,.2-(o2*.2)):beat;S('h'+i,[0,0,Math.sin(tt*1.3+i)*.05],[0,0,0],[k,k,k]);}
   const wi=cl(o2/.25),pa=cl((o2-.2)/.8),e=pa*pa*(3-2*pa),shk=wi>0&&pa<.2?Math.sin(tt*45)*.4:0;inst.alt=wi>.5?{twL:1,twR:1}:null;
   const sway=Math.sin(tt*.9)*.015*(1-pa);
   S('twL',[0,e*.9,sway-e*.25],[-e*16+shk,-e*e*26,-e*4],[1-e*.25,1-e*.35,1]);S('twR',[0,-e*.9,-sway+e*.25],[e*16+shk,-e*e*26,-e*4],[1-e*.25,1-e*.35,1]);}
  else if(m.parts.some(p=>p.n==='ice')){const lit=inst.lit??(a==='Beacons'||a==='Open'?3:0),e=o2*o2*(3-2*o2),shk=o2>0&&o2<1?Math.sin(tt*50)*.35:0;
   for(let i=1;i<=3;i++){const k=lit>=i?1+Math.sin(tt*9+i*2)*.12:0;S('b'+i,[0,Math.sin(tt*3+i)*.3,0],[0,0,0],[k,k*(1+Math.sin(tt*13+i)*.1),k]);}
   S('ice',[0,0,0],[shk,-e*20,0],[1-e*.25,Math.max(.02,1-e),1-e*.4]);}
  else if(m.parts.some(p=>p.n==='slab')){const sa=inst.seals??(a==='Seals'||a==='Open'?3:0);for(let i=1;i<=3;i++){const k=sa>=i?1+Math.sin(tt*4+i)*.08:0;S('s'+i,[0,0,tt*2],[0,0,0],[k,k,k]);}S('slab',[0,0,0],[Math.sin(tt*40)*(o2>0&&o2<1?.4:0),-o2*33,0]);}
  else if(m.parts.some(p=>p.n==='kh')){const k1=cl(o2*2.5),l=cl((o2-.4)/.6),l1=inst.lk1??(a==='Open'?1:0),l2=inst.lk2??(a==='Open'?1:0);
   // drive: the big gear turns slowly at rest, faster with each valve turned, fast while the bolts draw back
   const dt=Math.min(.1,Math.max(0,t-(inst._pt??t)));inst._pt=t;const busy=(o2>0&&o2<1?1:0)+l1*.4+l2*.4,spd=.35+l1*.5+l2*.5+(o2>0&&o2<.45?4:0);inst._ga=(inst._ga||0)+dt*spd;inst._sp=(inst._sp||0)+dt*(.6+busy*1.2);
   // each gear's angle follows from its neighbour: rolling ratio N_a/N_b and a phase that puts a gap opposite the neighbour's tooth
   const ang={gC:inst._ga},NA={gC:10,gL:6,gR:6,gL2:8,gR2:8},mesh=(b0,c,th)=>{ang[c]=th+PI+PI/NA[c]-(ang[b0]-th)*NA[b0]/NA[c];},tl=Math.atan2(-9.7,-5.6),tr=Math.atan2(-9.7,5.6);
   mesh('gC','gL',PI);mesh('gC','gR',0);mesh('gL','gL2',tl);mesh('gR','gR2',tr);
   for(const n in ang)S(n,[0,0,ang[n]]);
   // pistons ride on the crank pins (radius 4) of the lower gears
   S('pr0',[0,0,0],[0,4*Math.sin(ang.gL2)-3,0]);S('pr1',[0,0,0],[0,4*Math.sin(ang.gR2)-3,0]);
   for(let i=0;i<4;i++){const sx=i%2?1:-1;S('ba'+i,[0,0,0],[sx*k1*11,0,0]);}
   S('kh',[0,0,inst._ga*1.5]);S('lkL',[0,0,inst._sp*l1*3],[0,0,0],[.6+l1*.6,.6+l1*.6,1]);S('lkR',[0,0,-inst._sp*l2*3],[0,0,0],[.6+l2*.6,.6+l2*.6,1]);
   S('nd0',[0,0,1.2-l1*1.6-busy*.6+Math.sin(t*23)*.06*(1+busy)]);S('nd1',[0,0,1.2-l2*1.6-busy*.6+Math.cos(t*19)*.06*(1+busy)]);
   // steam: puffs from the two stacks always, the side valves blast while the door is busy
   // seam steam: the moment the bars are out, steam jets from the seam before the leaves move
   const seam=cl((o2-.3)/.12)*(1-cl((o2-.6)/.25));
   for(let i=0;i<12;i++){const stack=i<4,side=i>=4&&i<8,q=((inst._sp*(stack?.8:1.4))+i/4)%1,sx=i%2?1:-1;let pos,sc;
    if(stack){pos=[sx*9+Math.sin(q*5+i)*1.2,57+q*14,Math.cos(q*4+i)];sc=(.5+q*1.3)*(.7+busy*.5);}
    else if(side){pos=[sx*(25+q*9),7+q*3,7+q*2];sc=busy>.3?(.4+q*1.4):0;}
    else{const k=i-8,y0=5+k*7.5;pos=[Math.sin(q*9+k)*1.5,y0+q*4,3+q*14];sc=seam>0?(.5+q*1.8)*seam:0;}
    S('st'+i,[0,0,0],pos,q<.92?[sc,sc,sc]:[0,0,0]);}
   // the leaves: a heavy push outward as the seal breaks, then a slow swing with a settle at the end
   const push=cl((o2-.38)/.06)*(1-cl((o2-.47)/.08)),sw=l<=0?0:l>=1?1:1+2.2*(l-1)**3+1.2*(l-1)**2;
   S('L',[0,sw*PI/2,0],[-push*.3,0,push*1.6]);S('R',[0,-sw*PI/2,0],[push*.3,0,push*1.6]);}
  else if(m.parts.some(p=>p.n==='sg')){const r=inst.rise??(a==='Open'?1-cl((t%3.2)-1.2):1),pr=inst._pr??r;if(r<pr-1e-4)inst._sh=1;else if(r>pr+1e-4)inst._sh=0;inst._pr=r;
   const sh=inst._sh?1-r:0,up=inst._sh?1:r,fl=cl(sh/.35),bu=cl((sh-.3)/.7),ap=up*up;
   const dt=Math.min(.1,Math.max(0,t-(inst._pt??t)));inst._pt=t;inst._ra=(inst._ra||0)+dt*(.6+fl*9);const ra=inst._ra,low=-(1-up)*21;
   S('po',[0,0,0],[0,low-bu*bu*22,0]);
   S('veil',[0,0,0],[Math.sin(t*23)*.15*(1+fl*4),low-bu*10,0],[1+Math.sin(t*7)*.03,Math.max(0,1-bu*1.4)*(ap),1]);
   for(let i=0;i<6;i++){const mid=(i+.5)/6*6.283+ra,k=bu*bu;S('o'+i,[k*(i%2?4:-4),k*(i%3-1)*3,ra],[Math.cos(mid)*k*22,low+Math.sin(mid)*k*18+k*4,k*(8+i*3)],[ap*(1-k*.8),ap*(1-k*.8),1]);}
   const p1=ap*(1+fl*.25)*(1-bu);S('r1',[0,0,-ra*1.6],[0,low,0],[p1,p1,1]);
   const ps=ap*(1+Math.sin(t*3)*.08+fl*.8)*(bu<.15?1:Math.max(0,1-(bu-.15)*5));S('sg',[0,0,0],[0,low,0],[ps,ps*(1-(Math.sin(t*.9)>.96?.85:0)),1]);}
  else{const r=inst.rise??(a==='Open'?1-cl((t%3)-1.5):1);S('w',[0,0,0],[Math.sin(tt*30)*(r<1&&r>0?.3:0),-(1-r)*21,0],[1,1+Math.sin(tt*6)*.02,1]);}}
 else if(m.kind==='heartpod'){const tt=performance.now()/1000,hit=inst.hit||0,ph=(tt*1.15)%1,lub=Math.exp(-(((ph-.05)/.05)**2)),dub=Math.exp(-(((ph-.22)/.05)**2))*.7,b=1+(lub+dub)*.14+hit*.25;S('h',[Math.sin(tt*.7)*.05,Math.sin(tt*.4)*.3,0],[Math.sin(tt*60)*hit*.8,0,0],[b,b*(1-lub*.03),b]);S('c',[0,Math.sin(tt*.5)*.05,(lub+dub)*.012]);}
 else if(m.kind==='lever'){const pl=inst.pull??(a==='Pull'?(Math.sin(t*2)>0?1:0):0),dt=Math.min(.1,Math.max(0,t-(inst._pt??t)));inst._pt=t;
  const v0=inst._lv??pl,vel=(inst._lvv||0)+((pl-v0)*90-(inst._lvv||0)*11)*dt;inst._lvv=vel;inst._lv=v0+vel*dt;S('h',[-.75+inst._lv*1.5,0,0]);S('lamp',[0,0,0],[0,0,0],[1,1,1]);inst.alt=inst._lv>.5?{lamp:1}:null;}
 else if(m.kind==='plate'){const pr=inst.press??(a==='Press'?(Math.sin(t*1.2)>0?1:0):0),dt=Math.min(.1,Math.max(0,t-(inst._pt??t)));inst._pt=t;
  // dust: blown up and away while pressed; settles back slowly after
  if(pr>.5){inst._pd=(inst._pd||0)+dt;inst._dr=0;}else{if(inst._pd)inst._pd=0;inst._dr=Math.min(1,(inst._dr??1)+dt*.35);}
  const q=Math.min(1,(inst._pd||0)/1.8);S('t',[0,0,0],[0,-pr*.9,0]);inst.alt=pr>.5?{t:1}:null;
  for(let i=0;i<8;i++){const an=i/8*6.283+.3,sw=Math.sin(t*3+i)*q;if(pr>.5)S('d'+i,[q*3*(i%2?1:-1),q*4,0],[Math.cos(an)*q*(5+i%3*2)+sw,-.9+q*(7+(i%4)*2)+Math.sin(q*PI)*2,Math.sin(an)*q*(5+i%3*2)+Math.cos(t*2+i)*q],[(1-q)*.55+.01,(1-q)*.55+.01,(1-q)*.55+.01]);
   else{const g=(inst._dr??1)*.5;S('d'+i,[0,0,0],[0,0,0],[g,g,g]);}}}
 else if(m.kind==='pad'){const l=inst.launch??(a==='Launch'?Math.max(0,Math.sin(t*3)):0);S('t',[0,0,0],[0,l>.5?(l-.5)*6:-l*2,0],[1+l*.2,1,1+l*.2]);
  if(m.parts.some(p=>p.n==='jet')){const sp=Math.max(0,Math.sin(t*1.3))**10*.3+Math.max(0,Math.sin(t*2.9+1))**14*.15,h=Math.max(l*1.05,sp,.03),fl=Math.sin(t*20)*.06;
   if(m.parts.some(p=>p.n==='pf0')){// steam: nozzle jet + billowing puffs
    S('jet',[0,t*3,0],[0,3,0],[1+fl,.35+h*1.4,1+fl]);for(let i=0;i<8;i++){const q=(t*(.55+h*.9)+i/8)%1,sw=Math.sin(q*6+i)*(1.5+q*3),y=4+q*(10+h*28),g=(.35+q*1.1)*(.45+h*1.1);S('pf'+i,[0,q*3+i,0],[sw,y,Math.cos(q*5+i*2)*(1+q*2.5)],q<.88?[g,g*.9,g]:[0,0,0]);}}
   else{const w=.85+h*.35+fl;S('jet',[0,t*2,0],[0,3,0],[w,h,w]);const top=3+24*h;S('crown',[0,t*1.5,0],[0,top,0],h>.12?[.4+h*.75,.6+h*.5,.4+h*.75]:[0,0,0]);
    const mg=h>.2?.5+h*.6+Math.sin(t*3)*.05:0;S('mist',[0,-t*.4,0],[0,3.2,0],[mg,mg,mg]);
    for(let k=0;k<10;k++){const q=(t*1.3+k/10)%1,an=k/10*6.283+Math.floor(t*1.3+k/10)*1.7,rr=(2+q*8)*Math.min(1,h*1.5),y=top-q*q*top*.9+q*2;S('dp'+k,[0,0,0],[Math.cos(an)*rr,y,Math.sin(an)*rr],h>.12?[.8-q*.3,.8,.8-q*.3]:[0,0,0]);}}}}
 else if(m.kind==='pickup'){const tt=performance.now()/1000;S('root',[0,tt*2.2,0],[0,Math.sin(tt*3)*1.2,0]);}
 else if(m.kind==='carpet'){const tt=performance.now()/1000;for(let i=0;i<8;i++){const ph=tt*2.4-i*.75;S('c'+i,[Math.cos(ph)*.12,0,Math.sin(tt*1.1+i*.3)*.02],[0,Math.sin(ph)*.7,0]);}S('sp',[0,tt*.6,0],[0,Math.sin(tt*3)*.4,0],[1,1,1]);S('root',[Math.sin(tt*1.3)*.03,0,Math.cos(tt*1.1)*.04],[0,Math.sin(tt*1.7)*.5,0]);}
 else if(m.kind==='plat'){const tt=performance.now()/1000;S('root',[Math.sin(tt*1.3)*.03,0,Math.cos(tt*1.1)*.03],[0,0,0]);}
 else if(m.kind==='sbeam'){S('b',[0,0,0],[0,0,0],[1+Math.sin(performance.now()/40)*.25,1+Math.sin(performance.now()/40)*.25,inst.len||1]);}
 else if(m.kind==='djinn'){const tt=performance.now()/1000,ca=inst.cast??(a==='Cast'?Math.abs(Math.sin(t*1.5)):0),ro=inst.roar??(a==='Roar'?Math.abs(Math.sin(t*1.2)):0),bm=inst.beam??(a==='Beam'?Math.max(0,Math.sin(t*1.2)):0);const phk=m.name.includes('red')?3:m.name.includes('glass')?2:1;{const vs=[0,.95,1.35,1.2][phk],vy=[0,1,1.12,1.15][phk];S('vortex',[0,tt*[0,6,9,13][phk],0],[0,phk===3?Math.sin(tt*20)*.4:0,0],[vs*(1+Math.sin(tt*5)*.05),vy,vs*(1+Math.cos(tt*5)*.05)]);}
  // cast: gather the spell before the chest, then throw both arms up and out while the body arches back
  if(ca>.05){if(inst._c0==null)inst._c0=tt;}else inst._c0=null;const ct=inst.cast==null&&a==='Cast'?t:inst._c0==null?0:tt-inst._c0,cp=(ct%1.5)/1.5,sm=x=>x*x*(3-2*x),cw=Math.min(1,ca*1.4);
  let arx=0,arz=0,trx=0,tty=0,hrx=0,dsk=0;
  if(cp<.35){const g=sm(cp/.35);arx=-1.15*g;arz=.6*g;trx=.14*g;hrx=.18*g;dsk=.1*g;}
  else if(cp<.48){const h=sm((cp-.35)/.13);arx=-1.15-.95*h;arz=.6-1.55*h;trx=.14-.42*h;tty=3.5*h;hrx=.18-.55*h;dsk=.1+.25*h;}
  else{const r=(cp-.48)/.52,tr=Math.sin(tt*32)*.035;arx=-2.1+.35*r+tr;arz=-.95+.2*r;trx=-.28+.18*r;tty=3.5-2*r;hrx=-.37+.2*r;dsk=.35-.25*r;}
  arx*=cw;arz*=cw;trx*=cw;tty*=cw;hrx*=cw;dsk*=cw;
  S('disk',[0,0,tt*(.35+bm*3+dsk*6)],[0,0,0],[1+bm*.12+dsk*.5,1+bm*.12+dsk*.5,1]);
  S('tor',[Math.sin(tt*1.2)*.04-ro*.25+trx,Math.sin(tt*.7)*.12*(1-cw),0],[0,Math.sin(tt*1.6)*1.5+tty,0]);S('head',[-ro*.5+bm*.32+hrx+Math.sin(tt*.9)*.05,Math.sin(tt*.5)*.2*(1-bm)*(1-cw),0]);
  S('al',[arx+Math.sin(tt*1.3)*.1*(1-cw),cw*-.25,-.2+arz-ro*.5]);S('ar',[arx+Math.sin(tt*1.3+1)*.1*(1-cw),cw*.25,.2-arz+ro*.5]);}
 else if(m.kind==='obel'){S('o',[inst.fall||0,0,0]);}
 else if(m.kind==='gmush'){const ph=t*1.6+(inst.x||0)*.05,b=Math.sin(ph);S('cap',[Math.sin(t*.7+(inst.z||0))*.04,0,Math.cos(t*.6)*.04],[0,b*.4,0],[1+b*.05,1-b*.04,1+b*.05]);}
 else if(m.kind==='gfern'){for(let f=0;f<5;f++){const a=f/5*6.283+.3;S('f'+f,[0,-a,.12+Math.sin(t*1.3+f*1.7+(inst.x||0)*.03)*.09],[0,0,0]);}}
 else if(m.kind==='groot'){const k=1+Math.sin(t*2.2+(inst.x||0)*.07)*.12;S('b',[0,0,0],[0,0,0],[k,k,k]);S('r',[Math.sin(t*.8+(inst.z||0))*.03,0,Math.sin(t*.6+(inst.x||0))*.03]);}
 else if(m.kind==='shard'){const big=m.h>15,mv=inst.spd??(a==='Move'?1:0),dg=inst.dig??(a==='Dig'?.5-.5*Math.cos(Math.min(1,t/1.2)*PI)*(t%3<2.4?1:0):0),bl=inst.ball??(a==='Roll'?Math.min(1,t/.5):0),rr=inst.rear??(a==='Rear'?Math.abs(Math.sin(t*1.5)):0);
  // tripod gait: front-left, middle-right and back-left step together, then the other three
  const ph=t*(big?9:15)*(dg>.5?1.6:1),gt=Math.max(mv,dg>.05?1:0),curl=Math.min(1,bl*2),rolled=bl>=.5;
  for(let i=0;i<6;i++){const sd=i%2?1:-1,row=(i/2)|0,g=(row+(sd>0?1:0))%2,w=ph+(g?PI:0),sw=Math.sin(w),lift=Math.max(0,Math.cos(w)),front=row===0?1:0;
   S('l'+i,[sw*.42*gt-front*rr*.7-curl*.9,sw*.12*gt*sd,-sd*(lift*.45*gt+dg*.25+curl*.9-front*rr*.15)],[0,0,0],rolled?[0,0,0]:[1,1,1]);}
  const bob=Math.abs(Math.sin(ph))*(big?.55:.35)*mv;
  S('body',[-rr*.45+curl*.45+Math.sin(ph*2)*.025*mv,Math.sin(ph)*.04*mv,Math.sin(ph)*.05*mv+Math.sin(t*38)*.06*dg],[0,bob,0],rolled?[0,0,0]:[1,1,1]);
  S('head',[Math.sin(t*1.7)*.07+rr*.3+curl*.9+Math.sin(ph*2)*.05*mv,Math.sin(t*.9)*.28*(1-mv*.7)*(1-dg),0],[0,0,0],rolled?[0,0,0]:[1,1,1]);
  S('jaw',[rr*.55+Math.max(0,Math.sin(t*2.6))*.18+dg*.3,0,0],[0,0,0],rolled?[0,0,0]:[1,1,1]);
  // the tail whips in a travelling wave; it lifts when rearing and curls over the back when rolling up
  const tw=t*(mv?6.5:2.2)+(inst.x||0)*.01,amp=(mv?.32:.2)*(1-curl),spin=inst.tailspin||0;
  S('t1',[-rr*.35-curl*.9+Math.sin(tw*1.3)*.05,Math.sin(tw)*amp,0],[0,0,0],rolled?[0,0,0]:[1,1,1]);
  S('t2',[-rr*.25-curl*.9,Math.sin(tw-.9)*amp*1.3,0],[0,0,0],rolled?[0,0,0]:[1,1,1]);
  S('t3',[-rr*.2-curl*.8,Math.sin(tw-1.8)*amp*1.6+spin*t*14,0],[0,0,0],rolled?[0,0,0]:[1,1,1]);
  S('ball',[inst.rollA??t*9,0,0],[0,Math.abs(Math.sin((inst.rollA??t*9)*2))*.6,0],rolled?[1,1,1]:[0,0,0]);
  // burrowing: sinks until only the crystal ridge cuts through the ground
  S('root',[0,0,0],[0,-dg*(big?15.5:8)+(rolled?0:0),0]);}
 else if(m.kind==='titan'){const tt=performance.now()/1000,c=inst.charge??(a==='Charge'?(t%2.2)/2.2:0),ro=inst.roar??(a==='Roar'?Math.abs(Math.sin(t*1.2)):0),av=inst.armV||(a==='Armour off'?[0,0,0]:[1,1,1]),gv=inst.grav??(a==='Gravity'?1:0),br=Math.sin(tt*1.7),pu=1+c*.9+Math.sin(tt*20)*.08*c;S('head',[Math.sin(tt*.8)*.05-ro*.75+(inst.stag||0)*.3,Math.sin(tt*.5)*.15,Math.sin(tt*9)*.06*(inst.stag||0)]);S('jaw',[Math.max(ro,c*.6,gv*.4)*.7,0,0]);S('gem',[tt*1.6,tt*2.3,0],[0,0,0],[pu,pu,pu]);
  S('core',[br*.03+gv*.15-ro*.32,0,Math.sin(tt*.9)*.03+Math.sin(tt*18)*.02*ro],[0,ro*3,-ro*2],[1+br*.012+ro*.06,1-br*.01+ro*.04,1+br*.012+ro*.06]);for(const [k,n] of [[0,'aL'],[1,'aR'],[2,'aC']]){const v=av[k],w=1+Math.sin(tt*3+k)*.015*v,fl=k===2?[0,0,0]:[0,0,(k?-1:1)*ro*.35];S(n,fl,[(k===0?-1:k===1?1:0)*ro*3,ro*2,0],[v*w,v*w,v*w]);}
  S('root',[0,0,0],[0,Math.sin(tt*1.4)*2+(a==='Gravity'&&inst.grav==null?10:0),0]);if(gv&&inst.grav==null)inst.tint=[.35,.1,.6,.25+.1*Math.sin(t*6)];}
 else if(m.kind==='wtail'){const w=inst.whip||0;for(let i=0;i<5;i++){const ph=t*2.4-i*.75;S('t'+i,[Math.sin(ph)*.11*(1+i*.2)+(inst.rx||0)*.25,0,Math.cos(ph*.8)*.12*(1+i*.15)]);}S('club',[Math.sin(t*2.4-3.8)*.2,t*.8,0]);S('root',[0,0,0],[0,0,0],[1,1,1]);}
 else if(m.kind==='cart'){const rd=inst.ride??(a==='Ride'?1:0),sp=inst.wspin??t*rd*9,jt=Math.max(0,Math.sin(t*2.3)*Math.sin(t*5.1)-.6)*rd,rat=Math.sin(t*41)*.025*rd+Math.sin(t*67)*.015*rd;
  S('b',[rat+jt*.25*Math.sin(t*9),0,Math.sin(t*23)*.04*rd+Math.sin(t*3.1)*.06*rd+(rd?0:Math.sin(t*.8)*.01)],[0,(Math.abs(Math.sin(t*19))*.35+jt*2.2)*rd,0]);
  CARTW.forEach(([x,z],i)=>S('w'+i,[-sp-(i%2)*.3,0,0],[x>0?5:-5,2.6+Math.abs(Math.sin(t*19+i))*.2*rd,z]));}
 else if(m.kind==='cage'){const tt=performance.now()/1000,hit=inst.hitT!=null?Math.max(0,1-(tt-inst.hitT)*3):a==='Hit'?Math.max(0,1-(t%1)*3):0,h=inst.hits||0;S('lk',[Math.sin(tt*40)*hit*.5+h*.08,0,Math.sin(tt*33)*hit*.35+Math.sin(tt*1.7)*.06],[0,-h*.4,0]);S('c',[0,0,Math.sin(tt*50)*hit*.01]);S('lc1',[0,0,0],[0,0,0],h>=1||a==='Hit'?[1,1,1]:[0,0,0]);S('lc2',[0,0,0],[0,0,0],h>=2?[1,1,1]:[0,0,0]);}
 else if(m.kind==='crumb'){const sh=inst.shk??(a==='Shake'?(t%1):0),fl=inst.fallT||0;for(let i=0;i<4;i++){const dx=i%2?1:-1,dz=i>1?1:-1,j=Math.sin(t*60+i*2)*sh;S('q'+i,[j*.06*dz+fl*fl*dz*2.4*(1+i*.2),0,-j*.06*dx-fl*fl*dx*2*(1+i*.3)],[dx*(sh*.25+fl*fl*7),j*.25-fl*fl*i*3,dz*(sh*.25+fl*fl*7)]);}}
 else if(m.kind==='flag'){const on=inst.altP&&inst.altP.flag,sp=on?6:3.2,am=on?.32:.18;S('post',[Math.sin(t*1.3)*.012,0,Math.sin(t*1.1)*.015]);S('flag',[0,Math.sin(t*sp)*am,0]);for(let i=1;i<4;i++)S('f'+i,[Math.sin(t*sp*1.3-i)*.05,Math.sin(t*sp-i*.9)*am*1.3,0]);}
 else if(m.kind==='cauldron'){S('brew',[0,0,0],[0,Math.sin(t*3)*.15,0],[1+Math.sin(t*5)*.04,1,1+Math.cos(t*4)*.04]);for(let i=0;i<3;i++){const q=(t*.9+i/3)%1,an=i*2.1+Math.floor(t*.9+i/3)*1.7;S('b'+i,[0,0,0],[Math.cos(an)*2.4,8.6+q*3.4,Math.sin(an)*2.4],q<.85?[.4+q*.8,.4+q*.8,.4+q*.8]:[0,0,0]);}
  S('flame',[0,t*2.6,0],[0,0,0],[1+Math.sin(t*11)*.12,1+Math.sin(t*17)*.22+Math.sin(t*7)*.1,1+Math.cos(t*13)*.12]);S('pot',[0,0,0],[0,0,0],[1,1,1]);}
 else if(m.kind==='tfist'){S('f',[inst.rx||0,0,inst.rz||0]);}
 else if(m.kind==='pbeam'){const w=1+Math.sin(performance.now()/35)*.2;S('b',[0,0,0],[0,0,0],[w,w,(inst.len||100)/100]);}
 else if(m.kind==='portal'){const tt=performance.now()/1000,va=inst.va??1,f=Math.floor(tt*7)%3;for(let k=0;k<3;k++){const on=k===f&&va>0,w=1+Math.sin(tt*2.3+k)*.02;S('v'+k,[0,0,0],[0,0,0],on?[va*w,va*(2-w),1]:[0,0,0]);}inst.lk=.05+.95*va;}
 else if(m.kind==='firefly'){const tt=performance.now()/1000+(inst.x||0),fl=Math.sin(tt*46)*.9,b=inst.b??(Math.max(0,Math.sin(tt*2.2))**3);S('root',[-(inst.tilt||0)+.15,0,0],[0,Math.sin(tt*5)*.3,0]);S('wl',[0,0,.2+fl*.8]);S('wr',[0,0,-.2-fl*.8]);const pu=1+b*.25;S('ab',[-.25+Math.sin(tt*3)*.08,0,0],[0,0,0],[pu,pu,pu]);}
 else if(m.kind==='wyrm'){const tt=performance.now()/1000,fr=inst.frill??(a==='Roar'?Math.abs(Math.sin(t*1.5)):a==='Breath'?.8:0),th=inst.thrash||0;S('jaw',[inst.jaw??(a==='Bite'?Math.abs(Math.sin(t*3))*.8:a==='Breath'?.75:a==='Roar'?fr*.9:Math.max(0,Math.sin(tt*1.3))*.08),0,0]);S('head',[Math.sin(tt*1.7)*.04-fr*.15,Math.sin(tt*.9)*.1+Math.sin(tt*14)*.25*th,Math.sin(tt*11)*.12*th],[0,Math.sin(tt*3.3)*.4,0]);const fl=.15+fr*.9+Math.sin(tt*4)*.06;S('frL',[0,-fl*.3,fl]);S('frR',[0,fl*.3,-fl]);}
 else if(m.kind==='tile'){S('b',[inst.rx||0,0,inst.rz||0]);}
 else if(m.kind==='chn'){S('root',a==='Spin'?[.35,t*1.2,0]:[inst.rx||0,0,inst.rz||0],a==='Spin'?[0,8+sn(t*2),0]:[0,0,0]);}
 else if(m.kind==='rune'){const t2=performance.now()/1000+(inst.x||0),b=sn(t2*1.6)*2.2;S('outer',[-.6155,t2*.7,PI/4],[0,b,0]);const pu=1+sn(t2*3.1)*.06;S('inner',[-.6155,-t2*1.5,PI/4],[0,b,0],[pu,pu,pu]);}
 else if(m.kind==='queen'){if(a==='Hop'&&inst.qy==null){const q=(t%1.4)/1.4;inst.vq=Math.max(0,Math.sin(q*PI))*14;inst.vs=q<.12||q>.9?.8:1.08;}const sq=inst.sq||inst.vs||1;S('root',[0,0,0],[0,(inst.qy??inst.vq??0)*3,0],[1/Math.sqrt(sq),sq,1/Math.sqrt(sq)]);S('gl',[0,0,0],[0,0,0],[0,0,0]);
  // the crown is its own little body: launched by the head, it flies, falls back and wobbles on landing
  const now=performance.now()/1000,h=(inst.qy||0)*3+31*sq,C=inst.crw||(inst.crw={c:h,v:0,h,t:now,wob:0});const dt=Math.min(.15,now-C.t);
  if(dt>.008){C.t=now;const n=Math.ceil(dt*60),sd=dt/n;for(let k=1;k<=n;k++){const hk=C.h+(h-C.h)*k/n,hp=C.h+(h-C.h)*(k-1)/n,hv=clamp((hk-hp)/sd,-500,170);C.v-=700*sd;C.c+=C.v*sd;
   if(C.c<=hk){if(C.v<-60&&hv<C.v){C.wob=1;C.v=-C.v*.28;}else C.v=Math.max(0,hv);C.c=hk;if(hv>C.v)C.v=hv;}}C.wob=Math.max(0,C.wob-dt*2.2);C.h=h;}
  const off=C.c-h,air=Math.min(1,off/12),w=C.wob;
  S('crown',[sn(now*9)*.12*air+sn(now*28)*.16*w,now*0+air*.6*sn(now*4),sn(now*11+1)*.14*air+sn(now*31)*.14*w],[0,off/sq,0],[Math.sqrt(sq)*(1+.12*w*sn(now*30)),1/sq*(1-.1*w*sn(now*30)),Math.sqrt(sq)]);}
 else if(m.kind==='weapon'||m.kind==='block'||m.kind==='prop'||m.kind==='town'){const spin=a==='Spin'?t*.9:0,bob=m.id==='p_gem'||m.id==='p_heart'?sn(t*2)*1.2:0;S('root',m.kind==='weapon'?[-PI/2,spin,0]:[0,spin+(m.id==='p_gem'||m.id==='p_heart'?t*1.4:0),0],m.kind==='weapon'?[0,4,0]:[0,bob,0]);
  if(m.id==='w_scim'){const tt=performance.now()/1000;for(let k=1;k<=4;k++){const an=tt*(1.6+k*.25)+k*1.6,rr=3.5+Math.sin(tt*2+k)*1.2;S('m'+k,[0,0,0],[Math.cos(an)*rr,Math.sin(an)*rr*.6,Math.sin(tt*1.3+k*2)*4],[1,1,1]);}}
  if(m.id==='w_glowpick'){const tt=performance.now()/1000;for(let k=1;k<=5;k++){const ph=(tt*.45+k/5)%1,an=k*1.257+tt*.8;S('sp'+k,[0,0,0],[Math.cos(an)*(2+ph*3),(ph-.2)*9,Math.sin(an)*(2+ph*3)],[1-ph*.6,1-ph*.6,1-ph*.6]);}}
  if(m.id==='w_prismlance'){const tt=performance.now()/1000;for(let k=1;k<=3;k++){const an=tt*1.4+k*2.094;S('o'+k,[an,an*.7,0],[Math.cos(an)*5,Math.sin(an)*5,Math.sin(tt*2+k)*1.5],[1,1,1]);}}
  if(m.id==='w_ember'){const tt=performance.now()/1000;for(let i=1;i<=7;i++){const n1=Math.sin(tt*(9+i)+i*1.7)*.5+Math.sin(tt*(17+i*2)+i)*.3+Math.sin(tt*31+i*5)*.2,ln=.6+.55*(n1*.5+.5),wd=1.1-(ln-.6)*.45;S('f'+i,[Math.sin(tt*6+i)*.14,Math.sin(tt*5+i*2)*.1,0],[Math.sin(tt*13+i)*.3,0,0],[wd,wd,ln]);}}}
 return o;}
const sqrt=Math.sqrt;

/* ================= scene ================= */
// APP: 'game' (index.html, Play only, each level sets its own light) or 'viewer' (models.html: diorama, lineup, models)
const APP=document.documentElement.dataset.app==='viewer'?'viewer':'game';
let insts=[],fx=[],labels=[],mode='diorama',light='sun',terrain=null,floor=null,diorama=null;
function inst(id,x,y,z,ry=0,anim,o={}){const m=MODELS[id];const I={m,x,y,z,ry,anim:anim||m.anims?.[0]||'Idle',t:Math.random()*3,s:o.s||1,...o};insts.push(I);return I;}
function spawnFx(id,x,y,z,ry,life,vel,scale){fx.push({m:MODELS[id],x,y,z,ry,t:0,life,vel:vel||[0,0,0],sc:scale});}
const EV={blade:[[.0,'slash'],[.3,'slash'],[.68,'ring']],bow:[[.6,'arrow']],hammer:[[.55,'ring']]};
function events(I,dt){const m=I.m;let D=0,list=[];
 if(m.kind==='hero'&&I.anim==='Attack'){D=I.wtype==='bow'?1.6:I.wtype==='hammer'?1.7:1.5;list=(EV[I.wtype||'blade']).map(([p,k])=>[p*D,k]);}
 else if(m.kind==='owl'&&I.anim==='Attack'){D=2;list=[[1.4,'orbfx']];}
 else if(m.kind==='bramble'&&I.anim==='Ultimate'){D=3.4;list=[[1.6,'ring'],[1.75,'ring']];}
 else return;
 const a=I.t-dt,b=I.t;for(const [e,k] of list){const n=Math.floor((b-e)/D);if(n>=0&&a<n*D+e&&b>=n*D+e){const c=cs(I.ry),s=sn(I.ry),f=(d)=>[I.x+s*d*I.s,I.z+c*d*I.s];
   if(k==='slash'){const [x,z]=f(2);spawnFx('slash',x,I.y+7*I.s,z,I.ry,.18,[0,0,0],I.s);}
   if(k==='arrow'){const [x,z]=f(6);spawnFx('arrow',x,I.y+8.5*I.s,z,I.ry,.7,[s*90,0,c*90],I.s);}
   if(k==='ring'){const [x,z]=m.kind==='hero'?f(10):[I.x,I.z];spawnFx('ring',x,I.y+.6,z,0,.55,[0,0,0],m.kind==='bramble'?6:1.6*I.s);}
   if(k==='orbfx'){const [x,z]=f(8);spawnFx('orbfx',x,I.y+10*I.s,z,0,.8,[s*40,0,c*40],I.s);}}}}

/* diorama terrain */
function buildDiorama(){const W=18,D=13,v=V(0,-60,0,W*BS-1,48,D*BS-1),th=THM[0],H=[],r=rnd(21);
 const inIsland=(bx,bz)=>{const dx=(bx-(W-1)/2)/(W/2),dz=(bz-(D-1)/2)/(D/2);return dx*dx+dz*dz+(hx(bx,bz)%100)/100*.18<1.05;};
 const PATH=new Set();for(let x=4;x<=13;x++){PATH.add(x+','+4);PATH.add(x+','+8);}for(let z=4;z<=8;z++){PATH.add(4+','+z);PATH.add(13+','+z);}
 for(let bz=0;bz<D;bz++)for(let bx=0;bx<W;bx++){if(!inIsland(bx,bz)){H.push(null);continue;}let h=3;if(bz<=1&&(bx<=4||bx>=14))h=4+(bx<=2||bx>=16?1:0);if(bx>=14&&bz>=9&&bz<=10&&bx<=15)h=3;
  const dx=Math.abs(bx-(W-1)/2)/(W/2),dz=Math.abs(bz-(D-1)/2)/(D/2),edge=1-Math.max(dx,dz),bot=-Math.round(1+edge*7+(hx(bx,bz,3)%3));H.push(h);
  for(let by=bot;by<h;by++){const k=by===h-1?(PATH.has(bx+','+bz)?'path':'grass'):by>=h-2?'dirt':'stone';block(v,bx*BS,by*BS,bz*BS,k,th);}
  if(!PATH.has(bx+','+bz)){const top=h*BS;for(let i=0;i<3;i++){const x=bx*BS+hx(bx,bz,i)%6,z=bz*BS+hx(bz,bx,i+9)%6,q=hx(bx,i,bz)%10;
   if(q<3){put(v,x,top,z,'#5cbf4a');put(v,x,top+1,z,'#8ee060');}else if(q<5){put(v,x,top,z,'#3f8a3a');put(v,x,top+1,z,['#ff9ec4','#ffd34e','#ffffff','#b8a8ff'][q%4]);}else if(q<6){put(v,x,top,z,'#e8e0d0');put(v,x,top+1,z,'#d63a3a');put(v,x+1,top+1,z,'#d63a3a');}}}}
 // stone pillar for the owl
 for(let by=3;by<5;by++)block(v,15*BS,by*BS,6*BS,'stone',th);H[6*W+15]=5;
 const hAt=(x,z)=>{const bx=Math.floor(x/BS),bz=Math.floor(z/BS);return (H[bz*W+bx]??3)*BS;};
 terrain={parts:[{n:'t',mesh:upload(v,.12),alt:null,piv:[0,0,0],par:-1}],kind:'terrain',h:0,lights:[],id:'terrain'};
 return {W,D,hAt,ox:-W*BS/2,oz:-D*BS/2};}
function buildFloor(w,d){const v=V(-w,-1,-d,w,-1,d);for(let z=-d;z<=d;z++)for(let x=-w;x<=w;x++){const h=hx(x,z)%100;put(v,x,-1,z,(x+z)%2?(h<30?'#9a94a8':'#a8a2b4'):(h<30?'#8a8496':'#948ea2'));}
 return {parts:[{n:'f',mesh:upload(v,.04),alt:null,piv:[0,0,0],par:-1}],kind:'floor',h:0,lights:[],id:'floor'};}

let momoPath=null;
function sceneDiorama(){insts=[];labels=[];const d=diorama,X=bx=>d.ox+bx*BS+BS/2,Z=bz=>d.oz+bz*BS+BS/2,Y=(bx,bz)=>d.hAt(bx*BS+3,bz*BS+3);
 insts.push({m:terrain,x:d.ox,y:0,z:d.oz,ry:0,anim:'',t:0,s:1,stat:1});
 const at=(id,bx,bz,ry,anim,o)=>{const k=MODELS[id].kind;return inst(id,X(bx),Y(Math.floor(bx),Math.floor(bz)),Z(bz),ry,anim,{s:['town','prop'].includes(k)?1:.6,...o});};
 at('t_house1',2.5,1.6,0,'Still');at('t_house2',8.5,1.6,0,'Still');at('t_smithy',13.5,2.2,-.25,'Still');at('t_tree',1.2,6.5,0,'Still');at('t_well',9,6,.4,'Still');
 at('p_lamp',5.2,3.4,0,'Still');at('p_lamp',12.2,9.2,PI,'Still');at('p_torch',3.2,9.5,0,'Still');at('p_torch',16,4.6,0,'Still');
 at('t_fence',11,10.8,0,'Still');at('t_fence',8.9,10.8,0,'Still');
 at('v_elder',6,5.6,.6,'Talk');at('v_pip',7.6,6,-.9,'Idle');at('v_smith',12.2,3.6,-.4,'Idle');at('v_lila',2.6,4.2,.3,'Idle');
 at('rook',14.2,5.5,-1.5,'Attack',{wtype:'bow',m:WPN[5].held.rook});
 at('owl',15.5,6.5,1.7,'Idle',{});insts[insts.length-1].y=5*BS;
 at('slime',6.5,10.2,PI,'Move');at('burr',10,9.6,PI/2,'Move');at('bat',7.5,9,0,'Move');at('slime2',15.1,9.6,-2.5,'Idle');at('p_rift',15.8,10,-.7,'Still');
 at('p_gem',10.5,7.5,0,'Spin');at('p_gem',5.5,7,0,'Spin');at('p_heart',3,6.5,0,'Spin');
 const pts=[[4,4],[13,4],[13,8],[4,8]].map(([a,b])=>[X(a),Z(b)]);const momo=at('momo',4,4,0,'Run',{m:WPN[2].held.momo,wtype:'blade'});
 momoPath={I:momo,pts,seg:0,u:0,state:'run',st:0};}
function stepMomo(dt){const P=momoPath;if(!P||mode!=='diorama')return;const I=P.I;
 if(P.state==='atk'){P.st+=dt;if(P.st>1.5){P.state='run';I.anim='Run';}return;}
 const a=P.pts[P.seg],b=P.pts[(P.seg+1)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]);P.u+=dt*22/L;
 if(P.u>=1){P.u=0;P.seg=(P.seg+1)%4;if(P.seg===3){P.state='atk';P.st=0;I.anim='Attack';I.t=0;I.ry=PI;return;}}
 const x=a[0]+(b[0]-a[0])*P.u,z=a[1]+(b[1]-a[1])*P.u;I.ry=Math.atan2(b[0]-a[0],b[1]-a[1]);I.x=x;I.z=z;
 const jumping=P.seg===1&&P.u>.25&&P.u<.75;if(jumping&&I.anim!=='Jump'){I.anim='Jump';I.t=.0;}if(!jumping&&I.anim==='Jump')I.anim='Run';}

function sceneLineup(){insts=[];labels=[];insts.push({m:floor,x:-3,y:0,z:75,ry:0,anim:'',t:0,s:1,sc:[9.4,1,11.6],stat:1});
 const rows=[
  ['Bosses',-176,['queen','matri','bramble','wyrm','titan1','djinn1'],[40,56,72,42,60,56]],
  ['Mini bosses & town',-116,['gloom','shardback','scorpk','t_house1','t_smithy','t_tree','tent'],[70,40,44,34,34,28,28]],
  ['Mutated',-78,['slime1','bat1','burr1','owl1','slime2','bat2','burr2','owl2'],27],
  ['Enemies',-46,['slime','bat','burr','owl','puppet','beetle','shard','scorp','firefly','p_rift'],26],
  ['Heroes & villagers',-15,['momo','rook','rusty','v_elder','v_pip','v_smith','v_lila','v_tamsin','v_pell','v_gus','v_wren','v_ivo','v_nan','v_zahra','v_nima','v_tarek','v_brom','v_lumi','v_dorn','v_fern'],19],
  ['Relics',15,[...WPN.map(w=>'w_'+w.id),'rhook','rlink'],22],
  ['Props',50,['gmush','gfern','groot','cart','flag','cpil','obel','rune','portal','portal2','portal3','portal4','portal5'],[26,22,22,22,14,16,16,18,26,26,26,26,26]],
  ['Chests & keys',88,['chest','chest_rare','chest_epic_moss','chest_epic_crystal','chest_epic_mush','chest_epic_sand','chest_boss','chestb','p_key'],22],
  ['Blocks',120,[...THM.flatMap((th,i)=>['grass','dirt',th.cloud?'stone':'brick'].map(k=>`b_${i}_${k}`)),'p_platform','p_spikes','p_gem','p_heart','p_torch','p_lamp','t_well','t_fence'],14],
  ['Boss gates & puzzles',160,['sungate','greatdoor','vaultdoor','thornwall','runeseal','cage','heartpod','lever','plate'],[52,52,52,56,24,24,20,16,16]],
  ['Theme doors',200,['door_key_dunes','door_gate_dunes','door_key_crystal','door_gate_crystal','door_key_mine','door_gate_mine','door_key_thorn','door_gate_thorn','mwall_dunes','mwall_crystal','mwall_mine','mwall_thorn'],[36,36,36,36,36,36,36,36,11,11,11,11]],
  ['Platforms',236,['mplat_dunes','mplat_crystal','mplat_mine','mplat_thorn','crumb_dunes','crumb_crystal','crumb_mine','crumb_thorn','pad_dunes','pad_crystal','pad_mine','pad_thorn'],[28,26,26,28,11,11,11,11,16,16,16,18]],
  ['Items',266,['seal','dkey','gkey','bp','charm','parcel','idol','oilcrate','mitten'],16],
  ['Frosthold & the glacier',350,['jarl','fmage','wolf','f_throne','f_statue','f_banner','f_mammoth','f_fish','f_arch','f_igloo'],[60,48,38,34,24,20,48,38,68,36]],
  ['Sled run, puzzles & avalanche',402,['f_sign','f_sledge','f_sramp','f_slog','f_srock','f_cube','f_socket','f_bell','f_lens','f_mirror','f_prism','f_wave','f_anchor'],[22,24,26,50,26,16,16,18,20,18,18,46,30]],
  ['Frostbite Peaks',300,['rimefang','yeti','icebat','v_sven','v_olga','v_nils','frostgate','beacon','brazier','f_lodge','f_cabin','snowman','f_sled','portal6','mplat_frost','pad_frost','crumb_frost','door_key_frost','door_gate_frost','mwall_frost','chest_epic_frost'],[96,34,40,16,16,16,52,22,14,40,30,16,16,30,26,18,11,36,36,11,22]],
  ['Future worlds',450,['tr_forge','tr_imp','tr_airship','tr_ray','tr_coral','tr_ruin','tr_jelly','tr_grave','tr_ghost','tr_wisp'],[44,22,50,40,24,40,22,18,22,16]]].map(r=>[r[0],r[1],r[2].filter(id=>MODELS[id]),Array.isArray(r[3])?r[3].filter((_,k)=>MODELS[r[2][k]]):r[3]]);
 for(const [name,z,ids,sp] of rows){const sps=Array.isArray(sp)?sp:ids.map(()=>sp),tot=sps.reduce((a,b)=>a+b,0);let x=-tot/2;
  ids.forEach((id,i)=>{x+=sps[i]/2;const m=MODELS[id];const an=m.kind==='hero'?'Idle':m.kind==='weapon'?'Spin':m.kind==='block'?'Still':m.kind==='bat'?'Idle':m.kind==='chest'?'Open':(m.anims||['Idle'])[0];
   const I=inst(id,x,m.kind==='weapon'?3:0,z,0,an);if(m.kind==='hero'){I.wtype='blade';I.cycle=1;}if(id==='p_gem'||id==='p_heart')I.anim='Spin';labels.push({I,txt:m.name,id});x+=sps[i]/2;});
  labels.push({x:-tot/2-14,y:2,z,txt:name,row:1});}
 for(const [x,z] of [[-120,-130],[120,-130],[-120,-40],[120,-40],[-120,40],[120,40],[-60,-190],[60,-190]])inst('p_torch',x,0,z,0,'Still');}

let cur='momo',curW='twig',curMut=0;
function sceneModel(){sceneVer++;insts=[];labels=[];insts.push({m:floor,x:-3,y:0,z:-3,ry:0,anim:'',t:0,s:1,sc:[6,1,6],stat:1});
 const m=MODELS[cur];const I=inst(cur,0,m.kind==='weapon'?6:0,0,0,selAnim||(m.anims||['Idle'])[0]);
 if(m.kind==='hero'){const w=WPN.find(q=>q.id===curW);I.m=w.held[cur];I.m.id=cur;I.wtype=w.type;}
 if(m.kind==='block'||m.kind==='prop'||m.kind==='weapon'||['flag','cart','cauldron','cage','crumb'].includes(m.kind)){I.s=m.kind==='block'?2.2:1.6;}
 for(const [x,z] of [[-30,-18],[30,-18]])inst('p_torch',x*(m.h>60?2.2:1),0,z*(m.h>60?2.2:1),0,'Still');
 cam.tgt=[0,Math.min(m.h,60)*(m.kind==='block'?1.3:.55)*(I.s>1?1.2:1),0];cam.dist=m.h>60?240:m.kind==='block'?70:Math.max(70,m.h*3.6);cam.pitch=m.h>60?.22:.38;}
let selAnim=null;

/* ================= camera + input ================= */
const cam={yaw:.75,pitch:.62,dist:210,tgt:[0,10,0],auto:true};
// advanced aiming (SET.aim): attacks go where the mouse points, where you tap, or along the right stick
const AIM={sx:null,sy:null,mouse:false,tap:-1e9,stick:null,pt:null,ry:null,tgt:null,mk:0};let CAMR=null;
const ptrs=new Map();let pinch0=0,dist0=0;
let tap0=null;cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&SET.aim&&mode==='play'&&G.state==='play'){AIM.mb=true;AIM.sx=e.clientX;AIM.sy=e.clientY;AIM.mouse=true;}tap0=[e.clientX,e.clientY,performance.now()];if(mode==='play')G.camManual=1.5;cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);cam.auto=false;if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch0=Math.hypot(a[0]-b[0],a[1]-b[1]);dist0=cam.dist;}});
cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId);
 if(ptrs.size===1&&mode!=='play'){cam.yaw-=(e.clientX-p[0])*.008;cam.pitch=Math.min(mode==='play'?1.1:1.45,Math.max(mode==='play'?.12:.05,cam.pitch+(e.clientY-p[1])*.006));}
 ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);cam.dist=Math.min(700,Math.max(25,dist0*pinch0/d));}});
const up_=e=>{ptrs.delete(e.pointerId);const wasMB=AIM.mb&&e.pointerType==='mouse';if(wasMB)AIM.mb=false;if(mode==='play'&&!wasMB&&tap0&&e.type==='pointerup'&&Math.hypot(e.clientX-tap0[0],e.clientY-tap0[1])<7&&performance.now()-tap0[2]<300&&(G.state==='play'||G.state==='talk')){IN.atkTap=true;AIM.sx=e.clientX;AIM.sy=e.clientY;AIM.tap=performance.now();}if(mode==='play')G.camManual=1.5;};cv.addEventListener('pointerup',up_);cv.addEventListener('pointercancel',up_);
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){AIM.sx=e.clientX;AIM.sy=e.clientY;AIM.mouse=true;}});
cv.addEventListener('wheel',e=>{e.preventDefault();cam.dist=Math.min(700,Math.max(25,cam.dist*Math.exp(e.deltaY*.001)));},{passive:false});
cv.addEventListener('dblclick',()=>setMode(mode));

/* ================= render ================= */
const LIGHT={icecave:{sd:[-.35,.9,.3],sc:[.24,.36,.58],sk:[.19,.3,.52],gd:[.09,.15,.27],li:1.2,glw:1.2},dusk:{sd:[-.7,.55,.3],sc:[1.08,.74,.52],sk:[.56,.46,.72],gd:[.42,.3,.34],li:.7,glw:1},sun:{sd:[-.45,.82,.5],sc:[1.02,.92,.78],sk:[.62,.66,.82],gd:[.46,.38,.34],li:.45,glw:.85},torch:{sd:[.4,.8,-.45],sc:[.2,.24,.42],sk:[.2,.18,.32],gd:[.09,.07,.1],li:1.25,glw:1.25}};
const SETD={music:1,mv:100,sv:100,shake:1,keys:1,journey:1,diff:'normal',aim:0};
// difficulty grades: enemy health, damage per hit, extra (or fewer) hearts
const DIFS={easy:{n:'Easy',hp:.7,dmg:1,heart:2,d:'Enemies have 70% health. You get 2 extra hearts.'},normal:{n:'Normal',hp:1,dmg:1,heart:0,d:'The adventure as intended.'},
 hard:{n:'Hard',hp:1.35,dmg:1,heart:-1,d:'Enemies have 135% health. You have 1 heart less.'},heroic:{n:'Heroic',hp:1.7,dmg:2,heart:-1,d:'Enemies have 170% health and every hit costs 2 hearts. 1 heart less.'}};
const DIF=()=>DIFS[SET.diff]||DIFS.normal,maxHP=h=>Math.max(2,HERO[h||G.hero].hp+DIF().heart);
function setDiff(v){if(!DIFS[v]||v===SET.diff)return;const o=DIF();SET.diff=v;saveSet();const n=DIF(),k=n.hp/o.hp;
 for(const e of G.en||[])if(!e.dead){e.max=Math.max(1,Math.round(e.max*k));e.hp=Math.max(.5,Math.min(e.max,e.hp*k));}
 if(G.p){G.p.hp=Math.max(1,Math.min(maxHP(),G.p.hp+n.heart-o.heart));try{hudHearts();}catch(e){}}}
let SET=(()=>{try{return Object.assign({},SETD,JSON.parse(localStorage.getItem('momo3d-set')||'{}'));}catch(e){return Object.assign({},SETD);}})();
function saveSet(){try{localStorage.setItem('momo3d-set',JSON.stringify(SET));}catch(e){}}
let GQ=(()=>{try{const v=localStorage.getItem('momo3d-gfx');return ['high','med','low'].includes(v)?v:'high';}catch(e){return 'high';}})();
const GQS={high:{res:1,lights:8,halos:14,shadows:1,cull:135,fog:[45,110],ff:8,pt:1},med:{res:.75,lights:5,halos:6,shadows:1,cull:120,fog:[40,95],ff:4,pt:1},low:{res:.5,lights:2,halos:0,shadows:0,cull:105,fog:[30,75],ff:0,pt:0}};
let W=1,H=1,dpr=1;function resize(){dpr=Math.min(2,window.devicePixelRatio||1)*GQS[GQ].res;const r=stage.getBoundingClientRect();W=r.width;H=r.height;for(const c of [cv,hc]){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);}}
const ro=new ResizeObserver(resize);ro.observe(stage);resize();
function partMats(I,P){const out=[];const root=P.root||{r:[0,0,0],t:[0,0,0],s:[1,1,1]};
 let R=M.mul(M.T(I.x,I.y,I.z),M.mul(M.RY(I.ry),I.sc?M.S(...I.sc):M.S(I.s,I.s,I.s)));R=M.mul(R,M.mul(M.T(...root.t),M.mul(M.RY(root.r[1]),M.mul(M.RX(root.r[0]),M.mul(M.RZ(root.r[2]),M.S(...root.s))))));
 I.m.parts.forEach((p,i)=>{const q=P[p.n];let L=null;if(q){const v=p.piv;L=M.mul(M.T(v[0]+q.t[0],v[1]+q.t[1],v[2]+q.t[2]),M.mul(M.RY(q.r[1]),M.mul(M.RX(q.r[0]),M.mul(M.RZ(q.r[2]),M.mul(M.S(...q.s),M.T(-v[0],-v[1],-v[2]))))));}
  const base=p.par>=0?out[p.par]:R;out.push(L?M.mul(base,L):base);});return out;}
function bindMesh(pr,mh,full){gl.bindBuffer(gl.ARRAY_BUFFER,mh.b);const st=44;gl.enableVertexAttribArray(pr.A.p);gl.vertexAttribPointer(pr.A.p,3,gl.FLOAT,false,st,0);
 if(full){gl.enableVertexAttribArray(pr.A.n);gl.vertexAttribPointer(pr.A.n,3,gl.FLOAT,false,st,12);gl.enableVertexAttribArray(pr.A.c);gl.vertexAttribPointer(pr.A.c,3,gl.FLOAT,false,st,24);gl.enableVertexAttribArray(pr.A.a);gl.vertexAttribPointer(pr.A.a,2,gl.FLOAT,false,st,36);}}

/* ================= software renderer (used when WebGL is unavailable) ================= */
let SC=null,sceneVer=0;
function softInit(){const c2=cv.getContext('2d'),off=document.createElement('canvas');SC={c2,off,oc:off.getContext('2d'),RW:0,RH:0,key:''};}
function softSize(){const k=W>900?2.6:W>600?2.2:1.8,RW=Math.max(160,Math.round(W/k)),RH=Math.max(100,Math.round(H/k));if(RW===SC.RW&&RH===SC.RH)return;
 Object.assign(SC,{RW,RH,key:''});SC.off.width=RW;SC.off.height=RH;SC.img=SC.oc.createImageData(RW,RH);SC.cb=new Uint32Array(SC.img.data.buffer);SC.zb=new Float32Array(RW*RH);SC.scb=new Uint32Array(RW*RH);SC.szb=new Float32Array(RW*RH);}
const SP=new Float32Array(12),SCo=new Float32Array(12);
let SA=255,SIL=0;function stri(a,b,c,mul){const {RW,RH,cb,zb}=SC,P=SP,C=SCo;const x0=P[a*3],y0=P[a*3+1],z0=P[a*3+2],x1=P[b*3],y1=P[b*3+1],z1=P[b*3+2],x2=P[c*3],y2=P[c*3+1],z2=P[c*3+2];
 const minX=Math.max(0,Math.floor(Math.min(x0,x1,x2))),maxX=Math.min(RW-1,Math.ceil(Math.max(x0,x1,x2))),minY=Math.max(0,Math.floor(Math.min(y0,y1,y2))),maxY=Math.min(RH-1,Math.ceil(Math.max(y0,y1,y2)));
 if(minX>maxX||minY>maxY)return;const area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(area===0)return;const ia=1/area;
 const ra=C[a*3],ga=C[a*3+1],ba=C[a*3+2],rb=C[b*3],gb=C[b*3+1],bb=C[b*3+2],rc=C[c*3],gc=C[c*3+1],bc=C[c*3+2];
 for(let y=minY;y<=maxY;y++){const py=y+.5;let i=y*RW+minX;for(let x=minX;x<=maxX;x++,i++){const px=x+.5;
  const w0=((x1-px)*(y2-py)-(x2-px)*(y1-py))*ia;if(w0<-1e-4)continue;const w1=((x2-px)*(y0-py)-(x0-px)*(y2-py))*ia;if(w1<-1e-4)continue;const w2=1-w0-w1;if(w2<-1e-4)continue;
  const z=w0*z0+w1*z1+w2*z2;
  if(mul){if(z<zb[i]+.0015&&z>zb[i]-.01){const o=cb[i];if(o>>>24)cb[i]=(o&0xff000000)|((((o>>16)&255)*.6)<<16)|((((o>>8)&255)*.6)<<8)|((o&255)*.6);}continue;}
  if(SIL){if(z>zb[i]+.0004&&((x+y)&1))cb[i]=0xffb070ff;continue;}
  if(z>=zb[i])continue;zb[i]=z;
  const r=w0*ra+w1*rb+w2*rc,g=w0*ga+w1*gb+w2*gc,bl=w0*ba+w1*bb+w2*bc;cb[i]=(SA<<24)|((bl>255?255:bl)<<16)|((g>255?255:g)<<8)|(r>255?255:r);}}}
function sdraw(mh,Mm,tn,VPm,Lc,sdn,L8){const q=mh.q,nq=mh.nq;if(!nq)return;const {RW,RH}=SC,A=M.mul(VPm,Mm);
 const FL=[];for(let f=0;f<6;f++){const n=DIRS[f];let x=Mm[0]*n[0]+Mm[4]*n[1]+Mm[8]*n[2],y=Mm[1]*n[0]+Mm[5]*n[1]+Mm[9]*n[2],z=Mm[2]*n[0]+Mm[6]*n[1]+Mm[10]*n[2];const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;
  const t=y*.5+.5,d=Math.max(0,x*sdn[0]+y*sdn[1]+z*sdn[2]);FL.push([Lc.gd[0]+(Lc.sk[0]-Lc.gd[0])*t,Lc.gd[1]+(Lc.sk[1]-Lc.gd[1])*t,Lc.gd[2]+(Lc.sk[2]-Lc.gd[2])*t,Lc.sc[0]*d,Lc.sc[1]*d,Lc.sc[2]*d,x,y,z]);}
 const ox=Mm[12],oy=Mm[13],oz=Mm[14];const NL=L8.filter(l=>Math.hypot(l[0]-ox,l[1]-oy,l[2]-oz)<l[4]+110).map(l=>{const c=col(l[3]);return [l[0],l[1],l[2],(c>>16&255)/255*Lc.li,(c>>8&255)/255*Lc.li,(c&255)/255*Lc.li,l[4]];});
 const ta=tn?tn[3]:0,P=SP,C=SCo,glw=Lc.glw;
 for(let i=0;i<nq;i++){const o=i*21;let bad=false;
  for(let k=0;k<4;k++){const x=q[o+k*3],y=q[o+k*3+1],z=q[o+k*3+2],w=A[3]*x+A[7]*y+A[11]*z+A[15];if(w<2){bad=true;break;}
   P[k*3]=((A[0]*x+A[4]*y+A[8]*z+A[12])/w*.5+.5)*RW;P[k*3+1]=(.5-(A[1]*x+A[5]*y+A[9]*z+A[13])/w*.5)*RH;P[k*3+2]=(A[2]*x+A[6]*y+A[10]*z+A[14])/w;}
  if(bad)continue;const fv=q[o+12],f=fv&7,flip=fv&8;
  const ar=(P[3]-P[0])*(P[7]-P[1])-(P[6]-P[0])*(P[4]-P[1]);if((f&1?-ar:ar)>=0)continue;
  if(Math.max(P[0],P[3],P[6],P[9])<0||Math.min(P[0],P[3],P[6],P[9])>RW||Math.max(P[1],P[4],P[7],P[10])<0||Math.min(P[1],P[4],P[7],P[10])>RH)continue;
  let r=q[o+13],g=q[o+14],b=q[o+15];if(ta){r+=(tn[0]-r)*ta;g+=(tn[1]-g)*ta;b+=(tn[2]-b)*ta;}
  const F=FL[f];let pr=0,pg=0,pb=0;
  if(NL.length){const cx=(q[o]+q[o+6])/2,cy=(q[o+1]+q[o+7])/2,cz=(q[o+2]+q[o+8])/2,wx=Mm[0]*cx+Mm[4]*cy+Mm[8]*cz+Mm[12],wy=Mm[1]*cx+Mm[5]*cy+Mm[9]*cz+Mm[13],wz=Mm[2]*cx+Mm[6]*cy+Mm[10]*cz+Mm[14];
   for(const l of NL){const dx=l[0]-wx,dy=l[1]-wy,dz=l[2]-wz,d=Math.hypot(dx,dy,dz)||1;let at=1-d/l[6];if(at<=0)continue;at*=at;const k=at*(Math.max(0,(F[6]*dx+F[7]*dy+F[8]*dz)/d)*.85+.15);pr+=l[3]*k;pg+=l[4]*k;pb+=l[5]*k;}}
  if(FOG[0]<1e4){const cx=(q[o]+q[o+6])/2,cy=(q[o+1]+q[o+7])/2,cz=(q[o+2]+q[o+8])/2,wx=Mm[0]*cx+Mm[4]*cy+Mm[8]*cz+Mm[12]-FEYE[0],wy=Mm[1]*cx+Mm[5]*cy+Mm[9]*cz+Mm[13]-FEYE[1],wz=Mm[2]*cx+Mm[6]*cy+Mm[10]*cz+Mm[14]-FEYE[2],fd=Math.hypot(wx,wy,wz);const u=clamp((fd-FOG[0])/(FOG[1]-FOG[0]),0,1);if(u>=1)continue;SA=Math.round(255*(1-u*u*(3-2*u)));}else SA=255;
  const gl2=q[o+20]*glw;
  for(let k=0;k<4;k++){const ao=q[o+16+k],s=.55+.45*ao;C[k*3]=r*((F[0]+pr)*ao+F[3]*s+gl2)*255;C[k*3+1]=g*((F[1]+pg)*ao+F[4]*s+gl2)*255;C[k*3+2]=b*((F[2]+pb)*ao+F[5]*s+gl2)*255;}
  if(flip){stri(1,2,3);stri(1,3,0);}else{stri(0,1,2);stri(0,2,3);}}}
function sblob(VPm,x,y,z,r){SA=255;const {RW,RH}=SC,P=SP;const pr=(px,pz,k)=>{const p=M.xf(VPm,[px,y,pz]);if(p[3]<2)return false;P[k*3]=(p[0]/p[3]*.5+.5)*RW;P[k*3+1]=(.5-p[1]/p[3]*.5)*RH;P[k*3+2]=p[2]/p[3];return true;};
 if(!pr(x,z,0))return;for(let i=0;i<10;i++){const a=i/10*6.283,b=(i+1)/10*6.283;if(pr(x+Math.cos(a)*r,z+Math.sin(a)*r*.8,1)&&pr(x+Math.cos(b)*r,z+Math.sin(b)*r*.8,2))stri(0,1,2,1);}}
function softFrame(draws,all,VPm,Lc,sdn,L8){if(!SC)softInit();softSize();const {cb,zb}=SC;
 const key=VPm.map(v=>v.toFixed(5)).join(',')+light+mode+sceneVer+SC.RW;
 if(key===SC.key){cb.set(SC.scb);zb.set(SC.szb);}
 else{cb.fill(0);zb.fill(Infinity);for(const d of draws)if(d[4])sdraw(d[0],d[1],d[2],VPm,Lc,sdn,L8);SC.scb.set(cb);SC.szb.set(zb);SC.key=key;}
 for(const I of all)if(!I.stat&&!I.fxc&&I.anim!=='Still'&&!(mode==='lineup'&&I.m.kind!=='hero')&&['hero','villager','puppet','slime','bat','burr','owl','matri','bramble'].includes(I.m.kind))sblob(VPm,I.x,I.y+.15,I.z,I.m.kind==='bramble'?30:I.m.kind==='king'?16*I.s:6*I.s);
 const isP=d=>mode==='play'&&d[5]&&d[5].player;for(const d of draws)if(!d[4]&&!isP(d))sdraw(d[0],d[1],d[2],VPm,Lc,sdn,L8);
 if(mode==='play'){SIL=1;for(const d of draws)if(isP(d))sdraw(d[0],d[1],d[2],VPm,Lc,sdn,L8);SIL=0;for(const d of draws)if(isP(d))sdraw(d[0],d[1],d[2],VPm,Lc,sdn,L8);}
 SC.oc.putImageData(SC.img,0,0);const c2=SC.c2;c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,cv.width,cv.height);c2.imageSmoothingEnabled=false;c2.drawImage(SC.off,0,0,cv.width,cv.height);}
let last=performance.now(),cycleT=0,FOG=[1e5,2e5],FEYE=[0,0,0];const drawPrevSafe=()=>{try{drawPrev();}catch(e){console.error(e);}};
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(window.__vox)__vox.fps=(__vox.fps||30)*.95+.05/Math.max(.001,(now-(__vox.lt||now-33))/1000);if(window.__vox)__vox.lt=now;const tourWant=APP==='game'&&window.TOUR&&TOUR.tilesReady&&(BOOT.active||(built&&mode==='play'&&G.state==='start'));if(tourWant)tourTick(dt);else if(window.TOUR&&TOUR.on)tourOff();if(!built&&!(window.TOUR&&TOUR.on)){requestAnimationFrame(frame);return;}
 if(cam.auto)cam.yaw+=dt*(mode==='model'?.35:.08);
 if(mode==='play'&&built)gameStep(dt);if(APP==='game')try{sndTick(dt);}catch(e){if(!SW.err){SW.err=1;console.warn('sound',e);}}const tdt=window.TOUR&&TOUR.on?dt:mode==='play'?G.gdt:dt;const TL=window.TOUR&&TOUR.on?TOUR.list:insts;for(const I of TL){I.t+=tdt;if(!I.tour)events(I,tdt);}if(window.__TT!=null&&mode!=='play')for(const I of insts)if(I.m&&I.m.kind!=='chunk')I.t=window.__TT;stepMomo(dt);
 cycleT+=dt;if(mode==='lineup'&&cycleT>3.2){cycleT=0;const an=['Idle','Run','Jump','Attack','Victory'];for(const I of insts)if(I.cycle){I.anim=an[(an.indexOf(I.anim)+1)%an.length];I.t=0;}}
 for(const f of fx){f.t+=dt;f.x+=f.vel[0]*dt;f.y+=f.vel[1]*dt;f.z+=f.vel[2]*dt;}fx=fx.filter(f=>f.t<f.life);
 const sh=mode==='play'&&cam.sh?cam.sh:[0,0,0],ct=[cam.tgt[0]+sh[0],cam.tgt[1]+sh[1],cam.tgt[2]+sh[2]],asp=W/H,eye=[ct[0]+Math.sin(cam.yaw)*Math.cos(cam.pitch)*cam.dist,ct[1]+Math.sin(cam.pitch)*cam.dist,ct[2]+Math.cos(cam.yaw)*Math.cos(cam.pitch)*cam.dist];
 const VPm=M.mul(M.persp(cam.fov||.55,asp,2,3000),M.look(eye,ct,cam.roll?[Math.cos(cam.yaw)*Math.sin(cam.roll),Math.cos(cam.roll),-Math.sin(cam.yaw)*Math.sin(cam.roll)]:[0,1,0]));CAMR={eye,ct,asp};FOG=(mode==='play'||(window.TOUR&&TOUR.on))?(SOFT?[cam.dist+30,cam.dist+80]:[cam.dist+GQS[GQ].fog[0],cam.dist+GQS[GQ].fog[1]]):[1e5,2e5];FEYE=eye;
 const Lc=LIGHT[light],sdn=Lc.sd.map(x=>x/Math.hypot(...Lc.sd)),SZ=Math.max(60,cam.dist*.75),lc=cam.tgt,LV=M.mul(M.ortho(-SZ,SZ,-SZ,SZ,1,900),M.look([lc[0]+sdn[0]*400,lc[1]+sdn[1]*400,lc[2]+sdn[2]*400],lc,[0,1,0]));
 // collect draw list
 const draws=[],lights=[];
 const all=[...TL,...fx.map(f=>({m:f.m,x:f.x,y:f.y,z:f.z,ry:f.ry,s:(f.sc||1)*(f.m.id==='ring'?1+f.t/f.life*2.2:1),anim:'',t:f.t,fxc:1})),...(mode==='play'||(window.TOUR&&TOUR.on)?playExtras():[])];
 const fdx=cam.tgt[0]-eye[0],fdz=cam.tgt[2]-eye[2],fl=Math.hypot(fdx,fdz)||1;
 for(const I of all){if(mode==='play'&&!I.player&&!I.tour){const cx=I.cx??I.x,cz=I.cz??I.z,ddx=cx-cam.tgt[0],ddz=cz-cam.tgt[2];if(Math.hypot(ddx,ddz)>(SOFT?105:GQS[GQ].cull)+(I.cx!=null?30:0))continue;}if(I.wf)I.m.parts[0].mesh=I.wf[GQ==='low'?0:Math.floor(performance.now()/220)%3];I.tint=I.ptint||null;I.alt=I.altP||null;const P=I.stat||I.fxc?{}:pose(I);const mats=partMats(I,P);
  if(I.player){const wi=I.m.parts.findIndex(p=>p.n==='wep');G._wm=wi>=0?mats[wi]:null;if(G._wm&&mode==='play'&&(SAVE.eq.weapon==='scim'||SAVE.eq.weapon==='prismlance'||SAVE.eq.weapon==='glowpick')){const w=M.xf(G._wm,[4,SAVE.eq.weapon==='glowpick'?4:6,SAVE.eq.weapon==='scim'?9:SAVE.eq.weapon==='glowpick'?9:11]);lights.push([w[0],w[1],w[2],SAVE.eq.weapon==='scim'?'#ffd34e':SAVE.eq.weapon==='glowpick'?'#c46bff':'#7ae8ff',30*(1+sn(performance.now()/300)*.08)]);}
  if(G._bladeW&&SAVE.eq.weapon==='ember'&&mode==='play')lights.push([G._bladeW[0],G._bladeW[1],G._bladeW[2],'#ff7a2e',46*(1+sn(performance.now()/1000*23)*.12+sn(performance.now()/1000*9.7)*.08)]);}
  I.m.parts.forEach((p,i)=>{const q=P[p.n];if(q&&q.s[0]===0)return;draws.push([p.alt&&I.alt&&I.alt[p.n]?p.alt:p.mesh,mats[i],I.tint,I.fxc,!!(I.stat||I.anim==='Still'||(SOFT&&mode==='lineup'&&I.m.kind!=='hero')),I]);});
  if(I.player&&G.gs&&G.gs.glow)lights.push([I.x,I.y+8,I.z,'#6fe3c8',70]);
  for(const l of I.m.lights){const w=M.xf(mats[l[5]||0],l);const fl=light==='torch'?1+sn(I.t*13+l[0])*.07+sn(I.t*7.3)*.05:1;lights.push([w[0],w[1],w[2],l[3],l[4]*fl*(I.lk??1),I.halo?(I.m.kind==='firefly'?2:1):0]);}}
 lights.sort((a,b)=>Math.hypot(a[0]-cam.tgt[0],a[2]-cam.tgt[2])-Math.hypot(b[0]-cam.tgt[0],b[2]-cam.tgt[2]));
 if(SOFT)softFrame(draws,all,VPm,Lc,sdn,lights.slice(0,8));else{
 // shadows
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,SM,SM);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 gl.useProgram(PD.p);gl.uniformMatrix4fv(PD.U.LV,false,LV);const SR=SZ*1.45+42;if(GQS[GQ].shadows)for(const [mh,mt,,isfx,,dI] of draws){if(isfx||(dI&&(dI.m.id==='water'||(dI.cx!=null&&Math.hypot(dI.cx-lc[0],dI.cz-lc[2])>SR))))continue;bindMesh(PD,mh,0);gl.uniformMatrix4fv(PD.U.Mm,false,mt);gl.drawArrays(gl.TRIANGLES,0,mh.n);}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.useProgram(PM.p);const U=PM.U;gl.uniformMatrix4fv(U.VP,false,VPm);gl.uniformMatrix4fv(U.LV,false,LV);gl.uniform3fv(U.sd,sdn);gl.uniform3fv(U.sc,Lc.sc);gl.uniform3fv(U.sk,Lc.sk);gl.uniform3fv(U.gd,Lc.gd);gl.uniform1f(U.li,Lc.li);gl.uniform1f(U.glw,Lc.glw);gl.uniform3fv(U.eye,eye);gl.uniform2fv(U.fog,FOG);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,stex);gl.uniform1i(U.sh,0);
 const L8=lights.filter(l=>l[5]!==1).slice(0,GQS[GQ].lights);
 const lp=new Float32Array(24),lcc=new Float32Array(24),lr=new Float32Array(8);L8.forEach((l,i)=>{lp.set([l[0],l[1],l[2]],i*3);const c=col(l[3]);lcc.set([(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],i*3);lr[i]=l[4];});
 gl.uniform3fv(U.lp,lp);gl.uniform3fv(U.lc,lcc);gl.uniform1fv(U.lr,lr);gl.uniform1i(U.nl,L8.length);
 const isP=d=>mode==='play'&&d[5]&&d[5].player,dr=(d,tn)=>{bindMesh(PM,d[0],1);gl.uniformMatrix4fv(U.Mm,false,d[1]);gl.uniform4fv(U.tn,tn||d[2]||[0,0,0,0]);gl.drawArrays(gl.TRIANGLES,0,d[0].n);};
 for(const d of draws)if(!isP(d))dr(d);
 if(mode==='play'&&G.pt&&G.pt.length&&!GQS[GQ].pt)G.pt.length=0;
 if(mode==='play'&&G.pt&&G.pt.length){const n=ptBatch(cam.tgt);if(n){gl.bindBuffer(gl.ARRAY_BUFFER,PTB.b);gl.bufferData(gl.ARRAY_BUFFER,PTB.a.subarray(0,n*11),gl.DYNAMIC_DRAW);bindMesh(PM,PTB,1);gl.uniformMatrix4fv(U.Mm,false,PTB.I);gl.uniform4fv(U.tn,[0,0,0,0]);gl.drawArrays(gl.TRIANGLES,0,n);}}
 if(mode==='play'){gl.depthFunc(gl.GREATER);gl.depthMask(false);for(const d of draws)if(isP(d))dr(d,[1,.45,.7,1]);gl.depthFunc(gl.LESS);gl.depthMask(true);for(const d of draws)if(isP(d))dr(d);}}
 // halos
 hg.setTransform(dpr,0,0,dpr,0,0);hg.clearRect(0,0,W,H);hg.globalCompositeOperation='lighter';
 let nh=0;for(const l of lights){if(nh>=GQS[GQ].halos)break;const p=M.xf(VPm,[l[0],l[1],l[2]]);if(p[3]<=0)continue;const sx=(p[0]/p[3]*.5+.5)*W,sy=(1-(p[1]/p[3]*.5+.5))*H,r=Math.min(140,l[4]*(light==='torch'?9:5)/p[3]*H/H*3);if(sx<-r||sy<-r||sx>W+r||sy>H+r)continue;nh++;
  const g=hg.createRadialGradient(sx,sy,0,sx,sy,Math.max(4,r));g.addColorStop(0,l[3]+(l[5]===2?(light==='torch'?'b0':'70'):light==='torch'?'88':'40'));if(l[5]===2)g.addColorStop(.35,l[3]+(light==='torch'?'40':'28'));g.addColorStop(1,l[3]+'00');hg.fillStyle=g;hg.fillRect(sx-r,sy-r,r*2,r*2);}
 // labels
 for(const L of labels){const I=L.I,pos=I?[I.x,I.y+I.m.h*I.s+3,I.z]:[L.x,L.y,L.z],p=M.xf(VPm,pos);const el=L.el;if(!el)continue;if(p[3]<=0){el.style.display='none';continue;}
  el.style.display='';el.style.left=((p[0]/p[3]*.5+.5)*W)+'px';el.style.top=((1-(p[1]/p[3]*.5+.5))*H)+'px';el.style.opacity=cam.dist>520&&!L.row?.0:1;}
 drawPrevSafe();requestAnimationFrame(frame);}

/* ================= PLAY: World 1 · Petal Meadow ================= */
const clamp=(v,a,b)=>v<a?a:v>b?b:v,wrapA=a=>{while(a>PI)a-=2*PI;while(a<-PI)a+=2*PI;return a;};
const TH0=THM[0];let LW=60,LL=262,LH=22,EXT=20,OUTON=false,OUTH=new Map(),SHAFT=null,GR=new Uint8Array(LW*LH*LL),THEME='meadow',FALL=new Uint8Array(LW*LL),LVL=1;
const gi=(x,y,z)=>(x<0||y<0||z<0||x>=LW||y>=LH||z>=LL)?-1:x+y*LW+z*LW*LH;
const fl=(x,z)=>(x<0||z<0||x>=LW||z>=LL)?0:FALL[z*LW+x];
const gget=(x,y,z)=>{const i=gi(x,y,z);if(i>=0)return GR[i];if(!OUTON||y<0||y>=LH)return 0;return outT(x,y,z);},gset=(x,y,z,t)=>{const i=gi(x,y,z);if(i>=0)GR[i]=t;};
// 1 grass 2 dirt 3 stone 4 path 5 plank 7 brick 8 hedge 9 water 10 mossy stone 11 wood slab 12 log 13 mine floor 14 cave rock
const SH=t=>(!t||t===6||t===9||t===15||t===48)?0:t===11||t===38?3:t===17?5:6,SOLID=t=>SH(t)>0,KIND={2:'dirt',3:'stone',7:'brick'};
const ROUTE1=[[30,9,4,9,'town'],[30,22,4,5,''],[21,31,4,4,''],[12,44,5,4,'stairs'],[16,58,5,6,'clear'],[29,65,5,3,'bridge'],[43,71,5,4,''],[48,85,7,4,'stairs'],[40,97,7,7,'clear'],
 [26,104,7,4,''],[13,113,7,3,'bridge'],[10,127,6,4,'stairs'],[21,137,6,8,'lake'],[37,142,6,8,'lake'],[48,154,6,4,''],[45,167,8,4,'stairs'],[31,174,8,3,'bridge'],[22,184,8,5,''],[12,196,9,4,'stairs'],[18,210,9,7,'clear'],[33,214,9,3,'bridge'],[48,222,9,4,''],[45,236,10,4,'stairs'],[30,247,10,11,'arena']];
const ROUTE2=[[30,9,6,8,'town'],[30,22,6,4,''],[18,30,6,4,''],[10,44,6,3,'rail'],[16,60,6,3,'trestle'],[30,66,6,3,'rail'],[42,73,6,7,'clear'],[48,87,7,4,'stairs'],[40,99,7,4,''],
 [26,105,7,8,'lake'],[14,113,7,8,'lake'],[10,127,6,4,'stairs'],[20,137,6,3,'rail'],[36,143,6,3,'trestle'],[48,155,6,3,'rail'],[46,169,7,8,'mini'],[34,178,7,4,''],[30,182,7,3,'shaft'],[30,220,12,3,'shaft'],[24,228,12,4,''],[14,240,12,3,'rail'],[22,253,12,3,'trestle'],[34,259,12,3,'rail'],[34,268,12,2.4,'door'],[32,284,12,10,'arena']];
let AR=null,SAMPB=[],ROUTE=ROUTE1,SAMP=[],TREES=[],RAILS=[],BEAMS=[],RUNS=[],CELL=null;
const ROUTE3=[[30,9,4,9,'town'],[30,22,4,4,''],[40,32,4,4,''],[44,44,4,3,'boardwalk'],[38,58,4,3,'boardwalk'],[26,64,4,5,'clear'],[14,72,4,4,''],[12,86,4,6,'pads'],[18,100,4,6,'pads'],[12,114,5,4,''],[8,128,5,3,'boardwalk'],[10,142,6,4,''],[8,160,6,4,''],[8,180,7,4,'clear'],[14,198,7,4,''],[30,204,8,4,''],[46,198,8,4,''],[52,180,8,4,'boardwalk'],[46,162,8,4,''],[32,156,8,4,''],[30,165,9,2.4,'door'],[30,180,10,12,'arena']];
const WETK=k=>k==='boardwalk'||k==='pads'||k==='mush';
const GEM_R=30;
const ROUTE4=[[30,9,6,9,'town'],[30,24,6,6,''],[40,40,6,6,''],[36,58,7,7,'clear'],[22,76,7,6,''],[24,96,7,7,'clear'],[38,112,8,6,'stairs'],[40,130,8,7,'lake'],[32,146,8,7,'room'],[30,158,8,1.4,'door'],[26,170,9,3,''],[24,190,9,3,'maze'],[26,212,9,3,''],[28,226,9,1.4,'door'],[30,238,10,3,''],[30,246,10,2.5,'pit'],[30,272,10,2.5,'pit'],[30,277,10,3,''],[22,292,10,10,'mini'],[32,306,10,3,''],[40,318,10,1.4,'door'],[40,334,10,10,'lockin'],[40,350,10,1.4,'door'],[38,364,10,4,''],[34,382,10,7,'hall'],[30,398,10,2.4,'door'],[28,414,10,5,''],[30,450,10,16,'arena']];
// side roads: they split off the main road and either rejoin it or end at a hidden nook
const BRANCHES={3:[[[14,198,7,3,''],[15,206,7,3,''],[15,214,7,3,''],[15,228,7,3,''],[15,240,7,3,''],[15,245,7,1.4,'door'],[14,252,7,3,''],[14,258,7,4,'shrine']],[[30,204,8,3,''],[33,210,8,3,''],[34,214,8,2.5,''],[34,218,8,2.5,'pit'],[34,236,8,2.5,'pit'],[35,240,8,3.5,'']],[[44,250,12,3,'ledge'],[45,254,12,1,'crpit'],[50,262,12,1,'crpit'],[52,266,12,3,''],[52,272,12,4,'shrine']],[[56,266,12,2.5,'slide'],[56,240,10,2.5,'slide'],[54,214,8,2.5,'slide'],[48,202,8,3,'']],[[46,162,8,3,''],[52,152,8,3,''],[51,140,8,1.4,'door'],[50,130,8,7,'lockin'],[50,120,8,1.4,'door'],[50,113,8,3,''],[48,104,8,4,'shrine']]],5:[[[16,98,6,1.8,'slot'],[6,92,6,1.6,'slot'],[4,80,7,2.5,'alcove']],[[28,146,6,3,'ruins'],[16,156,6,3,'door'],[15,168,6,3,''],[15,186,6,3,''],[16,203,6,3,''],[15,212,7,1.4,'door'],[13,224,7,3,''],[11,236,7,4,'shrine']],[[52,136,6,3,'ruins'],[62,130,6,2,''],[72,128,6,3.5,'']],[[80,142,13,3,'ledge'],[82,152,13,2.5,''],[82,156,13,2.5,'pit'],[82,182,13,2.5,'pit'],[82,186,13,3,''],[86,190,13,1,'crpit'],[86,200,13,1,'crpit'],[82,204,13,3,''],[80,208,13,1.4,'door'],[80,216,13,7,'lockin'],[82,228,13,1.4,'door'],[82,236,12,2,''],[80,248,12,8,'mini']],[[72,254,12,2.5,'slide'],[66,236,11,2.5,'slide'],[64,204,9,2.5,'slide'],[62,176,7,2.5,'slide'],[54,154,6,3,'ruins']],[[50,128,6,3,'ruins'],[60,116,6,3,''],[66,104,7,1.6,'causeway'],[72,90,7,1.6,'causeway'],[76,80,7,1.4,'door'],[78,70,7,6,'lockin'],[80,60,7,1.4,'door'],[82,52,7,3,''],[84,42,7,6,'plates'],[86,32,7,1.4,'door'],[86,22,7,4,'shrine']]],2:[[[42,73,6,4,''],[50,64,6,3,''],[53,52,7,4,'']],[[14,113,7,3,''],[7,103,7,2.6,''],[6,92,7,3,'alcove']],[[48,87,7,3,''],[58,92,7,3,''],[70,97,7,3,''],[70,112,7,3,''],[70,128,7,3,''],[70,133,7,1.4,'door'],[71,142,7,3,''],[72,152,7,4,'shrine']],[[34,224,12,3,''],[46,226,12,3,''],[56,226,12,3.5,'']],[[66,236,16,3,'ledge'],[68,242,16,2.5,''],[68,246,16,2.5,'pit'],[68,264,16,2.5,'pit'],[68,268,16,3,''],[72,272,16,1,'crpit'],[80,272,16,1,'crpit'],[84,268,16,3,''],[84,262,16,1.4,'door'],[84,252,16,6,'lockin'],[84,242,16,1.4,'door'],[84,234,16,4,'shrine']],[[80,230,16,2.5,'slide'],[70,216,14,2.5,'slide'],[58,214,12,2.5,'slide'],[48,222,12,3,'']]],4:[[[36,58,7,4,''],[50,66,8,4,'stairs'],[52,82,10,4,''],[44,94,10,4,''],[28,96,7,4,'']],[[32,146,8,3,''],[16,140,8,2.6,''],[7,136,8,3,'alcove']],[[30,378,10,3,''],[20,378,10,3,'']],[[12,370,16,3,'ledge'],[8,358,16,1,'crpit'],[8,344,16,1,'crpit'],[10,336,16,4,'shrine']],[[14,334,16,2.5,'slide'],[20,350,13,2.5,'slide'],[24,366,11,2.5,'slide'],[30,380,10,3,'']],[[40,386,10,3,''],[48,390,10,3,''],[52,393,10,2.5,'pit'],[52,409,10,2.5,'pit'],[52,415,10,4,'shrine']]]};
const ROUTE0=[[30,9,6,9,'town'],[30,24,6,4,''],[30,34,6,6,'clear'],[30,46,6,4,''],[30,56,6,6,'clear'],[30,68,6,4,''],[30,80,6,6,'clear'],[30,95,6,8,'arena']];
const LVN=['Starting Glade','Petal Meadow','Glowroot Mine','Thornwood Hollow','Crystal Hollows','Windy Dunes','Frostbite Peaks'];
/* ===== FROSTBITE PEAKS ===== */
/* Frostbite Peaks (world 6): route, terrain, places, puzzles, sled run, avalanches, ice wolves, frost mages and Jarl Brumtusk.
   Only functions and data here; everything it uses from further down (gset, V, spawnEnemy, G, LF …) is used at call time.
   Journey: Snowhollow → pine ridge → sled run → frozen lake → frozen falls → ice cave under the glacier (sliding blocks, light
   beam, fire) → wolf den (door key) → ruined ice fortress Frosthold (Jarl Brumtusk) → avalanche slope → Frost Gate → summit. */
var ROUTE6=[[30,9,4,9,'town'],[40,24,4,4,'pines'],[54,30,6,4,'pines'],[69,36,9,4,'pines'],[82,44,14,6,'sledtop'],
 [80,60,13,4,'sled'],[62,68,11.5,4,'sled'],[40,71,10,4,'sled'],[18,79,8.5,4,'sled'],[15,97,7,4,'sled'],[31,109,5.5,4,'sled'],[52,113,4,4,'sled'],
 [56,124,4,6,'runout'],[48,138,4,12,'icelake'],[48,156,4,5,''],[48,182,16,9,'falls'],[48,186,16,5,''],[40,194,15,4,'icecave'],[31,206,15,4,'icecave'],
 [46,222,15,14,'cavern'],[46,241,15,2.4,'door'],[56,250,16,4,'icecave'],[66,262,17,4,'icecave'],[60,275,18,5,''],[52,283,18,3,''],[52,288,18,2.4,'fort'],
 [52,301,18,12,'fort'],[52,327,18,10,'mini'],[52,340,18,2.4,'fort'],[50,348,18,4,''],[46,358,19,8,'aval'],[36,392,25,8,'aval'],[42,404,25,4,''],[44,411,25,2.4,'door'],[44,420,25,3,''],[46,449,25,22,'arena']];
var BR6=[[[36,138,4,3,'icelake'],[24,137,4,3,''],[13,132,5,4,'shrine']],
 [[60,222,15,3,'icecave'],[72,221,15,2,'room6']],[[33,222,15,3,'icecave'],[17,221,15,2,'room6']],[[17,214,15,2,'room6'],[17,205,15,4,'shrine']],
 [[66,262,17,3,''],[79,258,17,4,'shrine']],[[60,275,18,3,''],[70,274,18,3,''],[77,274,18,1.4,'door'],[85,274,18,6,'lockin']],
 [[73,302,25,1.6,'ramp'],[73,334,25,2.5,'ramp']]];
var FR={STR:new Set(['falls','fort','mini','ramp']),GAPS:[[6,.46,.66],[9,.42,.63],[10,.5,.68]],
 CAVE:new Set(['icecave','cavern','room6']),FORT:{x0:26,x1:78,z0:286,z1:342,h:18},
 R1:{x0:64,z0:215,x1:79,z1:228,y:15},R2:{x0:10,z0:214,x1:25,z1:227,y:15},
 keep:()=>[[26,284,79,344],[36,157,60,187],[61,211,83,232],[6,210,29,231]],
 rocks:[],
 /* sliding-block puzzle: 8×7 cells of 2 blocks; light puzzle: mirrors 0 = '/', 1 = '\' */
 S1:{rock:[[6,6],[1,0],[4,2],[3,5],[1,6]],bl:[[6,5],[6,1]],so:[[0,6],[6,4]]},
 S2:{rock:[[4,2],[3,4]],mir:[[2,1,1],[2,5,0],[5,5,1],[5,3,0]],tgt:[0,3],src:[8,1,-1,0]}};
FR.gap=s=>s.kind==='sled'&&FR.GAPS.some(([g,a,b])=>s.seg===g&&s.t>a&&s.t<b);
FR.g2w=(r,gx,gz)=>[(r.x0+gx*2+1)*BS,(r.z0+gz*2+1)*BS];

/* ---------- terrain ---------- */
function frostCell(x,z,s,d,hi,fr,edge){const fn=(sn(x*.19+z*.07)+sn(z*.15-x*.11))*.5,cx=x+.5,cz=z+.5,qC=Math.hypot(cx-46,cz-222),qL=Math.hypot(cx-48,cz-138),k=LVL===6&&(qC<=14||qC<=18&&d>s.r&&s.kind!=='room6'&&s.kind!=='door')?'cavern':s.kind,col=(H,top,body=34)=>{for(let y=0;y<H;y++)gset(x,y,z,y===H-1?top:body);};
 const tree=(H,q)=>TREES.push([x*BS+3,H*BS,z*BS+3,q]);
 if(k==='arena'&&AR){const dA=Math.hypot(cx-AR.x,cz-AR.z);if(dA<=AR.r){col(hi,dA>AR.r-1.3?33:(fn>.55?35:fn<-.45?33:36));return true;}}
 if(DFN5&&k!=='arena'){let F=null,df=0;for(const n of DFN5){const q=Math.hypot(x-n[0],z-n[1]);if(q<=n[3]+3){F=n;df=q;break;}}
  if(F){const h=F[2],r=F[3];if(df<=r){col(h,F[4]==='shrine'?(df>1.3&&df<2.4?36:df<1.3?35:33):Math.floor(df)%3===0&&df>2?36:33);
    if(df>r-1&&hx(x,z,13)%5===0)tree(h,hx(x,z,14)%2?-41:-44);return true;}
   else if(d>s.r+.3&&!edge){col(h+4,33);if(hx(x,z,15)%9===0)tree(h+4,-40);return true;}}}
 if(edge&&d>s.r){col(Math.min(LH-2,hi+5),33);return true;}
 if(LVL===6&&qL<=12&&s.h<4.5){if(qL<10.7){col(1,34);gset(x,1,z,9);gset(x,2,z,9);gset(x,3,z,37);}else{col(4,33);if(hx(x,z,8)%9===0&&d>2)tree(4,-44);}return true;}
 if(k==='door'){if(d<=s.r){col(hi,36);return true;}if(d<=s.r+4){col(hi+4,33);return true;}}
 if(k==='sled'||k==='sledtop'){if(FR.gap(s)&&d<=s.r+2.5){FALL[z*LW+x]=1;gset(x,0,z,34);gset(x,1,z,hx(x,z,3)%3?35:34);return true;}
  if(d<=s.r){col(hi,k==='sledtop'?36:58);if(fr>=.5&&k==='sled')gset(x,hi,z,38);return true;}
  if(d<=s.r+1.6&&!edge){col(hi+1,33);if(hx(x,z,6)%7===0)tree(hi+1,-44);return true;}
  if(d<=s.r+4&&!edge){const H=hi+2+Math.max(0,Math.round((d-s.r-1.5)*.8+fn));col(H,33);if(hx(x,z,61)%100<24)tree(H,-40);return true;}}
 if(k==='icelake'&&d<=s.r){if(d<s.r-1.3){col(hi-3,34);gset(x,hi-3,z,9);gset(x,hi-2,z,9);gset(x,hi-1,z,37);return true;}col(hi,33);if(hx(x,z,8)%7===0)tree(hi,-44);return true;}
 if(k==='falls'||k==='icecave'||k==='cavern'||k==='room6'){const cv=k==='cavern'&&LVL===6,side=cv?((cx-46)+(cz-222))*.707:((cx-s.x)+(cz-s.z))*.707,w=cv?Math.min(qC-14,d-s.r):d-s.r;if(cv)hi=15;
  if(k==='falls'){col(hi,33);return true;}
  if(w<=0){const vein=Math.abs(Math.sin(x*.7+z*.31+fn*3))<.13;
   if(k==='cavern'){const q=qC;if(q<4.2){col(hi-3,54);gset(x,hi-3,z,9);gset(x,hi-2,z,9);gset(x,hi-1,z,q<1.6?35:37);return true;}
    if(q>9.5&&q<12.6&&Math.abs(z-222)>4&&Math.abs(x-46)>4&&hx(Math.floor(x/2),Math.floor(z/2),21)%9===0){const H=hi+(side<0?2:4+hx(Math.floor(x/2),Math.floor(z/2),5)%4);for(let y=0;y<H;y++)gset(x,y,z,y<hi?54:35);return true;}}
   col(hi,vein?35:55,54);if(w>-1.1&&hx(x,z,9)%6===0&&side>0)tree(hi,-42);if(fr>=.5)gset(x,hi,z,38);return true;}
  /* far walls rise high and rough, near walls stay low so the camera can look in */
  const H=side>0?hi+Math.max(1,Math.min(10,Math.round(1.5+w*2.7+fn*2.4+(hx(x,z,12)%3)*.6))):hi+Math.max(1,Math.min(3,Math.round(1+w*1.3+fn)));
  if(w<6||side>0&&w<8){const T=Math.min(LH-2,H);for(let y=0;y<T;y++)gset(x,y,z,y===T-1&&w>2.6?33:hx(x,y,z)%23===0?35:54);if(w>2.8&&hx(x,z,15)%17===0)tree(T,-42);return true;}}
 if(k==='aval'){if(d<=s.r){col(hi,57,34);if(fr>=.5)gset(x,hi,z,38);return true;}
  if(d<=s.r+3&&!edge){const H=hi+Math.max(1,Math.round((d-s.r)*1.1+fn));col(H,33);if(hx(x,z,61)%100<9)tree(H,-43);return true;}}
 if(k==='arena'&&d>s.r&&d<=s.r+3.5&&!edge){col(hi+3+hx(x,z,4)%3,33);if(hx(x,z,5)%5===0)tree(hi+3,-42);return true;}
 if(d<=s.r){col(hi,k==='town'?(d<1.6+fn?36:33):d<1.1+fn*.5?36:33);if(fr>=.5&&k!=='town')gset(x,hi,z,38);return true;}
 if(d<=s.r+3.2&&!edge){const H=hi+Math.max(0,Math.round((d-s.r)*.55+fn*1.2));col(H,33);const q=hx(x,z,61)%100,pine=k==='pines'?20:k==='town'?6:8;if(q<pine)tree(H,-40);else if(q<pine+4)tree(H,-41);else if(q<pine+7)tree(H,-44);else if(q<pine+8)tree(H,-43);return true;}
 const H=Math.min(LH-2,hi+4+hx(x,z,63)%3+Math.round(fn*1.5));col(H,33);const q=hx(x,z,65)%100;if(q<(k==='pines'?11:6))tree(H,-40);else if(q<9)tree(H,-41);else if(q<11)tree(H,-42);return true;}
/* places stamped over the finished terrain: falls, puzzle rooms, fortress, shelter rocks */
FR.stamp=()=>{const cut=(x0,z0,x1,z1)=>{TREES=TREES.filter(t=>{const x=t[0]/BS,z=t[2]/BS;return !(x>=x0&&x<=x1+1&&z>=z0&&z<=z1+1);});},pil=(x,z,H,f)=>{for(let y=0;y<LH;y++)gset(x,y,z,y<H?f(y,H):0);FALL[z*LW+x]=0;};
 // frozen falls: three frozen cascades of 4 blocks; you climb them zigzag over a half-height ledge at alternating ends
 cut(37,158,59,184);for(let z=159;z<=183;z++)for(let x=37;x<=59;x++){const wv=q=>Math.round(sn(x*.52+q*2.1)*1.25+sn(x*1.35+q)*.6),k=z<163+wv(0)?0:z<170+wv(1)?1:z<177+wv(2)?2:3,base=4+k*4,in9=x>=39&&x<=57,zb=163+k*7+(k<3?wv(k):0);
  if(!in9){const far=x>57,H=Math.min(LH-3,base+(far?6:2)+hx(x,Math.floor(z/2),3)%3+(k<3&&z>=zb-2?2:0));pil(x,z,H,(y,h)=>y===h-1?33:hx(x,y,z)%5?53:34);continue;}
  let H=base;if(k<3){const L=k%2===0,e=L?x-39:57-x,dp=3.4-Math.max(0,e-2)*.8;if(z>=zb-dp&&e<=5)H=base+2;else if(z>=zb-1&&hx(x,k,8)%4===0)H=base+1;}
  pil(x,z,H,(y,h)=>y===h-1?((k===0&&H===base)?33:H===base+2?33:hx(x>>1,z>>1,k)%5<2?35:33):53);}
 for(let k=0;k<4;k++)for(const [x,z] of [[k%2?40:56,161+k*7],[k%2?52:44,160+k*7]])if(LF.top(x,z)===4+k*4)TREES.push([x*BS+3,(4+k*4)*BS,z*BS+3,-42]);
 // puzzle rooms, sunk into the glacier
 const room=(R,open)=>{cut(R.x0-3,R.z0-3,R.x1+3,R.z1+3);for(let z=R.z0-2;z<=R.z1+2;z++)for(let x=R.x0-2;x<=R.x1+2;x++){const inn=x>=R.x0&&x<=R.x1&&z>=R.z0&&z<=R.z1;if(inn||open(x,z)){pil(x,z,R.y,(y,h)=>y===h-1?(inn&&((((x-R.x0)>>1)+((z-R.z0)>>1))%2)?60:55):54);continue;}
   const nr=x<R.x0||z<R.z0,H=R.y+(nr?3:6+hx(x,z,4)%3);pil(x,z,H,(y,h)=>y===h-1?33:hx(x,y,z)%17===0?35:54);}};
 room(FR.R1,(x,z)=>x<FR.R1.x0&&z>=219&&z<=222);room(FR.R2,(x,z)=>x>FR.R2.x1&&z>=219&&z<=222||z<FR.R2.z0&&x>=16&&x<=18);
 for(const [R,rk] of [[FR.R1,FR.S1.rock],[FR.R2,FR.S2.rock]])for(const [gx,gz] of rk)for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let y=R.y;y<R.y+2+((a+b)%2);y++)gset(R.x0+gx*2+a,y,R.z0+gz*2+b,y===R.y+1+((a+b)%2)?33:34);
 // Frosthold: a ruined fortress of ice brick. Near walls are broken low, far walls stand tall
 {const h=18,F=FR.FORT;cut(F.x0,F.z0,F.x1,F.z1);const ruin=(x,z,H)=>Math.max(1,H-(rnz(x,z,71,3)>.62?2:rnz(x,z,71,3)>.45?1:0));
  for(let z=F.z0;z<=F.z1;z++)for(let x=F.x0;x<=F.x1;x++){const br=(y,H)=>y===H-1?33:51;
   if(z<288&&x>=49&&x<=55){pil(x,z,h,(y,H)=>y===H-1?36:34);continue;}
   if(x<28||x>76||z<288||z>340){const t=LF.top(x,z);if(t<h+1)pil(x,z,h+1,(y,H)=>y===H-1?33:34);continue;}
   const gate=Math.abs(x-52)<=1,tow=(z<=290&&(Math.abs(x-52)>=4&&Math.abs(x-52)<=6));
   if((z===340||z===288)&&gate){pil(x,z,h,(y,H)=>y===H-1?52:34);continue;}
   if(tow&&z<=289){pil(x,z,h+5,br);continue;}
   if(z===288){pil(x,z,h+(Math.abs(x-52)<5?4:ruin(x,z,4)),br);continue;}
   if(x===28){pil(x,z,h+ruin(x,z,4),br);continue;}
   if(x>=71){const edge=x===71||x===76||z===340||z===289,hall=z>313,par=x===71?(hall?3:z>=300&&z<=304?0:z%2):edge?(z%2?2:1):0;if(z<299){pil(x,z,h+8+(hx(x,z,2)%2),br);continue;}pil(x,z,25+par,(y,H)=>y<h?34:y===24&&!par?52:51);continue;}
   if(z>=339){pil(x,z,h+(z===339&&gate?0:7-(x%4===0?1:0)),z===339&&gate?(y,H)=>y===H-1?52:34:br);continue;}
   if(z===314||z===315){pil(x,z,gate?h:h+(x<34?4:ruin(x,z,4)+(Math.abs(x-52)<4?1:0)),gate?(y,H)=>y===H-1?52:34:br);continue;}
   if(z>315&&(x===33||x===34)){pil(x,z,h+ruin(x,z,4),br);continue;}
   const slab=(z>315?((x+z)%7===0||Math.abs(x-52)<=1||Math.abs(Math.hypot(x-52,z-327)-8)<.6):Math.abs(x-52)<=1||hx(x>>1,z>>1,6)%4>0);pil(x,z,h,(y,H)=>y===H-1?(slab?52:33):34);}
  // broken pillars: two rows in the yard, four round the hall
  for(const [x,z,H] of [[42,295,3],[42,303,5],[42,310,2],[61,295,5],[61,303,2],[61,310,4],[38,318,3],[38,335,2],[66,318,4],[66,335,5]])for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let y=h;y<h+H-((a+b)%2);y++)gset(x+a,y,z+b,y===h?52:51);
  for(const [x,z] of FR.jets)gset(x,h-1,z,59);}
 // the way out of the fortress and shelter rocks on the avalanche slope
 FR.rocks=[];let n=0;for(let i=0,last=-99;i<SAMP.length;i++){const s=SAMP[i];if(s.kind!=='aval'||i-last<26)continue;if(last<0){last=i-12;continue;}last=i;const off=[-4.5,3.5,-1,5,-5][n%5];n++;const L=Math.hypot(s.tx,s.tz)||1,px=-s.tz/L,pz=s.tx/L,cx=Math.floor(s.x+px*off),cz=Math.floor(s.z+pz*off);
  for(let a=-1;a<=1;a++)for(let b=0;b<2;b++){const t=LF.top(cx+a,cz+b);for(let y=t;y<t+3-(b&&a?1:0);y++)gset(cx+a,y,cz+b,34);const T=LF.top(cx+a,cz+b);if(hx(a,b,cx)%2)gset(cx+a,T-1,cz+b,33);}FR.rocks.push([cx,cz]);}
 TREES=TREES.filter(t=>!FR.rocks.some(([x,z])=>Math.hypot(t[0]/BS-x,t[2]/BS-z)<3));};
FR.jets=[[46,293],[58,293],[47,300],[57,300],[52,305],[46,309],[58,309],[35,304],[67,307]];

/* ---------- blocks 51–60 (and the thin melting ice 56) ---------- */
FR.block=(v,bx,by,bz,t,x0,y0,z0)=>{const open=!gget(bx,by+1,bz);
 for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100;let c,g=0;
  if(t===51){const row=Math.floor(Y/3),o=(row%2)*4,j=(X+o)%8===0&&(z===0||z===5)||(Z+o)%8===0&&(x===0||x===5),mo=Y%3===0,q=hx(Math.floor((X+o)/8),row,Math.floor((Z+o)/8))%4;c=mo||j?(h<14?'#9fd8f4':'#4c6484'):['#8aa4c4','#7c97ba','#96afcc','#86a0c2'][q];if(h<4)c='#b8dcf2';if(open&&y===5)c=h<30?'#e4eefa':'#f4f8ff';}
  else if(t===52){const e=X%12===0||Z%12===0,q=hx(Math.floor(X/12),7,Math.floor(Z/12))%4;c=y<5?(h<50?'#5e6a82':'#6a7890'):e?'#54687f':h<5?'#dcecfa':['#8296b2','#7a8eac','#8a9eb8','#7689a8'][q];}
  else if(t===53){const a=Math.abs(x-2.5)>Math.abs(z-2.5)?Z:X,s=hx(a,0,5)%7,st=Math.sin(a*1.3+Math.sin(Y*.09+a)*1.2);c=st>.72?'#f2fbff':st>.25?'#bfe8fb':s===0?'#5fb4e4':st<-.6?'#6fbfea':'#93d4f5';if(h<3){c='#ffffff';g=1;}if(open&&y===5)c=h<40?'#eef7ff':'#d4effc';}
  else if(t===54){const n=sn(X*.11+Y*.23)+sn(Z*.13-Y*.17),cr=Math.abs(sn(X*.21+Y*.37+Z*.17))<.05;c=cr?'#a8ecff':n>.9?'#4a98cc':n>.1?'#3a7fb4':n>-.8?'#2f6c9e':'#285c8a';if(cr&&h<35)g=1;if(h<2){c='#d8f6ff';g=1;}if(open&&y===5)c=h<25?'#cfe6f6':'#8cc4e4';}
  else if(t===55){c=y<5?(h<50?'#2f6c9e':'#285c8a'):h<6?'#e8f6ff':h<34?'#a9cbe2':h<70?'#9abfd9':'#b6d5e9';}
  else if(t===56){const q=Math.abs(sn(X*.23+Y*.31)+sn(Z*.27-Y*.19+X*.05));if(q<.07){c='#fff0b8';g=1;}else if(q<.17){c=h<60?'#ffb347':'#ff9436';g=1;}else if(q<.27)c='#ffd8a8';else c=h<34?'#d8f4ff':h<70?'#b4e6fb':'#98daf8';}
  else if(t===57){c=y<4?(h<50?'#dce8f6':'#cfdff2'):h<8?'#ffffff':h<16?'#dbe7f6':'#eef4fe';}
  else if(t===58){c=y<4?(h<50?'#dce8f6':'#cfdff2'):y===5?((X+Z)%3===0?'#d3e2f4':h<8?'#ffffff':'#edf4fe'):'#e0eaf8';}
  else if(t===59){const gr=x%2===1&&z>0&&z<5&&x<5;c=y<5?'#3a4a62':gr?'#7ff0ff':'#42546e';if(gr&&y>=4)g=1;}
  else{c=y<5?(h<50?'#2f6c9e':'#285c8a'):h<6?'#e8f6ff':h<40?'#7fb0d2':'#8cbad8';}
  if(t===59&&y===5&&x%2===1&&z>0&&z<5&&x<5)continue;put(v,X,Y,Z,c,g);}};

/* ---------- features ---------- */
FR.def=()=>({
 keep:FR.keep(),
 doors:[{id:'g_cave',kind:'gate',c:[46,241],ax:'x',w:3,h:4},{id:'g_bea',kind:'gate',c:[17,212],ax:'x',w:3,h:4,court:1,courtW:0,flip:false},
  {id:'li_in',kind:'seal',c:[77,274],ax:'z',w:3,h:4,closed:false},{id:'camp',kind:'key',c:[52,288],ax:'x',w:3,h:4,court:2,courtW:0,flank:3},
  {id:'g_jarl',kind:'seal',c:[52,340],ax:'x',w:3,h:4,court:1,courtW:0},{id:'frost',kind:'frost',c:[44,411],ax:'x',w:5,h:6,flank:4}],
 beacons:[[11,132],[17,203],[73,335]],
 pads:[{c:[66,297],to:[73,301,25],T:1.1,hgt:26}],
 lockins:[{id:'li_e',c:[85,274],R:6,doors:['li_in'],waves:[['wolf','wolf','wolf'],['wolf','fmage','wolf','ibat'],['wolf','wolf','yeti','wolf']],reward:'rare',item:'dkey',elite:true,title:'The Howling Den! The seal slams shut. Survive the pack!'}],
 cracks:[{cells:[[33,325],[34,325],[33,326],[34,326]],y:18},
  {melt:1,cells:[[51,314],[52,314],[53,314],[51,315],[52,315],[53,315]],y:18,cap:1,capT:51,say:'The ice wall melts! Something snores inside...'},
  {melt:1,cells:[256,257,258,259,260,261,262,263].map(z=>[74,z]),y:17,say:'The ice melts away. There is someone in there!'}],
 chests:[{c:[30,326],tier:'rare',bp:true,ry:PI/2},{c:[13,130],tier:'rare',bp:true,ry:0},{c:[74,337],tier:'rare',ry:PI},{c:[14,206],tier:'rare',ry:PI/2},{c:[60,184],tier:'common',ry:-PI/2}].filter(c=>c.c[0]!==60),
 cages:[{c:[80,258],npc:'nils',quest:'f_rescue',home:[26,15],ry:-PI/2}],
 cps:[[80,43],[56,125],[48,159],[47,186],[46,211],[46,233],[59,275],[52,294],[50,346],[42,403]],
 foes:[['wolf',50,28],['wolf',53,31],['ibat',66,35],['yeti',72,38],['ibat',42,133],['ibat',54,142],['yeti',25,137],['ibat',46,175],['wolf',34,200],['wolf',31,203],['fmage',51,228],['ibat',38,226],['fmage',62,257],['wolf',58,272],['wolf',62,277],['wolf',44,299],['wolf',48,297],['wolf',46,303],['fmage',38,307],['wolf',58,306],['fmage',66,311],['ibat',52,310],['yeti',45,402],['ibat',44,418]],
 quests:[{id:'f_mitts',giver:'olga',type:'find',title:"Olga's lost mittens",short:'Lost mittens',item:'Knitted mitten',model:'mitten',need:5,gems:30,spots:[[69,37],[43,131],[55,180],[36,216],[40,307]],
   offer:['{h}! The wind snatched five of my knitted mittens right off the washing line!','One flew up the pine ridge, one landed by the frozen lake, one on top of the frozen falls, one down in the ice cave and one all the way over the walls of Frosthold.','Bring them home and I will give you something warm. Well... something useful.'],
   mid:['Five mittens: the pine ridge, the lake, the falls, the ice cave and the fortress yard.'],done:['All five! Still warm, somehow. Here, a blueprint from my grandmother\'s chest. A smith will know what to do.'],after:['Toasty fingers all round. Thank you, {h}!']},
  {id:'f_rescue',giver:'sven',type:'rescue',title:'Find Nils',short:'Rescue Nils',need:1,gems:40,
   offer:['My apprentice Nils went to look for the old beacons and never came back.','He knows the ice cave under the glacier. If the ice has closed behind him, only fire will help. Strike a brazier and your weapon burns for a while!'],
   mid:['Nils is somewhere past the ice cave, behind a wall of ice. Set your weapon on fire and melt it!'],done:['Nils is home and thawing out by the fire! Take this blueprint, hero.'],after:['Nils swears he will never go up alone again.']}]});
// how long the weapon burns
FR.FT=18;
FR.fires=[[66,262],[37,197],[52,214],[37,228],[54,231],[40,298],[64,300],[40,322],[64,332],[53,346],[48,400],[38,410],[50,410]];
FR.chests=[[57,31.5],[84,46],[57,127,'rare'],[53,184],[34,208],[57,216],[66,265,'rare'],[31,291],[68,311,'rare'],[37,337],[41,373],[47,404]];
FR.waves=[[56,124,5],[42,404,4]];
FR.pat=['wolf','ibat','yeti','ibat'];
FR.noFoe=new Set(['sled','sledtop','falls','fort','mini','aval','icecave','cavern','pines','icelake']);

/* world setup (called from newGame after the ordinary props) */
FR.setup=()=>{const add=I=>{G.insts.push(I);return I;},gy=(x,z)=>groundAt(x*BS,z*BS,LH*BS),pr=(id,x,z,ry=0,o={})=>add(mkInst(id,x*BS,gy(x,z),z*BS,ry,'Idle',o)),lit=(x,z)=>{const y=gy(x,z);if(y>0){add(mkInst('brazier',x*BS,y,z*BS,0,'Still'));G.warm.push([x*BS,z*BS,y]);}};
 for(const [x,z] of FR.fires)lit(x+.5,z+.5);
 const F=G.fr={fire:0,av:null,avT:5,jt:0,ic:1.5,dim:0,t:0,bl:[],mi:[],beams:[],s1:0,s2:0,wolfT:0};
 // props: sled station, igloos, frozen beasts, arches, fortress dressing
 pr('f_cabin',86,40,-2.4,{s:.7});pr('f_sign',77.5,46,.6);pr('f_igloo',41.5,131,.5,{s:.7});pr('f_igloo',55.5,144.5,-2.4,{s:.6});pr('f_mammoth',55.5,212,-2.4);pr('f_fish',35.5,232,2.2);pr('f_fish',62,248,-2.2,{s:.9});pr('f_mammoth',37,205,-2.3,{s:.7});
 for(const [i,s] of SAMP.entries()){if(s.kind!=='icecave'||i%34!==9)continue;const x=s.x,z=s.z;add(mkInst('f_arch',x*BS,Math.floor(s.h)*BS,z*BS,Math.atan2(s.tx,s.tz),'Still',{s:1.05}));}
 for(const [x,z] of [[45.5,290.2],[58.5,290.2],[40,338.6],[47,338.6],[57,338.6],[64,338.6]])pr('f_banner',x,z,0,z<300?{}:{ry:PI});
 pr('f_throne',52.5,336.6,PI);for(const [x,z,r] of [[36.5,322,PI/2],[36.5,331,PI/2],[68.5,322,-PI/2],[68.5,331,-PI/2]])pr('f_statue',x,z,r);
 // sled: starts at the top of the run
 let a=SAMP.findIndex(s=>s.kind==='sled'),b=a;while(SAMP[b+1]&&SAMP[b+1].kind==='sled')b++;const s0=SAMP[a-2];
 F.sl={a:a-2,b:b+6,x:s0.x*BS,z:s0.z*BS,y:s0.h*BS,ry:Math.atan2(SAMP[a+6].x-s0.x,SAMP[a+6].z-s0.z),ret:0};F.sl.I=add(mkInst('f_sledge',F.sl.x,F.sl.y,F.sl.z,F.sl.ry,'Idle'));
 F.ob=[];{const pat=['rock','log','man','rock','ramp','log','rock','man'];let n=0;for(let i=a+44;i<b-20;i+=36){const s=SAMP[i];let bad=false;for(let q=-26;q<=24;q++)if(FR.gap(SAMP[i+q]))bad=true;if(bad){i-=27;continue;}const k=pat[n%pat.length],off=k==='log'?0:[-2.2,2,.2,-1.2,0,1.4,2.4,-2.4][n%8],L=Math.hypot(s.tx,s.tz)||1,x=s.x-s.tz/L*off,z=s.z+s.tx/L*off;n++;
   F.ob.push({i,i0:i,off,k,w:k==='log'?9:k==='ramp'?1.9:1.7,x:x*BS,z:z*BS,I:add(mkInst({rock:'f_srock',log:'f_slog',man:'snowman',ramp:'f_sramp'}[k],x*BS,Math.floor(s.h)*BS,z*BS,Math.atan2(s.tx,s.tz),'Still',{s:k==='man'?.7:1}))});}
  // a kicker in front of every crevasse
  for(let i=a;i<b;i++)if(FR.gap(SAMP[i+7])&&!FR.gap(SAMP[i+6])){const s=SAMP[i];F.ob.push({i,i0:i,off:0,k:'ramp',w:1.9,x:s.x*BS,z:s.z*BS,I:add(mkInst('f_sramp',s.x*BS,Math.floor(s.h)*BS,s.z*BS,Math.atan2(s.tx,s.tz),'Still'))});}}
 // sliding blocks, sockets and the bell
 for(const [gx,gz] of FR.S1.so){const [x,z]=FR.g2w(FR.R1,gx,gz);add(mkInst('f_socket',x,FR.R1.y*BS,z,0,'Idle'));}
 F.bl=FR.S1.bl.map(([gx,gz])=>{const [x,z]=FR.g2w(FR.R1,gx,gz);return {gx,gz,x,z,push:0,mv:null,I:add(mkInst('f_cube',x,FR.R1.y*BS,z,0,'Idle')),box:null};});
 {const x=62.8*BS,z=218*BS;F.bell={x:63.2*BS,z:217*BS};}
 F.bell={x:65*BS,z:228.2*BS};F.bell.y=FR.R1.y*BS;F.bell.I=add(mkInst('f_bell',F.bell.x,F.bell.y,F.bell.z,PI,'Idle'));
 // light puzzle: lens, mirrors, crystal
 {const R=FR.R2,y=R.y*BS,[sx,sz]=FR.g2w(R,7,FR.S2.src[1]);F.src=[sx+9,sz];add(mkInst('f_lens',sx+7,y,sz,-PI/2,'Idle'));const [tx,tz]=FR.g2w(R,...FR.S2.tgt);F.tg={x:tx,z:tz,I:add(mkInst('f_prism',tx,y,tz,PI/2,'Idle',{on:0}))};
  F.mi=FR.S2.mir.map(([gx,gz,o])=>{const [x,z]=FR.g2w(R,gx,gz);return {gx,gz,o,x,z,y,rot:o,I:add(mkInst('f_mirror',x,y,z,0,'Idle')),box:null};});}
 F.wave=[];for(let k=-3;k<=3;k++)F.wave.push(add(mkInst('f_wave',0,-200,0,0,'Idle',{s:0,ph:k})));};
/* after LF.spawn (which resets G.dyn): collision boxes and the first beam */
FR.late=()=>{const F=G.fr;if(!F)return;FR.findIce();const y=FR.R1.y*BS;for(const b of F.bl){b.box={x0:0,x1:0,y0:y,y1:y+10,z0:0,z1:0};G.dyn.push(b.box);FR.setBox(b,5.6);}for(const m of F.mi){m.box={x0:m.x-3.4,x1:m.x+3.4,y0:y,y1:y+13,z0:m.z-3.4,z1:m.z+3.4};G.dyn.push(m.box);}
 {const t=F.tg;G.dyn.push({x0:t.x-3.5,x1:t.x+3.5,y0:y,y1:y+14,z0:t.z-3.5,z1:t.z+3.5});}FR.trace(true);};
FR.setBox=(b,r)=>Object.assign(b.box,{x0:b.x-r,x1:b.x+r,z0:b.z-r,z1:b.z+r});
FR.resetBlocks=()=>{const F=G.fr;F.bl.forEach((b,i)=>{[b.gx,b.gz]=FR.S1.bl[i];[b.x,b.z]=FR.g2w(FR.R1,b.gx,b.gz);b.mv=null;b.push=0;Object.assign(b.I,{x:b.x,z:b.z});FR.setBox(b,5.6);burst(b.x,FR.R1.y*BS+6,b.z,[.75,.93,1],14,40,1.3);});LF.unstick();};
/* light beam: follow the mirrors and rebuild the beam pieces */
FR.trace=quiet=>{const F=G.fr,R=FR.R2,S=FR.S2,y=R.y*BS;let [x,z,dx,dz]=S.src,from=[F.src[0],F.src[1]],hit=false;const seg=[];
 for(let n=0;n<60;n++){x+=dx;z+=dz;const [wx,wz]=FR.g2w(R,x,z),end=x<0||z<0||x>7||z>6||S.rock.some(q=>q[0]===x&&q[1]===z),mi=F.mi.find(m=>m.gx===x&&m.gz===z);
  if(end){seg.push([from,[wx-dx*6,wz-dz*6]]);break;}if(x===S.tgt[0]&&z===S.tgt[1]){hit=true;seg.push([from,[wx,wz]]);break;}
  if(mi){seg.push([from,[wx,wz]]);from=[wx,wz];[dx,dz]=mi.o?[dz,dx]:[-dz,-dx];}}
 for(const B of F.beams)B.s=0;seg.forEach(([a,b],i)=>{let B=F.beams[i];if(!B){B=F.beams[i]=mkInst('f_beam',0,y+8,0,0,'Idle',{s:1});G.insts.push(B);insts=G.insts;}const L=Math.hypot(b[0]-a[0],b[1]-a[1]);Object.assign(B,{x:a[0],z:a[1],y:y+8,ry:Math.atan2(b[0]-a[0],b[1]-a[1]),len:L,s:L>1?1:0});});
 F.tg.I.on=hit?1:0;if(hit&&!F.s2){F.s2=1;if(!quiet){sfx('fanfare');shake(.6);burst(F.tg.x,y+9,F.tg.z,[1,.92,.6],40,70,1.7,10);LF.say('The crystal drinks the light. A gate opens!',2.4);}LF.openDoor(LF.door('g_bea'),quiet);}};
FR.snap=()=>{const F=G.fr;return F?{im:F.im,s1:F.s1,s2:F.s2,bl:F.bl.map(b=>[b.gx,b.gz]),mi:F.mi.map(m=>m.o)}:null;};
FR.load=s=>{const F=G.fr;if(!F||!s)return;for(const id of s.im||[]){const q=F.loose.find(q=>q.id===id);if(q)FR.meltIce(q,1);}F.s1=s.s1;F.s2=s.s2;F.bl.forEach((b,i)=>{[b.gx,b.gz]=s.bl[i];[b.x,b.z]=FR.g2w(FR.R1,b.gx,b.gz);Object.assign(b.I,{x:b.x,z:b.z});FR.setBox(b,5.6);});F.mi.forEach((m,i)=>{m.o=m.rot=s.mi[i];});FR.trace(true);};
/* fire carried on the weapon */
/* loose ice: the pillars in the ice cave and every ice spire near the path. A burning weapon melts them and they drop gems */
FR.findIce=()=>{const F=G.fr;F.loose=[];F.im=[];F.mq=[];const seen=new Set(),H0=15;
 for(let z=205;z<240;z++)for(let x=30;x<63;x++){const q0=Math.hypot(x+.5-46,z+.5-222);if(q0<9||q0>13.2||seen.has(x+','+z)||gget(x,H0,z)!==35||gget(x,H0+1,z)!==35)continue;const st=[[x,z]],cells=[];seen.add(x+','+z);
  while(st.length){const [a,b]=st.pop();cells.push([a,b]);for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+i)+','+(b+j);if(!seen.has(k)&&gget(a+i,H0,b+j)===35&&gget(a+i,H0+1,b+j)===35&&cells.length+st.length<8){seen.add(k);st.push([a+i,b+j]);}}}
  const bl=[];for(const [a,b] of cells)for(let y=H0;y<LH&&gget(a,y,b);y++)bl.push([a,y,b]);const mx=cells.reduce((q,c)=>q+c[0]+.5,0)/cells.length*BS,mz=cells.reduce((q,c)=>q+c[1]+.5,0)/cells.length*BS;F.loose.push({id:'p'+x+','+z,x:mx,z:mz,y:H0*BS,bl,cells,n:3});}
 for(const t of TREES){if(t[3]!==-42)continue;const x=Math.floor(t[0]/BS),z=Math.floor(t[2]/BS),C=CELL[z*LW+x];if(!C||!C.s||C.s.kind==='arena'||C.d>C.s.r+2.5||t[1]>(C.s.h+5)*BS)continue;F.loose.push({id:'t'+x+','+z,x:t[0],z:t[2],y:t[1],tr:t,cells:[[x,z]],n:1});}};
FR.meltIce=(q,quiet)=>{const F=G.fr;if(q.gone)return;q.gone=1;F.im.push(q.id);LF.dirty=1;if(FLO&&q.bl)for(const [x,z] of q.cells)FLO[z*LW+x]=0;
 const xs=q.cells.map(c=>c[0]),zs=q.cells.map(c=>c[1]),re=()=>rebuildAt(Math.min(...xs)-1,Math.min(...zs)-1,Math.max(...xs)+1,Math.max(...zs)+1);
 if(q.tr){const i=TREES.indexOf(q.tr);if(i>=0)TREES.splice(i,1);re();if(!quiet)for(let k=0;k<4;k++)burst(q.x,q.y+3+k*4,q.z,[.75,.93,1],8,26,1.4,100);}
 else if(quiet){for(const [x,y,z] of q.bl)gset(x,y,z,0);re();}
 else{q.bl.sort((a,b)=>a[1]-b[1]);F.mq.push({q,t:0,n:q.bl.length,re});}
 if(!quiet){sfx('melt');shake(.2);for(let k=0;k<q.n;k++){const a=Math.random()*6.283;addPk('gem',q.x,q.y+8,q.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(a)*20;g.vz=Math.sin(a)*20;g.vy=55;G.gemTotal++;}if(!F.tipI){F.tipI=1;toast('The ice melts and drops its gems!',1.8);}}};
FR.steam=(x,y,z,n=3)=>{for(let i=0;i<n&&G.pt.length<225;i++)G.pt.push({x:x+(Math.random()-.5)*6,y:y+Math.random()*6,z:z+(Math.random()-.5)*6,vx:(Math.random()-.5)*8,vy:14+Math.random()*14,vz:(Math.random()-.5)*8,life:.9,max:.9,c:[.95,.98,1],s:2.2,g:-6});};
/* fire on ice, once per frame: glowing walls, loose ice, and old ice that only hisses */
FR.fireIce=(d,struck,say)=>{const F=G.fr,p=G.p,hot=FR.hot(),sw=p.atk&&!p.atk._ice;
 for(const m of F.mq){m.t+=d;const keep=Math.round(m.n*(1-Math.min(1,(1+Math.floor(m.t/.9*4))/4)));if(m.q.bl.length>keep){while(m.q.bl.length>keep){const [x,y,z]=m.q.bl.pop();gset(x,y,z,0);burst(x*BS+3,y*BS+3,z*BS+3,[.75,.93,1],6,24,1.4,110);}m.re();}if(m.t<1.2)FR.steam(m.q.x,m.q.y,m.q.z,1);}F.mq=F.mq.filter(m=>m.q.bl.length);
 for(const k of G.lf.cracks){if(!k.melt||k.broken)continue;let b=1e9,bx=0,bz=0;for(const c of k.cells){const [x,z]=LF.c2w(...c),q=Math.hypot(p.x-x,p.z-z);if(q<b){b=q;bx=x;bz=z;}}if(b>130||Math.abs(p.y-k.y)>40)continue;
  if(G.pt.length<215&&Math.random()<d*9){const c=k.cells[Math.floor(Math.random()*k.cells.length)],[x,z]=LF.c2w(...c),dx=p.x-x,dz=p.z-z,L=Math.hypot(dx,dz)||1;G.pt.push({x:x+dx/L*4.5+(Math.random()-.5)*4,y:k.y+Math.random()*14,z:z+dz/L*4.5+(Math.random()-.5)*4,vx:0,vy:7,vz:0,life:1,max:1,c:[1,.75,.35],s:1,g:-4});}
  if(hot&&b<20&&Math.abs(p.y-k.y)<16){if(sw)k.go=1;else say({t:'Melt the ice',f:()=>{p.ry=Math.atan2(bx-p.x,bz-p.z);k.go=1;}});if(k.go){FR.steam(bx,k.y+4,bz,14);if(p.atk)p.atk._ice=1;}}}
 if(!hot)return;let done=0;
 const order=sw?F.loose.filter(q=>!q.gone&&Math.abs(p.x-q.x)<60&&Math.abs(p.z-q.z)<60).sort((a,b)=>Math.hypot(p.x-a.x,p.z-a.z)-Math.hypot(p.x-b.x,p.z-b.z)):F.loose;
 for(const q of order){if(q.gone||done||Math.abs(p.x-q.x)>60||Math.abs(p.z-q.z)>60||Math.abs(p.y-q.y)>16)continue;const near=q.cells.some(([x,z])=>Math.hypot(p.x-x*BS-3,p.z-z*BS-3)<15);if(near&&sw||(G.ar||[]).some(a=>q.cells.some(([x,z])=>Math.hypot(a.x-x*BS-3,a.z-z*BS-3)<7))){done=1;FR.steam(q.x,q.y+4,q.z,12);FR.meltIce(q);}}
 if(done&&p.atk)p.atk._ice=1;
 // everything else is old ice: it hisses, drips and says so
 if(sw&&!p.atk._ice){const s=Math.sin(p.ry),c=Math.cos(p.ry);for(let r=4;r<=13;r+=3){const x=p.x+s*r,z=p.z+c*r,t=gget(Math.floor(x/BS),Math.floor((p.y+8)/BS),Math.floor(z/BS));if(![35,51,53,54].includes(t))continue;FR.steam(x-s*3,p.y+6,z-c*3,10);sfx('hiss');if(!(F.oldT>G.time)){F.oldT=G.time+12;toast('Old ice, too thick to melt. Look for ice with glowing cracks!',2.6);}break;}p.atk._ice=1;}};
FR.hot=()=>!!(G.fr&&G.fr.fire>0||['ember','comet'].includes(SAVE.eq.weapon));

/* per frame: called from LF.post with its strike test; may return a prompt */
FR.post=(d,struck)=>{const F=G.fr,p=G.p;if(!F||!p)return null;F.t+=d;let out=null;const bx=Math.floor(p.x/BS),bz=Math.floor(p.z/BS),C=CELL[clamp(bz,0,LL-1)*LW+clamp(bx,0,LW-1)],s=C&&C.s,k=s?s.kind:'';F.kind=k;
 // the cave is dark and blue, the open mountain bright
 const inR=q=>bx>=q.x0-2&&bx<=q.x1+2&&bz>=q.z0-2&&bz<=q.z1+2;F.cave=(FR.CAVE.has(k)||inR(FR.R1)||inR(FR.R2))&&p.y<20*BS;F.hall=bz>315&&bz<340&&bx>34&&bx<71&&p.y<24*BS;
 const want=F.cave?1:F.hall?.55:0;F.dim+=(want-F.dim)*Math.min(1,d*1.6);{const A=LIGHT.sun,B=LIGHT.icecave,q=F.dim,m=(a,b)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*q):a+(b-a)*q,o={};for(const n in A)o[n]=m(A[n],B[n]);LIGHT.frostmix=o;light='frostmix';}
 // fire: strike a brazier (or press E) and the weapon burns for a while
 F.fire=Math.max(0,F.fire-d);{const w=$('firew');if(w){w.hidden=!(F.fire>0);if(F.fire>0){$('firef').style.width=Math.round(F.fire/FR.FT*100)+'%';w.classList.toggle('low',F.fire<4);}}}if(F.fire>0){if(G.pt.length<225&&Math.random()<d*45){const w=G._wm?M.xf(G._wm,[4,5,6+Math.random()*5]):[p.x+Math.sin(p.ry)*5,p.y+8,p.z+Math.cos(p.ry)*5];G.pt.push({x:w[0]+(Math.random()-.5)*2,y:w[1],z:w[2]+(Math.random()-.5)*2,vx:0,vy:16+Math.random()*12,vz:0,life:.4,max:.4,c:[1,.85,.4],c2:[1,.25,.03],s:1.7,g:-25});}if(G.frost)G.frost.cold=Math.max(0,G.frost.cold-d*.25);if(F.fire<3&&!F.fw){F.fw=1;toast('Your flame is dying down!',1.2);}}
 for(const w of G.warm){if(Math.hypot(w[0]-p.x,w[1]-p.z)>13||Math.abs(w[2]-p.y)>12)continue;const go=()=>{if(F.fire<FR.FT-.5){F.fire=FR.FT;F.fw=0;tone(240,0,.4,'sawtooth',.03,1.8);burst(w[0],w[2]+12,w[1],[1,.6,.2],20,45,1.5,0);if(!F.tipF){F.tipF=1;toast('Your weapon burns! Melt ice pillars and glowing walls, quick!',2.6);}}};if(struck(w[0],w[1],w[2]))go();else if(F.fire<FR.FT-5)out={t:'Set your weapon on fire',f:go};break;}
 // sled
 if(!G.ride){const c=F.sl;if(c.ret>0){c.ret-=d;if(c.ret<=0){const s0=SAMP[c.a];Object.assign(c,{x:s0.x*BS,z:s0.z*BS,y:s0.h*BS});Object.assign(c.I,{x:c.x,y:c.y,z:c.z,ry:c.ry,tilt:0,roll:0,ride:0});}}
  else if(Math.hypot(p.x-c.x,p.z-c.z)<13&&Math.abs(p.y-c.y)<9)out={t:'Ride the sled',f:()=>{G.ride={sled:1,i:c.a,off:0,vo:0,y:c.y,vy:0,v:20,t:0,hits:0,gem0:G.gems,air:0};for(const o of F.ob){o.i=o.i0;o.hitAt=0;o.I.s=o.k==='man'?.7:1;}p.atk=null;p.swim=false;toast('Steer, and jump over logs and crevasses!',2.6);tone(330,0,.15,'square',.04);tone(494,.14,.25,'square',.04);}};}
 FR.puzzles(d,struck,o=>{out=o;});FR.fireIce(d,struck,o=>{out=out||o;});
 // icicles break off the frozen falls while you climb
 if(k==='falls'&&p.y<16*BS-2){F.ic-=d;if(F.ic<=0){F.ic=1.5+Math.random();const x=p.x+p.vx*.5+(Math.random()-.5)*10,z=p.z+p.vz*.4,y=groundAt(x,z,LH*BS);if(y>0){G.haz.push({k:'ice',x,z,y,t:0,T:1.05});tone(1700,0,.12,'triangle',.03,.6);}}}
 // frost jets in the fortress yard
 if(k==='fort'||F.hall){const T=3.4,u=G.time%T;FR.jets.forEach(([x,z],i)=>{const ph=(u+i*.72)%T;if(ph<d){const wx=(x+.5)*BS,wz=(z+.5)*BS;if(Math.hypot(wx-p.x,wz-p.z)<120)G.haz.push({k:'ispk',x:wx,z:wz,y:18*BS,t:0,T:.9});}});}
 FR.avalanche(d,k,s);
 // cage in the ice: only fire helps (handled by the melting wall); howl of the pack
 F.wolfT=Math.max(0,F.wolfT-d);return out;};
FR.puzzles=(d,struck,say)=>{const F=G.fr,p=G.p,y=FR.R1.y*BS,near=(r)=>p.x>(r.x0-3)*BS&&p.x<(r.x1+4)*BS&&p.z>(r.z0-3)*BS&&p.z<(r.z1+4)*BS&&Math.abs(p.y-y)<30;
 if(near(FR.R1)){if(!F.tip1&&!F.s1){F.tip1=1;toast('Push the ice blocks onto the two glowing plates!',3.4);}
  const f=[-Math.sin(cam.yaw),-Math.cos(cam.yaw)],rt=[-f[1],f[0]],wx=f[0]*IN.my+rt[0]*IN.mx,wz=f[1]*IN.my+rt[1]*IN.mx;
  const free=(gx,gz,me)=>gx>=0&&gz>=0&&gx<8&&gz<7&&!FR.S1.rock.some(q=>q[0]===gx&&q[1]===gz)&&!F.bl.some(b=>b!==me&&(b.mv?b.mv.gx===gx&&b.mv.gz===gz:b.gx===gx&&b.gz===gz));
  const shove=(b,dx,dz)=>{let gx=b.gx,gz=b.gz;while(free(gx+dx,gz+dz,b)){gx+=dx;gz+=dz;}if(gx===b.gx&&gz===b.gz){tone(140,0,.08,'square',.04);burst(b.x+dx*6,y+4,b.z+dz*6,[.8,.95,1],5,20,1);return;}b.mv={gx,gz,dx,dz};tone(500,0,.5,'triangle',.03,.5);};
  for(const b of F.bl){if(b.mv){const m=b.mv,[tx,tz]=FR.g2w(FR.R1,m.gx,m.gz),st=Math.min(95*d,Math.abs(tx-b.x)+Math.abs(tz-b.z));b.x+=m.dx*st;b.z+=m.dz*st;Object.assign(b.I,{x:b.x,z:b.z});FR.setBox(b,5.6);if(Math.random()<d*40)burst(b.x-m.dx*6,y+1,b.z-m.dz*6,[.9,.97,1],2,18,1,40);
     if(LF.dynHit(p,2.3,10)===b.box){p.x+=m.dx*st;p.z+=m.dz*st;if(hits(p,2.3,10))LF.unstick();}
     if(Math.abs(tx-b.x)+Math.abs(tz-b.z)<.05){b.x=tx;b.z=tz;b.gx=m.gx;b.gz=m.gz;b.mv=null;FR.setBox(b,5.6);shake(.5);sfx('thud');const on=FR.S1.so.some(q=>q[0]===b.gx&&q[1]===b.gz);burst(b.x+m.dx*5,y+3,b.z+m.dz*5,on?[1,.9,.5]:[.8,.95,1],on?26:10,45,1.4);if(on)tone(784,0,.3,'triangle',.05);
      if(!F.s1&&FR.S1.so.every(q=>F.bl.some(c=>c.gx===q[0]&&c.gz===q[1]&&!c.mv))){F.s1=1;sfx('fanfare');shake(.8);LF.say('Both plates sink. The great cave gate opens!',2.6);LF.openDoor(LF.door('g_cave'));}}continue;}
   const dx=b.x-p.x,dz=b.z-p.z,ax=Math.abs(dx),az=Math.abs(dz);b.I.on=FR.S1.so.some(q=>q[0]===b.gx&&q[1]===b.gz)?1:0;if(F.s1||Math.abs(p.y-y)>5)continue;
   const dir=ax>az?[Math.sign(dx),0]:[0,Math.sign(dz)],lat=ax>az?az:ax,lng=ax>az?ax:az;
   if(lng<9.4&&lat<5.5&&p.ground&&wx*dir[0]+wz*dir[1]>.6){b.push+=d;if(b.push>.16){b.push=0;shove(b,...dir);}}else{b.push=0;if(lng<17&&lat<7&&struck(b.x,b.z,y))shove(b,...dir);}}
  const B=F.bell;if(!F.s1&&Math.hypot(p.x-B.x,p.z-B.z)<12){const go=()=>{tone(1046,0,.7,'triangle',.06);tone(1318,.05,.6,'triangle',.04);B.I.ring=1;FR.resetBlocks();};say({t:'Ring the bell to reset the blocks',f:go});}F.bell.I.ring=Math.max(0,(F.bell.I.ring||0)-d);}
 if(near(FR.R2)){if(!F.tip2&&!F.s2){F.tip2=1;toast('Turn the mirrors: lead the light to the crystal!',3);}
  for(const m of F.mi){m.rot+=(m.o-m.rot)*Math.min(1,d*9);m.I.rot=m.rot;if(F.s2)continue;const dist=Math.hypot(p.x-m.x,p.z-m.z),go=()=>{m.o=1-m.o;tone(m.o?620:520,0,.12,'triangle',.05);burst(m.x,m.y+8,m.z,[1,.95,.7],8,24,1.1);FR.trace();};if(dist<12&&struck(m.x,m.z,m.y))go();else if(dist<11)say({t:'Turn the mirror',f:go});}}
 for(const m of F.mi)m.I.rot=m.rot;for(const B of F.beams)if(B.s>0&&G.pt.length<210&&near(FR.R2)&&Math.random()<d*3){const q=Math.random()*B.len;G.pt.push({x:B.x+Math.sin(B.ry)*q,y:B.y,z:B.z+Math.cos(B.ry)*q,vx:0,vy:5,vz:0,life:.8,max:.8,c:[1,.96,.75],s:.6,g:0});}};
/* avalanches: a warning rumble, then a wall of snow rolls down the slope; only the lee of a rock is safe */
FR.avalanche=(d,k,s)=>{const F=G.fr,p=G.p,on=k==='aval';let A=F.av;
 if(!A){for(const w of F.wave)w.s=0;if(!on){F.avT=Math.max(F.avT,2.5);return;}F.avT-=d;if(F.avT<=0){let a=SAMP.findIndex(q=>q.kind==='aval'),b=a;while(SAMP[b+1].kind==='aval')b++;F.av={a,b,i:b+6,t:0,hit:0};toast(F.tipA?'Avalanche!':'Avalanche! Hide behind a rock!',2.2);F.tipA=1;sfx('rumble');tone(55,0,2.4,'sawtooth',.05,1.3);}return;}
 A.t+=d;shake(A.t<1.9?.35:.55);if(A.t<1.9){if(G.pt.length<215)for(let q=0;q<2;q++){const e=SAMP[A.b],o=(Math.random()-.5)*14;G.pt.push({x:(e.x+o)*BS,y:e.h*BS+6,z:e.z*BS,vx:(Math.random()-.5)*30,vy:30+Math.random()*30,vz:-20,life:.8,max:.8,c:[1,1,1],s:3,g:50});}return;}
 A.i-=30*4*d;const e=SAMP[clamp(Math.floor(A.i),A.a,A.b)],L=Math.hypot(e.tx,e.tz)||1,ux=e.tx/L,uz=e.tz/L;
 F.wave.forEach((w,n)=>{const o=(n-3)*3.1,x=(e.x-uz*o)*BS,z=(e.z+ux*o)*BS;Object.assign(w,{x:x-ux*Math.abs(n-3)*2,z:z-uz*Math.abs(n-3)*2,y:e.h*BS-1+Math.sin(A.t*14+n*2)*2.2,ry:Math.atan2(-ux,-uz)+[-.5,.35,-.2,.45,-.4,.2,.55][n],s:A.i<A.a-6?0:.95+Math.sin(A.t*11+n*1.7)*.07});if(G.pt.length<225&&Math.random()<.5)G.pt.push({x:x+(Math.random()-.5)*14,y:w.y+12+Math.random()*8,z,vx:-ux*90+(Math.random()-.5)*30,vy:20+Math.random()*40,vz:-uz*90,life:.6,max:.6,c:[1,1,1],s:2.6,g:70});});
 if(on&&!A.hit){const along=(p.x/BS-e.x)*ux+(p.z/BS-e.z)*uz;if(along>-1.5){A.hit=1;let safe=false;for(let r=1;r<=4&&!safe;r+=.5)if(solidAt(p.x+ux*r*BS,p.y+9.5,p.z+uz*r*BS))safe=true;
   if(safe){toast('Safe behind the rock!',1.2);tone(660,0,.15,'triangle',.05);}else if(p.y<e.h*BS+18){p.inv=0;hurt(1,p.x+ux*10,p.z+uz*10);coldAdd(.35);p.vx=-ux*150;p.vz=-uz*150;p.vy=46;p.ground=false;burst(p.x,p.y+5,p.z,[1,1,1],40,80,2.2);}}}
 if(A.i<A.a-8){F.av=null;F.avT=7+Math.random()*2;}};

/* sled ride */
FR.ride=d=>{const R=G.ride,p=G.p,F=G.fr,c=F.sl;R.t+=d;const i=clamp(Math.floor(R.i),0,SAMP.length-2),f=R.i-i,a=SAMP[i],b=SAMP[i+1],L=Math.hypot(b.x-a.x,b.z-a.z)||.25;
 // heading looks a little ahead, so corners feel smooth
 const q=SAMP[Math.min(i+7,SAMP.length-1)],w=SAMP[Math.max(0,i-5)],hl=Math.hypot(q.x-w.x,q.z-w.z)||1,hx2=(q.x-w.x)/hl,hz=(q.z-w.z)/hl,rx=-hz,rz=hx2;
 const fw=[-Math.sin(cam.yaw),-Math.cos(cam.yaw)],rt=[-fw[1],fw[0]],wx=fw[0]*IN.my+rt[0]*IN.mx,wz=fw[1]*IN.my+rt[1]*IN.mx,st=clamp(wx*rx+wz*rz,-1,1),go=wx*hx2+wz*hz;
 const vm=go<-.5?58:go>.5?112:92,gap=FR.gap(a),gy=(a.h+(b.h-a.h)*f)*BS,ground=!gap&&R.y<=gy+.4;
 R.v+=(vm-R.v)*Math.min(1,d*(R.v<vm?1.1:2));R.vo+=(st*(ground?44:22)/BS-R.vo)*Math.min(1,d*(ground?7:2.5));R.off+=R.vo*d;const lim=a.r-1.1;if(Math.abs(R.off)>lim){R.off=Math.sign(R.off)*lim;R.vo*=-.3;R.v*=1-d*1.2;if(Math.random()<d*30)burst(p.x,p.y,p.z,[1,1,1],3,30,1.4,60);}
 R.i+=R.v*d/(L*BS);
 if(ground&&R.vy<=0){R.y=gy;R.vy=0;if(R.air>.25){shake(.5);sfx('thud');burst(p.x,gy+1,p.z,[1,1,1],16,45,1.5,60);}R.air=0;if(IN.jumpP){R.vy=54;R.y+=.5;tone(330,0,.14,'square',.03,1.8);}}else{R.vy-=165*d;R.y+=R.vy*d;R.air+=d;if(!gap&&R.y<gy&&R.y>gy-9){R.y=gy;}}
 const px=(a.x+(b.x-a.x)*f+rx*R.off)*BS,pz=(a.z+(b.z-a.z)*f+rz*R.off)*BS,ry=Math.atan2(hx2,hz),tilt=ground?clamp((a.th||0)*1.6,-.5,.5):clamp(R.vy/140,-.45,.45);
 Object.assign(c.I,{x:px,y:R.y,z:pz,ry,ride:1,tilt,roll:-R.vo*.05,stf:st});Object.assign(p,{x:px,y:R.y+3.2,z:pz,ry,vx:hx2*R.v,vz:hz*R.v,vy:0,ground:true,hs:30});p.inv-=d;Object.assign(G.pI,{x:p.x,y:p.y,z:p.z,ry});
 if(ground&&G.pt.length<225)for(const sd of [-1,1])if(Math.random()<d*40)G.pt.push({x:px+rx*sd*4-hx2*7,y:R.y+.6,z:pz+rz*sd*4-hz*7,vx:rx*sd*(12+Math.abs(R.vo)*8)-hx2*20,vy:14+Math.random()*18,vz:rz*sd*(12+Math.abs(R.vo)*8)-hz*20,life:.5,max:.5,c:[1,1,1],s:1.4,g:70});
 const end=(vy=0)=>{G.ride=null;c.I.ride=0;p.vy=vy;p.ground=false;c.ret=3.5;c.I.tilt=c.I.roll=0;c.x=px;c.z=pz;};
 for(const o of F.ob){if(o.hitAt&&R.t-o.hitAt<1.5&&R.t>=o.hitAt)continue;if(Math.abs(o.i-R.i)>(o.k==='log'?3:5)||Math.abs(o.off-R.off)>o.w)continue;const hgt=R.y-gy;
  if(o.k==='ramp'){if(hgt<4){o.hitAt=R.t;R.vy=72;R.y+=1;R.v=Math.max(R.v,104);tone(440,0,.25,'square',.035,1.9);if(!F.tipR){F.tipR=1;toast('Woohoo!',.9);}}continue;}
  if(hgt<(o.k==='log'?4.5:9)){o.hitAt=R.t;R.v*=.38;R.hits++;shake(1);sfx('thud');burst(o.x,R.y+4,o.z,o.k==='log'?[.6,.4,.25]:[.9,.95,1],22,60,1.6,90);const fa=G.falls;G.ride=null;p.inv=0;hurt(1,p.x+hx2*5,p.z+hz*5);if(G.falls!==fa){c.ret=.1;c.I.ride=0;return;}G.ride=R;p.atk=null;if(o.k!=='rock'){o.i=-99;o.I.s=0;}}}
 if(gap&&R.y<gy-10){end(-30);toast('Into the crevasse! Jump next time.',1.8);return;}
 if(R.i>=c.b){end(38);p.y+=2;p.vx=hx2*60;p.vz=hz*60;const g=G.gems-R.gem0;toast(R.hits?'What a ride! '+R.t.toFixed(1)+' s':'Perfect run! '+R.t.toFixed(1)+' s',2.4);if(!R.hits)for(let q2=0;q2<8;q2++){addPk('gem',p.x+(Math.random()-.5)*20,p.y+4,p.z+(Math.random()-.5)*20);}}};

/* ---------- models ---------- */
FR.modelsG=function*(){
 const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}},
  seg=(v,a,b,r0,r1,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.ceil(L*1.5);for(let i=0;i<=n;i++){const t=i/n,r=r0+(r1-r0)*t;el(v,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,r,r,r,f);}},
  SNOW=(x,y,z)=>{const h=hx(x+70,y,z+70)%100;return h<10?'#ffffff':h<30?'#dce8f6':'#eef5ff';},
  ICE=(x,y,z)=>{const h=hx(x+50,y,z+50)%100;return Math.abs(Math.sin(x*.5+y*.8+z*.3))<.1?'#dff8ff':h<35?'#8fd2f4':h<75?'#7cc4ec':'#a4def8';},
  P=(n,v,piv,par=-1,o={})=>part(n,v,piv,par,o),PR=(id,name,h,parts,x={})=>reg(id,model(name,x.kind||'frost',h,parts,Object.assign({cat:'Props'},x)));yield;
 /* ----- ice wolf: lean and long-legged, half frozen: black frostbitten flesh, a flank open to the ribs, ice growing out of its back ----- */
 {const nz=(x,y,z)=>Math.sin(x*.62+z*.41+1.3)+Math.sin(y*.55-z*.33+x*.2),I1='#bff3ff',I2='#8adcf8',DK='#141a2b',
   FU=(x,y,z)=>{const h=hx(x+30,y,z+30)%100,n=nz(x,y,z);if(n>1.25)return h<60?DK:'#22304c';if(n>1.02)return h<45?'#6fd4f2':'#3d5a86';return y>14?(h<45?'#48597d':h<80?'#556a92':'#3c4b6c'):y>11?(h<50?'#7186ac':'#869bbf'):h<35?'#dfe9f7':h<75?'#b9c9e0':'#f6faff';},
   ice=(v,x,y,z)=>put(v,x,y,z,hx(x,y,z)%3?'#9fe2fa':'#e4faff');
  const b=V(-9,3,-9,9,28,14),hp=V(-7,3,-17,7,24,0),nk=V(-7,8,3,7,28,16),hd=V(-7,10,8,7,30,27),jw=V(-4,12,11,4,21,25),t1=V(-4,8,-24,4,22,-10),t2=V(-5,6,-36,5,24,-18);
  el(b,0,14,5.5,4,5.2,5.6,(x,y,z)=>put(b,x,y,z,FU(x,y,z)));el(b,0,14.6,-2,3,3.6,6,(x,y,z)=>put(b,x,y,z,FU(x,y,z)));
  // open flank: dark hole, pale ribs, a cold glow behind them
  for(let z=-1;z<=6;z++)for(let y=11;y<=16;y++){let x=8;while(x>1&&!get(b,x,y,z))x--;if(x<=1)continue;put(b,x,y,z,null);put(b,x-1,y,z,(z+20)%3===0?'#dbe6f2':y<13&&z>0&&z<5?'#58d8f4':'#0c1120',(z+20)%3!==0&&y<13&&z>0&&z<5?1:0);if((z+20)%3===0&&y>11)put(b,x,y,z,'#eef4fa');}
  // ice breaking out of the back and the left shoulder, icicles under the belly
  for(const [x,z,L,dx,dz] of [[0,8,5.5,-.12,-.5],[-1,5,7.5,-.2,-.7],[1,2,6,.2,-.8],[0,-1,5,-.1,-.8],[0,-4,3.6,.1,-.8]])xtalV(b,x,17.5,z,L,1.3,dx,1,dz,L>5?I1:I2);
  for(const [y,z,L] of [[17,6,6],[15,8,4.5],[16,3,4.5]])xtalV(b,-3.5,y,z,L,1.3,-1,.8,-.35,I2);
  for(const [x,z,L] of [[-1,-3,3],[1,0,4],[-1,3,3],[2,6,3]])for(let k=0;k<L;k++)put(b,x,(z<1?10.6:8.6)-k,z,k>L-2?'#ffffff':I2);
  el(hp,0,14,-9,3.6,4.3,5.2,(x,y,z)=>put(hp,x,y,z,FU(x,y,z)));seg(hp,[0,14.4,-3],[0,14.2,-8],2.8,3.4,(x,y,z)=>put(hp,x,y,z,FU(x,y,z)));for(const [x,z,L] of [[0,-7,4],[1,-10,3.2]])xtalV(hp,x,17.4,z,L,1.1,.1,1,-.8,I2);
  // neck with a frozen mane: rows of spiky tufts swept back
  seg(nk,[0,15.5,7],[0,19.5,12],3.9,3,(x,y,z)=>put(nk,x,y,z,FU(x,y-3,z)));
  for(let r=0;r<4;r++)for(let i=0;i<9;i++){const a=(i-4)*.42+(r%2)*.2,R=4.4-r*.25,x=Math.sin(a)*R,y=15.5+r*1.3+Math.cos(a)*R*.9,z=6.5+r*1.6,L=3+hx(i,r)%3;for(let k=0;k<L;k++)put(nk,x*(1+k*.1),y+k*.35,z-k,k>L-2?'#ffffff':k>L-3?I1:hx(i,k,r)%2?'#93a9cc':'#5d7299');}
  for(let i=-2;i<=2;i++)for(let k=0;k<4-Math.abs(i);k++)put(nk,i,12-k,10,k>1?'#ffffff':'#cfdcec');
  // skull: long snout, sunken cheeks, one eye frozen over, one torn ear
  el(hd,0,20.5,13.5,3.6,3.5,3.8,(x,y,z)=>put(hd,x,y,z,y>21?'#48597d':FU(x,y-6,z)));
  box(hd,-2,19,16,2,21,18,(x,y,z)=>y>20?'#556a92':FU(x,y-8,z));box(hd,-1,19,19,1,21,23,(x,y,z)=>y>20?(z%2?'#6b80a8':'#556a92'):'#dfe9f7');box(hd,-1,20,24,1,21,24,'#0c1120');box(hd,-1,22,16,1,22,19,'#3c4b6c');
  box(hd,-2,18,14,2,18,16,'#2a1626');box(hd,-1,18,17,1,18,22,'#5a2036');
  for(const sx of [-1,1]){for(const [z,L] of [[23,3],[21,2],[19,2],[17,1]])for(let k=0;k<L;k++)put(hd,sx,18-k,z,k>1?'#ffffff':'#eef4fa');put(hd,sx*2,18,18,'#eef4fa');
   for(let k=0;k<(sx<0?6:3);k++)for(let w=0;w<=(k<2?2:k<4?1:0);w++){const x=sx*(1.6+w+k*.12),y=23+k*.75,z=12-k*.8;put(hd,x,y,z,k>4?I1:'#3c4b6c');put(hd,x,y,z-1,'#48597d');}
   put(hd,sx*3,20,15,DK);put(hd,sx*3,19,15,DK);put(hd,sx*2,22,16,DK);}
  for(const [x,y,z,c] of [[-3,21,16,'#e8ffff'],[-3,21,17,'#7af6ff'],[-3,22,16,'#7af6ff'],[-2,22,17,'#e8ffff'],[-2,22,18,'#38b8dc'],[-4,21,15,'#38b8dc']])put(hd,x,y,z,c,1);for(const [x,y,z] of [[3,21,16],[2,21,17],[3,22,15],[3,20,16],[2,22,17],[3,21,15]])ice(hd,x,y,z);xtalV(hd,2.5,22,14,4.5,1,.5,1,-.5,I1);
  // the lower jaw starts inside the skull and carries a dark throat, so there is never a gap
  box(jw,-1,18,13,1,20,16,'#3a1226');box(jw,-2,18,12,2,19,14,(x,y,z)=>FU(x,y-6,z));
  box(jw,-2,16,12,2,18,15,(x,y,z)=>FU(x,y-6,z));box(jw,-1,16,16,1,17,22,(x,y,z)=>y===17?'#7a2a44':'#b9c9e0');for(const sx of [-1,1])for(const z of [22,20,18])put(jw,sx,18,z,'#ffffff');for(const [x,z,L] of [[0,21,3],[-1,18,4],[1,16,3]])for(let k=0;k<L;k++)put(jw,x,15-k,z,k>L-2?'#ffffff':I2);
  // tail in two pieces, the end a frozen brush
  for(let i=0;i<=10;i++){const t=i/10;el(t1,0,15-t*2,-12-t*8,1.2+t*.9,1.2+t*.9,1.4,(x,y,z)=>put(t1,x,y,z,FU(x,y-1,z)));}
  for(let i=0;i<=12;i++){const t=i/12,r=2.2*Math.sin((t*.8+.18)*PI);el(t2,0,13+t*1.5,-19.5-t*10,r,r,1.5,(x,y,z)=>put(t2,x,y,z,t>.7?'#f6faff':FU(x,y,z)));}xtalV(t2,0,14.5,-28,5,1.4,0,.15,-1,I1);
  const up=(sx,bk)=>{const v=V(sx<0?-7:0,3,bk?-14:1,sx<0?0:7,18,bk?-2:10);if(bk)seg(v,[sx*2.9,14,-9.5],[sx*3.2,8.6,-6.6],3,1.7,(x,y,z)=>put(v,x,y,z,FU(x,y,z)));else seg(v,[sx*3.1,13.5,6],[sx*3.3,7,4.6],2.6,1.5,(x,y,z)=>put(v,x,y,z,FU(x,y,z)));return v;},
   lo=(sx,bk)=>{const v=V(sx<0?-7:0,-1,bk?-15:0,sx<0?0:7,11,bk?-2:10),C=(x,y,z)=>y<3&&hx(x,y,z)%2?I1:y<5?(hx(x,y,z)%3?'#1c2540':'#2c3b5c'):FU(x,y,z);
    if(bk){seg(v,[sx*3.2,8.6,-6.6],[sx*3.3,5,-10.2],1.5,1.1,(x,y,z)=>put(v,x,y,z,C(x,y,z)));seg(v,[sx*3.3,5,-10.2],[sx*3.3,1,-8.6],1.1,1,(x,y,z)=>put(v,x,y,z,C(x,y,z)));}else seg(v,[sx*3.3,7,4.6],[sx*3.3,1,5],1.4,1,(x,y,z)=>put(v,x,y,z,C(x,y,z)));
    const z=bk?-9:5;box(v,sx*3.3-1,0,z,sx*3.3+1,1,z+2,(x,y,q)=>y?'#2c3b5c':'#1c2540');for(const q of [-1,0,1])put(v,sx*3.3+q,0,z+3,'#ffffff');return v;};
  PR('wolf','Ice wolf',26,[P('body',b,[0,14,1],-1,{noise:.03}),P('hip',hp,[0,15,-3],0,{noise:.03}),P('neck',nk,[0,15.5,7],0,{noise:.03}),P('head',hd,[0,19.5,12.5],2,{noise:.02}),P('jaw',jw,[0,18.5,13],3,{noise:.02}),P('tail',t1,[0,15,-12],1,{noise:.03}),P('tail2',t2,[0,13,-20],5,{noise:.03}),
   P('fl',up(-1),[-3.1,13.5,6],0,{noise:.03}),P('fl2',lo(-1),[-3.3,7,4.6],7,{noise:.03}),P('fr',up(1),[3.1,13.5,6],0,{noise:.03}),P('fr2',lo(1),[3.3,7,4.6],9,{noise:.03}),
   P('bl',up(-1,1),[-2.9,14,-9.5],1,{noise:.03}),P('bl2',lo(-1,1),[-3.2,8.6,-6.6],11,{noise:.03}),P('br',up(1,1),[2.9,14,-9.5],1,{noise:.03}),P('br2',lo(1,1),[3.2,8.6,-6.6],13,{noise:.03})],
   {kind:'wolf',cat:'Enemies',info:'Frostbite Peaks · half frozen and still hunting: the pack circles you and one wolf after another leaps',anims:['Idle','Move','Stalk','Crouch','Leap','Land','Howl','Hurt'],lights:[[-3,21,17,'#7af6ff',8,3],[3,13,3,'#58d8f4',9,0]]});}yield;
 /* ----- frost warlock: horned helmet, heavy black ice armour, torn robes that end in mist, a claw staff and shards that float round him ----- */
 {const I1='#bff3ff',I2='#8adcf8',GL='#7af6ff',ST=(x,y,z)=>{const h=hx(x+40,y,z+40)%100;return h<8?'#6fd4f2':h<34?'#1b2338':h<78?'#26314c':'#34435f';},RB=(x,y,z)=>{const h=hx(x+21,y>>1,z+21)%100;return h<40?'#121829':h<80?'#182038':'#232e4e';},
   TR=(x,y,z)=>hx(x,y,z)%4?'#7d93b8':'#b9cbe4';
  const b=V(-12,2,-10,12,34,11),hd=V(-20,28,-12,20,60,12),aL=V(-22,6,-10,-2,46,12),aR=V(2,6,-10,22,46,12),st=V(2,-4,-4,24,62,18),cp=V(-13,-2,-16,13,34,-3),co=V(-4,20,4,4,30,11);
  // waist and armoured chest: broad above, narrow below
  for(let y=13;y<=33;y++){const t=(y-13)/20,rx=5.2+Math.min(1,t*1.7)*5-(y>30?(y-30)*1.2:0),rz=4.2+Math.min(1,t*1.6)*2.6-(y>30?(y-30)*.7:0);for(let x=-12;x<=12;x++)for(let z=-10;z<=10;z++){const q=Math.abs(x/rx)**2.6+Math.abs(z/rz)**2.6;if(q>1||q<.45)continue;const ed=y===19||y===20&&Math.abs(x)>4,pl=y>20;put(b,x,y,z,ed?TR(x,y,z):pl?ST(x,y,z):(y%3===0?'#34435f':ST(x,y,z)));}}
  // chest plate with ridges, a cracked rune heart
  for(let y=21;y<=31;y++)for(const sx of [-1,1])for(let k=1;k<=8;k++){const z=7.4-k*k*.055-(y>28?(y-28)*.6:0);if(k<3+(31-y)*.0+Math.abs(y-26)*.1&&y>22&&y<30)continue;put(b,sx*k-(sx<0?0:0),y,z,(k===8||y===21)?TR(k,y,1):ST(k,y,sx));}
  for(let y=22;y<=30;y++){const w=4-Math.abs(y-26);for(let x=-w;x<=w;x++){put(co,x,y,7,Math.abs(x)===w?'#dff8ff':'#5ae0fa',1);if(Math.abs(x)<w-1)put(co,x,y,8,'#ffffff',1);}}
  for(const [x,y,dx,dy] of [[-4,27,-1,.6],[4,28,1,.5],[4,24,1,-.7],[-4,24,-1,-.5]])for(let k=0;k<4;k++)put(co,x+dx*k*.0+(dx>0?0:0),y+dy*k*0,7,GL,1);
  // belt of skull and chains, plate skirt
  for(let a=0;a<48;a++){const an=a/48*6.283;for(let y=11;y<=13;y++)put(b,Math.cos(an)*6,y,Math.sin(an)*5,y===12?'#7d93b8':'#1b2338');}box(b,-2,10,5,2,14,7,'#cfdcec');put(b,-1,12,7,GL,1);put(b,1,12,7,GL,1);box(b,-1,10,7,1,10,7,'#1b2338');
  for(const [an,L] of [[.25,8],[-.25,8],[1.05,7],[-1.05,7],[2.2,7],[-2.2,7]])for(let k=0;k<L;k++)for(let w=-2;w<=2;w++){const R=6.2+k*.32,q=an+w*.15;if(k===L-1&&Math.abs(w)===2)continue;put(b,Math.sin(q)*R,10-k,Math.cos(q)*R*.86,k===L-1||Math.abs(w)===2?TR(w,k,3):ST(w+20,k,5));}
  // gorget and helmet: flat face plate, a T-slit full of cold light, a crown of ice
  for(let a=0;a<44;a++){const an=a/44*6.283;for(let k=0;k<4;k++)put(b,Math.cos(an)*(6.6-k*.3),30+k,Math.sin(an)*(5.6-k*.3),k===3?TR(a,k,0):ST(a,k,0));}
  for(let y=33;y<=45;y++)for(let x=-6;x<=5;x++)for(let z=-5;z<=5;z++){const X=x+.5,rx=y<36?4.4+(y-33)*.45:y>42?6-(y-42)*1.3:6,rz=y<36?4.4:y>42?5.6-(y-42)*1.1:5.6,q=Math.abs(X/rx)**3+Math.abs(z/rz)**3;if(q>1||q<.3)continue;put(hd,x,y,z,y===42||(Math.abs(X)<1&&z>3&&y>41)?TR(x,y,z):ST(x,y,z));}
  box(hd,-5,38,3,4,40,4,'#05080f');box(hd,-1,34,3,0,39,4,'#05080f');for(let x=-5;x<=4;x++)for(let y=38;y<=40;y++)put(hd,x,y,5,null);for(let y=34;y<=37;y++)for(const x of [-1,0])put(hd,x,y,5,null);
  for(const sx of [-1,1]){const x0=sx<0?-1:0;for(const [k,y,c] of [[2,39,GL],[3,39,'#e8ffff'],[4,40,GL],[3,38,'#38b8dc'],[4,39,GL]])put(hd,x0+sx*(k-1),y,4,c,1);for(let k=0;k<5;k++)put(hd,x0+sx*k,41+(k>2?1:0),6,'#34435f');for(let y=33;y<=37;y++)put(hd,x0+sx*2,y,6-(y<35?1:0),'#7d93b8');for(let k=0;k<5;k++)put(hd,x0+sx*(1+k*.3),33-k,5-(k>2?1:0),k>3?'#ffffff':I2);}
  // two great horns: out, back and up, ringed, with ice tips
  for(const sx of [-1,1])for(let i=0;i<=40;i++){const t=i/40,x=sx*(5.5+Math.sin(t*2.3)*9.5),y=41+t*t*15-Math.sin(t*3)*1.6,z=1-Math.sin(t*2.6)*5+t*4,r=2.5*(1-t*.8);el(hd,x,y,z,r,r,r,(a,c,d)=>put(hd,a,c,d,t>.82?(hx(a,c,d)%2?'#ffffff':I1):i%7<2?'#59698c':hx(a,c,d)%3?'#2c3650':'#3d4a69',t>.9?1:0));}
  for(const [x,z,L] of [[0,3,7],[-3,2,5],[3,2,5],[-5,-1,3.6],[5,-1,3.6]])xtalV(hd,x,44,z,L,1.2,x*.05,1,-.12,L>6?I1:I2);
  // shoulders like ice cliffs, plated arms, clawed gauntlets
  for(const [v,sx] of [[aL,-1],[aR,1]]){el(v,sx*11,31,0,6.6,5.4,6.6,(x,y,z,q)=>{if(y<29&&q<.6||q<.3)return;put(v,x,y,z,y===28||y===29?TR(x,y,z):ST(x,y,z));});
   for(const [dx,z,L,lean] of [[10,0,10,.55],[13,-2,8,.9],[13,3,7,.9],[8,-3,6.5,.2],[15,0,5.5,1.4]])xtalV(v,sx*dx,34-(dx>12?1:0),z,L,1.7,sx*lean,1,-.1,L>7?I1:I2);
   seg(v,[sx*11,29,0],[sx*12,21,2],3,2.6,(x,y,z)=>put(v,x,y,z,ST(x,y,z)));el(v,sx*12,21,2,3.4,2,3.4,(x,y,z)=>put(v,x,y,z,TR(x,y,z)));seg(v,[sx*12,20,2],[sx*11.5,14,7],2.7,3.1,(x,y,z)=>put(v,x,y,z,hx(x,y>>1,z)%5===0?'#7d93b8':ST(x,y,z)));xtalV(v,sx*14,18,3,5,1,sx,.5,-.3,I2);
   el(v,sx*11.5,13,8,2.3,2.2,2.3,(x,y,z)=>put(v,x,y,z,'#26314c'));if(sx<0)for(const [dx,dy,dz] of [[-2,-1,2],[0,-2,2],[2,-1,2],[2,1,1]])for(let k=0;k<4;k++)put(v,sx*11.5+dx+(k>1?-Math.sign(dx)*.6:0),13+dy-k,8+dz+(k<2?k:1),k>1?'#dff8ff':'#34435f');}
  // staff: black iron, a claw that grips a jagged crystal, a spike below
  for(let y=-1;y<=46;y++){const t=y%8===0;box(st,11,y,8,12,y,9,t?'#7d93b8':hx(y,3)%3?'#1b2338':'#2c3650');if(t){put(st,10,y,8,'#7d93b8');put(st,13,y,9,'#7d93b8');}}for(let k=0;k<3;k++)put(st,11,-2-k*.7,8,k?'#ffffff':I2);
  for(let a=0;a<4;a++){const an=a*PI/2+.78,cx=Math.cos(an),cz=Math.sin(an);for(let k=0;k<=12;k++){const t=k/12,R=1+Math.sin(t*PI*.86)*4.6;el(st,11.5+cx*R,45+k*1.05,8.5+cz*R,1-t*.3,.9,1-t*.3,(x,y,z)=>put(st,x,y,z,k>10?'#dff8ff':'#2c3650'));}}
  xtalV(st,11.5,45,8.5,13,2.8,0,1,0,I1);xtalV(st,12.4,47,8.5,7,1.5,.45,1,.1,I2);xtalV(st,10.6,47,9,7,1.5,-.4,1,.3,I2);
  // long torn cape, and robe strips that fade into frost
  for(let y=0;y<=32;y++)for(let x=-12;x<=12;x++){const w=8+(32-y)*.13;if(Math.abs(x)>w)continue;const tear=y<10&&hx((x+20)>>1,7)%10>y;if(tear)continue;const z=-6-Math.sin((32-y)*.05)*5+Math.sin(x*.9)*.8;put(cp,x,y,z,y<4?I2:Math.sin(x*.9)>.5?'#232e4e':RB(x,y,1));if(y>29)put(cp,x,y,z+1,'#dfe9f7');if(y<8&&hx(x+20,y)%6===0)put(cp,x,y,z-1,I1);}
  const strips=[];for(let i=0;i<8;i++){const an=i/8*6.283+.39,sx=Math.sin(an),sz=Math.cos(an),v=V(-14,-4,-14,14,13,14);for(let y=11;y>=-2;y--){const R=4.4+(11-y)*.34,w=y>4?2.4:y>0?1.6:.8;for(let q=-w;q<=w;q+=.5){const x=sx*R+sz*q,z=sz*R-sx*q;put(v,x,y,z,y<1?'#dff8ff':y<4?(hx(x+20,y,z+20)%2?I2:'#3d5a86'):RB(x,y,z),y<1?1:0);}}strips.push(P('r'+i,v,[sx*4.4,11,sz*4.4],0,{noise:.03}));}
  const shards=[];for(let i=0;i<6;i++){const v=V(-3,-8,-3,3,9,3),L=[7,5.5,8,5,6.5,5.5][i];xtalV(v,0,0,0,L,2,0,1,0,i%2?I2:I1);xtalV(v,0,0,0,L*.7,2,0,-1,0,i%2?I1:I2);shards.push(P('s'+i,v,[0,0,0],-1,{noise:0}));}
  PR('fmage','Frost warlock',60,[P('body',b,[0,14,0],-1,{noise:.03}),P('head',hd,[0,33,0],0,{noise:.02}),P('armL',aL,[-10,31,0],0,{noise:.02}),P('armR',aR,[10,31,0],0,{noise:.02}),P('staff',st,[11.5,13,8.5],3,{noise:.02}),P('cape',cp,[0,32,-6],0,{noise:.03}),P('core',co,[0,26,7],0,{noise:0}),...strips,...shards],
   {kind:'fmage',cat:'Enemies',info:'Frostbite Peaks · an armoured warlock who drifts towards you without hurry. His staff slams send ice spikes racing over the ground',anims:['Idle','March','Slam','Ring','Shards','Hurt'],lights:[[11.5,52,8.5,'#7af0ff',34,4],[0,39,6,'#7af6ff',12,1],[0,26,9,'#5ae0fa',16,6]]});}yield;
 /* ----- Jarl Brumtusk: a huge walrus chieftain with a horned helmet, bear-fur cloak and a frozen ship's anchor ----- */
 {const SK=(x,y,z,q)=>{const h=hx(x+40,y,z+40)%100;return Math.abs(Math.sin(y*.75+Math.sin(x*.4)*.9))<.13?'#6d4a42':h<20?'#a87a6a':h<65?'#97695b':'#8a5e52';},SK2='#c89a86',IR='#5a6880',IR2='#7a8aa4',GO='#ffc45a',I1='#bff3ff',FU=(x,y,z)=>{const h=hx(x,y,z+9)%100;return h<25?'#8c98ae':h<60?'#6f7b92':'#59647a';};
  const b=V(-20,0,-20,20,38,17),hd=V(-13,26,-6,13,58,19),fL=V(-28,0,-7,-9,32,14),fR=V(9,0,-7,28,32,14),tl=V(-14,-1,-36,14,12,-12),cp=V(-22,1,-25,22,40,4),an=V(10,-8,2,34,48,18),jw=V(-8,24,5,8,31,18);
  el(b,0,13,0,16,13.5,14,(x,y,z,q)=>put(b,x,y,z,z>8&&y<20&&Math.abs(x)<10?(y%4===0?'#b58672':SK2):SK(x,y,z,q)));el(b,0,26,1,12.5,10,11,(x,y,z,q)=>put(b,x,y,z,z>6&&Math.abs(x)<7&&y<30?(y%4===0?'#b58672':SK2):SK(x,y,z,q)));
  for(let a=0;a<120;a++){const w=a/120*6.283,rx=16.6,rz=14.6,x=Math.sin(w)*rx,z=Math.cos(w)*rz;for(let y=11;y<=14;y++)put(b,x*.99,y,z*.99,y===11||y===14?'#3e2a20':a%10===0?GO:'#5a3c2c');}el(b,0,12.5,14.4,3.6,3.6,1.6,(x,y,z,q)=>put(b,x,y,z,q>.6?GO:Math.hypot(x,y-12.5)<1.6?I1:'#d89a34',Math.hypot(x,y-12.5)<1.6?1:0));
  for(let k=0;k<34;k++){const t=k/34,x=-10+t*20,y=34-t*20;for(let w=-1;w<=1;w++){let z=16;while(z>0&&!get(b,x,y+w,z))z--;put(b,x,y+w,z,k%6===0&&w===0?GO:'#4a3226');}}
  el(hd,0,38,4,9,9,8.5,(x,y,z,q)=>put(hd,x,y,z,SK(x,y,z,q)));el(hd,0,34,11,7.5,4.6,5,(x,y,z,q)=>put(hd,x,y,z,(x+y*2)%5===0&&z>12?'#6d4a42':SK2));el(hd,0,37.5,15.4,2.4,1.6,1.6,(x,y,z)=>put(hd,x,y,z,'#2a1c22'));
  for(const sx of [-1,1]){for(let k=0;k<17;k++){const r=k>14?.6:k>8?1.1:1.6;el(hd,sx*(4.2+k*.12),32-k*.95-0,13+Math.sin(k/16*1.6)*2.2-k*.05,r,1,r,(x,y,z)=>{if(y>=26||1)put(hd,x,y,z,k>13?'#ffffff':k%5===4?'#d8c8a4':'#f2e6c8');});}
   for(const [dy,L] of [[0,8],[-2,7],[2,6]])for(let k=0;k<L;k++)put(hd,sx*(6+k*.9),34+dy-k*.35+Math.sin(k)*.2,14-k*.2,k>L-2?'#ffffff':'#e8dcc8');
   el(hd,sx*4.6,41,10.4,1.8,1.6,1.4,(x,y,z)=>put(hd,x,y,z,'#fff3d8'));put(hd,sx*4.4,41,12,'#1a2438');put(hd,sx*4.4,40,12,'#1a2438');put(hd,sx*4.9,41,12,'#7af6ff',1);for(let k=-2;k<=3;k++)put(hd,sx*(4.5+k),43+(k<0?-1:k*.4),11.5,'#4a322c');
   for(let k=0;k<16;k++){const t=k/15,r=2.8-t*2.2;el(hd,sx*(9+Math.sin(t*2.2)*4),44+t*13,2+Math.sin(t*3)*1.5,r,r,r,(x,y,z)=>put(hd,x,y,z,t>.86?'#ffffff':t<.15?GO:k%4===0?'#b09468':'#e2d0a4'));}}
  for(let y=41;y<=50;y++){const r=9.4*Math.sqrt(Math.max(0,1-((y-41)/10)**2));for(let a=0;a<80;a++){const w=a/80*6.283,x=Math.cos(w)*r,z=4+Math.sin(w)*r*.94;if(y<43&&z>9&&Math.abs(x)<7)continue;put(hd,x,y,z,y<=42?GO:a%20<2?GO:(a+y)%9===0?IR2:IR);put(hd,x*.86,y,4+(z-4)*.86,IR);}}xtalV(hd,0,49,4,7,1.7,0,1,-.15,I1);box(hd,-1,38,12,1,44,13,GO);
  for(let y=24;y<30;y++)for(let x=-6;x<=6;x++){const L=Math.abs(x)*.5;if(y<24+L)continue;put(jw,x,y,13-Math.abs(x)*.5,(x+y)%3?'#e8dcc8':'#ffffff');put(jw,x,y,12-Math.abs(x)*.5,'#d0c0a8');}
  for(const [v,sx] of [[fL,-1],[fR,1]]){seg(v,[sx*13,27,2],[sx*19,17,4],5.2,4.2,(x,y,z,q)=>put(v,x,y,z,SK(x,y,z,q)));seg(v,[sx*19,17,4],[sx*21,7,8],4.2,4.6,(x,y,z,q)=>put(v,x,y,z,y<8&&hx(x,z)%4===0?'#6d4a42':SK(x,y,z,q)));for(let y=11;y<=14;y++)for(let a=0;a<30;a++){const w=a/30*6.283;put(v,sx*20+Math.cos(w)*4.9,y,6+Math.sin(w)*4.9,y===11||y===14?GO:IR);}for(let k=-1;k<=1;k++)put(v,sx*21+k*2,3,12,'#f2e6c8');el(v,sx*14,29,1,6.5,4,6.5,(x,y,z,q)=>put(v,x,y,z,FU(x,y,z)));for(let i=0;i<26;i++){const w=i/26*6.283;for(let k=0;k<3;k++)put(v,sx*14+Math.cos(w)*(6+k*.3),27-k-hx(i,3)%2,1+Math.sin(w)*6,FU(i,k,2));}xtalV(v,sx*15,31,0,6,1.5,sx*.5,1,-.2,I1);xtalV(v,sx*12,31,-3,4,1.1,sx*.1,1,-.5,'#8adcf8');}
  seg(tl,[0,6,-13],[0,3,-26],7,3.6,(x,y,z,q)=>put(tl,x,y,z,SK(x,y,z,q)));for(const sx of [-1,1])seg(tl,[sx*2,2.5,-26],[sx*9,1.6,-33],2.6,1.6,(x,y,z,q)=>{if(y<5)put(tl,x,y,z,'#6d4a42');});
  for(let y=2;y<=34;y++){const t=(34-y)/32,r=13.5+t*5.5;for(let a=0;a<90;a++){const w=PI*(.98)+PI*1.04*a/89+0,x=Math.cos(w)*r,z=Math.sin(w)*(r*.95)-1;const rag=y<6&&hx(a>>2,3)%4>y-2;if(rag)continue;put(cp,x,y,z,y>30?FU(x,y,z):(a>>3)%4===0?'#2c3c5c':hx(a>>2,y>>2)%5===0?'#3c5078':'#344870');put(cp,x*.95,y,z*.95,y>30?FU(x,y,z):'#26344f');}}for(let a=0;a<100;a++){const w=a/100*6.283;for(let k=0;k<4;k++)put(cp,Math.cos(w)*(12.8+k*.5),33+k-(a%3===0?1:0),Math.sin(w)*11.4,FU(a,k,3));}
  {const X=21,Z=8;for(let y=2;y<=40;y++)for(let a=0;a<12;a++){const w=a/12*6.283;put(an,X+Math.cos(w)*1.7,y,Z+Math.sin(w)*1.7,y%9===0?GO:(a+y)%5===0?IR2:IR);}box(an,X-7,33,Z-1,X+7,35,Z+1,(x,y,z)=>Math.abs(x-X)>5?GO:IR2);for(let a=0;a<20;a++){const w=a/20*6.283;for(const r of [3.2,4])put(an,X+Math.cos(w)*r,44+Math.sin(w)*r,Z,IR2);}
   for(let k=0;k<=40;k++){const w=PI*1.08+PI*.84*k/40,x=X+Math.cos(w)*11,y=9+Math.sin(w)*12;el(an,x,y,Z,2,2,1.9,(a,c,z)=>put(an,a,c,z,(a+c)%6===0?IR2:IR));}for(const sx of [-1,1]){for(let k=0;k<6;k++)for(let j=-k;j<=k;j++)put(an,X+sx*(12.4-k*.3)+j*.45*sx,11-k*1.1+2,Z+(Math.abs(j)>3?0:0),k>4?IR:IR2);xtalV(an,X+sx*11,6,Z,5,1.3,sx*.7,1,.1,I1);}xtalV(an,X,-1,Z,-0+5,1.6,.2,-1,.1,'#8adcf8');for(let i=0;i<40;i++){const y=4+hx(i,1)%28;put(an,X+(hx(i,2)%5)-2,y,Z+2,hx(i,3)%2?I1:'#ffffff',hx(i,3)%2);}}
  PR('jarl','Jarl Brumtusk',58,[P('body',b,[0,8,0],-1,{noise:.03}),P('head',hd,[0,32,2],0,{noise:.02}),P('beard',jw,[0,30,11],1,{noise:.02}),P('armL',fL,[-13,27,1],0,{noise:.03}),P('armR',fR,[13,27,1],0,{noise:.03}),P('tail',tl,[0,6,-13],0,{noise:.03}),P('cape',cp,[0,34,-8],0,{noise:.03}),P('anchor',an,[21,9,8],4,{noise:.02})],{kind:'jarl',cat:'Bosses',info:'Mini boss of Frosthold · a walrus chieftain: sweeps and hurls his frozen anchor, belly-slides off the walls and howls for his wolves',anims:['Sleep','Idle','Move','Sweep','Throw','Slide','Flop','Horn','Dizzy'],lights:[[0,41,14,'#7af0ff',12,1],[0,52,3,'#9af6ff',26,1]]});
  // thrown anchor (lies along +z) and one chain link
  const ta=V(-13,-3,-22,13,4,16);for(let z=-18;z<=12;z++)for(let a=0;a<10;a++){const w=a/10*6.283;put(ta,Math.cos(w)*1.6,Math.sin(w)*1.6,z,z%8===0?GO:IR);}box(ta,-7,-1,-12,7,1,-10,IR2);for(let k=0;k<=40;k++){const w=PI*.08+PI*.84*k/40;el(ta,Math.cos(w)*11,0,2+Math.sin(w)*11,2,1.8,2,(x,y,z)=>put(ta,x,y,z,(x+z)%6===0?IR2:IR));}for(const sx of [-1,1])xtalV(ta,sx*11,0,2,6,1.4,sx*.6,.2,-1,I1);xtalV(ta,0,0,12,5,1.6,0,.1,1,I1);
  PR('f_anchor',"Jarl's anchor",6,[P('a',ta,[0,0,0],-1,{noise:.02})],{kind:'fx',cat:'Props'});const cl=V(-2,-2,-4,2,2,4);for(let a=0;a<18;a++){const w=a/18*6.283;put(cl,Math.cos(w)*1.6,0,Math.sin(w)*3,IR2);put(cl,Math.cos(w)*1.6,1,Math.sin(w)*3,IR);}reg('f_chain',model('chain','fx',2,[P('a',cl,[0,0,0],-1,{noise:0})]));}yield;
 /* ----- sled that you ride ----- */
 {const v=V(-7,-1,-14,7,12,15),W='#a8622e',W2='#8a4c24',RD='#d8443a',RD2='#b8342e',GO='#ffd34e';for(const sx of [-5,5]){for(let z=-11;z<=9;z++)put(v,sx,0,z,'#c8d4e4');for(let k=0;k<=7;k++)put(v,sx,Math.round((1-Math.cos(k/7*2.2))*3),9+Math.round(Math.sin(k/7*2.2)*5),'#c8d4e4');for(const z of [-8,-1,6]){put(v,sx,1,z,W2);put(v,sx,2,z,W2);}}
  box(v,-5,3,-11,5,3,8,(x,y,z)=>x%3===0?W2:W);box(v,-4,4,-9,4,5,4,(x,y,z)=>y===5?((x+z)%4===0?GO:RD):RD2);for(let y=4;y<=10;y++)for(let x=-5;x<=5;x++)put(v,x,y,-11-(y>7?1:0),Math.abs(x)===5||y===10?GO:RD);for(let k=0;k<=8;k++)for(let x=-5;x<=5;x++)put(v,x,3+Math.round((1-Math.cos(k/8*2.4))*3.4),8+Math.round(Math.sin(k/8*2.4)*4.4),Math.abs(x)===5?GO:RD);put(v,0,9,12,'#fff3a0',1);box(v,-1,8,11,1,10,12,'#ffb84d');
  PR('f_sledge','Racing sled',12,[P('s',v,[0,0,0],-1,{noise:.02})],{kind:'sledge',info:'Ride it down the mountain: steer, jump the logs and take the kickers over the crevasses',anims:['Idle','Ride'],lights:[[0,10,13,'#ffd98a',20,0]]});}yield;
 {const v=V(-10,0,-7,10,14,7);for(let i=0;i<3;i++){const c=[[-4,0,0,6,8],[4,0,1,5.4,6],[0,0,-3,5,10]][i];el(v,c[0],0,c[2],c[3],c[4],5,(x,y,z,q)=>{if(y>=0)put(v,x,y,z,y>c[4]-3?SNOW(x,y,z):hx(x,y,z)%3?'#6a7890':'#58647c');});}PR('f_srock','Snow-capped rock',12,[P('s',v,[0,0,0])],{kind:'prop'});
  const l=V(-24,0,-5,24,11,5);for(let x=-22;x<=22;x++)for(let a=0;a<24;a++){const w=a/24*6.283,y=4.5+Math.sin(w)*3.8,z=Math.cos(w)*3.8;put(l,x,y,z,y>7?SNOW(x,y,z):(a+x>>2)%4===0?'#5a3a22':'#7a5030');}for(const x of [-22,22])for(let y=1;y<9;y++)for(let z=-3;z<=3;z++)if(Math.hypot(y-4.5,z)<3.4)put(l,x,y,z,Math.round(Math.hypot(y-4.5,z))%2?'#e0b880':'#c89860');for(const x of [-12,3,15])for(let k=0;k<4;k++)put(l,x,8+k*.6,2+k*.5,'#5a3a22');PR('f_slog','Fallen log',10,[P('s',l,[0,0,0])],{kind:'prop',info:'Jump over it'});
  const r=V(-10,0,-10,10,9,10);for(let z=-9;z<=9;z++){const h=Math.round(((z+9)/18)**1.5*7);for(let x=-9;x<=9;x++)for(let y=0;y<=h;y++)put(r,x,y,z,y===h?(Math.abs(x)===9?'#ff5a4a':(Math.abs(x)+z+20)%8<3&&Math.abs(x)<7?'#ffb030':'#a8e4ff'):'#7cc4ec',y===h&&Math.abs(x)===9?1:0);}PR('f_sramp','Ice kicker',8,[P('s',r,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'Launches the sled over a crevasse'});}yield;
 /* ----- puzzle pieces ----- */
 {const v=V(-6,0,-6,6,11,6),a=V(-6,0,-6,6,11,6),mk=(v,on)=>{for(let y=0;y<=10;y++)for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){const e=(Math.abs(x)===5)+(Math.abs(z)===5)+(y===0||y===10);if(!e)continue;const rune=e===1&&(y===10?Math.abs(x)===Math.abs(z)&&Math.abs(x)<4||Math.abs(x)+Math.abs(z)===3:Math.abs(y-5)+Math.min(Math.abs(x),Math.abs(z))===3);put(v,x,y,z,rune?(on?'#ffe48a':'#ffffff'):e>1?(on?'#fff0c0':'#e6faff'):ICE(x,y,z),rune?1:0);}};mk(v,0);mk(a,1);PR('f_cube','Rune ice block',11,[P('s',v,[0,0,0],-1,{noise:.01,alt:a})],{kind:'cube',info:'Slides across the ice until something stops it',anims:['Idle']});
  const s=V(-6,0,-6,6,1,6);for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){const m=Math.max(Math.abs(x),Math.abs(z));put(s,x,0,z,m===5?'#ffc45a':m===4?'#54687f':Math.abs(x)===Math.abs(z)||Math.abs(x)+Math.abs(z)===3?'#ffe48a':'#42546e',m<4&&(Math.abs(x)===Math.abs(z)||Math.abs(x)+Math.abs(z)===3)?1:0);}PR('f_socket','Rune plate',2,[P('s',s,[0,0,0],-1,{noise:0})],{kind:'prop',lights:[[0,4,0,'#ffd98a',18,0]]});
  const p=V(-6,0,-3,6,20,3),bl=V(-4,6,-4,4,17,4);box(p,-5,0,-1,-4,18,0,'#6a4a32');box(p,4,0,-1,5,18,0,'#6a4a32');box(p,-6,17,-1,6,18,0,(x)=>x%3?'#7a5a3e':'#5a3c2a');for(let x=-6;x<=6;x++)put(p,x,19,hx(x,2)%2-1,SNOW(x,1,1));for(let y=7;y<=14;y++){const r=y<9?3.6:y<12?2.6:1.8;for(let a=0;a<28;a++){const w=a/28*6.283;put(bl,Math.cos(w)*r,y,Math.sin(w)*r,y===8?'#fff0b0':a%7===0?'#e0a030':'#ffc45a');}}put(bl,0,6,0,'#8a5a20');put(bl,0,15,0,'#8a5a20');put(bl,0,16,0,'#5a6478');PR('f_bell','Reset bell',20,[P('p',p,[0,0,0]),P('b',bl,[0,16,0],-1,{noise:.01})],{kind:'bell',info:'Ring it to put the ice blocks back',anims:['Idle','Ring']});}yield;
 {const b=V(-6,0,-6,6,5,6),m=V(-8,3,-3,8,24,3);for(let y=0;y<=4;y++){const r=5.4-y*.7;for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++)if(Math.hypot(x,z)<=r)put(b,x,y,z,y===4?'#ffc45a':hx(x,y,z)%3?'#6a7890':'#58647c');}
  for(let y=5;y<=22;y++)for(let x=-6;x<=6;x++){const q=Math.hypot(x/6.4,(y-13.5)/8.8);if(q>1)continue;const rim=q>.8;for(let z=-1;z<=1;z++)put(m,x,y,z,rim?(hx(x,y)%5===0?'#fff3c0':'#ffc45a'):z===0?'#7cc4ec':(x+y)%7===0||(x+y)%7===1?'#ffffff':'#c4effe',!rim&&z&&(x+y)%7<2?1:0);}xtalV(m,0,21,0,4,1.2,0,1,0,'#bff3ff');PR('f_mirror','Ice mirror',24,[P('b',b,[0,0,0]),P('m',m,[0,0,0],-1,{noise:0})],{kind:'mirror',info:'Strike it or press E to turn it',anims:['Idle','Turn'],lights:[[0,13,0,'#bff3ff',14,1]]});
  const l=V(-8,0,-7,8,24,7);for(const [x,z] of [[-5,-4],[5,-4],[0,5]])for(let y=0;y<7;y++)put(l,x*(1-y*.09),y,z*(1-y*.09),'#6a4a32');for(let y=2;y<=14;y++)for(let x=-7;x<=7;x++){const q=Math.hypot(x,y-8);if(q>6.6)continue;for(let z=-2;z<=2;z++){if(Math.abs(z)===2&&q>5.2)continue;put(l,x,y,z,q>5.2?'#ffc45a':q<2?'#ffffff':'#fff0b0',q<=5.2?1:0);}}for(let k=0;k<8;k++){const w=k/8*6.283;put(l,Math.cos(w)*7.4,8+Math.sin(w)*7.4,0,'#ffe48a',1);}PR('f_lens','Sun lens',16,[P('s',l,[0,0,0],-1,{noise:0})],{kind:'prop',info:'Catches a ray of daylight that falls into the ice',lights:[[0,8,3,'#fff0b0',40,0]]});
  const c=V(-7,0,-7,7,26,7),ca=V(-7,0,-7,7,26,7);for(const [v,on] of [[c,0],[ca,1]]){for(let y=0;y<=3;y++)for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++)if(Math.hypot(x,z)<=6-y*.6)put(v,x,y,z,y===3?'#ffc45a':hx(x,y,z)%3?'#6a7890':'#58647c');xtalV(v,0,3,0,19,3.6,0,1,0,on?'#fff0a8':'#5a86b8');for(const [dx,dz] of [[-.5,.2],[.5,.3],[.1,-.55]])xtalV(v,dx*3,3,dz*3,9,1.8,dx,1,dz,on?'#ffe07a':'#4a76a8');if(on)for(let k=0;k<40;k++)put(v,(hx(k,1)%5)-2,5+hx(k,2)%14,(hx(k,3)%5)-2,'#ffffff',1);}PR('f_prism','Light crystal',24,[P('s',c,[0,0,0],-1,{noise:0,alt:ca})],{kind:'prism',info:'Lead the light beam here to open the gate',anims:['Idle','Lit'],lights:[[0,12,0,'#fff0a8',50,0]]});
  const bm=V(-3,-3,0,3,3,100);for(let z=0;z<=100;z++)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const r=Math.abs(x)+Math.abs(y);if(r<=2)put(bm,x,y,z,r===0?'#ffffff':r===1?'#fff6cc':(z>>2)%3?'#ffe48a':'#fff0b0',1);}reg('f_beam',model('light beam','pbeam',6,[P('b',bm,[0,0,0],-1,{noise:0})]));}yield;
 /* ----- scenery ----- */
 {const v=V(-32,0,-5,32,66,5);for(let k=0;k<=130;k++){const w=PI*k/130,x=Math.cos(w)*27,y=30+Math.sin(w)*26,r=3.6+Math.sin(k*.5)*.9;el(v,x,y,0,r,r,2.6,(a,b,z)=>put(v,a,b,z,ICE(a,b,z),hx(a,b,z)%37===0?1:0));if(k>14&&k<116&&k%5===0){const L=4+hx(k,3)%11;for(let q=0;q<L;q++){const w2=q>L*.6?0:1;for(let a=-w2;a<=w2;a++)put(v,x+a,y-r-q,0,q===L-1?'#ffffff':'#bfeaff',q>L-3?1:0);}}}for(const sx of [-1,1])for(let y=0;y<34;y++){const r=3.4+(34-y)*.05+Math.sin(y*.6)*.5;el(v,sx*(27+(34-y)*.06),y,0,r*.8,1,2.8,(a,b,z)=>put(v,a,b,z,ICE(a,b,z)));}for(let x=-22;x<=22;x++){let y=65;while(y>30&&!get(v,x,y,0))y--;put(v,x,y+1,0,SNOW(x,y,0));put(v,x,y+1,1,SNOW(x,y,1));}PR('f_arch','Icicle arch',60,[P('s',v,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'Natural ice arch in the glacier cave',lights:[[0,50,0,'#8fe0ff',60,0]]});}yield;
 {// woolly mammoth frozen in a block of ice
  const v=V(-22,0,-15,22,44,15),F=(x,y,z)=>hx(x,y,z)%3?'#7a5236':'#5e3e28';el(v,-3,21,0,12,11,8,(x,y,z)=>put(v,x,y,z,F(x,y,z)));el(v,9,27,0,7,8,6.5,(x,y,z)=>put(v,x,y,z,F(x,y,z)));for(const [x,z] of [[-10,-4],[-10,4],[4,-4],[4,4]])box(v,x-2,2,z-2,x+2,14,z+2,F);for(let i=0;i<18;i++)el(v,15+Math.sin(i*.2)*3,25-i,0,1.8,1,1.8,(x,y,z)=>put(v,x,y,z,F(x,y,z)));for(const sz of [-1,1])for(let k=0;k<16;k++)put(v,13+Math.sin(k*.2)*7,21-Math.sin(k*.24)*8,sz*(4+k*.12),'#f2e6c8');put(v,14,30,6,'#1a1418');for(let y=0;y<=42;y++)for(let x=-21;x<=21;x++)for(let z=-13;z<=13;z++){const w=21-(hx(0,y>>2,z>>2)%3)-y*.05,d=13-(hx(x>>2,y>>2,1)%2)-y*.03,ey=Math.abs(x)>=w-1&&Math.abs(x)<=w&&Math.abs(z)<=d,ez=Math.abs(z)>=d-1&&Math.abs(z)<=d&&Math.abs(x)<=w,top=y>=41&&Math.abs(x)<w&&Math.abs(z)<d;if(!(ey||ez||top))continue;const edge=ey&&ez||top;if(!edge&&hx(x,y,z)%5!==0)continue;put(v,x,y,z,top?SNOW(x,y,z):edge?'#d8f6ff':'#8fd2f4');}
  PR('f_mammoth','Frozen mammoth',42,[P('s',v,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'Caught in the glacier thousands of years ago',lights:[[0,20,12,'#7ad8ff',40,0]]});
  const f=V(-16,0,-9,16,28,9);el(f,-1,15,0,9,5,3,(x,y,z)=>put(f,x,y,z,(x+y)%4===0?'#ffb84d':y>17?'#e8603a':'#ff8a4a'));for(let k=0;k<6;k++)for(let j=-k;j<=k;j++)put(f,-9-k,15+j,0,'#e8603a');for(let k=0;k<5;k++)put(f,-1+k,20+k*.4,0,'#e8603a');put(f,5,17,3,'#1a1418');for(let y=0;y<=26;y++)for(let x=-15;x<=15;x++)for(let z=-8;z<=8;z++){const w=15-(hx(0,y>>2,z>>2)%2),d=8-(hx(x>>2,y>>2,1)%2),ey=Math.abs(x)===w&&Math.abs(z)<=d,ez=Math.abs(z)===d&&Math.abs(x)<=w,top=y===26&&Math.abs(x)<w&&Math.abs(z)<d;if(!(ey||ez||top))continue;if(!(ey&&ez||top)&&hx(x,y,z)%5!==0)continue;put(f,x,y,z,top?SNOW(x,y,z):ey&&ez?'#d8f6ff':'#8fd2f4');}PR('f_fish','Frozen giant fish',26,[P('s',f,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'A river giant in a block of glacier ice',lights:[[0,14,8,'#7ad8ff',30,0]]});}yield;
 {const v=V(-16,0,-16,16,18,22);for(let y=0;y<=16;y++)for(let x=-15;x<=15;x++)for(let z=-15;z<=15;z++){const r=Math.hypot(x,y*.95,z);if(r>15||r<13)continue;if(z>10&&Math.abs(x)<4&&y<8)continue;const j=y%4===0||(Math.floor(Math.atan2(z,x)*9)+(y>>2))%3===0&&hx(x,y>>2,z)%5===0;put(v,x,y,z,j?'#b4cbe4':SNOW(x,y,z));}for(let z=12;z<=20;z++)for(let a=0;a<=20;a++){const w=PI*a/20;for(const r of [5,6])put(v,Math.cos(w)*r,Math.sin(w)*r*1.3,z,z===20?'#b4cbe4':SNOW(a,z,r));}for(let x=-3;x<=3;x++)for(let y=0;y<6;y++)put(v,x,y,11,'#ffb84d',1);box(v,8,14,-2,9,18,-1,'#6a4a32');PR('f_igloo','Fishing igloo',18,[P('s',v,[0,0,0],-1,{noise:.02})],{kind:'prop',cat:'Town',lights:[[0,5,16,'#ffb84d',34,0]]});
  const s=V(-9,0,-2,9,18,3);box(s,-1,0,-1,0,16,0,'#6a4a32');box(s,-8,9,0,7,14,1,(x,y)=>y===9||y===14?'#5a3a22':'#a8743f');for(const [x,y] of [[-5,11],[-4,11],[-3,11],[-2,11],[-1,11],[0,11],[1,11],[2,11],[3,12],[4,13],[-4,12],[-3,13],[-2,12]])put(s,x,y,2,'#fff3d8');for(let x=-8;x<=7;x++)put(s,x,15,0,SNOW(x,1,1));PR('f_sign','Sled run sign',17,[P('s',s,[0,0,0])],{kind:'prop',cat:'Town'});}yield;
 {const v=V(-8,0,-2,8,40,3);box(v,-1,0,-1,0,39,0,'#5a4438');box(v,-7,36,-1,7,37,0,'#5a4438');for(let y=6;y<=35;y++)for(let x=-6;x<=6;x++){const low=y<6+Math.abs(x)*1.1+(hx(x+20,3)%3);if(low||hx(x+9,y,5)%61===0)continue;const cx=x,cy=y-22,tus=Math.abs(Math.abs(cx)-2.5)<.9&&cy<1&&cy>-7,he=Math.hypot(cx,cy-3)<4&&cy>0,ho=Math.abs(Math.abs(cx)-4-Math.max(0,cy-6)*.2)<.8&&cy>=5&&cy<10;put(v,x,y,1+Math.round(Math.sin(y*.3)*.5),tus||ho?'#f2e6c8':he?'#c8d8ec':Math.abs(x)===6?'#ffc45a':(x+y)%9===0?'#26406e':'#2f4c80');}for(let x=-6;x<=6;x+=2)for(let k=0;k<1+hx(x+9,4)%4;k++)put(v,x,35-k,2,'#dff8ff',1);PR('f_banner','Frosthold banner',40,[P('s',v,[0,0,0],-1,{noise:.02})],{kind:'prop',info:"The Jarl's tusk banner"});
  const t=V(-15,0,-10,15,46,12);box(t,-13,0,-8,13,3,11,(x,y,z)=>y===3?'#8296b2':hx(x,y,z)%3?'#6a7890':'#5e6a82');box(t,-9,4,-6,9,11,6,(x,y,z)=>y===11?'#4a5c80':ICE(x,y,z));for(let y=4;y<=34;y++){const w=9+(y>26?(y-26)*.3:0);for(let x=-w;x<=w;x++)put(t,x,y,-7+(y>28?-1:0),ICE(x,y,2)),put(t,x,y,-8,'#7cc4ec');}for(const sx of [-1,1]){box(t,sx*10,4,-6,sx*12,17,7,ICE);for(let k=0;k<14;k++)el(t,sx*(11+Math.sin(k*.2)*3),18+k*1.7,7-k,1.6-k*.08,1.4,1.6-k*.08,(x,y,z)=>put(t,x,y,z,k>11?'#ffffff':'#f2e6c8'));}for(let k=-3;k<=3;k++)xtalV(t,k*3.2,33,-7,11-Math.abs(k)*2,1.7,k*.13,1,-.15,k%2?'#8adcf8':'#bff3ff');box(t,-8,12,-5,8,13,6,(x,y,z)=>hx(x,y,z)%3?'#8c98ae':'#6f7b92');PR('f_throne','Ice throne',44,[P('s',t,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'Seat of the Jarl of Frosthold',lights:[[0,34,4,'#9af0ff',50,0]]});
  const q=V(-9,0,-8,9,42,8);box(q,-7,0,-6,7,4,6,(x,y,z)=>y===4?'#dcecfa':'#7a8eac');el(q,0,14,0,6.4,9.5,5.2,(x,y,z)=>put(q,x,y,z,ICE(x,y,z)));el(q,0,26,1,4.6,4.8,4.4,(x,y,z)=>put(q,x,y,z,ICE(x,y,z)));for(const sx of [-1,1]){for(let k=0;k<8;k++)put(q,sx*2,24-k,5+(k<5?.5:0),'#ffffff');for(let k=0;k<7;k++)put(q,sx*(4+k*.4),29+k,1,'#dff8ff');put(q,sx*2,27,5,'#7af6ff',1);}for(let y=4;y<=40;y++)put(q,8,y,3,y>33?'#ffffff':'#9adcfc',y>36?1:0);for(let y=33;y<=38;y++)put(q,8,y,y>35?3:4,'#dff8ff');for(let x=-4;x<=4;x++)put(q,x,31,0,SNOW(x,2,2));PR('f_statue','Ice guard statue',40,[P('s',q,[0,0,0],-1,{noise:.01})],{kind:'prop',info:'Warriors of Frosthold, carved in ice'});}yield;
 /* ----- effects: snow wave, ice lance ----- */
 {const v=V(-20,-4,-22,20,40,22),W=(x,y,z,q)=>{if(q<.55)return;const h=hx(x+60,y+9,z+60)%100,lo=y<8;put(v,x,y,z,lo?(h<40?'#b9cfec':'#cfe0f5'):h<12?'#d6e6fa':h<30?'#eaf2fd':'#ffffff',h<3?1:0);};
  for(const [x,y,z,r] of [[-9,6,8,11],[8,5,10,11],[0,8,4,12],[-12,14,-2,9],[12,15,-1,9],[0,20,0,11],[-7,27,3,8],[7,28,2,8.5],[0,32,5,6],[-14,3,-10,9],[14,3,-10,9],[0,10,-11,11],[-3,14,13,6],[9,17,10,5],[-11,20,8,5]])el(v,x,y,z,r,r*.92,r,W);
  const db=V(-20,-4,-22,20,40,24);for(const [x,y,z] of [[-6,12,19],[11,9,20],[3,25,11]])el(db,x,y,z,3,2.6,3,(a,b,c)=>put(db,a,b,c,(a+b+c)%3?'#6a7890':'#58647c'));for(let k=0;k<13;k++)el(v,-15+k*.8,17+k*.9,11+k*.35,1.3,1.3,1.3,(a,b,c)=>put(db,a,b,c,'#5a3e2a'));
  PR('f_wave','Avalanche',38,[P('s',v,[0,0,0],-1,{noise:.02}),P('d',db,[0,14,10],-1,{noise:.02})],{kind:'wave',info:'Rolls down the slope below the summit: hide behind a rock',anims:['Idle']});
  const l=V(-3,-3,-9,3,3,10);for(let z=-8;z<=9;z++){const r=z>4?(9-z)*.35:1.7;for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(Math.abs(x)+Math.abs(y)<=r)put(l,x,y,z,z>5?'#ffffff':(x+y+z)%3?'#8adcf8':'#dff8ff',z>2||(x+y+z)%3===0?1:0);}for(const s of [-1,1])for(let k=0;k<4;k++){put(l,s*(2+k*.3),0,-3-k,'#bff3ff',1);put(l,0,s*(2+k*.3),-3-k,'#bff3ff',1);}reg('icelance',model('ice lance','fx',4,[P('s',l,[0,0,0],-1,{noise:0})]));}
};

/* ---------- poses ---------- */
var FR_POSE=(inst,S,t,a,m)=>{const k=m.kind,s=Math.sin,E=x=>x<=0?0:x>=1?1:x*x*(3-2*x),CL=x=>x<0?0:x>1?1:x,view=inst.fst==null,Hu=h=>{const q=s((t%1)*PI);inst.tint=[1,1,1,q*.7];return q*h;};
 if(k==='sledge'){const r=inst.ride||a==='Ride';S('s',[-(inst.tilt||0)+(r?s(t*31)*.015:0),0,(inst.roll||0)+(a==='Ride'?s(t*2.4)*.16:0)],[0,r?Math.abs(s(t*23))*.3:0,0]);}
 else if(k==='wave'){const u=[t*2.2,0,s(t*7+(inst.ph||0))*.06];S('s',[s(t*9)*.06,0,u[2]]);S('d',[s(t*9)*.06,(inst.ph||0)*1.9,u[2]],[0,s(t*8+(inst.ph||0)*2)*2,0],inst.ph&&inst.ph%2?[0,0,0]:[1,1,1]);}
 else if(k==='cube')inst.alt=inst.on?{s:1}:null;
 else if(k==='prism'){inst.alt=(inst.on||a==='Lit')?{s:1}:null;inst.lk=inst.on||a==='Lit'?1.2+s(t*5)*.15:.15;}
 else if(k==='bell'){const q=inst.ring!=null?inst.ring:a==='Ring'?1-(t%1.4)/1.4:0;S('b',[s(t*17)*.6*q,0,0]);}
 else if(k==='mirror'){const o=inst.rot!=null?inst.rot:a==='Turn'?(s(t*1.6)>0?1:0)*E(Math.abs(s(t*1.6))*2):0;S('m',[0,PI/4+PI/2*o,0],[0,s(t*1.7)*.25,0]);}
 else if(k==='wolf'){const br=s(t*2.6),Lk=inst.look||0,Bk=inst.bank||0,sh=Math.max(0,s(t*.9)-.86)*s(t*44)*.5;let body=[0,0,Bk+sh*.2],bt=[0,br*.15,0],hip=[0,0,0],neck=[.12+br*.03,s(t*.7)*.22+Lk*.5,0],head=[.02-br*.03,s(t*.7-.5)*.18+Lk*.5,s(t*.43)*.08],jaw=.06+Math.max(0,br)*.07,tl=[-.25+s(t*1.7)*.07,s(t*1.9)*.28,0],t2=[.2+s(t*1.7-.8)*.1,s(t*1.9-.9)*.35,0];
  let fl=[0,0,0],fr=[0,0,0],bl=[0,0,0],bR=[0,0,0],f1=0,f2=0,b1=0,b2=0;
  if(a==='Move'){const u=inst.wp??t*15,e=-s(u),c=Math.cos;/* rotary gallop: the spine folds and stretches, legs fold on the way forward */
   const A=(p,q)=>q*s(u+p),F=p=>Math.max(0,-c(u+p));fl=[A(0,1.05)-.1,0,0];fr=[A(-.6,1.05)-.1,0,0];f1=.12+F(0)*1.5;f2=.12+F(-.6)*1.5;bl=[A(PI*.92,1)+.05,0,0];bR=[A(PI*.92+.5,1)+.05,0,0];b1=F(PI*.92)*1.15;b2=F(PI*.92+.5)*1.15;
   body=[-.13*c(u+.3),0,Bk+s(u)*.03];bt=[0,.4+Math.abs(s(u-.15))*2.7,e*1.1];hip=[.34*e-.06,0,0];neck=[.12+.16*c(u+.3)+.14*s(u),Lk*.45,0];head=[-.06+.08*c(u),Lk*.45,0];jaw=.24+.12*Math.max(0,s(u));tl=[.42+.32*s(u-1.1),s(u*.5)*.14,0];t2=[.12+.4*s(u-2),s(u*.5-.8)*.2,0];}
  else if(a==='Stalk'){const u=inst.wp??t*5.4,c=Math.cos,F=p=>Math.max(0,-c(u+p));/* low prowl, shoulders rolling, eyes on you */
   fl=[.5*s(u)-.5,0,0];fr=[.5*s(u+PI)-.5,0,0];f1=.78+F(0)*.8;f2=.78+F(PI)*.8;bl=[.45*s(u+PI*.75)-.35,0,0];bR=[.45*s(u+PI*1.75)-.35,0,0];b1=.55+F(PI*.75)*.6;b2=.55+F(PI*1.75)*.6;
   body=[.07,s(u)*.05,s(u)*.07];bt=[0,-2.6+Math.abs(s(u))*.35,0];hip=[.02,-s(u)*.09,0];neck=[.5,Lk*.55-s(u)*.05,0];head=[-.42,Lk*.55,s(u*.5)*.05];jaw=.2+s(t*27)*.02;tl=[-.05,s(u*.5)*.2,0];t2=[.25,s(u*.5-.9)*.3,0];}
  else if(a==='Crouch'){const q=E(t/.3),w=s(t*30)*q;body=[.3*q,w*.03,0];bt=[0,-4*q,-3.2*q];hip=[-.16*q,w*.06,0];neck=[.12*q,Lk*.5,0];head=[-.4*q,Lk*.4,0];jaw=.42*q+s(t*36)*.03;tl=[.55*q,s(t*14)*.2,0];t2=[-.35*q,s(t*14-.8)*.25,0];fl=fr=[-1.15*q,0,0];f1=f2=1.0*q;bl=bR=[-.75*q,0,0];b1=b2=1.05*q;}
  else if(a==='Leap'){const q=view?(t%1.1)/1.1:CL(t/.42),st=E(q/.22)*(1-E((q-.55)/.4)),ld=E((q-.6)/.4);body=[-.42+q*.85,0,Bk];bt=[0,view?s(q*PI)*10:0,0];hip=[.3*st-.42*ld,0,0];neck=[-.1+.15*ld,0,0];head=[-.12-.3*ld,0,0];jaw=.2+.42*E(q/.3)*(1-E((q-.72)/.1)*.8);tl=[.1+.35*st,0,0];t2=[.25*st-.2*ld,0,0];fl=[-1.5*st-1.05*ld,0,0];fr=[-1.25*st-.85*ld,0,0];f1=f2=.25*st+.1;bl=[1.25*st-1.05*ld,0,0];bR=[1.05*st-.85*ld,0,0];b1=b2=-.35*st+.75*ld;}
  else if(a==='Land'){const q=view?(t%.8)/.5:CL(t/.4),k2=1-E(q);body=[.34*k2,.1*k2,Bk];bt=[0,-3.6*k2,1.5*k2];hip=[.22*k2,.25*k2,0];neck=[-.2*k2,Lk*.4,0];head=[-.2*k2,Lk*.4,0];jaw=.1;fl=[-.75*k2,0,0];fr=[-.5*k2,0,0];f1=f2=.95*k2;bl=bR=[-.55*k2,0,0];b1=b2=.8*k2;tl=[.7*k2,-.3*k2,0];t2=[.4*k2,0,0];}
  else if(a==='Howl'){const q=E(t/.4),v=s(t*19)*.02*q;body=[-.42*q,0,0];bt=[0,-1.2*q,-1.5*q];hip=[-.12*q,0,0];neck=[-.5*q,s(t*2)*.05,0];head=[-.34*q+v,0,0];jaw=.42*q+v*2;tl=[-.45*q,s(t*3)*.1,0];t2=[.4*q,0,0];fl=fr=[.36*q,0,0];f1=f2=.02;bl=bR=[-.55*q,0,0];b1=b2=1.0*q;}
  else if(a==='Hurt'){const q=Hu(1);body=[-q*.35,q*.3,q*.25];bt=[0,q*2,-q*3];hip=[.1*q,-.35*q,0];neck=[-.3*q,.4*q,0];jaw=.7*q;fl=[-.8*q,0,0];f1=.8*q;bR=[.5*q,0,0];tl=[-.6*q,.4*q,0];}
  S('body',body,bt);S('hip',hip);S('neck',neck);S('head',head);S('jaw',[jaw,0,0]);S('tail',tl);S('tail2',t2);S('fl',fl);S('fl2',[f1,0,0]);S('fr',fr);S('fr2',[f2,0,0]);S('bl',bl);S('bl2',[b1,0,0]);S('br',bR);S('br2',[b2,0,0]);}
 else if(k==='fmage'){const br=s(t*1.5);let body=[.04+br*.015,0,s(t*.8)*.02],bt=[0,5.5+br*1.1,0],head=[.1+br*.02,s(t*.55)*.22+(inst.look||0),0],aL=[-.12+br*.05,0,-.1],aR=[-.12-br*.03,0,.06],st=[.08+br*.03,0,0],cp=[.12+br*.05,0,0],R=17.5,sp=t*.7,up=0,arc=0,spin=0,fl=.12,cr=1+s(t*3)*.08;
  if(a==='March'){/* one heavy pull after another; the staff strikes the ground with each */const w=(inst.mt??t/1.25)%1,pu=E(w/.42),rl=E((w-.42)/.58),h=pu-rl;body=[.2-.12*h,.1*s(w*PI*2),.05*s(w*PI*2)];bt=[0,4.6+1.9*h,-1.8+3.6*h];head=[-.02+.12*h,-.1*s(w*PI*2)+(inst.look||0),0];aR=[-.62*h-.05,0,.05];st=[.42*h-.12,0,0];bt[1]-=0;aL=[.12-.4*h,0,-.12];cp=[.5+.25*s(w*PI*2-1),0,.04*s(w*PI*2)];fl=.3;sp=t*.8;}
  else if(a==='Slam'){const T=view?(t%2.6):t,wi=E(T/.72),sm=E((T-.88)/.13),bk=E((T-1.45)/.5),q=wi*(1-bk);
   body=[(-.2*wi+.62*sm)*(1-bk),(-.18*wi+.2*sm)*(1-bk),0];bt=[0,5.5+3.4*wi*(1-sm)*(1-bk)-4.6*sm*(1-bk),(-2.5*wi+5.5*sm)*(1-bk)];head=[(-.1*wi-.25*sm)*(1-bk)+.1,0,0];aR=[(-2.55*wi+1.5*sm)*(1-bk)-.12,0,-.28*q];aL=[(-2.4*wi+1.3*sm)*(1-bk)-.12,0,.38*q];st=[(1.9*wi+.62*sm)*(1-bk)+.08,0,0];cp=[(.2+1.0*sm)*(1-bk)+.15,0,0];up=(wi-sm)*(1-bk)*7;R=17.5+(5*wi-3*sm)*(1-bk);cr=1+q*.4;fl=.12+.5*sm*(1-bk);}
  else if(a==='Ring'){const T=view?(t%2.2):t,q=E(T/.5)*(1-E((T-1.3)/.4));body=[-.1*q,0,0];bt=[0,5.5+br+5*q,0];aR=[-1.55*q-.12,0,.3*q];st=[1.5*q+.08,0,0];aL=[-1.2*q-.1,0,-1.05*q];head=[-.22*q+.1,0,0];spin=q*(T*7);R=17.5+10*q;up=4*q;cp=[.15+.4*q,0,0];cr=1+q*.5;fl=.12+.35*q;}
  else if(a==='Shards'){const T=view?(t%2.4):t,q=E(T/.45)*(1-E((T-1.55)/.4)),p=E((T-.55)/.12)*(1-E((T-1.45)/.3));arc=q;body=[-.08*q+.2*p,.35*q,0];bt=[0,5.5+br*.6+1.5*q,0];aL=[-1.55*q,.0,-.1*q];aR=[.25*q,0,.2*q];st=[-.25*q,0,0];head=[.04,-.3*q,0];cp=[.3*q+.1,0,0];cr=1+q*.3;}
  else if(a==='Hurt'){const q=Hu(.8);body=[-.32*q,.2*q,.12*q];bt=[0,5.5+q,-3.5*q];head=[-.3*q,-.3*q,0];aL=[-.6*q,0,-.7*q];aR=[-.3*q,0,.3*q];R=17.5+7*q;}
  S('body',body,bt);S('head',head);S('armL',aL);S('armR',aR);S('staff',st);S('cape',cp);S('core',[0,0,0],[0,0,0],[cr,cr,cr]);
  for(let i=0;i<8;i++){const an=i/8*6.283+.39,w=.1+s(t*2.1+i*1.7)*.09+fl*.5;S('r'+i,[-Math.cos(an)*w+fl*.35,0,Math.sin(an)*w]);}
  const n=inst.shots||0;for(let i=0;i<6;i++){const an=i/6*6.283+sp+spin,x=Math.cos(an)*R,z=Math.sin(an)*R,y=22+s(t*1.3+i*2.1)*3+up+(i%2)*6,ga=(i-2.5)*.42,ax=Math.sin(ga)*19,ay=46+Math.cos(ga)*9,g=arc,gone=arc>0&&(view?(t%2.4)>.6+i*.14&&(t%2.4)<1.7:i<n)?.001:1;S('s'+i,[(1.45)*g+.12*s(t+i),0,.3*s(t*.9+i*2)*(1-g)],[x+(ax-x)*g,y+(ay-y)*g,z+(6-z)*g],[gone,gone,gone]);}}
 else if(k==='jarl'){const br=s(t*1.9);let root=[0,0,0],rt=[0,0,0],body=[0,0,0],bt=[0,br*.35,0],bs=[1+br*.012,1-br*.012,1+br*.012],head=[br*.03,s(t*.6)*.12,0],be=[br*.06,0,0],aL=[.1+br*.03,0,-.1],aR=[-.1-br*.03,0,.08],tl=[s(t*1.3)*.05,s(t*.9)*.15,0],cp=[.05+br*.03,0,0],an=[0,0,0],as=1;
  const q=inst.k!=null?inst.k:0;
  if(a==='Sleep'){const z=s(t*1.3);body=[.12,0,.03];bt=[0,-1+z*.5,0];bs=[1+z*.035,1-z*.02,1+z*.035];head=[.5+z*.08,.15,.12];be=[.2+z*.2,0,0];aL=[-.35,0,.25];aR=[-.2,0,.05];an=[.15,0,-.15];}
  else if(a==='Move'){const w=t*5.2;body=[.12+s(w*2)*.06,s(w)*.14,s(w)*.09];bt=[0,Math.abs(s(w))*2.4,0];head=[-.08-s(w*2)*.05,-s(w)*.12,0];aL=[s(w)*.5-.2,0,-.2];aR=[-s(w)*.35-.2,0,.15];tl=[.05,s(w-1)*.45,0];cp=[.3+s(w*2)*.08,0,0];}
  else if(a==='Sweep'){const p=view?(t%2)/2:q,wi=E(p/.38),sw=E((p-.42)/.26),bk=E((p-.76)/.24);body=[.2*wi*(1-bk),(-.9*wi+2.6*sw)*(1-bk)*0,0];root=[0,(-.7*wi+(PI*2+.7)*sw),0];aR=[-1.25*wi*(1-bk)-.1,0,(.75*wi)*(1-bk)];an=[-1.45*wi*(1-bk),0,0];aL=[-.5*wi*(1-bk),0,-.6*sw*(1-bk)];cp=[.1+.9*sw*(1-bk),0,0];head=[-.15*wi,0,0];be=[.3*sw,0,0];}
  else if(a==='Throw'){const p=view?(t%2.4)/2.4:q,wi=E(p/.3),th=E((p-.34)/.1),bk=E((p-.85)/.15);body=[(-.22*wi+.55*th)*(1-bk),(-.45*wi+.6*th)*(1-bk),0];aR=[(-2.7*wi+1.5*th)*(1-bk)-.1,0,.25*wi*(1-bk)];an=[-.5*wi*(1-bk),0,0];as=(inst.noA!=null?inst.noA:th>.5&&bk<.5)?0:1;head=[-.2*wi+.2*th,0,0];aL=[-.8*th*(1-bk),0,-.3*wi];be=[.35*th*(1-bk),0,0];}
  else if(a==='Slide'){const p=view?1:CL(inst.sl??1);root=[1.42*p,0,s(t*24)*.06*p];rt=[0,(8+Math.abs(s(t*19))*.7)*p,-10*p];head=[-1.15*p,0,0];aL=[-1.2*p,0,-.5*p+s(t*20)*.15];aR=[1.1*p,0,.45*p];an=[.2,0,0];tl=[s(t*20)*.3*p,0,0];cp=[-.15*p,0,0];}
  else if(a==='Flop'){const p=view?(t%1.7)/1.7:q,cr=E(p/.28),up=E((p-.3)/.22),dn=E((p-.55)/.12),bk=E((p-.8)/.2);rt=[0,view?(up-dn)*22:0,0];root=[(-.3*up+1.2*dn)*(1-bk),0,0];bs=[1+.1*cr*(1-up)+.16*dn*(1-bk),1-.16*cr*(1-up)-.2*dn*(1-bk),1+.1*cr*(1-up)];aL=[-1.1*up*(1-bk),0,-1.2*up*(1-bk)];aR=[-1.1*up*(1-bk),0,1.1*up*(1-bk)];head=[-.3*up-.3*dn*(1-bk),0,0];cp=[1.1*up*(1-dn),0,0];}
  else if(a==='Horn'){const p=view?(t%2)/2:q,u=E(p/.25)*(1-E((p-.85)/.15));body=[-.3*u,0,s(t*30)*.012*u];head=[-.75*u+s(t*26)*.02*u,0,0];be=[-.4*u,0,0];aL=[-1.9*u,0,-.9*u];aR=[-.4*u,0,.3*u];bs=[1+.07*u,1+.03*u,1+.07*u];}
  else if(a==='Dizzy'){body=[s(t*3)*.08+.1,0,Math.cos(t*3)*.12];head=[.2+s(t*3-1)*.15,0,Math.cos(t*3-1)*.25];aL=[.25,0,-.5];aR=[.2,0,.45];an=[.35,0,0];be=[s(t*4)*.2,0,0];}
  S('root',root,rt);S('body',body,bt,bs);S('head',head);S('beard',be);S('armL',aL);S('armR',aR);S('tail',tl);S('cape',cp);S('anchor',an,[0,0,0],[as,as,as]);}};

/* ---------- enemies ---------- */
FR.touch=(e,dist)=>{const p=G.p;if(dist<e.r+2.6&&p.y<e.y+e.eh&&p.y+10>e.y){if(!p.hk&&p.vy<0&&p.y>e.y+e.eh*.55){p.vy=58;p.jumps=1;p.cut=true;damage(e,3+(G.gs&&G.gs.gloop?2:0),0,0);burst(p.x,p.y,p.z,[1,1,1],6,30,1);return false;}if(p.roll<=0){hurt(1,e.x,e.z);return true;}}return false;};
FR.sees=(e,dist,r)=>dist<r&&Math.abs(G.p.y-e.y)<26&&!(G.lockC&&Math.hypot(e.x-G.lockC.x,e.z-G.lockC.z)>G.lockC.r)&&!G.ride;
/* the pack circles you; one wolf after another crouches and leaps */
FR.wolf=(e,d,dx,dz,dist)=>{const I=e.I,p=G.p,F=G.fr||(G.fr={wolfT:0}),r0=I.ry;I.fst=1;e.st+=d;const go=s=>{e.state=s;e.st=0;e.fired=0;I.t=0;},turn=(a,k)=>{I.ry+=clamp(wrapA(a-I.ry),-d*k,d*k);};if(e.sl==null){e.sl=Math.random()*6.283;e.od=Math.random()<.5?1:-1;I.wp=Math.random()*6;}
 const pdir=Math.atan2(dx,dz),near=FR.sees(e,dist,e.al?125:88),run=v=>{const slow=v<24;I.anim=slow?'Stalk':'Move';I.wp+=d*(slow?1.6+v*.27:7+v*.2);};
 if(!e.state||e.state==='rest'){I.anim='Idle';if(near){e.al=1;for(const q of G.en)if(q.t==='wolf'&&!q.dead&&Math.hypot(q.x-e.x,q.z-e.z)<70)q.al=1;if(!(F.howl>0)){F.howl=1;setTimeout(()=>{if(F)F.howl=0;},6000);go('howl');}else go('stalk');return;}
  if(e.st>(e.wt||2)){e.st=0;e.wt=1.5+Math.random()*2.5;const hx2=e.home[0]-e.x,hz=e.home[1]-e.z;e.wa=Math.hypot(hx2,hz)>26?Math.atan2(hx2,hz):Math.random()<.5?null:Math.random()*6.283;}if(e.wa!=null){turn(e.wa,4);run(13);if(!eMove(e,Math.sin(I.ry)*13,Math.cos(I.ry)*13,d))e.wa=null;}}
 else if(e.state==='howl'){I.anim='Howl';turn(pdir,5);if(!e.fired){e.fired=1;SND&&SND.play('howl');}if(e.st>1.15)go('stalk');}
 else if(e.state==='stalk'){if(!near&&dist>130){go('rest');e.al=0;}else{e.sl+=d*e.od*.75;const R=27,tx=p.x+Math.sin(e.sl)*R,tz=p.z+Math.cos(e.sl)*R,ax=tx-e.x,az=tz-e.z,L=Math.hypot(ax,az)||1,sp=dist>50?48:L>9?36:18;e.sv=(e.sv||0)+(sp-(e.sv||0))*Math.min(1,d*5);run(e.sv);const mv=Math.atan2(ax,az);turn(L>7||dist>46?mv:mv+wrapA(pdir-mv)*.35,7);
   if(!eMove(e,ax/L*e.sv,az/L*e.sv,d)){e.od*=-1;e.sl+=e.od*.6;}
   if(e.cool<=0&&dist<44&&F.wolfT<=0){F.wolfT=.75;go('crouch');}e.cool-=d;}}
 else if(e.state==='crouch'){I.anim='Crouch';turn(pdir,8);if(!e.fired){e.fired=1;tone(150,0,.4,'sawtooth',.035,.8);}if(e.st>.5){const q=Math.atan2(p.x+p.vx*.22-e.x,p.z+p.vz*.22-e.z);e.lv=[Math.sin(q)*118,Math.cos(q)*118];I.ry=q;go('leap');burst(e.x,e.y+1,e.z,[1,1,1],10,34,1.2,60);tone(300,0,.2,'sawtooth',.04,.5);}}
 else if(e.state==='leap'){I.anim='Leap';I.look=0;const k=e.st/.42;eMove(e,...e.lv,d,1);if(!e.bit&&FR.touch(e,dist)){e.bit=1;coldAdd(.06);}if(k>=1){e.bit=0;e.cool=1.5+Math.random()*1.4;e.sl=Math.atan2(e.x-p.x,e.z-p.z);e.sv=30;go('land');burst(e.x,e.y+1,e.z,[1,1,1],10,30,1.2,60);}
  const g=groundAt(e.x,e.z,e.y+3);if(g>-900)e.y=g;Object.assign(I,{x:e.x,y:e.y+Math.sin(Math.min(1,k)*PI)*9,z:e.z});return;}
 else if(e.state==='land'){I.anim='Land';e.sv*=Math.exp(-7*d);eMove(e,Math.sin(I.ry)*e.sv,Math.cos(I.ry)*e.sv,d);if(G.pt.length<210&&e.sv>8)burst(e.x,e.y+.5,e.z,[1,1,1],1,16,1,50);if(e.st>.4)go('stalk');}
 // lean into turns, keep the eyes on the prey, breathe frost
 {const w=wrapA(I.ry-r0)/Math.max(d,.001),K=Math.min(1,d*8);I.bank=(I.bank||0)+(clamp(-w*.07,-.32,.32)-(I.bank||0))*K;I.look=(I.look||0)+((near?clamp(wrapA(pdir-I.ry),-1.1,1.1):0)-(I.look||0))*K;}
 if(near&&G.pt.length<200&&Math.random()<d*2.5)G.pt.push({x:e.x+Math.sin(I.ry)*13,y:e.y+10,z:e.z+Math.cos(I.ry)*13,vx:Math.sin(I.ry)*10,vy:4,vz:Math.cos(I.ry)*10,life:.6,max:.6,c:[.9,.96,1],s:1.4,g:-3});
 const g2=groundAt(e.x,e.z,e.y+3);if(g2>-900)e.y=g2;Object.assign(I,{x:e.x,y:e.y,z:e.z});FR.touch(e,dist);};
/* the warlock never hurries: he drifts at you with heavy pulls, the ground freezes under him. Staff slam = spikes racing at you, shards = six aimed ice shards, ring = cage of spikes with one gap */
FR.mage=(e,d,dx,dz,dist)=>{const I=e.I,p=G.p,rage=e.hp<=e.max*.5;I.fst=1;e.st+=d;e.cool-=d;const go=s=>{e.state=s;e.st=0;e.fired=0;I.t=0;},turn=k=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*k,d*k);},near=FR.sees(e,dist,e.al?130:105);
 if(!e.state)go('idle');I.look=(I.look||0)+((near?clamp(wrapA(Math.atan2(dx,dz)-I.ry),-.7,.7):0)-(I.look||0))*Math.min(1,d*5);
 const pull=()=>{const w0=I.mt||0;I.mt=(w0+d/(rage?1:1.25))%1;const v=(I.mt<.42?22:5)*(rage?1.25:1);eMove(e,Math.sin(I.ry)*v,Math.cos(I.ry)*v,d);if(I.mt<w0){G.fxs.push({id:'fcrack',x:e.x,y:e.y+.3,z:e.z,ry:Math.random()*6,t:0,life:1.8,s:.55});tone(70,0,.3,'sawtooth',.04,.6);if(dist<70)shake(.18);burst(e.x,e.y+1,e.z,[.8,.95,1],8,26,1.2,40);if(dist<20)coldAdd(.05);}};
 if(e.state==='idle'){I.anim='Idle';if(near){if(!e.al){e.al=1;tone(92,0,1.1,'sawtooth',.045,.8);}turn(2.6);if(dist>24){I.anim='March';pull();}else I.mt=0;
   if(e.cool<=0){e.n=(e.n||0)+1;go(dist<34?(e.n%2?'slam':'ring'):e.n%3===1?'slam':e.n%3===2?'shards':dist<90?'ring':'slam');}}else if(dist>150)e.al=0;}
 else if(e.state==='slam'){I.anim='Slam';if(e.st<.7)turn(3.4);if(!e.fired){e.fired=1;tone(120,0,.7,'sawtooth',.045,1.9);}if(e.st<.8&&G.pt.length<215&&Math.random()<d*40){const a=Math.random()*6.283;G.pt.push({x:e.x+Math.sin(a)*14,y:e.y+28+Math.random()*8,z:e.z+Math.cos(a)*14,vx:-Math.sin(a)*24,vy:4,vz:-Math.cos(a)*24,life:.5,max:.5,c:[.6,.95,1],s:1.3,g:0});}
  if(e.st>1&&e.fired<2){e.fired=2;const s=Math.sin(I.ry),c=Math.cos(I.ry),ix=e.x+s*22,iz=e.z+c*22;shake(1.3);sfx('thud');burst(ix,e.y+3,iz,[.8,.95,1],26,70,1.7,80);G.fxs.push({id:'fcrack',x:ix,y:e.y+.3,z:iz,ry:I.ry,t:0,life:2.2,s:1.1});if(Math.hypot(p.x-ix,p.z-iz)<11&&p.y-e.y<12&&p.y-e.y>-6&&p.roll<=0){hurt(1,e.x,e.z);coldAdd(.12);}
   for(const o of rage?[-.42,0,.42]:[0]){let y0=e.y;for(let k=1;k<=(o?6:9);k++){const a=I.ry+o,x=e.x+Math.sin(a)*(22+k*9),z=e.z+Math.cos(a)*(22+k*9),g=groundAt(x,z,y0+9);if(g<-900||Math.abs(g-y0)>9)break;y0=g;G.haz.push({k:'ispk',x,z,y:g,t:-(k-1)*.075,T:.38});}}}
  if(e.st>2){e.cool=(rage?1:1.7)+Math.random()*.8;go('idle');}}
 else if(e.state==='shards'){I.anim='Shards';turn(3);if(!e.fired){e.fired=1;I.shots=0;tone(700,0,.6,'triangle',.035,1.8);}for(let k=0;k<6;k++)if(e.st>.6+k*.14&&e.fired<k+2){e.fired=k+2;I.shots=k+1;const q=(k-2.5)*.42,s=Math.sin(I.ry),c=Math.cos(I.ry),ox=Math.sin(q)*9,sx=e.x+s*5+c*ox,sz=e.z+c*5-s*ox,a=Math.atan2(p.x+p.vx*.25-sx,p.z+p.vz*.25-sz);G.orbs.push({x:sx,y:Math.abs(p.y-e.y)<14?p.y+6:e.y+10,z:sz,vx:Math.sin(a)*92,vz:Math.cos(a)*92,life:1.6,m:'icelance',cold:.1});burst(sx,e.y+27,sz,[.75,.95,1],6,28,1.1,10);tone(1500-k*90,0,.12,'square',.03,.5);}if(e.st>1.95){I.shots=0;e.cool=(rage?1:1.6)+Math.random()*.8;go('idle');}}
 else if(e.state==='ring'){I.anim='Ring';turn(2.5);if(!e.fired&&e.st>.55){e.fired=1;const y=groundAt(p.x,p.z,p.y+6),gp=Math.floor(Math.random()*8);for(let k=0;k<8;k++){if(k===gp)continue;const a=k/8*6.283,x=p.x+Math.sin(a)*17,z=p.z+Math.cos(a)*17,g=groundAt(x,z,p.y+12);if(g>-900&&Math.abs(g-y)<14)G.haz.push({k:'ispk',x,z,y:g,t:-k*.03,T:.75});}if(y>-900)G.haz.push({k:'ispk',x:p.x,z:p.z,y,t:0,T:1.35});tone(420,0,.7,'triangle',.04,1.6);}if(e.st>1.75){e.cool=(rage?1.1:1.8)+Math.random();go('idle');}}
 const g2=groundAt(e.x,e.z,e.y+3);if(g2>-900)e.y=g2;Object.assign(I,{x:e.x,y:e.y,z:e.z});FR.touch(e,dist);
 if(G.pt.length<205&&Math.random()<d*12)G.pt.push({x:e.x+(Math.random()-.5)*10,y:e.y+1,z:e.z+(Math.random()-.5)*10,vx:(Math.random()-.5)*8,vy:3,vz:(Math.random()-.5)*8,life:.9,max:.9,c:[.8,.95,1],s:1.6,g:0});};
/* mini boss */
FR.jarlHide=e=>{if(e.aI)e.aI.s=0;for(const c of e.ch||[])c.s=0;};
FR.jarl=(e,d,dx,dz,dist)=>{const I=e.I,p=G.p,g0=e.gy,rage=e.hp<=e.max*.5,sp=rage?1.25:1;I.fst=1;e.st+=d;const go=s=>{e.state=s;e.st=0;e.fired=0;I.t=0;I.k=0;},put2=()=>Object.assign(I,{x:e.x,y:e.y,z:e.z}),turn=k=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*k,d*k);};
 if(!e.aI){e.aI=mkInst('f_anchor',e.x,g0,e.z,0,'Still',{s:0});e.ch=[];G.insts.push(e.aI);for(let k=0;k<9;k++){const c=mkInst('f_chain',e.x,g0,e.z,0,'Still',{s:0});e.ch.push(c);G.insts.push(c);}insts=G.insts;}
 if(e.state==='wait'){I.anim='Sleep';I.ry=PI;I.noA=null;e.x=e.home[0];e.z=e.home[1];e.y=g0;put2();if(dist<130&&Math.random()<d*2.2)G.pt.push({x:e.x+4,y:e.y+36,z:e.z-8,vx:5,vy:9,vz:0,life:1.6,max:1.6,c:[1,1,1],s:2,g:-3});if(dist<80&&Math.floor(G.time/2.6)!==Math.floor((G.time-d)/2.6))tone(70,0,1.1,'sawtooth',.03,1.5);
  if(p.z>317.5*BS&&Math.hypot(p.x-52.5*BS,p.z-327.5*BS)<9*BS&&Math.abs(p.y-g0)<16){go('intro');G.mini=e;e.lock=1;G.lockC={x:52.5*BS,z:327.5*BS,r:10.4*BS};mbBanner(true,'Jarl Brumtusk');sfx('rumble');}return;}
 if(e.state==='intro'){if(e.st<.9){I.anim='Sleep';shake(.15);}else{I.anim='Horn';I.k=clamp((e.st-.9)/1.7,0,1);if(!e.fired){e.fired=1;sfx('roar');shake(1.2);$('bossn').textContent='Jarl Brumtusk';$('boss').classList.add('on');for(let q=0;q<14;q++)burst(e.x+(Math.random()-.5)*90,g0+40,e.z+(Math.random()-.5)*60,[.85,.95,1],2,20,1.4,80);toast('Who wakes the Jarl of Frosthold?!',2.2);}}if(e.st>2.7){go('idle');setTimeout(()=>mbBanner(false),300);}put2();return;}
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';if(rage&&!e.raged){e.raged=1;toast('The Jarl is furious!',1.5);shake(1.2);}I.tint=rage?[.5,.85,1,.08+.06*Math.sin(G.time*8)]:null;
 const L=G.lockC||{x:e.home[0],z:e.home[1],r:62},hand=()=>[e.x+Math.cos(I.ry)*15,e.z-Math.sin(I.ry)*15];
 if(e.state==='idle'){turn(4);if(dist>27){I.anim='Move';eMove(e,Math.sin(I.ry)*17*sp,Math.cos(I.ry)*17*sp,d);}else I.anim='Idle';if(e.st>(rage?.65:1)){const cyc=['sweep','throw','slide','flop','throw','sweep','flop','slide'];const hornAt=e.max*(e.horns?.3:.68);if(e.hp<hornAt&&(e.horns||0)<2){e.horns=(e.horns||0)+1;go('horn');}else{let n=cyc[(e.cyc=(e.cyc||0)+1)%cyc.length];if(n==='sweep'&&dist>44)n='throw';go(n);}}}
 else if(e.state==='sweep'){const T=1.25/sp;I.anim='Sweep';I.k=e.st/T;if(I.k<.36)turn(5);if(!e.fired){e.fired=1;tone(120,0,.5,'sawtooth',.05,1.5);G.fxs.push({id:'ring',x:e.x,y:g0+.4,z:e.z,ry:0,t:0,life:.5,s:2.1,grow:.05});if(!e.tipS){e.tipS=1;toast('Jump over the anchor!',1.4);}}
  if(I.k>.42&&e.fired<2){e.fired=2;G.fxs.push({id:'farc',x:e.x,y:g0+4,z:e.z,ry:I.ry,t:0,life:.35,s:.75});tone(200,0,.35,'sawtooth',.06,.4);shake(.7);}
  if(I.k>.42&&I.k<.7){if(G.pt.length<220){const a=I.ry+(I.k-.42)/.28*PI*2,r=30;G.pt.push({x:e.x+Math.sin(a)*r,y:g0+3,z:e.z+Math.cos(a)*r,vx:0,vy:10,vz:0,life:.4,max:.4,c:[.8,.95,1],s:2.2,g:0});}if(dist<34&&p.y-g0<8&&p.roll<=0){hurt(1,e.x,e.z);coldAdd(.08);}}if(I.k>=1)go('idle');}
 else if(e.state==='throw'){const T=2.1/sp,k=I.k=e.st/T;I.anim='Throw';if(k<.3){turn(6);const [hx2,hz]=hand();if(Math.floor(e.st*14)!==Math.floor((e.st-d)*14))for(let q=1;q<=6;q++)G.fxs.push({id:'imark',x:e.x+Math.sin(I.ry)*q*13,y:g0+.3,z:e.z+Math.cos(I.ry)*q*13,ry:q,t:0,life:.12,s:.22});}
  if(k>=.36){if(!e.fired){e.fired=1;e.ta=I.ry;tone(260,0,.4,'sawtooth',.06,.5);shake(.4);}const out=k<.52?(k-.36)/.16:k<.7?1:Math.max(0,1-(k-.7)/.15),mx=(()=>{let r=20;while(r<104&&Math.hypot(e.x+Math.sin(e.ta)*r-L.x,e.z+Math.cos(e.ta)*r-L.z)<L.r-3)r+=3;return r;})();if(!e.mx||e.fired===1&&k<.37)e.mx=mx;const r=12+(e.mx-12)*Math.sin(out*PI/2),ax=e.x+Math.sin(e.ta)*r,az=e.z+Math.cos(e.ta)*r;
   I.noA=out>0?1:0;Object.assign(e.aI,{x:ax,y:g0+7,z:az,ry:e.ta,s:out>0?.8:0});e.ch.forEach((c,i)=>{const q=(i+.7)/9.4*r;Object.assign(c,{x:e.x+Math.sin(e.ta)*q,y:g0+7+Math.sin(i+G.time*20)*.4,z:e.z+Math.cos(e.ta)*q,ry:e.ta,s:out>0?1:0});});
   if(k>.52&&e.fired<2){e.fired=2;shake(1.2);sfx('thud');burst(ax,g0+5,az,[.85,.96,1],24,60,1.6,80);for(let q=-1;q<=1;q++)G.haz.push({k:'ispk',x:ax+Math.cos(e.ta)*q*14,z:az-Math.sin(e.ta)*q*14,y:g0,t:0,T:.4});}
   if(out>0&&p.y-g0<11&&p.roll<=0){const u=(p.x-e.x)*Math.sin(e.ta)+(p.z-e.z)*Math.cos(e.ta),w=Math.abs((p.x-e.x)*Math.cos(e.ta)-(p.z-e.z)*Math.sin(e.ta));if(u>4&&u<r+9&&w<(u>r-9?10:3.6)){hurt(1,ax,az);}}
   if(rage&&k>.6&&k<.72){const v=Math.min(260,(e.mx-26)/(.12*T));if(e.mx>40)eMove(e,Math.sin(e.ta)*v,Math.cos(e.ta)*v,d);e.mx=Math.max(20,e.mx-v*d);e.yank=1;}else if(e.yank&&k>=.72){e.yank=0;G.rings.push({x:e.x,y:g0,z:e.z,r:8,v:56,life:.95,m:'fwave'});shake(1.1);sfx('thud');}}
  if(k>=1){FR.jarlHide(e);I.noA=null;go('idle');}}
 else if(e.state==='slide'){I.anim='Slide';if(e.st<.75){I.sl=e.st/.75;turn(5);if(!e.fired){e.fired=1;tone(180,0,.7,'sawtooth',.05,1.6);if(!e.tipB){e.tipB=1;toast('Belly slide! He gets dizzy at the end.',1.8);}}if(Math.random()<d*30)burst(e.x-Math.sin(I.ry)*18,g0+1,e.z-Math.cos(I.ry)*18,[1,1,1],2,30,1.5,60);e.rv=null;}
  else{I.sl=1;if(!e.rv){const a=Math.atan2(dx,dz);e.rv=[Math.sin(a),Math.cos(a)];e.bn=0;}const v=118*sp,nx=e.x+e.rv[0]*v*d,nz=e.z+e.rv[1]*v*d;I.ry=Math.atan2(...e.rv);
   if(Math.hypot(nx-L.x,nz-L.z)>L.r-9||e.st>5){e.bn++;shake(1.3);sfx('thud');burst(nx,g0+6,nz,[.9,.97,1],24,60,1.7,80);for(let q=0;q<(rage?4:2);q++){const a=Math.random()*6.283,r=Math.random()*L.r*.8;G.haz.push({k:'ice',x:L.x+Math.cos(a)*r,z:L.z+Math.sin(a)*r,y:g0,t:-q*.12,T:.95});}if(e.bn>=(rage?4:3)||e.st>5){go('dizzy');e.y=g0;put2();return;}const a=Math.atan2(p.x-e.x,p.z-e.z);e.rv=[Math.sin(a),Math.cos(a)];}
   else{e.x=nx;e.z=nz;}if(G.pt.length<222)for(const s of [-1,1])G.pt.push({x:e.x+Math.cos(I.ry)*s*9,y:g0+1,z:e.z-Math.sin(I.ry)*s*9,vx:Math.cos(I.ry)*s*30,vy:22,vz:-Math.sin(I.ry)*s*30,life:.45,max:.45,c:[1,1,1],s:1.7,g:80});if(dist<17&&p.y-g0<15&&p.roll<=0){hurt(1,e.x,e.z);coldAdd(.08);}}}
 else if(e.state==='dizzy'){I.anim='Dizzy';if(Math.random()<d*12){const a=G.time*6;G.pt.push({x:e.x+Math.cos(a)*11,y:e.y+42,z:e.z+Math.sin(a)*11,vx:0,vy:2,vz:0,life:.4,max:.4,c:[1,.9,.3],s:1.5,g:0});}if(e.st>(rage?1.9:2.5))go('idle');}
 else if(e.state==='flop'){const T=1.75/sp,k=I.k=e.st/T;I.anim='Flop';if(k<.3){turn(5);if(!e.fired){e.fired=1;tone(160,0,.4,'square',.04,1.8);}}
  else if(k<.6){if(!e.fl){e.fl=[e.x,e.z];const a=[p.x+p.vx*.3-L.x,p.z+p.vz*.3-L.z],m=Math.min(1,(L.r-12)/(Math.hypot(...a)||1));e.ft=[L.x+a[0]*m,L.z+a[1]*m];}const q=(k-.3)/.3;e.x=e.fl[0]+(e.ft[0]-e.fl[0])*q;e.z=e.fl[1]+(e.ft[1]-e.fl[1])*q;e.y=g0+Math.sin(q*PI)*34;if(Math.floor(e.st*16)!==Math.floor((e.st-d)*16))G.fxs.push({id:'imark',x:e.ft[0],y:g0+.4,z:e.ft[1],ry:G.time*3,t:0,life:.12,s:.8});}
  else{e.y=g0;if(e.fired<2){e.fired=2;e.fl=null;shake(2);G.hitstop=.05;sfx('thud');burst(e.x,g0+2,e.z,[.95,.98,1],40,80,2.2,80);G.rings.push({x:e.x,y:g0,z:e.z,r:10,v:60,life:1,m:'fwave'});if(rage)G.later.push&&setTimeout(()=>{if(!e.dead&&G.mini===e)G.rings.push({x:e.x,y:g0,z:e.z,r:10,v:60,life:1,m:'fwave'});},420);G.fxs.push({id:'fcrack',x:e.x,y:g0+.3,z:e.z,ry:Math.random()*6,t:0,life:1.6,s:1.3});if(Math.hypot(p.x-e.x,p.z-e.z)<19&&p.y-g0<14&&p.roll<=0)hurt(1,e.x,e.z);}if(k>=1)go('idle');}}
 else if(e.state==='horn'){const T=1.9,k=I.k=e.st/T;I.anim='Horn';if(k>.25&&!e.fired){e.fired=1;tone(196,0,1.1,'sawtooth',.06,1.02);tone(294,.1,1,'sawtooth',.045,1.02);shake(.8);toast('He howls for his wolves!',1.6);e.kids=(e.kids||[]).filter(b=>!b.dead);for(let q=0;q<2;q++){const a=q*PI+.6,x=L.x+Math.cos(a)*42,z=L.z+Math.sin(a)*38,b=spawnEnemy('wolf',x,z);b.al=1;b.state='stalk';b.lock=1;e.kids.push(b);burst(x,b.y+4,z,[1,1,1],20,50,1.6,60);}}if(k>=1)go('idle');}
 [e.x,e.z]=inArena(e.x,e.z,8);put2();if(e.state!=='dizzy'&&e.state!=='flop'&&dist<e.r+3&&p.y-e.y<26&&p.roll<=0)hurt(1,e.x,e.z);};
FR.jarlDead=e=>{FR.jarlHide(e);G.mini=null;G.lockC=null;mbBanner(false);$('boss').classList.remove('on');shake(2.4);G.hitstop=.2;for(const b of e.kids||[])if(!b.dead)kill(b);burst(e.x,e.y+16,e.z,[.8,.95,1],60,95,2.6);toast('Jarl Brumtusk is beaten! The back gate shatters.',3);
 addPk('key',e.x,e.y+14,e.z);const q=G.pk[G.pk.length-1];q.vx=(G.p.x-e.x)*.3;q.vz=(G.p.z-e.z)*.3;q.vy=70;for(let k=0;k<10;k++){const an=k/10*6.283;addPk('gem',e.x,e.y+10,e.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(an)*26;g.vz=Math.sin(an)*26;g.vy=60;G.gemTotal++;}if(Math.random()<.6)dropGearR(e.x,e.y+12,e.z,Math.floor(Math.random()*3),G.p.x,G.p.z);LF.openDoor(LF.door('g_jarl'));};
window.FR=FR;BRANCHES[6]=BR6;
/* ===== end of Frostbite Peaks ===== */
const ROUTE5=[[30,9,6,9,'town'],[36,24,7,4,''],[46,34,9,2.4,'wind'],[52,48,10,2.2,'wind'],[50,60,10,2.6,'wind'],[40,76,5,6,'basin'],[30,90,5,3,'slot'],[16,98,6,1.8,'slot'],[10,112,6,2,'slot'],[18,126,6,6,'ruins'],[40,140,6,13,'hub'],[40,158,6,2.4,'door'],[38,172,7,4,''],[36,186,8,5,'climb'],[44,206,10,5,'climb'],[40,228,11,4,'avenue'],[44,250,11,4,'avenue'],[44,280,11,16,'arena']];
const CHASM=k=>k==='bridge'||k==='trestle';
function buildShaft(){const S=SHAFT={x:30,z:201,R:16,h0:7,h1:12,pts:[],sup:[],spur:null},LV=(S.h1-S.h0);
 for(let z=Math.floor(S.z-S.R-4);z<=S.z+S.R+4;z++)for(let x=Math.floor(S.x-S.R-4);x<=S.x+S.R+4;x++){if(x<0||x>=LW||z<0||z>=LL)continue;const dx=x+.5-S.x,dz=z+.5-S.z,dC=Math.hypot(dx,dz),an=Math.atan2(dz,dx);
  if(dC<S.R){for(let y=0;y<LH;y++)gset(x,y,z,y===0?14:y===1?15:0);FALL[z*LW+x]=2;continue;}
  if(dC<S.R+3.5){const tun=Math.abs(wrapA(an-PI/2))*dC<2.2?S.h1:Math.abs(wrapA(an+PI/2))*dC<2.2?S.h0:0,cs=(-dx-dz)*.707/dC;
   let H=tun;if(!tun)H=cs>.35?S.h0-2+hx(x,z,3)%2:cs<-.1?LH-2-hx(x,z,4)%3:Math.round(S.h0+(LH-2-S.h0)*(.35-cs)/.45);
   for(let y=0;y<LH;y++)gset(x,y,z,y<H?(tun&&y===H-1?13:14):0);FALL[z*LW+x]=0;}}
 const pl=(x,z,h)=>{x=Math.floor(x);z=Math.floor(z);if(fl(x,z)===2)gset(x,h-1,z,5);};
 const Hu=u=>S.h0+Math.min(LV,Math.floor(u*(LV+1))),N=3200,SW=PI*3;
 for(let i=0;i<=N;i++){const u=i/N,th=-PI/2+u*SW,r=14.5-6*u,cx=S.x+Math.cos(th)*r,cz=S.z+Math.sin(th)*r,h=Hu(u),seg=u*16%1,gap=u>.04&&u<.96&&seg>.8&&seg<.93;
  if(i%40===0)S.pts.push([cx,cz,h,u,th,r,gap]);if(gap)continue;for(let a=-1.2;a<=1.21;a+=.3)pl(cx+Math.cos(th)*a,cz+Math.sin(th)*a,h);
  if(i%150===75)S.sup.push([cx+Math.cos(th)*1.1,cz+Math.sin(th)*1.1,h]);
  if(i%3===0){const tx=-Math.sin(th),tz=Math.cos(th);for(const sd of [-.27,.27])RAILS.push([(cx+Math.cos(th)*sd)*BS,h*BS,(cz+Math.sin(th)*sd)*BS,'#b8bcc8']);if(i%9===0)for(let q=-3;q<=3;q++)RAILS.push([cx*BS+Math.cos(th)*q,h*BS-1,cz*BS+Math.sin(th)*q,'#7a4a24']);}}
 // entry walk, exit bridge (crosses over the first lap), treasure spur to the centre tower
 for(let r=14.5;r<=17;r+=.3)for(let a=-1.2;a<=1.21;a+=.3)pl(S.x+a,S.z-r,S.h0);
 for(let r=8.2;r<=17;r+=.25){for(let a=-1.2;a<=1.21;a+=.3)pl(S.x+a,S.z+r,S.h1);for(const sd of [-.27,.27])RAILS.push([(S.x+sd)*BS,S.h1*BS,(S.z+r)*BS,'#b8bcc8']);if(Math.round(r*4)%3===0)for(let q=-3;q<=3;q++)RAILS.push([S.x*BS+q,S.h1*BS-1,(S.z+r)*BS,'#7a4a24']);}
 const su=.83,sth=-PI/2+su*SW,sh=Hu(su);S.spur=[sth,sh];for(let r=2;r<=9.6;r+=.25){if(r>4.8&&r<6.4)continue;for(let a=-.9;a<=.91;a+=.3)pl(S.x+Math.cos(sth)*r-Math.sin(sth)*a,S.z+Math.sin(sth)*r+Math.cos(sth)*a,sh);}
 for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){const d=Math.hypot(x,z);if(d<2.8)pl(S.x+x,S.z+z,sh);if(d<1.3)for(let y=1;y<sh-1;y++)gset(Math.floor(S.x+x),y,Math.floor(S.z+z),12);}
 for(const [x,z,h] of S.sup){const bx=Math.floor(x),bz=Math.floor(z);if(fl(bx,bz)!==2||gget(bx,h-1,bz))continue;for(let y=1;y<h-1;y++)gset(bx,y,bz,12);}
 const far=a=>Math.hypot(a[0]/BS-S.x,a[2]/BS-S.z)>S.R+3.6;TREES=TREES.filter(far);BEAMS=BEAMS.filter(b=>Math.hypot((b[0]+b[2])/2/BS-S.x,(b[1]+b[3])/2/BS-S.z)>S.R+3.6);
 G.lspouts=[];for(let k=0;k<5;k++){const an=PI*.2+k*.3+(k>2?.25:0),x=Math.floor(S.x+Math.cos(an)*(S.R+.6)),z=Math.floor(S.z+Math.sin(an)*(S.R+.6));G.lspouts.push([x,z]);}}
function buildArena(){const A=AR,mine=A.mine,hi=A.h,N=mine?10:12,R=A.r-.35,aT=A.aE+PI;
 if(THEME==='crystal'){A.crystal=true;A.cpil=[];const h2=hi-7;for(let k=0;k<6;k++){const an=A.aE+PI/6+k*PI/3,cx=Math.round(A.x+Math.cos(an)*9.5),cz=Math.round(A.z+Math.sin(an)*9.5),cells=[];for(let dz=-1;dz<1;dz++)for(let dx=-1;dx<1;dx++)for(let y=hi;y<hi+4;y++){gset(cx+dx,y,cz+dz,23);cells.push([cx+dx,y,cz+dz]);}A.cpil.push({x:cx,z:cz,cells,up:true,alive:true});}
  for(let k=0;k<4;k++){const an=A.aE+k*PI/2,cx=Math.round(A.x+Math.cos(an)*8.5),cz=Math.round(A.z+Math.sin(an)*8.5),cells=[];for(let dz=-1;dz<1;dz++)for(let dx=-1;dx<1;dx++)for(let y=h2;y<hi-1;y++){gset(cx+dx,y,cz+dz,23);cells.push([cx+dx,y,cz+dz]);}A.cpil.push({x:cx,z:cz,cells,up:false,alive:true});}
  A.saved=[];for(let z=Math.floor(A.z-A.r-1);z<=A.z+A.r+1;z++)for(let x=Math.floor(A.x-A.r-1);x<=A.x+A.r+1;x++)for(let y=0;y<LH;y++)A.saved.push(gget(x,y,z));return;}
 if(A.frost){for(let k=0;k<14;k++){const an=A.aE+(k+.5)/14*6.283;if(Math.abs(wrapA(an-A.aE))<.4)continue;const x=Math.floor(A.x+Math.cos(an)*(A.r-.6)),z=Math.floor(A.z+Math.sin(an)*(A.r-.6));for(let y=A.h;y<A.h+3;y++)gset(x,y,z,35);A.pil.push([x,z,A.h+3,an]);}
  // big ice pillars to hide behind from the frost breath; Rimefang smashes them when it charges into one
  A.ip=[];for(let k=0;k<9;k++){const an=A.aE+PI+(k-4)*.62+(k%2?.18:-.1),r=k%3===0?8.5:k%3===1?13.5:16.5;if(Math.abs(wrapA(an-A.aE))<.55)continue;const px=A.x+Math.cos(an)*r,pz=A.z+Math.sin(an)*r,H=4+k%3;
   for(let z=Math.floor(pz-1.3);z<=pz+1.3;z++)for(let x=Math.floor(px-1.3);x<=px+1.3;x++){if(Math.hypot(x+.5-px,z+.5-pz)>1.45)continue;for(let y=A.h;y<A.h+H-(hx(x,z,2)%2);y++)gset(x,y,z,y===A.h+H-1?33:35);}A.ip.push([px,pz]);}return;}
 if(A.thorn){for(let k=0;k<9;k++){const an=A.aE+(k+.5)/9*6.283;if(Math.abs(wrapA(an-A.aE))<.5)continue;const x=Math.floor(A.x+Math.cos(an)*(A.r-.6)),z=Math.floor(A.z+Math.sin(an)*(A.r-.6));for(let y=hi;y<hi+2;y++)gset(x,y,z,12);A.pil.push([x,z,hi+2,an]);}return;}
 for(let k=0;k<N;k++){const an=A.aE+(k+.5)/N*6.283;if(Math.abs(wrapA(an-A.aE))<.45)continue;if(!mine&&Math.abs(wrapA(an-aT))<.4)continue;
  const x=Math.floor(A.x+Math.cos(an)*R),z=Math.floor(A.z+Math.sin(an)*R),H=k%2?4:5;let base=hi;while(base<LH-1&&SOLID(gget(x,base,z)))base++;
  for(let y=base;y<hi+H&&y<LH;y++)gset(x,y,z,A.thorn?(y===hi+H-1?8:12):y===hi+H-1?7:mine?14:(hx(x,y,z)%3?10:7));A.pil.push([x,z,hi+H,an]);}
 for(let i=0;i<A.pil.length;i+=2){const a=A.pil[i],b=A.pil[(i+1)%A.pil.length];const da=wrapA(b[3]-a[3]);if(da<0||da>1.2)continue;const y=Math.min(a[2],b[2]);
  for(let q=0;q<=14;q++){const an=a[3]+da*q/14,x=Math.floor(A.x+Math.cos(an)*R),z=Math.floor(A.z+Math.sin(an)*R);if(!SOLID(gget(x,y,z)))gset(x,y,z,7);}}
 if(!mine&&!A.thorn){const tx=Math.floor(A.x+Math.cos(aT)*(A.r+.2)),tz=Math.floor(A.z+Math.sin(aT)*(A.r+.2)),fx=Math.cos(aT),fz=Math.sin(aT);A.thr=[tx,tz];
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const x=tx+dx,z=tz+dz,back=dx*fx+dz*fz>.5,side=!back&&Math.abs(dx*fz-dz*fx)>.5,H=back?4:side?2:1;for(let y=hi;y<hi+H;y++)gset(x,y,z,back&&y===hi+H-1?8:7);}}
 else for(let k=0;k<16;k++){const an=k/16*6.283+.2,r=A.r+.3+hx(k,4)%2,x=Math.floor(A.x+Math.cos(an)*r),z=Math.floor(A.z+Math.sin(an)*r);let top=0;for(let y=LH-1;y>=0;y--)if(SOLID(gget(x,y,z))){top=y+1;break;}TREES.push([x*BS+3,top*BS,z*BS+3,-2]);}}
function arenaDeco(v,x,z,top){const A=AR,cx=A.x*BS,cz=A.z*BS,dA=Math.hypot(x+.5-A.x,z+.5-A.z);if(dA>A.r-2.6)return;
 for(let k=0;k<6;k++)for(let j=0;j<6;j++){const px=x*BS+j,pz=z*BS+k,u=px+.5-cx,w=pz+.5-cz,r=Math.hypot(u,w),an=Math.atan2(w,u);let c=null,g=0;
  if(A.mine){const R=(A.r-3.4)*BS;if(Math.abs(r-R)<.7||Math.abs(r-R+3)<.5){c='#c46bff';g=1;}
   else if(r<R-3){const Q=R-3;for(let q=0;q<6;q++){const a0=q*PI/3+PI/6,a1=a0+2*PI/3,ax=Math.cos(a0)*Q,az=Math.sin(a0)*Q,ex=Math.cos(a1)*Q-ax,ez=Math.sin(a1)*Q-az,t=clamp(((u-ax)*ex+(w-az)*ez)/(ex*ex+ez*ez),0,1);if(Math.hypot(u-ax-ex*t,w-az-ez*t)<.6){c=q%2?'#ffd0ff':'#a64dff';g=1;break;}}
    if(!c&&r<4&&hx(px,pz,2)%3===0){c='#ffffff';g=1;}}}
 else if(A.frost){if(gget(x,top-1,z)===9)continue;const sf=Math.abs(Math.sin(an*3))<.05&&r<12&&r>2;if(Math.abs(r-13)<.5||Math.abs(r-6.5)<.4&&Math.floor(an*12/PI)%2)c='#9af0ff';else if(sf)c='#c8f0ff';else if(r<2.4){c=hx(px,pz,1)%2?'#e8fbff':'#9adcfc';g=1;}else if(hx(px,pz,7)%71===0){c='#ffffff';g=1;}}
 else if(A.thorn){const rr=Math.abs(Math.sin(an*3+r*.18));if(Math.abs(r-14)<.7)c='#ff8a3c';else if(r<12&&r>3&&rr<.09){c='#5a3420';}else if(r<12&&r>3&&rr<.16)c='#8a5a30';else if(r<3.2){c=hx(px,pz,1)%3?'#ffb03a':'#ff6a1a';g=1;}else if(hx(px,pz,7)%61===0){c='#ff9a3a';g=1;}}
  else{if(Math.abs(r-13)<.6)c='#ffd34e';else if(r<11&&r>3&&Math.abs(Math.sin(an*4))>.93)c='#ff9ec4';else if(r<3)c=hx(px,pz,1)%2?'#ffd34e':'#ffe9a0';
   else if(Math.abs(r-(A.r-3.2)*BS)<.6&&Math.floor(an*20/PI)%2)c='#f4ede0';else if(hx(px,pz,7)%97===0){c='#7cff6a';g=1;}}
  if(c)put(v,px,top-1,pz,c,g);}}
// outside the playable grid the land keeps going: the edge row continues for two blocks, then rises into hills or cave walls
function outH(x,z){const k=(x+64)*8192+(z+64);let h=OUTH.get(k);if(h!==undefined)return h;const cx=clamp(x,0,LW-1),cz=clamp(z,0,LL-1),dist=Math.max(Math.abs(x-cx),Math.abs(z-cz));
 let top=0;for(let y=LH-1;y>=0;y--)if(SOLID(GR[gi(cx,y,cz)])){top=y+1;break;}if(top<3)top=6;
 h=dist<=2?-1:Math.min(LH-2,top+3+Math.floor((dist-2)/3)+hx(x,z,77)%3+(THEME==='mine'?2:0));OUTH.set(k,h);return h;}
function outT(x,y,z){const h=outH(x,z);if(h<0){const t=GR[gi(clamp(x,0,LW-1),y,clamp(z,0,LL-1))];return t===5||t===15?0:t;}
 if(y>=h)return 0;const mine=THEME==='mine';if(mine)return 14;if(THEME==='crystal')return 21;if(THEME==='dunes')return y>=h-1?25:26;if(THEME==='frost')return y>=h-1?33:34;if(THEME==='thorn')return y>=h-3?16:3;const dep=h-1-y;return dep===0?1:dep<=2?2:(hx(x,y,z)%5===0?10:3);}
function loadLevel(n){for(const st of levelSteps(n))st.f();}
let DFN5=null;
function LFT(x,z,s,d,hi,edge){const mn=THEME==='mine',base=mn?14:3,flr=mn?13:19,wallT=mn?14:16,col=(H,top)=>{for(let y=0;y<H;y++)gset(x,y,z,y===H-1?top:base);};
 if(DFN5&&s.kind!=='arena'){let F=null,df=0;for(const n of DFN5){const q=Math.hypot(x-n[0],z-n[1]);if(q<=n[3]+3){F=n;df=q;break;}}
  if(F){const h=F[2],r=F[3];if(df<=r){col(h,Math.floor(df)%3===0&&df>1.5?(mn?7:4):flr);if(df>r-1.2&&hx(x,z,13)%5===0)TREES.push([x*BS+3,h*BS,z*BS+3,mn?-3:-12]);return true;}
   if(d>s.r+.3&&!edge){col(h+4,wallT);return true;}}}
 if(edge)return false;
 if(s.kind==='door'){if(d<=s.r){col(hi,flr);return true;}if(d<=s.r+4){col(hi+4,wallT);return true;}}
 if(s.kind==='pit'||s.kind==='crpit'){if(d<=s.r+(s.kind==='pit'?2.5:2.2)){FALL[z*LW+x]=1;gset(x,0,z,base);gset(x,1,z,9);return true;}if(d<=s.r+6){col(hi+2,wallT);return true;}}
 if(s.kind==='slide'){if(d<=s.r){col(hi,flr);return true;}if(d<=s.r+2.2){col(hi+2,wallT);return true;}}
 return false;}
// Frostbite Peaks terrain: a climb from the snowy village over switchbacks, a frozen lake, a gorge, rope bridges and a glacier to the summit
// snowy pines (-40), frost boulders (-41), ice spires (-42), frozen dead trees (-43), snowdrifts (-44)
function frostTree(v,x,y,z,k){
 if(k===-40){const H=14+hx(x,z,1)%10;for(let q=0;q<H-2;q++)put(v,x,y+q,z,q%3?'#5a3e2a':'#4a3220');
  for(let q=3;q<H;q++){const r=Math.max(0,Math.round((H-q)*.42+(q%3===0?1:0)));for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){const dd=Math.abs(dx)+Math.abs(dz)*.9+(hx(x+dx,q,z+dz)%3)*.3;if(dd>r+.2||(dx===0&&dz===0&&q<H-2))continue;
   const top=q%3===0||dd>r-.8&&hx(x+dx,q,z+dz)%3===0;put(v,x+dx,y+q,z+dz,top?(hx(dx,q,dz)%4?'#f4f8ff':'#d8e6f8'):dd>r-1?'#2e5a46':(q+dx)%2?'#244a3a':'#1e4034');}}
  put(v,x,y+H,z,'#ffffff');return;}
 if(k===-41){const R=2+hx(x,z,2)%3;for(let dy=0;dy<=R;dy++)for(let dz=-R;dz<=R;dz++)for(let dx=-R;dx<=R;dx++){const q=(dx*dx+dz*dz)/(R*R)+(dy*dy)/((R*.8)**2);if(q>1+(hx(x+dx,dy,z+dz)%3)*.12)continue;const top=dy>=R*.8-.5-(hx(dx,dz,4)%2);put(v,x+dx,y+dy,z+dz,top?'#f4f8ff':hx(x+dx,y+dy,z+dz)%3?'#6a7890':'#58647c');}return;}
 if(k===-42){const H=8+hx(x,z,3)%10;for(let q=0;q<H;q++){const w=q<H*.35?1:q<H*.75?.6:0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(Math.abs(dx)+Math.abs(dz)>w*2)continue;put(v,x+dx,y+q,z+dz,q>H-3?'#e8fbff':(dx+dz+q)%3?'#8cd8ff':'#5ab0e8',q>H-3?1:0);}}
  for(const sd of [-1,1]){const h2=3+hx(x,z,sd+5)%4;for(let q=0;q<h2;q++)put(v,x+sd*2,y+q,z+(sd>0?1:-1),q===h2-1?'#e8fbff':'#7ac8f4',q===h2-1?1:0);}return;}
 if(k===-43){const H=8+hx(x,z,4)%5;for(let q=0;q<H;q++){put(v,x,y+q,z,q%4?'#6a5a52':'#584840');if(q>2&&q%3===0)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])if(hx(x+a,q,z+b)%2){for(let l=1;l<=3;l++)put(v,x+a*l,y+q+(l>>1),z+b*l,l===3?'#ffffff':'#6a5a52');put(v,x+a,y+q+1,z+b,'#f4f8ff');}}put(v,x,y+H,z,'#f4f8ff');return;}
 if(k===-44){const R=3+hx(x,z,5)%3;for(let dz=-R;dz<=R;dz++)for(let dx=-R-1;dx<=R+1;dx++){const r=Math.hypot(dx*.8,dz);if(r>R)continue;const h=Math.round((1-r/R)*2.2);for(let dy=0;dy<=h;dy++)put(v,x+dx,y+dy,z+dz,dy===h?(hx(dx,dz,6)%5?'#f4f8ff':'#ffffff'):'#dce8f6',dy===h&&hx(dx,dz,6)%23===0?1:0);}
  if(hx(x,z,7)%2)for(let q=0;q<3;q++)put(v,x+1,y+2+q,z,'#7a6a50');return;}}
let LILY=[];
function buildLevel(){GR.fill(0);LILY=[];SAMP=[];DFN5=(LVL>=2)?[...ROUTE,...(BRANCHES[LVL]||[]).flat()].filter(n=>['hub','lockin','plates','shrine','room','hall'].includes(n[4])):null;TREES=[];RAILS=[];BEAMS=[];RUNS=[];const mine=THEME==='mine';
 for(let i=1;i<ROUTE.length;i++){const a=ROUTE[i-1],b=ROUTE[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L*4),railish=b[4]==='rail'||b[4]==='trestle';
  for(let k=0;k<=n;k++){const t=k/n,u=railish||LVL===6&&FR.STR.has(b[4])?0:sn(t*PI)*(hx(i,3)%2?1:-1)*Math.min(3,L*.12);const nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;
   SAMP.push({x:a[0]+(b[0]-a[0])*t+nx*u,z:a[1]+(b[1]-a[1])*t+nz*u,h:a[2]+(b[2]-a[2])*(railish?t:ease(t)),r:(t<.15?a[3]:t>.85?b[3]:Math.min(a[3],b[3])+(a[4]==='lake'&&b[4]==='lake'?Math.max(a[3],b[3])-Math.min(a[3],b[3]):0))+sn(k*.37+i)*.6,kind:(t>.85?b[4]:t<.15&&!CHASM(a[4])&&!(railish&&a[4]!=='rail')?a[4]:b[4]),seg:i,t});}}
 SAMPB=[];for(const br of BRANCHES[LVL]||[])for(let i=1;i<br.length;i++){const a=br[i-1],b=br[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L*4);for(let k=0;k<=n;k++){const t=k/n;SAMPB.push({x:a[0]+(b[0]-a[0])*t,z:a[1]+(b[1]-a[1])*t,h:a[2]+(b[2]-a[2])*ease(t),r:(t<.15?a[3]:t>.85?b[3]:Math.min(a[3],b[3]))+sn(k*.41+i)*.4,kind:t>.85?b[4]:a[4],seg:-i,t,br:1});}}
 for(const A of [SAMP,SAMPB])for(let i=0;i<A.length;i++){const a=A[Math.max(0,i-1)],b=A[Math.min(A.length-1,i+1)],s=A[i];s.tx=b.x-a.x;s.tz=b.z-a.z;s.th=b.h-a.h;s.i=i;}
 const ALLS=SAMP.concat(SAMPB);
 {const A=ROUTE[ROUTE.length-1],Pv=ROUTE[ROUTE.length-2];AR={x:A[0],z:A[1],h:A[2],r:A[3],aE:Math.atan2(Pv[1]-A[1],Pv[0]-A[0]),mine,thorn:THEME==='thorn',frost:THEME==='frost',pil:[],thr:null,pools:[]};{const a0=AR.aE+PI/4;for(let k=0;k<4;k++)AR.pools.push([AR.x+Math.cos(a0+k*PI/2)*6.4,AR.z+Math.sin(a0+k*PI/2)*6.4]);}}
 CELL=new Array(LW*LL);const ns=(x,z)=>(sn(x*.31+z*.17)+sn(x*.13-z*.29)+sn((x+z)*.07))/3;
 for(let z=0;z<LL;z++)for(let x=0;x<LW;x++){let bd=1e9,bs=null;for(const s of ALLS){const d=(s.x-x-.5)**2+(s.z-z-.5)**2;if(d<bd){bd=d;bs=s;}}const d=Math.sqrt(bd);CELL[z*LW+x]={d,s:bs};
  const s=bs,hi=Math.floor(s.h),fr=s.h-hi,edge=x<1||z<1||x>=LW-1||z>=LL-1;
  if((THEME==='mine'||THEME==='thorn')&&LFT(x,z,s,d,hi,edge))continue;
  if(THEME==='dunes'){const dn=(sn(x*.21+z*.09)+sn(z*.17-x*.07))*.5,cx=x+.5,cz=z+.5,col=(H,top)=>{for(let y=0;y<H;y++)gset(x,y,z,y===H-1?top:26);};
   // sunken oasis basin: a sand bowl with a pool, an island and stepping stones
   {const dB=Math.hypot(cx-46.5,cz-81.5);if(dB<12&&s.kind!=='arena'){const H=dB<9?5:Math.max(5,Math.round(5+(dB-9)/3*(hi-5)));
     if(dB>=1.6&&dB<4.6){col(H-2,25);gset(x,H-2,z,9);gset(x,H-1,z,9);if(z===81&&x<46&&x%2===0)gset(x,H-1,z,27);continue;}
     col(H,dB<1.6?25:dB<6.5&&hx(x,z,3)%4===0?27:25);if(dB<1.6&&x===47&&z===81)TREES.push([x*BS+3,H*BS,z*BS+3,-31]);else if(dB>=5.2&&dB<7.5&&d>2&&hx(x,z,71)%5===0)TREES.push([x*BS+3,H*BS,z*BS+3,-31]);else if(dB>9&&d>1.5&&hx(x,z,73)%13===0)TREES.push([x*BS+3,H*BS,z*BS+3,-33]);continue;}}
   // the Emperor's sinkhole: a crater bowl ringed with bones
   if(LVL===5){const M=[80,248,12],dC=Math.hypot(cx-M[0],cz-M[1]);if(dC<9){const H=M[2]-Math.round(Math.max(0,6.5-dC)*.55);col(H,dC<1.6?26:25);if(dC>6.2&&hx(x,z,17)%6===0)TREES.push([x*BS+3,H*BS,z*BS+3,-33]);continue;}}
   if(s.kind==='arena'&&AR){const dA=Math.hypot(x+.5-AR.x,z+.5-AR.z);if(dA<=AR.r){const ring=Math.abs(dA-5.5)<.5||Math.abs(dA-11)<.5,spoke=dA>5.5&&dA<11&&Math.abs(Math.sin(Math.atan2(z+.5-AR.z,x+.5-AR.x)*4))<.1;for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?(ring||spoke?28:27):26);continue;}}
   if(DFN5){let F=null,df=0;for(const n of DFN5){const q=Math.hypot(cx-n[0]-.5,cz-n[1]-.5);if(q<=n[3]+3){F=n;df=q;break;}}
    if(F){const k=F[4],h=F[2],r=F[3];
     if(df<=r){if(k==='hub'){const an=Math.atan2(cz-F[1]-.5,cx-F[0]-.5);col(h,df<3.2?28:Math.abs(Math.sin(an*4))<.12&&df<r-1?28:dn>.45?25:27);if(Math.abs(df-(r-1.6))<.5&&Math.abs(Math.sin(an*5))>.97)TREES.push([x*BS+3,h*BS,z*BS+3,-32]);}
      else if(k==='plates')col(h,(x%4===0||z%4===0)?28:27);
      else if(k==='shrine'){col(h,df>1.3&&df<2.4?28:27);if(df>r-.9&&hx(x,z,7)%3===0)TREES.push([x*BS+3,h*BS,z*BS+3,-32]);}
      else{col(h,Math.floor(df)%3===0?28:27);if(df>r-1.1&&hx(x,z,13)%4===0)TREES.push([x*BS+3,h*BS,z*BS+3,-32]);}continue;}
     else if(d>s.r+.3&&!edge){col(h+(k==='hub'?3+(hx(x,z,9)%3===0?-1:0):4),27);continue;}}}
   if(s.kind==='hub'&&d<=s.r){const dc=Math.hypot(cx-40.5,cz-140.5),an=Math.atan2(cz-140.5,cx-40.5);col(hi,dc<3.2?28:Math.abs(Math.sin(an*4))<.12&&dc<s.r-1?28:dn>.45?25:27);if(Math.abs(dc-(s.r-1.6))<.5&&Math.abs(Math.sin(an*5))>.97)TREES.push([x*BS+3,hi*BS,z*BS+3,-32]);continue;}
   if(s.kind==='hub'&&d<=s.r+3&&!edge){col(hi+3+(hx(x,z,9)%3===0?-1:0),27);continue;}
   if(s.kind==='door'&&!edge){if(d<=s.r){col(hi,27);continue;}if(d<=s.r+4){col(hi+4,27);continue;}}
   if(s.kind==='shrine'&&d<=s.r){col(hi,d>1.3&&d<2.4?28:27);if(d>s.r-.9&&hx(x,z,7)%3===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-32]);continue;}
   if((s.kind==='lockin'||s.kind==='plates')&&d<=s.r){col(hi,s.kind==='plates'?((x%4===0||z%4===0)?28:27):(Math.floor(d)%3===0?28:27));if(s.kind==='lockin'&&d>s.r-1.1&&hx(x,z,13)%4===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-32]);continue;}
   if((s.kind==='lockin'||s.kind==='plates'||s.kind==='shrine')&&d<=s.r+3&&!edge){col(hi+4,27);continue;}
   if((s.kind==='pit'||s.kind==='crpit')&&!edge){if(d<=s.r+(s.kind==='pit'?2.5:2.2)){FALL[z*LW+x]=1;gset(x,0,z,26);gset(x,1,z,25);continue;}if(d<=s.r+6){col(hi+2,26);continue;}}
   if(s.kind==='slide'&&!edge){if(d<=s.r){col(hi,25);continue;}if(d<=s.r+2.2){col(hi+2,25);continue;}}
   if(s.kind==='causeway'){if(d<=1.6){col(hi,Math.floor(s.t*16)%3===0&&d<.7?28:27);continue;}if(d<=6.2&&!edge){FALL[z*LW+x]=1;gset(x,0,z,26);gset(x,1,z,25);if(hx(x,z,9)%4===0)gset(x,2,z,25);continue;}}
   if(s.kind==='wind'&&!edge){if(d<=s.r){col(hi,25);continue;}if(d<=s.r+6){const H=Math.max(hi-5,hi-Math.round((d-s.r)*1.05+dn*.6));col(H,25);if(hx(x,z,41)%19===0)TREES.push([x*BS+3,H*BS,z*BS+3,-30]);continue;}}
   if(s.kind==='slot'&&!edge){if(d<=s.r){col(hi,hx(x,z,5)%7===0?26:25);continue;}if(d<=s.r+4.5){const H=Math.min(LH-2,hi+8+Math.round(dn*1.5));col(H,25);if(d<s.r+1.3){for(let y=hi;y<H-1;y++)gset(x,y,z,(y-hi)%3===1?26:27);if(hx(x,z,11)%5===0)gset(x,hi+2,z,28);}continue;}}
   if((s.kind==='ruins')&&d<=s.r){const gx=Math.floor(x/6),gz=Math.floor(z/6),lx=x%6,lz=z%6,house=hx(gx,gz,77)%3!==0,wall=(lx===0||lz===0)&&!(lx===3||lz===3);
    col(hi,dn>.45?25:(lx===3||lz===3)&&!house?28:27);
    if(house&&wall&&d>1.8){const wh=1+hx(gx,gz,lx+lz*7)%3-(dn>.4?1:0);for(let y=hi;y<hi+wh;y++)gset(x,y,z,y===hi+wh-1&&dn>.2?25:27);}
    else if(house&&lx===3&&lz===3&&d>2)TREES.push([x*BS+3,hi*BS,z*BS+3,-32]);else if(!house&&d>2.6&&hx(x,z,31)%23===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-33]);continue;}
   if(s.kind==='ruins'&&d<=s.r+2.2&&!edge){const H=hi+(hx(x,z,7)%4===0?0:2);col(H,27);continue;}
   if(s.kind==='avenue'&&d<=s.r){col(hi,d<1.6?(z%5===0?28:27):25);if(d>s.r-1.2&&z%4===0&&hx(x,z,2)%2===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-32]);continue;}
   if(d<=s.r&&s.kind!=='arena'){if(s.kind==='lake'&&d<s.r-1.6){for(let y=0;y<hi-2;y++)gset(x,y,z,y===hi-3?25:26);for(let y=hi-2;y<hi;y++)gset(x,y,z,9);if(d<1.4&&Math.floor(s.t*9)%3!==1&&s.t>.1&&s.t<.9)gset(x,hi-1,z,27);continue;}
    for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?25:26);if(fr>=.5&&s.kind!=='town')gset(x,hi,z,11);if(s.kind==='lake'&&hx(x,z,71)%9===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-31]);continue;}
   if(d<=s.r+3.2&&!edge){const H=hi+Math.max(0,Math.round((d-s.r)*.55+dn*1.2));for(let y=0;y<H;y++)gset(x,y,z,y>=H-1?25:26);const q=hx(x,z,61)%100;if(s.kind==='lake'&&q<14)TREES.push([x*BS+3,H*BS,z*BS+3,-31]);else if(q<7)TREES.push([x*BS+3,H*BS,z*BS+3,-30]);else if(q<12)TREES.push([x*BS+3,H*BS,z*BS+3,-33]);else if(q<14)TREES.push([x*BS+3,H*BS,z*BS+3,-32]);continue;}
   const H=Math.min(LH-2,hi+4+hx(x,z,63)%3+Math.round(dn*1.5));for(let y=0;y<H;y++)gset(x,y,z,y>=H-1?25:26);if(hx(x,z,65)%14===0&&!edge)TREES.push([x*BS+3,H*BS,z*BS+3,hx(x,z,66)%2?-30:-33]);continue;}
  if(THEME==='frost'&&frostCell(x,z,s,d,hi,fr,edge))continue;
  if(THEME==='crystal'){const h2=AR?AR.h-7:3;const colC=(H,top,g)=>{for(let y=0;y<H;y++)gset(x,y,z,y===H-1?top:21);};
   if(DFN5&&s.kind!=='arena'){let F=null,df=0;for(const n of DFN5){const q=Math.hypot(x+.5-n[0]-.5,z+.5-n[1]-.5);if(q<=n[3]+3){F=n;df=q;break;}}
    if(F){const h=F[2],r=F[3],k=F[4];if(df<=r){const an=Math.atan2(z-F[1],x-F[0]);colC(h,k==='hall'?(Math.abs(Math.sin(an*6))<.1||Math.abs(df-r+1.5)<.5?23:22):k==='shrine'?(df>1.3&&df<2.4?23:22):Math.floor(df)%3===0&&df>2?23:22);if(df>r-1.2&&hx(x,z,13)%5===0)TREES.push([x*BS+3,h*BS,z*BS+3,-21]);continue;}
     else if(d>s.r+.3&&!edge){colC(h+4,hx(x,z,5)%4===0?23:21);continue;}}}
   if(s.kind==='door'&&!edge){if(d<=s.r){colC(hi,22);continue;}if(d<=s.r+4){colC(hi+4,hx(x,z,7)%5===0?23:21);continue;}}
   if((s.kind==='pit'||s.kind==='crpit')&&!edge){if(d<=s.r+(s.kind==='pit'?2.5:2.2)){FALL[z*LW+x]=1;gset(x,0,z,hx(x,z,3)%3===0?23:21);gset(x,1,z,hx(x,z,4)%4===0?23:21);continue;}if(d<=s.r+6){colC(hi+2,21);continue;}}
   if(s.kind==='slide'&&!edge){if(d<=s.r){colC(hi,22);continue;}if(d<=s.r+2.2){colC(hi+2,21);continue;}}
   if(s.kind==='arena'&&AR){const dA=Math.hypot(x+.5-AR.x,z+.5-AR.z);if(dA<=AR.r){const rr=Math.abs(dA-6.2)<.6||Math.abs(dA-11.5)<.5||(dA<11&&Math.abs(Math.sin(Math.atan2(z+.5-AR.z,x+.5-AR.x)*3))<.12);for(let y=0;y<h2;y++)gset(x,y,z,y===h2-1?(rr?23:22):21);gset(x,hi-1,z,24);continue;}}
   if(d<=s.r&&s.kind!=='arena'){if(s.kind==='lake'){const gap=Math.floor(s.t*9)%3===1&&s.t>.12&&s.t<.88;for(let y=0;y<hi-3;y++)gset(x,y,z,y===hi-4?22:21);for(let y=hi-3;y<hi;y++)gset(x,y,z,9);if(d<1.7&&!gap)gset(x,hi-1,z,23);continue;}
    for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?22:21);if(fr>=.5&&s.kind!=='town')gset(x,hi,z,11);continue;}
   if(d<=s.r+2.6&&!edge){for(let y=0;y<hi;y++)gset(x,y,z,21);const q=hx(x,z,61)%100;if(q<12)TREES.push([x*BS+3,hi*BS,z*BS+3,-20]);else if(q<26)TREES.push([x*BS+3,hi*BS,z*BS+3,-22]);continue;}
   const H=Math.min(LH-2,hi+4+hx(x,z,63)%3);for(let y=0;y<H;y++)gset(x,y,z,21);if(hx(x,z,65)%9===0&&!edge)TREES.push([x*BS+3,H*BS,z*BS+3,hx(x,z,66)%3?-20:-21]);else if(hx(x,z,67)%5===0)TREES.push([x*BS+3,H*BS,z*BS+3,-22]);continue;}
  if(THEME==='thorn'){const hw=s.kind==='mush'?Math.min(hi,Math.floor(ROUTE[s.seg-1][2])):hi,wetCol=dp=>{for(let y=0;y<hw-dp;y++)gset(x,y,z,y===hw-dp-1?19:3);for(let y=hw-dp;y<hw;y++)gset(x,y,z,9);};
   if(s.kind==='arena'&&AR){const dA=Math.hypot(x+.5-AR.x,z+.5-AR.z);if(dA<=AR.r-.9){if(AR.pools.some(([px,pz])=>Math.hypot(x+.5-px,z+.5-pz)<2.5))wetCol(3);else for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?19:3);continue;}}
   if(d<=s.r&&s.kind!=='arena'){if(WETK(s.kind)){const gap=s.kind==='boardwalk'&&Math.floor(s.t*8)%4===2&&s.t>.12&&s.t<.88;wetCol(3);if(s.kind==='boardwalk'&&d<1.3&&!gap)gset(x,hi-1,z,5);continue;}
    for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?19:3);if(fr>=.5&&s.kind!=='town')gset(x,hi,z,11);continue;}
   if(d<=s.r+5.5){const deep=d>s.r+1.5&&hx(x,z,41)%9===0,isl=!deep&&hx(x,z,43)%8===0;if(isl){for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?19:3);if(hx(x,z,47)%4===0&&d>s.r+2)TREES.push([x*BS+3,hi*BS,z*BS+3,-10]);else if(hx(x,z,48)%3===0)TREES.push([x*BS+3,hi*BS,z*BS+3,-12]);}
    else{wetCol(deep?3:1);if(hx(x,z,45)%4===0)TREES.push([x*BS+3,(hi-1)*BS+5,z*BS+3,-11]);}continue;}
   const H=Math.min(LH-2,hi+3+hx(x,z,49)%3);for(let y=0;y<H;y++)gset(x,y,z,y>=hi-1?16:3);if(hx(x,z,51)%11===0&&!edge)TREES.push([x*BS+3,H*BS,z*BS+3,-10]);continue;}
  if(CHASM(s.kind)&&d<=s.r+2.5){if(d<(s.kind==='trestle'?.9:1.6))gset(x,hi-1,z,5);else{FALL[z*LW+x]=1;gset(x,0,z,mine?14:3);if(hx(x,z,21)%3)gset(x,1,z,9);else gset(x,1,z,mine?14:3);}continue;}
  if(d<=s.r){
   if(s.kind==='lake'){const gap=Math.floor(s.t*7)%3===1&&s.t>.1&&s.t<.9;if(d<1.4&&!gap){for(let y=0;y<hi-1;y++)gset(x,y,z,3);gset(x,hi-1,z,5);continue;}
    const dp=d>s.r-1.1?1:3;for(let y=0;y<hi-dp;y++)gset(x,y,z,y===hi-dp-1?2:3);for(let y=hi-dp;y<hi;y++)gset(x,y,z,9);continue;}
   if(s.kind==='arena'&&AR){const dA=Math.hypot(x+.5-AR.x,z+.5-AR.z),an=Math.atan2(z+.5-AR.z,x+.5-AR.x),br=Math.abs(wrapA(an-AR.aE))*dA<1.3;
    if(dA>AR.r-2.8&&dA<AR.r-.9){for(let y=0;y<hi-3;y++)gset(x,y,z,y===hi-4?2:3);for(let y=hi-3;y<hi;y++)gset(x,y,z,9);if(br)gset(x,hi-1,z,5);continue;}
    if(dA<=AR.r-2.8){const tp=mine?13:AR.thorn?(dA<1.7?12:Math.floor(dA/1.6)%2?10:4):dA<1.7?7:Math.floor(dA/1.6)%2?3:4;for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?tp:y>=hi-3?(mine?14:2):3);continue;}}
   const pw=1.3+ns(x,z)*.9+(s.kind==='town'||s.kind==='arena'?1:0);for(let y=0;y<hi;y++)gset(x,y,z,y===hi-1?(mine?13:(d<pw?4:1)):y>=hi-3?(mine?14:2):3);
   if(fr>=.5&&s.kind!=='town'&&s.kind!=='rail')gset(x,hi,z,11);continue;}
  const ring=d<=s.r+1.3,ph=ring?hi+1:Math.max(hi+4,Math.round(s.h+4.6+ns(x*1.7,z*1.7)*1.6+(d>s.r+7?1:0)));
  for(let y=0;y<ph&&y<LH;y++){const dep=ph-1-y;gset(x,y,z,mine?14:dep===0?1:dep<=2?2:(hx(x,y,z)%5===0?10:3));}
  if(mine){if(!edge&&hx(x,z,7)%9===0)TREES.push([x*BS+3,Math.min(ph,LH)*BS,z*BS+3,-2-hx(x,z,8)%2]);else if(ring&&hx(x,z,9)%4===0)TREES.push([x*BS+3,ph*BS,z*BS+3,hx(x,z,10)%3?-3:-2]);}
  else if(!ring&&!edge&&hx(x,z,7)%6===0)TREES.push([x*BS+3,Math.min(ph,LH)*BS,z*BS+3,hx(x,z,8)%10]);
  else if(ring&&hx(x,z,9)%3===0)TREES.push([x*BS+3,ph*BS,z*BS+3,-1]);}
 buildArena();
 if(THEME==='dunes'){const A=[36.5,180],B=[42.5,201],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/L,uz=(B[1]-A[1])/L,Rr=8.5,top=(x,z)=>{for(let y=LH-1;y>=0;y--)if(SH(gget(x,y,z)))return y+1;return 0;};
  for(let k=0;k<6;k++){const f=.1+k*.16,px=A[0]+(B[0]-A[0])*f,pz=A[1]+(B[1]-A[1])*f,base=top(Math.floor(px),Math.floor(pz)),rk=Rr-Math.abs(k-3)*.45;
   for(let z=Math.floor(pz-Rr-1);z<=pz+Rr+1;z++)for(let x=Math.floor(px-Rr-1);x<=px+Rr+1;x++){if(x<1||z<1||x>=LW-1||z>=LL-1)continue;const rx=x+.5-px,rz=z+.5-pz,al=rx*ux+rz*uz,w=-rx*uz+rz*ux;if(Math.abs(al)>.62||Math.abs(w)>rk||Math.abs(w)<rk-2.1-(k%2)*.6)continue;{const C=CELL[z*LW+x];if(C&&C.d<=C.s.r+.4)continue;}
    const yT=base+Math.round(Math.sqrt(Math.max(0,rk*rk-w*w))*1.05),yL=Math.abs(w)>rk-1.4?top(x,z):base+Math.round(Math.sqrt(Math.max(0,rk*rk-(Math.abs(w)+1)**2))*1.05);for(let y=Math.max(0,Math.min(yL,yT));y<=Math.min(LH-1,yT);y++)gset(x,y,z,29);}}
  // the skull, half sunk in the sand beside the spine
  {const cx=A[0]+ux*-3,cz=A[1]+uz*-3+1,b0=top(Math.floor(cx),Math.floor(cz))-1;for(let z=Math.floor(cz-3);z<=cz+3;z++)for(let x=Math.floor(cx-3);x<=cx+3;x++)for(let y=b0;y<b0+4&&y<LH;y++){const q=((x+.5-cx)/3.2)**2+((y-b0)/3.6)**2+((z+.5-cz)/3)**2;if(q<=1&&!(y===b0+2&&Math.abs(z+.5-cz-0)<1.5&&((x+.5-cx)>0)))gset(x,y,z,29);}}}
 if(THEME==='thorn'){let last=-9,capH=-1;for(let i=0;i<SAMP.length;i++){const s=SAMP[i];if(s.kind!=='pads'&&s.kind!=='mush')continue;const n=SAMP[Math.min(i+1,SAMP.length-1)],dx=n.x-s.x,dz=n.z-s.z,L=Math.hypot(dx,dz)||1,px=-dz/L,pz=dx/L;
  const step=s.kind==='pads'?2.3:2.7;if(i-last<step*4)continue;last=i;const side=(Math.floor(i/(step*4))%2?1:-1)*(s.kind==='pads'?1.1:1.4),cx=s.x+px*side,cz=s.z+pz*side,hi=s.kind==='mush'?(capH=Math.min(capH<0?Math.round(s.h):capH+1,Math.round(s.h))):Math.round(s.h),R0=s.kind==='pads'?1.05:1.6;if(s.kind==='pads')LILY.push([cx,cz,R0]);
  for(let z=Math.floor(cz-2);z<=cz+2;z++)for(let x=Math.floor(cx-2);x<=cx+2;x++){if(Math.hypot(x+.5-cx,z+.5-cz)>R0+(s.kind==='pads'?.75:0))continue;if(s.kind==='pads')gset(x,hi-1,z,17);else{gset(x,hi-1,z,18);for(let y=Math.floor(ROUTE[s.seg-1][2])-4;y<hi-1;y++)if(Math.hypot(x+.5-cx,z+.5-cz)<.8)gset(x,y,z,20);}}}}
 for(let i=1;i<ROUTE.length;i++)if(CHASM(ROUTE[i][4])){const a=ROUTE[i-1],b=ROUTE[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L;
  for(const t of [.12,.88]){const cx=a[0]+(b[0]-a[0])*t,cz=a[1]+(b[1]-a[1])*t;for(const sd of [-2.2,2.2]){const x=Math.floor(cx+nx*sd),z=Math.floor(cz+nz*sd),h=Math.floor(a[2]+(b[2]-a[2])*t);if(!SOLID(gget(x,h-1,z)))continue;gset(x,h,z,12);gset(x,h+1,z,12);}}}
 // rails, cart runs and mine supports
 if(mine){let run=null;for(let i=0;i<SAMP.length;i++){const s=SAMP[i],r=s.kind==='rail'||s.kind==='trestle';if(r&&!run)run=[i,i];if(r)run[1]=i;if((!r||i===SAMP.length-1)&&run){if(run[1]-run[0]>20)RUNS.push(run);run=null;}}
  for(const [a0,b0] of RUNS)for(let i=a0;i<b0;i++){const s=SAMP[i],n=SAMP[i+1],dx=n.x-s.x,dz=n.z-s.z,L=Math.hypot(dx,dz)||1,px=-dz/L,pz=dx/L,y=Math.floor(s.h)*BS;
   for(let k=0;k<3;k++){const f=k/3,cx=(s.x+dx*f)*BS,cz=(s.z+dz*f)*BS;for(const sd of [-1.6,1.6])RAILS.push([cx+px*sd,y,cz+pz*sd,'#b8bcc8']);if(k===0&&i%2===0)for(let q=-3;q<=3;q++)RAILS.push([cx+px*q,y-1+(CHASM(s.kind)?1:0),cz+pz*q,'#7a4a24']);}}
  for(let i=8;i<SAMP.length;i+=26){const s=SAMP[i];if(CHASM(s.kind)||s.kind==='lake'||s.kind==='arena'||s.kind==='town'||s.kind==='shaft')continue;const n=SAMP[Math.min(i+1,SAMP.length-1)],dx=n.x-s.x,dz=n.z-s.z,L=Math.hypot(dx,dz)||1,px=-dz/L,pz=dx/L,h=Math.floor(s.h),w=Math.max(2,s.r-.7);
   const pa=[Math.floor(s.x+px*w),Math.floor(s.z+pz*w)],pb=[Math.floor(s.x-px*w),Math.floor(s.z-pz*w)];if(gget(pa[0],h,pa[1])||gget(pb[0],h,pb[1]))continue;for(const [x,z] of [pa,pb])for(let y=h;y<h+3;y++)gset(x,y,z,12);BEAMS.push([pa[0]*BS+3,pa[1]*BS+3,pb[0]*BS+3,pb[1]*BS+3,(h+3)*BS]);}}
 if(LVL===6&&THEME==='frost')FR.stamp();
 if(mine)buildShaft();else SHAFT=null;
 OUTON=true;OUTH=new Map();
 for(let z=-EXT;z<LL+EXT;z++)for(let x=-EXT;x<LW+EXT;x++){if(x>=0&&x<LW&&z>=0&&z<LL)continue;const h=outH(x,z);if(h<0)continue;const q=hx(x,z,7)%100;
  if(mine){if(q<9)TREES.push([x*BS+3,h*BS,z*BS+3,q<6?-3:-2]);}else if(THEME==='crystal'){if(q<6)TREES.push([x*BS+3,h*BS,z*BS+3,q<2?-21:-20]);}else if(THEME==='thorn'){if(q<3)TREES.push([x*BS+3,h*BS,z*BS+3,-10]);}else if(THEME==='frost'){if(q<9)TREES.push([x*BS+3,h*BS,z*BS+3,q<7?-40:-41]);}else if(q<16)TREES.push([x*BS+3,h*BS,z*BS+3,hx(x,z,8)%10]);else if(q<22)TREES.push([x*BS+3,h*BS,z*BS+3,-1]);}
 G.spouts=[];for(let i=0;i<SAMP.length;i+=9){const s=SAMP[i];if(s.kind!=='lake')continue;const an=hx(i,2)%628/100,x=Math.floor(s.x+Math.cos(an)*(s.r+1.5)),z=Math.floor(s.z+Math.sin(an)*(s.r+1.5));if(G.spouts.length<4)G.spouts.push([x,z]);}}
let WATER=null;
// natural flagstones: jittered cells in world space, returns [dist to centre, gap to next cell, cell id]
function vor(X,Z,S,sd){const gx=Math.floor(X/S),gz=Math.floor(Z/S);let d1=1e9,d2=1e9,id=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=gx+i,cz=gz+j,px=(cx+.15+(hx(cx+500,cz+500,sd)%70)/100)*S,pz=(cz+.15+(hx(cz+500,cx+500,sd+1)%70)/100)*S,d=Math.hypot(X+.5-px,Z+.5-pz);if(d<d1){d2=d1;d1=d;id=hx(cx+500,cz+500,sd+2);}else if(d<d2)d2=d;}return [d1,d2-d1,id];}
function natFloor(v,x0,y0,z0,mine){const T=y0+5;for(let z=0;z<6;z++)for(let x=0;x<6;x++){const X=x0+x,Z=z0+z,[d1,gap,id]=vor(X,Z,mine?4.2:4.8,mine?11:7),h=hx(X,T,Z)%1000,crack=gap<.8,sink=id%10===0;
  const m=mine?Math.sin(X*.09+Z*.05)+Math.sin(Z*.07-X*.11)*.8+Math.sin((X-Z)*.023)*.9+(h%100)/300:0;
  let c,g=0;
  if(mine){const P=['#3e384c','#48425a','#524c64','#433d52'],base=P[id%4];c=gap<1.5?mix(base,'#000000',.18):d1<1.1?mix(base,'#8a84a0',.12):base;
   if(m>1.15){c=h<16?'#9affd0':h<300?'#3a5a40':h<650?'#4f7a5a':'#5e8a62';g=h<16?1:0;}else if(m>.95&&h<400)c='#4a6a4e';else if(m<-1.35){c=h<60?'#6a7a96':'#2c3042';}
   if(h<7&&m<=.95){c='#d8b07a';}}
  else{const P=['#34306a','#2e2b5e','#3a3674','#2a2856','#383070'],base=P[id%5];c=gap<1.5?mix(base,'#000000',.2):d1<1.2?mix(base,'#7a76c8',.14):base;if(h<4){c='#c8f4ff';g=1;}else if(h<6){c='#ff9ee8';g=1;}else if(h<70)c=mix(c,'#000000',.12);}
  if(crack){const vein=!mine&&id%7===0&&hx(X,Z,3)%3===0;put(v,X,T-1,Z,vein?(id%2?'#4ad8ff':'#b07aff'):mine?'#1a1620':'#16142c',vein?1:0);continue;}
  if(sink){put(v,X,T-1,Z,mix(c,'#000000',.1),g);continue;}
  put(v,X,T-1,Z,mine?'#3a3446':'#28254a');put(v,X,T,Z,c,g);
  if(h>=992){put(v,X,T+1,Z,mine?'#6a6478':mix(c,'#9a96d8',.3));}
  if(!mine&&id%13===0&&d1<.7){const cc=id%2?'#7ae8ff':'#ff9ee8';put(v,X,T+1,Z,cc,1);put(v,X,T+2,Z,mix(cc,'#ffffff',.5),1);}}}
// maze walls look like the ground around the maze: [top block, body block] per theme
const MAZEL={mine:[14,14],thorn:[16,16],crystal:[21,21],dunes:[25,26],frost:[33,34]};
// Frostbite Peaks blocks: 33 snow over rock, 34 frost rock, 35 glacier ice (slippery), 36 packed-snow trail, 37 thin lake ice (cracks), 38 snow step
function frostBlock(v,bx,by,bz,t,x0,y0,z0){const open=!gget(bx,by+1,bz);
 const rock=(X,Y,Z)=>{const h=hx(X,Y,Z)%100,b=(((Y*.45+Math.sin(X*.13+Z*.09)*1.2)|0)%3+3)%3;return h<5?'#e8f4ff':h<9?'#3a4458':['#6a7890','#5e6a82','#76849a'][b];};
 if(t===34){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z;put(v,X,Y,Z,open&&y===5&&hx(X,Z,3)%3?'#eef6ff':rock(X,Y,Z));}return;}
 if(t===33){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,drip=hx(X,Z,7)%3,edge=x===0||x===5||z===0||z===5;
   const snow=open?(y>=4||(edge&&y>=3-drip)):y>=5&&false;let c;if(snow||(!open&&!edge&&y>3)){c=h<6?'#ffffff':h<14?'#d8e6f8':h<20?'#c4d6ee':'#eef5ff';if(open&&y===5&&h<2){put(v,X,Y,Z,'#ffffff',1);continue;}}else c=rock(X,Y,Z);put(v,X,Y,Z,c);}return;}
 if(t===35){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,st=Math.abs(Math.sin(X*.41+Z*.23+Y*.6))<.12,cr=Math.abs(Math.sin(X*.27-Z*.33))<.05&&y>=4;
   put(v,X,Y,Z,cr?'#ffffff':st?'#c8f0ff':y===5&&open?(h<30?'#a8e4ff':h<70?'#8cd4f8':'#9adcfc'):h<40?'#5aaee0':h<75?'#4a9ad0':'#6ab8e8',cr&&h<20?1:0);}return;}
 if(t===36){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100;if(y<4){put(v,X,Y,Z,rock(X,Y,Z));continue;}
   const fp=open&&y===5&&((X+Z*3)%7===0||(X*2+Z)%9===0);put(v,X,Y,Z,fp?'#b4c6dc':h<8?'#a8a0a0':h<35?'#d4e0ee':'#e4ecf6');}return;}
 if(t===37){for(let z=0;z<6;z++)for(let x=0;x<6;x++){const X=x0+x,Z=z0+z,h=hx(X,Z,11)%100,cr=Math.abs(Math.sin(X*.53+Z*.29))<.07||Math.abs(Math.sin(Z*.61-X*.17))<.05;
   for(let y=3;y<6;y++)put(v,X,y0+y,Z,y<5?'#1e4a6e':cr?'#e8f8ff':h<6?'#ffffff':h<40?'#3a86b8':h<75?'#3478a8':'#4a92c4',y===5&&h<6?1:0);}return;}
 if(t===38){for(let z=0;z<6;z++)for(let y=0;y<3;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100;put(v,X,Y,Z,y===2?(h<10?'#ffffff':h<30?'#d8e6f8':'#eef5ff'):rock(X,Y,Z));}return;}}
// Thornwood swamp water: soft, slowly drifting patches of murky greens (no sparkles)
function swampC(X,Z,f){const n=sn(X*.043+Z*.017+f*.35)*.55+sn(Z*.052-X*.029+1.7)*.45+((hx(X,Z,19)%100)/100-.5)*.12,m=sn(X*.021-Z*.034+4.1);
 return n<-.45?'#3a5830':n<-.12?(m>.4?'#3f6244':'#45653a'):n<.22?'#4e6e3c':n<.5?(m<-.3?'#527448':'#567640'):'#5e7e46';}
// lily pads: each pad cluster (LILY) is drawn as one round floating leaf flush with the water, with a notch, veins, a pale rim and now and then a flower
function lilyBlock(v,bx,by,bz,x0,y0,z0){let L=null,bd=9;for(const q of LILY){const d=Math.hypot(bx+.5-q[0],bz+.5-q[1]);if(d<bd){bd=d;L=q;}}
 const cx=L?L[0]*BS:x0+3,cz=L?L[1]*BS:z0+3,R=L?L[2]*BS+1.2:3,k=hx(Math.floor(cx),Math.floor(cz),4),na=(k%628)/100,flower=L&&k%3===0,fa=na+PI+(k%7-3)*.2,fx=cx+Math.cos(fa)*R*.38,fz=cz+Math.sin(fa)*R*.38;
 for(let z=0;z<6;z++)for(let x=0;x<6;x++){const X=x0+x,Z=z0+z,dx=X+.5-cx,dz=Z+.5-cz,r=Math.hypot(dx,dz),a=Math.atan2(dz,dx),Rw=R+Math.sin(a*7+k)*.35+Math.sin(a*3)*.25,notch=Math.abs(wrapA(a-na))<.3-r*.012&&r>.6;
  if(r<=Rw&&!notch){const rim=r>Rw-1.05,vein=r>1.2&&Math.abs(Math.sin((a-na)*4.5))<.11,mot=sn(X*.6+Z*.4+k)+sn(Z*.7-X*.3);
   put(v,X,y0+4,Z,rim?(mot>.6?'#86c452':'#74b446'):vein?'#33661f':r<1.1?'#2f6420':mot>1.1?'#5aa83a':mot<-1.1?'#3f8a28':'#4c9a32');if(rim)put(v,X,y0+3,Z,'#2e5a22');}
  else for(let f=0;f<3;f++){const W=WATER?WATER[f]:v;put(W,X,y0+4,Z,GQ==='low'?'#4e6e3c':swampC(X,Z,f));if(!WATER)break;}
  if(flower){const ddx=X+.5-fx,ddz=Z+.5-fz,q=Math.hypot(ddx,ddz);if(q<1.1){put(v,X,y0+5,Z,'#ffe066',1);put(v,X,y0+6,Z,'#fff3a0',1);}else if(q<2.2){const pa=Math.atan2(ddz,ddx);put(v,X,y0+5,Z,Math.abs(Math.sin(pa*2.5))<.5?'#ff9ec4':'#ffd0e8');if(Math.abs(Math.sin(pa*2.5+.6))<.45)put(v,X,y0+6,Z,'#ffc0dc');}else if(q<2.9&&Math.abs(Math.sin(Math.atan2(ddz,ddx)*2.5+1.2))<.35)put(v,X,y0+5,Z,'#ff8ab8');}}}
function blockVox(v,bx,by,bz,t){const x0=bx*BS,y0=by*BS,z0=bz*BS;if(t===30)return;
 if(t===31&&MAZEL[THEME]){const L2=MAZEL[THEME];blockVox(v,bx,by,bz,gget(bx,by+1,bz)===31?L2[1]:L2[0]);return;}
 if(t===31&&(THEME==='mine'||THEME==='thorn')){const mn=THEME==='mine';for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,e=x===0||x===5||z===0||z===5;if(!e&&y<5)continue;const top=y===5&&gget(bx,by+1,bz)!==31,g=mn?hx(X,Y,Z)%31===0:hx(X,Y,Z)%19===0;put(v,X,Y,Z,mn?(g?'#c46bff':Y%6===0&&!top?'#7a5a3a':top?'#7a7490':(X+Y+Z)%4===0?'#3e384c':'#5a5468'):(g?'#ff8aa8':top?'#5fae4a':(X+Y*2+Z)%3===0?'#2d5a22':(X+Z)%2?'#3f7a2e':'#4f8f36'),g?1:0);}return;}
 if(t===31){const dn=THEME==='dunes';for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,e=x===0||x===5||z===0||z===5;if(!e&&y<5)continue;const top=y===5&&gget(bx,by+1,bz)!==31;put(v,X,Y,Z,dn?(top?'#f4d8a0':Y%3===0?'#a8743f':(X+Z+Y)%5===0?'#6a4426':'#d8a868'):(top?'#7ae8ff':Y%4===0?'#1e1c34':(X+Z)%2?'#3a3870':'#4a4880'),!dn&&top?1:0);}return;}
 if(t===32&&(THEME==='mine'||THEME==='thorn')){const mn=THEME==='mine';for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,cr=((X*3+Y*7+Z*5)%11===0)||((X+Y*2-Z)%9===0);put(v,X,Y,Z,cr?'#120c08':mn?((X+Y+Z)%4===0?'#4a4458':'#5a5468'):((X+Y+Z)%4===0?'#4a3a2a':'#5a4a3a'));}return;}
 if(t===32){const dn=THEME==='dunes';for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,cr=((X*3+Y*7+Z*5)%11===0)||((X+Y*2-Z)%9===0);put(v,X,Y,Z,cr?'#1a1008':dn?((X+Y+Z)%4===0?'#b88048':'#c89858'):((X+Y+Z)%4===0?'#3a3870':'#4a4880'));}return;}
 if(t===1){const pal=(THEME==='thorn'?[['#d4a548','#b07a32'],['#c9963e','#a8722e'],['#c47a3a','#9a5428'],['#b8923e','#93702e']]:[['#7be36b','#5cc456'],['#72dc63','#53b94c'],['#86ea74','#62c85a'],['#93e86a','#6cc94f']])[hx(bx>>1,bz>>1,5)%4];
  for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100,edge=x===0||x===5||z===0||z===5,drip=(hx(x+x0,z+z0,7)%3)+1;let c;
   if(y>=4||(edge&&y>=5-drip))c=h<10?mix(pal[0],'#ffffff',.22):h<22?pal[1]:pal[0];else c=h<12?'#7a4426':h<16?'#8a8496':h<30?'#9a5a32':'#b06a3b';put(v,x0+x,y0+y,z0+z,c);}return;}
 if(t===4){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100;put(v,x0+x,y0+y,z0+z,y>=5?(h<12?'#a8a2b4':h<30?'#b8925a':'#c9a46a'):(h<15?'#7a4426':'#b06a3b'));}return;}
 if(t===9){if(gget(bx,by+1,bz)===9)return;for(let f=0;f<3;f++){const W=WATER?WATER[f]:v;for(let z=0;z<6;z++)for(let x=0;x<6;x++){const h=hx(x+x0-f*2,z+z0-f,3)%100;put(W,x0+x,y0+4,z0+z,GQ==='low'?(THEME==='frost'?'#1e5f8c':THEME==='crystal'?'#4ac8e0':THEME==='thorn'&&!fl(bx,bz)?'#4e6e3c':(THEME==='mine'||fl(bx,bz))?'#26808a':'#4aa4f4'):THEME==='frost'?(h<4?'#e8f8ff':h<30?'#2a7aa8':h<70?'#1e5f8c':'#174e78'):THEME==='crystal'?(h<5?'#f4ffff':h<35?'#7ae8f0':h<70?'#4ac8e0':'#3aa0c8'):THEME==='thorn'&&!fl(bx,bz)?swampC(x+x0,z+z0,f):(THEME==='mine'||fl(bx,bz))?(h<6?'#b8fff0':h<30?'#2f9a98':'#1f6a7a'):(h<6?'#e8fbff':h<30?'#5ab8ff':'#3f98f0'),GQ!=='low'&&h<6&&!(THEME==='thorn'&&!fl(bx,bz)));}if(!WATER)break;}return;}
 if(t===15){if(gget(bx,by+1,bz)===15)return;for(let f=0;f<3;f++){const W=WATER?WATER[f]:v;for(let z=0;z<6;z++)for(let x=0;x<6;x++){const h=hx(x+x0+f*2,z+z0-f*3,5)%100;put(W,x0+x,y0+4,z0+z,h<7?'#fff3a0':h<35?'#ffb03a':h<75?'#ff6a1a':'#c8300c',1);}if(!WATER)break;}box(v,x0,y0,z0,x0+5,y0+3,z0+5,'#4a1a10');return;}
 if(t===10){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100;put(v,x0+x,y0+y,z0+z,y>=5&&h<70?(h<30?'#5cbf4a':'#4fa844'):y>=4&&h<25?'#4fa844':h<20?'#6e6878':h<45?'#9e98aa':'#8a8496');}return;}
 if(t===13){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100;put(v,x0+x,y0+y,z0+z,y>=5?(h<15?'#8a7a6a':h<35?'#6e6054':h<40?'#a8a2b4':'#7a6a5a'):(h<30?'#4a4054':'#5a5066'));}return;}
 if(t===14||t===3){const mine=t===14,open=mine&&!gget(bx,by+1,bz);if(open)natFloor(v,x0,y0,z0,true);for(let z=0;z<6;z++)for(let y=0;y<(open?4:6);y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%1000,ore=hx(Math.floor((x+x0)/2),Math.floor((y+y0)/2),Math.floor((z+z0)/2))%100;let c,g=0;
   if(mine)c=h<200?'#3a3446':h<500?'#4a4458':'#544e62';else c=h<200?mix(TH0.stone,'#000000',.2):h<300?mix(TH0.stone,'#ffffff',.15):TH0.stone;
   if(by<=2&&ore<3||mine&&ore<2&&hx(bx,by,bz)%3===0){c=ore%2?'#6fe3c8':'#b8a8ff';g=1;}else if(mine&&ore<6)c='#1a1620';else if(mine&&ore<8)c='#d8b07a';else if(mine&&ore===8)c='#ffd34e';
   put(v,x0+x,y0+y,z0+z,c,g);}return;}
 if(t===5){box(v,x0,y0+4,z0,x0+5,y0+5,z0+5,(x,y,z)=>y===y0+5?(((x-x0)+(z-z0))%3===0?'#8a5a2a':hx(x,z)%5?'#c8904a':'#b07a3a'):'#7a4a24');box(v,x0,y0,z0,x0,y0+3,z0,'#5a3a1a');box(v,x0+5,y0,z0+5,x0+5,y0+3,z0+5,'#5a3a1a');
  if(fl(bx,Math.max(0,bz))===0&&THEME==='mine'&&(bx+bz)%2===0)for(let y=y0-1;y>=2;y--){put(v,x0,y,z0,'#6a4226');put(v,x0+5,y,z0+5,'#6a4226');}return;}
 if(t===11){box(v,x0,y0,z0,x0+5,y0+2,z0+5,(x,y,z)=>y===y0+2?((z-z0)%2===0?'#c8904a':'#d9a35a'):(x-x0)%3===0?'#7a4a24':'#a8743f');return;}
 if(t>=33&&t<=38){frostBlock(v,bx,by,bz,t,x0,y0,z0);return;}
 if(t===25){const open=!gget(bx,by+1,bz);for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%1000;if(y<5||!open){put(v,X,Y,Z,h<500?'#d8a860':'#cc9a52');continue;}
   const rip=Math.sin(X*.55+Z*.22+Math.sin(Z*.09)*2),n=(Math.sin(X*.07+Z*.05)+Math.sin(Z*.06-X*.04))*.5;let c=rip>.6?'#f4d08a':rip<-.55?'#d49a58':n>.3?'#ecc37a':'#e4b46c';if(h<6)c='#fff4d8';else if(h<10)c='#a8784a';put(v,X,Y,Z,c);}return;}
 if(t===26){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,b=(((Y*.5+Math.sin(X*.11+Z*.08)*1.4)|0)%4+4)%4;put(v,X,Y,Z,h<6?'#8a5a3a':['#d08a52','#c47a48','#e0a066','#b86e44'][b]);}return;}
 if(t===29){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,crack=(X*3+Y*5+Z*2)%17===0;put(v,X,Y,Z,crack?'#b8a888':h<45?'#f4ecd8':h<80?'#e8dcc0':'#dccfae');}return;}
 if(t===27||t===28){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,mortar=y===0||((Y>>1)%2?X%3===0:(X+1)%3===0)&&y<5;
   let c=mortar?'#a87a4a':h<40?'#e8c890':h<75?'#dcb880':'#d0aa72';if(t===28&&y===5){c=(X+Z)%4===0?'#5ae8d8':'#2ab8b0';}put(v,X,Y,Z,c,t===28&&y===5?1:0);}return;}
 if(t===21){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%1000,band=(((Y*.42+Math.sin(X*.09+Z*.07)*1.3)|0)%3+3)%3,vein=Math.sin(X*.53+Y*.91+Z*.37)+Math.sin(Z*.47-Y*.61)*.6;
   const c=vein>1.5?(h%3?'#6ad8ff':'#d88aff'):h<2?'#ff9ee8':h<4?'#7ae8ff':h<120?'#1e1c3c':['#2c2a56','#25234a','#332f62'][band];put(v,X,Y,Z,h<60&&vein<=1.5&&h>=4?mix(c,'#000000',.2):c,vein>1.5||h<4?1:0);}return;}
 if(t===22){const open=!gget(bx,by+1,bz);for(let z=0;z<6;z++)for(let y=0;y<(open?4:6);y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%1000;put(v,X,Y,Z,h<500?'#2e2a52':'#28254a');}if(open){natFloor(v,x0,y0,z0,false);return;}for(let z=0;z<6;z++)for(let y=5;y<5;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%1000;
   const n=(Math.sin(X*.11+Z*.05)+Math.sin(Z*.13-X*.07)+Math.sin((X+Z)*.031)*1.4)/3.4,base=mix('#2c2a58','#46428a',clamp(n*.5+.5,0,1)),c=h<12?'#c8f4ff':h<18?'#ff9ee8':h<200?mix(base,'#000000',.12):h<320?mix(base,'#8a86d8',.18):base;put(v,X,Y,Z,c,h<18?1:0);}return;}
 if(t===23){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const X=x0+x,Y=y0+y,Z=z0+z,h=hx(X,Y,Z)%100,f=((Math.floor((X+Y*.5)/2)+Math.floor(Z/3))%3+3)%3,core=x>0&&x<5&&z>0&&z<5&&y>0&&y<5;const P=[['#2a8ac8','#7ae8ff','#d8faff'],['#6a4ac8','#b89aff','#efe4ff'],['#b84aa0','#ff8ad8','#ffe0f4']][f];put(v,X,Y,Z,h<4?P[2]:core?mix(P[1],P[2],.3):h<45?P[1]:mix(P[0],P[1],.45),h<45||core?1:0);}return;}
 if(t===24){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100,X=x0+x,Z=z0+z,cr=(Math.abs(Math.sin(X*.37+Z*.11)*7)<.55||Math.abs(Math.sin(Z*.29-X*.17)*7)<.45)&&y===5;put(v,X,y0+y,Z,cr?(h<40?'#ff6ad8':'#2a2440'):y<5?'#3a3660':h<5?'#d8f4ff':h<45?'#a6a2d4':'#9490c4',cr&&h<40?1:0);}return;}
 if(t===16){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100,vine=(x+y+z+((bx+bz)&3))%4===0;put(v,x0+x,y0+y,z0+z,h<4?'#d8402a':vine?(h<50?'#3a2a3a':'#4a3448'):h<20?'#2a3a24':'#3a4a2a');}if(!gget(bx,by+1,bz)&&hx(bx,bz,5)%3===0){put(v,x0+2,y0+6,z0+3,'#4a3448');put(v,x0+2,y0+7,z0+3,'#d8402a');}return;}
 if(t===17){lilyBlock(v,bx,by,bz,x0,y0,z0);return;}
 if(t===18){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100,top=y>=4;put(v,x0+x,y0+y,z0+z,top?(h<14?'#f4ecff':h<20?'#c8f0ff':'#8a4ab8'):y===0?'#e8dcc8':h<30?'#6a3a98':'#7a44a8',top&&h<20?1:0);}return;}
 if(t===19){for(let z=0;z<6;z++)for(let y=0;y<6;y++)for(let x=0;x<6;x++){const h=hx(x+x0,y+y0,z+z0)%100;put(v,x0+x,y0+y,z0+z,y===5?(h<10?'#5a7a3a':h<16?'#3a4a5a':h<40?'#4a3424':'#5a3e2a'):h<30?'#3a2818':'#4a3220');}return;}
 if(t===20){box(v,x0+1,y0,z0+1,x0+4,y0+5,z0+4,(X,Y,Z)=>hx(X,Y,Z)%5?'#e8dcc8':'#d0c4ae');return;}
 if(t===12){box(v,x0+1,y0,z0+1,x0+4,y0+5,z0+4,(x,y,z)=>{const top=!gget(bx,by+1,bz)&&y===y0+5;return top?((x-x0-2.5)**2+(z-z0-2.5)**2<2?'#c8904a':'#a8743f'):hx(x,y,z)%3?'#6a4226':'#5a3a1a';});return;}
 if(t===8){box(v,x0,y0,z0,x0+5,y0+5,z0+5,(x,y,z)=>{const h=hx(x,y,z)%100;return h<4?'#ff9ec4':h<30?'#3f8a3a':h<45?'#6fd05a':'#4fa844';});return;}
 if(KIND[t])return block(v,x0,y0,z0,KIND[t],TH0);
 if(t>=51&&t<=60){FR.block(v,bx,by,bz,t,x0,y0,z0);return;}
 if(t>=40&&window.TOUR_BLOCK)TOUR_BLOCK(v,bx,by,bz,t,x0,y0,z0,TENV);}
// helpers for the blocks and plants of the world tour (js/tour.js)
const TENV={put,box,ball,hx,sn,gget,water:()=>WATER};
function treeVox(v,x,y,z,k){
 if(k<=-50){if(window.TOUR_TREE)TOUR_TREE(v,x,y,z,k,TENV);return;}
 if(k<=-40&&k>=-44){frostTree(v,x,y,z,k);return;}
 if(k<=-30&&k>=-33){
  if(k===-30){const H=10+hx(x,z,1)%8,rib=(dx,dz)=>(dx+dz+40)%2?'#3e8a3a':'#58a84a';for(let q=0;q<H;q++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(Math.abs(dx)+Math.abs(dz)>1)continue;put(v,x+dx,y+q,z+dz,q===H-1&&!dx&&!dz?'#ff7aa8':rib(dx,dz));if((q+dx)%4===0&&(dx||dz))put(v,x+dx*2,y+q,z+dz*2,'#f4f0d8');}
   for(const sd of [-1,1]){if(hx(x,z,sd+5)%3===0)continue;const ay=3+hx(x,z,sd+7)%(H-6),ax=hx(x,z,sd+9)%2;for(let k2=1;k2<=3;k2++)put(v,x+(ax?sd*k2:0),y+ay,z+(ax?0:sd*k2),'#4a9a42');for(let q=0;q<4+hx(x,z,sd)%3;q++)put(v,x+(ax?sd*3:0),y+ay+q,z+(ax?0:sd*3),q===4?'#ffd34e':'#58a84a');}return;}
  if(k===-31){const H=16+hx(x,z,2)%8,lean=(hx(x,z,3)%3-1)*.35,lz=(hx(z,x,3)%3-1)*.35;let tx=x,tz=z;for(let q=0;q<H;q++){tx=x+Math.round(lean*q*q/H);tz=z+Math.round(lz*q*q/H);put(v,tx,y+q,tz,q%3?'#a8784a':'#8a5e38');put(v,tx+1,y+q,tz,q%3?'#9a6a40':'#7a5030');}
   const ty=y+H;for(let f=0;f<7;f++){const a=f/7*6.283;for(let q=1;q<=8;q++){const dy=Math.round(1.2*q-.18*q*q);put(v,tx+Math.round(Math.cos(a)*q),ty+dy,tz+Math.round(Math.sin(a)*q),q>6?'#7ab84a':q%2?'#4a9a3a':'#3a8a32');}}for(const [a,b] of [[1,0],[0,1],[-1,0]])put(v,tx+a,ty-1,tz+b,'#6a4a2a');return;}
  if(k===-32){const H=5+hx(x,z,4)%6;for(let q=0;q<H;q++)for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(q===H-1&&hx(x+dx,q,z+dz)%2)continue;put(v,x+dx,y+q,z+dz,q===0?'#c89a60':(q+dx+dz)%3?'#e8c890':'#d4b07a');}put(v,x,y+2,z+2,'#2ab8b0',1);
   for(let k2=0;k2<4;k2++)put(v,x+2+k2,y,z+1-(k2>>1),'#dcb880');return;}
  for(let k2=0;k2<5;k2++)put(v,x-2+k2,y,z,'#f4ecd8');for(const dz of [-1,1])for(let k2=0;k2<4;k2++)put(v,x-1+k2,y+1,z+dz*(1+(k2&1)),'#ece0c4');put(v,x+3,y,z,'#f4ecd8');put(v,x+3,y+1,z,'#f4ecd8');put(v,x+4,y+1,z,'#1a1410');
  for(let i=0;i<10;i++)put(v,x+(hx(x,i,1)%7)-3,y+(i%3),z+(hx(z,i,2)%7)-3,i%2?'#8a6a3a':'#a8845a');return;}
 if(k<=-20&&k>=-22){const PAL=[['#1a3e62','#2aa0d8','#8ae8ff','#e8fcff'],['#2e2260','#7a5ad8','#c8b0ff','#f6f0ff'],['#4a1e4e','#c8509e','#ff9ad8','#fff0fa']];
  const xtal=(bx,by,bz,L,R0,ax,az,pal)=>{const P=PAL[pal];for(let q=0;q<L;q++){const tq=q/L,r=q<L-R0-1?R0:Math.max(0,R0-(q-(L-R0-1))),cx=bx+ax*q,cz=bz+az*q,cy=by+q;
    for(let dz=-R0;dz<=R0;dz++)for(let dx=-R0;dx<=R0;dx++){if(Math.abs(dx)+Math.abs(dz)*.75>r+.25)continue;const edge=Math.abs(dx)+Math.abs(dz)*.75>r-.8,lit=dx>0||dz<0;let c=tq<.2?P[0]:tq<.7?mix(P[0],P[1],(tq-.2)/.5+.2):tq<.93?P[1]:P[2];if(edge)c=lit?mix(c,'#ffffff',.3):mix(c,'#000000',.22);if(!edge&&r>0&&dx===0&&dz===0)c=mix(c,P[2],.6);put(v,Math.round(cx+dx),cy,Math.round(cz+dz),c,tq>.55||(!edge&&tq>.25)?1:0);}}};
  const rub=(R)=>{for(let i=0;i<R*5;i++){const a=hx(x,z,i+40)%628/100,d=1+hx(z,x,i+41)%(R*10)/10;put(v,Math.round(x+Math.cos(a)*d),y,Math.round(z+Math.sin(a)*d),hx(i,x,z)%4?'#24223e':'#34305e');}};
  const pal=hx(x,z,9)%3;
  if(k===-22){xtal(x,y,z,3+hx(x,z,2)%3,0,(hx(x,z,3)%3-1)*.3,(hx(z,x,3)%3-1)*.3,pal);xtal(x+1,y,z,2,0,.4,0,(pal+1)%3);return;}
  if(k===-20){rub(3);const n=3+hx(x,z,1)%3;xtal(x,y,z,7+hx(x,z,2)%6,1,0,0,pal);for(let i=0;i<n;i++){const a=i/n*6.283+hx(x,z,i)%10/10,L=4+hx(x,i,z)%6;xtal(x+Math.round(Math.cos(a)),y,z+Math.round(Math.sin(a)),L,hx(i,z,x)%3===0?1:0,Math.cos(a)*.45,Math.sin(a)*.45,(pal+(i%2))%3);}return;}
  rub(5);const H=18+hx(x,z,3)%14;xtal(x,y,z,H,2,(hx(x,z,5)%3-1)*.08,(hx(z,x,5)%3-1)*.08,pal);for(let i=0;i<3;i++){const a=i*2.1+hx(x,z,i)%10/10;xtal(x+Math.round(Math.cos(a)*2),y,z+Math.round(Math.sin(a)*2),6+hx(i,x,z)%7,1,Math.cos(a)*.5,Math.sin(a)*.5,(pal+i+1)%3);}return;}
 if(k===-2&&THEME==='mine'){const kind=hx(x,z,77)%4;
  if(kind===0){const n=4+hx(x,z,1)%3;for(let f=0;f<n;f++){const a=f/n*6.283+hx(x,f,z)%10/10,L=6+hx(f,x,z)%4,ca=Math.cos(a),sa=Math.sin(a);for(let q=0;q<=L;q++){const out=q*.7,up=q<L*.65?q*.95:L*.62+(q-L*.65)*.2-(q-L*.65)**2*.12,px=Math.round(x+ca*out),pz=Math.round(z+sa*out),py=Math.round(y+up);
    const tip=q>=L-1;put(v,px,py,pz,tip?'#aaffdc':q<2?'#1e4a3a':'#2a7a5e',tip?1:0);if(q>1&&q<L-1&&q%2===0){put(v,Math.round(px-sa),py,Math.round(pz+ca),(q+f)%4?'#3aa87e':'#5ad8a0',(q+f)%4?0:1);put(v,Math.round(px+sa),py,Math.round(pz-ca),'#3aa87e');}}
    const L2=L+1;put(v,Math.round(x+ca*L2*.7),Math.round(y+L*.62),Math.round(z+sa*L2*.7),'#d8fff0',1);}return;}
  if(kind===1){const P=[['#1a8a8a','#7affe8'],['#6a3ab8','#d8a8ff'],['#2a5ad0','#9ad8ff']][hx(x,z,2)%3],n=2+hx(x,z,3)%3;for(let m=0;m<n;m++){const ox=m?hx(x,m,z)%7-3:0,oz=m?hx(z,m,x)%7-3:0,hS=m?2+hx(m,x,z)%3:5+hx(x,z,4)%3,rc=m?2:3+hx(x,z,5)%2,mx=x+ox,mz=z+oz;
    for(let q=0;q<hS;q++)put(v,mx,y+q,mz,q===hS-2&&!m?'#f0e4d0':'#d8ccb8');for(let dy=0;dy<=Math.ceil(rc*.7);dy++){const rr=rc-dy*.9;for(let dz=-rc;dz<=rc;dz++)for(let dx=-rc;dx<=rc;dx++){const d=Math.hypot(dx,dz);if(d>rr+.4)continue;const rim=dy===0&&d>rr-1,spot=dy>0&&hx(mx+dx,dy,mz+dz)%7===0;put(v,mx+dx,y+hS+dy,mz+dz,spot?'#ffffff':rim?P[1]:dy===0?mix(P[0],'#000000',.25):P[0],rim||spot?1:0);}}
    for(let dz=-rc+1;dz<=rc-1;dz++)for(let dx=-rc+1;dx<=rc-1;dx++)if((dx+dz)%2===0&&Math.hypot(dx,dz)<rc-.5)put(v,mx+dx,y+hS-1,mz+dz,'#e8d8c0');}return;}
  if(kind===2){const H=7+hx(x,z,6)%5;for(let q=0;q<H;q++){const px=Math.round(x+Math.sin(q*.5)*1.2),pz=Math.round(z+Math.cos(q*.45)*1.2);put(v,px,y+q,pz,q%3?'#4a3626':'#5e4632');}
   for(const s2 of [-1,1]){for(let q=0;q<5;q++){const px=x+s2*(1+q),py=y+H-Math.round((q*.6)**1.6);put(v,px,py,z,'#4a3626');}const bx2=x+s2*5,by2=y+H-6;put(v,bx2,by2,z,'#5e4632');put(v,bx2,by2-1,z,'#eaff9a',1);put(v,bx2,by2-2,z,'#c8ff6a',1);put(v,bx2,by2-3,z,'#8aff7a',1);}put(v,x,y+H,z,'#eaff9a',1);return;}
  for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){if(dx*dx+dz*dz>9.5)continue;const h=hx(x+dx,y,z+dz)%100;put(v,x+dx,y,z+dz,h<8?'#9affd0':h<50?'#2a5a3a':'#3a7a4a',h<8?1:0);if(h>92)put(v,x+dx,y+1,z+dz,'#5ad8a0',1);}return;}
 if(k===-20){const C=['#7ae8ff','#c8a8ff','#ff9ee8'];for(let i=0;i<4;i++){const ox=hx(x,z,i)%5-2,oz=hx(z,x,i)%5-2,L=4+hx(x,i,z)%6,lx=(hx(i,x,z)%3-1)*.25,lz=(hx(i,z,x)%3-1)*.25,c=C[(i+hx(x,z,9))%3];for(let q=0;q<L;q++){put(v,x+ox+lx*q,y+q,z+oz+lz*q,q===L-1?'#ffffff':c,1);if(q<L-2)put(v,x+ox+lx*q+1,y+q,z+oz+lz*q,c,1);}}return;}
 if(k===-21){const H=16+hx(x,z,3)%14,c=['#7ae8ff','#c8a8ff','#ff9ee8'][hx(x,z,4)%3];for(let q=0;q<H;q++){const w=q<H-5?2:q<H-2?1:0;for(let dz=-w;dz<=w;dz++)for(let dx=-w;dx<=w;dx++){if(Math.abs(dx)+Math.abs(dz)>w+(w>1?1:0))continue;put(v,x+dx,y+q,z+dz,(dx===-w||dz===w)&&q%4?mix(c,'#ffffff',.35):c,1);}}return;}
 if(k===-10){const H=30+hx(x,z,2)%16;for(let i=0;i<H;i++){const r=i<4?3.2-i*.3:2.1;for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){if(dx*dx+dz*dz>r*r)continue;const h=hx(x+dx,y+i,z+dz)%100;put(v,x+dx,y+i,z+dz,h<12?'#4a6a2a':h<20?'#1a120c':'#2e2016');}}
  for(let q=0;q<4;q++){const an=q*1.57+hx(x,z,q)%10/10;for(let i=0;i<7;i++)put(v,x+Math.round(Math.cos(an)*(3+i*.6)),y-1+Math.round(i*.15),z+Math.round(Math.sin(an)*(3+i*.6)),'#2e2016');}
  const cy=y+H;for(let i=0;i<9;i++){const ox=hx(i,x,1)%15-7,oz=hx(i,z,2)%15-7,oy=hx(i,x+z,3)%7-2,r=3+hx(i,x,z)%3;for(let dz=-r;dz<=r;dz++)for(let dy=-2;dy<=2;dy++)for(let dx=-r;dx<=r;dx++){if(dx*dx+dz*dz+dy*dy*2>r*r)continue;const h=hx(x+ox+dx,cy+oy+dy,z+oz+dz)%100;put(v,x+ox+dx,cy+oy+dy,z+oz+dz,h<10?'#c8502a':h<45?'#3a2a3a':h<75?'#4a3448':'#5a3a4a');}}
  for(let i=0;i<10;i++){const hx2=x+hx(i,x,7)%15-7,hz=z+hx(i,z,8)%15-7,L=4+hx(i,x,9)%9;for(let k2=0;k2<L;k2++)put(v,hx2,cy-3-k2,hz,k2===L-1?'#8ac87a':'#5a7a4a',k2===L-1?1:0);}return;}
 if(k===-11){for(let i=0;i<4;i++){const ox=hx(x,z,i)%5-2,oz=hx(z,x,i)%5-2,L=5+hx(x,i,z)%5;for(let q=0;q<L;q++)put(v,x+ox,y+q,z+oz,'#6a8a3a');put(v,x+ox,y+L,z+oz,'#6a3a1a');put(v,x+ox,y+L+1,z+oz,'#6a3a1a');}return;}
 if(k===-12){const hh=3+hx(x,z,3)%4,c=hx(x,z,4)%2?'#5ff0ff':'#b06bff';for(let q=0;q<hh;q++)put(v,x,y+q,z,'#e8dcc8');box(v,x-2,y+hh,z-2,x+2,y+hh,z+2,c,1);box(v,x-1,y+hh+1,z-1,x+1,y+hh+1,z+1,c,1);return;}
 if(k===-2||k===-3&&false){const c=k===-2?['#6fe3c8','#b8fff0']:['#b8a8ff','#e8d8ff'];for(let i=0;i<5;i++){const a=i*1.26+x,hh=3+hx(x,z,i)%6,ox=Math.round(Math.cos(a)*2),oz=Math.round(Math.sin(a)*2);for(let q=0;q<hh;q++)put(v,x+ox+Math.round(q*Math.cos(a)*.2),y+q,z+oz,q===hh-1?c[1]:c[0],1);}return;}
 if(k===-3){const hh=4+hx(x,z,3)%7;for(let q=0;q<hh;q++){const w=Math.max(0,Math.round((1-q/hh)*2));box(v,x-w,y+q,z-w,x+w,y+q,z+w,q%3?'#4a4458':'#3a3446');}if(hx(x,z,5)%3===0){put(v,x+2,y,z,'#5ff0ff',1);put(v,x+2,y+1,z,'#b8fff0',1);}return;}
 if(k===-4){const c=k===-4?'#6fe3c8':'#b8a8ff';for(let i=0;i<5;i++){const a=i*1.26+x,hh=3+hx(x,z,i)%6,ox=Math.round(Math.cos(a)*2),oz=Math.round(Math.sin(a)*2);for(let q=0;q<hh;q++)put(v,x+ox,y+q,z+oz,q===hh-1?'#ffffff':i%2?c:'#b8a8ff',1);}return;}
 const AU=THEME==='thorn';
 if(k<0){box(v,x-2,y,z-2,x+2,y+2,z+2,(X,Y,Z)=>{const h=hx(X,Y,Z)%100;return AU?(h<8?'#ff4a3a':h<35?'#6a3a22':h<60?'#8a4a2a':'#a85a30'):h<6?'#ff9ec4':h<35?'#3f8a3a':h<60?'#5cbf4a':'#4fa844';});box(v,x-1,y+3,z-1,x+1,y+3,z+1,AU?'#a85a30':'#5cbf4a');if(AU)for(let i=0;i<4;i++)put(v,x-3+hx(x,i,z)%7,y+1+i%3,z-3+hx(z,i,x)%7,'#3a2418');return;}
 const pink=k===7,birch=k===3&&!AU,th=8+k%3*2,tc=birch?['#e8e4dc','#3a3430']:AU?['#3a2418','#2a1a12']:['#6a4226','#5a3a1a'];
 for(let i=0;i<th;i++){const o=AU?Math.round(Math.sin(i*.6+k)*1.2):0;box(v,x-1+o,y+i,z-1,x+o,y+i,z,(X,Y,Z)=>birch&&hx(X,Y,Z)%5===0?tc[1]:hx(X,Y,Z)%4?tc[0]:AU?'#1a100a':'#4a2e18');}
const L=AU?[['#ffb84a','#ff8a3c','#e0602a'],['#e0603a','#c8402a','#a8302a'],['#ffd060','#ffb03a','#e08a2a'],['#a86ad8','#8a4ab8','#6a3a98']][k%4]:pink?['#ffb8d4','#ff9ec4','#ff86b4']:k%2?['#5cbf4a','#4fa844','#3f8a3a']:['#6fd05a','#5cbf4a','#4a9e3e'],cy=y+th;
 const leaf=(X,Y,Z)=>{const h=hx(X,Y,Z)%100;return Y>cy+2&&h<45?L[0]:h<15?L[2]:h<70?L[1]:L[0];};
 box(v,x-4,cy-2,z-4,x+3,cy+2,z+3,leaf);box(v,x-3,cy+3,z-3,x+2,cy+4,z+2,leaf);
 for(const [dx,dz] of [[-5,0],[4,-1],[0,4],[-1,-5]])if(hx(x+dx,z+dz,k)%2)box(v,x+dx-1,cy-1,z+dz-1,x+dx+1,cy+1,z+dz+1,leaf);
 for(let i=0;i<6;i++){const px=x-4+hx(i,x,z)%8,pz=z-4+hx(z,i,x)%8;put(v,px,cy-3,pz,L[2]);}}
let CHUNKS=[],CHQ=[];const CB=10;
// ===== natural rock: break up flat faces and straight edges so walls, pits and mazes do not look built =====
// Visual only (voxels inside the chunk mesh); collision stays on the block grid. Never in Petal Meadow / the glade.
const ROCKT=new Set([2,3,10,13,14,16,19,21,22,24,25,26,31,33,34,40,41,42,43]);
const rnz=(a,b,c,s)=>{const A=a/s,B=b/s,fa=Math.floor(A),fb=Math.floor(B),ta=A-fa,tb=B-fb,h=(i,j)=>(hx(i,j,c)%1000)/1000,l=(p,q,t)=>p+(q-p)*(t*t*(3-2*t));
 return l(l(h(fa,fb),h(fa+1,fb),ta),l(h(fa,fb+1),h(fa+1,fb+1),ta),tb);};
function roughChunk(v,bx0,bz0,bx1,bz1){if(THEME==='meadow')return;
 const full=(x,y,z)=>{const t=gget(x,y,z);return !!t&&t!==9&&t!==30&&t!==15&&SH(t)===6;},D4=[[1,0],[-1,0],[0,1],[0,-1]];
 for(let bz=bz0;bz<=bz1;bz++)for(let bx=bx0;bx<=bx1;bx++){
  const C=bx>=0&&bz>=0&&bx<LW&&bz<LL&&CELL?CELL[bz*LW+bx]:null,floorY=C&&C.s?Math.floor(C.s.h):-99;
  for(let by=0;by<LH;by++){const t=gget(bx,by,bz);if(!ROCKT.has(t)&&t!==54&&t!==51)continue;const X0=bx*BS,Y0=by*BS,Z0=bz*BS,up=!full(bx,by+1,bz);
   // side faces open to air: clustered pockets carved in, lumps pushed out (bigger on high walls and down in pits)
   for(const [dx,dz] of D4){if(full(bx+dx,by,bz+dz))continue;const salt=dx?(dx>0?11:13):(dz>0?17:19),big=by>=floorY+2||by<floorY-1?1:0;
    for(let u=0;u<6;u++)for(let y=0;y<6;y++){const fx=dx?(dx>0?X0+5:X0):X0+u,fz=dz?(dz>0?Z0+5:Z0):Z0+u,Y=Y0+y,i=ix(v,fx,Y,fz);if(i<0||!v.a[i])continue;
     const n=rnz(dx?fz:fx,Y,salt,2.6)*.8+(hx(fx,Y,fz)%100)/500;
     if(n<.26){v.a[i]=0;if(n<.16&&big){const j=ix(v,fx-dx,Y,fz-dz);if(j>=0)v.a[j]=0;}}
     else if(n>.67){const c=v.a[i],o1=ix(v,fx+dx,Y,fz+dz);if(o1>=0&&!v.a[o1])v.a[o1]=c;if(n>.76&&big){const o2=ix(v,fx+2*dx,Y,fz+2*dz);if(o2>=0&&!v.a[o2])v.a[o2]=c;}}}}
   if(!up)continue;
   // top: chip the rim where a side is open, and heap small lumps on wall tops
   const wallTop=by+1>=floorY+2;
   for(let x=0;x<6;x++)for(let z=0;z<6;z++){const X=X0+x,Z=Z0+z,Y=Y0+5,i=ix(v,X,Y,Z);if(i<0||!v.a[i])continue;
    const rim=(x===0&&!full(bx-1,by,bz))||(x===5&&!full(bx+1,by,bz))||(z===0&&!full(bx,by,bz-1))||(z===5&&!full(bx,by,bz+1)),n=rnz(X,Z,23,2.2);
    if(rim&&n<.42){v.a[i]=0;continue;}
    if(wallTop&&n>.68){const o=ix(v,X,Y+1,Z);if(o>=0&&!v.a[o])v.a[o]=v.a[i];if(n>.8){const o2=ix(v,X,Y+2,Z);if(o2>=0&&!v.a[o2])v.a[o2]=v.a[i];}}}}}}
// block level: off-route walls get jagged, uneven tops (only ever raised, so no new way out opens)
function natKeep(rooms,tight){const M=tight?0:2;const S=LF.spec||{},keep=new Set(),k=(x,z)=>x+','+z,area=(x0,z0,x1,z1)=>{for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)keep.add(k(x,z));};
 for(const t of TREES)keep.add(k(Math.floor(t[0]/BS),Math.floor(t[2]/BS)));
 if(rooms)for(const r of S.rooms||[])area(r.x0-2,r.z0-2,r.x1+2,r.z1+2);
 for(const m of S.mazes||[])area(m.x0-M,m.z0-M,m.x0+m.rows[0].length-1+M,m.z0+m.rows.length-1+M);
 for(const d of S.doors||[]){if(tight){const a=Math.ceil((d.w||3)/2)+(d.fl??d.flank??3)+1;area(d.c[0]-(d.ax==='x'?a:2),d.c[1]-(d.ax==='x'?2:a),d.c[0]+(d.ax==='x'?a:2),d.c[1]+(d.ax==='x'?2:a));}else area(d.c[0]-9,d.c[1]-9,d.c[0]+9,d.c[1]+9);}
 for(const p of S.plats||[]){for(const e of [p.a,p.b]){const r=tight?1:3;area(e[0]-r,e[1]-r,e[0]+r,e[1]+r);}const n=Math.ceil(Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1]))*2+2;for(let q=0;q<=n;q++){const x=Math.round(p.a[0]+(p.b[0]-p.a[0])*q/n),z=Math.round(p.a[1]+(p.b[1]-p.a[1])*q/n);area(x-2,z-2,x+2,z+2);}}
 for(const p of S.pads||[]){area(p.c[0]-2,p.c[1]-2,p.c[0]+2,p.c[1]+2);area(p.to[0]-3,p.to[1]-3,p.to[0]+3,p.to[1]+3);}
 for(const r of S.keep||[])area(...r);
 if(S.ring){const g=S.ring;area(Math.floor(g.c[0]-g.r1-3),Math.floor(g.c[1]-g.r1-3),Math.ceil(g.c[0]+g.r1+3),Math.ceil(g.c[1]+g.r1+3));}
 if(SHAFT)area(SHAFT.x-SHAFT.R-2,SHAFT.z-SHAFT.R-2,SHAFT.x+SHAFT.R+2,SHAFT.z+SHAFT.R+2);
 for(const c of S.cracks||[])for(const [x,z] of c.cells||[])area(x-2,z-2,x+2,z+2);
 return {keep,k};}
// cliffs: no sheer, straight drops. Rock behind every cliff foot is reshaped by its distance from the foot: one block
// above the floor at the edge, then rising in rough, noisy steps to the old top (some crags stay steep). Only ever
// lowers rock; never pits, keep zones or trees. Off-route slopes cannot be climbed: LF.fence fences them.
var ERO=null;
function erodeEdges(){window.__eroC=[];ERO=new Uint8Array(LW*LL);if(THEME==='meadow'||!CELL)return;const {keep,k}=natKeep(false,true),W=LW,L=LL,N=W*L;
 const surf=(x,z)=>{for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t&&(t===9||SH(t)))return y+1;}return 0;},D4=[[1,0],[-1,0],[0,1],[0,-1]];
 const T=new Int16Array(N);for(let z=0;z<L;z++)for(let x=0;x<W;x++)T[z*W+x]=surf(x,z);
 const dist=new Int8Array(N).fill(-1),base=new Int16Array(N),q=[];
 // cliff feet: walkable cells (not pits) with a neighbour at least 3 blocks higher
 for(let z=1;z<L-1;z++)for(let x=1;x<W-1;x++){const c=z*W+x,h=T[c];if(h<=0)continue;const C=CELL[c];if(C&&C.s&&h<Math.floor(C.s.h)-1&&gget(x,h-1,z)!==9)continue;
  if(D4.some(([dx,dz])=>T[c+dz*W+dx]-h>=3)){dist[c]=0;base[c]=h;q.push(c);}}
 for(let i=0;i<q.length;i++){const c=q[i],x=c%W,z=(c/W)|0;if(dist[c]>=4)continue;
  for(const [dx,dz] of D4){const nx=x+dx,nz=z+dz;if(nx<1||nz<1||nx>=W-1||nz>=L-1)continue;const n=nz*W+nx;if(dist[n]>=0||T[n]-base[c]<3)continue;dist[n]=dist[c]+1;base[n]=base[c];q.push(n);}}
 if(window.__eroDbgOn)window.__eroDbg={dist,base,T,keep:[...keep]};
 let changed=0;
 for(let c=0;c<N;c++){if(dist[c]<1)continue;const x=c%W,z=(c/W)|0;if(keep.has(k(x,z)))continue;const Cc=CELL[c];if(Cc&&Cc.s&&Cc.d<=Cc.s.r+.5)continue;/* the path itself is never cut */const Tw=T[c],tt=gget(x,Tw-1,z);if(!ROCKT.has(tt))continue;
  if(rnz(x,z,61,3)>.8)continue; // a few steep crags stay
  const target=base[c]+1+Math.floor((dist[c]-1)*1.7+rnz(x,z,57,2.2)*2.2);if(target>=Tw)continue;
  const body=gget(x,Math.max(0,Tw-2),z)||tt;for(let y=target;y<Tw;y++)gset(x,y,z,0);gset(x,target-1,z,tt);if(target>1&&!SH(gget(x,target-2,z)))gset(x,target-2,z,body);changed++;ERO[c]=1;if(window.__eroDbgOn)window.__eroC.push([x,z,Tw-target]);}
 window.__eroN=changed;}
function roughTerrain(){if(THEME==='meadow'||!CELL)return;const {keep,k}=natKeep(true);
 for(let z=1;z<LL-1;z++)for(let x=1;x<LW-1;x++){const C=CELL[z*LW+x];if(!C||!C.s||C.d<=C.s.r+.6||keep.has(k(x,z)))continue;
  let top=-1;for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t){top=y;break;}}if(top<0)continue;const tt=gget(x,top,z);if(!ROCKT.has(tt)||top+1<Math.floor(C.s.h)+3)continue;
  const n=rnz(x,z,77,2.6),add=(hx(x,z,91)%41===0?3:0)+(n>.7?2:n>.5?1:0);if(!add)continue;const body=gget(x,top-1,z)||tt;
  for(let a=1;a<=add&&top+a<LH;a++){gset(x,top+a-1,z,body);gset(x,top+a,z,tt);}}}
function initChunks(){CHUNKS=[];CHQ=[];for(let bz=-EXT;bz<LL+EXT;bz+=CB)for(let bx=-EXT;bx<LW+EXT;bx+=CB)CHQ.push({bx,bz,cx:(bx+CB/2)*BS,cz:(bz+CB/2)*BS,built:false});}
function* upMeshG(v,lim,noDown,mask=0){const nz=noDown&&GQ==='low'?0:.1;if(SOFT){const q=meshSoft(v,nz,1,lim,noDown);return {q,nq:q.length/21};}const d=yield* meshG(v,nz,lim,mask|(noDown?8:0));const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return {b,n:d.length/11};}
function upMesh(v,lim,noDown){return runG(upMeshG(v,lim,noDown));}
// blocks two or more deep inside solid ground: nothing of them can ever show, so they are filled plainly instead of voxel by voxel
const FULLT=new Set([1,2,3,10,13,14,16,19,21,22,25,26,33,34,40,41,43,45,51,52,53,54,55,57,58,60]),D6=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const encl=(x,y,z)=>{for(const [a,b,c] of D6)if(!FULLT.has(gget(x+a,y+b,z+c)))return false;return true;},buried=(x,y,z)=>{if(x<-EXT||z<-EXT||x>=LW+EXT||z>=LL+EXT||!encl(x,y,z))return false;for(const [a,b,c] of D6)if(!encl(x+a,y+b,z+c))return false;return true;};
function fillB(v,x0,y0,z0){for(let z=z0;z<z0+BS;z++)for(let y=y0;y<y0+BS;y++)for(let x=x0;x<x0+BS;x++){const i=ix(v,x,y,z);if(i>=0)v.a[i]=33554432;}}
// one chunk of the world, in small steps (yield) so it can be spread over several frames; mask = face directions to leave out
function* buildChunkG(c,mask=0){const bx0=c.bx,bz0=c.bz,bx1=Math.min(LW+EXT,bx0+CB)-1,bz1=Math.min(LL+EXT,bz0+CB)-1,P=10,mine=THEME==='mine';
 const bounds=[bx0*BS-P,EXT?-46:-2,bz0*BS-P,(bx1+1)*BS+P,LH*BS+24,(bz1+1)*BS+P],v=V(...bounds);let hasW=false,wet=!!((G.spouts&&G.spouts.length)||(G.lspouts&&G.lspouts.length));
 for(let z=bz0-2;z<=bz1+2&&!wet;z++)for(let y=0;y<LH&&!wet;y++)for(let x=bx0-2;x<=bx1+2;x++){const t=gget(x,y,z);if(t===9||t===15||t===17||t===48){wet=true;break;}}
 yield;WATER=[0,1,2].map(()=>wet?V(...bounds):V(0,0,0,0,0,0));yield;
 for(let z=bz0-2;z<=bz1+2;z++){for(let y=0;y<LH;y++)for(let x=bx0-2;x<=bx1+2;x++){const t=gget(x,y,z);if(!t)continue;if(FULLT.has(t)&&buried(x,y,z)){fillB(v,x*BS,y*BS,z*BS);continue;}blockVox(v,x,y,z,t);if(t===9||t===15||t===48)hasW=true;}yield;}
 roughChunk(v,bx0-2,bz0-2,bx1+2,bz1+2);yield;
 for(let z=bz0;z<=bz1;z++)for(let x=bx0;x<=bx1;x++){
  for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(!t)continue;const top=y*BS+(t===11?3:6),x0=x*BS,z0=z*BS;
   if((t===1)&&!gget(x,y+1,z)){
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){if(SOLID(gget(x+dx,y,z+dz)))continue;for(let k=0;k<6;k++){const px=dx?x0+(dx>0?6:-1):x0+k,pz=dz?z0+(dz>0?6:-1):z0+k;const AU=THEME==='thorn';put(v,px,top-1,pz,AU?'#c9963e':'#6fd05a');if(hx(px,pz,2)%3===0)put(v,px,top-2,pz,AU?'#a8722e':'#5cbf4a');if(hx(px,pz,4)%5===0)put(v,px,top-3,pz,AU?'#93702e':'#4fa844');}}
    for(let i=0;i<2;i++){const px=x0+1+hx(x,z,i)%4,pz=z0+1+hx(z,x,i+9)%4,q=hx(x,i,z)%100;
     if(THEME==='thorn'&&q<40){if(q<14){const hh=1+hx(px,pz)%3;for(let k=0;k<hh;k++)put(v,px,top+k,pz,k===hh-1?'#e8c06a':'#b08a3a');}else if(q<28){const c=['#ff8a3c','#e0503a','#ffc04a','#a8302a'][q%4];put(v,px,top,pz,c);put(v,px+1,top,pz,c);put(v,px,top,pz+1,c);}
      else if(q<33){put(v,px,top,pz,'#e8e0d0');box(v,px-1,top+1,pz-1,px+1,top+1,pz+1,'#8a4ab8');put(v,px,top+2,pz,'#8a4ab8');put(v,px,top+1,pz-1,'#e8d0ff');}
      else if(q<36){box(v,px-1,top,pz-1,px+1,top+1,pz+1,(X,Y,Z)=>(X+Z)%2?'#ff8a1a':'#e8700a');put(v,px,top+2,pz,'#3f6a2a');}else{box(v,px,top,pz,px+1,top,pz,'#8a8496');}}
     else if(q<22){const hh=1+hx(px,pz)%3;for(let k=0;k<hh;k++)put(v,px,top+k,pz,k===hh-1?'#9be86e':'#5cbf4a');put(v,px+1,top,pz,'#5cbf4a');}
     else if(q<32){put(v,px,top,pz,'#3f8a3a');const fc=['#ff9ec4','#ffd34e','#ffffff','#b8a8ff','#ff7a6a'][q%5];put(v,px,top+1,pz,'#ffd34e');put(v,px+1,top+1,pz,fc);put(v,px-1,top+1,pz,fc);put(v,px,top+1,pz+1,fc);put(v,px,top+1,pz-1,fc);}
     else if(q<35){put(v,px,top,pz,'#f4ede0');box(v,px-1,top+1,pz-1,px+1,top+1,pz+1,'#e0403a');put(v,px,top+2,pz,'#e0403a');put(v,px-1,top+1,pz,'#ffffff');}
     else if(q<40){box(v,px,top,pz,px+1,top,pz,'#9e98aa');put(v,px,top+1,pz,'#b8b2c4');}}}
   if(t===13&&!gget(x,y+1,z)){const q=hx(x,z,4)%100,px=x0+1+hx(x,z,5)%4,pz=z0+1+hx(z,x,6)%4;if(q<10){box(v,px,top,pz,px+1,top,pz,'#6e6878');put(v,px,top+1,pz,'#8a8496');}else if(q<14){put(v,px,top,pz,'#e8e0d0');box(v,px-1,top+1,pz-1,px+1,top+1,pz+1,'#5ff0ff',1);}else if(q<16){box(v,px-1,top,pz-1,px+1,top+2,pz+1,(X,Y,Z)=>Y===top+2?'#c8904a':'#8a5a2a');}}
   if(t===14&&!gget(x,y+1,z)){const q=hx(x,z,4)%60,px=x0+1+hx(x,z,5)%4,pz=z0+1+hx(z,x,6)%4;
    if(q<8)put(v,px,top,pz,'#4f7a5a');else if(q<12){put(v,px,top,pz,'#7affc8',1);put(v,px+1,top,pz,'#4f7a5a');put(v,px,top,pz+1,'#7affc8',1);}
    else if(q<14&&y>2){const c=q%2?'#b06bff':'#5ff0ff',hh=2+hx(x,z,9)%3;for(let k=0;k<hh;k++)put(v,px,top+k,pz,'#e8e0d0');box(v,px-1,top+hh,pz-1,px+1,top+hh,pz+1,c,1);put(v,px,top+hh+1,pz,c,1);put(v,px-1,top+hh,pz,'#ffffff',1);}}
   if(t===4&&hx(x,z,4)%3===0)put(v,x0+hx(x,z,5)%6,top,z0+hx(z,x,6)%6,'#a8a2b4');
   if(t===9&&hx(x,z,8)%4===0){const px=x0+2,pz=z0+2;if(mine){put(v,px,top-2,pz,'#5ff0ff',1);}else{box(v,px,top-2,pz,px+1,top-2,pz+1,'#3f9a3a');if(hx(x,z,9)%2)put(v,px,top-1,pz,'#ff9ec4');}}
   if(t===9&&!mine&&hx(x,z,10)%7===0){for(let k=0;k<4;k++)put(v,x0+5,top-2+k,z0+1,k>2?'#7a4a24':'#4f7a3a');}
   if(t===5&&!fl(x,z)){for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){if(gget(x+dx,y,z+dz))continue;if(mine&&!fl(x+dx,(z+dz))&&y>1)continue;const ex=dx>0?x0+5:dx<0?x0:-1,ez=dz>0?z0+5:dz<0?z0:-1;
     for(let k=0;k<6;k++){const px=ex>=0?ex:x0+k,pz=ez>=0?ez:z0+k;if(k===0)box(v,px,top,pz,px,top+4,pz,'#5a3a1a');put(v,px,top+4,pz,'#d8c08a');}}}
   if(t===11&&!gget(x,y+1,z)){for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const n=gget(x+dx,y,z+dz);if(n&&n!==11&&SH(n)===6&&SOLID(gget(x+dx,y+1,z+dz))){const ex=dx>0?x0+5:dx<0?x0:x0+2,ez=dz>0?z0+5:dz<0?z0:z0+2;box(v,ex,top,ez,ex,top+5,ez,'#6a4226');}}}
   if(AR&&t!==9&&t!==5)arenaDeco(v,x,z,top);
   break;}
  // cave floors under every drop: glowing crystals and mushrooms
  if(fl(x,z)===1){const x0=x*BS,z0=z*BS,q=hx(x,z,31)%100;if(q<22)treeVox(v,x0+3,BS*(gget(x,1,z)===9?1:2),z0+3,THEME==='crystal'?-20:-4);else if(q<40){put(v,x0+2,12,z0+3,'#e8e0d0');box(v,x0+1,13,z0+2,x0+3,13,z0+4,'#5ff0ff',1);}}
  if(SOLID(gget(x,0,z))&&!fl(x,z)){let edge=false;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(!SOLID(gget(x+dx,0,z+dz))&&!fl(x+dx,(z+dz)))edge=true;
   if(edge){const L=4+hx(x,z,11)%10,cx=x*BS+2.5,cz=z*BS+2.5;for(let k=0;k<L;k++){const w=Math.max(0,Math.round((1-k/L)*3));box(v,cx-w,-1-k,cz-w,cx+w-1+(w?0:1),-1-k,cz+w-1+(w?0:1),k>L*.6?'#6e6878':hx(x,k,z)%4?'#8a8496':'#7a4426');}
    const rl=4+hx(z,x,3)%14;for(let k=0;k<rl;k++)put(v,x*BS+hx(x,z,13)%6,-1-k,z*BS+hx(z,x,14)%6,hx(x,z,15)%2?'#5a3a1a':'#4fa844');}}}
 yield;
 for(const [tx,ty,tz,k] of TREES)if(tx>=bx0*BS-16&&tx<=(bx1+1)*BS+16&&tz>=bz0*BS-16&&tz<=(bz1+1)*BS+16)treeVox(v,tx,ty,tz,k);
 for(const [rx,ry,rz,c] of RAILS)if(rx>=bounds[0]&&rx<=bounds[3]&&rz>=bounds[2]&&rz<=bounds[5])put(v,rx,ry,rz,c);
 for(const [ax,az,bx,bz,by] of BEAMS){const mx=(ax+bx)/2,mz=(az+bz)/2;if(mx>=bounds[0]&&mx<=bounds[3]&&mz>=bounds[2]&&mz<=bounds[5]){for(let k=1;k<=3;k++)put(v,mx,by-k,mz,'#3a3446');box(v,mx-1,by-6,mz-1,mx+1,by-4,mz+1,(X,Y,Z)=>Y===by-4||Y===by-6?'#2a2430':'#ffc05a',1);}
  const n=Math.ceil(Math.hypot(bx-ax,bz-az));for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;if(x<bounds[0]||x>bounds[3]||z<bounds[2]||z>bounds[5])continue;box(v,x,by,z,x+1,by+1,z+1,i%4?'#8a5a2a':'#6a4226');}}
 for(const [sx,sz] of G.spouts||[]){if(sx<bx0-1||sx>bx1+1||sz<bz0-1||sz>bz1+1)continue;let top=0;for(let y=LH-1;y>=0;y--)if(SOLID(gget(sx,y,sz))){top=(y+1)*BS;break;}hasW=true;
  for(let f=0;f<3;f++)for(let y=top;y>=top-26;y--)for(let k=0;k<4;k++)for(let j=0;j<4;j++){if(k&&k<3&&j&&j<3)continue;const h=hx(y+f*3,k,j)%100;put(WATER[f],sx*BS+1+k,y,sz*BS+1+j,h<15?'#ffffff':h<55?'#7fd0ff':'#4aa8ff',h<40);}}
 for(const [sx,sz] of G.lspouts||[]){if(THEME!=='mine'||sx<bx0-1||sx>bx1+1||sz<bz0-1||sz>bz1+1)continue;let top=0;for(let y=LH-1;y>=0;y--)if(SOLID(gget(sx,y,sz))){top=(y+1)*BS;break;}hasW=true;
  for(let f=0;f<3;f++)for(let y=top;y>=10;y--)for(let k=0;k<4;k++)for(let j=0;j<4;j++){if(k&&k<3&&j&&j<3)continue;const h=hx(y+f*3,k,j)%100;put(WATER[f],sx*BS+1+k,y,sz*BS+1+j,h<15?'#fff3a0':h<55?'#ffa030':'#ff5a14',1);}}
 const lim=[bx0===-EXT?bx0*BS-P:bx0*BS,bx1===LW+EXT-1?(bx1+1)*BS+P:(bx1+1)*BS-1,bz0===-EXT?bz0*BS-P:bz0*BS,bz1===LL+EXT-1?(bz1+1)*BS+P:(bz1+1)*BS-1];
 yield;const mh=yield* upMeshG(v,lim,false,mask);c.built=true;const I={m:{parts:[{n:'c',mesh:mh,alt:null,piv:[0,0,0],par:-1}],kind:'chunk',h:0,lights:[],id:'chunk'},x:0,y:0,z:0,ry:0,anim:'',t:0,s:1,stat:1,cx:c.cx,cz:c.cz};
 c.I=I;c.W=null;CHUNKS.push(I);if(G.insts)G.insts.unshift(I);
 if(hasW){const wf=[];for(const w of WATER){wf.push(yield* upMeshG(w,lim,true,mask));yield;}const W={m:{parts:[{n:'w',mesh:wf[0],alt:null,piv:[0,0,0],par:-1}],kind:'chunk',h:0,lights:[],id:'water'},x:0,y:0,z:0,ry:0,anim:'',t:0,s:1,stat:1,cx:c.cx,cz:c.cz,wf};c.W=W;CHUNKS.push(W);if(G.insts)G.insts.unshift(W);}
 WATER=null;return I;}
function buildChunk(c){return runG(buildChunkG(c));}
function rebuildAt(x0,z0,x1,z1){for(const c of CHQ){if(!c.built||c.bx>x1+2||c.bx+CB<x0-2||c.bz>z1+2||c.bz+CB<z0-2)continue;const old=[c.I,c.W].filter(Boolean);CHUNKS=CHUNKS.filter(I=>!old.includes(I));G.insts=G.insts.filter(I=>!old.includes(I));c.built=false;buildChunk(c);}insts=G.insts;}
function buildNear(x,z,R,max){const list=CHQ.filter(c=>!c.built&&Math.hypot(c.cx-x,c.cz-z)<R).sort((a,b)=>Math.hypot(a.cx-x,a.cz-z)-Math.hypot(b.cx-x,b.cz-z));for(let i=0;i<Math.min(max,list.length);i++)buildChunk(list[i]);}
function waterTop(x,z){const bx=Math.floor(x/BS),bz=Math.floor(z/BS);for(let by=LH-1;by>=0;by--){const t=gget(bx,by,bz);if(t===9)return by*BS+5;if(t)return null;}return null;}
const solidAt=(x,y,z)=>{const bx=Math.floor(x/BS),by=Math.floor(y/BS),bz=Math.floor(z/BS),t=gget(bx,by,bz);return SH(t)>0&&y-by*BS<SH(t);};
function groundAt(x,z,fromY){const bx=Math.floor(x/BS),bz=Math.floor(z/BS);for(let by=Math.min(LH-1,Math.floor(fromY/BS));by>=0;by--){const t=gget(bx,by,bz);if(SH(t)&&by*BS+SH(t)<=fromY+.01)return by*BS+SH(t);}return -999;}
function hits(o,w,h){if(G.dyn&&G.dyn.length&&LF.dynHit(o,w,h))return true;if(o===G.p&&FLO&&LF.fenceHit(o,w,h))return true;for(let bx=Math.floor((o.x-w)/BS);bx<=Math.floor((o.x+w)/BS);bx++)for(let by=Math.floor(o.y/BS);by<=Math.floor((o.y+h-.01)/BS);by++)for(let bz=Math.floor((o.z-w)/BS);bz<=Math.floor((o.z+w)/BS);bz++){const t=gget(bx,by,bz),sh=SH(t);if(sh&&o.y<by*BS+sh-.001&&o.y+h>by*BS)return true;}return false;}
function landTop(o,w,h){let top=G.dyn&&G.dyn.length?LF.dynTop(o,w,h):-1e9;for(let bx=Math.floor((o.x-w)/BS);bx<=Math.floor((o.x+w)/BS);bx++)for(let by=Math.floor(o.y/BS);by<=Math.floor((o.y+h-.01)/BS);by++)for(let bz=Math.floor((o.z-w)/BS);bz<=Math.floor((o.z+w)/BS);bz++){const t=gget(bx,by,bz),sh=SH(t);if(sh&&o.y<by*BS+sh&&o.y+h>by*BS)top=Math.max(top,by*BS+sh);}return top;}

/* ---- extra models for the world ---- */
function queenModel(){const v=V(-22,-1,-20,22,44,20),RX=18,RZ=16,H=30;
 const inside=(x,y,z)=>{const e=Math.abs((x+.5)/RX)**3.2+Math.abs((z+.5)/RZ)**3.2;if(e>1)return false;const top=H-Math.max(0,(e-.35))*14;return y>=0&&y<=top;};
 const fz=(x,y)=>{for(let z=RZ+1;z>=0;z--)if(inside(x,y,z))return z;return -99;};
 for(let z=-RZ-1;z<=RZ+1;z++)for(let x=-RX-1;x<=RX+1;x++)for(let y=0;y<=H;y++){if(!inside(x,y,z))continue;const h=hx(x,y,z)%100;let c=y<4?'#2f8f3f':y<10?'#4fc45a':y<22?'#6ee06e':'#8aea7e';
  if(h<6)c=mix(c,'#ffffff',.25);if(h>96)c=mix(c,'#000000',.12);put(v,x,y,z,c);}
 // gloss and bubbles
 for(let y=21;y<=28;y++)for(let x=-13;x<=-6;x++){if((x+13)+(28-y)<4||x+y>14)continue;for(let z=RZ+1;z>=-RZ;z--)if(get(v,x,y,z)){if((x+y)%7!==0)put(v,x,y,z,'#d8ffd0');break;}}
 for(const [bx,by,r] of [[9,16,2.5],[13,9,1.6],[-14,12,1.8],[5,24,1.4]]){for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++){const d=Math.hypot(x,y);if(d>r)continue;const z=fz(bx+x,by+y);if(z>-99)put(v,bx+x,by+y,z,d>r-1?'#3fae4f':'#b8f8a8');}}
 // swallowed things seen through the jelly
 for(const [x,y,c] of [[-12,6,'#8a8496'],[-11,6,'#8a8496'],[-10,7,'#8a8496'],[-9,8,'#c9a27a'],[12,5,'#5ff0ff'],[13,6,'#5ff0ff'],[12,6,'#bff8ff']]){const z=fz(x,y);if(z>-99)put(v,x,y,z,mix(c,'#4fc45a',.45));}
 // face
 const F=(x,y,c,g,o=0)=>{const z=fz(x,y);if(z>-99)put(v,x,y,z+o,c,g);};
 for(const [cx,dir] of [[-7,1],[6,-1]]){for(let y=15;y<=21;y++)for(let x=cx-4;x<=cx+4;x++){const d=((x-cx)/4.4)**2+((y-18)/3.6)**2;if(d>1)continue;F(x,y,d>.75?'#1f3a24':'#fffbe8',0,1);}
  for(let y=16;y<=19;y++)for(let x=cx-1;x<=cx+1;x++)F(x+dir,y,'#140a10',0,1);F(cx+dir-1,19,'#ffffff',0,2);F(cx+dir,19,'#ffffff',0,2);
  for(let k=0;k<11;k++){const x=cx-5+k,y=22+Math.round((dir>0?k:10-k)*.35);F(x,y,'#1d4a24',0,1);F(x,y+1,'#1d4a24',0,1);}}
 for(let x=-10;x<=10;x++){const curve=Math.round(Math.abs(x)*.18);for(let y=6+curve;y<=12-curve+(Math.abs(x)<8?0:0);y++){F(x,y,y===6+curve?'#7a1a2a':'#2a0a14',0,1);}
  if(x%3===0){F(x,12-curve,'#fff8e8',0,1);F(x,11-curve,'#fff8e8',0,1);if(Math.abs(x)<9)F(x+1,12-curve,'#fff8e8',0,1);}if(x%4===1&&Math.abs(x)<9){F(x,7+curve,'#fff8e8',0,1);}}
 for(let x=-4;x<=3;x++)for(let y=7;y<=8;y++)F(x,y,'#ff6a8a',0,1);for(let k=0;k<4;k++)F(5,5-k,k<3?'#c8ffb0':'#e8ffe0',0,1);
 // goo drips and puddle
 for(const [x,z,l] of [[-17,4,6],[16,-3,5],[-8,-15,7],[10,-14,4],[17,8,5],[-16,-9,6],[3,15,4]])for(let k=0;k<l;k++)put(v,x+Math.sign(x)*(k>2?1:0),8-k,z,k===l-1?'#b8f8a8':'#4fc45a');
 for(let z=-20;z<=20;z++)for(let x=-22;x<=21;x++){const e=Math.abs((x+.5)/RX)**3.2+Math.abs((z+.5)/RZ)**3.2;if(e>1&&e<2.1&&hx(x,z,4)%6)put(v,x,0,z,hx(x,z)%3?'#3fae4f':'#4fc45a');}
 // royal crown
 const cy=H+1,cr=V(-11,cy-1,-10,11,cy+10,10);for(let k=0;k<80;k++){const an=k/80*6.283,x=Math.round(-.5+Math.cos(an)*8),z=Math.round(-.5+Math.sin(an)*7);for(let y=cy;y<=cy+3;y++)put(cr,x,y,z,y===cy||y===cy+3?'#c89a20':(k%10<5?'#ffd34e':'#ffe27a'));}
 for(let i=0;i<7;i++){const an=i/7*6.283+PI/2,x=Math.round(-.5+Math.cos(an)*8),z=Math.round(-.5+Math.sin(an)*7);for(let y=cy+4;y<=cy+7;y++)put(cr,x,y,z,'#ffd34e');put(cr,x,cy+8,z,i%2?'#5ff0ff':'#ff4d6d',1);put(cr,x,cy+2,z+(z>0?1:-1),i%2?'#ff4d6d':'#5ff0ff',1);}
 for(let x=-6;x<=5;x++)for(let z=-5;z<=4;z++)if(((x+.5)/6.5)**2+((z+.5)/5.5)**2<1)put(cr,x,cy,z,'#b02a3a');put(cr,-1,cy+1,0,'#c8302e');put(cr,-1,cy+5,6,'#ffffff',1);
 return [part('body',v,[0,0,0],-1,{noise:.04}),part('crown',cr,[0,cy,0],-1,{noise:.04})];}
function matriModel(){
 // Hex Owl Matriarch: a great horned owl sorceress. Facial disc, ear tufts, hooked beak (lower beak opens), barred chest,
 // two-part wings with fingered primaries, feathered legs with talons, a feather cape, a tail fan and a halo of rune feathers
 const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};
 const sg=(v,A,B,r0,col,g)=>{const n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2])*2)+1;for(let i=0;i<=n;i++){const q=i/n,r=typeof r0==='function'?r0(q):r0;for(let dz=-r;dz<=r;dz+=.5)for(let dy=-r;dy<=r;dy+=.5)for(let dx=-r;dx<=r;dx+=.5)if(dx*dx+dy*dy+dz*dz<=r*r+.01)put(v,A[0]+(B[0]-A[0])*q+dx,A[1]+(B[1]-A[1])*q+dy,A[2]+(B[2]-A[2])*q+dz,typeof col==='function'?col(q):col,g);}};
 const P='#5a3a9a',D='#3a2468',L='#7a5ac0',K='#24163e',CR='#eadff6',BAR='#6a4a9a',GO='#ffd34e',MG='#ff6bf0';
 const SC=(x,y,z)=>{const row=Math.floor(y/2),sc=((x+row*2)%5+5)%5;return sc===0?D:(hx(x,y,z)%5===0?L:y%2?P:'#634298');};
 const b=V(-14,-1,-14,14,36,14),hd=V(-16,28,-12,16,64,14),jw=V(-3,33,6,3,38,14),ey=V(-9,38,4,9,48,14),eyR=V(-9,38,4,9,48,14),
  cape=V(-14,2,-16,14,36,-4),tl=V(-10,0,-30,10,14,-6),orb=V(-6,-6,-6,6,6,6),halo=V(-22,24,-16,22,70,-10);
 // body: egg, barred cream chest, scaled purple back
 el(b,0,20,0,11,13,9.5,(x,y,z,q)=>{let c=SC(x,y,z);const fr=z>2&&Math.abs(x)<8.5-(y>28?(y-28)*.6:0);
  if(fr)c=((y*1.4+Math.abs(x)*.9)%4.2)<1?BAR:hx(x,y,z)%7===0?'#d4c4ec':CR;if(q>.86&&!fr)c=D;put(b,x,y,z,c);});
 for(let y=30;y<=34;y++)for(let x=-9;x<=9;x++){const z=Math.round(Math.sqrt(Math.max(0,1-(x/11)**2-((y-20)/13)**2))*9.5);put(b,x,y,z+1,(x+y)%3?'#8a6ac8':D);}
 // feathered legs and talons
 for(const sd of [-1,1]){el(b,sd*5,6,2,3.6,4.2,3.4,(x,y,z)=>put(b,x,y,z,(y+Math.abs(x))%3<1?BAR:CR));
  for(const [dx,dz] of [[-1.4,1],[0,1],[1.4,1]]){sg(b,[sd*5+dx*.6,2,3],[sd*5+dx*1.8,1,6.5+(dx?0:1)],.7,GO);put(b,sd*5+dx*1.8,1,8+(dx?0:1),K);put(b,sd*5+dx*1.8,0,8.6+(dx?0:1),K);}
  sg(b,[sd*5,2,1],[sd*5,1,-2],.7,GO);put(b,sd*5,0,-3,K);}
 // cape: layered scapular feathers down the back, scalloped hem, glowing eye-spots
 for(let y=4;y<=34;y++)for(let x=-12;x<=12;x++){const w=9+(34-y)*.12;if(Math.abs(x)>w)continue;const hem=4+((Math.abs(x)%4)<2?1:0)+Math.abs(x)*.1;if(y<hem)continue;
  const z=-7-Math.round((34-y)*.12)-((x+Math.floor(y/3))%3===0?1:0);const tip=((y-hem)%6)<1.2;put(cape,x,y,z,tip?K:(Math.floor(y/6)+Math.floor((x+12)/3))%2?P:'#4a2e80');put(cape,x,y,z+1,D);}
 for(const [x,y] of [[-6,14],[6,14],[0,22]]){for(let a=0;a<16;a++){const an=a/16*6.283;put(cape,x+Math.cos(an)*1.8,y+Math.sin(an)*1.8,-9-Math.round((34-y)*.12),MG,1);}put(cape,x,y,-10-Math.round((34-y)*.12),'#ffd0f8',1);}
 // tail fan
 for(let i=0;i<7;i++){const an=(i-3)*.2;for(let k=0;k<15;k++){const x=Math.sin(an)*k*.9,y=8-k*.32,z=-8-k*.95;for(const w of [-.6,.6])put(tl,x+w,y,z,k>12?K:(k%4<1?BAR:i%2?P:L));}}
 // head: round skull, facial disc with dark ruff, stern brows, ear tufts
 const hc=[0,44,1],hr=[11,9.5,9];
 el(hd,...hc,...hr,(x,y,z,q)=>put(hd,x,y,z,q>.8?D:SC(x,y,z)));
 const fz=(x,y)=>{const u=1-(x/hr[0])**2-((y-hc[1])/hr[1])**2;return u<0?-99:hc[2]+Math.sqrt(u)*hr[2];};
 for(let y=34;y<=52;y++)for(let x=-11;x<=11;x++){const z=fz(x,y);if(z<-50)continue;
  // two overlapping discs around the eyes make the heart-shaped face
  const d=Math.min(Math.hypot(x+4.2,(y-43)*1.05),Math.hypot(x-4.2,(y-43)*1.05));if(d>7.6)continue;
  put(hd,x,y,Math.round(z)+1,d>6.6?K:d>5.8?'#b49ad8':((Math.round(d*1.5)+(y%2))%3===0?'#c8b4e8':'#ece0fa'));}
 for(const sd of [-1,1]){for(let k=0;k<8;k++){const x=sd*(1+k),y=47.6+k*.45;put(hd,x,y,Math.round(fz(x,y))+2,k<6?K:D);put(hd,x,y-1,Math.round(fz(x,y))+2,k<3?'#3a2468':null);}
  // ear tufts: three feathers each, sweeping up and out
  for(let f=0;f<3;f++){const A=[sd*(4.5+f*1.3),50+f*.3,-f*.9],B=[sd*(9+f*1.6),64-f*2.4,-3-f*1.6];sg(hd,A,B,q=>1.3-q,q=>q>.9?K:(q*10|0)%3===0?K:f===1?L:P,0);put(hd,B[0],B[1]+.6,B[2],MG,1);}}
 // upper beak, hooked; lower beak is the jaw part
 for(let y=36;y<=42;y++){const w=y>40?1:y>37?1:0;for(let x=-w;x<=w;x++){const z=Math.round(fz(0,y))+2+(y<38?1:0);put(hd,x,y,z,y>40?'#e8a020':GO);put(hd,x,y,z-1,'#c87a10');}}put(hd,0,35,Math.round(fz(0,36))+3,'#c87a10');
 for(let y=33;y<=36;y++)for(let x=-1;x<=1;x++)put(jw,x,y,Math.round(fz(0,37))+(y<35?2:1),y<35?'#c87a10':GO);put(jw,0,36,Math.round(fz(0,37))+2,'#5a0a2a');
 // eyes: big gold irises with a black pupil; red-magenta in the alt (rage)
 for(const [v,ir,ir2] of [[ey,'#ffb020','#ffe070'],[eyR,'#ff3ad8','#ff9af8']])for(const sd of [-1,1]){const cx=sd*4.2;
  for(let y=40;y<=46;y++)for(let x=cx-3;x<=cx+3;x++){const d=Math.hypot(x-cx,y-43);if(d>3.3)continue;put(v,x,y,Math.round(fz(x,y))+2,d<1.6?'#0e0814':d<2.4?ir:ir2,d>=1.6?1:0);}
  put(v,cx-sd*.9,44,Math.round(fz(cx,44))+3,'#ffffff',1);}
 // casting orb and halo of rune feathers
 ball(orb,0,0,0,4.6,MG,1);box(orb,-1,-1,-1,1,1,1,'#ffffff',1);
 for(let a=0;a<120;a++){const an=a/120*6.283;put(halo,Math.cos(an)*19,47+Math.sin(an)*19,-13,a%3?'#9a5ae0':'#ff9af8',1);}
 for(let i=0;i<6;i++){const an=i/6*6.283,cx=Math.cos(an)*19,cy=47+Math.sin(an)*19;for(let k=-4;k<=4;k++){const w=k>2||k<-3?0:k>0?2-k*.5:1.5;for(let u=-w;u<=w;u++)put(halo,cx+Math.cos(an)*k-Math.sin(an)*u,cy+Math.sin(an)*k+Math.cos(an)*u,-13,k===0&&u===0?'#ffffff':u?'#b06bff':MG,1);}}
 // wings: layered owl wings. Arm: leading edge, two rows of scalloped coverts, eight barred secondaries with rounded tips and
 // rune spots. Hand: primary coverts and a dense fan of nine primaries (overlapping, only the last quarter separates).
 const FE=(v,A,ang,len,w0,ci,glowTip)=>{const dx=Math.cos(ang),dy=Math.sin(ang),nx=-dy,ny=dx;for(let q=0;q<=len;q+=.4){const f=q/len,w=w0*(f<.75?1:Math.max(.35,1-(f-.75)*2.6))*(f>.92?Math.sqrt(Math.max(0,1-(f-.92)/.08)):1);
   for(let u=-w;u<=w;u+=.4){const x=A[0]+dx*q+nx*u,y=A[1]+dy*q+ny*u,bar=Math.floor(q/2.6+ci*.5)%2===0,edge=Math.abs(u)>w-.5,shaft=Math.abs(u)<.25;
    put(v,x,y,-1,f>.9&&glowTip?MG:shaft?'#c8b0e0':edge?K:bar?BAR:(ci%2?'#8a6ac8':'#7a5ab8'),f>.9&&glowTip?1:0);put(v,x,y,0,f>.9&&glowTip?MG:edge?D:bar?'#a890d0':(ci%2?'#c8b4e8':'#b8a4e0'),f>.9&&glowTip?1:0);}}};
 const wing=sd=>{const arm=V(sd<0?-27:8,4,-3,sd<0?-8:27,38,2),hand=V(sd<0?-50:20,-6,-3,sd<0?-20:50,40,2);
  // secondaries hang from the arm, longest near the body
  for(let j=0;j<8;j++){const x=10+j*2,top=34.6-j*.12;FE(arm,[sd*x,top],-PI/2+sd*.04*j,19-j*.5,1.3,j,0);}
  for(let j=0;j<8;j++){const x=10.6+j*2;for(const z of [-1.6,.6]){put(arm,sd*x,22-j*.2,z,MG,1);put(arm,sd*(x+.5),22-j*.2,z,'#ffd0f8',1);}}
  // coverts: two scalloped rows over the secondaries' bases
  for(let x=10;x<=25;x++){for(let y=29;y<=33;y++){const sc=((x+(y>31?1:0))%3===0)&&y%2===0;put(arm,sd*x,y,-1.5,sc?D:y>31?'#9a7ad8':'#7a5ab8');}put(arm,sd*x,28.5+(x%2?.5:0),-1.5,D);}
  for(let x=10;x<=25;x++)for(let k=0;k<2;k++)put(arm,sd*x,35+k*.5-x*.02,-1,k?'#3a2468':'#5a3a9a');
  // hand: primary coverts and a fan of nine primaries from the wrist
  const W=[sd*25,34.6];for(let i=0;i<9;i++){const ang=sd<0?PI+(-.12-i*.155):-(-.12-i*.155)*1-0,a2=sd<0?PI+.12+i*.155:-.12-i*.155;
   const an=sd<0?(PI+ .1+ i*.16):(-.1-i*.16);FE(hand,[W[0]+sd*i*.5,W[1]-i*.35],an,25-i*.9-(i>6?(i-6)*1.5:0),1.5,i+3,i<3);}
  for(let x=24;x<=31;x++)for(let y=27;y<=35;y++){const d=Math.hypot(x-25,y-34.6);if(d>7)continue;put(hand,sd*x,y,-1.4,(x+y)%3===0?D:(x+y)%2?'#9a7ad8':'#7a5ab8');}
  for(let k=0;k<=12;k++){const q=k/12;put(hand,sd*(25+q*9),34.8-q*2.2,-1,'#3a2468');put(hand,sd*(25+q*9),35.3-q*2.2,-1,'#5a3a9a');}
  return [arm,hand];};
 const [wla,wlh]=wing(-1),[wra,wrh]=wing(1);
 return [part('body',b,[0,10,0],-1,{noise:.03}),part('head',hd,[0,36,0],'body',{noise:.02}),part('jaw',jw,[0,36,9],'head',{noise:0}),part('eyes',ey,[0,43,8],'head',{alt:eyR,noise:0}),
  part('wl',wla,[-10,34.6,-1],'body'),part('wl2',wlh,[-25,34.6,-1],'wl'),part('wr',wra,[10,34.6,-1],'body'),part('wr2',wrh,[25,34.6,-1],'wr'),
  part('cape',cape,[0,34,-7],'body',{noise:.03}),part('tail',tl,[0,8,-8],'body',{noise:.03}),part('orb',orb,[0,0,0],'body'),part('halo',halo,[0,47,-13],'head',{noise:0})];}

// ===== Frostbite Peaks models: village, beacons, platforms, portal, yeti, ice bat, the Frost Wyrm and effects =====
function frostModels(){for(const _ of frostModelsG());}
function* frostModelsG(){yield* FR.modelsG();const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};yield;
 const SNOW=(x,y,z)=>{const h=hx(x+70,y,z+70)%100;return h<10?'#ffffff':h<30?'#dce8f6':'#eef5ff';};yield;
 const icicles=(v,x0,x1,y,z,n0=7)=>{for(let x=x0;x<=x1;x++)if(hx(x,y,z)%3){const L=1+hx(x,z,n0)%4;for(let k=0;k<L;k++)put(v,x,y-k,z,k===L-1?'#ffffff':'#b8ecff',k===L-1?1:0);}};yield;
 {// log lodge: stacked logs, a stone chimney, a thick snowy roof with icicles, warm windows and a wreath on the door
  const v=V(-20,0,-16,20,40,16),W=16,D=12,H=17;
  for(let y=0;y<=H;y++)for(let x=-W;x<=W;x++)for(let z=-D;z<=D;z++){const wall=Math.abs(x)===W||Math.abs(z)===D;if(!wall)continue;const log=(y>>1)%2,end=Math.abs(x)===W&&Math.abs(z)===D;
   const win=(z===D||z===-D)&&Math.abs(Math.abs(x)-9)<=2&&y>=6&&y<=10,door=z===D&&Math.abs(x)<=2&&y<=11;if(door){put(v,x,y,z+1,y===11||Math.abs(x)===2?'#3e2a1c':(y%3===0?'#5a3a22':'#7a4a2a'));continue;}
   if(win){put(v,x,y,z,(y===6||y===10||Math.abs(Math.abs(x)-9)===2)?'#4a2e1c':x%2&&y===8?'#4a2e1c':'#ffd98a',1);continue;}
   put(v,x,y,z,end?'#5a3a22':y%2===0&&(x+z)%5===0?'#4a2e1c':log?'#8a5a36':'#7a4a2c');}
  for(const sx of [-1,1])for(const sz of [-1,1])for(let y=0;y<=H;y+=2)put(v,sx*(W+1),y,sz*(D-1),'#6a4228');
  for(let y=H+1;y<=H+14;y++){const hw=Math.max(0,W+3-Math.round((y-H)*1.32));for(let x=-W-3;x<=W+3;x++)for(let z=-D-2;z<=D+2;z++){const ax=Math.abs(x);if(ax>hw)continue;const sk=ax>=hw-1;if(!sk&&Math.abs(z)<D+1)continue;put(v,x,y,z,sk?SNOW(x,y,z):'#5a3a22');}}
  for(let x=-W-3;x<=W+3;x++){const y=H+Math.max(1,Math.round((W+3-Math.abs(x))/1.32));for(let z=-D-2;z<=D+2;z++){put(v,x,y,z,SNOW(x,y,z));put(v,x,y+1,z,hx(x,z,2)%3?SNOW(x,y+1,z):null);}}
  for(const sz of [-D-2,D+2])icicles(v,-W-3,W+3,H,sz+(sz<0?0:0));
  for(let y=0;y<=H+16;y++)for(let x=W-6;x<=W-3;x++)for(let z=-3;z<=0;z++){const e=x===W-6||x===W-3||z===-3||z===0;if(!e&&y>H+12)continue;put(v,x,y,z,y>H+14?SNOW(x,y,z):hx(x,y,z)%4?'#7a7a88':'#5a5a66');}
  for(let a=0;a<18;a++){const an=a/18*6.283;put(v,Math.cos(an)*2.2,13.5+Math.sin(an)*2.2,D+2,a%3?'#2e6a3a':'#d63a3a');}
  for(let x=-W+1;x<=W-1;x+=5)put(v,x,H,D+1,['#ff6a6a','#ffd34e','#7ad8ff','#8aff6a'][(x+40)%4],1);
  for(let x=-4;x<=4;x++)for(let z=D+2;z<=D+4;z++)put(v,x,0,z,'#8a8496');
  reg('f_lodge',model('Snowhollow lodge','prop',40,[part('h',v,[0,0,0],-1,{noise:.03})],{cat:'Town',info:'A warm log lodge in Snowhollow',lights:[[0,12,14,'#ffc870',34,0],[-9,8,13,'#ffd98a',18,0],[9,8,13,'#ffd98a',18,0]]}));}yield;
 {// A-frame cabin: steep snowy roof down to the ground, a round window and a woodpile
  const v=V(-14,0,-12,14,30,12),H=24;
  for(let y=0;y<=H;y++){const hw=Math.max(0,13-y*.54);for(let x=-14;x<=14;x++)for(let z=-10;z<=10;z++){const ax=Math.abs(x);if(ax>hw+.5)continue;const sk=ax>hw-1.5,end=Math.abs(z)===10||Math.abs(z)===9;
    if(sk)put(v,x,y,z,ax>hw-.5?SNOW(x,y,z):'#5a3a22');else if(end){const win=Math.hypot(x,y-12)<2.6,door=z>0&&ax<=2&&y<=7;put(v,x,y,z===10?10:-10,door?(y===7||ax===2?'#3e2a1c':'#7a4a2a'):win?(Math.hypot(x,y-12)<1.6?'#ffd98a':'#4a2e1c'):(y+40)%2?'#8a5a36':'#7a4a2c',win&&Math.hypot(x,y-12)<1.6?1:0);}}}
  icicles(v,-12,12,0,10);for(let y=0;y<5;y++)for(let z=-6;z<=4;z++)for(let x=13;x<=14;x++)put(v,x,y,z,y===4?SNOW(x,y,z):(z+y)%2?'#8a5a36':'#c8a070');
  reg('f_cabin',model('A-frame cabin','prop',30,[part('h',v,[0,0,0],-1,{noise:.03})],{cat:'Town',info:'A steep-roofed mountain cabin',lights:[[0,12,11,'#ffd98a',18,0]]}));}yield;
 {// sled with crates
  const v=V(-6,0,-12,6,10,12);for(const sx of [-4,4]){for(let z=-10;z<=10;z++)put(v,sx,0,z,'#5a6478');for(let k=0;k<4;k++)put(v,sx,k,11+k*.3|0,'#5a6478');for(let z=-8;z<=8;z+=4)put(v,sx,1,z,'#4a2e1c');}
  box(v,-5,2,-9,5,2,9,(x,y,z)=>z%3?'#8a5a36':'#6a4228');box(v,-4,3,-7,0,7,-2,(x,y,z)=>x===-4||x===0||y===7||z===-7||z===-2?'#5a3a22':'#c8a070');box(v,1,3,-6,4,5,0,'#a8743f');box(v,-4,3,1,3,4,7,(x,y,z)=>(x+z)%2?'#b8483a':'#8a2a2a');box(v,-4,8,-7,0,8,-2,'#f4f8ff');
  reg('f_sled',model('Sled','prop',10,[part('s',v,[0,0,0],-1,{noise:.03})],{cat:'Town'}));}yield;
 {// snowman with a scarf and a carrot nose
  const v=V(-7,0,-7,7,22,7);el(v,0,4,0,5.5,4.5,5.5,(x,y,z)=>put(v,x,y,z,SNOW(x,y,z)));el(v,0,11,0,4,3.5,4,(x,y,z)=>put(v,x,y,z,SNOW(x,y,z)));el(v,0,17,0,3,3,3,(x,y,z)=>put(v,x,y,z,SNOW(x,y,z)));
  for(let a=0;a<24;a++){const an=a/24*6.283;put(v,Math.cos(an)*3.4,14,Math.sin(an)*3.4,a%4<2?'#d63a3a':'#ffd34e');}for(let k=0;k<4;k++)put(v,2,13-k,3+(k>>1),'#d63a3a');
  for(let k=0;k<3;k++)put(v,0,17,3+k,'#ff8a2a');put(v,-1,18,3,'#1a1418');put(v,1,18,3,'#1a1418');for(const x of [-2,-1,0,1,2])put(v,x,16-(Math.abs(x)===2?0:1),3,'#2a2028');
  for(let y=10;y<=12;y++)put(v,0,y,4,'#2a2028');box(v,-2,20,-2,2,20,2,'#2a2028');box(v,-1,21,-1,1,22,1,'#2a2028');for(const sx of [-1,1])for(let k=0;k<5;k++)put(v,sx*(4+k),12+k*.5,0,'#5a3a22');
  reg('snowman',model('Snowman','prop',22,[part('s',v,[0,0,0],-1,{noise:.02})],{cat:'Town'}));}yield;
 {// brazier: an iron bowl on three legs, burning coals and a flickering flame; standing near one warms you up
  const b=V(-5,0,-5,5,9,5),f=V(-4,7,-4,4,17,4);for(let a=0;a<3;a++){const an=a/3*6.283;for(let y=0;y<6;y++)put(b,Math.cos(an)*(3.5-y*.3),y,Math.sin(an)*(3.5-y*.3),'#3a3a46');}
  for(let y=5;y<=8;y++){const r=2.5+(y-5)*.7;for(let a=0;a<28;a++){const an=a/28*6.283;put(b,Math.cos(an)*r,y,Math.sin(an)*r,y===8?'#6a6a7a':'#4a4a58');}}for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)if(Math.hypot(x,z)<3)put(b,x,6,z,hx(x,z,3)%2?'#ff6a1a':'#c8300c',1);
  for(let y=7;y<=16;y++){const r=Math.max(0,2.6-(y-7)*.3);for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const d=Math.hypot(x,z);if(d>r+.3)continue;put(f,x,y,z,y>13?'#fff6c8':d<r*.5?'#fff0a0':y>10?'#ffb030':'#ff6a1a',1);}}
  reg('brazier',model('Brazier','brazier',14,[part('b',b,[0,0,0],-1,{noise:.03}),part('f',f,[0,7,0],-1,{noise:0})],{cat:'Props',info:'A fire to warm up at: stand close and the cold melts away',anims:['Idle'],lights:[[0,12,0,'#ffa040',46,1]]}));}yield;
 {// summit beacon: a rune-carved stone plinth with a huge iron fire bowl; strike it to light it
  const b=V(-9,0,-9,9,22,9),f=V(-6,18,-6,6,36,6),em=V(-5,17,-5,5,20,5);
  for(let y=0;y<=12;y++){const w=y<2?7:y<10?5:6;for(let x=-w;x<=w;x++)for(let z=-w;z<=w;z++){const e=Math.abs(x)===w||Math.abs(z)===w;if(!e&&y>1&&y<11)continue;const rune=e&&y>=4&&y<=8&&Math.abs(x+z)%5===0&&(Math.abs(x)<w||Math.abs(z)<w);put(b,x,y,z,rune?'#9af0ff':y===12||y<2?'#5e6a82':hx(x,y,z)%3?'#7a88a0':'#6a7890',rune?1:0);}}
  for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++)if(hx(x,z,2)%3===0&&Math.hypot(x,z)>5)put(b,x,13,z,'#f4f8ff');
  for(let y=13;y<=18;y++){const r=3.2+(y-13)*.9;for(let a=0;a<44;a++){const an=a/44*6.283;put(b,Math.cos(an)*r,y,Math.sin(an)*r,y===18?'#8a8a9a':a%11===0?'#ffb84d':'#3e3e4c',a%11===0?1:0);}for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++)if(y===13&&Math.hypot(x,z)<r)put(b,x,y,z,'#3e3e4c');}
  for(let x=-5;x<=5;x++)for(let z=-5;z<=5;z++){const d=Math.hypot(x,z);if(d<5)put(em,x,18+(hx(x,z,4)%2),z,d<2.5?'#ff6a1a':hx(x,z,5)%3?'#4a4048':'#8a2a10',d<2.5?1:0);}
  for(let y=18;y<=35;y++){const r=Math.max(0,4.6-(y-18)*.28)+Math.sin(y*.7)*.4;for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){const d=Math.hypot(x,z);if(d>r+.3)continue;put(f,x,y,z,y>31?'#fff6c8':d<r*.45?'#fff0a0':y>26?'#ffb030':d>r-1?'#ff4a10':'#ff7a1a',1);}}
  reg('beacon',model('Summit beacon','beacon',36,[part('b',b,[0,0,0],-1,{noise:.03}),part('em',em,[0,18,0],-1,{noise:0}),part('f',f,[0,18,0],-1,{noise:0})],{cat:'Props',info:'Three of these open the Frost Gate. Strike one to light it',anims:['Idle','Lit'],lights:[[0,28,0,'#ffa040',70,2]]}));}yield;
 {// drifting ice floe (moving platform)
  const v=V(-10,-8,-13,10,2,13);for(let x=-9;x<=9;x++)for(let z=-12;z<=12;z++){const r=Math.max(Math.abs(x)/9.5,Math.abs(z)/12.5)+(hx(x+30,0,z+30)%3)*.03;if(r>1)continue;put(v,x,1,z,r>.85?'#c8f0ff':hx(x,z,4)%6?'#f4f8ff':'#dce8f6');put(v,x,0,z,'#9adcfc');
   for(let y=-1;y>=-6;y--){if(r>1-(-y)*.14)break;put(v,x,y,z,(x+z+y)%4?'#5aaee0':'#7ac8f0');}if(r>.8&&hx(x,z,5)%4===0){const L=2+hx(x,z,6)%4;for(let k=0;k<L;k++)put(v,x,-1-k,z,k===L-1?'#ffffff':'#b8ecff',k===L-1?1:0);}}
  reg('mplat_frost',model('Drifting ice floe','plat',6,[part('root',v,[0,0,0],-1,{noise:.02})],{cat:'Platforms',info:'A slab of glacier ice that drifts across the chasm',anims:['Idle']}));}yield;
 {// hot spring: a rock ring with steaming water; it launches you up to high ledges
  const b=V(-9,0,-9,9,6,9),t=V(-4,0,-4,4,3,4);for(let x=-8;x<=8;x++)for(let z=-8;z<=8;z++){const r=Math.hypot(x,z)+(hx(x+20,0,z+20)%3)*.3;if(r>8)continue;const hh=r<4?1:Math.round(4-(r-4)*.6);for(let y=0;y<=hh;y++)put(b,x,y,z,y===hh&&r>5.6?SNOW(x,y,z):hx(x,y,z)%3?'#6a7890':'#58647c');}
  for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const r=Math.hypot(x,z);if(r>3.5)continue;put(t,x,2,z,r<1.2?'#ffffff':(Math.round(r*2)%2)?'#5ad8e8':'#9af0ff',1);}
  reg('pad_frost',model('Hot spring','pad',6,[part('b',b,[0,0,0],-1,{noise:.04}),part('t',t,[0,1,0],-1,{noise:0}),...JETP('#9af0ff','#e8f8ff','#ffffff',true)],{cat:'Platforms',info:'A steaming hot spring that blasts you up to high ledges',anims:['Idle','Launch'],lights:[[0,3,0,'#9af0ff',16,1]]}));}yield;
 // ----- Yeti: a hulking, hunched snow ape: shoulder hump crusted with ice crystals, long arms on huge knuckled fists, bare blue chest,yield;
 //       heavy brow over glowing eyes, tusked jaw, curled ram horns and shaggy fur hanging off the belly and forearms -----yield;
 {const FUR=(x,y,z,q)=>{const h=hx(x+90,y,z+90)%100;return q>.86?(h<40?'#ffffff':'#eef3fb'):h<16?'#b4c2da':h<48?'#d4dfee':'#e8eef8';},
  SK='#6a7ea6',SK2='#56698f',SK3='#8ea0c4',ICE='#bff3ff',ICE2='#8adcf8',CLAW='#ece6d8';
  const shag=(v,x,y,z,n)=>{for(let k=0;k<n;k++)put(v,x,y-k,z,k===n-1?'#c4d0e4':k?'#dfe7f3':'#eef3fb');};
  const seg=(v,a,b,r0,r1,f)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.ceil(L*1.5);for(let i=0;i<=n;i++){const t=i/n,r=r0+(r1-r0)*t;el(v,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,r,r,r,f);}};
  const b=V(-14,4,-11,14,33,10),hd=V(-9,19,-1,9,35,12),jw=V(-6,16,2,6,25,12),aL=V(-19,-1,-7,-6,25,7),aR=V(6,-1,-7,19,25,7),lL=V(-9,-1,-6,0,12,9),lR=V(0,-1,-6,9,12,9),bl=V(-4,30,-6,4,38,2);
  // torso and shoulder hump
  el(b,0,14,.5,8,7.6,6.2,(x,y,z,q)=>put(b,x,y,z,FUR(x,y,z,q)));
  el(b,0,21,-1.6,11,5.8,7,(x,y,z,q)=>put(b,x,y,z,FUR(x,y,z,q)));
  // bare chest: two pecs and a belly
  for(let y=11;y<=22;y++)for(let x=-5;x<=5;x++){let z=7;while(z>0&&!get(b,x,y,z))z--;if(!get(b,x,y,z))continue;const pec=y>=16&&Math.abs(x)>=1,c=pec?((y===22||Math.abs(x)===1&&y>17)?SK3:(x+y)%3?SK:SK2):(y%3===0?SK2:SK);if(!pec&&(Math.abs(x)>3||y<12))continue;put(b,x,y,z,c);if(pec&&y===16)put(b,x,y,z,SK2);}
  // fur hanging from the belly rim and the hump edge
  for(let i=0;i<70;i++){const a=i/70*6.283,x=Math.round(Math.sin(a)*7.6),z=Math.round(Math.cos(a)*5.8+.5);shag(b,x,8,z,2+hx(i,4)%3);}
  for(let i=0;i<46;i++){const a=i/46*6.283;if(Math.cos(a)>.3||hx(i,8)%3===0)continue;shag(b,Math.round(Math.sin(a)*10.6),18-hx(i,5)%2,Math.round(Math.cos(a)*6.5-1.6),1+hx(i,6)%4);}
  // ice crystals along the hump
  for(const [x,z,L,dx] of [[-7,-4,4,-.5],[-3.5,-6,6,-.2],[0,-6.5,7,0],[3.5,-6,6,.2],[7,-4,4,.5],[-1.8,-3,5,-.1],[2,-3,4,.15]])xtalV(b,x,23.5,z,L,1.25,dx,1,-.55,(L>5?ICE:ICE2));
  // icicles under the hump
  for(const x of [-9,-6,6,9])for(let k=0;k<3;k++)put(b,x,17-k,-5,k===2?'#ffffff':ICE,1);
  // head: sunk low and forward, heavy brow, glowing eyes, broad muzzle
  el(hd,0,26,5,5.2,5,4.8,(x,y,z,q)=>put(hd,x,y,z,FUR(x,y,z,q)));
  for(let y=21;y<=27;y++)for(let x=-4;x<=4;x++){if(Math.abs(x)>3&&y<23)continue;let z=11;while(z>0&&!get(hd,x,y,z))z--;if(get(hd,x,y,z))put(hd,x,y,z,(x+y)%4?SK:SK2);}
  for(const sx of [-1,1])for(let k=1;k<=3;k++){put(hd,sx*k,27,10,k===2?'#46587c':SK2);put(hd,sx*k,28,9+(k<3?1:0),hx(k,sx+2)%2?'#eef3fb':'#d4dfee');}put(hd,0,27,10,SK);put(hd,0,28,9,'#eef3fb');
  for(const sx of [-1,1]){put(hd,sx*2,26,9,'#2a3448');put(hd,sx*2,25,9,ICE,1);put(hd,sx*1,25,9,'#5ad8f0',1);put(hd,sx*3,25,9,'#2a3448');}
  box(hd,-2,22,9,2,24,10,(x,y,z)=>z===10?SK3:SK);box(hd,-1,23,11,1,24,11,'#2a3448');put(hd,0,22,11,SK3);for(let x=-2;x<=2;x++)put(hd,x,21,10,'#2a1a2a');
  // crest of shaggy hair on the crown
  for(let i=0;i<9;i++){const x=i-4,z=3+hx(i,3)%3;for(let k=0;k<2+hx(i,9)%2;k++)put(hd,x,31+k,z,k?'#ffffff':'#eef3fb');}
  // ram horns curling back and down
  for(const sx of [-1,1])for(let k=0;k<15;k++){const a=k*.48,x=sx*(5+Math.round(k*.18)),y=29+Math.round(Math.sin(a)*3.2),z=Math.round(4-Math.cos(a)*3.2-k*.2),c=k>12?'#ffffff':k%3?'#c8c0b0':'#a89e8e';put(hd,x,y,z,c);put(hd,x,y-1,z,k>12?'#e8e0d0':'#9a907e');put(hd,x-sx,y,z,c);}
  // lower jaw with upturned tusks and a fur beard
  el(jw,0,21,7.5,3.8,1.6,3.2,(x,y,z,q)=>put(jw,x,y,z,y<21&&q>.4?'#e4ebf6':(x+z)%3?SK:SK2));for(let x=-2;x<=2;x++)put(jw,x,22,10,'#2a1a2a');
  for(const sx of [-1,1])for(let k=0;k<4;k++)put(jw,sx*3,21+k,10-(k>2?1:0),k>2?'#ffffff':CLAW);
  for(let x=-3;x<=3;x++)shag(jw,x,19,6+Math.abs(x)%2,2+(x+5)%2);
  // arms: shoulder, upper arm, a massive forearm with hanging fur, a knuckled fist with claws
  for(const [v,sx] of [[aL,-1],[aR,1]]){const F=(x,y,z,q)=>put(v,x,y,z,FUR(x,y,z,q));
   el(v,sx*10.5,20.5,0,4,3.8,4,F);seg(v,[sx*11.5,19,0],[sx*13,12,.5],3.1,2.8,F);seg(v,[sx*13,12,.5],[sx*13.6,5.5,1.2],3.3,3.8,F);
   for(let y=6;y<=13;y++)for(let k=-2;k<=2;k++)shag(v,sx*(13+k*.6),y,-3-(k&1),2+hx(y,k+3)%3);
   for(const k of [-1,1])shag(v,sx*(16.3),9+k*2,0,3);
   el(v,sx*13.6,2.6,1.6,3.3,2.7,3.4,(x,y,z,q)=>put(v,x,y,z,y>3&&q>.6?FUR(x,y,z,q):(z>3&&y<3)?SK3:(x+y+z)%3?SK:SK2));
   for(const dx of [-1.6,0,1.6]){put(v,sx*13.6+dx,1,5,CLAW);put(v,sx*13.6+dx,0,5,'#ffffff');}put(v,sx*11,2,3,CLAW);}
  // legs: short thick thighs with a fur skirt, broad feet with three claws
  for(const [v,sx] of [[lL,-1],[lR,1]]){el(v,sx*4.6,6.8,0,3.7,4,3.7,(x,y,z,q)=>put(v,x,y,z,FUR(x,y,z,q)));for(let i=0;i<12;i++){const a=i/12*6.283;shag(v,sx*4.6+Math.sin(a)*3.4,4,Math.cos(a)*3.4,2);}
   el(v,sx*4.6,1.3,1.6,3.3,1.5,4.2,(x,y,z,q)=>put(v,x,y,z,y<1?'#2e3a52':(x+z)%3?SK:SK2));for(const dx of [-1.6,0,1.6]){put(v,sx*4.6+dx,1,6,CLAW);put(v,sx*4.6+dx,0,6,'#ffffff');}}
  el(bl,0,34,-2,3.4,3.4,3.4,(x,y,z,q)=>put(bl,x,y,z,q>.7?'#dce8f6':hx(x,y,z)%4?'#ffffff':'#eef5ff'));
  reg('yeti',model('Yeti','yeti',34,[part('body',b,[0,7,0],-1,{noise:.04}),part('head',hd,[0,23,3],0,{noise:.03}),part('jaw',jw,[0,22,5],1,{noise:.02}),part('armL',aL,[-10,21,0],0,{noise:.03}),part('armR',aR,[10,21,0],0,{noise:.03}),part('legL',lL,[-4.6,9,0],-1,{noise:.03}),part('legR',lR,[4.6,9,0],-1,{noise:.03}),part('ball',bl,[0,34,-2],-1,{noise:0})],{cat:'Enemies',info:'Frostbite Peaks · a hulking snow ape: knuckle-walks, hurls snowballs from afar and pounds the ground up close',anims:['Idle','Move','Throw','Slam','Hurt'],lights:[[-1.5,25,9.5,'#7af0ff',8,1],[1.5,25,9.5,'#7af0ff',8,1]]}));}yield;
 // ----- Ice bat: frost-furred body with a white mane, tall ears, icicle fangs; jointed wings (arm + finger bones) with scalloped icy membranes and glowing veins -----yield;
 {const b=V(-6,-5,-6,6,16,6),ey=V(-6,-5,-6,6,16,6),eyR=V(-6,-5,-6,6,16,6),ft=V(-4,-6,-3,4,0,3);
  const FU=(x,y,z,q)=>q>.78?(hx(x,y,z)%3?'#dce8f6':'#ffffff'):y<2?'#7a92b6':hx(x+3,y,z)%4?'#9cb2d2':'#8aa2c6';
  el(b,0,3.6,0,3.6,4.4,3.2,(x,y,z,q)=>put(b,x,y,z,FU(x,y,z,q)));el(b,0,8.6,1,3,2.8,2.9,(x,y,z,q)=>put(b,x,y,z,FU(x,y,z,q)));
  for(let i=0;i<24;i++){const a=i/24*6.283,x=Math.round(Math.sin(a)*3.8),z=Math.round(Math.cos(a)*3.4);for(let k=0;k<2;k++)put(b,x+(k?Math.sign(x):0),6-k,z+(k?Math.sign(z):0),k?'#eef5ff':'#ffffff');}
  for(const sx of [-1,1]){for(let k=0;k<4;k++){const w=2-Math.min(2,k);for(let d=0;d<=w;d++){put(b,sx*(2+k*.5+d),10+k,-.5,k===3?'#ffffff':d===w?'#9cb2d2':'#c8d8f0',k===3?1:0);if(d<w)put(b,sx*(2+k*.5+d),10+k,.5,'#7ac8f0');}}}
  box(b,-1,7,3,1,8,4,'#8aa2c6');put(b,0,8,4,'#2a3448');put(b,-1,8,4,'#5a6a8a');put(b,1,8,4,'#5a6a8a');
  for(const sx of [-1,1]){put(b,sx,6,4,'#ffffff');put(b,sx,5,4,'#e8fbff',1);put(b,sx,4,4,'#9af0ff',1);}
  for(const [x,z,L] of [[0,-3,3],[-1.5,-2.5,2],[1.5,-2.5,2]])xtalV(b,x,6,z,L,.8,x*.2,1,-.8,'#bff3ff');
  for(const [v,c] of [[ey,'#7af0ff'],[eyR,'#ff9a9a']]){put(v,-2,9,3,c,1);put(v,2,9,3,c,1);put(v,-2,9,4,c,1);put(v,2,9,4,c,1);}
  for(const sx of [-1,1]){for(let y=-3;y<=-1;y++)put(ft,sx*1.5,y,0,y>-2?'#7a92b6':'#5a6a8a');put(ft,sx*1.5,-3,1,'#ece6d8');put(ft,sx*2.3,-3,1,'#ece6d8');}
  const wing=sx=>{const inn=V(Math.min(0,sx*13),-3,-3,Math.max(0,sx*13),12,3),out=V(Math.min(sx*9,sx*26),-5,-3,Math.max(sx*9,sx*26),13,3);
   const pip=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c;}return c;};
   const line=(v,a,b2,c,gl)=>{const n=Math.ceil(Math.hypot(b2[0]-a[0],b2[1]-a[1])*1.6);for(let i=0;i<=n;i++){const t=i/n;put(v,sx*(a[0]+(b2[0]-a[0])*t),a[1]+(b2[1]-a[1])*t,0,c,gl);}};
   const MEM=(x,y)=>hx(x,y,7)%5?'#86cdf4':'#92d4f6';
   // inner wing: arm bone from the shoulder to the wrist, membrane down to a scalloped edge
   const PI1=[[2,7],[11,8.5],[11,2],[8.5,3.2],[6,1.6],[3,2.2],[2,1]];for(let x=1;x<=12;x++)for(let y=0;y<=9;y++)if(pip(PI1,x,y))put(inn,sx*x,y,0,MEM(x,y),0);
   line(inn,[2,7],[11,8.5],'#5a6a8a');line(inn,[2,7.6],[11,9.1],'#7a8aa8');
   // outer wing: three finger bones fanning from the wrist, scalloped membrane between them, ice tips and a thumb claw
   const W=[10.5,8.5],T=[[25,11],[23.5,3],[17,-3.5]],PO=[W,T[0],[21,7.2],T[1],[19.5,1.8],T[2],[13.5,.6],[10.5,2]];
   for(let x=10;x<=25;x++)for(let y=-4;y<=12;y++)if(pip(PO,x+.01,y+.01)){const nearV=[...T].some(t=>{const dx=t[0]-W[0],dy=t[1]-W[1],L=Math.hypot(dx,dy),u=((x-W[0])*dx+(y-W[1])*dy)/L;return u>0&&u<L&&Math.abs((x-W[0])*dy-(y-W[1])*dx)/L<1.2&&u%3<1;});put(out,sx*x,y,0,nearV?'#b4e8fc':MEM(x,y),0);}
   for(const t of T){line(out,W,t,'#5a6a8a');put(out,sx*t[0],t[1],0,'#ffffff',1);put(out,sx*(t[0]+Math.sign(t[0]-W[0])*.9),t[1]+Math.sign(t[1]-W[1])*.9,0,'#bff3ff',1);}
   put(out,sx*11,10,0,'#5a6a8a');put(out,sx*11,11,0,'#bff3ff',1);put(out,sx*11.5,12,0,'#ffffff',1);
   return [inn,out];};
  const [wl,wl2]=wing(-1),[wr,wr2]=wing(1);
  reg('icebat',model('Ice bat','ibat',24,[part('body',b,[0,4,0]),part('wl',wl,[-2,7,0],0),part('wl2',wl2,[-10.5,8.5,0],1),part('wr',wr,[2,7,0],0),part('wr2',wr2,[10.5,8.5,0],3),part('eyes',ey,[0,4,0],0,{alt:eyR}),part('ft',ft,[0,0,0],0)],{cat:'Enemies',info:'Frostbite Peaks · hovers overhead dropping icicles, then dives',anims:['Idle','Move','Attack','Hurt'],lights:[[0,9,4,'#7af0ff',7,5]]}));}yield;
 // ----- Rimefang: a winged ice dragon half fused with a glacier (titan armour plates that break off as it is hurt) -----yield;
 {const SC=(x,y,z)=>{const h=hx(x+300,y+300,z+300)%100,u=(z*.9+y*.6)/3.1,v=(z*.9-y*.6+x*.7)/3.1,fu=u-Math.floor(u),fv=v-Math.floor(v);if(fu<.16||fv<.16)return '#1e3a5e';const k=fu+fv;return k>1.45?'#6aaee0':k>1.1?(h<50?'#4a8ac8':'#4f90cc'):(h<50?'#3a72b0':'#3568a4');},
   BEL=(x,y,z)=>Math.floor(z+40)%3===0?'#a8c0dc':hx(x,y,z)%4?'#d8e8f8':'#c4d6ee',ICE=(x,y,z)=>{const h=hx(x+90,y,z+90)%100;return h<12?'#ffffff':h<45?'#c8f0ff':h<80?'#9adcfc':'#7ac8f0';};
  const line=(v,a,b,r0,r1,col)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(2,Math.ceil(L*1.5));for(let i=0;i<=n;i++){const t=i/n,c=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],r=r0+(r1-r0)*t;el(v,c[0],c[1],c[2],r,r,r,(x,y,z,q)=>{if(!get(v,x,y,z))put(v,x,y,z,col(x,y,z,q));});}};
  const tri=(v,A,B,C,col,n=60)=>{for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n;put(v,A[0]+(B[0]-A[0])*u+(C[0]-A[0])*w,A[1]+(B[1]-A[1])*u+(C[1]-A[1])*w,A[2]+(B[2]-A[2])*u+(C[2]-A[2])*w,col(u,w));}};
  const body=V(-14,4,-22,14,36,22),neck=V(-8,18,8,8,44,36),head=V(-13,28,20,13,54,54),jaw=V(-7,27,28,7,40,52),parts=[];
  // torso: a heavy barrel with a pale ridged belly and a spiny spine
  el(body,0,20,0,9.5,9,17,(x,y,z,q)=>put(body,x,y,z,y<15&&Math.abs(x)<7?BEL(x,y,z):SC(x,y,z)));el(body,0,24,10,8,7.5,7,(x,y,z,q)=>{if(!get(body,x,y,z))put(body,x,y,z,y<18?BEL(x,y,z):SC(x,y,z));});
  for(let z=-16;z<=14;z+=3){const top=Math.round(20+9*Math.sqrt(Math.max(0,1-(z/17)**2)))+(z>4?2:0);for(let k=1;k<=3;k++)put(body,0,top+k-1,z-(k>>1),k===3?'#e8fbff':'#9adcfc',k===3?1:0);}
  // neck and head
  for(let i=0;i<=8;i++){const t=i/8,c=[0,24+t*12+Math.sin(t*PI)*1.5,14+t*17],r=5.6-t*1.6;el(neck,c[0],c[1],c[2],r,r,r,(x,y,z)=>{if(!get(neck,x,y,z))put(neck,x,y,z,y<c[1]-r*.35?BEL(x,y,z):SC(x,y,z));});if(i%2===0)for(let k=1;k<=2;k++)put(neck,0,Math.round(c[1]+r)+k-1,Math.round(c[2]),k===2?'#e8fbff':'#9adcfc',k===2?1:0);}
  el(head,0,38,36,5.6,4.6,7.2,(x,y,z)=>put(head,x,y,z,y<35.5?BEL(x,y,z):SC(x,y,z)));el(head,0,36.6,43.5,3.9,3.2,5.4,(x,y,z)=>{if(!get(head,x,y,z))put(head,x,y,z,y<35?BEL(x,y,z):SC(x,y,z));});
  for(const sd of [-1,1]){for(let dz=0;dz<3;dz++)for(let dy=0;dy<2;dy++)put(head,sd*4.6,39+dy,37+dz,dz===1&&dy===1?'#ffffff':'#7af0ff',1);for(let dz=-1;dz<=4;dz++)put(head,sd*5,41,36+dz,'#1e3a5e');
   for(let i=0;i<20;i++){const x=sd*(4+Math.round(i*.32)),y=41+Math.round(i*.5-(i>14?(i-14)*.4:0)),z=33-Math.round(i*.9);put(head,x,y,z,i>16?'#ffffff':i%3?'#e8f4ff':'#c8e4f8',i>17?1:0);if(i<12){put(head,x+sd,y,z,'#c8e4f8');put(head,x,y-1,z,'#a8cce8');}}
   for(let i=0;i<7;i++)put(head,sd*(5+Math.round(i*.5)),36-Math.round(i*.2),33-i,i>4?'#ffffff':'#c8e4f8');put(head,sd*2,37,48,'#0e1e34');
   for(let k=0;k<5;k++){const L=2+((k+1)%3);for(let q=0;q<L;q++)put(head,sd*(3+q),43-k+q,30-k*1.5,q===L-1?'#ffffff':'#9adcfc',q===L-1?1:0);}}
  el(jaw,0,33.6,39,3.6,1.9,8,(x,y,z)=>put(jaw,x,y,z,y>34.5?'#1e3a5e':y<33?SC(x,y,z):BEL(x,y,z)));for(const sd of [-1,1])for(let z=35;z<=46;z+=2){put(jaw,sd*3,36,z,'#ffffff');if(z>40)put(jaw,sd*3,37,z,'#e8fbff');}for(const sd of [-1,1])for(let z=37;z<=47;z+=2){put(head,sd*3,34,z,'#ffffff');put(head,sd*3,33,z,'#e8fbff');}
  for(let x=-2;x<=2;x++)for(let z=33;z<=44;z++)put(jaw,x,35,z,x===0?'#bff6ff':'#2a5a9a',x===0?1:0);
  parts.push(part('body',body,[0,20,0],-1,{noise:.03}),part('neck',neck,[0,24,14],0,{noise:.03}),part('head',head,[0,37,31],1,{noise:.03}),part('jaw',jaw,[0,35,33],2,{noise:.03}));
  // legs: thick pillars with pale scutes and white ice claws
  for(const [nm,sx,fz] of [['legFL',-1,1],['legFR',1,1],['legBL',-1,-1],['legBR',1,-1]]){const px=sx*7,pz=fz*9,v=V(Math.min(px,sx*13)-5,-1,pz-9,Math.max(px,sx*13)+5,24,pz+9),fr=fz>0;
   el(v,sx*8.5,fr?14:13,pz,fr?3.6:4.6,fr?5:6.5,fr?3.6:5,(x,y,z,q)=>put(v,x,y,z,SC(x,y,z)));line(v,[sx*9,fr?10:9,pz+(fr?1:-2)],[sx*9.5,2,pz+(fr?2:-1)],fr?2.6:3,2.2,(x,y,z)=>z>pz+1?BEL(x,y,z):SC(x,y,z));
   for(let x=-3;x<=3;x++)for(let z=-2;z<=3;z++)put(v,sx*9.5+x,0,pz+(fr?2:-1)+z,SC(x,0,z));for(const cx of [-2,0,2]){put(v,sx*9.5+cx,0,pz+(fr?6:3),'#ffffff');put(v,sx*9.5+cx,1,pz+(fr?5:2),'#e8fbff');}
   parts.push(part(nm,v,[px,17,pz],0,{noise:.03}));}
  // wings: arm with a membrane to the flank, then a hand of four finger bones with frosted membranes and a scalloped trailing edge
  for(const sd of [-1,1]){const arm=V(sd<0?-36:3,10,-18,sd<0?-3:36,44,12),hand=V(sd<0?-66:24,10,-28,sd<0?-24:66,46,10),BN=(x,y,z)=>hx(x,y,z)%3?'#2a4a78':'#3a5a88',MB=(u,w)=>(u+w>.94?'#e8fbff':((u*7|0)+(w*7|0))%2?'#6ab0e0':'#7abce8');
   const S0=[sd*7,30,6],W=[sd*31,39,2];line(arm,S0,[sd*18,37,5],2.2,1.6,BN);line(arm,[sd*18,37,5],W,1.6,1.2,BN);
   tri(arm,S0,W,[sd*8,24,-14],MB,70);tri(arm,W,[sd*8,24,-14],[sd*30,30,-10],MB,70);
   const tips=[[sd*62,41,-6],[sd*58,32,-16],[sd*48,24,-22],[sd*37,22,-18]];for(const t of tips){line(hand,W,t,1.1,.5,BN);put(hand,t[0],t[1],t[2],'#ffffff',1);}
   tri(hand,W,tips[0],tips[1],(u,w)=>u+w>.92?'#e8fbff':(u*9|0)%2?'#6ab0e0':'#5aa0d4',70);tri(hand,W,tips[1],tips[2],(u,w)=>u+w>.92?'#e8fbff':(w*9|0)%2?'#6ab0e0':'#5aa0d4',70);tri(hand,W,tips[2],tips[3],(u,w)=>u+w>.92?'#e8fbff':'#6ab0e0',70);tri(hand,W,tips[3],[sd*30,30,-10],(u,w)=>'#7abce8',50);
   for(let k=0;k<3;k++)put(hand,W[0]+sd,W[1]+1+k,W[2]+1,k===2?'#ffffff':'#e8fbff',1);
   parts.push(part(sd<0?'wingL':'wingR',arm,S0,0,{noise:.02}),part(sd<0?'wingL2':'wingR2',hand,W,parts.length,{noise:.02}));}
  // tail: three segments and an ice mace
  {const segs=[[-15,-30,5,4],[-30,-44,4,3],[-44,-56,3,2.2]];let par=0;segs.forEach(([z0,z1,r0,r1],i)=>{const v=V(-8,6,z1-(i===2?12:2),8,26,z0+2);line(v,[0,19-i,z0],[0,18-i,z1],r0,r1,(x,y,z,q)=>y<17-i-r1*.3?BEL(x,y,z):SC(x,y,z));for(let z=z0-1;z>z1;z-=3)for(let k=1;k<=2;k++)put(v,0,Math.round(19-i+r0-1)+k,z,k===2?'#e8fbff':'#9adcfc',k===2?1:0);
    if(i===2){el(v,0,17,-58,3.4,3.4,3.4,(x,y,z)=>put(v,x,y,z,ICE(x,y,z)));for(let k=0;k<9;k++){const a=k*2.4,b=(k%3-1)*.7;xtalV(v,0,17,-58,5+k%3,1.1,Math.cos(a)*Math.cos(b),Math.sin(b)+.1,Math.sin(a)*Math.cos(b)*.6-.5,['#9adcfc','#c8f0ff','#7ac8f0'][k%3]);}}
    const idx=parts.length;parts.push(part('tail'+(i+1),v,[0,19-i,z0],i?idx-1:0,{noise:.03}));});}
  // glacier armour: crystal plates fused to the shoulders, back and hips (they break off as Rimefang is hurt)
  [[-7,28,9],[7,28,9],[0,30,1],[-6,28,-7],[6,28,-7],[0,27,-14]].forEach(([cx,cy,cz],i)=>{const v=V(cx-9,cy-5,cz-9,cx+9,cy+14,cz+9);el(v,cx,cy,cz,4.6,2.4,4.6,(x,y,z,q)=>put(v,x,y,z,q>.6?'#7ac8f0':ICE(x,y,z)));
   for(let k=0;k<6;k++){const a=k*1.9+i,t=.35+(k%3)*.25;xtalV(v,cx+Math.cos(a)*2,cy+1,cz+Math.sin(a)*2,6+(k*3+i)%5,1.4,Math.cos(a)*t*(cx<0?1.2:cx>0?1.2:.8),1,Math.sin(a)*t,['#c8f0ff','#9adcfc','#e8fbff'][k%3]);}
   parts.push(part('pl'+i,v,[cx,cy,cz],0,{noise:.02}));});
  reg('rimefang',model('Rimefang the Frost Dragon','rime',46,parts,{cat:'Bosses',info:'Boss of Frostbite Peaks · a glacier-armoured ice dragon: charges, frost breath that freezes the floor, stomps that raise ice spikes, wing gusts and blizzards, and air raids with icicle rain. Its glacier plates break off as you hurt it',anims:['Idle','Walk','Charge','Breath','Stomp','Fly','Gust','Dazed'],lights:[[-4.6,40,38,'#7af0ff',30,2],[4.6,40,38,'#7af0ff',30,2],[0,35,40,'#bff6ff',26,3]]}));}yield;
 // ----- effects: icicle warning ring, falling icicle, snowball -----yield;
 {const m=V(-18,0,-18,18,1,18);for(let a=0;a<120;a++){const an=a/120*6.283;put(m,Math.cos(an)*15,0,Math.sin(an)*15,a%10<5?'#9af0ff':'#ffffff',1);}for(let k=0;k<6;k++){const an=k/6*6.283;for(let q=2;q<=9;q++){put(m,Math.cos(an)*q,0,Math.sin(an)*q,'#c8f0ff',1);if(q===6){put(m,Math.cos(an)*q+Math.cos(an+1.2)*2,0,Math.sin(an)*q+Math.sin(an+1.2)*2,'#ffffff',1);put(m,Math.cos(an)*q+Math.cos(an-1.2)*2,0,Math.sin(an)*q+Math.sin(an-1.2)*2,'#ffffff',1);}}}
  reg('imark',model('icicle mark','fx',1,[part('m',m,[0,0,0],-1,{noise:0})]));
  const c=V(-3,0,-3,3,18,3);for(let y=0;y<18;y++){const w=y<4?0:y<9?1:2;for(let z=-w;z<=w;z++)for(let x=-w;x<=w;x++)if(Math.abs(x)+Math.abs(z)<=w+(y>14?1:0))put(c,x,y,z,y<3?'#ffffff':(x+z+y)%3?'#9adcfc':'#c8f0ff',y<3?1:0);}
  reg('icfall',model('falling icicle','fx',18,[part('c',c,[0,0,0],-1,{noise:0})]));
  const sb=V(-4,-4,-4,4,4,4);ball(sb,0,0,0,3.4,(x,y,z)=>hx(x,y,z)%4?'#ffffff':'#dce8f6');reg('snowball',model('snowball','fx',6,[part('s',sb,[0,0,0],-1,{noise:0})]));}yield;
 {// ice spike burst (tail whip) and Olga's knitted mitten (quest item)
  const v=V(-9,0,-9,9,16,9);for(let i=0;i<7;i++){const an=i/7*6.283+.3,r=i?4:0,L=i?8+hx(i,2)%5:14;xtalV(v,Math.cos(an)*r,0,Math.sin(an)*r,L,1.6,Math.cos(an)*.35*(i?1:0),1,Math.sin(an)*.35*(i?1:0),['#9adcfc','#c8f0ff','#7ac8f0'][i%3]);}
  reg('ispk',model('ice spikes','fx',16,[part('s',v,[0,0,0],-1,{noise:0})]));
  const m=V(-4,-5,-2,5,6,2);for(let y=-4;y<=5;y++)for(let x=-3;x<=3;x++){const cuff=y<-2,thumb=x>=3&&y>=-1&&y<=2;if(Math.abs(x)>2&&!thumb)continue;if(y>=4&&Math.abs(x)>1)continue;for(let z=-1;z<=1;z++)put(m,x,y,z,cuff?((x+40)%2?'#ffffff':'#e8e8f0'):(y+40)%3===0?'#ffd34e':(x+y+40)%4===0?'#ffffff':'#d63a3a');}
  for(let y=-1;y<=2;y++)put(m,4,y,0,'#d63a3a');reg('mitten',model('Knitted mitten','pickup',8,[part('m',m,[0,0,0],-1,{noise:0})],{cat:'Items',info:'One of Olga\'s lost mittens',anims:['Spin']}));}yield;
 {// Rimefang attack effects: frost shockwave (jump it), breath cone (aimed down-forward), tail arc, frost bomb
  const wv=V(-34,0,-34,34,5,34);for(let a=0;a<320;a++){const an=a/320*6.283,c=Math.cos(an),sn2=Math.sin(an);put(wv,c*32,0,sn2*32,a%12<6?'#bff6ff':'#ffffff',1);put(wv,c*31,0,sn2*31,'#5ab8e8',1);put(wv,c*30,0,sn2*30,'#9adcfc',1);put(wv,c*32,1,sn2*32,'#ffffff',1);put(wv,c*33,0,sn2*33,'#dff8ff',1);if(a%4===0){const h=1+hx(a,7)%4;for(let y=1;y<=h;y++)put(wv,c*(31.5-y*.4),y,sn2*(31.5-y*.4),y===h?'#ffffff':'#9adcfc',1);}}
  reg('fwave',model('frost wave','fx',1,[part('w',wv,[0,0,0],-1,{noise:0})]));
  const fc=V(-14,0,-14,14,0,14);for(let k=0;k<8;k++){let an=k/8*6.283+hx(k,5)%10/20,x=0,z=0;for(let i=0;i<13;i++){an+=(hx(k,i,2)%7-3)*.09;x+=Math.cos(an);z+=Math.sin(an);put(fc,x,0,z,i<3?'#ffffff':i<8?'#7ac8f0':'#9adcfc',i<5?1:0);if(i<9&&hx(i,k,4)%3===0)put(fc,x+Math.sin(an),0,z-Math.cos(an),'#bff6ff',0);}}
  reg('fcrack',model('frost crack','fx',1,[part('c',fc,[0,0,0],-1,{noise:0})]));
  const bc=V(-15,-16,0,15,9,54);for(let z=1;z<=54;z++){const R=1.2+z*.24,yc=-z*.26,n=Math.round(R*R*1.1);for(let k=0;k<n;k++){const an=hx(z,k)%628/100,rr=R*Math.sqrt(hx(k,z,3)%100/100),x=Math.cos(an)*rr,y=yc+Math.sin(an)*rr*.75,q=rr/R;if(hx(z,k,9)%(z<8?1:2))continue;put(bc,x,y,z,q<.35?'#ffffff':q<.7?'#c8f0ff':'#7ac8f0',1);}}
  reg('fbreath',model('frost breath','fx',1,[part('b',bc,[0,0,0],-1,{noise:0})]));
  const ar=V(-17,-1,-3,17,3,18);for(let a=-40;a<=40;a++){const an=a/40*1.4,f=1-Math.abs(a)/40;for(let r=9;r<=16;r++){const k=(r-9)/7;if(k<.2&&f<.5)continue;put(ar,Math.sin(an)*r,f>.6&&r%3===0?1:0,Math.cos(an)*r,k>.8?'#ffffff':k>.5?'#c8f0ff':k>.25?'#7ac8f0':'#3a8ad0',1);}}
  reg('farc',model('frost arc','fx',1,[part('s',ar,[0,0,0],-1,{noise:0})]));
  const fb=V(-6,-6,-6,6,6,6);ball(fb,0,0,0,5,(x,y,z)=>hx(x,y,z)%5?'#c8f0ff':'#ffffff');for(let i=0;i<8;i++){const an=i/8*6.283;xtalV(fb,Math.cos(an)*3,Math.sin(an)*3,0,4,.8,Math.cos(an),Math.sin(an),0,'#9adcfc');}
  reg('fbomb',model('frost bomb','fx',8,[part('s',fb,[0,0,0],-1,{noise:0})]));}yield;
}
function extraModels(){for(const _ of extraModelsG());}
function* extraModelsG(){yield;
 const qp=slime(0,{sprout:false}),qv=qp[0].v;for(let a=0;a<30;a++){const an=a/30*6.283;box(qv,Math.cos(an)*3.6-.5,10,Math.sin(an)*3.6-.5,Math.cos(an)*3.6-.5,12,Math.sin(an)*3.6-.5,'#ffd34e');}yield;
 for(const [x,z] of [[-.5,3.1],[-3.6,1],[2.6,1],[-3,-3],[2,-3]])box(qv,x,13,z,x,14,z,'#ffd34e');put(qv,-.5,12,3.4,'#ff4d6d',1);put(qv,-3.6,12,1,'#5ff0ff',1);put(qv,2.6,12,1,'#5ff0ff',1);yield;
 reg('queen',model('Queen Gloop','queen',34,queenModel(),{info:'Boss of Petal Meadow'}));yield;
 const fp=V(-4,0,-4,10,24,4),fl=V(-4,0,-4,10,24,4),fa=V(-4,0,-4,10,24,4);box(fp,0,2,0,0,18,0,(x,y)=>y%5===0?'#5a3a1a':'#7a4a24');box(fp,-2,0,-2,2,0,2,'#7e788e');box(fp,-1,1,-1,1,1,1,'#9a94a8');put(fp,0,1,2,'#5ff0ff',1);for(const y of [9,15])box(fp,-1,y,-1,1,y,1,'#a8a2b4');put(fp,0,19,0,'#ffd34e');put(fp,0,20,0,'#fff3a0',1);yield;
 const FS=[0,1,2,3].map(()=>[V(-4,0,-4,10,24,4),V(-4,0,-4,10,24,4)]);for(let x=1;x<=8;x++)for(let y=12;y<=17;y++){if(x===8&&(y===14||y===15))continue;const i=Math.min(3,(x-1)>>1),[v0,v1]=FS[i],emb=Math.hypot(x-4,y-14.5)<1.6;put(v0,x,y,0,emb?'#6a6280':(x+y)%2?'#8f86a8':'#a8a0c0');put(v1,x,y,0,emb?'#ffffff':y===12||y===17?'#ffd34e':(x+y)%2?'#ff7aa8':'#ffb0cc',1);}yield;
 reg('matri',model('Hex Owl Matriarch','matri',62,matriModel(),{info:'Boss of the Glowroot Vault',anims:['Idle','Move','Volley','Nova','Feathers','Beam','Summon','Dive','Hurt'],lights:[[0,47,-13,'#ff6bf0',40,11],[0,43,10,'#ffb020',18,3]]}));yield;
 {const fv=V(-2,-1,-5,2,1,5);for(let z=-4;z<=4;z++){const w=z<-2?0:z>2?0:1;for(let x=-w;x<=w;x++)put(fv,x,0,z,x===0?'#ffd0f8':z>0?'#ff6bf0':'#b06bff',1);}reg('feather',model('hex feather','fx',4,[part('f',fv,[0,0,0],-1,{noise:0})]));}yield;
 reg('flag',model('Checkpoint','flag',20,[part('post',fp,[0,0,0]),part('flag',FS[0][0],[1,14,0],'post',{alt:FS[0][1],noise:.03}),part('f1',FS[1][0],[3,14,0],'flag',{alt:FS[1][1],noise:.03}),part('f2',FS[2][0],[5,14,0],'f1',{alt:FS[2][1],noise:.03}),part('f3',FS[3][0],[7,14,0],'f2',{alt:FS[3][1],noise:.03})],{lights:[[0,20,0,'#fff3a0',22,0]],anims:['Idle','Wave']}));yield;
 const pv=V(-13,-1,-3,13,26,3),r=rnd(5);for(let a=0;a<90;a++){const an=a/90*6.283,x=Math.cos(an)*10,y=12+Math.sin(an)*11;box(pv,x,y,-1,x+1,y+1,1,a%6<3?'#ff7aa8':'#b8a8ff',1);}yield;
 for(let i=0;i<70;i++){const an=r()*6.283,d=r()*8.5;put(pv,Math.cos(an)*d,12+Math.sin(an)*d*1.05,0,['#ffd0ff','#b8a8ff','#ffffff','#5ff0ff'][i%4],1);}box(pv,-7,0,-2,7,0,2,'#8a8496');yield;
 // level portals: a stone gate that rises out of the ground, with a shimmering veil in the land's own coloursyield;
 const PORT=[null,{fr:['#9e98aa','#8a8496','#b8b2c4'],dec:['#5cbf4a','#7be36b','#3f8a3a'],acc:'#ff9ec4',veil:['#ff9ec4','#ffd0e8','#9be86e','#ffffff','#ff7aa8'],rune:'#ff7aa8',light:'#ff9ec4'},
  {fr:['#3a3448','#2a2636','#4a4458'],dec:['#6fe3c8','#b8a8ff','#ffd34e'],acc:'#b8a8ff',veil:['#b8a8ff','#7a5ad8','#6fe3c8','#ffffff','#4a3aa8'],rune:'#6fe3c8',light:'#a88aff'},
  {fr:['#3a2418','#2e2016','#4a3020'],dec:['#4a6a2a','#6a8a3a','#8ac87a'],acc:'#b06bff',veil:['#8aff6a','#d8ff9a','#3a8a5a','#ffffff','#5ac84a'],rune:'#d8ff5a',light:'#8aff6a'},
  {fr:['#33335a','#2a2a4a','#46467a'],dec:['#7ae8ff','#c8a8ff','#ff9ee8'],acc:'#ff9ee8',veil:['#7ae8ff','#c8a8ff','#ff9ee8','#ffffff','#5ab8ff'],rune:'#7ae8ff',light:'#9a8aff'},
  {fr:['#d8b07a','#c89a60','#e8c890'],dec:['#2ab8b0','#ffd34e','#c84a3a'],acc:'#4ae8d8',veil:['#ffd34e','#fff0c8','#4ae8d8','#ffffff','#e8a050'],rune:'#4ae8d8',light:'#ffd88a'}];PORT[6]={fr:['#7a88a0','#6a7890','#5e6a82'],dec:['#9af0ff','#c8f0ff','#ffffff'],acc:'#7af0ff',veil:['#7af0ff','#c8a8ff','#8affc8','#ffffff','#5ab8ff'],rune:'#9af0ff',light:'#7ad8ff'};yield;
 function portalModel(lv){const P=PORT[lv],fr=V(-19,-2,-9,19,36,9),dec=V(-19,-2,-13,19,40,13),r=rnd(lv*7);
  const xtal=(v,bx,by,bz,L,R0,dx,dy,dz,cols)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;let ux=-dz,uz=dx,uy=0;if(Math.hypot(ux,uz)<.1){ux=1;uz=0;}const un=Math.hypot(ux,uz);ux/=un;uz/=un;const wx=dy*uz,wy=dz*ux-dx*uz,wz=-dy*ux;
   for(let q=0;q<=L;q+=.5){const tq=q/L,rr=tq<.7?R0:R0*Math.max(0,1-(tq-.7)/.3);for(let a=-R0;a<=R0;a+=.5)for(let b=-R0;b<=R0;b+=.5){if(Math.abs(a)+Math.abs(b)*.8>rr+.2)continue;const edge=Math.abs(a)+Math.abs(b)*.8>rr-.7;put(v,bx+dx*q+ux*a+wx*b,by+dy*q+wy*b,bz+dz*q+uz*a+wz*b,tq>.8?'#ffffff':edge?(a>0?mix(cols[(Math.round(q)+9)%cols.length],'#ffffff',.3):mix(cols[0],'#101028',.3)):cols[(Math.round(q/3)+9)%cols.length],1);}}};
  const veils=[0,1,2].map(f=>{const v=V(-8,2,-1,8,25,1);for(let y=2;y<=24;y++)for(let x=-7;x<=7;x++){if(y>23-Math.max(0,Math.abs(x)-5))continue;const dx=x,dy=y-13,rr=Math.hypot(dx,dy*0.75),an=Math.atan2(dy,dx),sw=Math.sin(an*2+rr*.55-f*2.1),n=hx(x+f*31,y,f)%100;
    const c=n<4?P.veil[3]:sw>.55?P.veil[0]:sw>0?P.veil[1]:sw>-.5?P.veil[4]:P.veil[2];put(v,x,y,0,c,1);}return v;});
  const done=()=>model(['','Meadow portal','Mine portal','Bog portal','Crystal portal','Dune portal','Frost portal'][lv],'portal',32,[part('frame',fr,[0,0,0],-1,{noise:.04}),part('dec',dec,[0,0,0],-1,{noise:.04}),...veils.map((v,k)=>part('v'+k,v,[0,13,0],-1,{noise:0}))],{cat:'Blocks',info:'Rises from the ground when the boss is beaten',lights:[[0,13,0,P.light,90,0]]});
  if(lv===2){// mine entrance: a rough rock face with ore and crystal, a timber frame with braces, a hanging lantern, rails running in, a pickaxe
   for(let z=-4;z<=4;z++)for(let y=0;y<=33;y++)for(let x=-17;x<=17;x++){const n=(hx(x+50,y+50,z+50)%100)/100,ox=Math.abs(x)/(16+n*1.5),oy=y/(31+n*2);if(ox*ox+oy*oy*oy>1)continue;if(Math.abs(z)>3-(ox>.8?1:0)+n)continue;
    const open=Math.abs(x)<=8.5&&y<=25.5;if(open)continue;const h=hx(x,y,z)%100,vein=Math.abs(Math.sin(x*.5+y*.33)+Math.sin(y*.21-x*.4))<.08;put(fr,x,y,z,vein?(h<50?'#ffd34e':'#6fe3c8'):h<45?'#3a3448':h<80?'#2a2636':'#4a4458',vein?1:0);}
   const TW=(x,y,z)=>hx(x,y,z)%4?'#7a4a24':'#5a3a1a';for(const sx of [-1,1]){box(dec,sx*9-(sx<0?0:1),0,3,sx*9+(sx<0?1:0),24,4,TW);for(let k=0;k<4;k++)put(dec,sx*(7-k),21+k,4,'#6a3e1e');}
   box(dec,-11,24,3,11,26,4,TW);for(const x of [-10,-5,0,5,10])put(dec,x,25,5,'#5a5a66');
   box(dec,-4,27,4,4,29,4,'#8a5a2a');for(let x=-3;x<=3;x++)if(x%2)put(dec,x,28,5,P.rune,1);
   for(let y=21;y<=23;y++)put(dec,0,y,5,'#3a3446');box(dec,-1,18,5,1,20,6,'#ffd98a',1);put(dec,0,17,5,'#3a3446');
   for(let z=-12;z<=12;z++){for(const x of [-3,3])put(dec,x,0,z,'#8f95a8');if(z%3===0)box(dec,-4,-1,z,4,-1,z,'#5a3a1a');}
   for(let k=0;k<12;k++)put(dec,-12+k*.35,k,6,'#7a4a24');box(dec,-9,12,5,-7,12,7,'#8f95a8');put(dec,-6,11,6,'#8f95a8');
   for(const [x,y] of [[-14,6],[13,10],[-11,29],[10,28],[15,3]])for(let k=0;k<3;k++)xtal(dec,x,y,0,4+k,1,(x>0?1:-1)*(.6+k*.2),.8-k*.3,(k-1)*.5,['#6fe3c8','#b8a8ff','#ffd34e']);
   return done();}
  if(lv===6){// frost portal: two leaning ice spires that meet over a snowy rock step, frost runes and aurora light in the veil
   for(let z=-6;z<=6;z++)for(let y=0;y<=3;y++)for(let x=-18;x<=18;x++){const r=Math.hypot(x/18,z/6.5)+(hx(x+70,y,z+70)%3)*.03;if(r>1-y*.08)continue;put(fr,x,y,z,y===3||r>.9-y*.08?(hx(x,z,1)%4?'#f4f8ff':'#dce8f6'):hx(x,y,z)%3?P.fr[0]:P.fr[1]);}
   for(const sx of [-1,1])for(let q=0;q<=36;q+=.5){const t2=q/36,cx=sx*(13-11*t2*t2),cy=3+q*.86,R=3.4*(1-t2*.55);for(let a=-R;a<=R;a+=.5)for(let b=-R;b<=R;b+=.5){if(Math.abs(a)+Math.abs(b)*.8>R)continue;const edge=Math.abs(a)+Math.abs(b)*.8>R-.8;
     put(fr,cx+a,cy+(a*sx*.25),b,edge?(hx(Math.round(cx+a),Math.round(cy),Math.round(b))%5?'#c8f0ff':'#ffffff'):(Math.round(q+b))%4?'#7ac8f0':'#5aaee0',edge?1:0);}}
   for(let i=0;i<9;i++){const sx=i%2?-1:1,t2=(i+1)/10,cx=sx*(13-11*t2*t2),cy=3+t2*31;xtalV(dec,cx+sx*2.5,cy,0,4+hx(i,3)%4,1,sx*.9,.6,(i%3-1)*.4,['#9af0ff','#c8f0ff','#7ac8f0'][i%3]);}
   for(let x=-14;x<=14;x+=2){const L=1+hx(x,5)%4;for(let k=0;k<L;k++)put(dec,x,3-k*0+0,7+k,'#e8fbff');}
   for(let k=0;k<5;k++){const x=-8+k*4;for(let y=4;y<=6;y++)put(dec,x,y,7,P.rune,1);}
   return done();}
  if(lv===4){// a living crystal arch: a split rock arch with crystal clusters growing out of it, glow moss, glow caps, roots and a little pool
   for(let z=-6;z<=6;z++)for(let y=0;y<=34;y++)for(let x=-18;x<=18;x++){let best=9;for(let k=0;k<=40;k++){const t2=k/40*PI,cx=12.5*Math.cos(t2),cy=29*Math.sin(t2);best=Math.min(best,Math.hypot(x-cx,y-cy));}
    const n=(hx(x+60,y+60,z+60)%100)/100,R=3.4+n*1.2+(y<6?1.5:0)-(y>24?.5:0);if(best>R||Math.abs(z)>R*.9)continue;const h=hx(x,y,z)%100,vein=Math.abs(Math.sin(x*.6+y*.4+z*.5))<.07;
    put(fr,x,y,z,vein?P.dec[h%3]:h<45?P.fr[0]:h<80?P.fr[1]:P.fr[2],vein?1:0);}
   for(let i=0;i<13;i++){const t2=(i+.5)/13*PI,cx=12.5*Math.cos(t2),cy=29*Math.sin(t2),nx=Math.cos(t2),ny=Math.sin(t2)*.6+.3;const n=2+(i%3);for(let k=0;k<n;k++)xtal(dec,cx+nx*3,cy+ny*3,(k-1)*2,5+(hx(i,k)%6)+(i===6?6:0),1+(k===0?.5:0),nx+(k-1)*.3,ny+.4,(k-1)*.6,[P.dec[(i+k)%3],P.dec[(i+k+1)%3]]);}
   for(let i=0;i<90;i++){const t2=r()*PI,cx=12.5*Math.cos(t2),cy=29*Math.sin(t2);if(cy<3)continue;put(dec,cx+Math.cos(t2)*3.6,cy+Math.sin(t2)*3.8,Math.round(r()*6-3),r()<.5?'#5ae8c8':'#3ab8a0',1);}
   for(const [x,z,hh,c] of [[-15,4,3,'#7ae8ff'],[-13,-4,2,'#ff9ee8'],[15,3,4,'#c8a8ff'],[13,-5,2,'#7ae8ff'],[-16,-1,2,'#c8a8ff'],[16,0,3,'#ff9ee8']]){for(let k=0;k<hh;k++)put(dec,x,k,z,'#e8dcc8');for(let a2=-1;a2<=1;a2++)for(let b2=-1;b2<=1;b2++)put(dec,x+a2,hh,z+b2,c,1);put(dec,x,hh+1,z,c,1);}
   for(let i=0;i<10;i++){const sx=i%2?-1:1,x=sx*(15+(i%3)),L=4+(i%4)*2,y0=18+(i%5)*2;for(let k=0;k<L;k++)put(dec,x+sx*Math.round(Math.sin(k*.7)),y0-k,(i%3)-1,k===L-1?'#7ae8ff':'#2a3a3a',k===L-1?1:0);}
   for(let z=4;z<=12;z++)for(let x=-9;x<=9;x++){const d=Math.hypot(x/9,(z-8)/4.5);if(d>1)continue;put(dec,x,0,z,d>.85?P.fr[1]:d<.3?'#bff0ff':'#5ab8ff',d<=.85?1:0);}
   for(const [x,z] of [[-4,7],[3,9],[0,6]])xtal(dec,x,0,z,3,.8,0,1,0,['#ffffff','#7ae8ff']);
   for(let i=0;i<24;i++)put(dec,r()*30-15,4+r()*30,r()*10-5,P.dec[i%3],1);
   return done();}
  if(lv===5){// dune gate: sloped sandstone pylons with glyph bands, a cavetto cornice and a winged sun on the lintel, sand drifts, urns
   const SS=(x,y,z)=>y%3===0?'#c89a60':hx(x,y,z)%5?'#e0b87a':'#d8b07a';
   for(const sx of [-1,1])for(let y=0;y<=27;y++){const i0=8,o0=14-y*.09;for(let x=i0;x<=o0;x++)for(let z=-3-(y<2?1:0);z<=3+(y<2?1:0);z++)put(fr,sx*x,y,z,SS(x,y,z));}
   for(const sx of [-1,1])for(let y=3;y<=22;y++)for(const z of [-4,4]){const x=sx*(10+((y*7)%3)),g=hx(x,y,z)%5;if(y%5===0)continue;put(fr,x,y,z,g===0?'#2ab8b0':g===1?'#ffd34e':g===2?'#c84a3a':SS(x,y,z),g<3?1:0);}
   for(let y=24;y<=29;y++){const over=y>=27?y-26:0;for(let x=-14-over;x<=14+over;x++)for(let z=-3-over;z<=3+over;z++){if(Math.abs(x)<8&&y<26)continue;put(fr,x,y,z,y===29?'#f0d098':y>=27?(x%2?'#2ab8b0':'#e0b87a'):SS(x,y,z));}}
   for(let a2=0;a2<20;a2++){const an=a2/20*6.283;put(dec,Math.cos(an)*2.2,26.5+Math.sin(an)*2.2,5,'#ffd34e',1);}box(dec,-1,25,5,1,28,5,'#ffe080',1);
   for(const sx of [-1,1]){for(let k=0;k<9;k++){const x=sx*(3+k),h2=2-Math.abs(k-3)*.35;for(let y=0;y<=h2;y++)put(dec,x,26+y-k*.15,5,k%2?'#2ab8b0':'#4ae8d8',1);}put(dec,sx*3,24.6,5,'#c84a3a',1);}
   for(let z=-12;z<=12;z++)for(let x=-18;x<=18;x++){const near=Math.min(Math.abs(Math.abs(x)-11),9)+Math.abs(z)*.6,h2=Math.max(0,4.5-near*.55+(hx(x,z,9)%3)*.3);if(Math.abs(x)<7&&Math.abs(z)<3)continue;for(let y=0;y<h2;y++)put(dec,x,y,z,hx(x,y,z)%3?'#e8c872':'#d8b45a');}
   for(const [x,z] of [[-16,6],[15,-6]]){for(let y=0;y<=5;y++){const rr=y<1?1:y<4?2.2:1.2;for(let a2=0;a2<16;a2++){const an=a2/16*6.283;put(dec,x+Math.cos(an)*rr,y,z+Math.sin(an)*rr,y===3?'#2ab8b0':'#b8603a');}}}
   for(let k=0;k<6;k++)put(dec,9+k,0,9-k*.3,'#d8b07a');
   return done();}
  const solid=(x,y,z)=>{const pil=Math.abs(x)>=8&&Math.abs(x)<=11&&y<=26,top=y>=24&&y<=28&&Math.abs(x)<=11-Math.max(0,y-26),base=y<=1&&Math.abs(x)<=13&&Math.abs(z)<=3;return (pil||top||base)&&Math.abs(z)<=2+(base?1:0);};
  for(let z=-3;z<=3;z++)for(let y=0;y<=29;y++)for(let x=-13;x<=13;x++){if(!solid(x,y,z))continue;const h=hx(x+lv,y,z)%100;let c=lv===3?(h<40?P.fr[0]:h<75?P.fr[1]:P.fr[2]):h<55?P.fr[0]:h<85?P.fr[1]:P.fr[2];
   if(lv===3&&(x+y*2+Math.abs(z))%5===0)c='#1e140c';put(fr,x,y,z,c);}
  // glowing runes up the pillars and along the lintel
  for(const sx of [-1,1])for(let y=4;y<=22;y+=3){put(fr,sx*9.5,y,-3,P.rune,1);put(fr,sx*9.5,y,3,P.rune,1);put(fr,sx*9.5,y+1,-3,P.rune,1);}for(let x=-6;x<=6;x+=3){put(fr,x,26,-3,P.rune,1);put(fr,x,26,3,P.rune,1);}
  put(fr,0,29,-3,P.acc,1);put(fr,0,29,3,P.acc,1);put(fr,0,30,0,P.acc,1);
  if(lv===1){for(let i=0;i<120;i++){const x=Math.round(r()*26-13),y=Math.round(r()*30),z=r()<.5?-3:3;if(solid(x,y,z>0?2:-2)||y<2)put(dec,x,y,z+(z>0?1:-1)*(r()<.5?0:1),P.dec[i%3]);}
   for(let x=-11;x<=11;x++)for(let z=-2;z<=2;z++)if(hx(x,z,4)%3)put(dec,x,29+(hx(x,z,5)%2),z,P.dec[hx(x,z,6)%3]);
   for(let i=0;i<9;i++){const x=-11+Math.round(r()*22),L=3+Math.round(r()*7);for(let k=0;k<L;k++)put(dec,x,24-k,(i%2?-4:4),P.dec[k%2]);}
   for(let i=0;i<8;i++){put(dec,Math.round(r()*22-11),30,Math.round(r()*4-2),i%2?P.acc:'#ffe86a');}}
  if(lv===2||lv===4){for(let i=0;i<7;i++){const sx=i%2?-1:1,y=3+Math.round(r()*20),x=sx*(12+Math.round(r())),c=P.dec[i%2],L=3+Math.round(r()*4);for(let k=0;k<L;k++)put(dec,x+sx*Math.round(k*.4),y+k,Math.round(r()*2-1),c,1);}
   for(let i=0;i<6;i++){const x=Math.round(r()*20-10),L=2+Math.round(r()*4);for(let k=0;k<L;k++)put(dec,x,30+k,0,P.dec[i%2],1);}for(let y=2;y<26;y+=2)put(dec,(y%4?-1:1)*11,y,0,P.dec[2],1);}
  if(lv===3){for(let i=0;i<14;i++){const x=Math.round(r()*24-12),L=3+Math.round(r()*9);for(let k=0;k<L;k++)put(dec,x,27-k,(i%2?-4:4),k===L-1?P.dec[2]:P.dec[k%2],k===L-1?1:0);}
   for(let x=-12;x<=12;x++)for(let z=-3;z<=3;z++)if(hx(x,z,7)%2)put(dec,x,29,z,P.dec[hx(x,z,8)%2]);
   for(const [x,y,z,c] of [[-12,8,0,P.acc],[12,15,1,'#5ff0ff'],[-6,30,1,P.acc],[7,30,-1,'#5ff0ff']]){put(dec,x,y,z,'#e8dcc8');put(dec,x,y+1,z,'#e8dcc8');box(dec,x-1,y+2,z-1,x+1,y+2,z+1,c,1);}
   for(let i=0;i<10;i++){const sx=i%2?-1:1,a=r()*6.283;for(let k=0;k<6;k++)put(dec,sx*(12+Math.round(k*.6)),k*.2,Math.round(Math.sin(a+k)*2),'#2e2016');}}
  return done();}yield;
 reg('portal',portalModel(1));reg('portal2',portalModel(2));reg('portal3',portalModel(3));reg('portal4',portalModel(4));reg('portal5',portalModel(5));reg('portal6',portalModel(6));yield;
 const wv=V(-34,0,-34,34,3,34);for(let a=0;a<260;a++){const an=a/260*6.283,x=Math.cos(an)*32,z=Math.sin(an)*32;put(wv,x,0,z,a%8<4?'#e8ffd8':'#7be36b',1);put(wv,x,1,z,a%8<4?'#7be36b':'#e8ffd8',1);put(wv,Math.cos(an)*31,0,Math.sin(an)*31,'#3fae4f',1);}yield;
 reg('wave',model('wave','fx',1,[part('w',wv,[0,0,0],-1,{noise:0})]));yield;
 const mk=V(-18,0,-18,18,1,18);for(let a=0;a<120;a++){const an=a/120*6.283;put(mk,Math.cos(an)*16,0,Math.sin(an)*16,a%10<5?'#ff4d6d':'#ffd34e',1);}for(let k=-3;k<=3;k++){put(mk,k,0,0,'#ff4d6d',1);put(mk,0,0,k,'#ff4d6d',1);}yield;
 reg('mark',model('mark','fx',1,[part('m',mk,[0,0,0],-1,{noise:0})]));yield;
 {// advanced-aiming reticle: four corner brackets round a dot
  const am=V(-8,0,-8,8,1,8);for(const sx of[-1,1])for(const sz of[-1,1])for(let k=0;k<4;k++){put(am,sx*(7-k),0,sz*7,k<1?'#ffffff':'#bfe8ff',1);put(am,sx*7,0,sz*(7-k),k<1?'#ffffff':'#bfe8ff',1);}
  for(const [x,z] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])put(am,x,0,z,'#ffffff',1);reg('aimmark',model('aimmark','fx',1,[part('m',am,[0,0,0],-1,{noise:0})]));}yield;
 {// ---------- Glowroot Mine: Spark Beetle, Gloomwing, glowroots, sonic ring ----------
   const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};
   // Spark Beetle: a bombardier beetle. Glossy wing shells with ember cracks open over a glowing bomb sac.
   {const seg=(v,a,b,r,col)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*2)+1;for(let i=0;i<=n;i++){const q=i/n;for(let dz=-r;dz<=r;dz+=.5)for(let dy=-r;dy<=r;dy+=.5)for(let dx=-r;dx<=r;dx+=.5)if(dx*dx+dy*dy+dz*dz<=r*r+.01)put(v,a[0]+(b[0]-a[0])*q+dx,a[1]+(b[1]-a[1])*q+dy,a[2]+(b[2]-a[2])*q+dz,typeof col==='function'?col(q):col);}};
    const P=[],th=V(-6,0,-2,6,9,7);
    el(th,0,4.4,3.4,4.2,3,2.8,(x,y,z,q)=>put(th,x,y,z,y<2.5?'#1a1018':q>.72&&y>4?'#ff8a2a':y>5?'#2e1c2a':'#241622',q>.72&&y>4?1:0));
    P.push(part('body',th,[0,4,1],-1,{noise:.03}));
    const sac=V(-5,0,-9,5,8,2);el(sac,0,3.9,-2.6,3.6,2.8,4.4,(x,y,z,q)=>{const ring=Math.round(z+20)%2===0;put(sac,x,y,z,ring?'#8a3a10':q<.5?'#fff0a0':'#ffb020',ring?0:1);});
    P.push(part('sac',sac,[0,3.9,-2.6],'body',{noise:0}));
    for(const sd of [-1,1]){const w=V(sd<0?-6:0,0,-9,sd<0?0:6,10,4);
     el(w,sd*2.7,4.6,-2,3,3.5,5.6,(x,y,z,q)=>{if(x*sd<.3||y<3)return;const crack=Math.abs(Math.sin(x*1.3+z*.9)*Math.cos(z*.7-y))<.07&&q>.62&&y>4,spot=(Math.abs(x)===3&&(z===-3||z===1))&&q>.55;put(w,x,y,z,crack||spot?(spot?'#ffd34e':'#ff6a1a'):x*sd<1.2&&y>6?'#140c14':q>.8?'#3a2438':y>6.5?'#4a3048':'#2a1a28',crack||spot?1:0);});
     P.push(part(sd<0?'el':'er',w,[sd*.6,7,3],'body',{noise:.02}));}
    const hd=V(-7,0,5,7,10,14);el(hd,0,3.8,7.6,2.7,2.3,1.9,(x,y,z,q)=>put(hd,x,y,z,y>4.5?'#2e1c2a':'#1e1220'));
    for(const sd of [-1,1]){put(hd,sd*2,4.6,9,'#ffb020',1);put(hd,sd*2,4.6,9.4,'#fff0a0',1);
     seg(hd,[sd*1.4,2.6,9.2],[sd*1.8,2.2,11.2],.5,'#1a1018');seg(hd,[sd*1.8,2.2,11.2],[sd*.6,2,12.4],.5,q=>q>.5?'#e8dcc8':'#2a1a12');
     seg(hd,[sd*1.2,5.6,8.6],[sd*3,8,11],.5,'#2a1a12');seg(hd,[sd*3,8,11],[sd*4.6,9.4,12.6],.5,'#2a1a12');put(hd,sd*4.8,9.6,12.8,'#ffb020',1);put(hd,sd*5,10,13,'#ffd34e',1);}
    P.push(part('head',hd,[0,4,6],'body',{noise:0}));
    let li=0;for(const z of [3,.5,-2.5])for(const sd of [-1,1]){const lv=V(sd<0?-9:0,0,Math.floor(z-3),sd<0?0:9,6,Math.ceil(z+3));const hip=[sd*3.2,3,z],knee=[sd*6.4,4.4,z+.4],foot=[sd*7.8,0,z+(z>1?1.2:z<-1?-1.2:0)];
     seg(lv,hip,knee,.5,'#1a1018');seg(lv,knee,foot,.5,q=>q>.8?'#ff8a2a':'#241622');P.push(part('l'+li,lv,hip,'body',{noise:0}));li++;}
    reg('beetle',model('Spark Beetle','beetle',12,P,{cat:'Enemies',info:'A bombardier beetle: when its fuse is lit the shells open over a glowing bomb sac. Hit it before it blows, or run from the blast',anims:['Move','Idle','Fuse'],lights:[[0,6,-2,'#ffb020',34,1]]}));}
   // beetle blast: fireball, rising stem and mushroom cap, ground shockwave
   {const fb=V(-9,-9,-9,9,9,9);el(fb,0,0,0,8.5,8.5,8.5,(x,y,z,q)=>put(fb,x,y,z,q<.35?'#ffffff':q<.65?'#fff0a0':q<.85?'#ffb020':'#ff5a10',1));reg('nkfire',model('blast fireball','fx',18,[part('f',fb,[0,0,0],-1,{noise:.06})],{lights:[[0,0,0,'#ffb020',120,0]]}));
    const st=V(-4,0,-4,4,18,4);for(let y=0;y<=18;y++){const r=3.2-y*.06+Math.sin(y*.9)*.4;for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++)if(x*x+z*z<=r*r)put(st,x,y,z,y<4?'#ff8a2a':y<9?'#d86a2a':hx(x,y,z)%3?'#8a7a72':'#a89890',y<9?1:0);}reg('nkstem',model('blast stem','fx',18,[part('s',st,[0,0,0],-1,{noise:.08})]));
    const cp=V(-12,-3,-12,12,7,12);for(let z=-12;z<=12;z++)for(let x=-12;x<=12;x++){const r=Math.hypot(x,z);if(r>11.5)continue;const top=Math.round(5.5-((r/11.5)**2)*5+Math.sin(x*.8+z*.6)*.6),bot=Math.round(-1-(r<4?0:(r-4)*.25));for(let y=bot;y<=top;y++){const hot=y<1&&r<8;put(cp,x,y,z,hot?(r<4?'#fff0a0':'#ffb020'):y>=top-1?(hx(x,z,4)%3?'#c8b8b0':'#e0d4cc'):'#8a7a72',hot?1:0);}}
    reg('nkcap',model('blast cap','fx',10,[part('c',cp,[0,0,0],-1,{noise:.08})],{lights:[[0,0,0,'#ff8a2a',70,0]]}));
    const sh=V(-17,0,-17,17,2,17);for(let z=-17;z<=17;z++)for(let x=-17;x<=17;x++){const r=Math.hypot(x,z);if(r<14.5||r>16.6)continue;put(sh,x,0,z,r>15.8?'#ffffff':'#ffd8a0',1);if(r>15&&r<16&&hx(x,z,8)%2)put(sh,x,1,z,'#fff0d0',1);}
    reg('shock',model('shockwave','fx',2,[part('s',sh,[0,0,0],-1,{noise:0})]));}
   // Gloomwing: a giant fruit-bat-like horror. Two-part wings with finger bones, fur ruff, pug nose leaf, big fangs
   {const sg=(v,a2,b2,r,col)=>{const n=Math.ceil(Math.hypot(b2[0]-a2[0],b2[1]-a2[1],b2[2]-a2[2])*2)+1;for(let i=0;i<=n;i++){const q=i/n;for(let dz=-r;dz<=r;dz+=.5)for(let dy=-r;dy<=r;dy+=.5)for(let dx=-r;dx<=r;dx+=.5)if(dx*dx+dy*dy+dz*dz<=r*r+.01)put(v,a2[0]+(b2[0]-a2[0])*q+dx,a2[1]+(b2[1]-a2[1])*q+dy,a2[2]+(b2[2]-a2[2])*q+dz,typeof col==='function'?col(q):col);}};
    const tri=(v,A,B,C,col)=>{const n=40;for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++){const u=i/n,w=j/n,x=A[0]+(B[0]-A[0])*u+(C[0]-A[0])*w,y=A[1]+(B[1]-A[1])*u+(C[1]-A[1])*w,z=A[2]+(B[2]-A[2])*u+(C[2]-A[2])*w;put(v,x,y,z,col(x,y,z));}};
    const FUR=(x,y,z)=>{const h2=hx(x+9,y+9,z+9)%7;return h2<2?'#3a2450':h2<4?'#2c1a3e':h2<5?'#4a2e62':'#24152f';};
    const b=V(-10,0,-8,10,22,8),h=V(-12,14,-7,12,40,12),ey=V(-6,20,2,6,28,10),eyR=V(-6,20,2,6,28,10),jw=V(-5,16,0,5,24,9),ft=V(-6,-7,-4,6,3,4);
    el(b,0,10,0,6.2,8.4,5.2,(x,y,z,q)=>put(b,x,y,z,z>2.2&&Math.abs(x)<4&&y<15?(hx(x,y,z)%3?'#6a4a88':'#7a5a98'):q>.74?'#24152f':FUR(x,y,z)));
    for(let a2=0;a2<36;a2++){const an=a2/36*6.283;for(let k=0;k<4;k++)put(b,Math.cos(an)*(6.2+k*.3+(a2%3?0:.6)),16+k,Math.sin(an)*(5+k*.2),k>=2?'#c8b0e0':'#9a80c0');}
    for(let k=0;k<6;k++)put(b,0,3+k*2,5.4,'#8a6aa8');
    // head: skull, tall ears with pink inside, nose leaf, muzzle, brow
    el(h,0,24.6,1,5.2,4.6,4.8,(x,y,z,q)=>put(h,x,y,z,q>.78?'#24152f':FUR(x,y,z)));
    el(h,0,22.6,4.8,3,2,2.2,(x,y,z)=>put(h,x,y,z,y<22?'#5a0a1a':'#7a5a8a'));
    for(const sd of [-1,1]){for(let k=0;k<12;k++){const w2=Math.max(0,3-Math.floor(k/4)),cx=sd*(3+k*.35);for(let u=0;u<=w2;u++){put(h,cx+sd*u,28+k,0,u===0||u===w2?'#24152f':k<9?'#ff8ad8':'#3a2450');put(h,cx+sd*u,28+k,-1,'#2c1a3e');}}
     put(h,sd*1.4,27.6,5,'#1a0e26');put(h,sd*2.6,27.2,4.8,'#1a0e26');
     // fangs: long upper canines, a row of small teeth, lower fangs on the jaw
     for(let k=0;k<5;k++)put(h,sd*1.6,21.6-k,6.4-k*.12,k>2?'#ffffff':'#f4f0ff');put(h,sd*1.6,16.8,6,'#ffffff');for(const x of [-.6,.6])put(h,x,21.4,6.6,'#f4f0ff');put(h,sd*2.6,21.4,6,'#e8e0f4');}
    for(let k=0;k<3;k++){const w3=k<1?1:k<2?1:0;for(let u=-w3;u<=w3;u++)put(h,u,24.2+k,6.6,k===0?'#ff8ad8':'#d86aa8');}
    put(h,-.8,23.6,6.9,'#1a0e26');put(h,.8,23.6,6.9,'#1a0e26');
    for(const [v,c] of [[ey,'#e0a8ff'],[eyR,'#ff3a5a']])for(const sd of [-1,1]){for(const yy of [25,26,27])for(const xx of [sd*2.2-1,sd*2.2,sd*2.2+1])put(v,xx,yy,5.9,yy===26&&xx===sd*2.2?'#ffffff':c,1);put(v,sd*2.2,26,6.4,'#1a0e26');put(v,sd*2.2+(sd<0?-.5:.5),26.6,6.4,'#ffffff',1);put(v,sd*3.4,26.4,5.4,c,1);put(v,sd*2.2,27.6,5.8,'#1a0e26');put(v,sd*1.4,27.4,5.9,'#1a0e26');}
    el(jw,0,20.4,4.6,2.6,1,2,(x,y,z)=>put(jw,x,y,z,y>20.4?'#5a0a1a':'#6a4a7a'));for(const sd of [-1,1]){for(let k=0;k<3;k++)put(jw,sd*1.2,21+k,6.2,'#ffffff');put(jw,sd*2.2,21,5.6,'#f4f0ff');}put(jw,0,20.8,5,'#c0405a');
    // wings: arm (shoulder to wrist) and hand (three fingers) with scalloped membrane and a thumb claw
    const WM=(x,y,z)=>{const h2=hx(x+40,y+9,0)%13;return h2===0?'#b06bff':h2<3?'#5a3480':'#4a2a6a';};
    const wing=sd=>{const arm=V(sd<0?-22:0,0,-3,sd<0?0:22,30,3),hand=V(sd<0?-42:16,-4,-3,sd<0?-16:42,32,3);
     tri(arm,[sd*3,18,0],[sd*19,21,0],[sd*3,4,0],WM);tri(arm,[sd*19,21,0],[sd*19,7,0],[sd*3,4,0],WM);sg(arm,[sd*3,18,0],[sd*19,21,0],1,'#1a0e26');
     const F=[[sd*39,24,0],[sd*35,11,0],[sd*28,4,0]];for(const f of F)sg(hand,[sd*19,21,0],f,.5,'#1a0e26');
     tri(hand,[sd*19,21,0],F[0],F[1],WM);tri(hand,[sd*19,21,0],F[1],F[2],WM);tri(hand,[sd*19,21,0],F[2],[sd*19,7,0],WM);
     for(const [A,B] of [[F[0],F[1]],[F[1],F[2]]]){const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;for(let r=0;r<3;r++)put(hand,mx-sd*r*.6,my+(A[1]>B[1]?r*.4:-r*.4),0,null);}
     sg(hand,[sd*19,21,0],[sd*20,25,0],.5,'#1a0e26');put(hand,sd*20.5,26,0,'#f0e8ff');put(hand,sd*21,26.6,1,'#f0e8ff');for(const f of F)put(hand,f[0]+sd*.6,f[1]+.6,0,'#f0e8ff');
     return [arm,hand];};
    const [wla,wlh]=wing(-1),[wra,wrh]=wing(1);
    const PCH=V(-10,-48,-9,10,-5,9);for(let y=-48;y<=-14;y++){const r=2+(-14-y)*.17;for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){const d=Math.hypot(x,z*1.1)+(hx(x+20,y+60,z+20)%3)*.3;if(d>r)continue;put(PCH,x,y,z,d>r-1&&hx(x,y,z)%7===0?'#4a6a3a':(y+60)%5===0?'#2a2636':hx(x+20,y+60,z+20)%3?'#3a3448':'#4a4458');}}el(PCH,0,-11.5,0,8.5,5,7.5,(x,y,z,q)=>{if(y>-6.5+Math.abs(x)*.12)return;const h=hx(x+20,y+20,z+20)%100;put(PCH,x,y,z,q>.8&&h<30?'#4a6a3a':h<40?'#3a3448':h<80?'#2a2636':'#4a4458');});
    for(let i=0;i<7;i++){const x=-6+i*2,z=(i%3)-1,L=2+i%4;for(let k=0;k<L;k++)put(PCH,x+(k%2),-7+k*.1-(-k),z+4,k===L-1?'#7ae8ff':'#3a2a1a',k===L-1?1:0);}
    for(const [x,z] of [[-5,-4],[6,3]])for(let k=0;k<4;k++)put(PCH,x,-16-k,z,k>2?'#ffffff':'#b06bff',1);
    for(const sd of [-1,1]){sg(ft,[sd*2,2,0],[sd*2.4,-3,0],.6,'#1a0e26');for(const dz of [-1,0,1]){put(ft,sd*2.4+dz*.3,-4,dz,'#f0e8ff');put(ft,sd*2.4+dz*.3,-5,dz+.4,'#f0e8ff');}}
    reg('gloom',model('Gloomwing','gwing',36,[part('body',b,[0,10,0]),part('head',h,[0,20,1],'body'),part('eyes',ey,[0,24,4],'head',{alt:eyR}),part('jaw',jw,[0,21,3.5],'head',{noise:0}),
     part('wl',wla,[-3,17,0],'body'),part('wl2',wlh,[-19,21,0],'wl'),part('wr',wra,[3,17,0],'body'),part('wr2',wrh,[19,21,0],'wr'),part('ft',ft,[0,2,0],'body'),part('perch',PCH,[0,-8,0],-1,{noise:.04})],
     {cat:'Bosses',info:'Mini boss of Glowroot Mine',lights:[[0,25,6,'#b06bff',50,0],[0,10,7,'#c07aff',24,0]]}));}

   {const wv=V(-33,0,-33,33,2,33);for(let a=0;a<260;a++){const an=a/260*6.283;put(wv,Math.cos(an)*32,1,Math.sin(an)*32,a%10<5?'#c07aff':'#f4e8ff',1);put(wv,Math.cos(an)*30,0,Math.sin(an)*30,'#6a2aa8',1);}reg('swave',model('sonic wave','fx',1,[part('w',wv,[0,0,0],-1,{noise:0})]));}
  }yield;
 {// ---------- Windy Dunes: scorpions, Sirocco the djinn, obelisks, tents ----------
  const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1){const c=f(x,y,z,q);if(c)put(v,x,y,z,c[0],c[1]||0);}}};
  const tube=(v,pts,rf,cf,gf)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*3)+1;for(let k=0;k<=n;k++){const f=k/n,X=a[0]+(b[0]-a[0])*f,Y=a[1]+(b[1]-a[1])*f,Z=a[2]+(b[2]-a[2])*f,u=(i-1+f)/(pts.length-1),r=rf(u);for(let dz=-Math.ceil(r);dz<=r;dz++)for(let dy=-Math.ceil(r);dy<=r;dy++)for(let dx=-Math.ceil(r);dx<=r;dx++)if(dx*dx+dy*dy+dz*dz<=r*r+.2)put(v,Math.round(X+dx),Math.round(Y+dy),Math.round(Z+dz),cf(u,Math.round(Z+dz)),gf?gf(u):0);}}};
  const scorp=(P,emp)=>{const b=V(-9,0,-12,9,12,12),tl=V(-4,0,-30,4,30,-6);
   for(let i=0;i<5;i++){const z=-8+i*3.4;el(b,0,4,z,5-i*.2,2.8,2,(x,y,zz,q)=>[q>.75&&y>4?P.band:(x+40)%3===0?P.c2:P.c1]);}el(b,0,3.6,8,4.4,2.6,3.4,(x,y,z,q)=>[z>9&&y<4?P.dark:P.c1]);
   for(const sd of [-1,1]){put(b,sd*2,5,11,P.glow,1);put(b,sd*1,6,11,P.glow,1);put(b,sd*3,4,11,P.glow,1);}for(const sd of [-1,1]){put(b,sd,2,12,P.dark);put(b,sd*2,1,12,P.dark);}
   if(emp){// crown: a gold circlet with five jewel-tipped points and an amethyst centre stone
    const G1='#ffd34e',G2='#c8962a',G3='#fff3a0';for(let a2=0;a2<48;a2++){const an=a2/48*6.283,x=Math.cos(an)*3.6,z=8.2+Math.sin(an)*2.8;put(b,x,6.2,z,a2%6===0?'#3ad8c8':G2,a2%6===0?1:0);put(b,x,7.2,z,a2%2?G1:G3);}
    [[-3.2,2.5],[-1.7,3.6],[0,4.8],[1.7,3.6],[3.2,2.5]].forEach(([x,h],i)=>{const z=8.2+2.6*Math.sqrt(Math.max(0,1-(x/3.6)**2));for(let k=0;k<h;k++){put(b,x,8+k,z,k===0?G2:G1);if(k<h-1&&h>3)put(b,x+(x<0?.6:x>0?-.6:.6),8+k,z,G2);}put(b,x,8+h,z,i===2?'#c07aff':i%2?'#3ad8c8':G3,1);if(i===2){put(b,x,9+h,z,'#ffffff',1);}});
    put(b,0,7,10.9,'#c07aff',1);put(b,0,7,11.4,'#ffffff',1);for(const sd of [-1,1])put(b,sd*1.4,7,10.6,'#3ad8c8',1);}
   const ps=[part('body',b,[0,4,0],-1,{noise:.04})];
   // claws: arm, palm and fixed finger; the hinged outer finger is its own part so the pincer can open and snap shut
   for(const sd of [-1,1]){const arm=V(sd<0?-19:3,0,0,sd<0?-3:19,10,23),fin=V(sd<0?-19:3,0,10,sd<0?-3:19,10,25);
    for(let k=0;k<7;k++){const x=sd*(5+k),z=4+k*.9;put(arm,x,3,z,P.c2);put(arm,x,4,z,P.c1);if(k>3)put(arm,x,5,z,P.c1);}
    el(arm,sd*11,4.5,13,3.2,2.8,3.8,(x,y,z,q)=>[q>.72?P.c2:emp&&y>6?P.band:P.c1,emp&&y>6&&q<.5?1:0]);
    for(let k=0;k<7;k++){const z=16+k,x=sd*(9.6+Math.max(0,k-4)*.5);put(arm,x,5,z,k>=5?P.dark:P.c1);put(arm,x,4,z,k>=5?P.dark:P.c2);if(k<6&&k%2===0){put(arm,x+sd,4,z,'#f4ecd8');put(arm,x+sd,5,z,'#e8dcc0');}}
    for(let k=0;k<7;k++){const z=16+k,x=sd*(13.2-Math.max(0,k-4)*.6);put(fin,x,5,z,k>=5?P.dark:P.c2);put(fin,x,4,z,k>=5?P.dark:P.c1);put(fin,x,6,z,k<4?P.c1:P.dark);if(k<6&&k%2){put(fin,x-sd,4,z,'#f4ecd8');put(fin,x-sd,5,z,'#e8dcc0');}}
    if(emp){put(arm,sd*11,7,12,P.glow,1);put(arm,sd*11,7.4,14,P.band,1);}
    ps.push(part(sd<0?'cl':'cr',arm,[sd*5,4,4],0,{noise:.03}),part(sd<0?'clf':'crf',fin,[sd*12.6,5,15.5],sd<0?'cl':'cr',{noise:.02}));}
   // eight walking legs
   let li=0;for(const z of [-7,-3.5,0,3.5])for(const sd of [-1,1]){const lv=V(sd<0?-12:0,0,Math.floor(z-3),sd<0?0:12,6,Math.ceil(z+4));tube(lv,[[sd*4,3,z],[sd*7,4.4,z+.4],[sd*9,1.5,z+1.2],[sd*9.6,0,z+1.8]],u=>u<.6?.8:.5,u=>u>.85?P.c2:P.dark);ps.push(part('l'+li,lv,[sd*4,3,z],0,{noise:0}));li++;}
   {const pts=[];for(let k=0;k<=12;k++){const a=k/12*PI*1.05;pts.push([0,3+(1-Math.cos(a))*11,-8-Math.sin(a)*9]);}tube(tl,pts,u=>2.2-u*1.1,(u,z)=>Math.floor(u*10)%2?P.c1:P.c2);}
   for(let k=0;k<5;k++)put(tl,0,26-k*.6|0,-9+k,k<2?P.dark:P.glow,k>=2?1:0);put(tl,0,24,-5,P.glow,1);put(tl,0,23,-4,'#ffffff',1);
   if(!emp){ps.push(part('tail',tl,[0,4,-8],0,{noise:.03}));return ps;}
   // Emperor: 7 armoured segments + venom stinger, each its own joint
   const N=7,J=[];for(let j=0;j<=N;j++){const a=j/N*PI*1.12;J.push([4+(1-Math.cos(a))*10.5,-10-Math.sin(a)*8.5]);}
   for(let i=0;i<N;i++){const sv=V(-9,-6,-34,9,40,8),[y0,z0]=J[i],[y1,z1]=J[i+1],r=3.1-i*.24,len=Math.hypot(y1-y0,z1-z0),uy=(y1-y0)/len,uz=(z1-z0)/len,oy=-uz,oz=uy;
    for(let k=0;k<=12;k++){const f=k/12,cy=y0+(y1-y0)*f,cz=z0+(z1-z0)*f,rr=r*(f<.15?.82+f*1.2:f>.85?1-(f-.85)*1.6:1);
     for(let dz=-5;dz<=5;dz++)for(let dy=-5;dy<=5;dy++)for(let dx=-5;dx<=5;dx++){if(dx*dx+dy*dy+dz*dz>rr*rr)continue;const out=dy*oy+dz*oz,X=dx,Y=Math.round(cy+dy),Z=Math.round(cz+dz);
      let c=f<.16?P.band:out<-rr*.35?P.dark:(Math.abs(dx)>rr*.7&&f>.4&&f<.6)?P.glow:(X+40)%2&&out>rr*.5?P.c2:P.c1;put(sv,X,Y,Z,c,c===P.glow?1:0);}}
    // dorsal spikes (outer side) and side barbs
    const my=(y0+y1)/2,mz=(z0+z1)/2;for(let k=1;k<=3;k++)put(sv,0,Math.round(my+oy*(r+k)),Math.round(mz+oz*(r+k)),k===3?(i>3?'#ffffff':P.band):P.band,k===3?1:0);
    for(const sd of [-1,1]){put(sv,sd*Math.round(r+1),Math.round(my),Math.round(mz),P.band);}
    ps.push(part('t'+(i+1),sv,[0,y0,z0],i?'t'+i:'body',{noise:.03}));}
   {const sv=V(-9,-4,-30,9,46,14),[y0,z0]=J[N],[yp,zp]=J[N-1],len=Math.hypot(y0-yp,z0-zp),uy=(y0-yp)/len,uz=(z0-zp)/len,by=y0+uy*3.5,bz=z0+uz*3.5;
    el(sv,0,Math.round(by),Math.round(bz),3,2.8,3.4,(x,y,z,q)=>{const v=Math.sin(x*1.7+y*1.3+z*1.1);return q>.8?[v>.5?P.glow:'#5a2a8a',v>.5?1:0]:[v>0?'#9a4ae0':P.glow,1];});
    for(const sd of [-1,1])for(let k=0;k<2;k++)put(sv,sd*(3+k),Math.round(by-k*.5),Math.round(bz-k*.4),P.band,k===2?1:0);
    // hooked barb curling down and forward
    let cy=by+uy*3,cz=bz+uz*3,dy=uy,dz=uz;for(let k=0;k<9;k++){const ang=.32,ny=dy*Math.cos(ang)-dz*Math.sin(ang),nz=dy*Math.sin(ang)+dz*Math.cos(ang);dy=ny;dz=nz;cy+=dy*1.4;cz+=dz*1.4;const rr=k<3?1.4:k<6?1:.5;
     for(let ez=-1;ez<=1;ez++)for(let ey=-1;ey<=1;ey++)for(let ex=-1;ex<=1;ex++)if(ex*ex+ey*ey+ez*ez<=rr*rr+.01)put(sv,ex,Math.round(cy+ey),Math.round(cz+ez),k>=7?'#ffffff':k>=4?P.glow:P.dark,k>=4?1:0);}
    ps.push(part('sting',sv,[0,y0,z0],'t'+N,{noise:.02}));}
   return ps;};
  reg('scorp',model('Dune Scorpion','scorp',12,scorp({c1:'#d08a44',c2:'#a8642c',band:'#f0b868',dark:'#4a2414',glow:'#ffb020'}),{cat:'Enemies',info:'Raises its tail, then stings forward. Strike its side!',anims:['Idle','Move','Sting','Clamp','Burrow'],lights:[[0,24,-6,'#ffb020',18,0]]}));
  reg('scorpk',model('Sandstorm Emperor','scorp',22,scorp({c1:'#2a2238',c2:'#4a3a5e',band:'#ffd34e',dark:'#140e1c',glow:'#c07aff'},1),{cat:'Mini bosses',info:'Mini boss of Windy Dunes · evolved Dune Scorpion',anims:['Idle','Move','Sting','Clamp','Lash','Burrow'],lights:[[0,34,-4,'#c07aff',40,20],[0,6,11,'#c07aff',20,0]]}));
  const DP=[null,{s1:'#e8b870',s2:'#c8904e',s3:'#fff0c8',gold:'#ffd34e',gd:'#c89020',eye:'#4ae8d8',lap:'#2a4ab0',tq:'#3ad8c8',cloth:['#2a4ab0','#ffd34e'],fire:'#ffe080',disk:'#ffd34e'},
   {s1:'#7ae0d4',s2:'#2a9a96',s3:'#e8fffa',gold:'#e8cc60',gd:'#a88c30',eye:'#ffffff',lap:'#1a3a8a',tq:'#a0fff0',cloth:['#1a3a8a','#e8f8ff'],fire:'#b8fff8',disk:'#a0fff0'},
   {s1:'#d8603e',s2:'#8a2a1e',s3:'#ffc890',gold:'#ffb020',gd:'#a86010',eye:'#ff4a2a',lap:'#4a1020',tq:'#ff8a4a',cloth:['#5a1424','#ffb020'],fire:'#ffe24a',disk:'#ff6a2a'}];
  for(let ph=1;ph<=3;ph++){const P=DP[ph],vx=ph===3?V(-27,-4,-27,27,30,27):V(-17,-4,-17,17,30,17),to=V(-22,16,-13,22,50,13),hd=V(-16,36,-12,16,72,14),al=V(-36,6,-12,-4,48,15),ar=V(4,6,-12,36,48,15),dk=V(-16,36,-12,16,68,-8);
   const T2=(v,pts,rf,cf)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*3)+1;for(let k=0;k<=n;k++){const f=k/n,X=a[0]+(b[0]-a[0])*f,Y=a[1]+(b[1]-a[1])*f,Z=a[2]+(b[2]-a[2])*f,u=(i-1+f)/(pts.length-1),r=rf(u),R=Math.ceil(r);for(let dz=-R;dz<=R;dz++)for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const q=dx*dx+dy*dy+dz*dz;if(q>r*r+.2)continue;const c=cf(u,dx,dy,dz,q/(r*r||1));if(c)put(v,Math.round(X+dx),Math.round(Y+dy),Math.round(Z+dz),c[0],c[1]||0);}}}};
   const spike=(v,x0,y0,z0,dx,dy,dz,len,r0,cols)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;for(let q=0;q<=len;q+=.4){const r=r0*(1-q/len);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++){if(a*a+b*b+c*c>r*r+.3)continue;put(v,Math.round(x0+dx*q+a),Math.round(y0+dy*q+b),Math.round(z0+dz*q+c),q/len>.7?cols[2]:q/len>.3?cols[1]:cols[0],q/len>.3?1:0);}}};
   // the storm under him: a different tornado each phase. 1: slim sand dust-devil. 2: wide glass storm with tiers of
   // spinning shard blades. 3: a huge firestorm with flame tongues, orbiting molten boulders and a lava skirt.
   if(ph===1){for(let y=0;y<=25;y++){const r=1+y*.27;for(let z=-9;z<=9;z++)for(let x=-9;x<=9;x++){const d=Math.hypot(x,z),a=Math.atan2(z,x),bd=Math.sin(a*3-y*.75);if(d>r+.6||d<r-1.3||bd<-.35)continue;put(vx,x,y,z,bd>.6?P.s3:bd>.1?P.s1:P.s2,0);}}
    for(let y=0;y<=2;y++)for(let z=-9;z<=9;z++)for(let x=-9;x<=9;x++){const d=Math.hypot(x,z);if(d<4||d>8.5-y*1.3||hx(x+20,y,z+20)%3)continue;put(vx,x,y,z,y?P.s1:P.s2);}
    for(let k=0;k<6;k++){const an=k/6*6.283,y=4+k*3.4,r=3.4+y*.27;put(vx,Math.round(Math.cos(an)*r),y,Math.round(Math.sin(an)*r),k%2?P.gd:'#8a6a3a');}}
   else if(ph===2){for(let y=-3;y<=26;y++){const r=Math.max(.5,2+y*.5);for(let z=-16;z<=16;z++)for(let x=-16;x<=16;x++){const d=Math.hypot(x,z),a=Math.atan2(z,x),fl=Math.cos(a*4-y*.5);if(d>r+.6||d<r-2.2)continue;if(fl<.1&&hx(x+40,y+9,z+40)%3)continue;put(vx,x,y,z,fl>.85?'#ffffff':fl>.5?P.tq:(x+y+z)%2?P.s1:P.s2,fl>.5?1:0);}}
    for(const [y,n,R] of [[6,7,7],[14,9,11],[22,11,14.5]])for(let k=0;k<n;k++){const an=k/n*6.283+y;spike(vx,Math.cos(an)*R,y,Math.sin(an)*R,-Math.sin(an)+Math.cos(an)*.4,.15,Math.cos(an)+Math.sin(an)*.4,5+(y>10?1:0),1.3,[P.s2,P.tq,'#ffffff']);}
    for(let k=0;k<3;k++){let an=k*2.1,x=0,z=0;for(let y=24;y>=0;y--){const r=2+y*.5+.8;an+=(y%3===0?.5:-.2);x=Math.cos(an)*r;z=Math.sin(an)*r;put(vx,x,y,z,'#ffffff',1);}}}
   else{for(let y=-3;y<=27;y++){const r=Math.max(.6,2.4+y*.62+Math.sin(y*1.3)*.7);for(let z=-26;z<=26;z++)for(let x=-26;x<=26;x++){const d=Math.hypot(x,z),a=Math.atan2(z,x),fl=Math.sin(a*5-y*.55),jag=hx(x+40,y+40,z+40)%4===0?1.2:0,R=r+(fl>.4?2.6+jag:0);if(d>R||d<r-2.4)continue;const hot=fl>.4;put(vx,x,y,z,hot?(y<5?'#ffffff':fl>.8?P.fire:P.eye):(hx(x+9,y,z+9)%4?'#2a1010':'#4a1a14'),hot?1:0);}}
    for(let k=0;k<8;k++){const an=k/8*6.283,y=3+(k%4)*6,r=13+(k%4)*2.2;el(vx,Math.round(Math.cos(an)*r),y,Math.round(Math.sin(an)*r),2.6,2.2,2.6,(x,yy,z,q)=>[Math.abs(Math.sin(x*1.3+yy*.9+z))<.25?P.fire:q>.5?'#2a1010':'#4a1a14',Math.abs(Math.sin(x*1.3+yy*.9+z))<.25?1:0]);}
    for(let z=-24;z<=24;z++)for(let x=-24;x<=24;x++){const d=Math.hypot(x,z),a=Math.atan2(z,x);if(d<8||d>21+Math.sin(a*7)*2.5)continue;const v=Math.abs(Math.sin(x*.5+z*.3)+Math.sin(z*.6-x*.4))<.35;if(!v&&hx(x+50,0,z+50)%3)continue;put(vx,x,-3,z,v?P.fire:'#1a0808',v?1:0);}
    for(let k=0;k<26;k++){const an=hx(k,3,1)%628/100,r=6+hx(k,3,2)%16,y=hx(k,3,3)%26;put(vx,Math.cos(an)*r,y,Math.sin(an)*r,k%3?P.fire:'#ffffff',1);}}

   // torso: sculpted chest, abdomen seams, belt, broad collar
   el(to,0,31,0,10,10,6.6,(x,y,z,q)=>{if(y<=23)return null;if(y<=25)return [y===25?P.gold:((x+40)%4<2?P.lap:P.gold),y===25?1:0];const seam=z>3&&(Math.abs(x)===0&&y<34||y===28&&Math.abs(x)<5||y===31&&Math.abs(x)<4);if(seam)return [P.fire,1];const st=Math.sin(x*.5+y*.45+z*.3);return [st>.78?P.s3:q>.82?P.s2:P.s1,st>.9?1:0];});
   for(let y=36;y<=42;y++)for(let x=-10;x<=10;x++)for(let z=-1;z<=7;z++){const r=Math.hypot(x,(y-43)*1.5);if(z<Math.max(1,5-Math.abs(x)*.4)||z>Math.max(2,6.5-Math.abs(x)*.35))continue;if(r<4.5||r>10.2)continue;const band=Math.floor(r-4.5);put(to,x,y,z,[P.gold,P.lap,P.tq,P.gold,P.lap,P.gold][Math.min(5,band)],band===2?1:0);}
   for(const sd of [-1,1]){el(to,sd*11.5,39,0,4.6,3.8,4.6,(x,y,z,q)=>[q>.6&&y<40?P.lap:y>=41?P.gold:P.gd,0]);for(let k=0;k<3;k++)put(to,sd*(13+k),37-k,3,P.gold,1);}
   // pharaoh head: gold mask, nemes headdress, uraeus, sun-eye, false beard
   el(hd,0,49,2,5.6,6.6,5.2,(x,y,z,q)=>{if(z<1)return [P.gd];const crack=ph>=2&&((x===1&&y>=44&&y<=54)||(y===51-x&&x>=-3&&x<=1)),broke=ph===3&&x<-1&&y>43&&y<55&&z>2;if(broke)return [hx(x,y,z)%3?P.fire:P.eye,1];if(crack)return [ph===3?'#ffffff':P.eye,1];
    if(z>=5){if(y===51&&Math.abs(x)>=1&&Math.abs(x)<=3)return [P.eye,1];if(y===52&&Math.abs(x)>=1&&Math.abs(x)<=3)return [P.gd];if(y===53&&Math.abs(x)>=1&&Math.abs(x)<=3)return [P.lap];if(y===46&&Math.abs(x)<=2)return [P.gd];}return [(x+y)%5===0?P.gd:P.gold];});
   for(let y=48;y<=51;y++)put(hd,0,y,7,y===51?P.gd:P.gold);put(hd,0,48,8,P.gold);
   for(let y=38;y<=45;y++)for(let x=-1;x<=1;x++)put(hd,x,y,5-(y<41?1:0),(y+40)%2?P.lap:P.gold,0);put(hd,0,37,4,P.gold,1);
   for(let y=42;y<=59;y++)for(let z=-7;z<=6;z++)for(let x=-10;x<=10;x++){const yy=y-50,top=y>56?1-(y-56)*.22:1,sx=7.6*top+(y<46?(46-y)*.45:0),r=Math.hypot(x/sx,(z+1.2)/(6.6*top));if(r>1||r<.78)continue;if(z>3&&Math.abs(x)<6&&y<56)continue;if(ph===3&&hx(x,y,z)%7===0)continue;put(hd,x,y,z,(y+40)%2?P.cloth[0]:P.cloth[1]);}
   for(let x=-6;x<=6;x++){put(hd,x,56,5,P.gold);put(hd,x,55,5,P.gd);}
   for(const sd of [-1,1])for(let y=36;y<=50;y++){const w=y<44?2.8:2;for(let x=0;x<=w;x++)for(let z=2;z<=4;z++)put(hd,sd*(7+x+(y<44?(44-y)*.25|0:0)),y,z,(y+40)%2?P.cloth[0]:P.cloth[1]);}
   for(let y=38;y<=50;y++)put(hd,0,y,-7-(y<44?1:0),(y+40)%2?P.cloth[0]:P.gold);
   for(let k=0;k<5;k++)put(hd,0,56+k,6-(k>2?1:0),k===4?P.eye:P.gold,k===4?1:0);put(hd,-1,58,6,P.gold);put(hd,1,58,6,P.gold);
   for(let y=53;y<=55;y++)for(let x=-1;x<=0;x++)put(hd,x,y,7,y===54?'#ffffff':P.eye,1);
   // sun disk behind the head, with rays
   for(let y=36;y<=68;y++)for(let x=-16;x<=16;x++){const r=Math.hypot(x,y-52),an=Math.atan2(y-52,x);if(ph===3&&an>.3&&an<1.25)continue;const ray=r>11.5&&r<15.5&&Math.abs(Math.sin(an*6))>.9;if(r>=9.6&&r<=11.4)put(dk,x,y,-9,Math.abs(r-10.5)<.45?P.disk:P.gd,Math.abs(r-10.5)<.45?1:0);else if(ray)put(dk,x,y,-9,r>14.5?'#ffffff':P.disk,1);}
   for(let k=0;k<12;k++){const an=k/12*6.283;put(dk,Math.round(Math.cos(an)*10.5),Math.round(52+Math.sin(an)*10.5),-10,P.tq,1);}
   // arms: muscular jointed arms, a different material each phase
   for(const [v,sd] of [[al,-1],[ar,1]]){const S0=[sd*11,40,0],E=[sd*21,31,1.5],W=[sd*20.5,22,3.5];
    const skin=(x,y,z)=>ph===1?(Math.sin(x*.7+y*.5+z*.6)>.6?P.s3:P.s1):ph===2?((Math.floor(x+y*.5+z)%3+3)%3?P.s1:P.s2):(Math.abs(Math.sin(x*.9+y*.37)+Math.sin(z*.8-y*.53+x*.2))<.16?P.fire:hx(x+40,y,z+40)%3?'#2a1212':'#3e1a14'),glo=(x,y,z)=>ph===3&&Math.abs(Math.sin(x*.9+y*.37)+Math.sin(z*.8-y*.53+x*.2))<.16?1:0;
    T2(v,[S0,E],u=>3.5-u*.6,(u,dx,dy,dz,q)=>{const X=S0[0]+(E[0]-S0[0])*u+dx,Y=S0[1]+(E[1]-S0[1])*u+dy,Z=S0[2]+(E[2]-S0[2])*u+dz;if(u>.38&&u<.55)return [q>.55?(ph===3?'#1a0a0a':P.gold):P.gd,ph===1&&q>.55?1:0];return [skin(X,Y,Z),glo(X,Y,Z)];});
    T2(v,[E,W],u=>2.8+u*.6,(u,dx,dy,dz,q)=>{const X=E[0]+(W[0]-E[0])*u+dx,Y=E[1]+(W[1]-E[1])*u+dy,Z=E[2]+(W[2]-E[2])*u+dz;if(u>.42){if(ph===2)return [q>.6?(Math.floor(Y)%2?P.tq:'#ffffff'):P.s2,q>.6?1:0];if(ph===3){const v=q>.6&&Math.abs(Math.sin(X*1.1+Y*.4)+Math.sin(Z*.9-Y*.7))<.22;return [v?P.fire:hx(Math.round(X)+40,Math.round(Y),Math.round(Z)+40)%3?'#1a0a0a':'#2a1212',v?1:0];}return [Math.abs(u-.45)<.05||Math.abs(u-.97)<.04?P.gold:Math.floor(Y)%2?P.lap:P.gold,0];}return [skin(X,Y,Z),glo(X,Y,Z)];});
    el(v,E[0],E[1],E[2],1.9,1.9,1.9,(x,y,z,q)=>[ph===3?P.fire:P.gold,1]);
    el(v,sd*20.5,17.5,4,4,3.3,4.4,(x,y,z,q)=>{if(y>=19&&q>.55)return [ph===3?'#1a0a0a':P.gold,ph===2?1:0];return [q>.78?(ph===3?'#2a1212':P.s2):skin(x,y,z),glo(x,y,z)];});
    for(let c=-1;c<=2;c++){const cx=sd*20.5+(c-.5)*2*sd;for(let k=0;k<4;k++)put(v,Math.round(cx),15.5-k,Math.round(7+k*.6),k>=2?(ph===3?P.fire:'#ffffff'):(ph===3?'#1a0a0a':'#f4ecd8'),k>=2?1:0);}
    if(ph===2){spike(v,sd*24,26,3,sd*1,.6,.2,6,1.4,[P.s2,P.tq,'#ffffff']);spike(v,sd*23.5,23,0,sd*1,.1,-.6,5,1.2,[P.s2,P.tq,'#ffffff']);spike(v,sd*22,32,-2,sd*.6,1,-.4,5,1.2,[P.s2,P.tq,'#ffffff']);for(const c of [-1,1])spike(v,sd*20.5+c*1.5,18,9,0,.3,1,3.5,1,[P.s2,P.tq,'#ffffff']);}
    if(ph===3){spike(v,sd*23,25,2,sd*1,.4,0,4.5,1.3,['#1a0a0a','#1a0a0a',P.fire]);spike(v,sd*22,29,0,sd*.8,.6,-.5,4,1.2,['#1a0a0a','#1a0a0a',P.fire]);}}
   // phase-specific crests: crystal shards (glass storm), flaming horns (red storm)
   if(ph===2){for(const [x,y,z,dx,dy,dz,l] of [[-5,58,-2,-.5,1,-.3,7],[5,58,-2,.5,1,-.3,7],[0,59,-3,0,1,-.4,9],[-8,54,-3,-1,.6,-.4,5],[8,54,-3,1,.6,-.4,5]])spike(hd,x,y,z,dx,dy,dz,l,1.5,[P.s2,P.tq,'#ffffff']);for(const sd of [-1,1]){spike(to,sd*12,43,-2,sd*.6,1,-.3,7,1.6,[P.s2,P.tq,'#ffffff']);spike(to,sd*15,41,-1,sd*1,.7,-.2,5,1.3,[P.s2,P.tq,'#ffffff']);}}
   if(ph===3){for(const sd of [-1,1]){let x=sd*6,y=57,z=-1;for(let k=0;k<12;k++){x+=sd*(k<5?1:.35);y+=k<5?.45:1;z+=-.2;const r=1.8-k*.12;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)if(a*a+b*b+c*c<=r*r+.3)put(hd,Math.round(x+a),Math.round(y+b),Math.round(z+c),k>8?'#ffffff':k>5?P.fire:k>2?P.eye:'#1a0a0a',k>2?1:0);}}
    for(const sd of [-1,1])for(let k=0;k<3;k++)spike(to,sd*(10+k*2.5),43-k,-1,sd*.5,1,-.4,4+k,1.3,['#1a0a0a',P.eye,P.fire]);}



   reg('djinn'+ph,model(['','Sirocco','Sirocco (glass storm)','Sirocco (red storm)'][ph],'djinn',64,[part('vortex',vx,[0,10,0],-1,{noise:0}),part('tor',to,[0,26,0],-1,{noise:.03}),part('disk',dk,[0,52,-9],1,{noise:0}),part('head',hd,[0,44,0],1,{noise:.02}),part('al',al,[-12,40,0],1,{noise:.02}),part('ar',ar,[12,40,0],1,{noise:.02})],{cat:'Bosses',info:'Boss of Windy Dunes',lights:[[0,52,8,P.eye,40,1],[0,52,-10,P.disk,60,1],[0,31,7,P.fire,36,0]]}));}
  {const bv=V(-2,-1,0,2,2,60);for(let z=0;z<=60;z++)for(let y=-1;y<=2;y++)for(let x=-2;x<=2;x++){const r=Math.hypot(x,y-.5);if(r>2.3)continue;put(bv,x,y,z,r<1.1?'#ffffff':r<1.8?'#fff0a0':'#ffb020',1);}reg('sbeam',model('sun beam','sbeam',4,[part('b',bv,[0,0,0],-1,{noise:0})]));}
  {const sv=V(-9,-1,-6,9,1,6);for(let z=-6;z<=6;z++)for(let x=-9;x<=9;x++){const o=(x/9)**2+((z+1)/6)**2<=1,i=(x/7.5)**2+((z+3.2)/5.2)**2<=1;if(o&&!i)put(sv,x,0,z,((x/9)**2+((z+1)/6)**2>.75)?'#ffffff':'#f4d8a0',1);}reg('scythe',model('wind scythe','fx',4,[part('s',sv,[0,0,0],-1,{noise:0})]));}
  {const ov=V(-4,0,-4,4,34,4);for(let y=0;y<30;y++){const r=y<3?3:y<5?2.5:Math.max(1,2.2-(y-5)*.04);for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){if(Math.abs(x)>r||Math.abs(z)>r)continue;const edge=Math.abs(x)>r-1||Math.abs(z)>r-1,glyph=edge&&y>6&&y<26&&(y%4===0&&(x+z)%2===0||(y%4===2&&x===0));put(ov,x,y,z,glyph?'#4ae8d8':y<3?'#c89a60':hx(x,y,z)%4?'#e8c890':'#dcb880',glyph?1:0);}}for(let y=30;y<34;y++){const r=33-y;for(let z=-r;z<=r;z++)for(let x=-r;x<=r;x++)put(ov,x,y,z,'#ffd34e',y===33?1:0);}
   reg('obel',model('Obelisk','obel',34,[part('o',ov,[0,0,0],-1,{noise:.03})],{cat:'Props',info:'Sirocco can topple these',lights:[[0,34,0,'#ffd34e',24,0]]}));}
  {const tv=V(-12,0,-12,12,18,12);for(let y=0;y<16;y++){const w=Math.round(11-y*.68);for(let z=-w;z<=w;z++)for(let x=-w;x<=w;x++){if(Math.abs(x)!==w&&Math.abs(z)!==w)continue;if(z===w&&Math.abs(x)<3&&y<8)continue;put(tv,x,y,z,(Math.abs(x)+40)%4<2?'#c84a3a':'#f4e4c4');}}for(let y=16;y<19;y++)put(tv,0,y,0,'#6a4a2a');put(tv,0,19,0,'#ffd34e',1);for(let z=8;z<=12;z++)for(let x=-3;x<=3;x++)put(tv,x,0,z,(x+z)%3?'#2a5ab8':'#ffd34e');
   reg('tent',model('Desert tent','prop',20,[part('t',tv,[0,0,0],-1,{noise:.03})],{cat:'Town'}));}
  {const mv=V(-1,-1,-1,1,1,1);put(mv,0,0,0,'#f4d08a',1);put(mv,1,0,0,'#e4b46c');put(mv,0,1,0,'#fff0c8',1);reg('sandmote',model('sand mote','fx',2,[part('m',mv,[0,0,0],-1,{noise:0})]));}
 }yield;
 {// ---------- animated mine flora ----------
  {const st=V(-4,0,-4,4,22,4),cap=V(-11,20,-11,11,30,11),sm=V(-9,0,-9,9,8,9);
   for(let y=0;y<22;y++){const r=y<3?3:2;for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dz*dz<=r*r+.5)put(st,dx+Math.round(Math.sin(y*.15)*.6),y,dz,y===14?'#f6ecd8':(dx+y)%4?'#d8ccb8':'#c4b8a2');}
   for(let dy=0;dy<=7;dy++){const rr=10-dy*dy*.17;for(let dz=-10;dz<=10;dz++)for(let dx=-10;dx<=10;dx++){const d=Math.hypot(dx,dz);if(d>rr+.4||(dy===0&&d<rr-1.2))continue;const spot=dy>0&&dy<6&&hx(dx,dy,dz)%9===0,rim=d>rr-1.1&&dy<2;put(cap,dx,21+dy,dz,spot?'#eafffa':rim?'#7affe8':dy>5?'#2ab8b0':'#1a8a8a',spot||rim?1:0);}}
   for(let dz=-9;dz<=9;dz++)for(let dx=-9;dx<=9;dx++){const d=Math.hypot(dx,dz);if(d<9&&d>2&&Math.round(Math.atan2(dz,dx)*6)%2===0)put(cap,dx,21,dz,'#bfeee0');}
   for(const [ox,oz,h,r,c] of [[6,3,4,2,'#9a6af0'],[-5,5,3,2,'#2a8ae0'],[3,-6,5,3,'#1a8a8a']]){for(let q=0;q<h;q++)put(sm,ox,q,oz,'#d8ccb8');for(let dy=0;dy<=1;dy++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dz*dz<=(r-dy)*(r-dy)+.5)put(sm,ox+dx,h+dy,oz+dz,dy?c:mix(c,'#ffffff',.4),1);}
   reg('gmush',model('Giant Glowshroom','gmush',32,[part('st',st,[0,0,0],-1,{noise:.04}),part('cap',cap,[0,21,0],'st',{noise:.02}),part('sm',sm,[0,0,0],-1)],{cat:'Props',lights:[[0,24,0,'#5affe0',80,0]]}));}
  {const parts=[];for(let f=0;f<5;f++){const fv=V(-2,0,-2,16,24,16),L=14+f%3*2;for(let q=0;q<=L;q++){const out=q*.8,up=q<L*.6?q*1.1:L*.66+(q-L*.6)*.3-(q-L*.6)**2*.18,py=Math.round(up),px=Math.round(out);put(fv,px,py,0,q<3?'#1e4a3a':'#2a7a5e');
     if(q>2&&q<L-1){const w=Math.max(1,Math.round(3-q*.12));for(let k=1;k<=w;k++){put(fv,px,py-Math.round(k*.3),k,(q+k)%5?'#3aa87e':'#5ad8a0',(q+k)%5?0:1);put(fv,px,py-Math.round(k*.3),-k,(q+k)%5?'#33966f':'#5ad8a0',(q+k)%5?0:1);}}}
    for(let k=0;k<5;k++){const a=k*1.2;put(fv,Math.round(L*.8+Math.cos(a)*1.5)-1,Math.round(L*.66+Math.sin(a)*1.5)-2,0,'#aaffdc',1);}parts.push(part('f'+f,fv,[0,0,0],-1,{noise:.03}));}
   reg('gfern',model('Glowfern','gfern',24,parts,{cat:'Props',lights:[[0,14,0,'#7affb0',55,0]]}));}
  {const r=V(-12,0,-12,12,34,12),bl=V(-12,0,-12,12,34,12);
   for(const [ox,oz,H,ph] of [[0,0,30,0],[-2,2,26,2.1],[2,-1,28,4.2]]){for(let y=0;y<=H;y++){const x=Math.round(ox+Math.sin(y*.3+ph)*1.6),z=Math.round(oz+Math.cos(y*.27+ph)*1.4);put(r,x,y,z,y%5===0?'#5e4632':'#3e3024');if(y%7===4){put(r,x+1,y,z,'#2a7a4a');put(r,x+2,y+1,z,'#3aa86a');}}}
   for(let b=0;b<5;b++){const a=b/5*6.283,L=7+b%3*2,ax=Math.cos(a),az=Math.sin(a);let ex=0,ey=0,ez=0;for(let q=0;q<=L;q++){ex=Math.round(ax*q);ez=Math.round(az*q);ey=Math.round(28+q*.5-(q/L)**2*7);put(r,ex,ey,ez,'#4a3626');}
    for(let k=1;k<=3;k++)put(r,ex,ey-k,ez,'#2e2418');const c=['#eaff9a','#9affd0','#c8ff6a'][b%3];put(bl,ex,ey-4,ez,c,1);put(bl,ex,ey-5,ez,c,1);put(bl,ex+1,ey-5,ez,c,1);put(bl,ex,ey-5,ez+1,c,1);put(bl,ex,ey-6,ez,'#ffffff',1);}
   reg('groot',model('Glowroot','groot',34,[part('r',r,[0,0,0],-1,{noise:.05}),part('b',bl,[0,24,0],'r',{noise:0})],{cat:'Props',lights:[[0,24,0,'#b8ff8a',70,0]]}));}
  {const cg=V(0,-30,0,0,-30,0);put(cg,0,-30,0,'#7ae8ff',1);reg('cglow2',model('crystal glow cyan','fx',1,[part('l',cg,[0,0,0],-1,{noise:0})],{lights:[[0,10,0,'#4ad8ff',80,0]]}));reg('cglow3',model('crystal glow pink','fx',1,[part('l',cg,[0,0,0],-1,{noise:0})],{lights:[[0,10,0,'#ff6ad8',75,0]]}));}
 }yield;
 {// ---------- Crystal Hollows creatures ----------
  const CC=['#7ae8ff','#c8a8ff','#ff9ee8'];
  const ell=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1){const c=f(x,y,z,q);if(c)put(v,x,y,z,c[0],c[1]||0);}}};
  // Shardling and Prism Shardback share one build: banded crystal shell, head with mandibles, six jointed legs,
  // a three-part tail and a separate curled ball for rolling. k scales the whole creature.
  const xt=(v,bx,by,bz,L,R0,dx,dy,dz,c3,gl=1)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;let ux=-dz,uy=0,uz=dx;if(Math.hypot(ux,uz)<.1){ux=1;uz=0;}const un=Math.hypot(ux,uy,uz);ux/=un;uz/=un;const wx=dy*uz,wy=dz*ux-dx*uz,wz=-dy*ux;
   for(let q=0;q<=L;q+=.5){const tq=q/L,r=tq<.65?R0:R0*Math.max(0,1-(tq-.65)/.35);for(let a=-R0;a<=R0;a+=.5)for(let b=-R0;b<=R0;b+=.5){if(Math.abs(a)+Math.abs(b)*.8>r+.2)continue;const edge=Math.abs(a)+Math.abs(b)*.8>r-.7;let c=tq<.25?c3[0]:tq<.8?c3[1]:c3[2];if(edge)c=a>0?mix(c,'#ffffff',.25):mix(c,'#000000',.22);put(v,Math.round(bx+dx*q+ux*a+wx*b),Math.round(by+dy*q+wy*b),Math.round(bz+dz*q+uz*a+wz*b),c,gl&&tq>.2?1:0);}}};
  const C3=k=>{const c=CC[(k%3+3)%3];return [mix(c,'#000000',.45),c,mix(c,'#ffffff',.55)];};
  const seg=(v,a,b,r,col)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])*2)+1;for(let i=0;i<=n;i++){const q=i/n,x=a[0]+(b[0]-a[0])*q,y=a[1]+(b[1]-a[1])*q,z=a[2]+(b[2]-a[2])*q;for(let dz=-r;dz<=r;dz+=.5)for(let dy=-r;dy<=r;dy+=.5)for(let dx=-r;dx<=r;dx+=.5)if(dx*dx+dy*dy+dz*dz<=r*r+.01)put(v,x+dx,y+dy,z+dz,typeof col==='function'?col(q):col);}};
  const SHELL=['#1e1c34','#2e2c58','#3a3870','#46467a'],SEAM=['#c8a8ff','#ffd34e','#7ae8ff'];
  const crawler=(k,big)=>{const P=[],K=v=>v*k;
   // shell: banded dome with glowing seams, crystal ridge along the spine, smaller crystals down the flanks
   const body=V(-Math.ceil(K(17)),0,-Math.ceil(K(15)),Math.ceil(K(17)),Math.ceil(K(30)),Math.ceil(K(14)));
   ell(body,0,K(8),0,K(10),K(6.6),K(12),(x,y,z,q)=>{const band=Math.round(z/k+40)%4===0,low=y<K(4);return[low?SHELL[0]:band?SEAM[(Math.round(x/k)+40)%3===0?1:0]:q>.78?SHELL[3]:hx(x+20,y+20,z+20)%5?SHELL[1]:SHELL[2],band&&!low?1:0];});
   ell(body,0,K(4.2),0,K(8.6),K(2.4),K(10.5),(x,y,z)=>[hx(x,y,z)%3?'#24223c':'#2a2848']);
   for(let i=0;i<7;i++){const z=K(-9.5+i*3.2),h=K(6+(i%2?3:6.5)-Math.abs(i-3)*.9);xt(body,0,K(13.4),z,h,Math.max(.5,K(1.5)),Math.sin(i*1.7)*.12,1,-.12,C3(i));for(const sd of [-1,1])xt(body,sd*K(6.2),K(11.5),z,K(3+(i%2)*2),Math.max(.5,K(.6)),sd*.9,.75,0,C3(i+1));}
   P.push(part('body',body,[0,K(8),0],-1,{noise:.04}));
   // head with glowing eyes, a crystal horn and plated brow
   const head=V(-Math.ceil(K(8)),0,Math.floor(K(8)),Math.ceil(K(8)),Math.ceil(K(20)),Math.ceil(K(24)));
   ell(head,0,K(7.2),K(14),K(5.8),K(4.4),K(4.6),(x,y,z,q)=>[y>K(9)&&q>.5?SHELL[3]:hx(x+9,y,z)%4?SHELL[1]:SHELL[2]]);
   ell(head,0,K(9.6),K(13),K(4.8),K(1.4),K(3.6),(x,y,z)=>[SHELL[3]]);
   for(const sd of [-1,1]){put(head,sd*K(2.8),K(8.4),K(18.2),'#ff6ad8',1);put(head,sd*K(3.4),K(8.4),K(17.8),'#ff9ee8',1);if(big){put(head,sd*K(2.8),K(9.2),K(18.2),'#ff6ad8',1);put(head,sd*K(2.8),K(8.4),K(18.8),'#ffffff',1);}}
   xt(head,0,K(11),K(15),K(8),Math.max(.5,K(1.1)),0,.65,.55,C3(2));
   P.push(part('head',head,[0,K(7),K(10.5)],'body',{noise:.03}));
   // mandibles
   const jaw=V(-Math.ceil(K(7)),0,Math.floor(K(14)),Math.ceil(K(7)),Math.ceil(K(8)),Math.ceil(K(25)));
   for(const sd of [-1,1]){seg(jaw,[sd*K(3.2),K(4.2),K(16.5)],[sd*K(3.6),K(3.6),K(20)],Math.max(.5,K(.9)),'#24223c');seg(jaw,[sd*K(3.6),K(3.6),K(20)],[sd*K(1.4),K(3.2),K(22.6)],Math.max(.5,K(.7)),q=>q>.6?'#e8e4ff':'#3a3870');}
   P.push(part('jaw',jaw,[0,K(4.2),K(16.5)],'head',{noise:0}));
   // six jointed legs: hip, bent knee, crystal claw
   let li=0;for(const zi of [K(7),0,K(-7)])for(const sd of [-1,1]){const lv=V(sd<0?-Math.ceil(K(17)):0,0,Math.floor(zi-K(4)),sd<0?0:Math.ceil(K(17)),Math.ceil(K(10)),Math.ceil(zi+K(4)));
    const hip=[sd*K(8.6),K(6.8),zi],knee=[sd*K(13),K(6.6),zi+K(.8)],foot=[sd*K(14.4),K(.4),zi+K(1.6)];
    seg(lv,hip,knee,Math.max(.5,K(1.15)),'#24223c');seg(lv,knee,foot,Math.max(.5,K(.95)),q=>q>.75?'#e8e4ff':'#2a2848');put(lv,knee[0],knee[1]+Math.max(1,K(1)),knee[2],CC[li%3],1);
    P.push(part('l'+li,lv,hip,'body',{noise:0}));li++;}
   // three-part tail: banded segments, the last one ends in a crystal club
   const tl=(z0,z1,r0,r1)=>{const v=V(-Math.ceil(K(9)),0,Math.floor(z1-K(9)),Math.ceil(K(9)),Math.ceil(K(16)),Math.ceil(z0+1));for(let z=z1;z<=z0;z+=.5){const q=(z0-z)/(z0-z1),r=r0+(r1-r0)*q;for(let y=-r;y<=r;y+=.5)for(let x=-r;x<=r;x+=.5)if(x*x+y*y<=r*r)put(v,x,K(7)+y,z,Math.round(z/k+40)%3===0?(y>r*.4?SEAM[0]:'#4a4880'):SHELL[1],Math.round(z/k+40)%3===0&&y>r*.4?1:0);}return v;};
   const t1=tl(K(-10.5),K(-17),K(3.6),K(3)),t2=tl(K(-17),K(-23),K(3),K(2.3)),t3=tl(K(-23),K(-27),K(2.3),K(2));
   ell(t3,0,K(7),K(-29),K(4),K(4),K(4),()=>[SHELL[2]]);for(let q=0;q<7;q++){const a=q/7*6.283;xt(t3,Math.cos(a)*K(3),K(7)+Math.sin(a)*K(3),K(-29),K(5),Math.max(.5,K(.6)),Math.cos(a),Math.sin(a),-.3,C3(q));}xt(t3,0,K(7),K(-32),K(5),Math.max(.5,K(1)),0,0,-1,C3(1));
   P.push(part('t1',t1,[0,K(7),K(-10.5)],'body',{noise:.03}),part('t2',t2,[0,K(7),K(-17)],'t1',{noise:.03}),part('t3',t3,[0,K(7),K(-23)],'t2',{noise:.03}));
   // rolled up: a banded crystal ball (bands wrap the rolling axis, crystals stud the seams)
   const R=K(10),ball=V(-Math.ceil(R+K(5)),0,-Math.ceil(R+K(5)),Math.ceil(R+K(5)),Math.ceil(2*R+K(6)),Math.ceil(R+K(5)));
   ell(ball,0,R,0,R,R,R*.96,(x,y,z,q)=>{const a=Math.atan2(y-R,z)+3.1416,band=Math.floor(a/6.2832*10),seam=Math.abs(a/6.2832*10-Math.round(a/6.2832*10))<.09;return[seam?SEAM[band%3]:Math.abs(x)>R*.82?SHELL[0]:band%2?SHELL[1]:SHELL[2],seam?1:0];});
   for(let q=0;q<10;q++){const a=q/10*6.2832;for(const sx of [-.45,.45])xt(ball,sx*R,R+Math.sin(a)*R*.9,Math.cos(a)*R*.9,K(4.5),Math.max(.5,K(.8)),sx*.5,Math.sin(a),Math.cos(a),C3(q));}
   P.push(part('ball',ball,[0,R,0],-1,{noise:.03}));
   return P;};
  const shP=crawler(.5,false);
  reg('shard',model('Shardling','shard',10,shP,{cat:'Enemies',info:'Burrows under the floor with only its crystal back showing, then bites from below',anims:['Move','Idle','Dig','Rear'],lights:[[0,8,0,'#c8a8ff',16,0]]}));
  const sbP=crawler(1,true);
  reg('shardback',model('Prism Shardback','shard',26,sbP,{cat:'Enemies',info:'Mini boss: an evolved Shardling. Its crystal back cuts through the ground when it burrows; it curls into a ball to roll',anims:['Move','Idle','Dig','Roll','Rear'],lights:[[0,18,0,'#ff6ad8',44,0],[0,7,-29,'#7ae8ff',24,11]]}));
  // Prismarch, the Geode Titan, in three moods
  const TP=[null,{cr:['#7ae8ff','#c8a8ff','#5ab8ff'],rk:['#3a3458','#2e2a48','#46406a'],eye:'#7ae8ff',gem:['#ffffff','#bff0ff','#7ae8ff']},
   {cr:['#ff9ee8','#ff6ad8','#c8a8ff'],rk:['#4a2a58','#3a2048','#5a3a6a'],eye:'#ff6ad8',gem:['#ffffff','#ffd0f4','#ff6ad8']},
   {cr:['#ffd0a0','#ff8a3c','#fff0c8'],rk:['#1e1628','#2a1e34','#140e1c'],eye:'#ffb03a',gem:['#ffffff','#fff0c8','#ff8a3c']}];
  const prism=(v,bx,by,bz,L,R0,dx,dy,dz,cols,gl=1)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;let ux=-dz,uy=0,uz=dx;if(Math.hypot(ux,uz)<.1){ux=1;uz=0;}const un=Math.hypot(ux,uy,uz);ux/=un;uy/=un;uz/=un;const wx=dy*uz-dz*uy,wy=dz*ux-dx*uz,wz=dx*uy-dy*ux;
   for(let q=0;q<=L;q+=.5){const tq=q/L,r=tq<.68?R0:R0*Math.max(0,1-(tq-.68)/.32);for(let a=-R0;a<=R0;a+=.5)for(let b=-R0;b<=R0;b+=.5){if(Math.abs(a)+Math.abs(b)*.8>r+.2)continue;const edge=Math.abs(a)+Math.abs(b)*.8>r-.7;let c=tq<.22?cols[0]:tq<.8?cols[1]:cols[2];if(edge)c=a>0?mix(c,'#ffffff',.25):mix(c,'#000000',.22);put(v,Math.round(bx+dx*q+ux*a+wx*b),Math.round(by+dy*q+uy*a+wy*b),Math.round(bz+dz*q+uz*a+wz*b),c,gl&&tq>.18?1:0);}}};
  for(let ph=1;ph<=3;ph++){const P=TP[ph],C3=k=>{const c=P.cr[k%3];return [mix(c,'#000000',.45),c,mix(c,'#ffffff',.55)];};
   const G2=[0,1,1.7,2.4][ph],GR=[0,1.5,2.1,2.7][ph],co=V(-42,-8,-36,42,72,34),hd=V(-26,30,-32,26,86,20),jw=V(-8,32,-4,8,41,11),gm=V(-5,19,4,5,29,14),aL=V(-44,16,-22,-2,62,22),aR=V(2,16,-22,44,62,22),aC=V(-14,14,4,14,36,24),fi=V(-12,-12,-14,12,12,12);
   const rock=(x,y,z,q)=>{const h=hx(x+40,y+40,z+40)%100,crk=Math.abs(Math.sin(x*.41+y*.27+z*.19)*Math.sin(y*.33-z*.37+x*.11))<.06&&q>.72,geo=Math.sin(x*.29+1)+Math.sin(y*.23+z*.31)+Math.sin(z*.27-x*.19)>(ph===1?2.05:1.85)&&q>.55;
    if(crk)return ph===3?[h<50?'#ff8a3c':'#ffd060',1]:['#120e1c',0];if(geo)return [P.cr[(x+y+z+300)%3],1];return [h<40?P.rk[0]:h<78?P.rk[1]:P.rk[2],0];};
   // torso, shoulders, neck, keel
   ell(co,0,24,0,15,12,10.5,rock);for(const sd of [-1,1])ell(co,sd*16,32,0,7.5,6.5,7,rock);ell(co,0,35,-1,6,4,6,rock);
   // the heart: a cracked-open geode in the chest, lined with crystal that points inward to the heart gem
   for(let z=0;z<=22;z++)for(let y=14;y<=34;y++)for(let x=-10;x<=10;x++){const d=Math.hypot(x,(y-24)*1.05,z-13.5);if(d<7.6)put(co,x,y,z,null);else if(d<8.6&&ix(co,x,y,z)>=0&&co.a[ix(co,x,y,z)])put(co,x,y,z,(x+y+z)%4===0?'#ffffff':P.cr[(x*3+y+z+90)%3],1);}
   for(let i=0;i<14;i++){const a=i/14*6.283,rr=7.4,bx=Math.cos(a)*rr*.82,by=24+Math.sin(a)*rr*.8,bz=7+Math.abs(Math.sin(a*2))*1.2;prism(co,Math.round(bx),Math.round(by),Math.round(bz),3+(i%3),1,-Math.cos(a),-Math.sin(a),.7,C3(i));}
   for(let i=0;i<10;i++){const a=i/10*6.283+.3;prism(co,Math.round(Math.cos(a)*9.4),Math.round(24+Math.sin(a)*9),9,2+(i%2)*2,1,Math.cos(a)*.4,Math.sin(a)*.4,1,[P.rk[0],P.rk[1],P.rk[2]],0);}
   for(let i=0;i<5;i++){const a=i/5*6.283;prism(co,Math.round(Math.cos(a)*5),13,Math.round(Math.sin(a)*4),10+(i%2)*4,1.5,Math.cos(a)*.5,-1,Math.sin(a)*.4,C3(i));}prism(co,0,13,0,16,2,0,-1,0,C3(1));
   // back ridge of crystals
   {const n=[0,6,8,11][ph];for(let i=0;i<n;i++){const u=i/(n-1),x=Math.round(-11+u*22),y=26+(i%2)*4+Math.round(4-Math.abs(u-.5)*7);prism(co,x,y,-8,Math.round((9+(Math.abs(u-.5)<.2?7:2))*G2),GR,x*.05,1,-.9,C3(i));}}
   // extra growth with each phase; phase 3 floating debris look via deeper cracks
   {const n=[0,3,14,30][ph];for(let i=0;i<n;i++){let a=hx(i,ph,7)%628/100;if(Math.sin(a)>.55&&Math.abs(Math.cos(a))<.6)a+=PI;const y=14+hx(i,ph,8)%20;prism(co,Math.round(Math.cos(a)*12.5),y,Math.round(Math.sin(a)*8.5),Math.round((4+hx(i,ph,9)%5)*G2),ph===1?1:GR*.8,Math.cos(a),.45,Math.sin(a),C3(i));}}
   // heroic head: square jaw, strong brow, glowing eyes, crystal-coated helmet with crest and swept horns
   ell(hd,0,43,1,7.5,8,8,(x,y,z,q)=>{if(z>4&&y>=43&&y<=45&&Math.abs(x)>=1&&Math.abs(x)<=5)return[y===44&&Math.abs(x)>=2&&Math.abs(x)<=4?'#ffffff':P.eye,1];if(z>5&&y===46&&Math.abs(x)<7)return[P.rk[2],0];if(z>6&&x===0&&y>=40&&y<=43)return[P.rk[2],0];return rock(x,y,z,q);});
   for(let z=-9;z<=10;z++)for(let y=43;y<=54;y++)for(let x=-11;x<=11;x++){const d=Math.hypot(x,(y-44)*1.05,z-.5);if(d<8.4||d>10||(z>6&&y<47))continue;const f=(((x+30)>>1)+((y)>>1)+((z+30)>>1))%3,edge=d>9.5;put(hd,x,y,z,edge?mix(P.cr[f],'#000000',.35):(x+y+z)%5===0?mix(P.cr[f],'#ffffff',.5):P.cr[f],edge?0:1);}
   for(let x=-9;x<=9;x++)for(let z=6;z<=9;z++){const y=47;if(Math.hypot(x,z-.5)>10.2)continue;put(hd,x,y,z,'#ffd34e',Math.abs(x)<2?1:0);}
   for(const sd of [-1,1])for(let y=36;y<=45;y++)for(let z=-3;z<=6;z++){const x=sd*(8+(y<40?0:1));if(z>6-(45-y)*.2)continue;put(hd,x,y,z,(y+z)%4===0?mix(P.cr[(y+40)%3],'#ffffff',.4):P.cr[(y+z+40)%3],1);put(hd,x+sd,y,z,mix(P.cr[0],'#000000',.35));}
   for(let k=0;k<8;k++)prism(hd,0,52-Math.abs(k-2)*.4,8-k*2.2,Math.round((k<3?9+k*2:15-k)*(.75+G2*.3)),GR,0,1,-.25-k*.06,C3(k));
   if(ph>=2)for(let k=0;k<(ph===3?8:4);k++){const sd=k%2?1:-1,j=k>>1;prism(hd,sd*(5+j*1.5),50-j,-2-j*2,Math.round((6+j)*G2*.8),GR*.8,sd*.5,1,-.5,C3(k));}
   for(const sd of [-1,1]){prism(hd,sd*9,49,1,Math.round(14*(.8+G2*.25)),GR,sd*.55,.5,-.85,C3(sd+1));prism(hd,sd*9,46,3,Math.round(7*(.8+G2*.25)),1,sd*.8,.2,-.6,C3(sd+2));}
   // jaw with crystal teeth
   for(let z=-3;z<=8;z++)for(let y=33;y<=38;y++)for(let x=-7;x<=7;x++){const w=6.2-Math.max(0,z-3)*.45-(38-y)*.35;if(Math.abs(x)>w||z>8-(38-y)*.6)continue;const top=y===38&&z>3&&z>=6-(Math.abs(x)>2?1:0);put(jw,x,y,z,top?((x+20)%2?P.cr[0]:'#ffffff'):(hx(x+9,y,z+9)%3?P.rk[0]:P.rk[1]),top?1:0);}
   for(let x=-4;x<=4;x+=2)put(hd,x,39,7-(Math.abs(x)>2?1:0),'#ffffff',1);
   // gem: layered octahedron
   for(let z=-5;z<=5;z++)for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){const q=Math.abs(x)+Math.abs(y)*1.15+Math.abs(z)*.9;if(q<=4.6)put(gm,x,24+y,9+z,q<1.6?P.gem[0]:q<3.2?P.gem[1]:P.gem[2],1);}
   // armour: shoulder pauldrons and chest plate of living crystal
   for(const [v,sd] of [[aL,-1],[aR,1]]){const cx=sd*16;for(let z=-10;z<=10;z++)for(let y=28;y<=44;y++)for(let x=cx-11;x<=cx+11;x++){const d=Math.hypot(x-cx,(y-32)*1.1,z);if(d<8.3||d>10.2||y<29)continue;const f=((x+z*2+y+90)>>1)%3,band=Math.abs(z)%5===0;put(v,x,y,z,band?mix(P.cr[f],'#ffffff',.4):d>9.6?mix(P.cr[f],'#000000',.35):P.cr[f],band||d<9.4?1:0);}
    {const n=[0,3,5,8][ph];for(let k=0;k<n;k++){const u=n>1?k/(n-1):.5;prism(v,cx+sd*(6+u*2),39-u*7,-6+u*12,Math.round((6+k%3)*G2),ph===1?1:GR*.8,sd,.9-u*.3,(u-.5)*.8,C3(k+1));}}}
   {const n=[0,7,9,12][ph];for(let i=0;i<n;i++){const a=i/n*6.283+.2;prism(aC,Math.round(Math.cos(a)*8.6),Math.round(24+Math.sin(a)*8.4),9,Math.round((4+(i%3)*1.5)*(.7+G2*.3)),ph===1?1:1.5,Math.cos(a)*.75,Math.sin(a)*.75,.6,C3(i));}}
   // fist: rock knuckles, crystal studs, cuff ring
   ell(fi,0,0,0,9,8,9,(x,y,z,q)=>{if(z>6&&y>0&&Math.abs(x)<8&&(x+8)%4<2)return[(x+8>>2)%2?P.cr[0]:'#ffffff',1];const h=hx(x+20,y+20,z+20)%100;return[h<10?P.cr[h%3]:h<55?P.rk[0]:P.rk[1],h<10?1:0];});
   for(let a=0;a<24;a++){const an=a/24*6.283;put(fi,Math.round(Math.cos(an)*7),Math.round(Math.sin(an)*7),-9,P.cr[a%3],1);put(fi,Math.round(Math.cos(an)*6),Math.round(Math.sin(an)*6),-10,mix(P.cr[a%3],'#000000',.3),1);}
   for(let k=0;k<4;k++)prism(fi,-4+k*2.5,6,2,4+k%2*2,.5,0,1,.4,C3(k));
   reg('titan'+ph,model(['','Prismarch','Prismarch (awakened)','Prismarch (molten)'][ph],'titan',62,[part('core',co,[0,24,0],-1,{noise:.04}),part('head',hd,[0,38,0],0,{noise:.04}),part('jaw',jw,[0,38,-2],1,{noise:.04}),part('gem',gm,[0,24,9],0,{noise:0}),part('aL',aL,[-16,32,0],0,{noise:.02}),part('aR',aR,[16,32,0],0,{noise:.02}),part('aC',aC,[0,24,10],0,{noise:.02})],{cat:'Bosses',info:'Boss of Crystal Hollows',lights:[[0,24,12,P.gem[2],120,3],[0,45,9,P.eye,40,1]]}));
   reg('tfist'+ph,model('Titan fist','tfist',22,[part('f',fi,[0,0,0],-1,{noise:.04})],{lights:[[0,0,7,P.cr[0],34,0]]}));}
  {const dv=V(-5,-5,-5,5,5,5);ell(dv,0,0,0,4.5,4,4.5,(x,y,z,q)=>{const h=hx(x+9,y+9,z+9)%100;return Math.abs(Math.sin(x*.9+y*.7+z*.5))<.15&&q>.5?[h<50?'#ff8a3c':'#ffd060',1]:[h<50?'#1e1628':'#2a1e34',0];});reg('cdeb',model('molten debris','fx',8,[part('d',dv,[0,0,0],-1,{noise:.05})]));}
  {const tv=V(-2,-2,-8,2,2,8);for(let z=-7;z<=7;z++){const r=z<-3?0:z>4?Math.max(0,1-(z-4)*.5):1;for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){if(Math.abs(x)+Math.abs(y)>r+.2)continue;put(tv,x,y,z,z<-3?'#5ac8ff':x===0&&y===0?'#ffffff':z>2?'#e8fcff':'#9ae8ff',1);}}for(let z=-8;z<=-4;z++)put(tv,0,0,z,z<-6?'#2a8ac8':'#5ac8ff',1);reg('tshard',model('tornado shard','fx',8,[part('t',tv,[0,0,0],-1,{noise:0})]));}
  // attack props: pillar, boulder, falling crystal, beam, orbiting shards, telegraphs, spikes, key, shard bolt
  const pl=V(-8,0,-8,8,26,8);{// a cluster of faceted crystal columns on a rock foot: tall centre spire, leaning side crystals
   const col=(bx,bz,L,R,lx,lz,c0)=>{for(let y=0;y<=L;y+=.5){const tq=y/L,r=tq<.78?R:R*Math.max(0,1-(tq-.78)/.22);for(let a=-R;a<=R;a+=.5)for(let b=-R;b<=R;b+=.5){const hex=Math.max(Math.abs(a)*.87+Math.abs(b)*.5,Math.abs(b));if(hex>r+.1)continue;const face=Math.floor((Math.atan2(b,a)+PI)/(PI/3)),edge=hex>r-.6,c=CC[(c0+face)%3];put(pl,bx+a+lx*y,y,bz+b+lz*y,tq>.9?'#ffffff':edge?(face%2?mix(c,'#ffffff',.35):mix(c,'#1a1030',.45)):(face%3===0?mix(c,'#1a1030',.3):face%3===1?mix(c,'#4a2a8a',.25):c),edge&&face%2||tq>.9?1:0);}}};
   ell(pl,0,1,0,6.5,2.2,6.5,(x,y,z)=>{const h=hx(x+9,y,z+9)%100;return[h<45?'#33335a':h<85?'#2a2a4a':'#4a4a70',0];});
   col(0,0,24,2.6,0,0,0);col(-3,2,15,1.8,-.12,.06,1);col(3,1,17,1.7,.11,.04,2);col(1,-3,13,1.6,.04,-.13,1);col(-2,-2,10,1.3,-.1,-.1,2);col(3.5,-2,8,1.1,.16,-.08,0);}
  reg('cpil',model('crystal pillar','prop',24,[part('p',pl,[0,12,0],-1,{noise:.02})]));
  const bo=V(-8,-8,-8,8,8,8);ell(bo,0,0,0,7,6,7,(x,y,z)=>{const h=hx(x,y,z)%100;return[h<14?CC[h%3]:h<60?'#33335a':'#2a2a4a',h<14?1:0];});reg('cboul',model('crystal boulder','prop',16,[part('b',bo,[0,0,0],-1,{noise:.04})]));
  const cf=V(-3,0,-3,3,14,3);for(let y=0;y<14;y++){const w=y<3?0:y<7?1:2;for(let z=-w;z<=w;z++)for(let x=-w;x<=w;x++)put(cf,x,y,z,y<2?'#ffffff':CC[(x+z+y)%3],1);}reg('cfall',model('falling crystal','fx',14,[part('c',cf,[0,0,0],-1,{noise:0})]));
  const bm=V(-3,-3,0,3,3,100);for(let z=0;z<=100;z++)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const r=Math.abs(x)+Math.abs(y);if(r>3)continue;put(bm,x,y,z,r<=1?'#ffffff':['#ff6ad8','#ffd34e','#7ae8ff','#8aff6a','#c8a8ff'][(z>>2)%5],1);}reg('pbeam',model('prism beam','pbeam',6,[part('b',bm,[0,0,0],-1,{noise:0})]));
  const cs=V(-2,-4,-2,2,4,2);for(let y=-3;y<=3;y++){const w=Math.abs(y)<2?1:0;for(let z=-w;z<=w;z++)for(let x=-w;x<=w;x++)put(cs,x,y,z,CC[(y+3)%3],1);}reg('cshard',model('orbiting shard','fx',8,[part('c',cs,[0,0,0],-1,{noise:0})]));
  const cm=V(-18,0,-18,18,1,18);for(let a=0;a<120;a++){const an=a/120*6.283;put(cm,Math.cos(an)*16,0,Math.sin(an)*16,a%8<4?'#7ae8ff':'#ffffff',1);}for(let k=0;k<6;k++){const an=k/6*6.283;for(let q=0;q<10;q++)put(cm,Math.cos(an)*q,0,Math.sin(an)*q,'#c8a8ff',1);}reg('cmark',model('cmark','fx',1,[part('m',cm,[0,0,0],-1,{noise:0})]));
  const sp=V(-10,0,-10,10,16,10);for(let k=0;k<11;k++){const an=k*2.4,r=k?2+k%4*2:0,x=Math.round(Math.cos(an)*r),z=Math.round(Math.sin(an)*r),hh=7+hx(k,5)%8;for(let y=0;y<hh;y++){const w=y<hh*.5?1:0;box(sp,x-w,y,z-w,x+w,y,z+w,y>hh-2?'#ffffff':CC[(k+y)%3],1);}}reg('cspk',model('crystal spikes','fx',16,[part('s',sp,[0,0,0],-1,{noise:0})]));
  const ky=V(-5,-1,-2,5,16,2);{// open ring bow with three lobes (the hole is empty), a collar with a gem, a ridged shaft, a notched bit
   const G1='#ffd34e',G2='#c89a20',G3='#fff0a0';for(let a=0;a<48;a++){const an=a/48*6.283;for(const rr of [2.4,3.1])put(ky,Math.cos(an)*rr,11.5+Math.sin(an)*rr,0,rr>3?G2:G1,1);}
   for(const an of [0,2.094,4.189]){const cx=Math.sin(an)*3.6,cy=11.5+Math.cos(an)*3.6;for(let a=0;a<20;a++){const b=a/20*6.283;put(ky,cx+Math.cos(b)*1.2,cy+Math.sin(b)*1.2,0,G1,1);}}
   for(let a=0;a<12;a++){const an=a/12*6.283;put(ky,Math.cos(an)*2.7,11.5+Math.sin(an)*2.7,1,G3,1);put(ky,Math.cos(an)*2.7,11.5+Math.sin(an)*2.7,-1,G2,1);}
   box(ky,-1,7,-1,1,8,1,G2,1);put(ky,0,7.5,1.4,'#ff3a5a',1);put(ky,0,7.5,-1.4,'#ff3a5a',1);
   for(let y=0;y<=6;y++){put(ky,0,y,0,y%2?G1:G3,1);if(y===5||y===2){put(ky,-1,y,0,G2,1);put(ky,1,y,0,G2,1);}}
   for(const [y,L] of [[0,3],[1,1],[2,2]])for(let x=1;x<=L;x++)put(ky,x,y,0,G1,1);put(ky,3,1,0,null);put(ky,1,0,0,G1,1);}reg('p_key',model('Chest key','prop',14,[part('k',ky,[0,7,0],-1,{noise:0})],{cat:'Relics',info:'Opens one epic chest',lights:[[0,8,0,'#ffd34e',24,0]]}));
  const sbo=V(-2,-2,-4,2,2,4);for(let z=-4;z<=4;z++){const w=Math.abs(z)<2?1:0;for(let y=-w;y<=w;y++)for(let x=-w;x<=w;x++)put(sbo,x,y,z,z>2?'#ffffff':CC[(z+4)%3],1);}reg('shardp',model('shard bolt','fx',4,[part('s',sbo,[0,0,0],-1,{noise:0})]));
  const cg=V(0,-30,0,0,-30,0);put(cg,0,-30,0,'#7ae8ff',1);reg('cglow',model('crystal glow','fx',1,[part('l',cg,[0,0,0],-1,{noise:0})],{lights:[[0,10,0,'#9a8aff',80,0]]}));}yield;
 {// ---------- chest tiers ----------
  function chestTier(tier,hide){const cb=V(-8,0,-7,8,16,8),cl=V(-8,0,-7,8,16,8);
   const W=tier==='boss'?6:5,D=tier==='boss'?5:4,Hb=tier==='boss'?6:5;
   const body=tier==='rare'?['#6a4a2a','#5a3a1e']:tier==='epic'?['#b8282a','#8a1a1e']:tier==='boss'?['#4a2a78','#3a1e60']:['#a8743f','#8a5a2a'],fr=tier==='rare'?'#a8b0c0':tier==='common'?'#5a3a1a':'#ffd34e',fr2=tier==='rare'?'#6a7280':'#c89a20';
   box(cb,-W,0,-D,W-1,Hb,D-1,(x,y,z)=>{const edge=(x===-W||x===W-1)+(z===-D||z===D-1)+(y===0||y===Hb)>=2,band=tier!=='common'&&(x===-W+2||x===W-3),riv=tier==='rare'&&edge&&(x+y+z)%3===0;return riv?'#e8ecf4':edge?fr:band?fr2:hx(x,y,z)%4?body[0]:body[1];});
   if(tier==='boss'){for(let z=-D;z<=D-1;z++){const hh=Math.round(2+2.6*Math.sqrt(Math.max(0,1-((z+.5)/(D+.2))**2)));for(let x=-W;x<=W-1;x++)for(let y=Hb+1;y<=Hb+hh;y++){const top=y===Hb+hh,end=x===-W||x===W-1,band=x===-W+2||x===W-3||x===-1||x===0,fil=top&&(x+z+40)%3===0;put(cl,x,y,z,end&&top||band&&top?fr:end?fr2:band?fr2:fil?'#c8a8ff':top?'#5a3a90':body[0],band&&top||fil?1:0);}}
    for(const [x,z] of [[-W,-D],[W-1,-D],[-W,D-1],[W-1,D-1]]){box(cb,x,0,z,x,1,z,fr);put(cb,x+(x<0?-1:1),0,z+(z<0?-1:1),fr2);}
    for(const x of [-W-1,W]){for(let a=0;a<12;a++){const an=a/12*6.283;put(cb,x,Hb-2+Math.sin(an)*1.3,Math.cos(an)*1.3-.5,fr);}}
    box(cb,-2,Hb-3,D,1,Hb,D,fr,1);put(cb,-1,Hb-2,D+1,'#ff6ad8',1);put(cb,0,Hb-2,D+1,'#ff6ad8',1);put(cb,-1,Hb-1,D+1,'#ffd0f8',1);
    for(let y=1;y<Hb;y++)for(const x of [-W+1,W-2])if(y%2)put(cb,x,y,D,'#c8a8ff',1);}
   else box(cl,-W,Hb+1,-D,W-1,Hb+3,D-1,(x,y,z)=>{const edge=(x===-W||x===W-1)+(z===-D||z===D-1)+(y===Hb+3)>=2,band=tier!=='common'&&(x===-W+2||x===W-3);return edge?fr:band?fr2:y===Hb+3?mix(body[0],'#ffffff',.15):body[0];});
   box(cb,-1,Hb-2,D,0,Hb,D,tier==='rare'?'#e8ecf4':'#ffd34e');put(cb,-1,Hb-1,D,'#1a1014');
   if(tier==='epic'||tier==='boss'){box(cb,-1,Hb-2,D,0,Hb,D,'#ffd34e',1);put(cb,-1,Hb-1,D,tier==='boss'?'#c8a8ff':'#ff3a3a',1);}
   if(tier==='boss'){for(const [x,y] of [[-3,Hb+7],[0,Hb+8],[3,Hb+7]])box(cl,x-1,Hb+5,-1,x,y,0,'#ffd34e',1);put(cl,-1,Hb+9,0,'#ff6ad8',1);put(cl,-4,Hb+8,0,'#7ae8ff',1);put(cl,2,Hb+8,0,'#7ae8ff',1);box(cl,-5,Hb+5,-1,4,Hb+5,0,'#c89a20',1);}
   const hd=V(-11,0,-10,11,20,10),hdT=V(-11,0,-10,11,20,10),ph=(v,x,y,z,c,g)=>put(y>=Hb+1&&x>=-W-1&&x<=W&&z>=-D-1&&z<=D?hdT:hd,x,y,z,c,g);
   if(hide==='moss'){for(let z=-D-1;z<=D;z++)for(let x=-W-1;x<=W;x++)if(hx(x,z,3)%4)ph(hd,x,Hb+4,z,hx(x,z,4)%3?'#5cbf4a':'#3f8a3a');for(let i=0;i<14;i++){const x=hx(i,1)%(W*2+2)-W-1,z=(i%2?D:-D-1),L=2+hx(i,2)%5;for(let k=0;k<L;k++)ph(hd,x,Hb+3-k,z,'#4fa844');}for(const [x,z] of [[-3,1],[2,-2],[4,2]]){ph(hd,x,Hb+5,z,'#ff9ec4');}}
   const xc=(v,bx,by,bz,L,R0,dx,dy,dz,c)=>{const n=Math.hypot(dx,dy,dz);dx/=n;dy/=n;dz/=n;for(let q=0;q<=L;q+=.5){const tq=q/L,rr=tq<.65?R0:R0*Math.max(0,1-(tq-.65)/.35);for(let a2=-R0;a2<=R0;a2+=.5)for(let b2=-R0;b2<=R0;b2+=.5){if(Math.abs(a2)+Math.abs(b2)>rr+.2)continue;const ed=Math.abs(a2)+Math.abs(b2)>rr-.6;put(v,bx+dx*q+a2*(1-Math.abs(dx)),by+dy*q+b2*(Math.abs(dx)>.5?1:0),bz+dz*q+b2*(1-Math.abs(dz))*(Math.abs(dx)>.5?0:1),tq>.82?'#ffffff':ed?(a2>0?mix(c,'#ffffff',.35):mix(c,'#141030',.4)):c,1);}}};
   if(hide==='crystal'){// half-sunk in a geode: a rock foot, crystal clusters from the rock and from the lid corners
    for(let z=-D-3;z<=D+2;z++)for(let x=-W-3;x<=W+2;x++){const out=x<-W||x>W-1||z<-D||z>D-1;if(!out)continue;const d=Math.max(x<-W?-W-x:x>W-1?x-W+1:0,z<-D?-D-z:z>D-1?z-D+1:0),h2=3.2-d*.9+(hx(x,z,2)%3)*.4;for(let y=0;y<h2;y++)put(hd,x,y,z,hx(x,y,z)%3?'#33335a':'#2a2a4a');}
    const XC=['#3a8ae8','#7a4ae8','#e84ab8','#3ac8e8'];for(const [x,z,sx,sz] of [[-W-1,-D-1,-1,-1],[W,-D-1,1,-1],[-W-1,D,-1,1],[W,D,1,1]]){for(let k=0;k<3;k++)xtalV(hd,x,1,z,6+k*2+(hx(x,k)%3),.9+(k===1?.4:0),sx*(.5+k*.25),1.4-k*.2,sz*(.7-k*.2),XC[(k+x+40)%4]);}
    for(const [x,z,sx,sz] of [[-W+1,-D+1,-1,-1],[W-2,D-2,1,1],[W-2,-D+1,1,-1]])for(let k=0;k<2;k++)xtalV(hdT,x,Hb+3,z,4+k*2,1.1,sx*.4,1.3,sz*(.3+k*.3),XC[(k+z+40)%4]);
    put(hd,-W-2,3,0,'#7ae8ff',1);put(hd,W+1,2,1,'#ff7ad8',1);}
   if(hide==='mush'){// toadstools growing out of the lid: stems with gills under domed spotted caps; small ones at the feet; mossy rim
    const tst=(v,x,y0,z,hh,R,c,c2)=>{for(let k=0;k<hh;k++)for(const [a2,b2] of [[0,0],[1,0],[0,1],[1,1]])if(R>1.5||a2+b2===0)put(v,x+a2-.5,y0+k,z+b2-.5,k%3?'#efe4cf':'#e0d4b8');
     for(let y=0;y<=Math.ceil(R*.7);y++){const rr=R*Math.sqrt(1-(y/(R*.75+.01))**2);for(let a2=-R;a2<=R;a2++)for(let b2=-R;b2<=R;b2++){const d=Math.hypot(a2,b2);if(d>rr+.3)continue;const spot=hx(a2+x,y,b2+z)%5===0&&y>0;put(v,x+a2,y0+hh+y,z+b2,y===0?(d<rr-1?'#f4e8d0':c2):spot?'#fff4e8':c,spot||y===0?0:1);}}};
    tst(hdT,-2,Hb+4,0,4,3.2,'#b06bff','#7a3ac8');tst(hdT,3,Hb+4,-1,2,2.2,'#5ff0ff','#2aa8b8');tst(hdT,0,Hb+4,2,1,1.4,'#ff6a4a','#c83a2a');
    for(const [x,z,c] of [[-W-1,D,'#b06bff'],[W,D-1,'#ff6a4a'],[W,-D-1,'#5ff0ff'],[-W-1,-D,'#ff6a4a']])tst(hd,x,0,z,2,1.2,c,mix(c,'#000000',.3));
    for(let x=-W;x<=W-1;x++)for(const z of [-D,D-1])if(hx(x,z,5)%2){ph(hd,x,Hb+3,z,'#4fa844');if(hx(x,z,6)%3===0)ph(hd,x,Hb+2,z+(z<0?-1:1),'#3f8a3a');}}
   if(hide==='frost'){for(let z=-D;z<=D-1;z++)for(let x=-W;x<=W-1;x++){const h=1+hx(x,z,2)%2+(Math.abs(x)<W-2&&Math.abs(z)<D-2?1:0);for(let y=0;y<h;y++)ph(hdT,x,Hb+2+y,z,y===h-1?'#ffffff':'#dce8f6');}
    for(let x=-W;x<=W-1;x++)for(const z of [-D,D-1])if(hx(x,z,8)%2){const L=1+hx(x,z,9)%3;for(let k=0;k<L;k++)ph(hd,x,Hb-1-k,z+(z<0?-1:1),k===L-1?'#ffffff':'#9adcfc');}
    for(const [x,z] of [[-W-1,D-1],[W,-D]])for(let k=0;k<5;k++)ph(hd,x,k,z,k>3?'#e8fbff':'#7ac8f4');}
   if(hide==='sand'){for(let z=-D-2;z<=D+1;z++)for(let x=-W-2;x<=W+1;x++){const h=Math.max(0,4-Math.abs(x)*.35-Math.abs(z)*.3+hx(x,z,1)%2);for(let y=0;y<h;y++)ph(hd,x,Hb+3-y+((Math.abs(x)>W||Math.abs(z)>D)?-Hb+y*2:0),z,hx(x,y,z)%3?'#e8c872':'#d8b45a');}}
   return model({common:'Chest',rare:'Rare chest',epic:'Epic chest',boss:'Boss chest'}[tier],'chest',14,[part('base',cb,[0,0,0]),part('lid',cl,[0,Hb+1,-D],'base'),part('hide',hd,[0,0,0],0,{noise:.04}),part('hideT',hdT,[0,Hb+1,-D],'lid',{noise:.04})],{cat:'Blocks',info:{common:'Opens in 1 second',rare:'Steel-framed. Opens in 3 seconds',epic:'Needs a key. Opens in 5 seconds',boss:'Only after the last land of a road'}[tier]});}
  reg('chest_rare',chestTier('rare'));for(const h of ['moss','crystal','mush','sand','frost'])reg('chest_epic_'+h,chestTier('epic',h));reg('chest_boss',chestTier('boss'));}yield;
 {const fv=V(-2,-2,-2,2,2,2);box(fv,-1,-1,-1,0,0,0,'#f4ff9a',1);put(fv,-1,1,-1,'#c8ff5a',1);put(fv,1,-1,0,'#c8ff5a',1);put(fv,-2,-1,0,'#a8e04a',1);reg('ffly',model('firefly','fx',1,[part('f',fv,[0,0,0],-1,{noise:0})]));reg('fflyL',model('firefly','fx',1,[part('f',fv,[0,0,0],-1,{noise:0})],{lights:[[0,0,0,'#d8ff5a',26,0]]}));
  const fb=V(-3,-2,-2,3,4,7),ab=V(-2,-2,-8,2,2,0),wl=V(-6,1,-4,0,3,3),wr=V(0,1,-4,6,3,3);
  box(fb,-1,0,0,1,1,2,'#2a2028');box(fb,-1,1,2,1,2,3,'#e0602a');put(fb,0,2,3,'#ff8a4a');box(fb,-1,0,3,1,1,4,'#1a1418');put(fb,-1,1,4,'#f4ecd8');put(fb,1,1,4,'#f4ecd8');
  for(const sd of [-1,1]){put(fb,sd,2,5,'#1a1418');put(fb,sd*2,3,6,'#1a1418');put(fb,sd*2,-1,1,'#1a1418');put(fb,sd*2,-1,3,'#1a1418');}
  box(ab,-1,-1,-6,1,1,-1,(X,Y,Z)=>Z>=-2?'#3a3030':Z===-6?'#fbffd0':'#e8ff6a',1);put(ab,0,0,-7,'#fbffd0',1);
  for(let z=-1;z<=2;z++){put(wl,-1,2,z,'#3a3036');put(wl,-2,2,z,z===-1?'#e0a050':'#3a3036');put(wr,1,2,z,'#3a3036');put(wr,2,2,z,z===-1?'#e0a050':'#3a3036');}
  for(let z=-2;z<=1;z++)for(let x=3;x<=5;x++){if(x===5&&(z===-2||z===1))continue;put(wl,-x,2,z,'#cfe0ee');put(wr,x,2,z,'#cfe0ee');}
  reg('firefly',model('Firefly','firefly',6,[part('body',fb,[0,0,0],-1,{noise:.03}),part('ab',ab,[0,0,0],0,{noise:0}),part('wl',wl,[-1,2,1],0,{noise:0}),part('wr',wr,[1,2,1],0,{noise:0})],{cat:'Enemies',info:'Harmless cave critter. Its behind glows.',lights:[[0,0,-3,'#d8ff5a',80,1]]}));}yield;
 {const hd=V(-14,-4,-8,14,26,30),jw=V(-10,-12,-2,10,5,27),fL=V(-20,0,-4,-6,18,10),fR=V(6,0,-4,20,18,10);
  const sc=(X,Y,Z)=>{const h=hx(X+30,Y+30,Z+30)%100;if(Y>9&&Math.sin(X*.7+Z*.5)+Math.sin(Z*.31)>1.15)return h<40?'#5cbf4a':h<70?'#4fa844':'#3f8a3a';
   const q=Y+Math.abs(X)*.75,u=(Z+q)/3.2,v=(Z-q)/3.2,fu=u-Math.floor(u),fv=v-Math.floor(v);if(fu<.2||fv<.2)return '#1e3018';const k=fu+fv;return k>1.45?'#6a9a44':k>1.1?(h<50?'#4e7a3a':'#527e3c'):(h<50?'#3a5e2e':'#365a2c');};
  for(let z=-6;z<=29;z++)for(let y=-3;y<=21;y++)for(let x=-12;x<=12;x++){const e1=(x/9.5)**2+((y-7)/7)**2+((z-7)/11.5)**2,e2=(x/6.3)**2+((y-5)/4.4)**2+((z-20)/9)**2;if(e1>1&&e2>1)continue;if(y<2&&z>9)continue;put(hd,x,y,z,y<4&&z>5?(hx(x,y,z)%3?'#c8b878':'#b8a868'):sc(x,y,z));}
  for(let z=-4;z<=18;z++){const top=Math.round(7+7*Math.sqrt(Math.max(0,1-((z-7)/11.5)**2)));put(hd,0,top+1,z,z%3?'#5a3420':'#7a4a2a');if(z%3===0){put(hd,0,top+2,z,'#7a4a2a');put(hd,0,top+3,z-1,z%6?'#5cbf4a':'#d8402a');}}
  for(const sd of [-1,1]){for(let dy=0;dy<3;dy++)for(let dz=0;dz<3;dz++)put(hd,sd*7,9+dy,13+dz,dz===1?'#1a1008':'#ffb020',dz===1?0:1);put(hd,sd*7,12,12,'#22341e');put(hd,sd*8,12,13,'#22341e');put(hd,sd*8,12,14,'#22341e');
   for(let i=0;i<11;i++){const x=sd*(5+Math.round(i*.45+Math.sin(i*.9)*.8)),y=13+i,z=4-Math.round(i*1.05);put(hd,x,y,z,i>8?'#d8402a':i%3?'#5a3420':'#7a4a2a');put(hd,x+sd,y,z,i<5?'#4a2a18':'#5a3420');}
   put(hd,sd*2,6,28,'#1a1008');put(hd,sd*2,7,28,'#1a1008');}
  for(const [x,z,c,sh] of [[-3,3,'#d8402a',3],[4,6,'#ff8a3c',2],[2,-1,'#d8402a',2]]){let ty=-9;for(let y=21;y>=-3;y--)if(get(hd,x,y,z)){ty=y;break;}for(let k=1;k<=sh;k++)put(hd,x,ty+k,z,'#e8dcc8');for(const [a2,b2] of [[1,0],[-1,0],[0,1],[0,-1]])if(!get(hd,x+a2,ty+1,z+b2))put(hd,x+a2,ty+1,z+b2,'#b8a878');const cy=ty+sh+1;for(let a2=-1;a2<=1;a2++)for(let b2=-1;b2<=1;b2++)put(hd,x+a2,cy,z+b2,c);put(hd,x,cy+1,z,c);put(hd,x+1,cy,z,'#ffffff');put(hd,x-1,cy,z+1,'#ffffff');}
  for(let z=0;z<=26;z++)for(let y=-5;y<=4;y++)for(let x=-9;x<=9;x++){const e=(x/7.2)**2+((y+.5)/3)**2+((z-13)/11.5)**2;if(e>1)continue;put(jw,x,y,z,y>2&&Math.abs(x)<5&&z>2&&z<23?(z%4<2?'#c84a6a':'#a83a5a'):y<-1?'#3e5e32':'#c8b878');}
  // fangs: each one starts on the jaw surface (searched, so none float), 2 wide at the root, canines at the front
  const fang=(v,x,y,z,dir,L,sd)=>{for(let k=0;k<L;k++){const c=k>=L-1?'#ffffff':k<1?'#e0d4b8':'#f4ede0';put(v,x,y+dir*k,z+(k>L-3?1:0),c);if(k<Math.ceil(L*.45)){put(v,x-sd,y+dir*k,z,c);put(v,x,y+dir*k,z+1,c);}}};
  for(const sd of [-1,1])for(let z=11;z<=28;z+=2){let at=null;for(let y=2;y<=8&&!at;y++)for(let k=7;k>=3;k--)if(get(hd,sd*k,y,z)){at=[sd*k,y];break;}if(!at)continue;
   put(hd,at[0],at[1],z,'#8a2a3a');const L=z>=25?7:z>=23?3:z%4===1?5:4;fang(hd,at[0],at[1]-1,z,-1,L,sd);}
  for(const sd of [-1,1])for(let z=4;z<=24;z+=2){let at=null;for(let y=4;y>=-2&&!at;y--)for(let k=7;k>=3;k--)if(get(jw,sd*k,y,z)){at=[sd*k,y];break;}if(!at)continue;
   const L=z>=22?6:z%4===0?4:3;fang(jw,at[0],at[1]+1,z,1,L,sd);}
  for(let i=0;i<14;i++){const x=hx(i,3)%13-6,z=4+hx(i,4)%18,L=3+hx(i,5)%6;for(let k=0;k<L;k++)put(jw,x,-4-k,z+(k>>2),k===L-1?'#7ab84a':i%2?'#4fa844':'#3f8a3a');}
  for(const [v,sd] of [[fL,-1],[fR,1]]){for(let r=0;r<5;r++){const a=.25+r*.32;for(let k=0;k<=12;k++){const x=sd*(7+Math.round(Math.cos(a)*k)),y=4+Math.round(Math.sin(a)*k),z=3-Math.round(k*.2);put(v,x,y,z,k===12?'#ff7a9a':'#3a2418');}}
   for(let k=2;k<=11;k++)for(let a=.25;a<=1.53;a+=.04){const x=sd*(7+Math.round(Math.cos(a)*k)),y=4+Math.round(Math.sin(a)*k),z=3-Math.round(k*.2);if(!((a-.25)%.32<.04))put(v,x,y,z,k>9?'#ff7a9a':k>6?'#5ac8a0':'#3a8a6a',k>9?1:0);}}
  reg('wyrm',model('Mossjaw the Bog Wyrm','wyrm',26,[part('head',hd,[0,6,0],-1,{noise:.04}),part('jaw',jw,[0,2,2],0,{noise:.04}),part('frL',fL,[-7,4,3],0,{noise:.02}),part('frR',fR,[7,4,3],0,{noise:.02})],{cat:'Bosses',info:'Boss of Thornwood Hollow',lights:[[-7,10,15,'#ffb020',30,0],[7,10,15,'#ffb020',30,0]]}));
  const sg=V(-10,-9,-9,10,16,9);for(let z=-7;z<=7;z++)for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){if(x*x+y*y+z*z>44)continue;put(sg,x,y,z,y<-2?((z+40)%3?'#c8b878':'#b8a868'):sc(x,y,z));}
  for(let z=-6;z<=6;z+=3){const h=8-Math.abs(z)*.6;for(let y=6;y<6+h;y++){put(sg,0,y,z,y>=4+h?'#d8402a':'#5a3420');if(y<5+h*.7){put(sg,0,y,z+1,'#3a8a6a');put(sg,0,y,z-1,'#2e7a5a');}}}
  for(let z=-6;z<=6;z+=2)for(let x=-5;x<=5;x++){const y=-Math.round(Math.sqrt(Math.max(0,44-x*x-z*z)));if(y<-3)put(sg,x,y,z,'#a89858');}
  for(let i=0;i<8;i++){const a=hx(i,9)%628/100,x=Math.round(Math.cos(a)*7),z=Math.round(Math.sin(a)*7),L=2+hx(i,10)%4;for(let k=0;k<L;k++)put(sg,x,-1-k,z,'#3f8a3a');}
  for(const [x,y,z] of [[5,3,3],[-4,4,-4],[3,5,-5]])put(sg,x,y,z,'#d8ff7a',1);
  reg('wseg',model('wyrm body','prop',14,[part('b',sg,[0,0,0],-1,{noise:.04})]));
  // tail: five scaled segments that sway in a wave, a ridge of red-tipped spines, ending in a thorny club with a glowing bloom
  const TP=[];for(let i=0;i<5;i++){const y0=i*5.4,v=V(-12,Math.floor(y0-2),-10,12,Math.ceil(y0+9),10),r0=6.4-i*.9,r1=6.4-(i+1)*.9;
   for(let y=y0;y<=y0+5.4;y+=.5){const r=r0+(r1-r0)*(y-y0)/5.4;for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){const d=Math.hypot(x,z);if(d>r||d<r-2)continue;put(v,x,y,z,z>r*.55?(Math.floor(y)%2?'#c8b878':'#b8a868'):sc(x,y,z));}}
   for(let k=1;k<=3;k++){put(v,0,y0+2.6+k*.3,-r0-k+.5,k===3?'#d8402a':'#5a3420');put(v,0,y0+2.6+k*.3+1,-r0-k+.5,k>1?'#3a8a6a':'#5a3420');}
   for(const sd of [-1,1])put(v,sd*Math.round(r0-.5),y0+3,-1,'#d8ff7a',1);
   TP.push(part('t'+i,v,[0,y0,0],i?'t'+(i-1):-1,{noise:.04}));}
  {const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};
   const y0=27,v=V(-12,y0-3,-12,12,y0+16,12);el(v,0,y0+4,0,4.4,5,4.4,(x,y,z,q)=>put(v,x,y,z,q>.7?'#3a2418':'#5a3420'));
   for(let i=0;i<14;i++){const a=i*2.4,b=hx(i,7)%100/100*2.2-1.1,dx=Math.cos(a)*Math.cos(b),dy=Math.sin(b),dz=Math.sin(a)*Math.cos(b);for(let k=0;k<5;k++)put(v,dx*(4+k),y0+4+dy*(4+k),dz*(4+k),k>=4?'#ffffff':k>=3?'#d8402a':'#4a2a18');}
   for(let i=0;i<6;i++){const a=i/6*6.283;for(let k=0;k<4;k++)put(v,Math.cos(a)*(1+k*.8),y0+9+k*.5,Math.sin(a)*(1+k*.8),k>1?'#ff9ec4':'#ff7a9a',1);}
   el(v,0,y0+10,0,1.4,1.6,1.4,(x,y,z)=>put(v,x,y,z,'#fff0a0',1));
   TP.push(part('club',v,[0,y0,0],'t4',{noise:.03}));}
  reg('wtail',model('Mossjaw tail','wtail',38,TP,{lights:[[0,37,0,'#ff7a5a',30,5]]}));}yield;
 {const el=(v,cx,cy,cz,rx,ry,rz,f)=>{for(let z=Math.floor(cz-rz);z<=cz+rz;z++)for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2;if(q<=1)f(x,y,z,q);}};
  const LOG=(x,y,z)=>hx(x,y,z)%5?'#3a2418':'#4a2e1c',PL=(x,y,z)=>{const b=(x+40)%7;return b===0?'#4a3420':hx(b,Math.floor(y/4),3)%3?'#7a5a34':hx(x,y,z)%2?'#6a4a2a':'#5e4226';};
  // stilt hut: braced log stilts, a plank deck with a railed porch, board walls with moss, a ragged thatched roof, a ladder and a lantern
  const h=V(-14,0,-14,14,36,15);
  for(const [x,z] of [[-8,-8],[7,-8],[-8,7],[7,7],[-8,11],[7,11]])box(h,x,0,z,x+1,12,z+1,LOG);
  for(const [x0,z0,x1,z1] of [[-8,-8,7,-8],[-8,7,7,7],[-8,-8,-8,7],[7,-8,7,7]])for(let k=0;k<=10;k++){const q=k/10;put(h,x0+(x1-x0)*q,2+q*9,z0+(z1-z0)*q,'#4a2e1c');put(h,x0+(x1-x0)*q,11-q*9,z0+(z1-z0)*q,'#4a2e1c');}
  box(h,-10,12,-10,9,12,12,(X,Y,Z)=>Z%2?'#7a5a34':'#6a4a2a');box(h,-10,13,-10,9,13,12,(X,Y,Z)=>X%4===0?null:(Z+X)%3?'#8a6a3e':'#7a5a34');
  for(const x of [-10,9])for(let z=8;z<=12;z+=2)box(h,x,14,z,x,16,z,'#5a3a1a');for(let z=8;z<=12;z++){put(h,-10,16,z,'#c8a870');put(h,9,16,z,'#c8a870');}for(let x=-10;x<=9;x++)if(x<-2||x>1)put(h,x,16,12,'#c8a870');for(const x of [-10,-3,2,9])box(h,x,14,12,x,16,12,'#5a3a1a');
  box(h,-8,14,-8,7,24,6,(X,Y,Z)=>Y<16&&hx(X,Y,Z)%2?'#4a6a2a':PL(X+Z,Y,Z));
  box(h,-2,14,6,1,20,6,(X,Y)=>X===-2||X===1||Y===20?'#3a2418':'#2a1a10');put(h,1,17,7,'#ffd34e');
  for(const [x0,sd] of [[-7,1],[3,1]]){box(h,x0,17,6,x0+2,19,6,'#ffc85a',1);put(h,x0+1,18,6,'#5a3a1a');put(h,x0-1,17,7,'#4a3420');put(h,x0-1,19,7,'#4a3420');put(h,x0+3,17,7,'#4a3420');put(h,x0+3,19,7,'#4a3420');put(h,x0-1,18,7,'#4a3420');put(h,x0+3,18,7,'#4a3420');}
  box(h,-9,17,-3,-9,19,-1,'#ffc85a',1);
  for(let y=0;y<10;y++){const w=12-y*1.1;for(let z=-Math.round(w);z<=Math.round(w);z++)for(let x=-Math.round(w);x<=Math.round(w)-1;x++){const edge=Math.max(Math.abs(x+.5),Math.abs(z))>w-1.2;if(!edge&&y<9)continue;put(h,x,25+y,z,hx(x,y,z)%7===0?'#5a7a3a':(x+z+y)%3?'#c8a85a':'#a8883a');}}
  for(let i=0;i<60;i++){const side=i%4,t2=(hx(i,5)%100)/100*24-12,L=1+hx(i,6)%3,x=side===0?t2:side===1?t2:side===2?-12:11,z=side===0?12:side===1?-12:t2;for(let k=0;k<L;k++)put(h,x,24-k,z,k===L-1?'#8a6a2a':'#b8984a');}
  box(h,3,33,-2,4,36,-1,'#3a3446');
  box(h,-1,0,14,-1,13,14,'#5a3a1a');box(h,2,0,14,2,13,14,'#5a3a1a');for(let y=1;y<13;y+=2)box(h,-1,y,14,2,y,14,'#7a4a24');
  box(h,8,22,12,8,24,12,'#3a3446');box(h,7,19,11,9,21,13,'#ffb84a',1);put(h,8,22,12,'#3a3446');
  for(let k=0;k<4;k++){put(h,-6+k*3,23,8,'#c8a870');put(h,-6+k*3,22,8,['#8aa0b0','#a0b8c8','#5cbf4a','#8aa0b0'][k]);}
  reg('t_hut',model('Stilt hut','prop',36,[part('h',h,[0,0,0],-1,{noise:.04})],{lights:[[8,20,12,'#ffb84a',50,0],[-5,18,7,'#ffc85a',30,0]]}));
  // stump house: root flare, grooved bark with moss and shelf fungus, round door and windows, a toadstool roof, a crooked chimney
  const st=V(-16,0,-16,16,34,16);
  for(let y=0;y<22;y++){const r=10+Math.max(0,3-y)*.8;for(let z=-14;z<=14;z++)for(let x=-14;x<=14;x++){const d=Math.hypot(x,z);if(d>r||d<r-1.8)continue;const an=Math.atan2(z,x),gr=Math.abs(Math.sin(an*11+Math.sin(y*.4)*.6))<.22,ms=hx(x,y,z)%100<(y<6?28:8);put(st,x,y,z,ms?'#4a7a2a':gr?'#2e1c10':(hx(x,y,z)%3?'#5a3a24':'#6a4428'));}}
  for(let i=0;i<8;i++){const an=i/8*6.283+.2;if(Math.abs(an-PI/2)<.45)continue;for(let k=0;k<6;k++){const r=9.5+k*.9,y=Math.max(0,3-k*.6);for(let w=-1;w<=1;w++)put(st,Math.cos(an)*r-Math.sin(an)*w*.7,y,Math.sin(an)*r+Math.cos(an)*w*.7,k===5?'#3a2418':'#4e3220');put(st,Math.cos(an)*r,y+1,Math.sin(an)*r,k<4?'#5a3a24':'#4a7a2a');}}
  for(let y=1;y<=9;y++)for(let x=-3;x<=3;x++){const d=Math.hypot(x,(y-6)*1.1);if(y>6&&d>3.4)continue;const fr=y>6?d>2.5:Math.abs(x)===3;put(st,x,y,10,fr?'#2a1a10':x%2?'#7a4a24':'#8a5a2a');}put(st,2,5,11,'#ffd34e');
  for(let k=0;k<3;k++)box(st,-2-k%2,0,11+k,2+k%2,0,11+k,'#9a94a8');
  for(const [an,y] of [[1.05,13],[2.25,10],[-0.6,15]]){const cx=Math.cos(an)*10,cz=Math.sin(an)*10;for(let dy=-2;dy<=2;dy++)for(let w=-2;w<=2;w++){const d=Math.hypot(w,dy);if(d>2.3)continue;const X=cx-Math.sin(an)*w,Z=cz+Math.cos(an)*w;put(st,X,y+dy,Z,d>1.6?'#2a1a10':(w===0||dy===0)?'#5a3a1a':'#ffc85a',d>1.6||w===0||dy===0?0:1);}}
  for(const [an,y] of [[3.6,8],[4.4,14],[5.6,6]]){for(let k=0;k<3;k++)for(let w=-2+k;w<=2-k;w++)put(st,Math.cos(an)*(10.5+k)-Math.sin(an)*w,y-k*.3,Math.sin(an)*(10.5+k)+Math.cos(an)*w,k?'#e8c890':'#c8904a');}
  el(st,0,22,0,14,7,14,(x,y,z,q)=>{if(y<22)return;const spot=hx(Math.floor(x/3),Math.floor(y/2),Math.floor(z/3))%5===0&&q>.6;put(st,x,y,z,spot?'#fff4e8':q>.85?'#b02a2a':'#d83a3a');});
  for(let z=-13;z<=13;z++)for(let x=-13;x<=13;x++){const d=Math.hypot(x,z);if(d<13.8&&d>10)put(st,x,21,z,(Math.round(Math.atan2(z,x)*20)%2)?'#f0e4cc':'#d8c8a8');}
  for(let k=0;k<7;k++)put(st,-6+(k>3?1:0),26+k,-4,k===6?'#2a2630':'#5a5a66');put(st,-5,33,-4,'#5a5a66');
  reg('t_stump',model('Stump house','prop',32,[part('s',st,[0,0,0],-1,{noise:.04})],{lights:[[0,8,11.5,'#ffb84a',45,0],[5,13,8.5,'#ffc85a',30,0]]}));
  // bog cauldron: riveted iron belly, rim, ring handles, three legs, a bubbling brew, rising bubbles and a crackling log fire
  const cd=V(-8,0,-8,8,11,8),bw=V(-5,6,-5,5,9,5),fw=V(-6,0,-6,6,4,6),fl=V(-4,0,-4,4,5,4),bub=[0,1,2].map(()=>V(-2,-2,-2,2,2,2));
  el(cd,0,6,0,5.6,4.2,5.6,(x,y,z,q)=>{if(y>8||q<.62&&y>3)return;const riv=y===6&&(Math.round(Math.atan2(z,x)*3)%2===0)&&q>.85,rune=y===5&&q>.85&&(Math.round(Math.atan2(z,x)*5)%3===0);put(cd,x,y,z,riv?'#6a6a7a':rune?'#4aa83a':q>.9?'#2a2630':'#34303c',rune?1:0);});
  for(let a2=0;a2<36;a2++){const an=a2/36*6.283;put(cd,Math.cos(an)*5,9,Math.sin(an)*5,'#4a4458');put(cd,Math.cos(an)*4.4,9,Math.sin(an)*4.4,'#3a3446');}
  for(const sd of [-1,1])for(let a2=0;a2<10;a2++){const an=a2/10*6.283;put(cd,sd*(6.2+Math.cos(an)*1.2),7.5+Math.sin(an)*1.2,0,'#4a4458');}
  for(let i=0;i<3;i++){const an=i/3*6.283+.5;box(cd,Math.cos(an)*3.6,0,Math.sin(an)*3.6,Math.cos(an)*3.6,2,Math.sin(an)*3.6,'#2a2630');}
  for(let z=-4;z<=4;z++)for(let x=-4;x<=4;x++){const d=Math.hypot(x,z);if(d<4.3)put(bw,x,8,z,d<1.5?'#c8ffb8':Math.sin(Math.atan2(z,x)*3+d*1.2)>.3?'#8aff6a':'#4ac83a',1);}
  for(let i=0;i<3;i++)el(bub[i],0,0,0,1.2,1.2,1.2,(x,y,z,q)=>put(bub[i],x,y,z,q>.5?'#8aff6a':'#e8ffe0',1));
  for(const [a2,c] of [[0,'#5a3a1a'],[1.6,'#4a2e1c'],[.8,'#6a4428']])for(let k=-5;k<=5;k++)put(fw,Math.cos(a2)*k,1+(k%2?0:0),Math.sin(a2)*k,Math.abs(k)>4?'#3a2418':c);
  for(let i=0;i<8;i++)put(fw,(hx(i,1)%7)-3,0,(hx(i,2)%7)-3,i%2?'#3a3446':'#5a5866');
  for(let y=0;y<=5;y++){const r=Math.max(0,2.6-y*.5);for(let z=-3;z<=3;z++)for(let x=-3;x<=3;x++){const d=Math.hypot(x,z);if(d>r+.3)continue;put(fl,x,y,z,y>3?'#ffe080':d<r*.5?'#fff0a0':y>1?'#ffb030':'#ff6a1a',1);}}
  reg('p_cauldron',model('Bog cauldron','cauldron',12,[part('pot',cd,[0,0,0],-1,{noise:.03}),part('brew',bw,[0,8,0],0,{noise:0}),part('fire',fw,[0,0,0],-1,{noise:.04}),part('flame',fl,[0,1,0],-1,{noise:0}),part('b0',bub[0],[0,0,0],-1,{noise:0}),part('b1',bub[1],[0,0,0],-1,{noise:0}),part('b2',bub[2],[0,0,0],-1,{noise:0})],{lights:[[0,9,0,'#6aff5a',50,1],[0,2,0,'#ff8a3a',40,3]]}));}yield;
 {const b=V(-6,0,-1,6,18,1);box(b,-5,16,0,5,16,0,'#3a2418');put(b,-6,16,0,'#ffb03a',1);put(b,6,16,0,'#ffb03a',1);
  for(let y=0;y<=15;y++)for(let x=-4;x<=4;x++){if(y<=4-Math.abs(x))continue;let c=Math.abs(x)===4||y===15?'#ffb03a':'#6a2a1a';const lx=Math.abs(x),ly=y-10;if(lx+Math.abs(ly)*.7<=2.6)c='#ff8a3c';if(x===0&&y>=7&&y<=12)c='#3a2418';put(b,x,y,0,c);}
  reg('bannerB',model('Thornwood banner','prop',18,[part('b',b,[0,0,0],-1,{noise:.04})]));
  const tm=V(-16,0,-16,16,1,16);for(let a=0;a<110;a++){const an=a/110*6.283,r=13+((a%11)<3?1.5:0);put(tm,Math.cos(an)*r,0,Math.sin(an)*r,a%11<3?'#ffb03a':'#c8401e',1);}for(let k=0;k<5;k++){const an=k/5*6.283;for(let q=0;q<9;q++)put(tm,Math.cos(an)*q,0,Math.sin(an)*q,'#ff6a1a',1);}reg('tmark',model('tmark','fx',1,[part('m',tm,[0,0,0],-1,{noise:0})]));
  const ts=V(-9,0,-9,9,16,9);for(let k=0;k<9;k++){const an=k*2.4,r=k?3+k%3*2:0,x=Math.round(Math.cos(an)*r),z=Math.round(Math.sin(an)*r),hh=8+hx(k,2)%7;for(let y=0;y<hh;y++){const w=y<hh*.4?1:0;box(ts,x-w,y,z-w,x+w,y,z+w,y>hh-3?'#e8d0a0':y%3?'#5a3420':'#7a4a2a');}}reg('tspk',model('tspk','fx',1,[part('s',ts,[0,0,0],-1,{noise:.05})]));}yield;
 {// crystal rune: two plain cubes stood on a corner. Bronze-to-gold frame outside, glowing blue block inside
  const H0=30,out=V(-6,H0-6,-6,6,H0+6,6),inn=V(-3,H0-3,-3,3,H0+3,3),base=V(-8,0,-8,8,20,8);
  for(let z=-5;z<=5;z++)for(let y=-5;y<=5;y++)for(let x=-5;x<=5;x++){if([x,y,z].filter(c=>Math.abs(c)>=4).length<2)continue;const g=(y+5)/10;put(out,x,y+H0,z,g<.5?mix('#8a5226','#c8862e',g*2):mix('#c8862e','#ffd34e',(g-.5)*2));}
  for(let z=-2;z<=2;z++)for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)put(inn,x,y+H0,z,[x,y,z].filter(c=>Math.abs(c)===2).length>=2?'#bff0ff':'#5ab8ff',1);
  for(let y=0;y<=19;y++){const w=y<2?7:y<3?5:y<17?3:5;for(let z=-w;z<=w;z++)for(let x=-w;x<=w;x++)put(base,x,y,z,y===17?'#c89a3a':y>=18||y<2?'#b8b2c4':'#9e98aa');}
  reg('rune',model('Crystal Rune','rune',40,[part('base',base,[0,0,0],-1,{noise:.02}),part('outer',out,[0,H0,0],-1,{noise:0}),part('inner',inn,[0,H0,0],-1,{noise:0})],{cat:'Blocks',info:'Touch it to open the world map',lights:[[0,30,0,'#5ab8ff',90,0]]}));}yield;
 {const ck=V(-14,0,-14,14,0,14);for(let k=0;k<7;k++){let an=k/7*6.283+hx(k,3)%10/20,x=0,z=0;for(let i=0;i<12;i++){an+=(hx(k,i)%7-3)*.08;x+=Math.cos(an);z+=Math.sin(an);put(ck,x,0,z,i<4?'#3a2c2a':'#5a4a40');if(i<8&&hx(i,k)%3===0)put(ck,x+Math.sin(an),0,z-Math.cos(an),'#5a4a40');}}reg('crack',model('crack','fx',1,[part('c',ck,[0,0,0],-1,{noise:0})]));}yield;
 {const lg=V(0,-30,0,0,-30,0);put(lg,0,-30,0,'#ff6a1a',1);reg('lavaglow',model('lava glow','fx',1,[part('l',lg,[0,0,0],-1,{noise:0})],{lights:[[0,8,0,'#ff6a20',150,0]]}));}yield;
 {const gm=V(-18,0,-18,18,1,18);for(let a=0;a<120;a++){const an=a/120*6.283;put(gm,Math.cos(an)*16,0,Math.sin(an)*16,a%10<5?'#7cff6a':'#e8ffd8',1);}for(let a=0;a<60;a++){const an=a/60*6.283;put(gm,Math.cos(an)*9,0,Math.sin(an)*9,'#3fae4f',1);}reg('gmark',model('gmark','fx',1,[part('m',gm,[0,0,0],-1,{noise:0})]));
  const gb=V(-6,-6,-6,6,6,6);ball(gb,0,0,0,4.6,'#5cd84a');ball(gb,-1.6,1.6,-1.6,1.7,'#c8ffb8',1);put(gb,0,-5,0,'#3fae4f');put(gb,1,-5,1,'#3fae4f');reg('goob',model('goob','fx',1,[part('g',gb,[0,0,0])]));
  const gp=V(-9,0,-9,9,1,9);for(let z=-8;z<=8;z++)for(let x=-8;x<=8;x++){const r=Math.hypot(x,z)+sn(Math.atan2(z,x)*5)*1.2;if(r<7.5){const sp=hx(x,z,3)%9===0;put(gp,x,0,z,r>6.3?'#3fae4f':sp?'#c8ffb8':'#5cd84a',sp?1:0);}}reg('gpud',model('gpud','fx',1,[part('p',gp,[0,0,0],-1,{noise:0})]));
  const hm=V(-16,0,-16,16,1,16),hv=k=>[Math.cos(k*PI/3)*14,Math.sin(k*PI/3)*14];for(let k=0;k<6;k++){const [ax,az]=hv(k),[bx,bz]=hv(k+1),[cx,cz]=hv(k+2);for(let q=0;q<=20;q++)put(hm,ax+(bx-ax)*q/20,0,az+(bz-az)*q/20,'#c46bff',1);for(let q=0;q<=28;q++)put(hm,ax+(cx-ax)*q/28,0,az+(cz-az)*q/28,q%4<2?'#ffd0ff':'#8a3ad8',1);}put(hm,0,0,0,'#ffffff',1);reg('hexmark',model('hexmark','fx',1,[part('m',hm,[0,0,0],-1,{noise:0})]));
  for(const [id,nm,c1,c2,c3] of [['bannerQ','Queen banner','#4fb84a','#ff9ec4','#ffd34e'],['bannerM','Vault banner','#4a2276','#c46bff','#ffd0ff']]){const b=V(-6,0,-1,6,18,1);box(b,-5,16,0,5,16,0,'#7a4a24');put(b,-6,16,0,c3,1);put(b,6,16,0,c3,1);
   for(let y=0;y<=15;y++)for(let x=-4;x<=4;x++){if(y<=4-Math.abs(x))continue;let c=Math.abs(x)===4||y===15?c2:c1;
    if(id==='bannerQ'){if((y===8||y===9)&&Math.abs(x)<=2)c=c3;if((y===10||y===11)&&(x===-2||x===0||x===2))c=c3;if(y===9&&x===0)c=c2;}
    else{const dd=Math.abs(x)+Math.abs(y-10);if(dd===3)c=c2;if(dd<=1)c=c3;}
    put(b,x,y,0,c,c===c3&&id==='bannerM'?1:0);}
   reg(id,model(nm,'prop',18,[part('b',b,[0,0,0],-1,{noise:.04})]));}}yield;
 for(let k=0;k<4;k++){const r=rnd(31+k),v=V(-22,-34,-22,22,30,22),rx=8+r()*7,rz=7+r()*6;
  for(let z=-22;z<=22;z++)for(let x=-22;x<=22;x++){const e=(x/rx)**2+(z/rz)**2;if(e>1+(hx(x,z,k)%10)/40)continue;const depth=Math.round((1-Math.sqrt(Math.min(1,e)))*(14+r()*0)+2+hx(x,z,k+3)%4);
   for(let y=-depth;y<=0;y++){const h=hx(x,y,z)%100;put(v,x,y,z,y>=-1?(h<15?'#93e86a':'#7be36b'):y>=-4?(h<20?'#7a4426':'#b06a3b'):(h<25?'#6e6878':'#8a8496'));}
   if(e>.75&&hx(x,z,k+5)%3===0)put(v,x,1,z,'#5cbf4a');}
  if(k%2===0){box(v,-1,1,-1,1,10,1,'#7a4a24');for(const [x,y,z,rr] of [[0,14,0,5.5],[-3,11,2,3.5],[3,11,-2,3.5]])ball(v,x,y,z,rr,(X,Y,Z)=>{const h=hx(X,Y,Z)%100;return h<8?'#ff9ec4':Y>y+1?'#8ee060':'#5cbf4a';});}
  else{for(let i=0;i<5;i++){const a=i*1.3,x=Math.round(Math.cos(a)*4),z=Math.round(Math.sin(a)*3);box(v,x,1,z,x+1,2+hx(i,k)%5,z+1,'#b8b2c4');}box(v,-2,1,-1,2,1,1,'#ff9ec4');}
  if(k===1)for(let y=0;y>=-34;y--)for(let q=-1;q<=1;q++)put(v,Math.round(rx)+1,y,q,hx(y,q)%3?'#7fd0ff':'#ffffff',1);
  reg('isl'+k,model('island','prop',10,[part('b',v,[0,0,0],-1,{noise:.1})]));}yield;
 const cb=V(-6,0,-5,6,12,5),cl=V(-6,0,-5,6,12,5);box(cb,-5,0,-4,4,5,3,(x,y,z)=>(x===-5||x===4||z===-4||z===3)&&(y===0||y===5)?'#5a3a1a':(x===-3||x===2)?'#ffd34e':hx(x,y,z)%4?'#a8743f':'#8a5a2a');box(cb,-1,3,4,0,5,4,'#ffd34e');put(cb,-1,4,4,'#3a2418');yield;
 box(cl,-5,6,-4,4,8,3,(x,y,z)=>y===8&&(x===-3||x===2)?'#ffd34e':(x===-3||x===2)?'#ffd34e':y===8?'#b8824a':'#a8743f');box(cl,-1,6,4,0,7,4,'#ffd34e');box(cb,-4,5,-3,3,5,2,'#ffd34e',1);yield;
 reg('chest',model('Chest','chest',10,[part('base',cb,[0,0,0]),part('lid',cl,[0,6,-4],'base')]));yield;
 {// vault chest: riveted iron strongbox with brass corners, a combination dial, a pressure gauge, brass pipes and big hinges
  const b2=V(-8,0,-7,8,14,7),l2=V(-8,0,-7,8,14,7),IR=(x,y,z)=>hx(x,y,z)%5?'#4a4e5e':'#3e4252',BR='#c8903a',BR2='#e8b860';
  box(b2,-6,0,-5,5,6,4,(x,y,z)=>{const ex=x===-6||x===5,ez=z===-5||z===4,ey=y===0||y===6;if((ex&&ez)||(ex&&ey)||(ez&&ey))return BR;if((ex||ez)&&(y===1||y===5)&&(x+z)%2===0)return '#a8acc0';return IR(x,y,z);});
  for(let a=0;a<24;a++){const an=a/24*6.283;put(b2,1.5+Math.cos(an)*2.2,3.5+Math.sin(an)*2.2,5,a%2?BR:BR2,a%6===0?1:0);}box(b2,1,3,5,2,4,5,'#2a2a34');put(b2,1,4,6,BR2);put(b2,2,4,6,BR2);put(b2,1,3,6,'#ffd34e',1);
  for(let a=0;a<16;a++){const an=a/16*6.283;put(b2,-3.5+Math.cos(an)*1.4,4+Math.sin(an)*1.4,5,BR);}put(b2,-3,4,5,'#f4ecd8');put(b2,-4,4,5,'#f4ecd8');put(b2,-3,5,6,'#c83a2a',1);
  for(const x of [-7,6]){box(b2,x,1,-2,x,1,2,BR);box(b2,x,1,-2,x,4,-2,BR);box(b2,x,4,-2,x,4,1,BR2);put(b2,x,5,1,'#e8e8f0',1);}
  box(l2,-6,7,-5,5,9,4,(x,y,z)=>{const ex=x===-6||x===5,ez=z===-5||z===4;if(ex&&ez||y===9&&(ex||ez))return BR;if(y===9&&(x+z)%3===0)return '#a8acc0';return IR(x,y,z);});
  for(const x of [-4,3])box(l2,x,8,-6,x+1,9,-6,BR2);box(l2,-2,10,-1,1,10,0,'#2a2a34');box(l2,-3,10,-1,-3,11,0,BR);box(l2,2,10,-1,2,11,0,BR);box(l2,-3,12,-1,2,12,0,BR2);
  reg('chestb',model('Vault chest','chest',12,[part('base',b2,[0,0,0],-1,{noise:.04}),part('lid',l2,[0,7,-5],'base',{noise:.04})],{lights:[[1.5,3.5,6,'#ffd34e',14,0]]}));}yield;
 {// rickety minecart: plank tub that flares out, iron bands and corner straps with rivets, some ore inside, a lantern, spoked wheels
  const v=V(-8,1,-7,8,12,7),W=[0,1,2,3].map(()=>V(-2,-3,-3,2,3,3));
  for(let y=3;y<=8;y++){const fx=3.6+(y-3)*.25,fz=5.4+(y-3)*.25;for(let z=-7;z<=7;z++)for(let x=-5;x<=5;x++){const ex=Math.abs(x)>fx-1&&Math.abs(x)<=fx,ez=Math.abs(z)>fz-1&&Math.abs(z)<=fz;if(Math.abs(x)>fx||Math.abs(z)>fz)continue;if(!(ex||ez||y===3))continue;
   const band=y===4||y===8,strap=ex&&ez,riv=band&&(x+z)%3===0;put(v,x,y,z,strap?'#5a5a66':band?(riv?'#b8bcc8':'#6e7488'):(ez?(x%3===0?'#5a3a1a':hx(x,y,z)%3?'#8a5a2a':'#7a4a24'):(z%3===0?'#5a3a1a':hx(x,y,z)%3?'#8a5a2a':'#7a4a24')));}}
  for(let z=-5;z<=5;z++)for(let x=-3;x<=3;x++){if(hx(x,z,4)%3)put(v,x,7,z,['#4a4458','#3a3446','#ffd34e','#5ff0ff'][hx(x,z,5)%4],hx(x,z,5)%4>1?1:0);}
  box(v,-3,2,-5,3,2,5,'#3a2418');for(const z of [-4,4])box(v,-5,2,z,5,2,z,'#2a2a34');
  box(v,-1,6,8,1,6,8,'#6e7488');put(v,-4,8,7,'#3a3446');box(v,-5,8,7,-3,9,7,'#ffd98a',1);put(v,-4,10,7,'#3a3446');
  W.forEach(w=>{for(let a=0;a<24;a++){const an=a/24*6.283;put(w,0,Math.cos(an)*2.4,Math.sin(an)*2.4,'#3a3446');}for(let k=0;k<4;k++){const an=k/4*3.1416;for(let r=-1.6;r<=1.6;r+=.5)put(w,0,Math.cos(an)*r,Math.sin(an)*r,'#5a5a66');}put(w,0,0,0,'#ffd34e');put(w,1,0,0,'#2a2a34');});
  const WP=[[-1,-4],[1,-4],[-1,4],[1,4]];
  reg('cart',model('Minecart','cart',10,[part('b',v,[0,3,0],-1,{noise:.05}),...W.map((w,i)=>part('w'+i,w,[0,0,0],-1,{noise:.02}))],{lights:[[-4,8.5,7,'#ffc070',28,0]],anims:['Still','Ride']}));
  CARTW=WP;}yield;
 const cv1=V(0,0,0,0,0,0);put(cv1,0,0,0,'#ffffff');reg('pcube',model('p','fx',1,[part('c',cv1,[.5,.5,.5],-1,{noise:0})]));}

// ===== Level features: models =====
{const TH={dunes:{st:'#d8a868',sd:'#a8743f',dk:'#6a4426',hi:'#f4d8a0',wood:'#7a4a2a',wd:'#4a2a16',iron:'#5a5866',gold:'#ffd34e',gl:'#3ad8c8',rune:'#ffb020'},
  crystal:{st:'#4a4870',sd:'#2e2c58',dk:'#1e1c34',hi:'#7a78b0',wood:'#3a3870',wd:'#24223c',iron:'#8a88b8',gold:'#7ae8ff',gl:'#ff6ad8',rune:'#c8a8ff'},
  mine:{st:'#5a5468',sd:'#3e384c',dk:'#2a2634',hi:'#7a7490',wood:'#7a5a3a',wd:'#4a3420',iron:'#6a6878',gold:'#ffb84d',gl:'#c46bff',rune:'#5ff0ff'},
  thorn:{st:'#5a4a3a',sd:'#3e3226',dk:'#2a2018',hi:'#7a6a50',wood:'#6a4a2a',wd:'#3a2414',iron:'#4a5a3a',gold:'#e8c06a',gl:'#7be36b',rune:'#ff8aa8'},
  frost:{st:'#7a88a0',sd:'#5e6a82',dk:'#3a4458',hi:'#f4f8ff',wood:'#6a4a32',wd:'#3e2a1c',iron:'#5a6478',gold:'#ffb84d',gl:'#7ad8ff',rune:'#9af0ff'}};
 const pil=(v,x0,x1,y1,z0,z1,P)=>{for(let y=0;y<=y1;y++)for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){const e=x===x0||x===x1||z===z0||z===z1;put(v,x,y,z,(y%6===5)?P.dk:e&&hx(x+50,y,z+50)%4===0?P.sd:y>y1-2?P.hi:P.st);}};
 for(const th of ['dunes','crystal','mine','thorn','frost']){const P=TH[th];
  // shared gatehouse pieces: chunky pillars that stand proud of the wall, a crest and two lanterns so a gate reads from far away
  const gpil=(v,sx,y1)=>{for(let y=0;y<=y1;y++)for(let x=9;x<=14;x++)for(let z=-5;z<=5;z++){const X=x*sx,cap=y>=y1-2,base=y<=2;if(!cap&&!base&&(x===9||x===14)&&Math.abs(z)===5)continue;if(!cap&&!base&&(x<10||x>13||Math.abs(z)>4))continue;put(v,X,y,z,cap?(y===y1?P.hi:P.dk):base?(y===2?P.hi:P.dk):(y%6===5)?P.dk:hx(X+60,y,z+60)%5===0?P.sd:P.st);}};
  const lant=(v,cx,y0)=>{for(let y=y0;y<y0+2;y++)for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)put(v,cx+x,y,z,P.iron);for(let y=y0+2;y<y0+6;y++)for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const e=Math.abs(x)===2||Math.abs(z)===2;if(e&&Math.abs(x)===2&&Math.abs(z)===2){put(v,cx+x,y,z,P.iron);continue;}if(e)continue;put(v,cx+x,y,z,y===y0+5?P.iron:'#fff6c8',1);}for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)put(v,cx+x,y0+6,z,P.iron);put(v,cx,y0+7,0,P.gold,1);};
  const crest=(v,y0,glyph)=>{for(let y=y0;y<=y0+7;y++){const hw=14-(y-y0)*1.7;for(let x=-Math.floor(hw);x<=Math.floor(hw);x++)for(let z=-4;z<=4;z++){const edge=Math.abs(x)>=Math.floor(hw)-0||y===y0+7;put(v,x,y,z,edge?P.hi:(x+y)%4===0?P.sd:P.st);}}
   for(const fz of [-5,5])for(let x=-4;x<=4;x++)for(let y=y0;y<=y0+5;y++){const g=glyph(x,y-y0);if(g)put(v,x,y,fz,g===2?'#ffffff':P.gold,1);}};
  // key door: proud pillars, arched lintel, a key crest and two lanterns; the leaves swing back against the walls
  {const fr=V(-15,0,-6,15,40,6),L=V(-9,0,-2,0,18,2),R=V(0,0,-2,9,18,2),lk=V(-3,7,1,3,13,4),bo=V(-8,9,2,8,11,4);
   gpil(fr,-1,30);gpil(fr,1,30);for(let x=-9;x<=9;x++)for(let y=19;y<=30;y++)for(let z=-4;z<=4;z++){if(y<24&&Math.hypot(x,(y-12)*1.1)<10.5)continue;const ks=Math.abs(x)<=1&&y>=20&&y<=23&&Math.abs(z)===4;put(fr,x,y,z,ks?P.gold:y===30?P.hi:y===24?P.dk:(x+y)%5===0?P.sd:P.st,ks?1:0);}
   for(let a=0;a<40;a++){const an=a/40*PI;const x=Math.round(Math.cos(an)*10.8),y=Math.round(12+Math.sin(an)*9.9);for(const fz of [-5,5])put(fr,x,y,fz,a%5===0?P.gold:P.dk,a%5===0?1:0);}
   crest(fr,31,(x,y)=>{const bow=Math.hypot(x,y-3.5)<=2.2&&Math.hypot(x,y-3.5)>=1.1,shaft=x===0&&y>=0&&y<=2,bit=(x===1&&(y===0||y===1));return bow?1:shaft||bit?1:(x===0&&y===3.5)?2:0;});
   lant(fr,-12,31);lant(fr,12,31);
   for(const [v,s] of [[L,-1],[R,1]])for(let y=0;y<=18;y++)for(let x=0;x<=9;x++){const X=x*s;if(y>=12&&Math.hypot(X,(y-12)*1.1)>10.2)continue;const band=y===4||y===15,pl=x%3===0;for(let z=-1;z<=1;z++)put(v,X,y,z,band?P.iron:pl?P.wd:P.wood);if(band&&x%3===1){put(v,X,y,2,'#c8c4d8');put(v,X,y,-2,'#c8c4d8');}}
   const lp=V(-4,6,1,4,14,4);for(let x=-3;x<=3;x++)for(let y=7;y<=13;y++){if(Math.abs(x)<=1&&y>=8&&y<=12)continue;put(lp,x,y,2,(Math.abs(x)===3||y===7||y===13)?'#c89020':P.gold,1);}put(lp,0,14,2,P.gold,1);for(const [x,y] of [[-2,8],[2,8],[-2,12],[2,12]])put(lp,x,y,3,'#fff0a0',1);
   for(let x=-1;x<=1;x++)for(let y=8;y<=12;y++){const hole=(x===0&&y>=9&&y<=11)||(x!==0&&y===11);put(lk,x,y,2,hole?'#1a1008':'#e8b830',hole?0:1);}
   for(let x=-8;x<=8;x++)for(let y=9;y<=11;y++)put(bo,x,y,3,y===10?'#c8c4d8':P.iron);
   reg('door_key_'+th,model('Key door','door',40,[part('fr',fr,[0,0,0],-1,{noise:.03}),part('L',L,[-9,0,0],-1,{noise:.03}),part('R',R,[9,0,0],-1,{noise:.03}),part('bolt',bo,[0,10,3],'L',{noise:0}),part('lp',lp,[0,10,2],'L',{noise:0}),part('lock',lk,[0,10,2],'L',{noise:0})],{cat:'Doors',info:'Needs a door key. The lock turns, the bolt slides and both doors swing back against the walls',anims:['Idle','Open'],lights:[[-12,35,0,'#ffe9a0',30,0],[12,35,0,'#ffe9a0',30,0],[0,34,6,P.gold,18,0]]}));}
  // switch gate: a tall gatehouse; the portcullis winds up and disappears inside it while the big gear on its face turns
  {const fr=V(-15,0,-6,15,46,6),g=V(-9,0,-1,9,18,1),gr=V(-7,22,4,7,37,8),gb=V(-7,22,-8,7,37,-4);
   gpil(fr,-1,34);gpil(fr,1,34);for(let x=-9;x<=9;x++)for(let y=19;y<=40;y++)for(let z=-4;z<=4;z++){const slot=Math.abs(z)<=1&&y<=40;if(slot&&y<40&&Math.abs(x)<=9&&Math.abs(z)<=1&&y>19)continue;put(fr,x,y,z,y===19?P.dk:y===40?P.hi:(y%7===0)?P.dk:(x+y*3)%7===0?P.sd:P.st);}
   for(let x=-14;x<=14;x++)for(let y=35;y<=40;y++)for(let z=-5;z<=5;z++){if(Math.abs(x)<=9&&Math.abs(z)<=4)continue;put(fr,x,y,z,y===40?P.hi:P.st);}
   for(let x=-14;x<=14;x++)for(let z=-5;z<=5;z++){const mer=(Math.floor((x+14)/3)%2===0)&&(Math.abs(z)===5||Math.abs(x)>=13);if(mer)for(let y=41;y<=43;y++)put(fr,x,y,z,y===43?P.hi:P.st);}
   for(let x=-9;x<=9;x++){put(fr,x,19,4,P.iron);put(fr,x,19,-4,P.iron);}for(let x=-9;x<=9;x+=3)for(const fz of [-4,4]){put(fr,x,18,fz,P.iron);}
   for(const fz of [-5,5])for(let x=-7;x<=7;x++)for(let y=23;y<=36;y++){const r=Math.hypot(x,y-29.5);if(r>7.2||r<6.2)continue;put(fr,x,y,fz,P.dk);}
   lant(fr,-12,35);lant(fr,12,35);
   for(let x=-9;x<=9;x++)for(let y=0;y<=18;y++){const bar=x%3===0,cr=y===3||y===9||y===15;if(!bar&&!cr)continue;put(g,x,y,0,bar&&y<2?'#e8e4f8':cr?P.iron:'#3a3846',bar&&y<2?1:0);}
   for(const [gv,gz,fz] of [[gr,6,1],[gb,-6,-1]]){for(let a=0;a<36;a++){const an=a/36*6.283;for(let r=1;r<=6;r++){if(r<5&&a%6)continue;put(gv,Math.round(Math.cos(an)*r),29+Math.round(Math.sin(an)*r),gz,r===6&&a%3===0?P.gold:r===1?P.gold:P.iron,r===6&&a%3===0||r===1?1:0);}}for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)put(gv,x,29+y,gz+fz,'#ffffff',1);}
   reg('door_gate_'+th,model('Switch gate','door',46,[part('fr',fr,[0,0,0],-1,{noise:.03}),part('g',g,[0,0,0],-1,{noise:0}),part('gr',gr,[0,29.5,6],-1,{noise:0}),part('gb',gb,[0,29.5,-6],-1,{noise:0})],{cat:'Doors',info:'Opened by a lever or pressure plate: the gear turns and the portcullis winds up into the gatehouse',anims:['Idle','Open'],lights:[[-12,39,0,'#ffe9a0',30,0],[12,39,0,'#ffe9a0',30,0],[0,29,7,P.gold,18,0]]}));}
  // great door (crystal) / sun gate (dunes): the boss gates
  if(th==='dunes'){const fr=V(-22,0,-4,22,38,4),sl=V(-15,0,-2,15,31,2);
   pil(fr,-21,-16,36,-4,4,P);pil(fr,16,21,36,-4,4,P);for(const sx of [-18.5,18.5])for(let k=0;k<4;k++)for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++)if(Math.abs(x)+Math.abs(z)<=2-k*.5)put(fr,Math.round(sx)+x,37+k,z,k===3?'#ffffff':P.gold,1);
   for(let x=-15;x<=15;x++)for(let y=32;y<=36;y++)for(let z=-4;z<=4;z++)put(fr,x,y,z,y===36?P.hi:y===32?P.dk:(x+40)%4===0?P.sd:P.st);for(let x=-12;x<=12;x+=3)put(fr,x,34,4,P.gl,1);
   for(let x=-15;x<=15;x++)for(let y=0;y<=31;y++){const r=Math.hypot(x,y-17),an=Math.atan2(y-17,x),ray=r>9&&r<14&&Math.abs(Math.sin(an*6))>.93,sock=[[-9,25],[0,28],[9,25]].some(([sx,sy])=>Math.hypot(x-sx,y-sy)<2.6);
    for(let z=-2;z<=2;z++)put(sl,x,y,z,sock&&z===2?'#2a1a0a':(r<8&&z===2)?(r>6.6?P.gold:Math.abs(Math.sin(an*3+r))>.7?'#ffe080':P.gold):ray&&z===2?P.gold:(y%6===0)?P.dk:(x+y*3)%7===0?P.sd:P.st,(r<8||ray)&&z===2?1:0);}
   const parts=[part('fr',fr,[0,0,0],-1,{noise:.03}),part('slab',sl,[0,0,0],-1,{noise:.03})];
   [[-9,25],[0,28],[9,25]].forEach(([sx,sy],i)=>{const s=V(sx-3,sy-3,2,sx+3,sy+3,4);for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){const r=Math.hypot(x,y);if(r>2.7)continue;put(s,sx+x,sy+y,3,r<1.2?'#ffffff':r<2?P.gold:'#ff8a2a',1);}parts.push(part('s'+(i+1),s,[sx,sy,3],1,{noise:0}));});
   reg('sungate',model('Sun Gate','door',38,parts,{cat:'Doors',info:'Boss gate of Windy Dunes: needs all three sun seals',anims:['Idle','Seals','Open'],lights:[[0,17,6,'#ffd34e',40,0]]}));}
  else if(th==='frost'){// Frost Gate: a wall of glacier ice between two snow-capped crags; three beacon bowls on the lintel light up one by one
   const fr=V(-23,0,-6,23,44,6),ic=V(-16,0,-3,16,33,3),B=[0,1,2].map(i=>V(-14+i*14-3,36,-3,-14+i*14+3,44,3));
   for(const sx of [-1,1])for(let y=0;y<=40;y++)for(let x=16;x<=23;x++)for(let z=-6;z<=6;z++){const X=x*sx,n=(hx(X+40,y,z+40)%100)/100,w=23-(y>30?(y-30)*.35:0)+n,dz=6-(y>34?(y-34)*.5:0)+n*.5;if(x>w||Math.abs(z)>dz)continue;
    const cap=y>36-n*3||(y>30&&hx(X,y,z)%3===0&&(x>21||Math.abs(z)>4));put(fr,X,y,z,cap?(hx(X,y,z)%5?'#f4f8ff':'#d8e6f8'):(y+Math.floor(x*.5))%7===0?P.dk:hx(X,y,z)%4?P.st:P.sd);}
   for(let x=-16;x<=16;x++)for(let y=33;y<=36;y++)for(let z=-5;z<=5;z++){if(y===36&&Math.abs(z)>4)continue;put(fr,x,y,z,y===36?'#f4f8ff':y===33?P.dk:(x+40)%5===0?P.sd:P.st);}
   for(let x=-15;x<=15;x+=2)for(let k=0;k<2+hx(x,1)%3;k++)put(fr,x,32-k,5,k?'#c8f0ff':'#e8fbff',1);
   for(const i of [0,1,2]){const cx=-14+i*14;for(let y=36;y<=38;y++)for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const r=Math.hypot(x,z);if(r>2.6+(y-36)*.4)continue;if(y===38&&r<2.4)continue;put(fr,cx+x,y,z,y===36?P.dk:P.iron);}
    for(let y=37;y<=43;y++){const r=Math.max(0,2.2-(y-37)*.35);for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const d=Math.hypot(x,z);if(d>r+.3)continue;put(B[i],cx+x,y,z,y>41?'#fff6c8':d<r*.5?'#fff0a0':y>39?'#ffb030':'#ff6a1a',1);}}}
   for(let x=-16;x<=16;x++)for(let y=0;y<=33;y++)for(let z=-3;z<=3;z++){const n=hx(x+50,y,z+50)%100,edge=Math.abs(z)===3||Math.abs(x)===16,frozen=Math.hypot(x+5,y-14)<3.2||Math.hypot(x-7,y-22)<2.2;
    put(ic,x,y,z,frozen&&Math.abs(z)<2?'#3a4458':Math.abs(Math.sin(x*.35+y*.21))<.08?'#ffffff':edge?(n<50?'#9adcfc':'#b8ecff'):n<40?'#5aaee0':n<75?'#4a9ad0':'#7ac8f0',edge&&n<10?1:0);}
   for(const fz of [-4,4])for(let x=-3;x<=3;x++)for(let y=14;y<=20;y++){const r=Math.hypot(x,(y-17)*1.1);if(r>3.4||r<2.2)continue;put(ic,x,y,fz>0?3:-3,P.rune,1);}
   reg('frostgate',model('Frost Gate','door',44,[part('fr',fr,[0,0,0],-1,{noise:.03}),part('ice',ic,[0,0,0],-1,{noise:.02}),...B.map((v,i)=>part('b'+(i+1),v,[-14+i*14,37,0],-1,{noise:0}))],{cat:'Doors',info:'Boss gate of Frostbite Peaks: light the three summit beacons and the ice melts away',anims:['Idle','Beacons','Open'],lights:[[0,16,5,'#7ad8ff',36,1],[-14,40,0,'#ffb04a',26,2],[0,40,0,'#ffb04a',26,3],[14,40,0,'#ffb04a',26,4]]}));}
  else if(th==='crystal'){const fr=V(-22,0,-4,22,40,4),L=V(-15,0,-2,0,32,2),R=V(0,0,-2,15,32,2),kh=V(-4,12,2,4,22,5);
   pil(fr,-21,-16,38,-4,4,P);pil(fr,16,21,38,-4,4,P);for(const sx of [-18.5,18.5])for(let k=0;k<7;k++)put(fr,Math.round(sx),39+k*.6|0,0,k>4?'#ffffff':P.gl,1);
   for(let x=-15;x<=15;x++)for(let y=33;y<=38;y++)for(let z=-4;z<=4;z++){if(y<36&&Math.hypot(x,(y-18)*.9)<16)continue;put(fr,x,y,z,y===38?P.hi:(x+40)%4===0?P.sd:P.st);}
   for(const [v,s] of [[L,-1],[R,1]])for(let y=0;y<=32;y++)for(let x=0;x<=15;x++){const X=x*s;if(y>18&&Math.hypot(X,(y-18)*.9)>15.5)continue;const facet=((x>>1)+(y>>2))%2,vein=Math.abs(X*.6-y*.35+5)%7<.8;for(let z=-1;z<=1;z++)put(v,X,y,z,vein&&z===1?'#ffffff':facet?'#3a3870':'#5a58a0',vein&&z===1?1:0);if(x===0)for(let z=-1;z<=1;z++)put(v,X,y,z,P.iron);}
   for(let x=-4;x<=4;x++)for(let y=12;y<=22;y++){const r=Math.hypot(x,(y-17)*.8);if(r>4.6)continue;const hole=(x===0&&y>=14&&y<=18)||(Math.abs(x)<=1&&y>=17&&y<=19);put(kh,x,y,3,hole?'#0a0818':r>3.6?'#e8e4ff':P.gl,hole?0:1);}
   const lk=[];for(const s of [-1,1]){const v=V(s*12-3,6,2,s*12+3,12,5);for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(Math.abs(x)+Math.abs(y)<=3)put(v,s*12+x,9+y,3,Math.abs(x)+Math.abs(y)===3?'#e8e4ff':'#7ae8ff',1);lk.push(part(s<0?'lkL':'lkR',v,[s*12,9,3],s<0?1:2,{noise:0}));}
   reg('greatdoor',model('Great Crystal Door','door',40,[part('fr',fr,[0,0,0],-1,{noise:.03}),part('L',L,[-15,0,0],-1,{noise:.03}),part('R',R,[15,0,0],-1,{noise:.03}),part('kh',kh,[0,17,3],-1,{noise:0}),...lk],{cat:'Doors',info:'Boss gate of Crystal Hollows: needs the great key and both crystal levers',anims:['Idle','Open'],lights:[[0,17,6,'#7ae8ff',40,0]]}));}
  // shifting maze wall column (one block)
  {const v=V(-2,0,-2,7,19,7),o=THEME;THEME=th;for(let k=0;k<3;k++)blockVox(v,0,k,0,k===2?MAZEL[th][0]:MAZEL[th][1]);THEME=o;
   // same rough faces as maze walls in the level
   for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])for(let u=0;u<6;u++)for(let y=0;y<18;y++){const fx=dx?(dx>0?5:0):u,fz=dz?(dz>0?5:0):u,i=ix(v,fx,y,fz);if(i<0||!v.a[i])continue;const n=rnz(dx?fz:fx,y,dx?(dx>0?11:13):(dz>0?17:19),2.6)*.8+(hx(fx,y,fz)%100)/500;
    if(n<.26)v.a[i]=0;else if(n>.67){const o1=ix(v,fx+dx,y,fz+dz);if(o1>=0&&!v.a[o1])v.a[o1]=v.a[i];}}
   reg('mwall_'+th,model('Maze wall','prop',18,[part('w',v,[3,0,3],-1,{noise:.03})],{cat:'Doors',info:'Shifting maze wall: built from the ground around it, levers and plates raise and lower it'}));}
  // crumbling tile
  {// a natural slab in four jagged chunks: cracked top, chipped rim, pebbles, a rubble cone underneath
   const Q=[0,1,2,3].map(()=>V(-1,-3,-1,6,5,6)),cut=(x,z)=>{const a=2.5+Math.sin(z*1.7+th.length)*.7,b=2.5+Math.cos(x*1.3+th.length)*.7;return [x<a?0:1,z<b?0:1];};
   for(let y=-3;y<=5;y++)for(let x=0;x<=5;x++)for(let z=0;z<=5;z++){const rim=Math.max(Math.abs(x-2.5),Math.abs(z-2.5));if(y<2&&rim>2.5-(2-y)*.8+(hx(x,y,z)%3)*.3)continue;if(y===5&&rim>2&&hx(x,z,th.length)%3===0)continue;
    const [qx,qz]=cut(x,z),q=qx+qz*2,edge=(()=>{const [ax,az]=cut(x+1,z),[bx,bz]=cut(x,z+1);return ax!==qx||bz!==qz;})(),c=y===5?(edge?'#1a1210':hx(x,z,4)%5===0?P.st:P.hi):y>=3?(edge&&y===4?'#2a1a10':P.st):hx(x,y,z)%3?P.dk:P.st;put(Q[q],x,y,z,c);}
   for(let i=0;i<5;i++){const x=hx(i,th.length)%6,z=hx(i,3)%6,[qx,qz]=cut(x,z);put(Q[qx+qz*2],x,6,z,i%2?P.st:P.dk);}
   reg('crumb_'+th,model('Crumbling floor','crumb',6,Q.map((v,i)=>part('q'+i,v,[(i%2)*3+1.5-3,2,(i>>1)*3+1.5-3],-1,{noise:.04})),{cat:'Platforms',info:'Shakes, then falls a moment after you step on it',anims:['Idle','Shake']}));}
 }
 // lever: stone plinth, iron quadrant with notches, wooden arm with iron bands and a grip, a lamp that turns green
 {const b=V(-5,0,-6,5,10,6),h=V(-2,0,-2,2,20,2),lp=V(-2,0,-6,2,4,-3),lpG=V(-2,0,-6,2,4,-3);
  for(let x=-4;x<=4;x++)for(let y=0;y<=3;y++)for(let z=-4;z<=4;z++){if(y===3&&(Math.abs(x)===4||Math.abs(z)===4))continue;put(b,x,y,z,y===0?'#4a4856':stoneC(x,y,z));}
  for(let a2=0;a2<=18;a2++){const an=-1.0+a2/18*2.0;for(const x of [-2,2]){put(b,x,4+Math.cos(an)*3,Math.sin(an)*3,'#5a5866');if(a2%4===0)put(b,x,4+Math.cos(an)*3.6,Math.sin(an)*3.6,'#c8ccd8');}}
  for(const x of [-2,2])for(let y=4;y<=6;y++)put(b,x,y,0,'#3a3846');box(b,-2,4,0,2,4,0,'#8a8898');put(b,-3,4,0,'#c8903a');put(b,3,4,0,'#c8903a');
  for(let y=0;y<=12;y++)put(h,0,4+y,0,y%4===1?'#5a5866':y%2?'#8a5a2a':'#7a4a24');for(const z of [-1,1])put(h,0,5,z,'#5a5866');
  for(let x=-1;x<=1;x++)for(let y=12;y<=14;y++)for(let z=-1;z<=1;z++)if(Math.abs(x)+Math.abs(z)+Math.abs(y-13)<3)put(h,x,4+y,z,y===14?'#ffd0dc':'#ff4d6d',1);
  for(const [v,c] of [[lp,'#ff3a3a'],[lpG,'#5aff7a']]){box(v,-1,1,-5,1,3,-5,'#3a3846');put(v,0,2,-6,c,1);put(v,0,3,-5,'#3a3846');}
  reg('lever',model('Lever','lever',12,[part('b',b,[0,0,0],-1,{noise:.03}),part('h',h,[0,4,0],-1,{noise:0}),part('lamp',lp,[0,2,-5],-1,{noise:0,alt:lpG})],{cat:'Doors',info:'Pull it to open switch gates or shift maze walls',anims:['Idle','Pull'],lights:[[0,2,-6,'#ffb84d',10,2]]}));}
 // pressure plate: a stone frame, a round plate with concentric ridges and a rune; dust lies in the grooves and floats away when pressed
 {const b=V(-7,0,-7,7,2,7),t=V(-6,0,-6,6,2,6),tG=V(-6,0,-6,6,2,6);
  for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){const e=Math.max(Math.abs(x),Math.abs(z));put(b,x,0,z,'#3a3846');if(e>=6)put(b,x,1,z,(Math.abs(x)===7&&Math.abs(z)===7)?'#c8903a':stoneC(x+z,1,0));}
  for(const [v,g] of [[t,'#ffd34e'],[tG,'#fff3a0']])for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){const r=Math.hypot(x,z);if(r>5.8)continue;const ring=Math.floor(r*1.3)%2,rune=(r<1.6)||(Math.abs(x)<=.5&&r<3)||(Math.abs(z)<=.5&&r<3);put(v,x,0,z,'#5a5866');put(v,x,1,z,rune?g:r>5?'#6a6878':ring?'#9a98a8':'#7a7888',rune?1:0);}
  const DU=[];for(let i=0;i<8;i++){const an=i/8*6.283+.3,rr=2.4+(i%3)*1.1,cx=Math.cos(an)*rr,cz=Math.sin(an)*rr,v=V(Math.floor(cx-2),1,Math.floor(cz-2),Math.ceil(cx+2),4,Math.ceil(cz+2));
   for(let k=0;k<3;k++)put(v,cx+(hx(i,k)%3)-1,2,cz+(hx(i,k,3)%3)-1,k%2?'#c8b898':'#a89878');DU.push(part('d'+i,v,[cx,2,cz],-1,{noise:0}));}
  reg('plate',model('Pressure plate','plate',4,[part('b',b,[0,0,0],-1,{noise:.03}),part('t',t,[0,1,0],-1,{noise:0,alt:tG}),...DU],{cat:'Doors',info:'Step on it to trigger gates and maze walls',anims:['Idle','Press']}));}
 // monster seal: two carved rune obelisks hold an arcane ring (six arcs, a counter-turning inner ring and an eye sigil)
 // in front of a shimmering veil. It rises from the ground to shut; to open, the ring spins up and flares, bursts into flying arcs,
 // the veil collapses and the obelisks sink away.
 {const CX=0,CY=10.5,PK='#ff6ad8',PK2='#ffb0f0',PU='#8a3ab8';
  const po=V(-10,0,-3,10,21,3);for(const sx of [-1,1]){for(let y=0;y<=19;y++){const w=y<2?1.6:y>16?Math.max(0,1.2-(y-16)*.4):1.1;for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){if(Math.abs(x)>w+.4||Math.abs(z)>w+.4)continue;const fr=z>=Math.floor(w),rn=fr&&x===0&&y>2&&y<16&&(y%3!==0);put(po,sx*8+x,y,z,rn?PK:y<2?'#4a4458':stoneC(x+sx*8,y,z),rn?1:0);}}put(po,sx*8,20,0,PK,1);put(po,sx*8,21,0,'#ffffff',1);
   for(let x=6.6;x<=7.2;x+=.5)put(po,sx*x,CY,0,PK2,1);}
  const ve=V(-7,0,-1,7,20,1);for(let x=-6;x<=6;x++)for(let y=1;y<=19;y++){const band=(x+40)%3===0,spark=hx(x+9,y,3)%9===0;if(!band&&!spark)continue;put(ve,x,y,0,spark?'#ffffff':(y+x)%4===0?PK2:PU,1);}
  const OA=[];for(let i=0;i<6;i++){const v=V(-8,2,-1,8,19,2);for(let a=0;a<24;a++){const an=(i+a/24)/6*6.283;if(a<1||a>23)continue;for(const r of [6,6.6])put(v,CX+Math.cos(an)*r,CY+Math.sin(an)*r,1,a%6===3?'#ffffff':r>6.3?PK:PK2,1);if(a===12)put(v,CX+Math.cos(an)*7.4,CY+Math.sin(an)*7.4,1,'#ffffff',1);}OA.push(part('o'+i,v,[CX,CY,1],-1,{noise:0}));}
  const r1=V(-6,4,-1,6,17,2);for(let a=0;a<48;a++){const an=a/48*6.283;put(r1,CX+Math.cos(an)*4,CY+Math.sin(an)*4,1,a%4===0?'#ffffff':PU,1);if(a%8===0)for(let r=4.4;r<=5;r+=.5)put(r1,CX+Math.cos(an)*r,CY+Math.sin(an)*r,1,PK2,1);}
  const sg=V(-4,6,-1,4,15,3);for(let x=-3;x<=3;x++)for(let y=-2;y<=2;y++){const e=(x/3.2)**2+(y/(1.9*(1-Math.abs(x)/4)+.3))**2;if(e>1)continue;const d=Math.hypot(x,y);put(sg,CX+x,CY+y,2,d<.8?'#1a0a20':d<1.6?'#ffd34e':e>.7?PK:'#ffe8fa',1);}
  reg('runeseal',model('Monster seal','door',21,[part('po',po,[0,0,0],-1,{noise:.03}),part('veil',ve,[0,10,0],-1,{noise:0}),...OA,part('r1',r1,[CX,CY,1],-1,{noise:0}),part('sg',sg,[CX,CY,2],-1,{noise:0})],{cat:'Doors',info:'Slams shut during lock-in battles and bursts open once every foe is beaten',anims:['Idle','Open'],lights:[[0,10.5,3,'#ff6ad8',34,0]]}));}
 // flying carpet platform (dunes) and floating crystal slab (crystal)
 {// flying carpet: eight strips that ripple in a wave; gold border with a running motif, deep red field, a teal medallion,
  // corner lozenges, gold tassels at both ends and a trail of sparkles underneath
  const CS=[],CR=(x,z)=>{const ax=Math.abs(x),az=Math.abs(z);if(ax>=8||az>=12)return ax>=8&&az>=12?'#ffd34e':((x+z+40)%3===0?'#ffe080':'#c89020');
   if(ax===7||az===11)return '#1a3a6a';const md=Math.abs(x)*1.2+Math.abs(z)*.9;if(md<2.2)return '#ffd34e';if(md<4.6)return (Math.round(md*2)%2)?'#2ab8b0':'#1a7a8a';if(md<5.4)return '#ffd34e';
   const cx=ax-5,cz=az-8.5;if(Math.abs(cx)+Math.abs(cz)<2.2)return Math.abs(cx)+Math.abs(cz)<1?'#ffd34e':'#2ab8b0';return (Math.abs(Math.sin(x*.9)*Math.cos(z*.7))>.6)?'#a8283a':((x+z)%4===0?'#c83a4a':'#7a1a2a');};
  for(let i=0;i<8;i++){const z0=-13+i*3.25,z1=z0+3.25,v=V(-10,-2,Math.floor(z0)-2,10,2,Math.ceil(z1)+2);for(let x=-9;x<=9;x++)for(let z=Math.ceil(z0);z<Math.ceil(z1);z++){if(z<-12||z>12)continue;put(v,x,0,z,CR(x,z),Math.abs(x)>=8&&(x+z)%4===0?1:0);put(v,x,-1,z,'#4a1018');}
   if(i===0||i===7){const zz=i?13:-13,sz=i?1:-1;for(let x=-8;x<=8;x+=2)for(let k=0;k<3;k++)put(v,x,-k*.4,zz+sz*k,k===2?'#ffe080':'#c89020',k===2?1:0);}
   CS.push(part('c'+i,v,[0,0,(z0+z1)/2],-1,{noise:0}));}
  const sp=V(-8,-6,-12,8,-1,12);for(let k=0;k<26;k++)put(sp,(hx(k,1)%17)-8,-2-hx(k,2)%4,(hx(k,3)%25)-12,k%3?'#ffe080':'#7ae8ff',1);
  reg('mplat_dunes',model('Flying carpet','carpet',6,[...CS,part('sp',sp,[0,-3,0],-1,{noise:0})],{cat:'Platforms',info:'A magic carpet that glides over the quicksand',anims:['Idle'],lights:[[0,-3,0,'#ffd98a',22,8]]}));}
 {const v=V(-9,-5,-9,9,1,9);for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const r=Math.max(Math.abs(x),Math.abs(z));put(v,x,1,z,r>=8?'#7ae8ff':(x+z)%4===0?'#c8a8ff':'#4a4880',r>=8?1:0);for(let y=-5;y<=0;y++){if(r>8-(-y)*1.4)continue;put(v,x,y,z,y<-3?'#ff6ad8':'#3a3870',y<-3?1:0);}}
  reg('mplat_crystal',model('Floating crystal slab','plat',6,[part('c',v,[0,0,0],-1,{noise:0})],{cat:'Platforms',info:'A slab of crystal that drifts across the chasm',anims:['Idle']}));}
 // launch pads: sand geyser (dunes) / crystal spring (crystal)
 {// sand geyser: a cracked sand mound with a wet crater and pebbles; the crater holds bubbling water
  const b=V(-8,0,-8,8,5,8),t=V(-4,0,-4,4,3,4);for(let x=-8;x<=8;x++)for(let z=-8;z<=8;z++){const r=Math.hypot(x,z)+(hx(x+20,0,z+20)%3)*.3;if(r>7.8)continue;const hh=Math.round(r<3.4?1:r<5.4?3.4-(r-3.4)*.2+1:3.2-(r-5.4)*1.2);
   for(let y=0;y<=hh;y++){const top=y===hh,crack=top&&Math.abs(Math.sin(Math.atan2(z,x)*5+r))<.12;put(b,x,y,z,r<4.2?(top?'#8a6a3a':'#7a5a30'):crack?'#a8743f':top?(hx(x,z)%4?'#f0d098':'#e0b87a'):'#d8a868');}}
  for(let k=0;k<9;k++){const an=k/9*6.283,r=4.6+(k%3)*.6;put(b,Math.cos(an)*r,4,Math.sin(an)*r,k%2?'#a8a2b4':'#c8b898');}
  for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const r=Math.hypot(x,z);if(r>3.4)continue;put(t,x,2,z,r<1.2?'#ffffff':hx(x,z,5)%3?'#5ab8ff':'#bfe8ff',1);}
  reg('pad_dunes',model('Sand geyser','pad',6,[part('b',b,[0,0,0],-1,{noise:.04}),part('t',t,[0,1,0],-1,{noise:0}),...JETP('#5ab8ff','#bfe8ff','#ffffff')],{cat:'Platforms',info:'Step on it to be blasted up to high ledges',anims:['Idle','Launch'],lights:[[0,3,0,'#7ac8ff',16,1]]}));}
 {// crystal spring: a dark rock basin ringed with crystals, a glowing pool
  const b=V(-9,0,-9,9,10,9),t=V(-4,0,-4,4,3,4);for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){const r=Math.hypot(x,z)+(hx(x+30,0,z+30)%3)*.3;if(r>7)continue;const hh=r<4?1:Math.round(3-(r-4)*.5);for(let y=0;y<=hh;y++)put(b,x,y,z,hx(x,y,z)%3?'#3a3870':'#2e2c58');}
  for(let k=0;k<7;k++){const an=k/7*6.283+.4,r=5;xtalV(b,Math.cos(an)*r,2,Math.sin(an)*r,3+(k%3)*1.5,.9,Math.cos(an)*.5,1,Math.sin(an)*.5,['#7ae8ff','#c8a8ff','#ff9ee8'][k%3]);}
  for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const r=Math.hypot(x,z);if(r>3.6)continue;put(t,x,2,z,r<1.2?'#ffffff':(Math.round(r*2)%2)?'#7ae8ff':'#c8f4ff',1);}
  reg('pad_crystal',model('Crystal spring','pad',6,[part('b',b,[0,0,0],-1,{noise:.03}),part('t',t,[0,1,0],-1,{noise:0}),...JETP('#7ae8ff','#c8a8ff','#e8fcff')],{cat:'Platforms',info:'A spring in a crystal basin that launches you high',anims:['Idle','Launch'],lights:[[0,3,0,'#7ae8ff',20,1]]}));}
 // pickups: sun seal, door key, great key, blueprint, scarab charm, parcel
 {const v=V(-6,-6,-1,6,6,1);for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){const r=Math.hypot(x,y),an=Math.atan2(y,x),ray=r>3.6&&r<6.2&&Math.abs(Math.sin(an*4))>.85;if(r<3.6||ray)for(let z=-1;z<=1;z++)put(v,x,y,z,r<1.3?'#ffffff':r<2.4?'#ffe080':r<3.6?'#ffd34e':'#ff8a2a',1);}
  reg('seal',model('Sun seal','pickup',12,[part('s',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'Three of these open the Sun Gate',anims:['Spin'],lights:[[0,0,2,'#ffd34e',24,0]]}));}
 {const v=V(-2,-6,-1,4,6,1);for(let y=-6;y<=2;y++)put(v,0,y,0,'#c8843a');for(const [x,y] of [[1,-6],[2,-6],[1,-4],[2,-4]])put(v,x,y,0,'#c8843a');for(let x=-2;x<=2;x++)for(let y=2;y<=6;y++){const r=Math.hypot(x,y-4);if(r<=2.4&&r>=1.1)put(v,x,y,0,'#e8a850',1);}
  reg('dkey',model('Door key','pickup',12,[part('k',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'Opens one key door in this level',anims:['Spin']}));}
 {const v=V(-4,-10,-1,6,10,1);for(let y=-10;y<=3;y++)for(const x of [0,1])put(v,x,y,0,(y+20)%3?'#7ae8ff':'#c8a8ff',1);for(const [x,y] of [[2,-10],[3,-10],[4,-10],[2,-7],[3,-7],[2,-5]])put(v,x,y,0,'#7ae8ff',1);for(let x=-4;x<=5;x++)for(let y=3;y<=10;y++){const r=Math.hypot(x-.5,y-6.5);if(r<=4.2&&r>=2)put(v,x,y,0,r>3.4?'#ffffff':'#ff6ad8',1);}
  reg('gkey',model('Great key','pickup',20,[part('k',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'Unlocks the Great Crystal Door',anims:['Spin'],lights:[[0,4,2,'#7ae8ff',24,0]]}));}
 {const v=V(-6,-3,-3,6,3,3);for(let x=-6;x<=6;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++){const r=Math.hypot(y,z);if(r>3.2)continue;const end=Math.abs(x)>=5;put(v,x,y,z,end?'#c89020':r>2.4?((x+40)%3===0?'#ffffff':'#3a7bd5'):'#2a5ab0',end?0:(x+40)%3===0&&r>2.4?1:0);}
  reg('bp',model('Blueprint','pickup',8,[part('b',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'A level-exclusive armour or weapon plan. Any village smith can forge it',anims:['Spin'],lights:[[0,0,0,'#5aa8ff',20,0]]}));}
 {const v=V(-4,-1,-5,4,4,5);el2:for(let x=-4;x<=4;x++)for(let y=0;y<=3;y++)for(let z=-4;z<=4;z++){const q=(x/3.6)**2+((y-.5)/3)**2+(z/4.4)**2;if(q>1)continue;put(v,x,y,z,x===0&&y>1?'#ffd34e':z>2?'#1a8a7a':y>2?'#3ad8c8':'#2aa898',x===0&&y>1?1:0);}for(const s of [-1,1])for(let k=0;k<3;k++)put(v,s*(4+k%2),0,-2+k*2,'#c89020');put(v,0,2,5,'#ffd34e',1);
  reg('charm',model('Scarab charm','pickup',8,[part('c',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'One of Zahra\'s lost charms',anims:['Spin'],lights:[[0,2,0,'#3ad8c8',18,0]]}));}
 {const v=V(-4,0,-4,4,7,4);for(let x=-4;x<=4;x++)for(let y=0;y<=7;y++)for(let z=-4;z<=4;z++){if(Math.abs(x)<4&&Math.abs(z)<4&&y>0&&y<7)continue;const rib=x===0||z===0;put(v,x,y,z,rib?'#ff4d6d':'#c8945a');}for(const [x,z] of [[-1,0],[1,0],[0,-1],[0,1]])put(v,x,8,z,'#ff4d6d');put(v,0,8,0,'#ff8aa8',1);
  reg('parcel',model('Crystal lantern parcel','pickup',10,[part('p',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'A delivery for the miner camp',anims:['Spin']}));}
 // cage with a lock (rescue quest)
 {// iron cage: stone plinth, solid rings, evenly spaced bars, a domed top with a hook, a barred door with hinges and a padlock
  const v=V(-9,0,-9,9,28,10),lk=V(-2,2,7,7,12,13),IR='#5a5868',IR2='#7a7888',ring=(y,r,c)=>{for(let a=0;a<120;a++){const an=a/120*6.283;put(v,Math.cos(an)*r,y,Math.sin(an)*r,c);}};
  for(let x=-8;x<=8;x++)for(let z=-8;z<=8;z++){const d=Math.hypot(x,z);if(d<=8.2)put(v,x,0,z,d>7.4?'#8a8496':hx(x,z)%3?'#6e6880':'#7e788e');if(d<=7.2)put(v,x,1,z,'#4a3a2a');}
  for(const y of [2,11,19])ring(y,7.4,y===11?IR:IR2);
  for(let i=0;i<16;i++){const an=i/16*6.283,door=Math.abs(an-PI/2)<.45;for(let y=2;y<=19;y++)put(v,Math.cos(an)*7.4,y,Math.sin(an)*7.4,door&&y>2&&y<19?IR2:IR);}
  for(let i=0;i<8;i++){const an=i/8*6.283;for(let k=0;k<=12;k++){const q=k/12,r=7.4*Math.cos(q*PI/2),y=19+Math.sin(q*PI/2)*5.5;put(v,Math.cos(an)*r,y,Math.sin(an)*r,IR);}}
  ring(24.4,1.4,IR2);for(let y=25;y<=26;y++)put(v,0,y,0,IR);for(let a=0;a<14;a++){const an=a/14*6.283;put(v,0,27+Math.sin(an)*1.3,Math.cos(an)*1.3,'#8a8898');}
  for(const y of [4,16]){put(v,-3,y,7.8,'#3a3846');put(v,-3,y,8.4,'#3a3846');}box(v,2,9,8,3,10,8,'#3a3846');
  // padlock: a thick steel shackle through the hasp, a rounded brass body with rivets, a keyhole plate; cracks appear with each hit
  for(let a=0;a<=20;a++){const an=a/20*PI;for(const dz of [0,.5])put(lk,2.5+Math.cos(an)*1.6,9+Math.sin(an)*2.2,9+dz,a===0||a===20?'#8a8898':'#c8ccd8');}
  for(let x=0;x<=5;x++)for(let y=3;y<=8;y++)for(let z=8;z<=11;z++){const bx=x-2.5,by=y-5.5,round=y<5?Math.hypot(bx,(y-5)*1.4)>2.8:Math.abs(bx)>2.6;if(round)continue;const edge=Math.abs(bx)>2||z===8||z===11||y===8;put(lk,x,y,z,edge?(y===8?'#e8b860':'#a8682a'):'#c8843a');}
  for(const [x,y] of [[0,7],[5,7],[0,4],[5,4]])put(lk,x,y,11.6,'#fff0a0');
  for(let x=1;x<=4;x++)for(let y=4;y<=7;y++)put(lk,x,y,12,(x===2||x===3)&&y>=5&&y<=6?'#1a1008':'#8a5a2a');put(lk,2,4,12,'#1a1008');put(lk,3,4,12,'#1a1008');put(lk,2.5,5.5,12.4,'#ffb84d',1);
  const lc1=V(-1,2,10,6,9,13),lc2=V(-1,2,10,6,9,13);for(const [x,y] of [[1,8],[1,7],[2,6],[1,5]])put(lc1,x,y,12.5,'#2a1408');for(const [x,y] of [[4,8],[5,7],[4,6],[4,5],[3,4],[4,3]])put(lc2,x,y,12.5,'#2a1408');
  reg('cage',model('Locked cage','cage',28,[part('c',v,[0,0,0],-1,{noise:.03}),part('lk',lk,[2.5,9,9],-1,{noise:0}),part('lc1',lc1,[2.5,9,9],'lk',{noise:0}),part('lc2',lc2,[2.5,9,9],'lk',{noise:0})],{cat:'Doors',info:'Hit the lock three times to free whoever is inside',anims:['Idle','Hit']}));}
}

// ===== Level features: Glowroot Mine + Thornwood Hollow models =====
{// ore-lift platform: timber deck, iron frame, chains and a lantern
 {const v=V(-9,-3,-9,9,26,9);for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const e=Math.abs(x)>=8||Math.abs(z)>=8;put(v,x,0,z,e?'#6a6878':(x+40)%3===0?'#4a3420':'#7a5a3a');put(v,x,-1,z,e?'#4a4856':'#3a2818');}
  for(const sx of [-8,8])for(const sz of [-8,8])for(let y=1;y<=26;y++)put(v,sx,y,sz,y%3===0?'#8a8898':'#5a5868');for(let x=-8;x<=8;x++)for(const sz of [-8,8])put(v,x,26,sz,'#6a6878');for(let z=-8;z<=8;z++)for(const sx of [-8,8])put(v,sx,26,z,'#6a6878');
  for(let y=2;y<=4;y++)put(v,6,y,6,y===3?'#ffb84d':'#3a3846',y===3?1:0);
  reg('mplat_mine',model('Ore lift','plat',6,[part('c',v,[0,0,0],-1,{noise:0})],{cat:'Platforms',info:'A rattling ore lift that swings across the chasm',anims:['Idle'],lights:[[6,3,6,'#ffb84d',20,0]]}));}
 // log raft (thornwood)
 {const v=V(-9,-3,-12,9,3,12);for(let k=-2;k<=2;k++){const cx=k*3.6;for(let z=-12;z<=12;z++)for(let y=-3;y<=1;y++)for(let x=-2;x<=2;x++){if(x*x+(y+1)*(y+1)>4.4)continue;const end=Math.abs(z)>=12;put(v,Math.round(cx+x),y,z,end?'#c8a06a':(x+z)%5===0?'#4a2e18':'#6a4a2a');}}
  for(const sz of [-8,8])for(let x=-9;x<=9;x++)put(v,x,2,sz,'#3a5a2a');for(let k=0;k<6;k++)put(v,-6+k*2,2,(k%2?3:-4),k%2?'#7be36b':'#4f8f36');
  reg('mplat_thorn',model('Log raft','plat',6,[part('c',v,[0,0,0],-1,{noise:0})],{cat:'Platforms',info:'A mossy raft of logs drifting across the deep bog',anims:['Idle']}));}
 // steam vent (mine) and bouncy mushroom (thornwood)
 {// steam vent: a rock outcrop with a riveted iron collar, a grate glowing hot underneath, a little pressure valve
  const b=V(-8,0,-8,8,7,8),t=V(-4,0,-4,4,3,4);for(let x=-8;x<=8;x++)for(let z=-8;z<=8;z++){const r=Math.hypot(x,z)+(hx(x+40,0,z+40)%3)*.4;if(r>7.6)continue;const hh=Math.round(r<4.6?2:2.6-(r-4.6)*.6+(hx(x,z,7)%2));for(let y=0;y<=hh;y++)put(b,x,y,z,hx(x,y,z)%4?'#4a4458':'#3a3448');}
  for(let a=0;a<36;a++){const an=a/36*6.283;for(let y=2;y<=4;y++){put(b,Math.cos(an)*4.2,y,Math.sin(an)*4.2,y===4?'#8a8898':'#5a5866');put(b,Math.cos(an)*4.8,y,Math.sin(an)*4.8,a%6===0&&y===3?'#c8ccd8':'#4a4856');}}
  box(b,5,2,-1,6,5,0,'#c8903a');for(let a=0;a<10;a++){const an=a/10*6.283;put(b,5.5+Math.cos(an)*1.3,6,-.5+Math.sin(an)*1.3,'#c83a2a',1);}
  for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++){const r=Math.hypot(x,z);if(r>3.7)continue;const bar=Math.abs(x)%2===0;put(t,x,2,z,bar?'#3a3846':'#ff8a3a',bar?0:1);put(t,x,1,z,'#ffd080',1);}
  reg('pad_mine',model('Steam vent','pad',6,[part('b',b,[0,0,0],-1,{noise:.03}),part('t',t,[0,1,0],-1,{noise:0}),...JETP('#e8ecf4','#c8ccd8','#ffffff',1)],{cat:'Platforms',info:'A blast of steam hurls you up to high ledges',anims:['Idle','Launch'],lights:[[0,3,0,'#ff8a3a',18,1]]}));}
 {const b=V(-5,0,-5,5,8,5),t=V(-8,4,-8,8,12,8);for(let y=0;y<=7;y++){const r=y<1?3.4:y<2?2.8:2.3-(y>5?.2:0);for(let x=-4;x<=4;x++)for(let z=-4;z<=4;z++)if(Math.hypot(x,z)<=r)put(b,x,y,z,y===0?'#4a7a2a':(Math.round(Math.atan2(z,x)*4)+y)%3?'#f4ecd8':'#e8dcc0');}
  for(let a2=0;a2<24;a2++){const an=a2/24*6.283;put(b,Math.cos(an)*3,5,Math.sin(an)*3,'#e8dcc0');put(b,Math.cos(an)*3.4,4,Math.sin(an)*3.4,'#d8ccb0');}
  for(let x=-7;x<=7;x++)for(let z=-7;z<=7;z++){const r=Math.hypot(x,z);if(r>7.3)continue;const h=Math.round((1-(r/7.3)**2)*4);put(t,x,7,z,r>6.4?'#a82a6a':(Math.round(Math.atan2(z,x)*9))%2?'#f0c8d8':'#d8a0b8');for(let y=1;y<=h;y++){const sp=hx(x+20,y,z+20)%6===0&&y===h;put(t,x,7+y,z,sp?'#ffffff':y===h?(r<5?'#ff6ad8':'#e04a9a'):'#c83a8a',sp?1:0);}}
  reg('pad_thorn',model('Bouncy mushroom','pad',8,[part('b',b,[0,0,0],-1,{noise:.03}),part('t',t,[0,7,0],-1,{noise:0})],{cat:'Platforms',info:'Boing! The springy cap throws you high into the air',anims:['Idle','Launch']}));}
 // vault door (mine boss gate), steampunk. A working gear train on the header (tooth counts match pitch radii, so neighbours
 // turn at the right ratio and their teeth interlock), crank gears that drive two pistons, four lock bars that retract into
 // the pillars before the leaves swing, a boiler with two exhaust stacks, steam valves, gauges with moving needles.
 {const fr=V(-25,0,-6,25,58,9),L=V(-15,0,-3,0,32,5),R=V(0,0,-3,15,32,5),BR='#c8903a',BR2='#e8b860',CU='#b8683a',IR='#4a4e5e';
  // spur gear: module 1.6, pitch radius N*0.8, slim teeth (tip .8m, root 1.3m, 38% of the pitch) so the voxel teeth clear each other
  const GM=1.6,GEAR=(N,cx,cy,z,c,c2,hub)=>{const rp=N*GM/2,e=rp+2,v=V(Math.floor(cx-e),Math.floor(cy-e),4,Math.ceil(cx+e),Math.ceil(cy+e),9);
   for(let y=-e;y<=e;y+=.5)for(let x=-e;x<=e;x+=.5){const r=Math.hypot(x,y),an=Math.atan2(y,x),u=((an*N/6.2832+.19)%1+1)%1,tooth=u<.38;
    if(r>rp+.8*GM||(!tooth&&r>rp-1.3*GM))continue;const inner=r<rp-1.3*GM-.9;if(inner&&r>2&&Math.abs(Math.sin(an*(N>7?2.5:1.5)))>.45)continue;
    put(v,cx+x,cy+y,z,r>rp-1.3*GM?c2:r<2?'#3a3446':c);if(r>rp-1.3*GM-1.2&&r<rp-1.3*GM)put(v,cx+x,cy+y,z+1,c2);if(r<2.6&&r>=2)put(v,cx+x,cy+y,z+1,c2);}
   if(hub){for(let k=-1;k<=1;k++)put(v,cx+hub+k*.5,cy,z+1,'#ff8a5a',1);put(v,cx+hub,cy,z+2,'#ffd0a0',1);}return v;};
  // frame: riveted iron pillars and header with brass trim
  for(let x=-24;x<=24;x++)for(let y=0;y<=42;y++)for(let z=-4;z<=4;z++){if(Math.abs(x)<=15&&y<=32)continue;const trim=Math.abs(x)===16||Math.abs(x)===24||y===33||y===42,riv=(z===4)&&((x+y)%4===0);put(fr,x,y,z,trim?(riv?BR2:BR):riv?'#8a8898':(x+y+z)%5===0?'#3e384c':'#5a5468');}
  // boiler drum across the top with brass bands and rivets, two exhaust stacks with flared caps
  for(let x=-21;x<=21;x++)for(let y=39;y<=49;y++)for(let z=-5;z<=5;z++){const r=Math.hypot(y-44,z);if(r>5)continue;const band=Math.abs(x)%7===0,end=Math.abs(x)>=20;put(fr,x,y,z,end?BR:band?(r>4.4&&z>0&&(y%2)?BR2:BR):r>4.3&&(x+y)%3===0?'#d88a5a':CU);}
  for(const sx of [-1,1]){for(let y=49;y<=55;y++)for(let x=-2;x<=2;x++)for(let z=-2;z<=2;z++){const r=Math.hypot(x,z);if(r>1.9)continue;put(fr,sx*9+x,y,z,y===52?BR:r>1.4?'#3a3446':'#2a2630');}for(let x=-3;x<=3;x++)for(let z=-3;z<=3;z++)if(Math.hypot(x,z)<=3&&Math.hypot(x,z)>1.5)put(fr,sx*9+x,56,z,BR2);}
  // pipes down the pillars into the pistons, side steam valves with red handwheels
  for(const sx of [-1,1]){for(let y=8;y<=40;y++){put(fr,sx*22.5,y,5,y%8===0?BR2:CU);put(fr,sx*22.5,y,6,CU);}for(let a2=0;a2<16;a2++){const an=a2/16*6.283;put(fr,sx*22.5+Math.cos(an)*1.6,8+Math.sin(an)*1.6,7,'#c83a2a',1);}box(fr,sx*22.5,8,7,sx*22.5,8,8,'#3a3446');
   box(fr,sx*24,5,4,sx*25,6,5,IR);}
  // gauges on the pillars (the needles are parts)
  const ND=[];for(const sx of [-1,1]){const gx=sx*20,gy=47;for(let a2=0;a2<20;a2++){const an=a2/20*6.283;put(fr,gx+Math.cos(an)*2.3,gy+Math.sin(an)*2.3,6,BR);}for(let y=gy-2;y<=gy+2;y++)for(let x=-1;x<=1;x++)put(fr,gx+x,y,6,'#f4ecd8');put(fr,gx+1.4,gy+1.4,6,'#c83a2a');
   const n=V(gx-3,gy-3,6,gx+3,gy+3,8);for(let k=0;k<=2;k+=.5)put(n,gx,gy+k,7,'#1a1a22');put(n,gx,gy,7,BR2);ND.push(part(sx<0?'nd0':'nd1',n,[gx,gy,7],-1,{noise:0}));}
  // pistons: brass cylinders on the pillars, rods driven by the crank gears
  const PR=[];for(const sx of [-1,1]){const px=sx*18.4;for(let y=2;y<=12;y++)for(let x=-2;x<=2;x++)for(let z=4;z<=9;z++){const r=Math.hypot(x,z-6.5);if(r>2.3)continue;put(fr,px+x,y,z,y===2||y===12||y===7?BR2:r>1.7?BR:'#a8743f');}
   for(let y=0;y<=1;y++)box(fr,px-3,y,4,px+3,y,9,IR);
   const rv=V(Math.floor(px-2),9,4,Math.ceil(px+2),24,9);for(let y=11;y<=20;y++)put(rv,px,y,6.5,y%3?'#c8ccd8':'#e8ecf4');box(rv,px-1,20,6,px+1,21,7,IR);put(rv,px,22,6.5,BR2);PR.push(part(sx<0?'pr0':'pr1',rv,[px,16,6.5],-1,{noise:0}));}
  // leaves: riveted plates, brass bands, interlocking teeth along the seam, valve-wheel locks
  for(const [v,s2] of [[L,-1],[R,1]])for(let y=0;y<=32;y++)for(let x=0;x<=15;x++){const X=x*s2,rv=(x%4===1&&y%4===1),band=y===2||y===31||x===14;for(let z=-1;z<=1;z++)put(v,X,y,z,band?(z===1&&x%3===0?BR2:BR):rv&&z===1?'#c8c4d8':(x+Math.floor(y/8))%2?'#4e5262':'#5a5e6e');if(rv)put(v,X,y,2,'#a8acc0');}
  for(let y=3;y<=30;y++)if(Math.floor(y/3)%2){put(L,1,y,0,'#5a5e6e');put(L,1,y,1,BR);}else{put(R,-1,y,0,'#5a5e6e');put(R,-1,y,1,BR);}
  // a great round hatch ring across both leaves with rivets, copper pipes running to the valves, warning stripes at the foot
  for(let a2=0;a2<120;a2++){const an=a2/120*6.283,x=Math.cos(an)*12.5,y=16+Math.sin(an)*12.5,v=x<0?L:R;if(Math.abs(x)<.6)continue;for(const r of [0,.6])put(v,Math.cos(an)*(12.5+r),16+Math.sin(an)*(12.5+r),2,a2%10===0?'#e8e8f0':r?BR2:BR);}
  for(const [v,s2] of [[L,-1],[R,1]]){for(let y=10;y<=26;y++)put(v,s2*14,y,2,CU);for(let x=11;x<=14;x++)put(v,s2*x,10,2,CU);for(let x=1;x<=14;x++)if(Math.floor((x+40)/2)%2)put(v,s2*x,1,2,'#ffd34e');else put(v,s2*x,1,2,'#2a2630');}
  const kh=V(-8,9,2,8,25,6);for(let a2=0;a2<40;a2++){const an=a2/40*6.283;for(let r=5.6;r<=6.6;r+=.5)put(kh,Math.cos(an)*r,17+Math.sin(an)*r,4,a2%5===0?BR2:BR);}for(let k=0;k<6;k++){const an=k/6*6.283;for(let r=1;r<=5.6;r+=.5)put(kh,Math.cos(an)*r,17+Math.sin(an)*r,4,BR);put(kh,Math.cos(an)*6.1,17+Math.sin(an)*6.1,5,'#e8e8f0');}box(kh,-1,16,4,1,18,5,'#c46bff',1);
  const lk=[];for(const s2 of [-1,1]){const v=V(s2*11-4,3,2,s2*11+4,11,6);for(let a2=0;a2<24;a2++){const an=a2/24*6.283;put(v,s2*11+Math.cos(an)*3,7+Math.sin(an)*3,3,'#c83a2a',1);}for(let k=0;k<4;k++){const an=k/4*6.283;for(let r=0;r<=3;r+=.5)put(v,s2*11+Math.cos(an)*r,7+Math.sin(an)*r,3,'#ffb84d',1);}put(v,s2*11,7,4,'#5ff0ff',1);lk.push(part(s2<0?'lkL':'lkR',v,[s2*11,7,3],s2<0?'L':'R',{noise:0}));}
  // lock bars: four half bars across the leaves, they slide out into the pillars
  const BA=[];for(const y of [14,26])for(const sx of [-1,1]){const v=V(sx<0?-15:2,y-1,2,sx<0?-2:15,y+1,4);for(let x=3;x<=14;x++)for(let yy=y-1;yy<=y+1;yy++)put(v,sx*x,yy,3,yy===y?'#c8ccd8':x%3===0?BR:'#8a8898');put(v,sx*3,y,4,BR2);BA.push(part('ba'+BA.length,v,[0,y,3],-1,{noise:0}));}
  // the gear train
  const GT=[['gC',10,0,38,6,'#a87a30','#d8a850',0],['gL',6,-12.8,38,5,'#8a8898','#b8bcc8',0],['gR',6,12.8,38,5,'#8a8898','#b8bcc8',0],['gL2',8,-18.4,28.3,6,'#a87a30','#d8a850',4],['gR2',8,18.4,28.3,6,'#a87a30','#d8a850',4]];
  const GP=GT.map(([n,N,cx,cy,z,c,c2,hub])=>part(n,GEAR(N,cx,cy,z,c,c2,hub),[cx,cy,z],-1,{noise:0}));
  // axle bosses on the frame behind each gear
  for(const [,,cx,cy] of GT)for(let a2=0;a2<16;a2++){const an=a2/16*6.283;put(fr,cx+Math.cos(an)*1.5,cy+Math.sin(an)*1.5,5,'#3a3446');}
  const ST=[0,1,2,3,4,5,6,7,8,9,10,11].map(()=>V(-3,-3,-3,3,3,3));ST.forEach((v,i)=>{for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)if(x*x+y*y+z*z<=4.5&&hx(x+i,y,z)%3)put(v,x,y,z,(x+y+z)%2?'#f4f4ff':'#d8dce8',1);});
  reg('vaultdoor',model('Vault Door','door',56,[part('fr',fr,[0,0,0],-1,{noise:.03}),part('L',L,[-15,0,0],-1,{noise:.03}),part('R',R,[15,0,0],-1,{noise:.03}),part('kh',kh,[0,17,4],'L',{noise:0}),...lk,...BA,...GP,...PR,...ND,...ST.map((v,i)=>part('st'+i,v,[0,0,0],-1,{noise:0}))],{cat:'Doors',info:'Boss gate of Glowroot Mine: both vault valves must be turned. A working gear train, pistons, lock bars, a boiler and steam',anims:['Idle','Open'],lights:[[0,17,6,'#c46bff',36,3],[-22.5,8,8,'#ff8a5a',14,0],[22.5,8,8,'#ff8a5a',14,0]]}));}
 // great bramble wall (thornwood boss gate): two curtains of woven, twisting vines with bark, big thorns, leaves and roses;
 // three heart pods sit in vine nests. When the hearts are gone the vines wither (alt colours), pull apart and sink.
 {const half=sd=>{const v=V(sd<0?-26:0,0,-7,sd<0?0:26,40,7),w2=V(sd<0?-26:0,0,-7,sd<0?0:26,40,7);
   const vine=(x0,y0,z0,x1,y1,z1,r,ph)=>{const n=Math.ceil(Math.hypot(x1-x0,y1-y0)*2);for(let i=0;i<=n;i++){const q=i/n,x=x0+(x1-x0)*q,y=y0+(y1-y0)*q+Math.sin(q*9+ph)*1.4,z=z0+(z1-z0)*q+Math.cos(q*7+ph)*2.2;
     if(sd<0?x>-.2:x<.2)continue;for(let dx=-r;dx<=r;dx+=.5)for(let dy=-r;dy<=r;dy+=.5)for(let dz=-r;dz<=r;dz+=.5){if(dx*dx+dy*dy+dz*dz>r*r)continue;const g=hx(Math.round(x+dx),Math.round(y+dy),Math.round(z+dz))%5,c=g===0?'#4a2e18':g<3?'#3a5a22':'#2d4a1a',w=g===0?'#3a2a1a':g<3?'#5a4a2a':'#4a3a22';put(v,x+dx,y+dy,z+dz,c);put(w2,x+dx,y+dy,z+dz,w);}
     if(i%5===2){const an=hx(i,Math.round(ph*10))%628/100,tx=x+Math.cos(an)*(r+1),tz=z+Math.sin(an)*(r+1);put(v,tx,y+.5,tz,'#c8b878');put(v,x+Math.cos(an)*(r+2),y+1,z+Math.sin(an)*(r+2),'#ff8aa8',1);put(w2,tx,y+.5,tz,'#8a7a5a');}
     if(i%7===4){const lx=x+(hx(i,3)%3-1)*(r+1),lz=z+r+1;put(v,lx,y,lz,'#5cbf4a');put(v,lx+1,y,lz,'#4fa844');put(w2,lx,y,lz,'#7a6a3a');}}};
   for(let k=0;k<9;k++){const top=38-Math.abs(k-4)*1.2;vine(sd*(2+k*2.6),0,(k%3)-1,sd*(1+k*1.4),top,(k%2)*2-1,k%3===0?2.2:1.6,k*1.7);vine(sd*(24-k*.8),k*4.5,-2+(k%3),sd*1,k*4.5+8,1-(k%3),1.4,k*2.3+1);}
   for(let k=0;k<6;k++){const x=sd*(4+k*3.5),y=6+(k*13)%30;for(let a2=0;a2<10;a2++){const an=a2/10*6.283;put(v,x+Math.cos(an)*1.2,y+Math.sin(an)*1.2,4,a2%2?'#ff6a9a':'#ff9ec4',1);put(w2,x+Math.cos(an)*1.2,y+Math.sin(an)*1.2,4,'#6a4a3a');}put(v,x,y,5,'#ffd34e',1);}
   return [v,w2];};
  const [wl,wlW]=half(-1),[wr,wrW]=half(1);
  const hp=[];[[-12,20],[0,27],[12,20]].forEach(([hx2,hy],i)=>{const v=V(hx2-6,hy-6,1,hx2+6,hy+6,9);
   for(let a2=0;a2<30;a2++){const an=a2/30*6.283;for(const r of [4.4,5.2])put(v,hx2+Math.cos(an)*r,hy+Math.sin(an)*r,4+(a2%3),'#4a2e18');}
   for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-2;z<=2;z++){const X=Math.abs(x),Y=y,q=Math.min(Math.hypot(X-1.6,Y-1.2,z*1.1)/2.4,(X/3.4)**2+((Y+1)/3.8)**2+(z/2.4)**2);if(q>1||Y<-3.6+X*.6)continue;put(v,hx2+x,hy+y,6+z,q<.4?'#ffd0e0':q<.75?'#ff4d8a':'#c8285a',1);}
   hp.push(part('h'+(i+1),v,[hx2,hy,6],i===2?'twR':'twL',{noise:0}));});
  reg('thornwall',model('Great bramble wall','door',40,[part('twL',wl,[-6,0,0],-1,{noise:.04,alt:wlW}),part('twR',wr,[6,0,0],-1,{noise:.04,alt:wrW}),...hp],{cat:'Doors',info:'Boss gate of Thornwood Hollow: withers and parts once all three thorn hearts are destroyed',anims:['Idle','Open'],lights:[[0,24,8,'#ff4d8a',34,0]]}));}
 // thorn heart pod: a pulsing heart caged in brambles
 {// a beating heart with veins and vessels, caged in five spiralling thorny brambles on a root mound with moss and little flowers
  const c=V(-10,0,-10,10,22,10),h=V(-7,2,-6,7,17,6),vs=V(-7,2,-6,7,19,6);
  for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){const d=Math.hypot(x,z);if(d>9.3)continue;const hh=Math.round(2.4-d*.25+(hx(x,z,3)%2));for(let y=0;y<=hh;y++)put(c,x,y,z,y===hh?(hx(x,z,4)%9===0?'#ff9ec4':hx(x,z,5)%3?'#3f8a3a':'#5cbf4a'):'#4a2e18');}
  for(let i=0;i<4;i++){const a0=i/4*6.283;for(let y=1;y<=20;y+=.35){const an=a0+y*.22,r=8-Math.abs(y-10)*.36,x=Math.cos(an)*r,z=Math.sin(an)*r,th=y<4?1:.5;for(let dx=-th;dx<=th;dx+=.5)for(let dz=-th;dz<=th;dz+=.5)put(c,x+dx,y,z+dz,hx(Math.round(x),Math.round(y),i)%4?'#3a5a22':'#4a2e18');
   if(Math.round(y*3)%11===0){const ox=Math.cos(an),oz=Math.sin(an);put(c,x+ox*1.5,y+.5,z+oz*1.5,'#c8b878');put(c,x+ox*2.4,y+1,z+oz*2.4,'#ff8aa8',1);}}}
  for(let a2=0;a2<30;a2++){const an=a2/30*6.283;put(c,Math.cos(an)*2.2,21,Math.sin(an)*2.2,'#3a5a22');}
  const heart=(x,y,z)=>{const X=Math.abs(x+.3),Y=y-9.5,lobe=Math.min(Math.hypot(X-2.4,Y-2,z*1.15),9)/3.6,tip=(X/4.8)**2+((Y+1)/5.4)**2+(z/3.8)**2;return Math.min(lobe,tip);};
  for(let x=-6;x<=6;x++)for(let y=3;y<=15;y++)for(let z=-5;z<=5;z++){const q=heart(x,y,z);if(q>1||y<3.6+Math.abs(x)*.5)continue;const vein=Math.abs(Math.sin(x*1.1+y*.6)+Math.sin(z*.9-y*.4))<.18&&q>.75;put(h,x,y,z,vein?'#5a0a20':q<.5?'#ffd0e0':q<.8?'#ff4d8a':'#c8285a',vein?0:1);}
  for(const [x0,z0,c0,dir] of [[-1.5,0,'#c8285a',-1],[1.5,-.5,'#5a5ad8',1],[0,1.5,'#d83a5a',1]]){for(let k=0;k<10;k++){const q=k/9,x=x0+dir*Math.sin(q*2.2)*2.6,y=13.6+Math.sin(q*1.6)*4,z=z0-q*1.5;for(let dx=-.8;dx<=.8;dx+=.5)for(let dz=-.8;dz<=.8;dz+=.5)put(vs,x+dx,y,z+dz,c0,1);}}
  for(let k=0;k<8;k++){const an=k/8*6.283;for(let r=0;r<=3;r+=.5)put(vs,Math.cos(an)*(4+r),9+Math.sin(an*2)*1.5-r,Math.sin(an)*(2.6+r*.4),'#3a5a22');}
  reg('heartpod',model('Thorn heart','heartpod',22,[part('c',c,[0,0,0],-1,{noise:.03}),part('h',h,[0,9,0],-1,{noise:0}),part('vs',vs,[0,9,0],'h',{noise:0})],{cat:'Items',info:'Feeds the great bramble wall. Strike it three times',anims:['Idle'],lights:[[0,8,0,'#ff4d8a',30,1]]}));}
 // frog idol (find quest) and lamp-oil crate (delivery)
 {const v=V(-4,0,-4,4,8,4);for(let x=-4;x<=4;x++)for(let y=0;y<=7;y++)for(let z=-4;z<=4;z++){const q=(x/3.8)**2+((y-3.5)/3.6)**2+(z/3.4)**2;if(q>1)continue;put(v,x,y,z,y<1?'#3a2a1a':(z>2&&y>4&&Math.abs(x)===2)?'#ffd34e':(z>2&&y===3&&Math.abs(x)<2)?'#1a1008':(x+y)%3===0?'#2d7a4a':'#3fa060',z>2&&y>4&&Math.abs(x)===2?1:0);}for(const s2 of [-1,1])put(v,s2*2,8,1,'#3fa060');
  reg('idol',model('Frog idol','pickup',8,[part('i',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'One of Nan\'s lost frog idols',anims:['Spin'],lights:[[0,4,0,'#ffd34e',14,0]]}));}
 {const v=V(-4,0,-4,4,8,4);for(let x=-4;x<=4;x++)for(let y=0;y<=7;y++)for(let z=-4;z<=4;z++){const e=Math.abs(x)===4||Math.abs(z)===4||y===0||y===7;if(!e)continue;put(v,x,y,z,(Math.abs(x)===4&&Math.abs(z)===4)||y===7&&(x===0||z===0)?'#4a3420':'#a87a4a');}for(let k=0;k<3;k++)put(v,0,8+k,0,k===2?'#ffb84d':'#8a8898',k===2?1:0);
  reg('oilcrate',model('Lamp-oil crate','pickup',10,[part('c',v,[0,0,0],-1,{noise:0})],{cat:'Items',info:'A delivery for the miner in the pump works',anims:['Spin']}));}
}

/* ---- game state ---- */
const HERO={momo:{n:'Momo',hp:5,maxs:34,jump:68,glide:1,dj:0},rook:{n:'Rook',hp:4,maxs:40,jump:64,glide:0,dj:1},rusty:{n:'Rusty',hp:7,maxs:30,jump:67,glide:0,dj:0,hook:1}};
const HTXT={momo:['Hold jump in the air to glide','Steady and safe','glides'],rook:['Jump again in the air to double jump','Fast on his feet','double jumps'],rusty:['Jump again in the air to throw your chain hook','Slow but very tough','chain hook']};
const SLOTS=['helmet','chest','legs','boots','weapon'],SLOTN={helmet:'Helmet',chest:'Chestplate',legs:'Leggings',boots:'Boots',weapon:'Weapon'};
const ARMOR={none:{n:'None',r:0,c:null,def:0,d:'No armour'},
 leather:{n:'Leather',r:0,def:1,c:{b:'#9a6a3a',d:'#6a4226',l:'#c89a60',a:'#e8d0a0'},skin:'leather',d:'Stitched hide. Light and simple.'},
 iron:{n:'Iron',r:1,def:2,spd:-.03,c:{b:'#c8ccd8',d:'#7f859a',l:'#eef0f6',a:'#5a5f72'},skin:'plate',d:'Riveted plates. Tough but heavy.'},
 gold:{n:'Gold',r:1,def:1,mag:1,c:{b:'#ffd34e',d:'#c89a20',l:'#fff3a0',a:'#ff4d6d'},skin:'engraved',d:'Engraved gold. Gems and hearts fly to you.'},
 petal:{n:'Petal',r:1,def:1,regen:1,c:{b:'#ff9ec4',d:'#e0709a',l:'#ffe0ee',a:'#5cbf4a'},skin:'petal',set:'Full set slowly heals you',d:'Woven from meadow blossoms.'},
 crystal:{n:'Crystal',r:1,def:2,spd:.04,glow:1,c:{b:'#6fe3c8',d:'#3a9a8a',l:'#d8fff4',a:'#b8a8ff'},skin:'facet',d:'Cut from Glowroot crystal. Quick and glowing.'},
 warden:{n:'Deepwarden',r:2,def:3,c:{b:'#123f4a',d:'#0a2229',l:'#1e5a66',a:'#3ff0ff'},skin:'warden',set:'Soul pulse: getting hit releases a shockwave',d:'Pulses with the heartbeat of the deep caves.'},
 ember:{n:'Ember Knight',r:2,def:2,c:{b:'#5a1a10',d:'#2e0c08',l:'#8a2a14',a:'#ff8a2a'},skin:'ember',set:'Burning aura scorches nearby foes',d:'Lava still glows between the plates.'},
 glitch:{n:'Glitch Plate',r:2,def:2,c:{b:'#2a1438',d:'#14001c',l:'#4a2a5a',a:'#ff2d9a'},skin:'glitch',set:'+15% chance to glitch out of a hit',d:'Pulled out of a broken loop. Flickers.'},
 bramble:{n:'Bramble Bark',r:2,def:3,spd:-.02,c:{b:'#5a3a28',d:'#3a2418',l:'#7a5238',a:'#ffb347'},skin:'bark',set:'Thorns: whoever hits you gets hurt',d:'Living bark from the final boss.'},
 sunscorch:{n:'Sunscorch',r:2,def:3,bp:1,c:{b:'#e8b870',d:'#a8743f',l:'#fff0c8',a:'#3ad8c8'},skin:'engraved',set:'Full set: gusts and quicksand cannot move you',d:'Forged from a Windy Dunes blueprint. Sun-gold plates with turquoise inlays.'},
 prism:{n:'Prismguard',r:2,def:3,spd:.02,glow:1,bp:1,c:{b:'#c8a8ff',d:'#6a58b0',l:'#ffffff',a:'#7ae8ff'},skin:'facet',set:'Full set: every roll bursts crystal shards at nearby foes',d:'Forged from a Crystal Hollows blueprint. Faceted and glowing.'},
 deepdelver:{n:'Deepdelver',r:2,def:3,bp:1,c:{b:'#7a7490',d:'#3e384c',l:'#ffb84d',a:'#c46bff'},skin:'plate',set:'Full set: falling into pits costs no hearts',d:'Forged from a Glowroot Mine blueprint. Riveted plates with glowroot crystals.'},
 bramble:{n:'Bramblemail',r:2,def:3,bp:1,c:{b:'#4f8f36',d:'#2d5a22',l:'#e8c06a',a:'#ff8aa8'},skin:'bark',set:'Full set: foes that hit you are pricked by thorns',d:'Forged from a Thornwood Hollow blueprint. Woven bark and thorny vines.'},
 rime:{n:'Rimeguard',r:2,def:3,bp:1,c:{b:'#dce8f6',d:'#5a78a8',l:'#ffffff',a:'#7af0ff'},skin:'plate',set:'Full set: the cold can never reach you',d:'Forged from a Frostbite Peaks blueprint. Frosted plates lined with white fur.'},
 gloop:{n:'Gloop Guard',r:2,def:2,c:{b:'#6ee06e',d:'#3fae4f',l:'#c8ffb0',a:'#ffd34e'},skin:'gloop',set:'Bouncy: higher jumps, harder stomps',d:"The queen's own royal jelly."}};
const UNIQ=['warden','ember','glitch','bramble','gloop'],RARE=['iron','gold','petal','crystal'],RAR=[['Common','#b8b2c4'],['Rare','#5aa8ff'],['Unique','#ffb02e']];
let SAVE={arm:{helmet:['none','leather'],chest:['none','leather'],legs:['none','leather'],boots:['none','leather']},wep:['twig','pebble','clay'],eq:{helmet:'leather',chest:'leather',legs:'leather',boots:'leather',weapon:'twig'},best:0};
try{const sv=JSON.parse(localStorage.getItem('momo3d-gear')||'null');if(sv&&sv.eq)SAVE=Object.assign(SAVE,sv);if(SAVE.hero==='dilla')SAVE.hero='rusty';}catch(e){}
if(!SAVE.v2){SAVE.v2=1;if(!SAVE.arm.chest.includes('warden'))SAVE.arm.chest.push('warden');}
function saveGear(){try{localStorage.setItem('momo3d-gear',JSON.stringify(SAVE));}catch(e){}}
const wepNow=()=>WPN.find(w=>w.id===SAVE.eq.weapon)||WPN[0];
function gearStats(){let def=0,spd=0,mag=0,set={};for(const k of ['helmet','chest','legs','boots']){const a=ARMOR[SAVE.eq[k]]||ARMOR.none;def+=a.def;spd+=a.spd||0;mag+=a.mag?1:0;set[SAVE.eq[k]]=(set[SAVE.eq[k]]||0)+1;}
 const full=k=>set[k]===4;return {rime:full('rime'),deepdelver:full('deepdelver'),bramble:full('bramble'),sunscorch:full('sunscorch'),prism:full('prism'),def,set,block:Math.min(.6,def*.04+(full('glitch')?.15:0)),spd:1+spd,mag:1+mag*.5,regen:full('petal'),glow:(set.crystal||0)>0||(set.warden||0)>0,warden:full('warden'),ember:full('ember'),glitch:full('glitch'),bramble:full('bramble'),gloop:full('gloop')};}
const LINES={elder:['{h}! Thank the stars you are awake.','Slimes are pouring out of the meadow, and a giant one sits at its heart.','Long ago three relics kept the valley safe: a blade, a bow and a hammer. You carry all three now.','Go through the gate, past the meadow, and stop her!'],
 pip:['Stomp the slimes on the head! They go SPLUT.','Spiky Burrs roll across the path. Jump over them. Never stomp them!','Press L to open your loadout: four armour pieces and one weapon.'],
 smith:['Gems! Bring me gems and I will hammer your relics sharper. Someday.','Tap attack three times with the blade for a combo with a big finisher.','The mallet is slow, but its slam knocks everything flying.'],
 lila:['You are going into the meadow? Watch for the lanterns with flags. Touch one to save your spot.','The slime queen leaps high. When she lands, a ring rolls across the floor. Jump over it!']};
const LINES2={ivo:['Watch out for Spark Beetles! When one glows and ticks, hit it fast or roll away.','Their blast hurts other critters too. Lure the owls close!'],gus:['Welcome to the old Glowroot mine, {h}!','Hop in a minecart and ride the rails. They cross the deep caves where no one can walk.','Hex Owls nest down here. When their eyes glow pink, an orb is coming. Roll away!'],
 tamsin:['Something huge hangs in the big cavern past the second lake. Gloomwing, we call it.','It guards a key. The miners hid a red chest under the mushrooms in the west tunnels.','The vault at the end of the mine is full of treasure.','It is guarded. Beat every guardian and a portal will open.'],
 smith:['Chests down here hold armour and better relics.','Press L to open your loadout. Iron is tough but heavy. Crystal glows and makes you quick.']};
const LINES3={nan:['Welcome to the Hollow, {h}. Mind your boots, the bog swallows them.','Something lives in the pools at the end of the boardwalk. We call it Mossjaw.','Watch for bubbles. That is where it comes up!'],
 ivo:['Fascinating! Mossjaw spits bog-goo. Keep moving when the green rings appear.','When it lunges, roll aside. Its head gets stuck in the mud. That is your moment!','Dive under the water and its splash waves pass right over you.'],
 pell:['Hop the lily pads, climb the giant mushrooms. Or swim. Swimming is slower.','That crystal in the square shows every land you have reached. Touch it to travel.']};
const LINES4={tamsin:['These caves sing, {h}. Pretty, until something bites you from under the floor.','Shardlings dig under you. When the ground sparkles, jump away!','The road splits past the first cave. The high road has a steel chest on top.'],
 gus:['Something big sleeps in the round cave halfway down. Its back is all crystal.','If you beat it, it drops a key. There is a red chest hidden in crystals on the west side.'],
 ivo:['Prismarch, the Geode Titan! Its beam can be blocked by the crystal pillars. Or jumped!','I read it can shatter its own floor. Be ready to drop.','Press M if the music is too much for you.']};
const LINES0={elder:['Ah, you are awake, {h}! The three relics are scattered all across the realm.','This is the Starting Glade. Walk the path and learn the ways of a hero. The hedges part once you are ready.','At the end waits the orb. Touch it and it will show you the whole world.']};
const LINES6={sven:['Welcome to Snowhollow, {h}! Up here the cold bites harder than any monster.','Watch your frost meter. When it fills up, the cold starts taking hearts. Stand by a fire to warm up.','Take my racing sled up on the pine ridge! It is the fastest way down to the lake. Jump the logs and take the ice kickers over the crevasses.','Rimefang sleeps on the summit. The Frost Gate below it only melts when all three old beacons are burning.'],
 olga:['Furs! Mittens! Hot cocoa! Well... no cocoa. The yetis drank it all.','Never stand still on the frozen lake. The ice cracks, and the water is colder than a yeti\'s heart.'],
 pip:['The ice cave is behind the frozen falls! Push the ice blocks onto the glowing plates and turn the mirrors to guide the light.','Strike a brazier and your weapon catches fire. That melts ice walls! But hurry, the flame goes out.','Ice wolves hunt in packs. Watch for the one that crouches: it leaps next.','Jarl Brumtusk snores in Frosthold. And above the fortress, when the mountain rumbles: hide behind a rock!']};
const LINES5={pip:['Hold on to your hat, {h}! The ridge east of town is all wind. Lose your footing and you slide off the crest.','Past the canyon lies the Sun Court. Its great gate needs three sun seals.','West: a maze whose walls move when you step on the plates. East: geysers, flying carpets and the Emperor. South-east: a glyph hall.'],lila:['Dune Scorpions raise their tails before they sting. Step to the side!','Their Emperor sleeps in a sinkhole above the great dunes. It guards a key.','The old city lies half-buried past the canyon. They say a red chest is sealed in a vault to its west.','Hop the stones to the island in the oasis. Travellers leave gifts there.'],gus:['Past the sinkhole, an old causeway crosses the quicksand. Mind the wind there!','Sirocco, the Djinn of the Dunes, waits at the end of the Avenue of Columns.','It can topple the old obelisks. Never stand in front of one that wobbles!','And if the ground starts to swirl, get out fast. Quicksand!']};
const LINESQ={dorn:['The pumps keep the lower galleries dry. Mostly.'],fern:['Thank you for getting me out! I only wanted to see the glowing mushrooms...'],smith:['Got blueprints? I can forge them. Hand them over and pay in gems.'],tarek:['Thank you for freeing me! Nima must have been worried sick.'],lumi:['Down here it gets lonely. Thanks for visiting!'],brom:['Good hunting!'],zahra:['May the sun guide you.'],nima:['Safe travels.']};
const getLines=id=>(LF&&LF.lines(id))||(G.lvl===6&&LINES6[id])||(G.lvl===5&&LINES5[id])||(G.lvl===0&&LINES0[id])||(G.lvl===2&&LINES2[id])||(G.lvl===3&&LINES3[id])||(G.lvl===4&&LINES4[id])||LINES[id]||LINESQ[id]||['...'];
const G={lvl:1,gs:null,state:'start',hero:'momo',relic:0,insts:[],en:[],pk:[],cps:[],npcs:[],ar:[],later:[],cyc:[],glow:[],pt:[],rings:[],shake:0,hitstop:0,gdt:0,camManual:0,time:0,falls:0,gems:0,gemTotal:0,toastT:0,lockZ:null,dlg:null,portal:null,queen:null};
const IN={mx:0,my:0,jump:false,atk:false,jumpP:false,atkP:false,rollP:false,relP:false,talkP:false,pauseP:false,atkTap:false};
const KEYS=new Set(),TS={mx:0,my:0,jump:0,atk:0,roll:0,rel:0,talk:0,pause:0};let PREV={};
const bw=(x,z)=>[x*BS+BS/2,z*BS+BS/2];
const HMC={};function heroModel(){const e=SAVE.eq,key=[G.hero,e.helmet,e.chest,e.legs,e.boots,e.weapon].join('|');if(!HMC[key])HMC[key]=model(G.hero,'hero',20,humanoid({...HB[G.hero],wep:e.weapon,armor:e}),{lights:HB[G.hero].lights||[]});return HMC[key];}
function mkInst(id,x,y,z,ry,anim,o={}){return {m:MODELS[id],x,y,z,ry,anim:anim||'Idle',t:Math.random()*3,s:1,...o};}
function newGame(hero,lvl){lvl=lvl??G.lvl??1;if(lvl>0){SAVE.last=lvl;saveGear();}const tut=lvl===0;if(!CHQ.length||LVL!==lvl||LF.dirty){loadLevel(lvl);LF.dirty=0;}G.lvl=lvl;FLO=FHI=null;
 Object.assign(G,{hero,insts:[...CHUNKS],en:[],pk:[],cps:[],npcs:[],chests:[],waves:[],carts:[],orbs:[],ar:[],later:[],cyc:[],glow:[],pt:[],rings:[],fxs:[],shake:0,hitstop:0,time:0,falls:0,gems:0,gemTotal:0,lockC:null,dlg:null,haz:[],loot:[],bram:null,wyrm:null,ff:null,titan:null,mini:null,keys:0,ftiles:[],loSeen:0,tut:null,flora:[],djinn:null,devils:[],qs:[],storm:0,windCirc:0,obel:[],gust:0,rune:null,trans:null,state:'play',won:false,portalOpen:false,ride:null,queen:null,regenT:0});
 const add=I=>{G.insts.push(I);return I;},gy=(x,z)=>groundAt(x,z,LH*BS),face=(x,z,cx,cz)=>Math.atan2(cx-x,cz-z),mine=lvl===2;
 const R0=ROUTE[0],[tcx,tcz]=bw(R0[0],R0[1]),thorn=lvl===3,crys=lvl===4,dunes=lvl===5,frost=lvl===6;G.rime=null;G.rimeBliz=0;G.warm=[];G.fr=null;G.frost=frost?{cold:0,phase:'calm',bt:16,k:0,crk:{},broken:[],ft:2,wa:0}:null;
 const prop=(id,bx,bz,ry,s=1)=>{const [x,z]=bw(bx,bz);return add(mkInst(id,x,gy(x,z),z,ry??face(x,z,tcx,tcz),'Still',{s}));};
 if(dunes){prop('tent',23,5);prop('tent',37,5,null,.9);prop('tent',23,14,null,.8);prop('t_well',33,14);prop('cart',36,12,PI/2,.8);for(const [x,z] of [[26,8],[34,8],[27,15],[33,15]])prop('p_torch',x,z);}
 else if(crys){prop('t_smithy',23,5);prop('t_house2',37,5,null,.8);prop('cart',36,13,PI/2,.8);for(const [x,z] of [[25,9],[35,9],[27,15],[33,15]])prop('p_torch',x,z);for(const [x,z] of [[22,10],[38,11],[30,17]])add(mkInst('cglow',bw(x,z)[0],gy(...bw(x,z)),bw(x,z)[1],0,'Still'));}
 else if(thorn){prop('t_hut',23,4);prop('t_hut',37,4.5,null,.9);prop('t_stump',23,14);prop('p_cauldron',36.5,13,0,1);for(const [x,z] of [[26,8],[34,8],[26.5,17],[33.5,17]])prop('p_torch',x,z);}
 else if(frost){prop('f_lodge',23,5);prop('f_cabin',37,5,null,.9);prop('f_cabin',23,15,PI/2,.75);prop('f_sled',37,13,PI/2,.9);prop('snowman',31.5,16.5,null,1);for(const [x,z] of [[26,8],[34,8],[27,15],[33,15]]){const I=prop('brazier',x,z);G.warm.push([I.x,I.z,I.y]);}}
 else if(!mine){prop('t_house1',23,4);prop('t_house2',37,4.5);prop('t_smithy',22.5,13.5);prop('t_well',36.5,13);for(const [x,z] of [[26,8],[34,8],[26.5,17],[33.5,17]])prop('p_lamp',x,z,PI/2);}
 else{prop('t_smithy',23,5);prop('t_house2',37,5,null,.8);for(const [x,z] of [[25,9],[35,9],[27,15],[33,15]])prop('p_torch',x,z);prop('cart',36,13,PI/2,.8);prop('chestb',24,12.5,null,.7);}
 const vill=frost?[['sven',29,13],['olga',33,11],['pip',25,14.5],['smith',36,8]]:dunes?[['pip',29,13],['zahra',33,11],['nima',26,15],['smith',36,7]]:crys?[['tamsin',29,13],['brom',33,11],['ivo',25,14.5],['smith',36,7]]:mine?[['gus',29,12],['tamsin',33,11],['smith',26,8],['ivo',35,14.5]]:thorn?[['nan',29,13],['ivo',33,11],['pell',25,14.5],['smith',36,7]]:tut?[['elder',24,10],['smith',30,7]]:[['elder',29,13],['pip',33,11],['smith',25,14.5],['lila',34,5.5]];
 for(const [id,bx,bz] of vill){const [x,z]=bw(bx,bz);const ry=face(x,z,tcx,tcz-20);const I=add(mkInst('v_'+id,x,gy(x,z),z,ry,id==='elder'?'Talk':'Idle',{s:.6}));G.npcs.push({id,I,x,z,ry0:ry});}
 const pat=frost?FR.pat:dunes?['scorp','burr','scorp','owl','scorp','burr','scorp','owl']:crys?['shard','bat','shard','owl','shard','bat','shard','owl']:mine?['bat','beetle','owl','burr','beetle','owl','bat','beetle']:thorn?['owl','slime','bat','owl','burr','bat','slime','owl']:['slime','slime','bat','burr','slime','bat','slime','burr'];let gi2=0,ei=0;
 const onRail=i=>RUNS.some(([a0,b0])=>i>=a0-4&&i<=b0+4);
 for(let i=0;i<SAMP.length;i++){const s2=SAMP[i],nx=SAMP[Math.min(i+1,SAMP.length-1)],dx=nx.x-s2.x,dz=nx.z-s2.z,L=Math.hypot(dx,dz)||1,px=-dz/L,pz=dx/L;
  if(s2.kind==='town'||s2.kind==='arena'||s2.kind==='shaft'||s2.kind==='mini'||s2.kind==='causeway'||s2.z<24)continue;
  if(crys&&i%45===20){const off=(s2.r+1)*(i%90===20?1:-1),x=(s2.x+px*off)*BS,z=(s2.z+pz*off)*BS;if(gy(x,z)>0)add(mkInst(['cglow','cglow2','cglow3'][(i/45|0)%3],x,gy(x,z),z,0,'Still'));}
  if(i%9===0){const off=CHASM(s2.kind)||s2.kind==='lake'||WETK(s2.kind)?0:(gi2++%2?1:-1)*1.1;const [x,z]=[(s2.x+px*off)*BS,(s2.z+pz*off)*BS];let y=gy(x,z);const wt0=waterTop(x,z);if(wt0!=null)y=Math.max(y,wt0-1);if(y>(frost?(Math.floor(s2.h)-3)*BS:0)){addPk('gem',x,y+3+(onRail(i)?6:0),z);G.gemTotal++;}}
  if(!tut&&i%30===14&&!CHASM(s2.kind)&&!onRail(i)&&!WETK(s2.kind)&&!(frost&&FR.noFoe.has(s2.kind))){let t=pat[ei++%pat.length];if(s2.kind==='lake')t='bat';const n=s2.kind==='clear'?3:t==='slime'?2:1;
   for(let k=0;k<n;k++){const off=(k-(n-1)/2)*2.2,x=(s2.x+px*off+dx/L*k)*BS,z=(s2.z+pz*off+dz/L*k)*BS;if(gy(x,z)<0)continue;spawnEnemy(t,x,z,t==='burr'?[(s2.x-s2.r+1)*BS,(s2.x+s2.r-1)*BS]:null,mine&&t==='slime'?'slime1':null);}}
  if(thorn&&i%40===20&&!WETK(s2.kind)){const off=(s2.r-.7)*(i%80===20?1:-1),x=(s2.x+px*off)*BS,z=(s2.z+pz*off)*BS;if(gy(x,z)>0)add(mkInst('p_torch',x,gy(x,z),z,0,'Still'));}
  if(0&&!CHASM(s2.kind)&&s2.kind!=='icelake'&&s2.kind!=='chute'){const off=(s2.r-.9)*(i%260===60?1:-1),x=(s2.x+px*off)*BS,z=(s2.z+pz*off)*BS;if(gy(x,z)>0){add(mkInst('brazier',x,gy(x,z),z,0,'Still'));G.warm.push([x,z,gy(x,z)]);}}
  if(!mine&&!thorn&&!frost&&i%60===30&&s2.kind!=='lake'&&!CHASM(s2.kind)){const off=(s2.r-.9)*(i%120===30?1:-1),x=(s2.x+px*off)*BS,z=(s2.z+pz*off)*BS;if(gy(x,z)>0)add(mkInst('p_lamp',x,gy(x,z),z,Math.atan2(-px*(off>0?1:-1),-pz*(off>0?1:-1))+PI/2,'Still'));}
  if(mine&&i%26===8&&!CHASM(s2.kind)&&s2.kind!=='lake'){const off=(Math.max(2,s2.r-.7)-1)*(i%52===8?1:-1),x=(s2.x+px*off)*BS,z=(s2.z+pz*off)*BS;if(gy(x,z)>0)add(mkInst('p_torch',x,gy(x,z),z,0,'Still'));}}
 for(let i=1;i<ROUTE.length;i++)if(CHASM(ROUTE[i][4])&&!mine){const a=ROUTE[i-1],b=ROUTE[i];for(const t of [.1,.9]){const x=(a[0]+(b[0]-a[0])*t)*BS,z=(a[1]+(b[1]-a[1])*t)*BS;const y=gy(x+8,z);if(y>0)add(mkInst('p_torch',x+8,y,z,0,'Still'));}}
 // minecarts at the start of every rail run
 for(const [a0,b0] of RUNS){const s0=SAMP[a0+2],s1=SAMP[a0+3],x=s0.x*BS,z=s0.z*BS,y=Math.floor(s0.h)*BS;const I=add(mkInst('cart',x,y,z,Math.atan2(s1.x-s0.x,s1.z-s0.z),'Still',{s:.75}));G.carts.push({I,a:a0+2,b:b0-2,x,z,y,used:false});}
 const cpk=tut?[]:frost?[]:dunes?[5,9,10]:crys?[3,6,8,12,18,23]:mine?[6,11,15,17,18,21]:thorn?[5,9,12,15,18]:[4,8,14,17,19];
 for(const k of cpk){const r=ROUTE[k],[x,z]=bw(r[0],r[1]);const y=gy(x+10,z);const I=add(mkInst('flag',x+10,y,z,0,'Still',{s:.8}));G.cps.push({x,z,y:gy(x,z),on:false,I});}
 const chestSpots=frost?[]:dunes?[[1,1],[5,-1],[9,1,'rare'],[12,-1],[13,1],[15,1,'rare'],[16,-1]]:crys?[[2,1],[4,-1],[6,1,'rare'],[10,-1],[14,1],[19,-1,'rare'],[26,1]]:thorn?[[2,1],[5,-1],[7,1],[9,1,'rare'],[11,-1],[14,1],[16,-1,'rare'],[19,1]]:mine?[[6,-1],[8,1,'rare'],[11,-1],[15,1,'rare'],[16,-1],[16,1],[1,1],[2,-1],[7,1],[19,-1]]:[];
 const chestAt=(x,z,tier='common',hide='moss',ry)=>{const y=gy(x,z);if(y<0)return;const id=tier==='common'?'chest':tier==='rare'?'chest_rare':tier==='epic'?'chest_epic_'+hide:'chest_boss';const I=add(mkInst(id,x,y,z,ry??face(x,z,tcx,tcz),'Still',{s:.75,open:0}));const c={x,z,y,I,open:false,tier,hide};G.chests.push(c);return c;};
 if(lvl===1){[[36,15.5],[13,55.5],[44,100],[8,124.5],[46.5,156],[19,186],[33,62],[45,86],[15,212],[50,221],[10,195]].forEach(([bx,bz],i)=>{const [x,z]=bw(bx,bz);chestAt(x,z,i===3||i===8?'rare':'common');});}
 else for(const [k,sd,tier] of chestSpots){const r=ROUTE[k],n=ROUTE[Math.min(k+1,ROUTE.length-1)],dx=n[0]-r[0],dz=n[1]-r[1],L=Math.hypot(dx,dz)||1,off=Math.max(1.5,r[3]-1.4);const [x,z]=bw(r[0]-dz/L*off*sd,r[1]+dx/L*off*sd);chestAt(x,z,tier||'common');}
 if(frost){for(const [x,z,tier] of FR.chests){const [wx,wz]=bw(x,z);chestAt(wx,wz,tier||'common');}for(const [x,z,r] of FR.waves){const [wx,wz]=bw(x,z);G.waves.push({x:wx,z:wz,R:r*BS,done:false,k:0});}}
 for(const k of tut||frost?[]:dunes?[]:crys?[5]:mine?[6,15]:thorn?[5,11]:[4,8,13,19]){const r=ROUTE[k],[x,z]=bw(r[0],r[1]);G.waves.push({x,z,R:(r[3]-1)*BS,done:false,k});}
 if(mine&&SHAFT){const S=SHAFT;S.pts.forEach((q,k)=>{const [cx,cz,h,u,th,r,gap]=q;if(gap||u<.03)return;const x=cx*BS,z=cz*BS;if(k%3===1){addPk('gem',x,h*BS+4,z);G.gemTotal++;}
   if(k%9===4)add(mkInst('p_torch',x+Math.cos(th)*7,h*BS,z+Math.sin(th)*7,0,'Still',{s:.8}));if(k===14||k===44)add(mkInst('cart',x,h*BS,z,th+PI/2,'Still',{s:.75}));});
  for(let k=0;k<5;k++){const an=k*1.26,x=(S.x+Math.cos(an)*9)*BS,z=(S.z+Math.sin(an)*9)*BS;add(mkInst('lavaglow',x,6,z,0,'Still'));}
  const cx=S.x*BS,cz=S.z*BS;const I=add(mkInst('chest',cx+4,S.spur[1]*BS,cz,S.spur[0]+PI/2,'Still',{s:.75,open:0}));G.chests.push({x:cx+4,z:cz,y:S.spur[1]*BS,I,open:false});}
 if(mine){SAMPB.forEach((s2,i)=>{if(i%9===4&&s2.kind!=='alcove'){const x=s2.x*BS,z=s2.z*BS,y=gy(x,z);if(y>0){addPk('gem',x,y+3,z);G.gemTotal++;}}});
  {const [x,z]=bw(53.5,52);chestAt(x,z,'rare','moss',PI);}{const [x,z]=bw(6.5,92);chestAt(x,z,'epic','mush',PI);}
  const M=ROUTE[15],[mx,mz]=bw(M[0],M[1]);const gw=spawnEnemy('gloom',mx,mz);gw.state='wait';gw.gy=gy(mx,mz);gw.home=[mx,mz];gw.I.hang=1;
  const ALL=SAMP.concat(SAMPB);for(let i=8;i<ALL.length;i+=22){const s2=ALL[i];if(s2.kind==='town'||s2.kind==='arena'||s2.kind==='shaft')continue;const nx=ALL[Math.min(i+1,ALL.length-1)],dx=nx.x-s2.x,dz=nx.z-s2.z,L=Math.hypot(dx,dz)||1,side=(i/22|0)%2?1:-1,off=(s2.r+.2)*side,x=(s2.x-dz/L*off)*BS,z=(s2.z+dx/L*off)*BS;if(gy(x,z)>0){const ty=['groot','gmush','gfern'][(i/22|0)%3];const I=add(mkInst(ty,x,gy(x,z),z,hx(i,7)%6,'Still',{s:(ty==='gmush'?.75:.8)+(hx(i,8)%5)/10}));if(ty==='gmush')(G.flora=G.flora||[]).push(I);}}
  MUS.layer=1;}
 if(dunes){SAMPB.forEach((s2,i)=>{if(i%9===4&&s2.kind!=='alcove'&&s2.kind!=='pit'&&s2.kind!=='crpit'&&s2.kind!=='mini'){const x=s2.x*BS,z=s2.z*BS,y=gy(x,z);if(y>0){addPk('gem',x,y+3,z);G.gemTotal++;}}});
  {const [x,z]=bw(4,80);chestAt(x,z,'rare','moss',PI);}{const [x,z]=bw(46,81);chestAt(x,z,'rare','moss',PI/2);}{const [x,z]=bw(88,25);chestAt(x,z,'epic','sand',PI);}
  const M=[80,248],[mx,mz]=bw(M[0],M[1]);const sk=spawnEnemy('scorpk',mx,mz);sk.state='wait';sk.gy=gy(mx,mz);sk.I.s=0;sk.home=[mx,mz];MUS.layer=1;}
 if(frost){SAMPB.forEach((s2,i)=>{if(i%9===4&&s2.kind!=='alcove'&&s2.kind!=='pit'&&s2.kind!=='crpit'){const x=s2.x*BS,z=s2.z*BS,y=gy(x,z);if(y>0){addPk('gem',x,y+3,z);G.gemTotal++;}}});
  FR.setup();{const M=ROUTE.find(r=>r[4]==='mini'),[mx,mz]=bw(M[0]+.5,M[1]+4.5),j=spawnEnemy('jarl',mx,mz);j.state='wait';j.gy=gy(mx,mz);j.home=[mx,mz];}MUS.layer=1;}
 if(crys){SAMPB.forEach((s2,i)=>{if(i%9===4&&s2.kind!=='alcove'&&s2.kind!=='pit'&&s2.kind!=='crpit'){const x=s2.x*BS,z=s2.z*BS,y=gy(x,z);if(y>0){addPk('gem',x,y+3,z);G.gemTotal++;}}});
  {const [x,z]=bw(52.5,82);chestAt(x,z,'rare','moss',PI/2);}{const [x,z]=bw(7.5,136);chestAt(x,z,'epic','crystal',PI/2);}
  const M=ROUTE.find(r=>r[4]==='mini'),[mx,mz]=bw(M[0],M[1]);const mb=spawnEnemy('shardback',mx,mz);mb.state='wait';mb.gy=gy(mx,mz);mb.I.s=0;mb.home=[mx,mz];}
 const A=ROUTE[ROUTE.length-1],[qx,qz]=bw(A[0],A[1]);
 if(lvl===1){G.queen=spawnEnemy('queen',qx,qz);G.queen.state='wait';}
 else if(dunes){const D=G.djinn=spawnEnemy('djinn',qx,qz,null,'djinn1');D.state='wait';D.floor=D.y=AR.h*BS;D.ph=1;D.I.s=0;G.obel=[];for(let k=0;k<4;k++){const an=AR.aE+PI/4+k*PI/2,x=qx+Math.cos(an)*9.5*BS,z=qz+Math.sin(an)*9.5*BS;G.obel.push({x,z,up:true,I:add(mkInst('obel',x,gy(x,z),z,0,'Still',{s:1.1,fall:0}))});}}
 else if(crys){const T=G.titan=spawnEnemy('titan',qx,qz,null,'titan1');T.state='wait';T.arm=[...TARM[1]];T.floor=T.y=AR.h*BS;T.ph=1;T.lift=0;T.I.s=0;T.fists=[-1,1].map(side=>({side,x:qx,y:T.y+30,z:qz,busy:0,I:add(mkInst('tfist1',qx,T.y+30,qz,0,'Still',{s:0}))}));T.orb=[0,1,2,3,4,5].map(()=>add(mkInst('cshard',qx,T.y,qz,0,'Still',{s:0})));T.beam=add(mkInst('pbeam',qx,T.y,qz,0,'Still',{s:0}));T.I.m=MODELS.titan1;for(let k=0;k<4;k++){const an=k*1.57+.78,x=qx+Math.cos(an)*(AR.r+.5)*BS,z=qz+Math.sin(an)*(AR.r+.5)*BS;add(mkInst('cglow',x,gy(x,z),z,0,'Still'));}}
 else if(frost){const w=G.rime=spawnEnemy('rime',qx,qz,null,'rimefang');w.state='wait';w.I.s=0;w.alt=0;w.ph=1;w.cyc=0;w.airHits=0;w.I.plates=6;}
 else if(thorn){const w=G.wyrm=spawnEnemy('wyrm',qx,qz);w.state='wait';w.I.s=0;w.wy=AR.h*BS-1;w.pool=0;w.tail=add(mkInst('wtail',qx,0,qz,0,'Still',{s:0,rx:0}));w.segs=[];for(let k=0;k<9;k++){const S2=add(mkInst('wseg',qx,0,qz,0,'Still',{s:0}));w.segs.push(S2);}}
 else if(mine){G.vault={x:qx,z:qz,R:(A[3]-2)*BS,started:false,cleared:false};const I=add(mkInst('chestb',qx,gy(qx,qz),qz-20,PI,'Still',{s:1.2,open:0}));G.chests.push({x:qx,z:qz-20,y:gy(qx,qz),I,open:false,big:true,tier:'rare'});}
 if(lvl<=1)for(let i=0;i<14;i++){const side=i%2?-1:1,x=side<0?-EXT*BS-60-hx(i,1)%50:(LW+EXT)*BS+60+hx(i,2)%50,z=10+i*92+hx(i,3)%30,y=-10+hx(i,4)%70;add(mkInst('isl'+(i%4),x,y,z,hx(i,5)%6,'Still',{s:1+(hx(i,6)%6)/8}));}
 if(AR)for(const [x,z,top,an] of AR.pil){const cx=x*BS+3,cz=z*BS+3,ix=-Math.cos(an),iz=-Math.sin(an);add(mkInst('p_torch',cx,top*BS,cz,0,'Still',{s:.8}));if(!thorn&&!frost&&!tut)add(mkInst(mine?'bannerM':'bannerQ',cx+ix*3.6,top*BS-19,cz+iz*3.6,Math.atan2(ix,iz),'Still'));}
 let ppr=A[3]-3.5;while(ppr>2.5){const [tx,tz]=bw(A[0],A[1]+ppr);if(waterTop(tx,tz)==null&&Math.abs(gy(tx,tz)-A[2]*BS)<1)break;ppr-=.5;}const [px,pz]=bw(A[0],A[1]+ppr);if(!tut){G.portal=add(mkInst(['','portal','portal2','portal3','portal4','portal5','portal6'][lvl],px,gy(px,pz)-40,pz,PI,'Still',{s:1,va:0}));G.portal.y0=gy(px,pz);G.portal.rise=0;}else G.portal=null;
 const [sx,sz]=bw(R0[0],R0[1]-4);G.cp={x:sx,y:gy(sx,sz),z:sz};const H0=HERO[hero];
 G.p={x:sx,y:gy(sx,sz),z:sz,vx:0,vy:0,vz:0,ry:0,ground:true,coyote:0,buf:0,jumps:0,glide:false,roll:0,rollCd:0,rd:[0,1],inv:0,hp:maxHP(),atk:null,phase:0,hs:0,turn:0,land:0,flip:0,cut:false,fallV:0};
 G.pI=add({player:1,m:heroModel(),x:sx,y:0,z:sz,ry:0,anim:'Play',t:0,s:.6});
 buildNear(sx,sz,240,99);G.insts=[...CHUNKS,...G.insts.filter(I=>I.m.kind!=='chunk')];
 setLight(mine||crys?'torch':thorn?'dusk':'sun');stage.classList.toggle('dunes',dunes);if(dunes)MUS.layer=1;if(LF)LF.spawn();if($('firew'))$('firew').hidden=true;if(G.fr)FR.late();stage.classList.toggle('mine',mine);stage.classList.toggle('thorn',thorn);stage.classList.toggle('crystal',crys);if(crys)MUS.layer=1;stage.classList.toggle('frost',frost);$('coldw').hidden=!frost;
 {const [rx,rz]=tut?bw(30,95):bw(30,8);G.rune={x:rx,z:rz,I:add(mkInst('rune',rx,gy(rx,rz),rz,0,'Still',{s:.55}))};}
 cam.yaw=PI*1.25;cam.pitch=.9;cam.dist=150;cam.tgt=[sx,G.p.y+8,sz];cam.auto=false;insts=G.insts;G.tut=null;hud(true);if(tut)tutSetup();if(LF)LF.fence();RUN.enter(lvl);for(const e of G.en)if(!e.dead)eSafe(e);}
// ===== tutorial: the Starting Glade =====
const TUTS=['Choose your hero','Move','Jump','Fight','Roll','Treasure','Loadout','The Orb'];
function hedge(z0,on){const xs=[],h=6;for(let z=z0;z<z0+2;z++)for(let x=16;x<=44;x++){const [t,y]=topAt(x,z);if(on){if(t&&y>=h-1&&y<=h+1)for(let k=1;k<=3;k++)if(!gget(x,y+k,z))gset(x,y+k,z,8);}
  else for(let y=h-1;y<=h+5;y++)if(gget(x,y,z)===8){gset(x,y,z,0);if((x+y)%2===0)burst(x*BS+3,y*BS+3,z*BS+3,[[.4,.75,.3],[1,.62,.77],[.3,.6,.25]][(x+y)%3],3,40,1.3);}}
 rebuildAt(15,z0-1,45,z0+2);}
function tutSetup(){const T=G.tut={step:SAVE.hero?1:0,j:0,gl:0,mk:0,foes:[],sel:0,cands:[]};const gy=(x,z)=>groundAt(x,z,LH*BS);
 for(const z of [40,62,88])hedge(z,true);
 T.foes=[[27,55],[30,58],[33,55]].map(([bx,bz])=>{const [x,z]=bw(bx,bz);return spawnEnemy('slime',x,z);});
 {const [x,z]=bw(35,80);const I=mkInst('chest',x,gy(x,z),z,-PI/2,'Still',{s:.75,open:0});G.insts.push(I);T.chest={x,z,y:gy(x,z),I,open:false,tier:'common'};G.chests.push(T.chest);}
 if(T.step===0){G.state='choose';G.pI.s=0;const hold=G.hero;[['momo',35,7],['rook',32,9.5],['rusty',29,12]].forEach(([h,bx,bz])=>{G.hero=h;const [x,z]=bw(bx,bz);const I=mkInst('rune',x,gy(x,z),z,0,'Still',{s:0});I.m=heroModel();I.s=.6;I.y=gy(x,z);I.ry=PI*1.25;I.anim='Idle';G.insts.push(I);T.cands.push({h,I,x,z});});G.hero=hold;insts=G.insts;
  $('hud').classList.add('choosing');chooseSel(0);}
 else{$('hud').classList.remove('choosing');toast('Welcome back to the Starting Glade!',2);}
 tutShow();}
function chooseSel(i){const T=G.tut;T.sel=i;const h=T.cands[i].h;for(const b of $('choose').querySelectorAll('.chc button'))b.setAttribute('aria-pressed',b.dataset.h===h);$('chgo').textContent='Choose '+HERO[h].n;
 T.cands.forEach((c,k)=>{c.I.anim=k===i?'Play':'Idle';});try{tone(520+i*140,0,.08,'square',.03);}catch(e){}}
function chooseGo(){const T=G.tut;if(!T||G.state!=='choose')return;const c=T.cands[T.sel];G.hero=SAVE.hero=c.h;saveGear();
 const p=G.p;Object.assign(p,{x:c.x,z:c.z,y:groundAt(c.x,c.z,LH*BS),vx:0,vy:0,vz:0,hp:maxHP(c.h)});G.pI.m=heroModel();G.pI.s=.6;G.pI.ry=c.I.ry;
 G.insts=G.insts.filter(I=>I!==c.I);T.poof=T.cands.filter(o=>o!==c).map((o,i)=>{o.I.anim='Talk';return {I:o.I,t:1.2+i*.3};});insts=G.insts;burst(c.x,p.y+8,c.z,[1,.9,.5],30,50,1.6);
 $('hud').classList.remove('choosing');G.state='play';hud(true);sfx('fanfare');toast(HERO[c.h].n+' it is! Your adventure begins.',2.6);PREV={jump:true,atk:true,talk:true};tutNext();}
let chPrev=0;
function stepChoose(dt){const T=G.tut;if(!T){G.state='play';return;}const dir=IN.mx>.5?1:IN.mx<-.5?-1:0;if(dir&&dir!==chPrev)chooseSel(clamp(T.sel+dir,0,T.cands.length-1));chPrev=dir;
 if(IN.talkP||IN.jumpP){IN.talkP=IN.jumpP=false;chooseGo();return;}
 const c=T.cands[T.sel],o=T.cands[1],k=1-Math.exp(-3*dt),tg=[c.x*.45+o.x*.55,c.I.y-4,c.z*.45+o.z*.55];for(let i=0;i<3;i++)cam.tgt[i]+=(tg[i]-cam.tgt[i])*k;cam.yaw+=wrapA(PI*1.25-cam.yaw)*k;cam.pitch+=(.55-cam.pitch)*k;cam.dist+=(88-cam.dist)*k;for(const q of T.cands)q.I.s+=((q===c?.75:.55)-q.I.s)*k;
 if(Math.random()<dt*8)G.pt.push({x:c.x+(Math.random()-.5)*10,y:c.I.y+Math.random()*16,z:c.z+(Math.random()-.5)*10,vx:0,vy:10,vz:0,life:.7,max:.7,c:{momo:[1,.62,.77],rook:[.6,.7,1],rusty:[1,.4,.15]}[c.h],s:.9,g:-4});}
setTimeout(()=>{$('choose').onclick=e=>{const b=e.target.closest('.chc button');if(b)chooseSel(G.tut.cands.findIndex(c=>c.h===b.dataset.h));};$('chgo').onclick=e=>{e.stopPropagation();chooseGo();};},0);
function tutDesc(){const T=G.tut,momo=G.hero==='momo',rus=G.hero==='rusty';return [
 'Pick your hero below',
 'Walk with <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> to the glowing mark',
 `Press <kbd>Space</kbd> to jump${T.j?' <em>✓</em>':''} · then ${momo?'hold <kbd>Space</kbd> while falling to glide':'press <kbd>Space</kbd> again in the air to '+(rus?'throw your chain hook':'double jump')}`,
 `Defeat the slimes with <kbd>J</kbd> or a click · ${T.foes.filter(e=>e.dead).length}/${T.foes.length}`,
 'Roll with <kbd>K</kbd> or <kbd>Shift</kbd>. Nothing can hurt you mid-roll',
 'Hold <kbd>E</kbd> next to the chest to open it. Rare and epic chests take longer',
 'Press <kbd>L</kbd> to open your loadout and try on your gear',
 'Touch the orb with <kbd>E</kbd>. It shows the whole realm and takes you anywhere'][T.step]||'';}
function tutShow(pop){const T=G.tut;if(!T)return;const done=T.step>=TUTS.length;$('tuts').textContent=done?'Training complete':'Training · '+(T.step+1)+' / '+TUTS.length;$('tutt').textContent=done?'Ready, '+HERO[G.hero].n+'!':TUTS[T.step];$('tutd').innerHTML=done?'Touch the orb again any time to travel':tutDesc();
 $('tdots').innerHTML=TUTS.map((_,i)=>`<i class="${i<T.step?'on':i===T.step?'cur':''}"></i>`).join('');if(pop){const el=$('tutp');el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}}
function tutNext(){const T=G.tut;if(T.step>0){try{tone(660,0,.1,'square',.05);tone(990,.09,.18,'square',.05);}catch(e){}}
 if(T.step===2)hedge(40,false);if(T.step===3)hedge(62,false);if(T.step===6)hedge(88,false);if([2,3,6].includes(T.step)){shake(.6);toast('The hedge parts!',1.6);}
 T.step++;if(T.step>=TUTS.length){SAVE.tut=1;saveGear();}tutShow(true);}
function tutTick(d){const T=G.tut,p=G.p;if(T.poof){for(const q of T.poof){q.t-=d;if(q.t<=0&&!q.x){q.x=1;const I=q.I;burst(I.x,I.y+8,I.z,[1,1,1],26,50,1.5);G.insts=G.insts.filter(w=>w!==I);insts=G.insts;}}if(T.poof.every(q=>q.x))T.poof=null;}
 if(T.step>=TUTS.length)return;const st=T.step;let tg=null;
 if(st===1){tg=bw(30,24);if(Math.hypot(p.x-tg[0],p.z-tg[1])<14)tutNext();}
 else if(st===2){if(!p.ground&&p.vy>0&&!T.j){T.j=1;tutShow();}if(G.hero==='momo'){if(p.glide)T.gl+=d;if(T.gl>.35)tutNext();}else if(p.jumps>=2)tutNext();}
 else if(st===3){const n=T.foes.filter(e=>e.dead).length;if(n!==T.fn){T.fn=n;tutShow();}if(n>=T.foes.length)tutNext();const a=T.foes.find(e=>!e.dead);if(a)tg=[a.x,a.z];}
 else if(st===4){if(p.roll>0)tutNext();}
 else if(st===5){tg=[T.chest.x,T.chest.z];if(T.chest.open)tutNext();}
 else if(st===6){if(G.loSeen)tutNext();}
 else if(st===7){tg=[G.rune.x,G.rune.z];}
 T.mk-=d;if(tg&&T.mk<=0){T.mk=.9;G.fxs.push({id:'mark',x:tg[0],y:groundAt(tg[0],tg[1],LH*BS)+.4,z:tg[1],ry:0,t:0,life:.9,s:.7});}}
function spawnEnemy(t,x,z,patrol,mid){if(t==='ibat'){t='bat';mid='icebat';}const st={rime:[100,15,30],jarl:[46,13,34],wolf:[4,5,13],fmage:[10,6,24],yeti:[6,6,18],slime:[3,4,7],bat:[2,4,6],burr:[4,5,8],owl:[3,5,9],queen:[46,13,30],matriarch:[48,12,36],bramble:[44,20,50],wyrm:[72,10,14],shard:[3,4,6],shardback:[32,10,16],titan:[78,15,40],beetle:[2,4,6],gloom:[30,9,14],scorp:[5,6,9],scorpk:[34,12,16],djinn:[78,14,40]}[t],I=mkInst(mid||(t==='matriarch'?'matri':t),x,groundAt(x,z,LH*BS),z,PI,t==='burr'?'Move':'Idle',{s:t==='queen'||t==='matriarch'||t==='shardback'||t==='titan'||t==='gloom'||t==='djinn'?1:t==='scorpk'?1.5:t==='rime'?.85:t==='jarl'?.78:t==='wolf'?.62:t==='fmage'?.5:t==='beetle'?.7:.6});
 const e={t,x,z,y:I.y,hp:Math.max(1,Math.round(st[0]*DIF().hp)),max:Math.max(1,Math.round(st[0]*DIF().hp)),r:st[1],eh:st[2],I,kx:0,kz:0,flash:0,cool:1+Math.random()*2,dive:0,patrol,dir:1,home:[x,z],dead:false,state:'',st:0};if(mid==='icebat'){e.ice=1;e.icT=1+Math.random()*2;}G.en.push(e);if(FLO&&G.lf&&G.state!=='start')eSafe(e);G.insts.push(I);return e;}
function addPk(type,x,y,z){const I=mkInst(type==='gem'?'p_gem':type==='key'?'p_key':'p_heart',x,y-4,z,0,'Spin',{s:.55});G.pk.push({type,x,y,z,I});G.insts.push(I);}
function burst(x,y,z,c,n=10,sp=30,s=1.4,gr=90){for(let i=0;i<n&&G.pt.length<220;i++){const a=Math.random()*6.283,u=Math.random();G.pt.push({x,y,z,vx:Math.cos(a)*sp*u,vy:sp*(.4+Math.random()*.9),vz:Math.sin(a)*sp*u,life:.5+Math.random()*.4,max:.9,c,s:s*(.6+Math.random()*.6),g:gr});}}
const hexRGB=h=>{const c=col(h);return [(c>>16&255)/255,(c>>8&255)/255,(c&255)/255];};
function toast(t,s=2.4){const el=$('toast');el.textContent=t;el.classList.add('on');G.toastT=s;}
function shake(a){if(SET.shake)G.shake=Math.max(G.shake,a);}

/* ---- input ---- */
function readInput(dt){const k=c=>KEYS.has(c);let mx=(k('KeyD')||k('ArrowRight')?1:0)-(k('KeyA')||k('ArrowLeft')?1:0),my=(k('KeyW')||k('ArrowUp')?1:0)-(k('KeyS')||k('ArrowDown')?1:0);
 let jump=k('Space'),atk=k('KeyJ')||k('KeyF'),roll=k('KeyK')||k('ShiftLeft')||k('ShiftRight'),rel=k('KeyQ'),talk=k('KeyE'),pause=k('Escape')||k('KeyP');
 mx+=TS.mx;my+=TS.my;jump=jump||!!TS.jump;atk=atk||!!TS.atk||!!(AIM.mb&&SET.aim);roll=roll||!!TS.roll;rel=rel||!!TS.rel;talk=talk||!!TS.talk;pause=pause||!!TS.pause;
 let gp=null;try{gp=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected);}catch(e){}
 if(gp){const ax=i=>Math.abs(gp.axes[i]||0)>.2?gp.axes[i]:0,b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);mx+=ax(0);my-=ax(1);
  {const rx=gp.axes[2]||0,ry=gp.axes[3]||0;if(Math.hypot(rx,ry)>.35){const f=[-Math.sin(cam.yaw),-Math.cos(cam.yaw)],rt=[-f[1],f[0]];AIM.stick=Math.atan2(f[0]*-ry+rt[0]*rx,f[1]*-ry+rt[1]*rx);}else AIM.stick=null;}
  jump=jump||b(0);atk=atk||b(2)||b(7);roll=roll||b(1)||b(6);rel=rel||b(3)||b(5);talk=talk||b(0)&&G.state==='talk';pause=pause||b(9);}
 const P=PREV;Object.assign(IN,{mx:clamp(mx,-1,1),my:clamp(my,-1,1),jump,atk,jumpP:jump&&!P.jump,atkP:(atk&&!P.atk),rollP:roll&&!P.roll,relP:rel&&!P.rel,talk,talkP:talk&&!P.talk,pauseP:pause&&!P.pause});PREV={jump,atk,roll,rel,talk,pause};}
window.addEventListener('keydown',e=>{if(mode!=='play')return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();KEYS.add(e.code);
 if((e.code==='KeyL'||e.code==='Tab')&&(G.state==='play'||G.state==='loadout')){e.preventDefault();toggleLoadout();}});
window.addEventListener('keyup',e=>KEYS.delete(e.code));window.addEventListener('blur',()=>KEYS.clear());
function setRelic(){if(G.pI)G.pI.m=heroModel();G.p&&(G.p.atk=null);hudRelics();}

/* ---- combat ---- */
function damage(e,dmg,kx,kz,quiet){if(e.dead)return;if(e.t==='rime'){if(e.state==='wait'||e.state==='cine')return;if(e.state==='dazed')dmg=Math.ceil(dmg*1.5);if(e.alt>10)e.airHits=(e.airHits||0)+dmg;kx=kz=0;}if((e.t==='queen'||e.t==='bramble')&&(e.state==='wait'||e.state==='cine'))return;if(e.t==='wyrm'&&['wait','cine','under','retract','tailwhip'].includes(e.state))return;if((e.t==='shard'||e.t==='shardback')&&['wait','intro','tunnel','dig'].includes(e.state))return;if(e.t==='titan'&&['wait','cine','trans','break'].includes(e.state))return;if(e.t==='gloom'&&['wait','intro'].includes(e.state))return;if(e.t==='jarl'){if(['wait','intro'].includes(e.state))return;if(e.state==='dizzy')dmg=Math.ceil(dmg*1.5);kx=kz=0;}if(e.t==='scorpk'&&['wait','intro','under'].includes(e.state))return;if(e.t==='djinn'&&['wait','cine','trans'].includes(e.state))return;if(e.t==='matriarch'&&(e.state==='trans'||e.air))return;if(e.t==='wyrm'&&e.state==='stuck')dmg*=2;if(e.t==='bramble'&&e.tired>0)dmg*=2;if(e.t==='titan')dmg=titanArmor(e,dmg);if(e.brk>0)dmg*=2;BK.hit(e,dmg);e.hp-=dmg;e.flash=.14;if(SND&&e.hp>0){sndAt(e.x,e.z,1);SND.play('hit_'+(EHIT[e.t]||'flesh'),quiet?.4:dmg>=3?1.2:.85);sndAt();}const kr=e.t==='queen'?.15:e.t==='djinn'||e.t==='scorpk'||e.t==='bramble'||e.t==='wyrm'||e.t==='titan'||e.t==='shardback'||e.t==='gloom'||e.t==='matriarch'?0:1;e.kx+=kx*kr;e.kz+=kz*kr;if(!quiet){G.hitstop=Math.max(G.hitstop,dmg>=3?.09:.055);shake(dmg>=3?1.4:.6);}
 const c=hexRGB(e.t==='slime'||e.t==='queen'?'#6ee06e':e.t==='bat'?'#a36cff':'#ff8a3c');burst(e.x,e.y+e.eh*.5*(e.t==='queen'?1:1),e.z,[1,1,1],5,40,1,60);burst(e.x,e.y+e.eh*.5,e.z,c,6,35,1.6);
 if(e.hp<=0)kill(e);}
function kill(e){e.dead=true;if(SND){sndAt(e.x,e.z,1);const q=EDIE[e.t];if(q)SND.play('die_'+(e.t==='bat'&&e.ice?'ice':q));else if(EROAR[e.t])SND.play('roar_'+EROAR[e.t]);sndAt();}if(LF)LF.onKill(e);if(e.t==='titan'){titanFinale(e);return;}if(e.t==='matriarch'){shake(3);G.hitstop=.25;burst(e.x,e.y+14,e.z,[.75,.4,1],60,90,3);}const c=hexRGB(e.t==='bat'?'#a36cff':e.t==='burr'?'#ff8a3c':'#6ee06e');burst(e.x,e.y+e.eh*.5,e.z,c,e.t==='queen'?60:18,e.t==='queen'?90:45,e.t==='queen'?3:1.8);
 G.insts=G.insts.filter(I=>I!==e.I);insts=G.insts;
 if(e.t==='shardback'){G.mini=null;G.lockC=null;mbBanner(false);$('boss').classList.remove('on');shake(2.5);G.hitstop=.2;burst(e.x,e.y+12,e.z,[1,.62,.91],60,90,2.6);toast('Prism Shardback is defeated! It dropped a key.',3);addPk('key',e.x,e.y+14,e.z);const q=G.pk[G.pk.length-1];q.vx=(G.p.x-e.x)*.3;q.vz=(G.p.z-e.z)*.3;q.vy=70;for(let k=0;k<8;k++){const an=k/8*6.283;addPk('gem',e.x,e.y+10,e.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(an)*26;g.vz=Math.sin(an)*26;g.vy=60;G.gemTotal++;}if(Math.random()<.5)dropGearR(e.x,e.y+12,e.z,Math.floor(Math.random()*3),G.p.x,G.p.z);return;}
 if(e.t==='scorpk'){G.mini=null;G.lockC=null;mbBanner(false);$('boss').classList.remove('on');shake(2.2);G.hitstop=.18;burst(e.x,e.y+10,e.z,[.95,.8,.5],60,90,2.4,60);toast('The Sandstorm Emperor falls! A sun seal rises from the sand.',3);if(LF&&G.lf)LF.addItem('seal',e.x,e.z,e.gy);for(let k=0;k<8;k++){const an=k/8*6.283;addPk('gem',e.x,e.y+10,e.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(an)*26;g.vz=Math.sin(an)*26;g.vy=60;G.gemTotal++;}if(Math.random()<.5)dropGearR(e.x,e.y+12,e.z,Math.floor(Math.random()*3),G.p.x,G.p.z);return;}
 if(e.t==='djinn'){G.haz=[];G.orbs=[];djinnClean();G.lockC=null;$('boss').classList.remove('on');shake(4);G.hitstop=.3;for(let k=0;k<4;k++)burst(e.x,e.y+10+k*12,e.z,[[.95,.8,.5],[1,.9,.6],[.3,.9,.85],[1,.83,.3]][k],60,120,2.6,30);toast('Sirocco scatters on the wind! A portal opens.',4);dropGear(e.x,e.y+20,e.z,true,G.p.x,G.p.z);const P=G.portal;if(P){P.y0=groundAt(P.x,P.z,LH*BS);P.y=P.y0-40;}G.portalOpen=true;MUS.layer=1;return;}
 if(e.t==='jarl'){FR.jarlDead(e);return;}
 if(e.t==='gloom'){G.mini=null;G.lockC=null;G.dark=0;mbBanner(false);$('boss').classList.remove('on');shake(2.2);G.hitstop=.18;burst(e.x,e.y+12,e.z,[.6,.35,.9],60,90,2.4);toast('Gloomwing is defeated! It dropped a key.',3);for(const b of e.kids||[])if(!b.dead)kill(b);
  addPk('key',e.x,e.y+14,e.z);{const q=G.pk[G.pk.length-1];q.vx=(G.p.x-e.x)*.3;q.vz=(G.p.z-e.z)*.3;q.vy=70;}for(let k=0;k<8;k++){const an=k/8*6.283;addPk('gem',e.x,e.y+10,e.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(an)*26;g.vz=Math.sin(an)*26;g.vy=60;G.gemTotal++;}if(Math.random()<.5)dropGearR(e.x,e.y+12,e.z,Math.floor(Math.random()*3),G.p.x,G.p.z);return;}
 if(e.t==='beetle'){if(!e.boomed){if(e.state==='fuse'){burst(e.x,e.y+4,e.z,[1,.85,.4],14,30,1.2);tone(1200,0,.12,'square',.03,.4);if(!G.tipDefuse){G.tipDefuse=1;toast('Defused!',1.2);}}}}
 if(e.t==='titan'){G.haz=[];for(const f of e.fists)f.I.s=0;for(const o of e.orb)o.s=0;e.beam.s=0;if(e.beam2)e.beam2.s=0;if(e.proj){G.insts=G.insts.filter(q=>q!==e.proj.I);}G.insts=G.insts.filter(q=>!e.fists.some(f=>f.I===q));insts=G.insts;shake(4);G.hitstop=.35;for(let k=0;k<4;k++)burst(e.x,e.y+10+k*10,e.z,[[.48,.9,1],[1,.42,.85],[1,.83,.3],[.8,.66,1]][k],50,110,2.6);G.lockC=null;toast('Prismarch shatters! A portal opens.',4);dropGear(e.x,e.y+20,e.z,true,G.p.x,G.p.z);const P=G.portal;if(P){P.y0=groundAt(P.x,P.z,LH*BS);P.y=P.y0-40;}G.portalOpen=true;$('boss').classList.remove('on');MUS.layer=1;return;}
 if(e.t==='rime'){G.haz=[];G.rimeBliz=0;G.lockC=null;$('boss').classList.remove('on');shake(4);G.hitstop=.3;for(let k=0;k<4;k++)burst(e.x,e.gy+8+k*10,e.z,[[.85,.95,1],[1,1,1],[.6,.85,1],[.75,.9,1]][k],60,110,2.6,60);G.fxs.push({id:'ring',x:e.x,y:e.gy+.5,z:e.z,ry:0,t:0,life:.9,s:2.4,grow:5});toast('Rimefang crashes into the snow and shatters! A portal opens.',4);dropGear(e.x,e.gy+20,e.z,true,G.p.x,G.p.z);const P=G.portal;if(P){P.y0=groundAt(P.x,P.z,LH*BS);P.y=P.y0-40;}G.portalOpen=true;MUS.layer=1;return;}
 if(e.t==='wyrm'){G.haz=[];for(const q of e.segs)q.s=0;if(e.tail)e.tail.s=0;G.insts=G.insts.filter(I=>!e.segs.includes(I));insts=G.insts;shake(3.5);G.hitstop=.3;burst(e.x,e.y+10,e.z,[.45,.8,.35],70,100,3);G.lockC=null;toast('Mossjaw is defeated! A portal opens.',4);dropGear(e.x,e.y+20,e.z,true,G.p.x,G.p.z);G.portalOpen=true;$('boss').classList.remove('on');return;}
 if(e.t==='bramble'){G.haz=[];for(const q of G.en)if(!q.dead&&q!==e){q.dead=true;G.insts=G.insts.filter(I=>I!==q.I);}insts=G.insts;shake(3.5);G.hitstop=.3;burst(e.x,e.y+30,e.z,[1,.55,.15],70,100,3);G.lockC=null;toast('Bramble Unbound is defeated! A portal opens.',4);dropGear(e.x,e.y+24,e.z,true,G.p.x,G.p.z);G.portalOpen=true;$('boss').classList.remove('on');return;}
 if(e.t==='queen'){G.haz=[];shake(3);G.hitstop=.25;G.lockC=null;toast('Queen Gloop is defeated! A portal opens.',4);dropGear(e.x,e.y+20,e.z,true,G.p.x,G.p.z);G.portalOpen=true;$('boss').classList.remove('on');return;}
 const r=Math.random();if(r<.55)addPk('gem',e.x,groundAt(e.x,e.z,e.y+8)+3,e.z);else if(r<.7)addPk('heart',e.x,groundAt(e.x,e.z,e.y+8)+3,e.z);
 // ordinary foes now and then drop a weapon you do not have yet (elites more often)
 if(Math.random()<(e.elite?.5:.04)){const pend=(G.loot||[]).map(l=>l.it.join('|')),pool=WPN.filter(w=>!w.bp&&!SAVE.wep.includes(w.id)&&(WRAR[w.id]||0)<=(e.elite?2:1)&&!pend.includes('wep|weapon|'+w.id));if(pool.length){const w=pool[Math.floor(Math.random()*pool.length)];spawnLoot(['wep','weapon',w.id],e.x,e.y+10,e.z,G.p.x,G.p.z);}}}
function chestInterrupt(c,msg){c.prog=0;c.I.x=c.x;c.I.shake=0;burst(c.x,c.y+8,c.z,[1,.4,.35],10,30,1.1,40);tone(220,0,.18,'square',.04,.6);toast(msg,1.4);}
function hurt(dmg,sx,sz){const p=G.p;if(p.inv>0||G.state!=='play'||G.ride)return;for(const c of G.chests||[])if(!c.open&&(c.prog||0)>.05)chestInterrupt(c,'Hit! Chest opening interrupted.');if(G.gs&&Math.random()<G.gs.block){p.inv=.6;burst(p.x,p.y+7,p.z,[.9,.95,1],10,30,1.1,40);toast(G.gs&&G.gs.glitch?'Glitched!':'Blocked!',.7);shake(.3);return;}dmg*=DIF().dmg;if(BK.f)BK.f.hits++;p.hp-=dmg;p.inv=1.3;{const hf=$('hurtfx');hf.classList.add('on');setTimeout(()=>hf.classList.remove('on'),90);}const gs=G.gs||{};if(gs.warden&&(G.wcd||0)<=0){G.wcd=3;G.fxs.push({id:'ring',x:p.x,y:p.y+.5,z:p.z,ry:0,t:0,life:.5,s:1.4,grow:2.6});burst(p.x,p.y+6,p.z,[.25,.95,1],18,50,1.3,20);for(const e of G.en)if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<26)damage(e,2,(e.x-p.x)*3,(e.z-p.z)*3);}
 if(gs.bramble){let be=null,bd=16;for(const e of G.en){if(e.dead)continue;const dd=Math.hypot(e.x-p.x,e.z-p.z);if(dd<bd){bd=dd;be=e;}}if(be){damage(be,2,0,0);burst(be.x,be.y+5,be.z,[1,.7,.3],8,25,1);}}const dx=p.x-sx,dz=p.z-sz,l=Math.hypot(dx,dz)||1;p.vx=dx/l*48;p.vz=dz/l*48;p.vy=42;p.ground=false;p.atk=null;
 shake(1);G.hitstop=.07;burst(p.x,p.y+6,p.z,[1,.3,.4],10,40,1.3);hudHearts();if(sx!=null)bramblePrick(sx,sz);if(p.hp<=0){G.falls++;toast('Knocked out! Back to the last checkpoint.',3);if(LF&&G.lf)LF.dropGems();respawn();}}
function relicFx(d){const wid=SAVE.eq.weapon;if(!G._wm||G.state!=='play'||!['scim','prismlance','bramblebow','glowpick'].includes(wid))return;const M2=G._wm,pt=(z,y)=>M.xf(M2,[4,4+y,z]);if(G.pt.length>212)return;
 const rate=wid==='bramblebow'?7:wid==='glowpick'?14:wid==='scim'?22:24,k=(G._rf=(G._rf||0)+d*rate*(G.p.atk?2:1));G._rf=k%1;
 for(let i=0;i<Math.floor(k);i++){
  if(wid==='scim'){const z=4+Math.random()*10,t=(z-3)/11,w=pt(z,1+5*t*t+.4);G.pt.push({x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*10,vy:4+Math.random()*8,vz:(Math.random()-.5)*10,life:.6+Math.random()*.5,max:1.1,c:Math.random()<.4?[1,1,.85]:[1,.85,.4],c2:[1,.6,.15],s:.55+Math.random()*.4,g:-3});}
  else if(wid==='glowpick'){const spark=Math.random()<.25,w=spark?pt(-11,0):pt(8+Math.random()*4,(Math.random()-.5)*10);G.pt.push(spark?{x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*14,vy:6+Math.random()*10,vz:(Math.random()-.5)*14,life:.4+Math.random()*.3,max:.7,c:[1,.85,.45],c2:[1,.45,.1],s:.4,g:30}:{x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*5,vy:5+Math.random()*6,vz:(Math.random()-.5)*5,life:1+Math.random()*.7,max:1.7,c:Math.random()<.35?[.45,.95,1]:[.85,.5,1],c2:[.5,.25,.8],s:.5+Math.random()*.35,g:-2});}
  else if(wid==='prismlance'){const head=Math.random()<.7,z=head?8+Math.random()*6:-8+Math.random()*14,w=pt(z,head?(Math.random()-.5)*3:0),c=[[.5,.95,1],[1,.5,.9],[1,1,1],[.8,.7,1]][Math.floor(Math.random()*4)];G.pt.push({x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*12,vy:(Math.random()-.3)*12,vz:(Math.random()-.5)*12,life:.4+Math.random()*.4,max:.8,c,c2:[.6,.5,1],s:.5+Math.random()*.5,g:0});}
  else{const z=-10+Math.random()*20,w=pt(z,(z/10)**2*4.2-1),petal=Math.random()<.45;G.pt.push({x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*16,vy:2+Math.random()*4,vz:(Math.random()-.5)*16,life:1.1+Math.random()*.6,max:1.7,c:petal?[1,.62,.8]:[.35,.72,.3],c2:petal?[1,.8,.9]:[.55,.6,.25],s:.6,g:14});}}}
function emberFx(d){relicFx(d);if(SAVE.eq.weapon!=='ember'||!G._wm||G.state!=='play'){G._bladeW=null;return;}const M2=G._wm,pt=(z,y)=>{const w=M.xf(M2,[4,4+y,z]);return w;},tb=z=>{const t=(z-3)/8;return 1+t*t*3;};
 const mid=pt(8,tb(8));G._bladeW=mid;const sw=G.p.atk?2:1;if(G.pt.length>215)return;G._ef=(G._ef||0)+d*75*sw;
 while(G._ef>=1){G._ef--;const z=3+Math.random()*8.5,w=pt(z,tb(z)+.3+Math.random()*.6),r=Math.random();
  if(r<.86)G.pt.push({x:w[0]+(Math.random()-.5)*1.6,y:w[1],z:w[2]+(Math.random()-.5)*1.6,vx:(Math.random()-.5)*7,vy:12+Math.random()*14,vz:(Math.random()-.5)*7,life:.3+Math.random()*.32,max:.62,c:Math.random()<.35?[1,1,.9]:[1,.9,.45],c2:[.9,.16,.02],s:1.5+Math.random()*1.1,g:-40});
  else if(r<.93)G.pt.push({x:w[0],y:w[1],z:w[2],vx:(Math.random()-.5)*34,vy:26+Math.random()*34,vz:(Math.random()-.5)*34,life:.5+Math.random()*.5,max:1,c:[1,.9,.5],c2:[1,.25,.02],s:.38,g:-6});
  else if(r<.965)G.pt.push({x:w[0],y:w[1]+2,z:w[2],vx:(Math.random()-.5)*5,vy:16+Math.random()*10,vz:(Math.random()-.5)*5,life:.45,max:.45,c:[1,.55,.12],c2:[.55,.08,.02],s:1.9,g:-20});}
 }
function bramblePrick(sx,sz){if(!(G.gs&&G.gs.bramble))return;for(const e of G.en)if(!e.dead&&Math.hypot(e.x-sx,e.z-sz)<16){damage(e,1,(e.x-G.p.x)*2,(e.z-G.p.z)*2);burst(e.x,e.y+6,e.z,[.4,.75,.3],8,30,1.1);}}
function respawn(){const p=G.p,c=G.cp;G.haz=[];if(G.frost){G.frost.cold=Math.min(G.frost.cold,.25);G.frost.ft=2;}if(LF)LF.onRespawn();if(G.lf)G.lf.fly=null;p.swim=false;p.dive=0;Object.assign(p,{x:c.x,y:c.y+.1,z:c.z,vx:0,vy:0,vz:0,hp:maxHP(),inv:1.5,atk:null,roll:0});
 const V2=G.vault;if(V2&&V2.started&&!V2.cleared){for(const e of V2.list)if(!e.dead){e.dead=true;G.insts=G.insts.filter(I=>I!==e.I);}insts=G.insts;V2.started=false;G.lockC=null;$('boss').classList.remove('on');}
 const q=G.queen;if(q&&!q.dead&&q.state!=='wait'){q.hp=q.max;q.state='wait';q.x=q.home[0];q.z=q.home[1];q.I.qy=0;q.ph=1;q.I.tint=null;q.I.sq=1;G.lockC=null;$('boss').classList.remove('on');}
 G.dark=0;const mb=G.mini;if(mb&&!mb.dead){for(const b of mb.kids||[])if(!b.dead)kill(b);mb.kids=[];mb.I.red=0;mb.I.tint=null;mb.y=mb.gy||mb.y;mb.hp=mb.max;mb.state='wait';mb.raged=0;mb.I.s=mb.t==='gloom'?1:mb.t==='jarl'?.78:0;if(mb.t==='jarl'){FR.jarlHide(mb);mb.horns=0;mb.cyc=0;mb.fl=null;}mb.x=mb.home[0];mb.z=mb.home[1];G.mini=null;G.lockC=null;mbBanner(false);$('boss').classList.remove('on');}
 const dj=G.djinn;if(dj&&!dj.dead&&dj.state!=='wait'){djinnClean();djinnSwap(dj,1);dj.hp=dj.max;dj.state='wait';dj.cyc=0;dj.ob=null;for(const o of G.obel||[]){o.up=true;o.I.fall=0;}G.lockC=null;$('boss').classList.remove('on');}
 const ti=G.titan;if(ti&&!ti.dead&&ti.state!=='wait'){resetArena();titanCleanup(ti);ti.arm=[...TARM[1]];ti.I.armV=[1,1,1];ti.I.grav=0;ti.hp=ti.max;ti.state='wait';ti.floor=AR.h*BS;ti.y=ti.floor;titanSwap(ti,1);ti.lift=0;ti.cyc=0;ti.I.charge=0;ti.I.tint=null;ti.beam.s=0;if(ti.beam2)ti.beam2.s=0;if(ti.proj){G.insts=G.insts.filter(q=>q!==ti.proj.I);ti.proj=null;}ti.tp=null;for(const f of ti.fists)f.busy=0;for(const f of G.ftiles||[])G.insts=G.insts.filter(q=>q!==f.I);G.ftiles=[];insts=G.insts;G.lockC=null;$('boss').classList.remove('on');}
 const wy=G.wyrm;if(wy&&!wy.dead&&wy.state!=='wait'){wy.hp=wy.max;wy.state='wait';wy.raged=0;wy.I.s=0;wy.I.tint=null;wy.cyc=0;wy.tw=0;if(wy.tail)wy.tail.s=0;wy.x=wy.home[0];wy.z=wy.home[1];for(const q of wy.segs)q.s=0;G.lockC=null;$('boss').classList.remove('on');}
 const br=G.bram;if(br&&!br.dead&&br.state!=='wait'){br.hp=br.max;br.state='wait';br.raged=0;br.tired=0;br.I.anim='Idle';G.lockC=null;$('boss').classList.remove('on');}BK.respawn();hudHearts();}
function nearestEnemy(range,ang){const p=G.p;let best=null,bd=1e9;for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e),dx=ex-p.x,dz=ez-p.z,d=Math.hypot(dx,dz)-e.r;if(d>range)continue;const da=Math.abs(wrapA(Math.atan2(dx,dz)-p.ry));if(da>ang)continue;if(d<bd){bd=d;best=e;}}return best;}
const WYUP=['rise','breath','roots','spit','lunge','stuck'];
function wyUp(e){return e.t==='wyrm'&&e.I&&e.I.s>0&&WYUP.includes(e.state);}
function tgtXZ(e){if(wyUp(e)&&e.state!=='stuck'){const a=e.I.ry||0;return [e.x+Math.sin(a)*12,e.z+Math.cos(a)*12];}return [e.x,e.z];}
// weapon effects that live on after the swing: delayed hits, the Sunscorch sand cyclone, Glowroot light pools
function stepWeaponFx(d){for(const l of G.later){l.t-=d;if(l.t<=0){l.done=1;l.f();}}G.later=G.later.filter(l=>!l.done);
 for(const c of G.cyc){c.life-=d;c.a+=d*14;const nx=c.x+c.vx*d,nz=c.z+c.vz*d,gy=groundAt(nx,nz,c.y+8);if(gy<-900||Math.abs(gy-c.y)>8||solidAt(nx,gy+4,nz)){c.vx*=-.4;c.vz*=-.4;}else{c.x=nx;c.z=nz;c.y=gy;}c.vx*=Math.exp(-.5*d);c.vz*=Math.exp(-.5*d);
  for(let i=0;i<4&&G.pt.length<236;i++){const h=Math.random()*16,a=c.a+Math.random()*6.283,r=2+h*.45;G.pt.push({x:c.x+Math.cos(a)*r,y:c.y+h,z:c.z+Math.sin(a)*r,vx:-Math.sin(a)*40,vy:10,vz:Math.cos(a)*40,life:.35,max:.35,c:Math.random()<.6?[1,.85,.5]:[.85,.65,.35],s:1.2,g:0});}
  c.tk-=d;for(const e of G.en){if(e.dead)continue;const boss=RUN.BOSS.includes(e.t),dx=c.x-e.x,dz=c.z-e.z,dd=Math.hypot(dx,dz);if(dd<24&&Math.abs(e.y-c.y)<16){if(dd>2&&!boss){e.x+=dx/dd*Math.min(dd,40*d);e.z+=dz/dd*Math.min(dd,40*d);}if(c.tk<=0&&dd<10+e.r){damage(e,1,0,0,1);if(!boss)e.stun=Math.max(e.stun||0,.3);}}}if(c.tk<=0)c.tk=.25;
  if(c.life<=0){shake(1);G.hitstop=Math.max(G.hitstop,.05);G.fxs.push({id:'ring',x:c.x,y:c.y+.5,z:c.z,ry:0,t:0,life:.5,s:1.4,grow:3});G.fxs.push({id:'sunarc',x:c.x,y:c.y+6,z:c.z,ry:0,t:0,life:.3,s:1.3,rz:1.57});for(let i=0;i<34&&G.pt.length<238;i++){const an=i/34*6.283,v=60+Math.random()*40;G.pt.push({x:c.x,y:c.y+5,z:c.z,vx:Math.cos(an)*v,vy:20+Math.random()*40,vz:Math.sin(an)*v,life:.7,max:.7,c:i%2?[1,.9,.4]:[1,.55,.15],c2:[.6,.2,.05],s:1.8,g:40});}tone(140,0,.5,'sawtooth',.05,.6);for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e);if(Math.hypot(ex-c.x,ez-c.z)<18+e.r&&(wyUp(e)||Math.abs(e.y-c.y)<14)){damage(e,3,(ex-c.x)*3,(ez-c.z)*3);if(!e.dead)e.burn=Math.max(e.burn||0,2);}}}}
 G.cyc=G.cyc.filter(c=>c.life>0);
 for(const g of G.glow){g.life-=d;g.tk-=d;if(G.pt.length<230&&Math.random()<d*26){const a=Math.random()*6.283,r=Math.random()*15;G.pt.push({x:g.x+Math.cos(a)*r,y:g.y+.5,z:g.z+Math.sin(a)*r,vx:0,vy:8+Math.random()*10,vz:0,life:.8,max:.8,c:Math.random()<.5?[.8,.45,1]:[.45,.95,1],s:1,g:-2});}
  if(g.tk<=0){g.tk=.5;for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e);if(Math.hypot(ex-g.x,ez-g.z)<15+e.r&&(wyUp(e)||Math.abs(e.y-g.y)<10))damage(e,1,0,0,1);}}}
 G.glow=G.glow.filter(g=>g.life>0);}
// ===== Sunscorch Scimitar: Sun Cut (wide blinding slash), Dune Dash (dash-slash through foes) and Solar Whirl (double spin, sand twister, solar flare) =====
function scimStep(a,d){const p=G.p,s=Math.sin(p.ry),c=Math.cos(p.ry),q=a.t/a.d,gy=()=>groundAt(p.x,p.z,p.y+6),gold=()=>Math.random()<.5?[1,.85,.35]:[1,.6,.15],heavy=n=>{if(n){G.hitstop=Math.max(G.hitstop,.05);shake(.45);}};
 const blind=foes=>{for(const e of foes)if(!e.dead&&!RUN.BOSS.includes(e.t)){e.stun=Math.max(e.stun||0,.6);burst(e.x,e.y+6,e.z,[1,.85,.5],6,25,1.1,30);}};
 if(a.combo===0&&!a.hit&&q>=.38){a.hit=true;const foes=arcFoes(17,1.65),n=hitArc(17,1.65,2,60);blind(foes);heavy(n);
  G.fxs.push({id:'sunarc',x:p.x+s*2,y:p.y+6,z:p.z+c*2,ry:p.ry,t:0,life:.22,s:.85,rz:.25});for(let i=0;i<16&&G.pt.length<236;i++){const an=p.ry-1.4+i/15*2.8,v=50+Math.random()*30;G.pt.push({x:p.x+Math.sin(an)*9,y:p.y+5,z:p.z+Math.cos(an)*9,vx:Math.sin(an)*v,vy:6+Math.random()*12,vz:Math.cos(an)*v,life:.45,max:.45,c:gold(),c2:[.7,.35,.1],s:1.3,g:20});}tone(880,0,.12,'triangle',.04,.6);}
 if(a.combo===1){a.set=a.set||new Set();if(q>.12&&q<.6){p.vx=s*235;p.vz=c*235;p.inv=Math.max(p.inv,.12);
   for(const e of G.en){if(e.dead||a.set.has(e))continue;const [ex,ez]=tgtXZ(e);if(Math.hypot(ex-p.x,ez-p.z)<8+e.r&&(wyUp(e)||Math.abs(e.y-p.y)<12)){a.set.add(e);const sd=((ex-p.x)*c-(ez-p.z)*s)>=0?1:-1;damage(e,2,c*sd*70,-s*sd*70);if(!e.dead&&!RUN.BOSS.includes(e.t))e.stun=Math.max(e.stun||0,.5);burst(ex,e.y+6,ez,[1,.9,.5],10,40,1.3,20);heavy(1);G.fxs.push({id:'sunarc',x:ex,y:e.y+6,z:ez,ry:p.ry+PI/2,t:0,life:.16,s:.5,rz:1.2});}}
   for(let i=0;i<3&&G.pt.length<236;i++)G.pt.push({x:p.x-s*2+(Math.random()-.5)*3,y:p.y+1+Math.random()*9,z:p.z-c*2+(Math.random()-.5)*3,vx:-s*30,vy:4,vz:-c*30,life:.4,max:.4,c:i?[.95,.8,.5]:[1,.95,.7],s:i?1.6:1.1,g:0});
   if(!a.whoosh){a.whoosh=1;tone(300,0,.25,'sawtooth',.03,.2);tone(140,0,.3,'triangle',.03,1.5);}}
  if(q>=.6&&!a.hit){a.hit=true;p.vx*=.25;p.vz*=.25;burst(p.x,gy()+1,p.z,[.95,.8,.5],16,45,1.4,60);G.fxs.push({id:'sunarc',x:p.x+s*3,y:p.y+5,z:p.z+c*3,ry:p.ry+PI,t:0,life:.2,s:.7,rz:-.3});}}
 if(a.combo===2){const marks=[.3,.62];for(let k=a.hits;k<marks.length;k++)if(q>=marks[k]){a.hits=k+1;const foes=arcFoes(17,PI*2),n=hitArc(17,PI*2,2,-55);for(const e of foes)if(!e.dead)e.burn=Math.max(e.burn||0,1.6);heavy(n);
    G.fxs.push({id:'sunarc',x:p.x,y:p.y+4,z:p.z,ry:p.ry+k*PI,t:0,life:.25,s:1,rz:0});G.fxs.push({id:'sunarc',x:p.x,y:p.y+4,z:p.z,ry:p.ry+PI+k*PI,t:0,life:.25,s:1,rz:0});burst(p.x,p.y+4,p.z,[1,.85,.45],18,55,1.3,30);tone(660+k*220,0,.15,'triangle',.04,.6);}
  if(q>.15&&q<.85&&G.pt.length<230){const an=p.ry-PI*4*ease((q-.08)/.78);for(let i=0;i<2;i++)G.pt.push({x:p.x+Math.sin(an)*13,y:p.y+3+Math.random()*4,z:p.z+Math.cos(an)*13,vx:Math.cos(an)*30,vy:8,vz:-Math.sin(an)*30,life:.5,max:.5,c:[.95,.8,.5],s:1.5,g:5});}
  if(q>=.86&&!a.hit){a.hit=true;const y0=gy();G.cyc.push({x:p.x+s*9,z:p.z+c*9,y:y0,vx:s*42,vz:c*42,life:1.9,tk:0,a:0,max:1.9});shake(.8);G.hitstop=Math.max(G.hitstop,.06);
   for(let i=0;i<30&&G.pt.length<238;i++){const h=Math.random()*40;G.pt.push({x:p.x+(Math.random()-.5)*4,y:y0+h,z:p.z+(Math.random()-.5)*4,vx:0,vy:30,vz:0,life:.6,max:.6,c:[1,.95-h/120,.6-h/100],s:1.8,g:0});}
   G.fxs.push({id:'ring',x:p.x,y:y0+.5,z:p.z,ry:0,t:0,life:.5,s:1.2,grow:2.6});tone(220,0,.6,'sawtooth',.05,.3);}}}
function arcFoes(range,ang){const p=G.p,o=[];for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e),dx=ex-p.x,dz=ez-p.z,d=Math.hypot(dx,dz);if(d>range+e.r)continue;if(d>4&&Math.abs(wrapA(Math.atan2(dx,dz)-p.ry))>ang)continue;o.push(e);}return o;}
function hitArc(range,ang,dmg,kn){const p=G.p;let n=0;for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e),dx=ex-p.x,dz=ez-p.z,d=Math.hypot(dx,dz);if(d>range+e.r)continue;if(d>4&&Math.abs(wrapA(Math.atan2(dx,dz)-p.ry))>ang)continue;
  const ey=e.y+(e.t==='bat'?6:0);if(!wyUp(e)&&(ey>p.y+14||ey+e.eh<p.y-3))continue;damage(e,dmg,dx/(d||1)*kn,dz/(d||1)*kn);n++;}return n;}
function aimUpdate(d){AIM.ry=AIM.pt=AIM.tgt=null;const p=G.p,on=SET.aim&&mode==='play'&&p;cv.style.cursor=on&&AIM.mouse&&G.state==='play'?'crosshair':'';if(!on||G.state!=='play')return;
 if(AIM.stick!=null){AIM.ry=AIM.stick;return;}
 if(AIM.sx==null||!CAMR||!(AIM.mouse||performance.now()-AIM.tap<450))return;const r=cv.getBoundingClientRect();if(!r.width)return;
 const nx=(AIM.sx-r.left)/r.width*2-1,ny=1-(AIM.sy-r.top)/r.height*2,{eye:o,ct,asp}=CAMR,nv=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l);};
 const z=nv([o[0]-ct[0],o[1]-ct[1],o[2]-ct[2]]),x=nv([z[2],0,-z[0]]),y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]],tf=Math.tan(.275);
 const dv=nv([0,1,2].map(i=>-z[i]+x[i]*nx*tf*asp+y[i]*ny*tf));
 // an enemy under the pointer wins (also bats and bosses up in the air); otherwise the point at chest height
 let best=null,bs=1e9;for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e);if(Math.hypot(ex-p.x,ez-p.z)>170)continue;const cy=e.y+(e.t==='bat'?6:0)+(e.eh||8)*.5,v=[ex-o[0],cy-o[1],ez-o[2]],s=v[0]*dv[0]+v[1]*dv[1]+v[2]*dv[2];if(s<0)continue;
  const pd=Math.hypot(v[0]-dv[0]*s,v[1]-dv[1]*s,v[2]-dv[2]*s);if(pd<(e.r||4)+Math.max(3,(e.eh||8)*.35)&&s<bs){bs=s;best=e;}}
 if(best){const [ex,ez]=tgtXZ(best);AIM.tgt=best;AIM.pt=[ex,best.y+(best.t==='bat'?6:0)+(best.eh||8)*.5,ez];}
 else{if(dv[1]>-1e-3)return;const s=(p.y+6-o[1])/dv[1];AIM.pt=[o[0]+dv[0]*s,p.y+6,o[2]+dv[2]*s];}
 const ax=AIM.pt[0]-p.x,az=AIM.pt[2]-p.z;if(Math.hypot(ax,az)<.5)return;AIM.ry=Math.atan2(ax,az);
 AIM.mk-=d;if(AIM.mk<=0){AIM.mk=.08;const gx=AIM.pt[0],gz=AIM.pt[2];G.fxs.push({id:'aimmark',x:gx,y:groundAt(gx,gz,(AIM.tgt?AIM.tgt.y:p.y)+20)+.5,z:gz,ry:cam.yaw,t:0,life:.1,s:AIM.tgt?1.1:.7});}}
// face where the player aims (advanced aiming), or else snap to the nearest foe in front
function faceAim(range,ang){const p=G.p;if(AIM.ry!=null){p.ry=AIM.ry;return AIM.tgt;}const t=nearestEnemy(range,ang);if(t)p.ry=Math.atan2(t.x-p.x,t.z-p.z);return t;}
function startThrust(combo){const p=G.p;faceAim(32,.9);p.atk={type:'spear',t:0,d:[.34,.34,.62][combo],combo,hit:false,next:false,set:new Set()};p.vx+=Math.sin(p.ry)*14;p.vz+=Math.cos(p.ry)*14;}
function spearHit(range,ang,dmg,kn,pois,set){const p=G.p;let n=0;for(const e of G.en){if(e.dead||(set&&set.has(e)))continue;const [ex,ez]=tgtXZ(e),dx=ex-p.x,dz=ez-p.z,d=Math.hypot(dx,dz);if(d>range+e.r)continue;if(d>4&&Math.abs(wrapA(Math.atan2(dx,dz)-p.ry))>ang)continue;
  const ey=e.y+(e.t==='bat'?6:0);if(!wyUp(e)&&(ey>p.y+14||ey+e.eh<p.y-3))continue;damage(e,dmg,dx/(d||1)*kn,dz/(d||1)*kn);if(pois&&!e.dead)e.poison=Math.max(e.poison||0,pois);if(set)set.add(e);n++;}return n;}
function spearStreak(len,c){const p=G.p,s=Math.sin(p.ry),co=Math.cos(p.ry);for(let k=0;k<12&&G.pt.length<230;k++){const f=4+k/11*len;G.pt.push({x:p.x+s*f,y:p.y+6,z:p.z+co*f,vx:s*30,vy:0,vz:co*30,life:.16+k*.006,max:.24,c,s:1.3-k*.04,g:0});}}
function startSwing(combo){const p=G.p,wid=SAVE.eq.weapon;faceAim(26,4);p.atk={type:'blade',t:0,d:(wid==='twig'?[.25,.25,.48]:wid==='scim'?[.36,.42,1.05]:wid==='ember'?[.34,.34,.64]:wid==='rimeblade'?[.35,.35,.66]:[.32,.32,.6])[combo],combo,hit:false,next:false,hits:0};const L=combo===2?34:24;p.vx+=Math.sin(p.ry)*L;p.vz+=Math.cos(p.ry)*L;}
function fireArrow(power){if(fireArrow.vol===undefined)fireArrow.vol=0;const p=G.p;faceAim(90,.5);const s=Math.sin(p.ry),c=Math.cos(p.ry);let avy=0;if(AIM.pt&&AIM.ry!=null){const dh=Math.hypot(AIM.pt[0]-p.x,AIM.pt[2]-p.z);if(dh>4)avy=clamp((AIM.pt[1]-(p.y+6))/dh,-.6,.9)*170;}
 const wid=SAVE.eq.weapon;if(wid==='thorn'&&!fireArrow.vol){for(const k of [1,2])G.later.push({t:k*.09,f:()=>{fireArrow.vol=1;fireArrow(power);fireArrow.vol=0;}});}const spread=wid==='bramblebow'?(power?[-.36,-.18,0,.18,.36]:[-.22,0,.22]):[0];for(const da of spread){const s2=Math.sin(p.ry+da),c2=Math.cos(p.ry+da);G.ar.push({x:p.x+s2*4,y:p.y+6,z:p.z+c2*4,vx:s2*170,vz:c2*170,vy:avy,ry:p.ry+da,life:.85,dmg:(power?2:1)+(wid==='comet'?1:0),pierce:power||wid==='comet',hit:new Set(),comet:wid==='comet',root:wid==='bramblebow'});}if(power)burst(p.x+s*5,p.y+6,p.z+c*5,[1,.9,.5],6,20,1);}

/* ---- player ---- */
/* ---- Rusty's chain hook (jump again in the air). It takes the best target in the direction you hold:
   a foe (small ones are dragged to him, big ones and bosses pull him in), else a ledge up to 9 blocks from where he jumped, else a short swing ---- */
const hand=p=>{const H=p.hk,s=Math.sin(p.ry),c=Math.cos(p.ry);if(H&&H.st==='wind')return [p.x-c*3,p.y+16,p.z+s*3];if(H&&H.st==='yank')return [p.x-s*2-c*4,p.y+6,p.z-c*2+s*4];return [p.x+s*5-c*3.4,p.y+8.5,p.z+c*5+s*3.4];};
const clearLine=(x0,y0,z0,x1,y1,z1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0,y1-y0)/3);for(let i=1;i<n;i++){const k=i/n;if(solidAt(x0+(x1-x0)*k,y0+(y1-y0)*k,z0+(z1-z0)*k))return false;}return true;};
function hookAim(p){let dx,dz;const f=[-Math.sin(cam.yaw),-Math.cos(cam.yaw)],r=[-f[1],f[0]],ix=f[0]*IN.my+r[0]*IN.mx,iz=f[1]*IN.my+r[1]*IN.mx,q=Math.hypot(ix,iz);if(AIM.ry!=null){dx=Math.sin(AIM.ry);dz=Math.cos(AIM.ry);}else if(q>.1){dx=ix/q;dz=iz/q;}else{dx=Math.sin(p.ry);dz=Math.cos(p.ry);}
 const ry=Math.atan2(dx,dz);let best=null,bs=1e9;
 for(const e of G.en){if(e.dead||e.sleep||e.state==='wait')continue;const [ex,ez]=tgtXZ(e),d=Math.hypot(ex-p.x,ez-p.z),a=Math.abs(wrapA(Math.atan2(ex-p.x,ez-p.z)-ry)),ey=(e.t==='wyrm'?e.y-8:e.y);if(d>66+e.r||d<8||a>.6||Math.abs(ey-p.y)>34||e.t==='wyrm'&&!wyUp(e))continue;const ty=ey+Math.min(e.eh*.5,14);if(!clearLine(p.x,p.y+8,p.z,p.x+(ex-p.x)*(1-e.r/d*.9),ty+1,p.z+(ez-p.z)*(1-e.r/d*.9)))continue;const sc=d+a*50;if(sc<bs){bs=sc;best={e,x:ex,y:ty,z:ez};}}
 if(best)return best;const tk=p.tk||[p.x,p.y,p.z],L=G.lockC;
 for(let D=56;D>=16;D-=3){const x=p.x+dx*D,z=p.z+dz*D;if(Math.hypot(x-tk[0],z-tk[2])>55||L&&Math.hypot(x-L.x,z-L.z)>L.r-2)continue;const y=groundAt(x,z,Math.max(p.y,tk[1])+8);if(y<-900||y>tk[1]+12.5||y<p.y-60||waterTop(x,z)!=null||fl(Math.floor(x/BS),Math.floor(z/BS))&&y<BS*2.4)continue;const o={x,y:y+.2,z};if(hits(o,2.3,10)||FLO&&LF.fenceHit(o,2.3,10))continue;if(!clearLine(p.x,p.y+6,p.z,x,y+7,z))continue;return {x,y:y+1,z,ground:1};}
 let D=24;while(D>8&&!clearLine(p.x,p.y+6,p.z,p.x+dx*D,p.y+6,p.z+dz*D))D-=4;return {x:p.x+dx*D,y:p.y,z:p.z+dz*D,air:1};}
function hookEnd(p){p.hk=null;if(G.hkI)for(const I of G.hkI)I.s=0;}
function hookStep(p,H0,d){p.hkCd=Math.max(0,(p.hkCd||0)-d);if(p.ground)p.tk=[p.x,p.y,p.z];
 if(G.pt.length<215&&Math.random()<d*5)G.pt.push({x:p.x+Math.sin(p.ry)*3+(Math.random()-.5)*2,y:p.y+7,z:p.z+Math.cos(p.ry)*3+(Math.random()-.5)*2,vx:(Math.random()-.5)*5,vy:12+Math.random()*8,vz:(Math.random()-.5)*5,life:.7,max:.7,c:[1,.6,.2],c2:[.6,.12,.05],s:.7,g:-6});
 if(p.swim||G.ride||p.hp<=0){if(p.hk)hookEnd(p);return;}
 if(!p.hk){if(!(IN.jumpP&&!p.ground&&p.jumps<2&&!(p.coyote>0)))return;const g=groundAt(p.x,p.z,p.y+4),safe=g>-900&&waterTop(p.x,p.z)==null&&p.y-g<30;if(p.hkCd>0&&safe)return;
  const T=hookAim(p);p.ry=Math.atan2(T.x-p.x,T.z-p.z);p.jumps=2;p.cut=true;p.leap=0;p.atk=null;p.roll=0;p.hk={st:'wind',t:0,T,x:p.x,y:p.y+16,z:p.z,vx:p.vx*.55,vy:Math.max(p.vy*.35,4),vz:p.vz*.55,stuck:0};p.hkCd=1.2;sfx('whirl');return;}
 const H=p.hk,T=H.T,e=T.e,c=hand(p);H.t+=d;
 if(e&&!e.dead){const [ex,ez]=tgtXZ(e);T.x=ex;T.z=ez;}
 const fire=(n,x,y,z)=>{for(let i=0;i<n&&G.pt.length<228;i++)G.pt.push({x:x+(Math.random()-.5)*2.5,y:y+(Math.random()-.5)*2.5,z:z+(Math.random()-.5)*2.5,vx:(Math.random()-.5)*16,vy:6+Math.random()*14,vz:(Math.random()-.5)*16,life:.4,max:.4,c:[1,.8,.35],c2:[.9,.15,.02],s:1.5,g:-10});};
 // one and a half turns over the head: he hangs in the air for a moment, the fire flares up
 if(H.st==='wind'){const k=Math.min(1,H.t/.24),a=p.ry+2.2+k*9.6,R=5+k*7;H.vx*=Math.exp(-3*d);H.vz*=Math.exp(-3*d);H.vy=Math.max(H.vy-40*d,-3);H.x=c[0]+Math.sin(a)*R;H.z=c[2]+Math.cos(a)*R;H.y=c[1]+2;H.a=a;fire(2,H.x,H.y,H.z);if(H.hit==null&&e&&e.dead){return hookEnd(p);}if(k<1)return hookDraw(p);
  H.st='out';H.t=0;H.sx=H.x;H.sy=H.y;H.sz=H.z;sfx('hook');shake(.25);H.vx*=.4;H.vz*=.4;return hookDraw(p);}
 if(H.st==='out'){const D0=Math.hypot(T.x-p.x,T.z-p.z),k=Math.min(1,H.t/(.07+D0*.0012));H.vy=Math.max(H.vy-60*d,-8);fire(2,H.x,H.y,H.z);H.x=H.sx+(T.x-H.sx)*k;H.y=H.sy+(T.y-H.sy)*k;H.z=H.sz+(T.z-H.sz)*k;if(k<1)return hookDraw(p);
  sfx('hooked');shake(T.air?.2:.7);if(!T.air){G.hitstop=Math.max(G.hitstop,.05);burst(T.x,T.y+1,T.z,[1,.75,.3],18,60,1.5,60);}H.t=0;H.st='pull';H.sp=0;p.inv=Math.max(p.inv,.25);
  if(e){if(e.dead)return hookEnd(p);const small=!BOSSN[e.t]&&e.r<=7&&!['yeti','jarl','fmage'].includes(e.t),spot=q=>{const fx=p.x+Math.sin(p.ry)*q,fz=p.z+Math.cos(p.ry)*q,fy=groundAt(fx,fz,p.y+6),o={x:fx,y:fy+.2,z:fz};return fy>-900&&p.y-fy<30&&waterTop(fx,fz)==null&&!solidAt(fx,fy+3,fz)&&!(FLO&&LF.fenceHit(o,1,6))&&[fx,fy,fz];},sp=small&&(spot(9)||spot(12)||spot(6)||spot(4));if(sp){const [fx,fy,fz]=sp;H.st='yank';H.to=[fx,e.t==='bat'?fy+6:fy,fz];H.from=[e.x,e.y,e.z];e.stun=Math.max(e.stun||0,1.6);}}}
 if(H.st==='yank'){const k=clamp((H.t-.07)/.21,0,1),q=k*k;fire(1,e.x,e.y+5,e.z);H.vx=H.vz=0;H.vy=2;if(e.dead)return hookEnd(p);e.x=H.from[0]+(H.to[0]-H.from[0])*q;e.y=H.from[1]+(H.to[1]-H.from[1])*q+Math.sin(k*PI)*13;e.z=H.from[2]+(H.to[2]-H.from[2])*q;e.kx=e.kz=0;Object.assign(e.I,{x:e.x,y:e.y,z:e.z});H.x=e.x;H.y=e.y+e.eh*.5;H.z=e.z;
  if(k>=1){hookEnd(p);p.vy=6;e.stun=1.5;damage(e,2,0,0);shake(1.1);sfx('slam');G.hitstop=Math.max(G.hitstop,.08);burst(e.x,e.y+3,e.z,[1,.6,.25],24,65,1.6,70);G.fxs.push({id:'ring',x:e.x,y:groundAt(e.x,e.z,e.y+4)+.4,z:e.z,ry:0,t:0,life:.35,s:.6,grow:2.4});return;}return hookDraw(p);}
 if(H.st==='pull'){H.x=T.x;H.y=T.y;H.z=T.z;if(e&&e.dead){p.vy=20;return hookEnd(p);}const ty=e?T.y-4:T.y,dx=T.x-p.x,dy=ty-p.y,dz=T.z-p.z,D=Math.hypot(dx,dy,dz)||1,ten=H.t<.08,v=ten?-14:H.sp=Math.min(215,(H.sp||70)+900*d),rch=e?e.r+6:4+v*d*.5;
  if(ten){H.vx=-dx/D*14;H.vz=-dz/D*14;H.vy=2;p.inv=Math.max(p.inv,.2);fire(1,p.x,p.y+8,p.z);return hookDraw(p);}
  if(H.lx!=null&&Math.hypot(p.x-H.lx,p.y-H.ly,p.z-H.lz)<v*d*.25)H.stuck+=d;H.lx=p.x;H.ly=p.y;H.lz=p.z;
  if(e&&Math.hypot(dx,dz)<rch){damage(e,3,0,0);shake(1);G.hitstop=Math.max(G.hitstop,.07);sfx('slam');burst(p.x+dx/D*5,p.y+6,p.z+dz/D*5,[1,.7,.3],22,60,1.6,40);p.inv=Math.max(p.inv,.45);hookEnd(p);p.vx=-dx/D*45;p.vz=-dz/D*45;p.vy=46;return;}
  if(D<rch||H.t>.8||H.stuck>.22){const hs=Math.hypot(H.vx,H.vz)||1,k=H0.maxs/hs;p.vx=H.vx*k;p.vz=H.vz*k;p.vy=4;if(T.ground&&D<rch+4){sfx('thud');shake(.6);burst(p.x,p.y+1,p.z,[1,.6,.25],16,50,1.5,70);G.fxs.push({id:'ring',x:p.x,y:T.y,z:p.z,ry:0,t:0,life:.3,s:.5,grow:2});p.land=.2;p.landK=1;p.vy=-20;p.vx*=.55;p.vz*=.55;}hookEnd(p);return;}
  H.vx=dx/D*v;H.vy=dy/D*v+(T.ground?6:0);H.vz=dz/D*v;p.inv=Math.max(p.inv,.2);if(H.stuck>0&&!T.air)H.vy=Math.max(H.vy,p.y<T.y+14?75:0);fire(2,p.x,p.y+6,p.z);}
 hookDraw(p);}
function hookDraw(p){const H=p.hk,N=22;if(!H)return;if(!G.hkI||!G.insts.includes(G.hkI[0])){G.hkI=[mkInst('rhook',p.x,p.y,p.z,0,'Still',{s:0})];for(let k=0;k<N;k++)G.hkI.push(mkInst('rlink',p.x,p.y,p.z,0,'Still',{s:0}));G.insts.push(...G.hkI);insts=G.insts;}
 // the chain is a curve from the hand to the hook: curled behind the hook while it circles, a whip wave while it flies, a tight trembling line while it pulls
 const c=hand(p),e=[H.x,H.y,H.z],dx=e[0]-c[0],dy=e[1]-c[1],dz=e[2]-c[2],L=Math.hypot(dx,dy,dz)||1,hx2=Math.hypot(dx,dz)||1,ux=-dz/hx2,uz=dx/hx2,at=q=>{let x=c[0]+dx*q,y=c[1]+dy*q,z=c[2]+dz*q;if(H.st==='wind'){const a=H.a-(1-q)*1.1,r=q*L;x=c[0]+Math.sin(a)*r;z=c[2]+Math.cos(a)*r;}else{const w=H.st==='out'?Math.sin(q*11-H.t*46)*3.4*Math.sin(q*PI)*Math.min(1,L/24):H.st==='pull'?Math.sin(H.t*95+q*7)*.55*Math.sin(q*PI):Math.sin(H.t*30+q*6)*1.3*Math.sin(q*PI);x+=ux*w;z+=uz*w;y+=w*.45;}return [x,y,z];};
 const S0=.42,n=Math.min(N,Math.max(2,Math.round(L/(7*S0)))),sc=clamp(L/n/7,.34,.95);let pr=at(0);
 for(let k=1;k<=N;k++){const I=G.hkI[k];if(k>n){I.s=0;continue;}const q=at(k/n),a=q[0]-pr[0],b=q[1]-pr[1],g=q[2]-pr[2];Object.assign(I,{x:(q[0]+pr[0])/2,y:(q[1]+pr[1])/2,z:(q[2]+pr[2])/2,ry:Math.atan2(a,g),rx:-Math.atan2(b,Math.hypot(a,g)),rz:k%2?.35:PI/2+.35,s:Math.max(sc,.36)});pr=q;}
 const b0=at(.9),a=e[0]-b0[0],b=e[1]-b0[1],g=e[2]-b0[2];Object.assign(G.hkI[0],{x:e[0],y:e[1],z:e[2],ry:H.st==='wind'?H.a+PI/2:Math.atan2(a,g),rx:-Math.atan2(b,Math.hypot(a,g)),rz:H.st==='out'?H.t*30:0,s:.62});}
function stepPlayer(d){const p=G.p,H0=HERO[G.hero],I=G.pI,RT=.38;if(H0.hook)hookStep(p,H0,d);
 const f=[-Math.sin(cam.yaw),-Math.cos(cam.yaw)],rt=[-f[1],f[0]];let ix=IN.mx,iy=IN.my;const il=Math.hypot(ix,iy);if(il>1){ix/=il;iy/=il;}
 const wx=f[0]*iy+rt[0]*ix,wz=f[1]*iy+rt[1]*ix,want=Math.hypot(wx,wz);
 p.rollCd-=d;p.inv-=d;p.land=Math.max(0,p.land-d);p.flip=Math.max(0,p.flip-d);p.jt=Math.max(0,(p.jt||0)-d);p.leap=Math.max(0,(p.leap||0)-d);p.rbuf=Math.max(0,(p.rbuf||0)-d);p.pop=Math.max(0,(p.pop||0)-d);p.airT=p.ground?0:(p.airT||0)+d;
 const rel=wepNow().type;
 const wt=G.ride?null:waterTop(p.x,p.z),deep=wt!=null&&wt-groundAt(p.x,p.z,wt)>9;
 if(deep&&p.y<wt-(p.swim?2.5:4.5)&&(p.swim||p.vy<20)){if(!p.swim){p.swim=true;p.roll=0;p.jumps=0;p.flip=0;p.glide=false;burst(p.x,wt,p.z,[.8,.93,1],Math.min(22,6+Math.round(-p.vy/6)),40,1.4,90);G.fxs.push({id:'ring',x:p.x,y:wt+.3,z:p.z,ry:0,t:0,life:.6,s:.5,grow:2});if(p.vy<-60)shake(.25);if(!G.swamOnce){G.swamOnce=1;toast('Swimming! Jump to leap out, roll to dive under.',2.6);}}}
 else if(p.swim){p.swim=false;p.dive=0;}
 p.dive=Math.max(0,(p.dive||0)-d);p.diveCd=Math.max(0,(p.diveCd||0)-d);
 const atkP0=IN.atkP;if(p.swim){IN.atkP=false;p.atk=null;}
 if(IN.relP)toggleLoadout();
 // attacks
 if(p.atk){p.atk.t+=d;}
 if(rel==='blade'){if(IN.atkP){if(!p.atk&&!p.roll)startSwing(0);else if(p.atk&&p.atk.type==='blade'&&p.atk.combo<2&&p.atk.t>p.atk.d*.35)p.atk.next=true;}
  if(p.atk&&p.atk.type==='blade'){const a=p.atk,wid=SAVE.eq.weapon,spin=wid==='scim'&&a.combo===2;
   // the Sunscorch finisher is a whirling spin: it hits all round twice and pulls foes in, then leaves a sand cyclone
   if(wid==='scim'){scimStep(a,d);}
   else if(!a.hit&&a.t>=a.d*(a.combo===2?.58:.4)){a.hit=true;const fin=a.combo===2,R=fin?(wid==='moon'?17:16):wid==='twig'?12:13,AN=fin?(wid==='ember'?PI*2:PI):1.3,foes=arcFoes(R,AN),n=hitArc(R,AN,(fin?2:1)+(wid==='ember'||wid==='moon'||wid==='rimeblade'||wid==='scim'?1:0),fin?75:38);
    if(wid==='rimeblade')for(const e of foes){if(e.dead||RUN.BOSS.includes(e.t))continue;e.stun=Math.max(e.stun||0,fin?1.4:.9);burst(e.x,e.y+5,e.z,[.75,.95,1],6,25,1.1,20);}
    if(wid==='ember'){for(const e of foes)if(!e.dead)e.burn=Math.max(e.burn||0,fin?3.2:2.2);burst(p.x+Math.sin(p.ry)*8,p.y+6,p.z+Math.cos(p.ry)*8,[1,.5,.15],8,25,1.1,20);
     if(fin){G.fxs.push({id:'ring',x:p.x,y:groundAt(p.x,p.z,p.y+6)+.5,z:p.z,ry:0,t:0,life:.45,s:1.2,grow:2.6});for(let i=0;i<26&&G.pt.length<235;i++){const an=i/26*6.283,v=55+Math.random()*25;G.pt.push({x:p.x,y:p.y+3,z:p.z,vx:Math.cos(an)*v,vy:8+Math.random()*16,vz:Math.sin(an)*v,life:.55,max:.55,c:i%2?[1,.45,.1]:[1,.8,.3],c2:[.6,.1,.05],s:1.6,g:-10});}tone(180,0,.35,'sawtooth',.04,.6);}}
    if(wid==='scim')for(const e of foes)if(!e.dead&&!RUN.BOSS.includes(e.t)){e.stun=Math.max(e.stun||0,.45);burst(e.x,e.y+6,e.z,[1,.85,.5],5,22,1,30);}
    if(wid==='moon'&&fin)G.ar.push({x:p.x+Math.sin(p.ry)*5,y:p.y+5,z:p.z+Math.cos(p.ry)*5,vx:Math.sin(p.ry)*120,vz:Math.cos(p.ry)*120,ry:p.ry,life:.8,dmg:3,pierce:true,hit:new Set(),m:'slash'});
    if(wid==='rimeblade'&&fin){const ry=p.ry,px0=p.x,pz0=p.z,py0=p.y;for(let k=1;k<=5;k++)G.later.push({t:.05+k*.07,f:()=>{const x=px0+Math.sin(ry)*k*7.5,z=pz0+Math.cos(ry)*k*7.5,y=groundAt(x,z,py0+10);if(y<-900||solidAt(x,y+3,z))return;G.fxs.push({id:'ispk',x,y,z,ry:Math.random()*6,t:0,life:.7,s:.8});burst(x,y+2,z,[.8,.95,1],8,35,1.2,80);tone(1600+k*200,0,.08,'square',.02,.5);for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e);if(Math.hypot(ex-x,ez-z)<7+e.r&&(wyUp(e)||Math.abs(e.y-y)<12)){damage(e,2,0,0);if(!e.dead&&!RUN.BOSS.includes(e.t))e.stun=Math.max(e.stun||0,1.5);}}}});}
    const s=Math.sin(p.ry),c=Math.cos(p.ry);
    G.fxs.push({id:'slash',x:p.x+s*2,y:p.y+(a.combo===2?4:6),z:p.z+c*2,ry:p.ry+(a.combo===1?PI:0),t:0,life:.16,s:wid==='twig'?.62:.75,rz:a.combo===2?1.4:0});if(!n&&a.combo===2){burst(p.x+s*9,p.y+1,p.z+c*9,[.95,.9,.8],8,30,1.2);shake(.4);}}
   if(a.t>=a.d){if(a.next)startSwing(a.combo+1);else p.atk=null;}}}
 if(rel==='bow'){if(IN.atkP&&!p.atk&&!p.roll)p.atk={type:'bow',t:0,hold:true,charge:0,d:9};
  if(p.atk&&p.atk.hold){p.atk.charge+=d;if(!IN.atk){fireArrow(p.atk.charge>.55);p.atk={type:'bow',t:0,d:.22,rec:true};}}
  else if(p.atk&&p.atk.type==='bow'&&p.atk.t>=p.atk.d)p.atk=null;}
 if(rel==='spear'){if(IN.atkP){if(!p.atk&&!p.roll)startThrust(0);else if(p.atk&&p.atk.type==='spear'&&p.atk.combo<2&&p.atk.t>p.atk.d*.42)p.atk.next=true;}
  if(p.atk&&p.atk.type==='spear'){const a=p.atk,wid=SAVE.eq.weapon,s=Math.sin(p.ry),c=Math.cos(p.ry),col=wid==='prismlance'?[.85,.65,1]:(wid==='tide'||wid==='prismlance')?[.55,.85,1]:wid==='fang'?[.5,1,.4]:[1,.98,.9];
   if(a.combo<2){if(!a.hit&&a.t>=a.d*.36){a.hit=true;const L=(wid==='tide'||wid==='prismlance')?28:23;const n=spearHit(L,.34,1,45,wid==='fang'?2.5:0);spearStreak(L,col);burst(p.x+s*L,p.y+6,p.z+c*L,col,n?8:4,25,1.1,20);if(n)shake(.3);}}
   else{if(a.t>.1&&a.t<.36){p.inv=Math.max(p.inv,.1);const n=spearHit(13,.9,2,75,wid==='fang'?4:0,a.set);if(n)shake(.5);if(G.pt.length<220)G.pt.push({x:p.x-s*3+(Math.random()-.5)*4,y:p.y+2+Math.random()*8,z:p.z-c*3+(Math.random()-.5)*4,vx:-s*40,vy:0,vz:-c*40,life:.25,max:.25,c:col,s:1.2,g:0});}
    if(!a.hit&&a.t>=.36){a.hit=true;spearStreak(18,col);shake(.5);burst(p.x+s*14,p.y+5,p.z+c*14,col,12,40,1.3,30);if(wid==='tide')G.ar.push({x:p.x+s*6,y:p.y+5,z:p.z+c*6,vx:s*125,vz:c*125,ry:p.ry,life:.6,dmg:2,pierce:true,hit:new Set(),m:'slash'});if(wid==='prismlance')for(const da of [-.5,-.25,0,.25,.5]){const s2=Math.sin(p.ry+da),c2=Math.cos(p.ry+da);G.ar.push({x:p.x+s2*6,y:p.y+6,z:p.z+c2*6,vx:s2*150,vz:c2*150,ry:p.ry+da,life:.55,dmg:2,hit:new Set(),m:'shardp',prism:1});}}}
   if(a.t>=a.d){if(a.next)startThrust(a.combo+1);else p.atk=null;}}}
 if(rel==='hammer'){if(IN.atkP&&!p.atk&&!p.roll){faceAim(26,4);p.atk={type:'hammer',t:0,d:.82,hit:false};}
  if(p.atk&&p.atk.type==='hammer'){const a=p.atk;if(!a.hit&&a.t>=.36){a.hit=true;const s=Math.sin(p.ry),c=Math.cos(p.ry),cx=p.x+s*9,cz=p.z+c*9;
    const wid=SAVE.eq.weapon,RR=wid==='quake'?20:17;if(wid==='quake')G.later.push({t:.28,f:()=>{const gy=groundAt(cx,cz,G.p.y+6);G.fxs.push({id:'ring',x:cx,y:gy+.5,z:cz,ry:0,t:0,life:.5,s:2,grow:3.2});shake(.8);burst(cx,gy+1,cz,[.8,.7,.55],18,70,1.6,60);for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e),dd=Math.hypot(ex-cx,ez-cz);if(dd>14&&dd<34+e.r&&(wyUp(e)||Math.abs(e.y-G.p.y)<14))damage(e,2,(ex-cx)/(dd||1)*110,(ez-cz)/(dd||1)*110);}}});if(wid==='glowpick')G.glow.push({x:cx,z:cz,y:groundAt(cx,cz,p.y+6),life:2.6,tk:0});for(const e of G.en){if(e.dead)continue;const [ex,ez]=tgtXZ(e),dx=ex-cx,dz=ez-cz,dd=Math.hypot(dx,dz);if(dd<RR+e.r&&(wyUp(e)||Math.abs(e.y-p.y)<14)){damage(e,3+(wid==='clay'?0:1),dx/(dd||1)*80,dz/(dd||1)*80);if(wid==='star'&&!e.dead){e.stun=1.6;}}}if(wid==='quake')G.fxs.push({id:'ring',x:cx,y:groundAt(cx,cz,p.y+6)+.5,z:cz,ry:0,t:-.12,life:.5,s:1.6,grow:3});if(wid==='star')burst(cx,p.y+8,cz,[1,.95,.4],14,40,1.2,30);if(wid==='glowpick'){burst(cx,p.y+2,cz,[.8,.45,1],18,55,1.4,30);for(let i=0;i<14;i++){const an=i/14*6.283,v=30+Math.random()*25;G.pt.push({x:cx,y:p.y+1,z:cz,vx:Math.cos(an)*v,vy:40+Math.random()*40,vz:Math.sin(an)*v,life:.8,max:.8,c:i%2?[.45,.95,1]:[.85,.5,1],c2:[1,1,1],s:1.2,g:140});}for(let i=0;i<10;i++)G.pt.push({x:cx+(Math.random()-.5)*16,y:p.y+1,z:cz+(Math.random()-.5)*16,vx:0,vy:10+Math.random()*12,vz:0,life:1.2+Math.random()*.6,max:1.8,c:[.85,.5,1],c2:[.4,.2,.7],s:.7,g:-3});}
    G.fxs.push({id:'ring',x:cx,y:groundAt(cx,cz,p.y+6)+.5,z:cz,ry:0,t:0,life:.45,s:1.2,grow:2.4});G.fxs.push({id:'crack',x:cx,y:groundAt(cx,cz,p.y+6)+.3,z:cz,ry:Math.random()*6,t:0,life:1.1,s:.8});burst(cx,p.y+1,cz,[.9,.85,.75],16,45,1.6);for(let i=0;i<12;i++){const an=Math.random()*6.283,v=20+Math.random()*30;G.pt.push({x:cx,y:p.y+1,z:cz,vx:Math.cos(an)*v,vy:50+Math.random()*50,vz:Math.sin(an)*v,life:.9,max:.9,c:i%3?[.55,.42,.3]:[.62,.6,.68],s:1.8,g:170});}shake(1.3);G.hitstop=Math.max(G.hitstop,.06);}
   if(a.t>=a.d)p.atk=null;}}
 IN.atkP=atkP0;
 if(p.atk&&p.atk.type==='blade'){const a=p.atk,q=clamp(a.t/a.d,0,1),wid=SAVE.eq.weapon,tc=wid==='ember'?[1,.55,.15]:wid==='scim'?[1,.8,.35]:wid==='moon'?[.6,.85,1]:wid==='rimeblade'?[.75,.95,1]:[1,1,.92];let off=null,h=6,R=10;
  if(a.combo<2){const dir=a.combo===0?1:-1;if(q>.26&&q<.62){const s=(q-.26)/.36;off=dir*(1.35-2.9*(1-(1-s)**3));h=6+dir*(1-s)*2.5-(a.combo?0:1);}}
  else if(wid==='scim'&&q>.08&&q<.86){const s=(q-.08)/.78;off=PI/2-PI*4*ease(s);h=5+Math.sin(s*PI)*3;R=12;}
  else if(q>.2&&q<.8){const s=(q-.2)/.6;off=PI/2-PI*2*ease(s);h=6+Math.sin(s*PI)*7;R=11;}
  if(off!=null){const ang=p.ry+off,tx=p.x+Math.sin(ang)*R,tz=p.z+Math.cos(ang)*R,ty=p.y+h;if(a.lt){for(let k=1;k<=4;k++){const f=k/4;G.pt.push({x:a.lt[0]+(tx-a.lt[0])*f,y:a.lt[1]+(ty-a.lt[1])*f,z:a.lt[2]+(tz-a.lt[2])*f,vx:0,vy:0,vz:0,life:.2,max:.2,c:tc,s:1.5,g:0});}if(wid==='ember'&&Math.random()<.5)G.pt.push({x:tx,y:ty,z:tz,vx:0,vy:14,vz:0,life:.4,max:.4,c:[1,.4,.1],s:1,g:-10});}a.lt=[tx,ty,tz];}else a.lt=null;
  if(a.combo===2&&q>.8&&!a.landed){a.landed=1;G.fxs.push({id:'ring',x:p.x,y:groundAt(p.x,p.z,p.y+6)+.5,z:p.z,ry:0,t:0,life:.4,s:1.1,grow:2.2});burst(p.x,p.y+.5,p.z,[.95,.92,.85],12,40,1.3);shake(.5);}}
 if(p.atk&&p.atk.type==='bow'){const a=p.atk,s=Math.sin(p.ry),c=Math.cos(p.ry),bx=p.x+s*6,bz=p.z+c*6,by=p.y+7;
  if(a.hold){const k=clamp(a.charge/.55,0,1);if(Math.random()<d*(10+30*k)){const an=Math.random()*6.283,r=7+Math.random()*4;G.pt.push({x:bx+Math.cos(an)*r,y:by+(Math.random()-.5)*6,z:bz+Math.sin(an)*r,vx:-Math.cos(an)*r*3.2,vy:0,vz:-Math.sin(an)*r*3.2,life:.3,max:.3,c:k>=1?[1,.9,.45]:[.85,.95,1],s:.9,g:0});}
   if(k>=1&&!a.full){a.full=1;G.fxs.push({id:'ring',x:bx,y:by,z:bz,ry:0,t:0,life:.3,s:.35,grow:1.2});burst(bx,by,bz,[1,.9,.45],10,25,1,0);}}
  else if(a.rec&&!a.fx){a.fx=1;burst(bx,by,bz,[1,.95,.8],8,30,1,20);p.vx-=s*16;p.vz-=c*16;}}
 const inW=gget(Math.floor(p.x/BS),Math.floor((p.y+1)/BS),Math.floor(p.z/BS))===9;if(inW&&p.hs>8&&Math.random()<d*14)burst(p.x,p.y+4,p.z,[.75,.9,1],2,18,1,70);
 const atkSlow=(G.frost&&G.frost.cold>.6?1-(G.frost.cold-.6)*.6:1)*(p.swim?(p.dive?.8:.62):inW?.7:1)*(p.goo&&!p.swim?.5:1)*(p.atk?(p.atk.type==='hammer'?.12:p.atk.type==='bow'?(p.atk.hold?.45:.6):.3):1);
 // roll
 if(p.swim){if(IN.rollP&&p.diveCd<=0){p.dive=.85;p.diveCd=1.1;p.vy=-40;burst(p.x,wt,p.z,[.8,.93,1],10,30,1.2,80);G.fxs.push({id:'ring',x:p.x,y:wt+.3,z:p.z,ry:0,t:0,life:.5,s:.45,grow:1.6});}}
 else{if(IN.rollP&&!p.ground)p.rbuf=.2;
  if((IN.rollP||p.rbuf>0)&&!p.roll&&p.rollCd<=0&&p.ground){const lr=p.sinceLand<.14&&p.lastFall<-60;p.roll=RT;p.rollCd=.5;if(G.gs&&G.gs.prism&&LF)LF.prismBurst();p.rbuf=0;p.atk=null;p.land=0;p.rd=want>.1?[wx/want,wz/want]:[Math.sin(p.ry),Math.cos(p.ry)];p.ry=Math.atan2(p.rd[0],p.rd[1]);p.inv=Math.max(p.inv,RT*.842);
   const s2=p.rd[0],c2=p.rd[1];for(let i=0;i<8;i++)G.pt.push({x:p.x-s2*2+(Math.random()-.5)*4,y:p.y+.5,z:p.z-c2*2+(Math.random()-.5)*4,vx:-s2*30+(Math.random()-.5)*24,vy:8+Math.random()*16,vz:-c2*30+(Math.random()-.5)*24,life:.45,max:.45,c:[.95,.92,.85],s:1.4,g:50});
   tone(240,0,.2,'triangle',.05,2.4);if(lr){G.fxs.push({id:'ring',x:p.x,y:p.y+.4,z:p.z,ry:0,t:0,life:.35,s:.6,grow:1.8});if(!G.tipLR){G.tipLR=1;toast('Landing roll! No stumble.',1.6);}}}}
 // horizontal motion
 let tvx,tvz;if(p.roll>0){p.roll-=d;const q=1-p.roll/RT,sp=90-50*q;if(want>.1){const tr=Math.atan2(wx,wz),cr=Math.atan2(p.rd[0],p.rd[1]),nr=cr+clamp(wrapA(tr-cr),-3.2*d,3.2*d);p.rd=[Math.sin(nr),Math.cos(nr)];p.ry=nr;}
  tvx=p.rd[0]*sp;tvz=p.rd[1]*sp;if(p.ground&&G.pt.length<225&&Math.random()<d*40)G.pt.push({x:p.x-p.rd[0]*3+(Math.random()-.5)*3,y:p.y+.4,z:p.z-p.rd[1]*3+(Math.random()-.5)*3,vx:(Math.random()-.5)*10,vy:6+Math.random()*10,vz:(Math.random()-.5)*10,life:.4,max:.4,c:[.95,.92,.85],s:1.2,g:30});
  if(p.roll<=0){p.roll=0;p.pop=.16;}}else{tvx=wx*H0.maxs*atkSlow*(G.gs?G.gs.spd:1);tvz=wz*H0.maxs*atkSlow*(G.gs?G.gs.spd:1);}
 {const yb=Math.floor((p.y-.5)/BS),ub=(x,z)=>gget(Math.floor(x/BS),yb,Math.floor(z/BS));let bu=G.frost&&p.ground?ub(p.x,p.z):0;if(G.frost&&p.ground&&!bu)for(const [ox,oz] of [[2.2,2.2],[-2.2,2.2],[2.2,-2.2],[-2.2,-2.2]]){const t=ub(p.x+ox,p.z+oz);if(t){bu=t;break;}}p.ice=bu===35||bu===37;
  if(p.ice&&!p.roll){const C3=CELL[clamp(Math.floor(p.z/BS),0,LL-1)*LW+clamp(Math.floor(p.x/BS),0,LW-1)];if(C3&&C3.s&&(C3.s.kind==='chute'||C3.s.kind==='slide')){const S3=C3.s,tl=Math.hypot(S3.tx||0,S3.tz||0)||1,sg=(S3.th||0)<0?1:-1,gx=-sg*(S3.tx||0)/tl,gz=-sg*(S3.tz||0)/tl,gl=Math.abs(S3.th||0)>.001?1:0;if(gl>.5){tvx-=gx/gl*62;tvz-=gz/gl*62;if(!G.tipChute){G.tipChute=1;toast('Ice chute! Steer to stay on it.',1.8);}if(G.pt.length<225&&Math.random()<d*30)G.pt.push({x:p.x+(Math.random()-.5)*4,y:p.y+.5,z:p.z+(Math.random()-.5)*4,vx:(Math.random()-.5)*20,vy:10+Math.random()*10,vz:(Math.random()-.5)*20,life:.4,max:.4,c:[.85,.95,1],s:1,g:60});}}
   else if(!G.tipIce&&Math.hypot(p.vx,p.vz)>20){G.tipIce=1;toast('Slippery ice! You slide before you stop.',1.8);}}}
 const lunge=p.atk&&p.atk.type==='spear'&&p.atk.combo===2&&p.atk.t>.1&&p.atk.t<.34;if(lunge){const v=SAVE.eq.weapon==='fang'?125:110;tvx=Math.sin(p.ry)*v;tvz=Math.cos(p.ry)*v;}
 if(G.hero==='rook'&&p.ground&&want<.1&&p.hs>H0.maxs*.75&&!p.roll&&!p.atk&&!(p.skid>0)&&!p.swim&&!G.ride){p.skid=.36;for(let i=0;i<8;i++)burst(p.x+Math.sin(p.ry)*3,p.y+.4,p.z+Math.cos(p.ry)*3,[.95,.92,.85],1,26,1.3,40);}
  if(p.hk){tvx=p.hk.vx;tvz=p.hk.vz;}
 const acc=(p.hk?4000:p.roll||lunge?900:p.swim?170:p.ground?(want>.1?300:(p.skid>0?105:380)):(p.leap>0?55:230))*d*(p.ice&&!p.roll&&!lunge?(want>.1?.2:.05):1),dvx=tvx-p.vx,dvz=tvz-p.vz,dl=Math.hypot(dvx,dvz);if(dl>acc){p.vx+=dvx/dl*acc;p.vz+=dvz/dl*acc;}else{p.vx=tvx;p.vz=tvz;}
 if(AIM.ry!=null&&p.atk&&p.atk.type==='bow'&&!p.roll){const dr=wrapA(AIM.ry-p.ry),st=16*d;p.ry+=clamp(dr,-st,st);}
 else if(want>.1&&!p.roll&&!(p.atk&&p.atk.type!=='bow')){const tr=Math.atan2(wx,wz),dr=wrapA(tr-p.ry),st=13*d;p.ry+=clamp(dr,-st,st);p.turn+=(clamp(dr,-1,1)-p.turn)*Math.min(1,8*d);}else p.turn*=Math.max(0,1-6*d);
 // jumping
 if(IN.jumpP)p.buf=.13;else p.buf-=d;if(p.ground)p.coyote=.11;else p.coyote-=d;
 if(p.swim){p.coyote=0;if(IN.jumpP&&!p.dive&&p.y>wt-10){p.vy=H0.jump*1.02;p.swim=false;p.buf=0;p.jumps=1;p.cut=false;burst(p.x,wt,p.z,[.8,.93,1],12,35,1.3,90);G.fxs.push({id:'ring',x:p.x,y:wt+.3,z:p.z,ry:0,t:0,life:.55,s:.5,grow:1.8});}}
 else if(p.buf>0&&p.coyote>0&&p.roll>0&&p.roll<RT*.78){p.roll=0;p.vy=H0.jump*.86;p.ground=false;p.coyote=0;p.buf=0;p.jumps=1;p.cut=true;p.leap=.55;p.jt=.14;const hs=Math.hypot(p.vx,p.vz),k=Math.max(1,72/(hs||1));p.vx*=k;p.vz*=k;
  for(let i=0;i<10;i++)G.pt.push({x:p.x,y:p.y+.5,z:p.z,vx:-p.vx*.4+(Math.random()-.5)*30,vy:10+Math.random()*20,vz:-p.vz*.4+(Math.random()-.5)*30,life:.5,max:.5,c:[.95,.92,.85],s:1.4,g:60});tone(300,0,.22,'square',.035,2.2);if(!G.tipLeap){G.tipLeap=1;toast('Roll leap! Jump mid-roll to fly further.',1.8);}}
 else if(p.buf>0&&p.coyote>0&&!p.roll){p.vy=H0.jump*(G.gs&&G.gs.gloop?1.2:1);p.ground=false;p.coyote=0;p.buf=0;p.jumps=1;p.cut=false;p.jt=.14;burst(p.x,p.y+.5,p.z,[.95,.92,.85],7,22,1.1,40);G.fxs.push({id:'ring',x:p.x,y:p.y+.4,z:p.z,ry:0,t:0,life:.28,s:.35,grow:1.4});tone(330,0,.1,'triangle',.03,1.9);}
 else if(IN.jumpP&&!p.ground&&H0.dj&&p.jumps<2&&p.coyote<=0){p.vy=H0.jump*.97;p.jumps=2;p.flip=.42;p.cut=false;p.leap=0;burst(p.x,p.y+1,p.z,[1,1,1],10,30,1.2,20);G.fxs.push({id:'ring',x:p.x,y:p.y+.5,z:p.z,ry:0,t:0,life:.35,s:.45,grow:1.6});tone(520,0,.13,'triangle',.034,1.7);}
 if(!p.swim&&!IN.jump&&p.vy>0&&!p.cut){p.vy*=.5;p.cut=true;}
 if(p.swim){const gY=groundAt(p.x,p.z,wt),tgt=p.dive>0?gY+.2:wt-7.2+sn(G.time*3.2)*.45;p.vy+=((tgt-p.y)*38-p.vy*9)*d;p.glide=false;}
 else{const gm=IN.jump&&p.jumps>0&&Math.abs(p.vy)<24?.58:p.vy<0?1.28:1;p.vy-=175*gm*d;const wasG=p.glide;p.glide=!!(H0.glide&&IN.jump&&p.vy<0&&!p.ground&&p.jumps>0);
  if(p.glide){p.vy=Math.max(p.vy,-14);if(!wasG){burst(p.x,p.y+6,p.z,[1,.75,.88],8,22,1,0);tone(700,0,.16,'sine',.025,.7);}if(G.pt.length<220&&Math.random()<d*18){const s2=Math.sin(p.ry),c2=Math.cos(p.ry),side=Math.random()<.5?-1:1;G.pt.push({x:p.x-s2*2+c2*side*7,y:p.y+7,z:p.z-c2*2-s2*side*7,vx:-s2*14,vy:-4,vz:-c2*14,life:.6,max:.6,c:Math.random()<.5?[1,.75,.88]:[1,1,1],s:.9,g:-6});}}}p.vy=Math.max(p.vy,-150);if(p.hk)p.vy=p.hk.vy;
 // collide
 const was=p.ground,fallV=p.vy;const mv=[p.vx*d,p.vy*d,p.vz*d],n=Math.ceil(Math.max(Math.abs(mv[0]),Math.abs(mv[1]),Math.abs(mv[2]))/1.5)||1,w=2.3,h=10;p.ground=false;
 for(let i=0;i<n;i++){for(const k of [0,2]){const dv=mv[k]/n;if(!dv)continue;const ax=k?'z':'x';p[ax]+=dv;if(hits(p,w,h)){let ok=false;const su=p.swim?9.5:3.2;if(was||p.coyote>0||p.swim){p.y+=su;if(!hits(p,w,h))ok=true;else p.y-=su;}if(!ok){p[ax]-=dv;p[k?'vz':'vx']=0;mv[k]=0;}}}
  p.y+=mv[1]/n;if(hits(p,w,h)){if(mv[1]<0){p.y=landTop(p,w,h);p.ground=true;}else p.y-=mv[1]/n;p.vy=0;mv[1]=0;}}
 if(!p.ground&&p.vy<=0){p.y-=.05;if(hits(p,w,h))p.ground=true;p.y+=.05;}
 if(p.ground&&!was){p.jumps=0;p.leap=0;p.sinceLand=0;p.lastFall=fallV;if(p.rbuf>0&&p.rollCd<=0)p.land=0;else if(fallV<-35&&!p.swim){const k=clamp(-fallV/130,.25,1);p.landK=k;p.land=.14+.14*k;burst(p.x,p.y+.3,p.z,[.95,.92,.85],Math.min(14,Math.round(-fallV/9)),22+20*k,1.2+.4*k,40);tone(110+40*(1-k),0,.1+.06*k,'sine',.05+.05*k,.5);
   if(fallV<-95){shake(.35);G.fxs.push({id:'ring',x:p.x,y:p.y+.4,z:p.z,ry:0,t:0,life:.4,s:.6,grow:2});}}}
 p.sinceLand=(p.sinceLand||0)+d;
 if(G.lockC){const L=G.lockC,dx=p.x-L.x,dz=p.z-L.z,dd=Math.hypot(dx,dz);if(dd>L.r){p.x=L.x+dx/dd*L.r;p.z=L.z+dz/dd*L.r;}}
 // dust while running
 p.hs=Math.hypot(p.vx,p.vz);if(p.ground&&p.hs>20&&Math.random()<d*10)burst(p.x-Math.sin(p.ry)*2,p.y+.3,p.z-Math.cos(p.ry)*2,[.95,.92,.85],1,8,1,30);
 const pph=p.phase;p.phase+=p.hs*d*(G.hero==='rook'?.44:.34);
 if(G.hero==='rook'&&!p.swim&&!G.ride){const mx=H0.maxs;p.launch=Math.max(0,(p.launch||0)-d);p.skid=Math.max(0,(p.skid||0)-d);
  if(p.ground&&(p.lhs||0)<8&&p.hs>14&&want>.1)p.launch=.24;
  if(p.skid>0&&Math.random()<d*40)burst(p.x+Math.sin(p.ry)*2.5,p.y+.3,p.z+Math.cos(p.ry)*2.5,[.92,.88,.8],1,14,1,40);
  if(p.ground&&p.hs>mx*.7&&Math.floor(pph/PI)!==Math.floor(p.phase/PI)){const bx=p.x-Math.sin(p.ry)*3,bz=p.z-Math.cos(p.ry)*3;for(let i=0;i<3&&G.pt.length<225;i++)G.pt.push({x:bx+(Math.random()-.5)*3,y:p.y+.4,z:bz+(Math.random()-.5)*3,vx:-Math.sin(p.ry)*18+(Math.random()-.5)*14,vy:10+Math.random()*14,vz:-Math.cos(p.ry)*18+(Math.random()-.5)*14,life:.45,max:.45,c:[.95,.92,.85],s:1.3,g:40});}
  if(p.ground&&p.hs>mx*.85&&G.pt.length<215&&Math.random()<d*24){const side=Math.random()<.5?-1:1,ox=Math.cos(p.ry)*side*(3+Math.random()*3),oz=-Math.sin(p.ry)*side*(3+Math.random()*3);G.pt.push({x:p.x+ox,y:p.y+4+Math.random()*9,z:p.z+oz,vx:-Math.sin(p.ry)*60,vy:0,vz:-Math.cos(p.ry)*60,life:.16,max:.16,c:[1,1,1],s:.7,g:0});}}
 p.lhs=p.hs;
 if(p.swim){p.phase+=d*2.2;p.ripT=(p.ripT||0)-d;if(p.ripT<=0&&!p.dive){p.ripT=p.hs>10?.22:.6;G.fxs.push({id:'ring',x:p.x,y:wt+.3,z:p.z,ry:0,t:0,life:.8,s:.32,grow:1.6});}
  if(p.hs>10&&!p.dive&&Math.random()<d*16){const s2=Math.sin(p.ry),c2=Math.cos(p.ry);burst(p.x+s2*3,wt+.5,p.z+c2*3,[.85,.95,1],1,16,1,80);}
  if(p.dive&&Math.random()<d*20)G.pt.push({x:p.x+(Math.random()-.5)*4,y:wt-.5,z:p.z+(Math.random()-.5)*4,vx:0,vy:8,vz:0,life:.4,max:.4,c:[.9,.97,1],s:.8,g:0});}
 if(p.goo&&!p.swim&&Math.random()<d*10)G.pt.push({x:p.x+(Math.random()-.5)*5,y:p.y+.5,z:p.z+(Math.random()-.5)*5,vx:0,vy:6,vz:0,life:.4,max:.4,c:[.45,.9,.35],s:1,g:0});
 if(p.ground&&p.hs>14&&Math.floor(pph/PI+.5)!==Math.floor(p.phase/PI+.5)){const s2=Math.sin(p.ry),c2=Math.cos(p.ry),side=(Math.floor(p.phase/PI+.5)%2?1:-1)*1.5;burst(p.x-s2*1.5+c2*side,p.y+.3,p.z-c2*1.5-s2*side,[.95,.92,.85],p.hs>28?3:1,14,1.1,40);if(p.hs>30)shake(.05);}
 if(p.ground&&p.hs>24&&(p.prevHs||0)<10){p.dashT=.25;const s2=Math.sin(p.ry),c2=Math.cos(p.ry);for(let i=0;i<10;i++)G.pt.push({x:p.x-s2*3,y:p.y+.5,z:p.z-c2*3,vx:-s2*30+(Math.random()-.5)*30,vy:10+Math.random()*12,vz:-c2*30+(Math.random()-.5)*30,life:.4,max:.4,c:[.95,.92,.85],s:1.4,g:60});}
 p.dashT=Math.max(0,(p.dashT||0)-d);p.prevHs=p.hs;
 if(p.hs>HERO[G.hero].maxs*.9){p.fullT=(p.fullT||0)+d;if(p.fullT>.35&&Math.random()<d*22){const s2=Math.sin(p.ry),c2=Math.cos(p.ry),o=(Math.random()-.5)*8;G.pt.push({x:p.x+c2*o,y:p.y+3+Math.random()*7,z:p.z-s2*o,vx:-s2*90,vy:0,vz:-c2*90,life:.18,max:.18,c:[1,1,1],s:.9,g:0});}}else p.fullT=0;
 // spikes and falling
 for(let bx=Math.floor((p.x-w)/BS);bx<=Math.floor((p.x+w)/BS);bx++)for(let bz=Math.floor((p.z-w)/BS);bz<=Math.floor((p.z+w)/BS);bz++)if(gget(bx,Math.floor((p.y+1)/BS),bz)===6){hurt(1,p.x-p.vx,p.z-p.vz);p.vy=55;}
 if(p.y<-70||(fl(Math.floor(p.x/BS),Math.floor(p.z/BS))&&p.y<BS*2.4)){const lava=fl(Math.floor(p.x/BS),Math.floor(p.z/BS))===2;if(lava){burst(p.x,p.y+4,p.z,[1,.45,.1],24,60,1.6,40);shake(.8);}G.falls++;if(!(G.gs&&G.gs.deepdelver))p.hp-=1;if(p.hp<=0)toast('Out of hearts! Back to the last checkpoint.',3);else toast(lava?'Ouch, lava! Back to the checkpoint.':p.y>-70?'You fell into the caves!':'Whoops! Watch your step.',2);const hp=p.hp;respawn();if(hp>0)p.hp=hp;hudHearts();}
 Object.assign(I,{x:p.x,y:p.y,z:p.z,ry:p.ry});if(p.atk&&p.atk.type==='blade'&&p.atk.combo===2&&SAVE.eq.weapon==='scim'){const q=clamp((p.atk.t/p.atk.d-.08)/.78,0,1);I.ry=p.ry-PI*4*ease(q);}}

/* ---- enemies ---- */
function stepEnemies(d){const p=G.p;
 for(const e of G.en){if(e.dead)continue;const I=e.I;e.flash-=d;if(p.hk&&p.hk.st==='yank'&&p.hk.T.e===e){I.anim='Hurt';continue;}const dx=p.x-e.x,dz=p.z-e.z,dist=Math.hypot(dx,dz);let mx=e.kx*d,mz=e.kz*d;sndAt(e.x,e.z,!!BOSSN[e.t]);e.kx*=Math.exp(-7*d);e.kz*=Math.exp(-7*d);
  if(e.sleep){if(!G.cine)e.sleep=0;else continue;}
  if(e.burn>0){e.burn-=d;e.btk=(e.btk||0)+d;if(e.btk>.6){e.btk=0;damage(e,1,0,0,1);if(e.dead)continue;}if(G.pt.length<228&&Math.random()<d*16)G.pt.push({x:e.x+(Math.random()-.5)*e.r*2,y:e.y+Math.random()*e.eh,z:e.z+(Math.random()-.5)*e.r*2,vx:0,vy:18,vz:0,life:.45,max:.45,c:Math.random()<.5?[1,.45,.1]:[1,.8,.3],s:1.2,g:-8});}
  if(e.rootT>0){e.rootT-=d;if(G.pt.length<225&&Math.random()<d*12)G.pt.push({x:e.x+(Math.random()-.5)*e.r*2.2,y:e.y+.5,z:e.z+(Math.random()-.5)*e.r*2.2,vx:0,vy:6,vz:0,life:.6,max:.6,c:Math.random()<.5?[.3,.6,.2]:[.5,.35,.2],s:1.3,g:0});}
  if(e.poison>0){e.poison-=d;e.ptk=(e.ptk||0)+d;if(e.ptk>.8){e.ptk=0;damage(e,1,0,0,1);if(e.dead)continue;}if(Math.random()<d*10)G.pt.push({x:e.x+(Math.random()-.5)*e.r*2,y:e.y+Math.random()*e.eh,z:e.z+(Math.random()-.5)*e.r*2,vx:0,vy:10,vz:0,life:.5,max:.5,c:[.45,1,.35],s:1,g:-4});}
  if(BK.f&&BK.f.e.ult&&!BK.f.e.dead&&BK.f.e!==e){I.tint=[.35,.4,.7,.35];continue;}
  if(BK.hold(e,d))continue;
  if(e.t==='matriarch'){stepMatriarch(e,d,dx,dz,dist);}
  if(e.t==='bramble'&&e.tired>0&&Math.random()<d*14){const a=G.time*5+Math.random();G.pt.push({x:e.x+Math.cos(a)*18,y:e.y+48,z:e.z+Math.sin(a)*18,vx:-Math.sin(a)*20,vy:0,vz:Math.cos(a)*20,life:.45,max:.45,c:[1,.9,.3],s:1.6,g:0});}
  else if(e.stun>0){e.stun-=d;I.anim='Idle';if(Math.random()<d*6)G.pt.push({x:e.x+Math.cos(G.time*8)*5,y:e.y+e.eh+2,z:e.z+Math.sin(G.time*8)*5,vx:0,vy:4,vz:0,life:.4,max:.4,c:[1,.95,.4],s:1,g:0});}
  else if(e.t==='owl'){I.ry=Math.atan2(dx,dz);e.cool-=d;if(e.charge>0){e.charge-=d;I.anim='Attack';if(e.charge<=0&&dist<80){G.orbs.push({x:e.x,y:e.y+8,z:e.z,vx:dx/dist*42,vz:dz/dist*42,life:3});e.cool=2.6+Math.random();}}else if(dist<70&&e.cool<=0&&Math.abs(p.y-e.y)<25){e.charge=.8;I.anim='Attack';I.t=0;}else I.anim='Idle';}
  else if(e.t==='slime'){if(dist<70&&Math.abs(p.y-e.y)<30&&!(G.lockC&&Math.hypot(e.x-G.lockC.x,e.z-G.lockC.z)>G.lockC.r)){I.anim='Move';const ph=I.t%1;if(ph>.25&&ph<.75){mx+=dx/dist*24*d;mz+=dz/dist*24*d;}I.ry=Math.atan2(dx,dz);}else I.anim='Idle';}
  if(e.t==='bat'&&e.ice&&!(e.stun>0)){e.icT-=d;if(e.icT<=0&&dist<42&&Math.abs(p.y-e.y)<30&&!(e.dive>0)&&!(G.lockC&&Math.hypot(e.x-G.lockC.x,e.z-G.lockC.z)>G.lockC.r)){e.icT=2.8+Math.random()*1.6;const x=p.x+p.vx*.45,z=p.z+p.vz*.45,y=groundAt(x,z,p.y+30);if(y>-900&&waterTop(x,z)==null){G.haz.push({k:'ice',x,z,y,t:0,T:1});tone(1800,0,.12,'triangle',.03,.6);}}}
  if(e.t==='bat'&&!(e.stun>0)){e.cool-=d;if(e.dive>0){e.dive-=d;mx+=e.dv[0]*d;mz+=e.dv[1]*d;I.anim='Attack';}else if(dist<55&&!(G.lockC&&Math.hypot(e.x-G.lockC.x,e.z-G.lockC.z)>G.lockC.r)){I.anim='Move';I.ry=Math.atan2(dx,dz);if(dist>12){mx+=dx/dist*16*d;mz+=dz/dist*16*d;}if(e.cool<=0&&dist<30){e.dive=.8;e.cool=2.4;e.dv=[dx/dist*48,dz/dist*48];I.t=.64;}}else{I.anim='Idle';const hx2=e.home[0]-e.x,hz=e.home[1]-e.z,hd=Math.hypot(hx2,hz);if(hd>2){mx+=hx2/hd*10*d;mz+=hz/hd*10*d;}}}
  if(e.t==='burr'&&!(e.stun>0)){mx+=e.dir*20*d;I.ry=e.dir>0?PI/2:-PI/2;if(e.patrol&&(e.x>e.patrol[1]&&e.dir>0||e.x<e.patrol[0]&&e.dir<0))e.dir*=-1;}
  if(e.t==='queen')stepQueen(e,d,dx,dz,dist);
  if(e.t==='bramble')stepBramble(e,d,dx,dz,dist);
  if(e.t==='wyrm')stepWyrm(e,d,dx,dz,dist);
  if(e.t==='shard'){stepShard(e,d,dx,dz,dist);continue;}
  if(e.t==='beetle'){stepBeetle(e,d,dx,dz,dist);continue;}
  if(e.t==='scorp'){stepScorp(e,d,dx,dz,dist);continue;}
  if(e.t==='scorpk'){stepScorpK(e,d,dx,dz,dist);continue;}
  if(e.t==='djinn'){stepDjinn(e,d,dx,dz,dist);continue;}
  if(e.t==='gloom'){stepGloom(e,d,dx,dz,dist);continue;}
  if(e.t==='shardback'){stepShardback(e,d,dx,dz,dist);continue;}
  if(e.t==='titan'){stepTitan(e,d,dx,dz,dist);continue;}
  if(e.t==='rime'){stepRime(e,d);continue;}
  if(e.t==='jarl'){FR.jarl(e,d,dx,dz,dist);continue;}
  if((e.t==='wolf'||e.t==='fmage')&&!(e.stun>0)){(e.t==='wolf'?FR.wolf:FR.mage)(e,d,dx,dz,dist);continue;}
  if(e.t==='yeti'&&!(e.stun>0)){stepYeti(e,d,dx,dz,dist);continue;}
  // move with ground checks
  if(mx||mz){const nx=e.x+mx,nz=e.z+mz,gy2=groundAt(nx,nz,e.y+3);if(gy2>-900&&Math.abs(gy2-e.y)<4&&!eBar(e,nx,nz,gy2)&&!(eClip(e,nx,nz,gy2)>eClip(e,e.x,e.z,e.y))&&(e.t==='bat'||!solidAt(nx,e.y+1,nz))){e.x=nx;e.z=nz;e.y=gy2;}else if(e.t==='burr')e.dir*=-1;else{e.kx=0;e.kz=0;}}
  if(e.t!=='queen'&&e.t!=='wyrm'&&!(e.t==='matriarch'&&e.air)){const g2=groundAt(e.x,e.z,e.y+3);if(g2>-900)e.y=g2;}
  Object.assign(I,{x:e.x,y:e.y,z:e.z});
  // contact
  const ey=e.y+(e.t==='bat'?5:0)+(e.t==='queen'?(I.qy||0):0),top=ey+e.eh;
  if(dist<e.r+2.6&&p.y<top&&p.y+10>ey){if(!p.hk&&p.vy<0&&p.y>ey+e.eh*.55&&e.t!=='burr'){p.vy=58;p.jumps=1;p.cut=true;damage(e,3+(G.gs&&G.gs.gloop?2:0),0,0);burst(p.x,p.y,p.z,[1,1,1],6,30,1);}
   else if((e.t==='bramble'||e.t==='scorp'||e.t==='scorpk'||e.t==='djinn'||e.t==='titan'||e.t==='shardback'||e.t==='beetle'||e.t==='gloom'||e.t==='matriarch'&&e.air||e.t==='shard'&&['tunnel','dig','pop'].includes(e.state)||e.t==='wyrm'&&!(e.state==='lunge'&&e.st>.8&&e.st<1.1))?false:e.t!=='queen'?p.roll<=0:(!e.safe&&(e.I.qy||0)<8&&p.roll<=0))hurt(1,e.x,e.z);}}
 for(const o of G.orbs){o.life-=d;o.x+=o.vx*d;o.z+=o.vz*d;if(o.m&&G.pt.length<220&&Math.random()<.6)G.pt.push({x:o.x,y:o.y,z:o.z,vx:0,vy:0,vz:0,life:.2,max:.2,c:[.75,.6,1],s:.8,g:0});if(o.big&&o.y>p.y+6)o.y-=d*14;if(solidAt(o.x,o.y,o.z)){o.life=0;burst(o.x,o.y,o.z,[1,.4,.9],6,20,1);continue;}if(!o.fake&&!(p.dive>0)&&Math.hypot(p.x-o.x,p.z-o.z)<(o.big?6:4.5)&&o.y>p.y-4&&o.y<p.y+(o.big?22:12)){o.life=0;hurt(1,o.x,o.z);if(o.cold)coldAdd(o.cold);burst(o.x,o.y,o.z,o.cold?[1,1,1]:[1,.4,.9],8,25,1);}}G.orbs=G.orbs.filter(o=>o.life>0);
 // rings from the queen
 for(const r of G.rings){r.r+=r.v*d;r.life-=d;if(p.inv<=0&&!(p.dive>0)&&p.y-r.y<3&&Math.abs(Math.hypot(p.x-r.x,p.z-r.z)-r.r)<3.2)hurt(1,r.x,r.z);}G.rings=G.rings.filter(r=>r.life>0);stepHaz(d);}
function inArena(x,z,m){const L=G.lockC;if(!L)return [x,z];const dx=x-L.x,dz=z-L.z,dd=Math.hypot(dx,dz);return dd>L.r-m?[L.x+dx/dd*(L.r-m),L.z+dz/dd*(L.r-m)]:[x,z];}
function stepHaz(d){const p=G.p;G.haz=G.haz||[];
 for(const h of G.haz){h.t+=d;if(h.k==='gey'&&!h.done&&h.t<h.T&&G.pt.length<220&&Math.random()<.5)G.pt.push({x:h.x+(Math.random()-.5)*8,y:h.y+.5,z:h.z+(Math.random()-.5)*8,vx:0,vy:10+Math.random()*10,vz:0,life:.4,max:.4,c:[1,.7,.35],s:.9,g:0});if(h.done||h.t<h.T||h.k==='pud')continue;h.done=1;const dd=Math.hypot(p.x-h.x,p.z-h.z);
  if(h.k==='goo'){burst(h.x,h.y+2,h.z,[.45,.95,.35],16,45,1.4);shake(.5);if(!(p.dive>0)&&dd<8&&p.y-h.y<10&&p.y-h.y>-6)hurt(1,h.x,h.z);G.haz.push({k:'pud',x:h.x,z:h.z,y:h.y,t:0,T:5});}
  if(h.k==='sand'){burst(h.x,h.y+3,h.z,[.95,.8,.5],20,60,1.6,60);G.fxs.push({id:'ring',x:h.x,y:h.y+.5,z:h.z,ry:0,t:0,life:.35,s:.6,grow:1.6});if(dd<7.5&&p.y-h.y<12&&p.roll<=0)hurt(1,h.x,h.z);}
  if(h.k==='echo'){G.rings.push({x:h.x,y:h.y,z:h.z,r:3,v:44,life:.7,m:'swave'});burst(h.x,h.y+3,h.z,[.75,.5,1],18,50,1.4);tone(700,0,.25,'square',.03,.4);if(dd<6&&p.y-h.y<10)hurt(1,h.x,h.z);}
  if(h.k==='gey'){G.fxs.push({id:'cspk',x:h.x,y:h.y,z:h.z,ry:Math.random()*6,t:0,life:.7,s:.8});for(let i=0;i<22&&G.pt.length<235;i++)G.pt.push({x:h.x+(Math.random()-.5)*6,y:h.y+1,z:h.z+(Math.random()-.5)*6,vx:(Math.random()-.5)*20,vy:60+Math.random()*60,vz:(Math.random()-.5)*20,life:.8,max:.8,c:Math.random()<.5?[1,.6,.25]:[.6,.9,1],s:1.4,g:90});shake(.4);if(dd<8&&p.y-h.y<20&&p.y-h.y>-6&&p.roll<=0)hurt(1,h.x,h.z);}
  if(h.k==='ice'){burst(h.x,h.y+3,h.z,[.8,.95,1],16,50,1.3,80);G.fxs.push({id:'ring',x:h.x,y:h.y+.5,z:h.z,ry:0,t:0,life:.35,s:.5,grow:1.6});tone(2200,0,.12,'square',.02,.4);if(!(p.dive>0)&&dd<7.5&&p.y-h.y<12&&p.y-h.y>-6&&p.roll<=0){hurt(1,h.x,h.z);coldAdd(.1);}}
  if(h.k==='fbomb'){shake(.9);sfx('thud');burst(h.x,h.y+3,h.z,[.85,.97,1],26,70,1.6,80);G.fxs.push({id:'fcrack',x:h.x,y:h.y+.3,z:h.z,ry:Math.random()*6,t:0,life:2,s:1.1});G.rings.push({x:h.x,y:h.y,z:h.z,r:3,v:48,life:.45,m:'fwave'});for(const [ox,oz] of [[0,0],[8,0],[-8,0],[0,8],[0,-8]])rimeFreeze(h.x+ox,h.z+oz);if(!(p.dive>0)&&dd<10&&p.y-h.y<12&&p.y-h.y>-6&&p.roll<=0){hurt(1,h.x,h.z);coldAdd(.15);}}
  if(h.k==='ispk'){G.fxs.push({id:'ispk',x:h.x,y:h.y,z:h.z,ry:Math.random()*6,t:0,life:.75,s:1});for(let i=0;i<12&&G.pt.length<230;i++)G.pt.push({x:h.x+(Math.random()-.5)*10,y:h.y+1,z:h.z+(Math.random()-.5)*10,vx:(Math.random()-.5)*30,vy:30+Math.random()*40,vz:(Math.random()-.5)*30,life:.6,max:.6,c:Math.random()<.5?[.75,.95,1]:[1,1,1],s:1.3,g:120});shake(.5);if(!(p.dive>0)&&dd<9&&p.y-h.y<16&&p.y-h.y>-6&&p.roll<=0){hurt(1,h.x,h.z);coldAdd(.1);}}
  if(h.k==='crys'){G.fxs.push({id:'cspk',x:h.x,y:h.y,z:h.z,ry:Math.random()*6,t:0,life:.6,s:.6});burst(h.x,h.y+3,h.z,[.75,.85,1],14,45,1.3);if(!(p.dive>0)&&dd<7.5&&p.y-h.y<12&&p.y-h.y>-6)hurt(1,h.x,h.z);}
  if(h.k==='thorn'){G.fxs.push({id:'tspk',x:h.x,y:h.y,z:h.z,ry:Math.random()*6,t:0,life:.75,s:1});for(let i=0;i<14&&G.pt.length<230;i++)G.pt.push({x:h.x+(Math.random()-.5)*10,y:h.y+1,z:h.z+(Math.random()-.5)*10,vx:(Math.random()-.5)*30,vy:30+Math.random()*40,vz:(Math.random()-.5)*30,life:.6,max:.6,c:Math.random()<.5?[.55,.35,.2]:[1,.5,.15],s:1.4,g:120});shake(.5);if(!(p.dive>0)&&dd<9&&p.y-h.y<16&&p.y-h.y>-6)hurt(1,h.x,h.z);}
  if(h.k==='hex'){for(let i=0;i<26&&G.pt.length<230;i++)G.pt.push({x:h.x+(Math.random()-.5)*10,y:h.y+Math.random()*4,z:h.z+(Math.random()-.5)*10,vx:0,vy:60+Math.random()*60,vz:0,life:.6,max:.6,c:Math.random()<.5?[.8,.4,1]:[1,.55,.95],s:1.6,g:-20});shake(.6);G.fxs.push({id:'ring',x:h.x,y:h.y+.5,z:h.z,ry:0,t:0,life:.4,s:1.1,grow:1.4});if(!(p.dive>0)&&dd<9&&p.y-h.y<22&&p.y-h.y>-6)hurt(1,h.x,h.z);}}
 G.haz=G.haz.filter(h=>h.k==='pud'?h.t<h.T:h.t<h.T+.35);
 p.goo=G.haz.some(h=>h.k==='pud'&&Math.hypot(p.x-h.x,p.z-h.z)<7&&Math.abs(p.y-h.y)<3);}
function dropHaz(k,n,x0,z0,T,spread){for(let i=0;i<n;i++){let x=x0,z=z0;if(i){const an=Math.random()*6.283,r=spread[0]+Math.random()*spread[1];x+=Math.cos(an)*r;z+=Math.sin(an)*r;}[x,z]=inArena(x,z,7);if(waterTop(x,z)!=null)continue;const y=groundAt(x,z,LH*BS);if(y>0)G.haz.push({k,x,z,y,t:-i*.22,T});}}
// ===== Glowroot Mine: Spark Beetle =====
function beetleBoom(e){const p=G.p;e.boomed=1;shake(1.7);G.hitstop=.06;const fx=$('flashfx');fx.classList.add('on');setTimeout(()=>fx.classList.remove('on'),110);
 // a small nuke: fireball, a stem and a mushroom cap that rise, a shockwave racing along the ground
 G.fxs.push({id:'nkfire',x:e.x,y:e.y+4,z:e.z,ry:0,t:0,life:.45,s:.35,grow:1.6});
 G.fxs.push({id:'nkstem',x:e.x,y:e.y,z:e.z,ry:0,t:0,life:1.5,s:.55,grow:.7,vy:10});
 G.fxs.push({id:'nkcap',x:e.x,y:e.y+9,z:e.z,ry:Math.random()*6,t:0,life:1.5,s:.45,grow:1.3,vy:20});
 G.fxs.push({id:'shock',x:e.x,y:e.y+.4,z:e.z,ry:0,t:0,life:.55,s:.25,grow:4.5});G.fxs.push({id:'ring',x:e.x,y:e.y+.5,z:e.z,ry:0,t:0,life:.5,s:.8,grow:3});
 burst(e.x,e.y+4,e.z,[1,.8,.3],30,90,2,60);burst(e.x,e.y+2,e.z,[.25,.18,.14],22,70,1.8,120);
 for(let k=0;k<24&&G.pt.length<235;k++){const an=k/24*6.283;G.pt.push({x:e.x+Math.cos(an)*3,y:e.y+1,z:e.z+Math.sin(an)*3,vx:Math.cos(an)*95,vy:6,vz:Math.sin(an)*95,life:.45,max:.45,c:[.85,.75,.6],c2:[.4,.35,.3],s:2.2,g:0});}
 for(let k=0;k<14&&G.pt.length<238;k++)G.pt.push({x:e.x+(Math.random()-.5)*8,y:e.y+8+Math.random()*10,z:e.z+(Math.random()-.5)*8,vx:(Math.random()-.5)*14,vy:18+Math.random()*16,vz:(Math.random()-.5)*14,life:1.4,max:1.4,c:[.55,.5,.48],c2:[.3,.28,.28],s:2.6,g:-4,grow:1.5});
 tone(70,0,.6,'sawtooth',.1,.3);tone(45,0,.9,'sine',.14,.4);tone(1400,0,.08,'square',.04,.2);
 const dd=Math.hypot(p.x-e.x,p.z-e.z);if(dd<20&&Math.abs(p.y-e.y)<12){if(p.roll<=0)hurt(1,e.x,e.z);const k2=(20-dd)/20;p.vx+=(p.x-e.x)/(dd||1)*90*k2;p.vz+=(p.z-e.z)/(dd||1)*90*k2;p.vy=Math.max(p.vy,40*k2);p.ground=false;}
 for(const o of G.en){if(o===e||o.dead)continue;const d2=Math.hypot(o.x-e.x,o.z-e.z);if(d2<20+o.r){if(o.t==='beetle'){if(o.state!=='fuse'){o.state='fuse';o.st=.9;}}else damage(o,2,(o.x-e.x)/(d2||1)*50,(o.z-e.z)/(d2||1)*50);}}
 kill(e);}
function stepBeetle(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const near=dist<56&&Math.abs(p.y-e.y)<18;
 if(e.state!=='fuse'){I.charge=0;if(near){I.anim='Move';I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*6,d*6);eMove(e,Math.sin(I.ry)*22,Math.cos(I.ry)*22,d);if(dist<22){e.state='fuse';e.st=0;e.bt=0;if(!G.tipBeetle){G.tipBeetle=1;toast('Spark Beetle! Hit it before it blows, or roll away!',2.4);}}}
  else{I.anim=e.wa!=null?'Move':'Idle';if(e.st>(e.wt||2)){e.st=0;e.wt=1.5+Math.random()*2;const hx2=e.home[0]-e.x,hz=e.home[1]-e.z;e.wa=Math.hypot(hx2,hz)>30?Math.atan2(hx2,hz):Math.random()*6.283;}if(e.wa!=null){I.ry=e.wa;if(!eMove(e,Math.sin(e.wa)*8,Math.cos(e.wa)*8,d))e.wa=null;}}}
 else{const c=Math.min(1,e.st/1.5);I.charge=c;I.anim='Move';if(dist>4)eMove(e,dx/dist*7,dz/dist*7,d);e.bt-=d;if(e.bt<=0){e.bt=.26*(1-c)+.05;tone(880+c*600,0,.05,'square',.03);}
  if(G.pt.length<225&&Math.random()<d*(10+40*c))G.pt.push({x:e.x+(Math.random()-.5)*6,y:e.y+6+Math.random()*3,z:e.z+(Math.random()-.5)*6,vx:(Math.random()-.5)*30,vy:20+Math.random()*30,vz:(Math.random()-.5)*30,life:.3,max:.3,c:Math.random()<.5?[1,.85,.3]:[1,.5,.1],s:.8,g:80});
  if(e.st>=1.5){beetleBoom(e);return;}}
 Object.assign(I,{x:e.x,y:e.y,z:e.z});}
// ===== Glowroot Mine: Gloomwing (mini boss) =====
function stepGloom(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const g0=e.gy,go=s2=>{e.state=s2;e.st=0;e.fired=0;},rage=e.hp<=e.max/2,sp=rage?1.3:1;I.s=1;
 const fly=(tx,ty,tz,k)=>{e.x+=(tx-e.x)*Math.min(1,d*k);e.y+=(ty-e.y)*Math.min(1,d*k);e.z+=(tz-e.z)*Math.min(1,d*k);};const face=a=>{I.ry+=clamp(wrapA(a-I.ry),-d*6,d*6);};
 if(e.state==='wait'){I.hang=1;I.flap=0;e.x=e.home[0];e.z=e.home[1];e.y=g0;I.red=0;if(Math.hypot(p.x-e.home[0],p.z-e.home[1])<6.5*BS&&Math.abs(p.y-g0)<16){go('intro');G.mini=e;e.lock=1;G.lockC={x:e.home[0],z:e.home[1],r:8*BS};mbBanner(true,'Gloomwing');tone(1400,0,.3,'square',.03,.4);}Object.assign(I,{x:e.x,y:e.y,z:e.z});return;}
 if(e.state==='intro'){const t=e.st;
  if(t<.9){I.hang=1;I.red=t>.4?1:0;shake(.2);if(t>.4&&!e.fired){e.fired=1;tone(1800,0,.25,'square',.03,.5);burst(e.x,g0+48,e.z,[.6,.4,.8],10,20,1.2,60);}}
  else if(t<1.5){if(!e.dropped){e.dropped=1;burst(e.x,g0+52,e.z,[.45,.42,.5],18,30,1.6,-60);}I.hang=0;I.flap=16;const q=(t-.9)/.6;e.y=g0+44-30*q;I.ry+=d*8;}
  else if(t<2.9){const q=(t-1.5)/1.4,an=q*PI*2+(e.a0||0),R=6*BS;I.flap=14;I.dive=.4;fly(e.home[0]+Math.cos(an)*R,g0+8,e.home[1]+Math.sin(an)*R,6);I.ry=an+PI/2*-1;if(G.pt.length<225)G.pt.push({x:e.x,y:e.y+10,z:e.z,vx:0,vy:0,vz:0,life:.5,max:.5,c:[.55,.35,.8],s:1.2,g:0});}
  else{I.dive=0;I.flap=10;fly(e.home[0],g0+20,e.home[1],3);face(Math.atan2(dx,dz));I.screech=Math.sin(Math.min(1,(t-2.9)/1)*PI);if(t>3.2&&e.fired<2){e.fired=2;sfx('roar');tone(1600,0,.6,'square',.04,.3);for(let k=0;k<3;k++)G.fxs.push({id:'swave',x:e.x,y:g0+.5,z:e.z,ry:0,t:-k*.15,life:.7,s:.2,grow:4});$('bossn').textContent='Gloomwing';$('boss').classList.add('on');shake(1);}
   if(t>4){I.screech=0;go('hover');setTimeout(()=>mbBanner(false),300);}}
  Object.assign(I,{x:e.x,y:e.y,z:e.z});return;}
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';
 if(rage&&!e.raged){e.raged=1;I.red=1;toast('Gloomwing is furious!',1.6);shake(1.2);tone(1900,0,.4,'square',.04,.4);}
 I.tint=rage?[1,.2,.35,.1+.06*Math.sin(G.time*8)]:null;
 I.bank=(I.bank||0)+((e.state==='hover'?-.35:e.state==='swoop'&&I.dive?.0:0)-(I.bank||0))*Math.min(1,d*3);I.wrap=e.state==='dark'&&e.st>.6?Math.min(1,(I.wrap||0)+d*2):Math.max(0,(I.wrap||0)-d*3);
 if(e.state==='hover'){I.dive=0;I.screech=0;I.flap=10;e.oa=(e.oa||0)+d*.7;fly(p.x+Math.cos(e.oa)*40,g0+22+Math.sin(G.time*2)*3,p.z+Math.sin(e.oa)*40,2.5);[e.x,e.z]=inArena(e.x,e.z,8);face(Math.atan2(dx,dz));
  if(e.st>(rage?.9:1.5)){const cyc=rage?['swoop','echo','screech','swoop','dark','swoop','echo']:['swoop','echo','screech','swoop','dark'];go(BK.pick(e,cyc));e.k=0;}}
 else if(e.state==='swoop'){const T1=.55/sp,T2=T1+.7/sp;
  if(e.st<T1){I.flap=16;I.red=1;face(Math.atan2(dx,dz));fly(e.x,g0+(e.big?36:26),e.z,3);if(!e.fired){e.fired=1;e.tx=p.x;e.tz=p.z;e.sx=e.x;e.sz=e.z;e.sy=e.y;tone(2000,0,.15,'square',.03,.6);}e.tx+=(p.x-e.tx)*Math.min(1,d*4);e.tz+=(p.z-e.tz)*Math.min(1,d*4);if(((e.st*12)|0)%2===0)G.fxs.push({id:'mark',x:e.tx,y:groundAt(e.tx,e.tz,LH*BS)+.4,z:e.tz,ry:0,t:0,life:.1,s:.55});if(e.st+d>=T1){e.sx=e.x;e.sz=e.z;e.sy=e.y;}}
  else if(e.st<T2){const q=(e.st-T1)/(T2-T1),ex2=e.tx+(e.tx-e.sx)*.7,ez2=e.tz+(e.tz-e.sz)*.7;I.dive=1;I.flap=4;e.x=e.sx+(ex2-e.sx)*q;e.z=e.sz+(ez2-e.sz)*q;e.y=g0+2+(e.sy-g0-2)*(1-Math.sin(q*PI*.85))*(q<.6?1-q/.6*.85:.15+(q-.6));I.ry=Math.atan2(ex2-e.sx,ez2-e.sz);[e.x,e.z]=inArena(e.x,e.z,4);
   if(G.pt.length<225)G.pt.push({x:e.x,y:e.y+10,z:e.z,vx:0,vy:0,vz:0,life:.35,max:.35,c:[.55,.3,.85],s:1.4,g:0});if(e.st-d<T1)tone(400,0,.4,'sawtooth',.05,2.4);
   if(Math.hypot(p.x-e.x,p.z-e.z)<10&&p.y-e.y<12&&p.y-e.y>-14&&p.roll<=0)hurt(1,e.x,e.z);}
  else if(e.st<T2+1.2){I.dive=0;I.flap=7;I.red=0;fly(e.x,g0+4,e.z,4);face(Math.atan2(dx,dz));if(e.big&&e.st-d<T2){G.dark=0;}}
  else{e.big=0;if(rage&&!e.k){e.k=1;e.st=0;e.fired=0;}else go('hover');}}
 else if(e.state==='screech'){I.flap=12;fly(e.x,g0+16,e.z,3);face(Math.atan2(dx,dz));const shots=rage?[.6,1.05,1.5]:[.6,1.15];I.screech=Math.min(1,e.st/.5);
  for(let k=0;k<shots.length;k++)if(e.st>shots[k]&&e.fired<=k){e.fired=k+1;G.rings.push({x:e.x,y:g0,z:e.z,r:5,v:62,life:1.3,m:'swave'});tone(1500-k*200,0,.35,'square',.035,.5);shake(.5);burst(e.x,e.y+24,e.z,[.75,.5,1],10,40,1.2,0);}
  if(e.st>shots[shots.length-1]+.9){I.screech=0;go('hover');}}
 else if(e.state==='echo'){I.flap=13;fly(e.x,g0+34,e.z,3);face(Math.atan2(dx,dz));I.screech=Math.min(1,e.st/.4);const n=rage?5:3;
  for(let k=0;k<n;k++)if(e.st>.5+k*.25&&e.fired<=k){e.fired=k+1;const a=Math.random()*6.283,r=k===0?0:12+Math.random()*30;let x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;[x,z]=inArena(x,z,8);const y=groundAt(x,z,LH*BS);if(y>0)G.haz.push({k:'echo',x,z,y,t:0,T:1.05,sx:e.x,sy:e.y+20,sz:e.z});tone(1100-k*80,0,.18,'square',.03,.5);}
  if(e.st>.5+n*.25+.9){I.screech=0;go('hover');}}
 else if(e.state==='dark'){I.flap=6;fly(G.lockC?G.lockC.x:e.x,g0+44,G.lockC?G.lockC.z:e.z,2);I.red=1;
  if(e.st>.8&&!e.fired){e.fired=1;G.dark=1;toast('Gloomwing put out the lights!',1.8);tone(200,0,1,'sine',.06,.5);for(let k=0;k<(rage?3:2);k++){const an=Math.random()*6.283,x=p.x+Math.cos(an)*30,z=p.z+Math.sin(an)*30;if(groundAt(x,z,LH*BS)>0){const b=spawnEnemy('bat',x,z);e.kids=e.kids||[];e.kids.push(b);burst(b.x,b.y+8,b.z,[.6,.4,.9],10,30,1.2);}}}
  if(e.st>3.6){e.big=1;go('swoop');}}
 Object.assign(I,{x:e.x,y:e.y,z:e.z});}
// ===== Hex Owl Matriarch (reworked: three phases, dive, nova, falling crystals) =====
function stepMatriarch(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;I.act='';if(e.state==='cine'){I.anim='Idle';return;}I.act=['volley','nova','feathers','summon','dive','trans','beam'].includes(e.state)?e.state:'';I.actT=e.st;I.dphase=null;I.beamA=0;if(e.gy==null)e.gy=e.y;e.ph=e.ph||1;I.ph=e.ph;const ph=e.ph,go=s2=>{e.state=s2;e.st=0;e.fired=0;e.sk=0;e.wr=0;e.fl=0;e.sp=0;e.ba0=0;};
 const PC=ph===3?[1,.35,.55]:[1,.45,.95],pp=(x,y,z,vx,vy,vz,life,c,sz,g)=>{if(G.pt.length<235)G.pt.push({x,y,z,vx,vy,vz,life,max:life,c,s:sz,g:g||0});},wing=sd=>{const a=I.ry+sd*PI/2;return [e.x+Math.sin(a)*30,e.y+28,e.z+Math.cos(a)*30];};
 if(!e.air)I.ry=Math.atan2(dx,dz);
 if(e.state!=='trans'&&!e.air){if(ph===1&&e.hp<=e.max*.66){go('trans');e.nph=2;}else if(ph===2&&e.hp<=e.max*.33){go('trans');e.nph=3;}}
 const glow=ph===2?[.75,.35,1]:ph===3?[1,.3,.5]:null;if(glow){I.tint=[...glow,.14+.08*Math.sin(G.time*(ph===3?9:5))];if(G.pt.length<215&&Math.random()<d*(ph===3?14:7))G.pt.push({x:e.x+(Math.random()-.5)*30,y:e.y+Math.random()*36,z:e.z+(Math.random()-.5)*30,vx:0,vy:14,vz:0,life:.8,max:.8,c:glow,s:1,g:-6});}
 if(e.state!=='trans'){e.hexT=(e.hexT??2.5)-d;if(e.hexT<=0){e.hexT=[0,3.4,2.8,2.3][ph];dropHaz('hex',[0,3,4,5][ph],p.x,p.z,1.25,[14,26]);}
  if(ph===3){e.rainT=(e.rainT??1)-d;if(e.rainT<=0){e.rainT=1.15;dropHaz('crys',3,p.x+(Math.random()-.5)*20,p.z+(Math.random()-.5)*20,.95,[8,26]);}}}
 const next=()=>{I.tuck=0;I.spin=0;const cyc=[0,['volley','hop','dive','swoop','nova'],['nova','hop','beam','feathers','dive','summon','volley','swoop'],['beam','nova','dive','feathers','volley','swoop','summon']][ph];go(BK.pick(e,cyc));};
 if(e.state==='volley'){I.anim='Attack';const shots=ph>=2?[.8,1.3]:[.9];
  if(e.st<.8)for(let i=0;i<2;i++){const an=Math.random()*6.283,r=18+Math.random()*10;pp(e.x+Math.cos(an)*r,e.y+30+Math.random()*16,e.z+Math.sin(an)*r,-Math.cos(an)*r*2.2,-8,-Math.sin(an)*r*2.2,.45,PC,1.1);}
  for(let s2=0;s2<shots.length;s2++){const n=ph===1?5:7;e.sk=e.sk||0;if(e.st>shots[s2]&&e.fired<=s2){const t0=shots[s2],k=Math.floor((e.st-t0)/.05);while((e.sk||0)<=Math.min(n-1,k)){const kk=e.sk;const sd=kk%2?1:-1,[wx,wy,wz]=wing(sd),an=Math.atan2(p.x-wx,p.z-wz)+(kk-(n-1)/2)*.17+(s2?.09:0);
     G.orbs.push({x:wx,y:wy-4,z:wz,vx:Math.sin(an)*48,vz:Math.cos(an)*48,life:3.2,big:1});burst(wx,wy-4,wz,PC,8,40,1.3);tone(700+kk*60,0,.12,'square',.025,.4);e.sk++;}
    if(e.sk>=n){e.fired=s2+1;e.sk=0;shake(.5);}}}
  if(e.st>shots[shots.length-1]+.7)next();}
 else if(e.state==='nova'){I.anim='Attack';const rings=ph===3?[.95,1.55]:[.95];
  if(e.st<.95){const r=36*(1-e.st/.95)+6;for(let i=0;i<3;i++){const an=Math.random()*6.283;pp(e.x+Math.cos(an)*r,e.gy+1,e.z+Math.sin(an)*r,0,6,0,.35,PC,1.3);}if(!e.wr){e.wr=1;G.fxs.push({id:'ring',x:e.x,y:e.gy+.4,z:e.z,ry:0,t:0,life:.95,s:3.2,grow:-2.6});}for(let i=0;i<2;i++){const an=Math.random()*6.283;pp(e.x+Math.cos(an)*34,e.y+18,e.z+Math.sin(an)*34,-Math.cos(an)*36,6,-Math.sin(an)*36,.9,[1,.42,.94],1.2);}}
  if(e.st>.95&&e.st<1.0&&!e.fl){e.fl=1;const fx=$('flashfx');fx.classList.add('on');setTimeout(()=>fx.classList.remove('on'),90);for(let i=0;i<40;i++){const an=i/40*6.283;pp(e.x+Math.cos(an)*6,e.gy+3,e.z+Math.sin(an)*6,Math.cos(an)*90,8+Math.random()*20,Math.sin(an)*90,.6,i%2?PC:[1,1,1],1.6,-30);}}
  for(let r2=0;r2<rings.length;r2++)if(e.st>rings[r2]&&e.fired<=r2){e.fired=r2+1;const n=16;for(let k=0;k<n;k++){const an=(k+(r2?.5:0))/n*6.283;G.orbs.push({x:e.x+Math.sin(an)*8,y:e.y+16,z:e.z+Math.cos(an)*8,vx:Math.sin(an)*36,vz:Math.cos(an)*36,life:3.4,big:1});}G.fxs.push({id:'ring',x:e.x,y:e.y+.5,z:e.z,ry:0,t:0,life:.5,s:1,grow:3});shake(.8);tone(500,0,.4,'sawtooth',.04,1.8);}
  if(e.st>rings[rings.length-1]+.8){e.wr=0;e.fl=0;next();}}
 else if(e.state==='feathers'){I.anim='Attack';I.spin=e.st>.5&&e.st<2.3?1:0;I.spinA=(I.spinA||0)+d*(I.spin?13:2);if(e.st<2.6){for(let i=0;i<2;i++){const an=e.st*9+i*PI+Math.random()*.3,r=14+Math.random()*8;pp(e.x+Math.cos(an)*r,e.y+4+Math.random()*30,e.z+Math.sin(an)*r,-Math.sin(an)*50,14,Math.cos(an)*50,.5,i?[.9,.85,1]:PC,1);}}if(e.st>.5&&e.st<2.3){e.fT=(e.fT||0)-d;if(e.fT<=0){e.fT=ph===3?.06:.085;const base=e.st*4.2;for(const arm of ph===3?[0,2.094,4.189]:[0,PI]){const a=base+arm;G.orbs.push({x:e.x+Math.sin(a)*8,y:e.y+18,z:e.z+Math.cos(a)*8,vx:Math.sin(a)*42,vz:Math.cos(a)*42,life:2.6,m:'feather'});}if(Math.random()<.3)tone(1400,0,.05,'square',.015);}}
  if(e.st>2.9)next();}
 else if(e.state==='summon'){I.anim='Attack';if(e.st<.7){if(!e.sp){e.sp=1;sfx('roar');for(const a of [-1,1])G.fxs.push({id:'ring',x:e.x+a*24,y:e.gy+.5,z:e.z+6,ry:0,t:0,life:.7,s:.4,grow:2});}for(const a of [-1,1]){const an=Math.random()*6.283;pp(e.x+a*24+Math.cos(an)*5,e.gy+1,e.z+6+Math.sin(an)*5,0,30,0,.5,[.7,.35,1],1.3);}}if(e.st>.7&&!e.fired){e.fired=1;for(const a of [-1,1]){const x=e.x+a*24,z=e.z+6;if(groundAt(x,z,LH*BS)>0&&G.en.filter(q=>!q.dead&&q.t==='bat').length<5){const b=spawnEnemy('bat',x,z);if(G.vault)G.vault.list.push(b);burst(b.x,b.y+8,b.z,[.8,.4,1],12,30,1.2);}}}if(e.st>1.3){e.sp=0;next();}}
 else if(e.state==='beam'){I.anim='Attack';// charge: sparks pour into her eyes; then a hex beam sweeps across the arena
  const eyeY=e.y+43*(I.s||1),ex=e.x+Math.sin(I.ry)*8,ez=e.z+Math.cos(I.ry)*8;
  if(e.st<1){if(!e.ba0){e.ba0=Math.atan2(dx,dz);tone(300,0,1,'sawtooth',.03,1.5);}for(let i=0;i<3;i++){const an=Math.random()*6.283,r=20;pp(ex+Math.cos(an)*r,eyeY+Math.sin(an)*r*.6,ez+Math.sin(an)*r,-Math.cos(an)*r*2.8,-Math.sin(an)*r*1.6,-Math.sin(an)*r*2.8,.35,PC,1.2);}}
  else if(e.st<3.1){const q=(e.st-1)/2.1,sw=ph===3?Math.sin(q*PI*2)*1.15:(q*2-1)*1.05,ang=e.ba0+sw;I.ry=ang;I.beamA=0;const L2=90,gx=e.x+Math.sin(ang)*L2,gz=e.z+Math.cos(ang)*L2,gy=e.gy+1;
   for(let i=0;i<9;i++){const f=Math.random();pp(ex+(gx-ex)*f,eyeY+(gy-eyeY)*f,ez+(gz-ez)*f,(Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8,.18,i%3?PC:[1,1,1],1.5+(1-f));}
   const fx=e.x+(gx-e.x),fz=e.z+(gz-e.z);G.fxs.push({id:'mark',x:e.x+Math.sin(ang)*L2*.98,y:groundAt(e.x+Math.sin(ang)*L2*.98,e.z+Math.cos(ang)*L2*.98,LH*BS)+.4,z:e.z+Math.cos(ang)*L2*.98,ry:0,t:0,life:.12,s:.7});
   if(Math.random()<.4)tone(900+Math.random()*300,0,.04,'sawtooth',.012);shake(.15);
   const vx=Math.sin(ang),vz=Math.cos(ang),px2=p.x-e.x,pz2=p.z-e.z,along=px2*vx+pz2*vz,off=Math.abs(px2*vz-pz2*vx);e.bh=(e.bh||0)-d;
   if(along>4&&along<L2&&off<4.2&&p.y-e.gy<14&&p.roll<=0&&e.bh<=0){e.bh=.6;hurt(1,e.x,e.z);}}
  if(e.st>3.6){e.ba0=0;next();}}
 else if(e.state==='hop'){I.anim='Move';const q=e.st%.8/.8;if(q>.2&&q<.8&&dist>26){e.kx=dx/dist*30;e.kz=dz/dist*30;}if(e.st>(ph===3?1.6:2.4))next();}
 else if(e.state==='swoop'){// talon runs: a line on the ground, then she shoots along it
  const g=e.gy,n=ph+1,T0=.55,T=[0,1.25,1.1,.98][ph],k=Math.floor((e.st-T0)/T),u=(e.st-T0)/T-k;I.anim='Move';I.act='dive';I.dphase=1;I.actT=.8;
  if(e.st<T0){e.air=1;e.y=g+46*ease(e.st/T0);if(!e.fired){e.fired=1;tone(420,0,.5,'sine',.05,2);if(!e.tipW){e.tipW=1;toast('Talon swoop! Get off the line or roll!',1.5);}}e.kk=-1;}
  else if(k<n){if(e.kk!==k){e.kk=k;const a=k===0?Math.atan2(dx,dz):Math.atan2(p.x-e.x,p.z-e.z)+(Math.random()-.5)*.5,tx=p.x+p.vx*.35,tz=p.z+p.vz*.35;e.sa=a;[e.sx,e.sz]=inArena(tx-Math.sin(a)*80,tz-Math.cos(a)*80,8);[e.ex,e.ez]=inArena(tx+Math.sin(a)*80,tz+Math.cos(a)*80,8);e.sa=Math.atan2(e.ex-e.sx,e.ez-e.sz);e.fx0=e.x;e.fz0=e.z;e.hitk=0;}
   const len=Math.hypot(e.ex-e.sx,e.ez-e.sz);I.ry=e.sa;if(u<.55){const q=ease(Math.min(1,u/.4));e.x=e.fx0+(e.sx-e.fx0)*q;e.z=e.fz0+(e.sz-e.fz0)*q;e.y+=(g+40-e.y)*Math.min(1,d*6);if(BK.every(e,d,12))BK.line(e.sx,e.sz,e.sa,len,g,.5);}
   else if(u<.92){const q=(u-.55)/.37;if(e.fired<k+2){e.fired=k+2;tone(900,0,.35,'sawtooth',.04,.35);}e.x=e.sx+(e.ex-e.sx)*q;e.z=e.sz+(e.ez-e.sz)*q;e.y=g+40-36*Math.sin(q*PI);for(const sd of [-1,1])pp(e.x+Math.cos(e.sa)*sd*12,e.y+6,e.z-Math.sin(e.sa)*sd*12,0,8,0,.45,PC,1.6);if(!e.hitk&&Math.hypot(p.x-e.x,p.z-e.z)<14&&p.y<e.y+16&&p.y+10>e.y&&p.roll<=0){e.hitk=1;hurt(1,e.x-Math.sin(e.sa)*10,e.z-Math.cos(e.sa)*10);}if(ph===3&&BK.every(e,d,9))G.haz.push({k:'hex',x:e.x,z:e.z,y:g,t:0,T:.9});}
   else e.y+=(g+40-e.y)*Math.min(1,d*6);}
  else{const q=e.st-T0-n*T;I.act='';I.dphase=null;if(q<.4)e.y+=(g-e.y)*Math.min(1,d*12);else{if(e.air){e.air=0;e.y=g;shake(.8);burst(e.x,g+1,e.z,[.75,.55,1],20,50,1.6);}I.anim='Hurt';if(q>1.5)next();}}}
 else if(e.state==='dive'){const g=e.gy;I.tuck=e.st>2.4&&e.st<2.62?1:0;I.dphase=e.st<.5?0:e.st<1.1?1:e.st<2.4?2:e.st<2.62?3:4;if(I.dphase===1&&Math.random()<.5)pp(e.x+(Math.random()-.5)*30,e.y+10,e.z+(Math.random()-.5)*30,0,-40,0,.6,[.55,.4,.8],1.2,-40);if(I.dphase===3)for(let i=0;i<4;i++)pp(e.x+(Math.random()-.5)*8,e.y+10+Math.random()*20,e.z+(Math.random()-.5)*8,0,60,0,.3,PC,1.4);
  if(e.st<.5){I.anim='Attack';}
  else if(e.st<1.1){e.air=1;I.anim='Move';e.y=g+130*ease((e.st-.5)/.6);if(!e.fired){e.fired=1;tone(300,0,.5,'sine',.05,2.5);burst(e.x,g+4,e.z,[.75,.5,1],16,50,1.5);}e.tx=p.x;e.tz=p.z;}
  else if(e.st<2.4){e.y=g+130;e.tx+=(p.x-e.tx)*Math.min(1,d*3.2);e.tz+=(p.z-e.tz)*Math.min(1,d*3.2);[e.tx,e.tz]=inArena(e.tx,e.tz,10);e.x=e.tx;e.z=e.tz;e.mkT=(e.mkT||0)-d;if(e.mkT<=0){e.mkT=.12;G.fxs.push({id:'mark',x:e.tx,y:groundAt(e.tx,e.tz,LH*BS)+.4,z:e.tz,ry:0,t:0,life:.14,s:.9});}}
  else if(e.st<2.62){const q=(e.st-2.4)/.22;e.y=g+130*(1-q*q);if(e.fired<2&&e.st>2.4){e.fired=2;tone(200,0,.25,'sawtooth',.05,.3);}}
  else if(e.fired<3){e.fired=3;e.y=g;e.air=0;shake(2.2);G.hitstop=.05;sfx('thud');burst(e.x,g+2,e.z,[.75,.55,1],40,90,2.2);for(let i=0;i<24;i++){const an=i/24*6.283;pp(e.x,g+3,e.z,Math.cos(an)*(50+Math.random()*40),40+Math.random()*50,Math.sin(an)*(50+Math.random()*40),.9,[.35,.32,.4],1.6,-160);}G.fxs.push({id:'ring',x:e.x,y:g+.5,z:e.z,ry:0,t:0,life:.6,s:1.6,grow:3});G.fxs.push({id:'shock',x:e.x,y:g+.6,z:e.z,ry:0,t:0,life:.5,s:.6,grow:3});G.rings.push({x:e.x,y:g,z:e.z,r:9,v:60,life:1.1});if(Math.hypot(p.x-e.x,p.z-e.z)<15&&p.y-g<10&&p.roll<=0)hurt(1,e.x,e.z);}
  else{I.anim=e.st<3.4?'Hurt':'Idle';if(e.st>3.7)next();}}
 else if(e.state==='trans'){e.air=0;I.anim='Attack';shake(.5);if(e.st>.9&&!e.fired){e.fired=1;e.ph=e.nph;MUS.layer=e.ph;I.s=e.ph===2?1.08:1.16;sfx('roar');G.hitstop=.08;burst(e.x,e.y+20,e.z,e.ph===2?[.75,.35,1]:[1,.3,.5],60,100,2.4);G.fxs.push({id:'ring',x:e.x,y:e.y+.5,z:e.z,ry:0,t:0,life:.8,s:2,grow:4});
   toast(e.ph===2?'The Matriarch glows with moonlight!':'The vault ceiling cracks! Crystals are falling!',2.4);if(e.ph===3)shake(2.5);}
  if(e.st>1.9){e.cyc=0;next();}}
 else next();}
function wyrmBody(e){const I=e.I,P=AR.pools[e.pool],px=P[0]*BS,pz=P[1]*BS,wy=e.wy,hx2=e.x,hz=e.z,hy=e.y+3,up=I.s>0;
 const mx=(px+hx2)/2,mz=(pz+hz)/2,my=Math.max(wy,hy)+18+Math.hypot(hx2-px,hz-pz)*.12;
 e.segs.forEach((S2,k)=>{const t=(k+1)/(e.segs.length+1),a=(1-t)*(1-t),b=2*t*(1-t),c=t*t;const dxh=hx2-px,dzh=hz-pz,Lh=Math.hypot(dxh,dzh)||1,w=Math.sin(G.time*4-k*.9)*3.2*Math.sin(t*PI);S2.x=a*px+b*mx+c*hx2-dzh/Lh*w;S2.z=a*pz+b*mz+c*hz+dxh/Lh*w;S2.y=a*(wy-8)+b*my+c*hy-6+Math.cos(G.time*4-k*.9)*1.2;S2.s=up?1.15-t*.35:0;S2.ry=Math.atan2(dxh,dzh)+Math.sin(G.time*4-k*.9)*.3;});}
function pickPool(e){const p=G.p;let best=0,bd=1e9;AR.pools.forEach((q,i)=>{if(i===e.pool)return;const d=Math.abs(Math.hypot(q[0]*BS-p.x,q[1]*BS-p.z)-40)+Math.random()*20;if(d<bd){bd=d;best=i;}});return best;}
function stepWyrm(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const P=()=>AR.pools[e.pool],PX=()=>P()[0]*BS,PZ=()=>P()[1]*BS;
 if(e.state==='wait'){I.s=0;if(Math.hypot(p.x-e.home[0],p.z-e.home[1])<(AR.r-3)*BS&&Math.abs(p.y-AR.h*BS)<16){let far=0,fd=0;AR.pools.forEach((q,i)=>{const dd=Math.hypot(q[0]*BS-p.x,q[1]*BS-p.z);if(dd>fd){fd=dd;far=i;}});e.pool=far;e.x=PX();e.z=PZ();e.y=e.wy-30;e.state='cine';G.lockC={x:e.home[0],z:e.home[1],r:(AR.r-.7)*BS};$('bossn').textContent='Mossjaw';startCine(e,'wyrm');}return;}
 if(e.state==='cine')return;
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';const rage=e.hp<=e.max/2,sp=rage?1.3:1;
 if(rage&&!e.raged){e.raged=1;toast('Mossjaw is furious!',1.8);shake(1.4);}
 const go=s2=>{e.state=s2;e.st=0;e.fired=0;};const face=()=>{I.ry+=clamp(wrapA(Math.atan2(p.x-e.x,p.z-e.z)-I.ry),-d*4,d*4);};
 I.frill=Math.max(0,(I.frill||0)-d*1.5);I.thrash=0;if(rage)I.tint=[1,.25,.2,.08+.06*Math.sin(G.time*7)];
 if(e.state==='under'&&e.st>.6/sp&&(e.cyc||0)%3===1&&!e.tw){e.tw=1;go('tailwhip');return;}
 if(e.state==='tailwhip'){I.s=0;wyrmBody(e);const T=e.tail;if(e.st<.05){let best=0,bd=1e9;AR.pools.forEach((q,i)=>{if(i===e.pool)return;const dd=Math.hypot(q[0]*BS-p.x,q[1]*BS-p.z);if(dd<bd){bd=dd;best=i;}});e.tp=AR.pools[best];T.ry=Math.atan2(p.x-e.tp[0]*BS,p.z-e.tp[1]*BS);}
  const tx=e.tp[0]*BS,tz=e.tp[1]*BS;T.x=tx;T.z=tz;
  if(e.st<.6){T.s=1;T.y=e.wy-30+40*Math.min(1,e.st/.5);if(Math.random()<.5)burst(tx,e.wy+2,tz,[.6,.85,.95],3,40,1.3,90);if(!e.fired){e.fired=1;tone(90,0,.6,'sawtooth',.05,.5);G.fxs.push({id:'mark',x:tx,y:e.wy+.4,z:tz,ry:0,t:0,life:.9,s:1.6});}}
  else if(e.st<1.4){T.y=e.wy+10;T.rx=-Math.sin((e.st-.6)/.8*PI)*1.2;T.ry+=d*5;if(e.fired<2&&e.st>.9){e.fired=2;shake(1.6);sfx('thud');G.rings.push({x:tx,y:AR.h*BS,z:tz,r:10,v:58,life:1.1,big:1});burst(tx,e.wy+4,tz,[.6,.85,.95],30,70,1.8,90);const an=Math.atan2(p.x-tx,p.z-tz);for(let k=1;k<=(rage?7:5);k++){const hx3=tx+Math.sin(an)*k*13,hz3=tz+Math.cos(an)*k*13;const [ax2,az2]=inArena(hx3,hz3,6);const y=groundAt(ax2,az2,LH*BS);if(y>0)G.haz.push({k:'thorn',x:ax2,z:az2,y,t:-k*.09,T:.55});}}}
  else if(e.st<2){T.y=e.wy+10-40*((e.st-1.4)/.6);T.rx=0;}
  else{T.s=0;go('under');e.st=.6/sp+.01;}
  return;}
 if(e.state==='under'){I.s=0;wyrmBody(e);if(e.st<.05){e.pool=pickPool(e);e.tw=0;}const q=P();if(Math.random()<d*30)G.pt.push({x:PX()+(Math.random()-.5)*20,y:e.wy,z:PZ()+(Math.random()-.5)*20,vx:0,vy:14+Math.random()*10,vz:0,life:.5,max:.5,c:[.75,.9,.6],s:1.4,g:0});if(e.st>1.1/sp){e.x=PX();e.z=PZ();e.y=e.wy-26;go('rise');G.rings.push({x:PX(),y:AR.h*BS,z:PZ(),r:12,v:52,life:.9,big:1});burst(PX(),e.wy+2,PZ(),[.6,.85,.95],26,60,1.6,90);shake(.9);sfx('thud');}return;}
 I.s=1;
 if(e.state==='rise'){const k=Math.min(1,e.st/.55);e.y=e.wy-26+50*(1-(1-k)**3);I.jaw=.7*k;I.frill=k;face();if(e.st>.7){go(e.hp<=e.max*.36&&!(e.ultT>0)?'spit':BK.pick(e,rage?['breath','lunge','roots','spit','arc','arc']:['spit','lunge','breath','arc']));e.chain=0;}}
 else if(e.state==='breath'){e.y=e.wy+26+Math.sin(e.st*3)*1.5;const W=.9/sp,S=1.7/sp;if(e.st<W){face();I.jaw=.3*e.st/W;I.frill=e.st/W;if(!e.fired){e.fired=1;e.a0=Math.atan2(p.x-e.x,p.z-e.z);e.dir=Math.random()<.5?1:-1;tone(140,0,.5,'sawtooth',.04,1.6);toast('Bog Breath! Get behind it!',1.2);}if(G.pt.length<220)G.pt.push({x:e.x+Math.sin(I.ry)*18,y:e.y+10,z:e.z+Math.cos(I.ry)*18,vx:0,vy:4,vz:0,life:.4,max:.4,c:[.55,.85,.4],s:1.2,g:0});}
  else if(e.st<W+S){const q=(e.st-W)/S,a=e.a0-e.dir*.95+e.dir*1.9*q;I.ry=a;I.jaw=.85;I.frill=1;if(G.pt.length<230)for(let i=0;i<4;i++){const sp2=60+Math.random()*50,aa=a+(Math.random()-.5)*.35;G.pt.push({x:e.x+Math.sin(a)*16,y:e.y+8,z:e.z+Math.cos(a)*16,vx:Math.sin(aa)*sp2,vy:-8-Math.random()*10,vz:Math.cos(aa)*sp2,life:.9,max:.9,c:Math.random()<.5?[.55,.85,.35]:[.75,.95,.5],s:2.2,g:-4});}
   const dx2=p.x-e.x,dz2=p.z-e.z,dd=Math.hypot(dx2,dz2);if(dd>10&&dd<78&&Math.abs(wrapA(Math.atan2(dx2,dz2)-a))<.24&&p.roll<=0)hurt(1,e.x,e.z);}
  else if(e.st>W+S+.4)go('retract');}
 else if(e.state==='arc'){// leaps over the arena into another pool, dripping goo on the way
  const w=(e.chain?.55:.85)/sp,T=1.05/sp;if(e.st<w){e.y=e.wy+22-14*Math.min(1,e.st/w);if(!e.fired){e.fired=1;let best=0,bd=1e9;AR.pools.forEach((q,i)=>{if(i===e.pool)return;const ax=PX(),az=PZ(),bx=q[0]*BS,bz=q[1]*BS,L=Math.hypot(bx-ax,bz-az),off=Math.abs((p.x-ax)*(bz-az)-(p.z-az)*(bx-ax))/L;if(off<bd){bd=off;best=i;}});e.to=best;tone(110,0,.7,'sawtooth',.05,1.8);if(!e.tipA){e.tipA=1;toast('It leaps to another pool! Get off the line!',1.6);}}
   const q=AR.pools[e.to],a=Math.atan2(q[0]*BS-PX(),q[1]*BS-PZ());I.ry+=clamp(wrapA(a-I.ry),-d*7,d*7);I.jaw=.4;if(BK.every(e,d,12))BK.line(PX(),PZ(),a,Math.hypot(q[0]*BS-PX(),q[1]*BS-PZ()),AR.h*BS,.6);}
  else if(e.st<w+T){const q=AR.pools[e.to],bx=q[0]*BS,bz=q[1]*BS,k=(e.st-w)/T;if(e.fired<2){e.fired=2;sfx('roar');shake(1);burst(PX(),e.wy+3,PZ(),[.6,.85,.95],30,70,1.9,90);}e.x=PX()+(bx-PX())*k;e.z=PZ()+(bz-PZ())*k;e.y=e.wy+8+Math.sin(k*PI)*30-k*22;I.ry=Math.atan2(bx-PX(),bz-PZ());I.jaw=.8;I.frill=1;
   if(BK.every(e,d,rage?7:5)&&k<.9){const y=groundAt(e.x,e.z,LH*BS);if(y>0&&waterTop(e.x,e.z)==null)G.haz.push({k:'goo',x:e.x,z:e.z,y,t:.35,T:.95});}
   if(Math.hypot(p.x-e.x,p.z-e.z)<13&&p.y+10>e.y-6&&p.y<e.y+13&&p.roll<=0&&!(p.dive>0))hurt(1,e.x,e.z);}
  else{const q=AR.pools[e.to];burst(q[0]*BS,e.wy+2,q[1]*BS,[.6,.85,.95],36,80,2,90);G.rings.push({x:q[0]*BS,y:AR.h*BS,z:q[1]*BS,r:12,v:58,life:1,big:1});shake(1.6);sfx('thud');e.pool=e.to;e.x=PX();e.z=PZ();e.y=e.wy-26;if(rage&&(e.chain||0)<1){e.chain=1;go('arc');}else{e.chain=0;I.s=0;go('under');}}}
 else if(e.state==='roots'){e.y=e.wy+28;face();I.jaw=.9;I.frill=1;I.thrash=.4;if(!e.fired){e.fired=1;sfx('roar');shake(1.4);toast('The bog roots erupt!',1.4);for(const q of AR.pools){const qx=q[0]*BS,qz=q[1]*BS,ax=AR.x*BS,az=AR.z*BS,an=Math.atan2(ax-qx,az-qz);for(let k=1;k<=5;k++){const x=qx+Math.sin(an)*k*12,z=qz+Math.cos(an)*k*12,y=groundAt(x,z,LH*BS);if(y>0&&waterTop(x,z)==null)G.haz.push({k:'thorn',x,z,y,t:-.3-k*.12,T:.6});}}}if(e.st>1.8)go('retract');}
 else if(e.state==='spit'){e.y=e.wy+24+Math.sin(e.st*3)*2;face();const shots=[.45,1.0,1.55];I.jaw=.15;for(let k=0;k<3;k++)if(e.st>shots[k]/sp&&e.fired<=k){e.fired=k+1;I.jaw=.9;burst(e.x+Math.sin(I.ry)*16,e.y+8,e.z+Math.cos(I.ry)*16,[.45,.95,.35],10,40,1.3);dropHaz('goo',rage?3:1,p.x+p.vx*.6,p.z+p.vz*.6,.95,[8,16]);}
  if(e.st>2/sp){if(rage&&!e.didL){e.didL=1;go('lunge');}else{e.didL=0;go('retract');}}}
 else if(e.state==='lunge'){const w=.8/sp;
  if(e.st<w){face();e.y=e.wy+24+10*Math.min(1,e.st/w);I.jaw=.3;if(!e.fired){e.fired=1;const L=Math.min(72,Math.hypot(p.x-PX(),p.z-PZ())),an=Math.atan2(p.x-PX(),p.z-PZ());let tx=PX()+Math.sin(an)*L,tz=PZ()+Math.cos(an)*L;[tx,tz]=inArena(tx,tz,8);e.tgt=[tx,tz];G.fxs.push({id:'mark',x:tx,y:groundAt(tx,tz,LH*BS)+.4,z:tz,ry:0,t:0,life:w+.2,s:.7});toast('Lunge! Roll aside!',.9);}}
  else if(e.st<w+.25){const k=(e.st-w)/.25,T=e.tgt,gy0=groundAt(T[0],T[1],LH*BS);e.x=PX()+(T[0]-PX())*k;e.z=PZ()+(T[1]-PZ())*k;e.y=e.wy+34+(gy0-(e.wy+34))*k*k;I.jaw=.9;}
  else if(!e.hitG){e.hitG=1;const T=e.tgt;e.x=T[0];e.z=T[1];e.y=groundAt(T[0],T[1],LH*BS);shake(1.8);G.hitstop=.06;burst(e.x,e.y+2,e.z,[.45,.35,.25],26,70,1.8);G.rings.push({x:e.x,y:e.y,z:e.z,r:8,v:45,life:.5});if(Math.hypot(p.x-e.x,p.z-e.z)<14&&p.roll<=0&&!(p.dive>0))hurt(1,e.x,e.z);go('stuck');e.hitG=0;if(!G.stuckTip){G.stuckTip=1;toast('Its head is stuck in the mud! Attack!',1.8);}}}
 else if(e.state==='stuck'){I.jaw=.25+Math.sin(e.st*6)*.05;I.thrash=1;I.frill=.5;if(Math.random()<d*14)burst(e.x+(Math.random()-.5)*16,e.y+2,e.z+(Math.random()-.5)*16,[.45,.35,.25],2,40,1.3,90);if(Math.random()<d*12){const a=e.st*6+Math.random();G.pt.push({x:e.x+Math.cos(a)*10,y:e.y+16,z:e.z+Math.sin(a)*10,vx:-Math.sin(a)*18,vy:0,vz:Math.cos(a)*18,life:.45,max:.45,c:[1,.9,.3],s:1.4,g:0});}if(e.st>(rage?2:2.5))go('retract');}
 else if(e.state==='retract'){const k=Math.min(1,e.st/.7),sx=e.rx??(e.rx=e.x),sz=e.rz??(e.rz=e.z),sy=e.ry0??(e.ry0=e.y);e.x=sx+(PX()-sx)*k;e.z=sz+(PZ()-sz)*k;e.y=sy+(e.wy-30-sy)*k;I.jaw=.1;if(k>=1){e.rx=e.rz=e.ry0=undefined;burst(PX(),e.wy+2,PZ(),[.6,.85,.95],16,40,1.3,90);go('under');}}
 wyrmBody(e);}
// Yeti: lumbers after you, throws a big snowball from range, pounds the ground up close
// ===== Rimefang the Frost Dragon: a mobile ground + air boss that tears up its summit =====
function rimeSmash(px,pz){const cx=Math.floor(px/BS),cz=Math.floor(pz/BS);let n=0;for(let z=cz-2;z<=cz+2;z++)for(let x=cx-2;x<=cx+2;x++)for(let y=AR.h;y<LH;y++){const t=gget(x,y,z);if(t===35||t===33&&y>AR.h){gset(x,y,z,0);n++;}}
 if(n){LF.dirty=1;rebuildAt(cx-2,cz-2,cx+2,cz+2);if(G.lf){LF.fence&&0;}burst(px,AR.h*BS+12,pz,[.8,.95,1],50,100,2.2,110);for(let i=0;i<20&&G.pt.length<238;i++)G.pt.push({x:px+(Math.random()-.5)*10,y:AR.h*BS+5+Math.random()*20,z:pz+(Math.random()-.5)*10,vx:(Math.random()-.5)*90,vy:40+Math.random()*60,vz:(Math.random()-.5)*90,life:1.1,max:1.1,c:[.6,.85,1],s:2.4,g:170});sfx('thud');shake(2);}return n>0;}
function rimeFreeze(x,z){const bx=Math.floor(x/BS),bz=Math.floor(z/BS),y=AR.h-1,t=gget(bx,y,bz);if((t===36||t===33)&&!gget(bx,y+1,bz)&&Math.hypot(bx+.5-AR.x,bz+.5-AR.z)<AR.r-1.5){gset(bx,y,bz,35);G.rimeDirty=G.rimeDirty||[bx,bz,bx,bz];const R=G.rimeDirty;R[0]=Math.min(R[0],bx);R[1]=Math.min(R[1],bz);R[2]=Math.max(R[2],bx);R[3]=Math.max(R[3],bz);LF.dirty=1;}}
function rimeBlocked(x0,z0,y,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/4);for(let i=1;i<n;i++){const f=i/n;if(solidAt(x0+(x1-x0)*f,y,z0+(z1-z0)*f))return true;}return false;}
function rimeSpike(x,z,delay){const y=groundAt(x,z,AR.h*BS+20);if(y<-900)return;G.haz.push({k:'ispk',x,z,y,t:-delay,T:.45});}
function rimeWave(x,z,v,life){const y=groundAt(x,z,AR.h*BS+20);G.rings.push({x,y:y>-900?y:AR.h*BS,z,r:4,v,life,m:'fwave'});burst(x,(y>-900?y:AR.h*BS)+1,z,[.9,.97,1],14,60,1.4,60);}
function stepRime(e,d){const I=e.I,p=G.p,cx=AR.x*BS,cz=AR.z*BS,R=(AR.r-2.2)*BS,fl=AR.h*BS;e.st+=d;I.st=e.state;
 const go=s2=>{e.state=s2;e.st=0;e.fired=0;e.n=0;e.ck=0;},dxp=p.x-e.x,dzp=p.z-e.z,dist=Math.hypot(dxp,dzp),ang=Math.atan2(dxp,dzp),turn=(a,k)=>{I.ry+=clamp(wrapA(a-I.ry),-d*k,d*k);};
 const inA=(x,z,m=0)=>{const dd=Math.hypot(x-cx,z-cz);if(dd>R-m){x=cx+(x-cx)/dd*(R-m);z=cz+(z-cz)/dd*(R-m);}return [x,z];};
 const ap=(v,to,k)=>v+(to-v)*Math.min(1,d*k);
 if(e.state==='wait'){I.s=0;if(Math.hypot(p.x-cx,p.z-cz)<R-6&&Math.abs(p.y-fl)<16){e.x=cx;e.z=cz;G.lockC={x:cx,z:cz,r:(AR.r-.7)*BS};$('bossn').textContent='Rimefang';e.state='cine';I.plates=Math.max(1,Math.ceil(e.hp/e.max*6));startCine(e,'rime');}return;}
 if(e.state==='cine'){Object.assign(I,{x:e.x,z:e.z});return;}
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';
 const ph=e.hp>e.max*.66?1:e.hp>e.max*.33?2:3,sp=[1,1,1.15,1.3][ph],air=['takeoff','fly','strafe','swoop','land'].includes(e.state);
 if(ph>(e.ph||1)){e.ph=ph;MUS.layer=ph;sfx('roar');shake(2);toast(ph===2?'Rimefang takes to the sky! A blizzard swirls over the summit!':'Rimefang is enraged! The summit starts to break apart!',2.8);if(!air&&e.state!=='dazed')go('takeoff');}
 const pl=Math.max(0,Math.ceil(e.hp/e.max*6));if(pl<(I.plates??6)){I.plates=pl;burst(e.x,e.y+28,e.z,[.8,.95,1],40,90,2.2,100);shake(1.2);G.hitstop=Math.max(G.hitstop,.08);tone(1500,0,.3,'square',.05,.3);tone(220,0,.4,'sawtooth',.04,.5);}
 if(G.rimeDirty&&(G.time*8|0)%2===0){const r=G.rimeDirty;rebuildAt(r[0],r[1],r[2],r[3]);G.rimeDirty=null;}
 // movement with collision: pillars stop it (a charge smashes them), the arena edge holds it in
 const mv=(vx,vz)=>{let nx=e.x+vx*d,nz=e.z+vz*d;[nx,nz]=inA(nx,nz);if(e.alt<12){const fx=nx+Math.sin(I.ry)*16,fz=nz+Math.cos(I.ry)*16;if(solidAt(fx,fl+8,fz)||solidAt(nx,fl+8,nz)){if(e.state==='charge'){rimeSmash(fx,fz);rimeSmash(nx,nz);go('dazed');e.dz=2.2;toast('Rimefang smashed into a pillar! Attack while it is dazed!',2);return false;}return false;}}e.x=nx;e.z=nz;return true;};
 let want={inh:0,spd:0,fly:0,wo:0,rear:0,br:0,jaw:I.jaw*.9,look:0,ty:0,dz:0},flapS=0;
 const pickNext=()=>{const C=[null,['charge','breath','stomp','charge','takeoff'],['breath','gust','charge','takeoff','stomp','roar','charge','breath','takeoff'],['charge','roar','breath','takeoff','stomp','gust','charge','takeoff','breath','roar']][ph];const n=C[(e.cyc++)%C.length];if(n==='charge'&&dist<26)return 'tail';return n;};
 const S0=e.state;
 if(S0==='stalk'){if(!e.tp||e.st===0||Math.hypot(e.tp[0]-e.x,e.tp[1]-e.z)<10){const a=ang+PI+(Math.random()-.5)*1.6,r=50+Math.random()*25;e.tp=inA(p.x+Math.sin(a)*r,p.z+Math.cos(a)*r,10);}
  const ta=Math.atan2(e.tp[0]-e.x,e.tp[1]-e.z);turn(ta,3.2*sp);const ok=mv(Math.sin(I.ry)*58*sp,Math.cos(I.ry)*58*sp);if(!ok)e.tp=null;want.spd=1;want.look=clamp(wrapA(ang-I.ry),-1,1);
  if(dist<28&&Math.abs(wrapA(ang-I.ry))>2.1&&e.st>.4){go('tail');}else if(e.st>(e.wt||1.3)){e.wt=1+Math.random()*.8;go(pickNext());}}
 else if(S0==='charge'){// Glacier Rush: paw the ground and lock on (a line of marks shows the path), then a charge that leaves erupting ice spikes; in phases 2-3 it skids, wheels round and charges again
  const W=e.ck?.55:.95,N=ph;
  if(e.st<W){if(e.st<W*.6){turn(ang,(e.ck?7:4)*sp);e.cd=I.ry;}want.rear=.3+.12*Math.sin(e.st*14);want.jaw=.6;want.spd=0;
   if(!e.fired){e.fired=1;sfx('roar');if(!e.ck)toast('Glacier Rush! Get off the marked line, or lure it into a pillar!',1.5);}
   if(e.st>=W*.6&&e.fired===1){e.fired=2;for(let j=1;j<=9;j++){const [x,z]=inA(e.x+Math.sin(e.cd)*j*20,e.z+Math.cos(e.cd)*j*20,4);G.fxs.push({id:'imark',x,y:groundAt(x,z,fl+20)+.4,z,ry:j,t:0,life:W*.4+.35,s:.42});}tone(900,0,.12,'square',.03,.3);}
   if(Math.random()<d*24){const fx=e.x+Math.sin(I.ry)*16+Math.cos(I.ry)*6,fz=e.z+Math.cos(I.ry)*16-Math.sin(I.ry)*6;burst(fx,e.gy+1,fz,[.95,.97,1],3,40,1.3,80);}}
  else if(e.st<W+1.25){I.ry=e.cd+clamp(wrapA(ang-e.cd),-.2,.2)*Math.min(1,(e.st-W));want.spd=1.9;want.jaw=.4;const ok=mv(Math.sin(I.ry)*175*sp,Math.cos(I.ry)*175*sp);
   if(G.pt.length<230)G.pt.push({x:e.x+(Math.random()-.5)*20,y:e.gy+1,z:e.z+(Math.random()-.5)*20,vx:0,vy:20,vz:0,life:.5,max:.5,c:[1,1,1],s:1.8,g:20});
   e.tr=(e.tr||0)-d;if(e.tr<=0&&e.state==='charge'){e.tr=.085;const bx=e.x-Math.sin(I.ry)*20,bz=e.z-Math.cos(I.ry)*20;rimeSpike(bx,bz,.3);}
   if(!ok&&e.state==='charge'){shake(1.4);G.hitstop=.05;burst(e.x+Math.sin(I.ry)*16,e.gy+3,e.z+Math.cos(I.ry)*16,[.9,.95,1],26,70,1.8,60);rimeWave(e.x+Math.sin(I.ry)*16,e.z+Math.cos(I.ry)*16,55,.45);
    if(e.ck+1<N){e.ck++;e.st=0;e.fired=0;}else go('stalk');}}
  else{if(e.ck+1<N){e.ck++;e.st=0;e.fired=0;}else go('stalk');}}
 else if(S0==='breath'){// Frost Breath: a deep inhale draws the snow in, then a sweeping cone that freezes the floor; from phase 2 the frozen line bursts into ice spikes
  const T=ph>=3?2.6:2.2,IN=.85;
  if(e.st<IN){turn(ang,3);want.br=.15;want.inh=1;want.rear=.2;e.ba=ang;e.bs=Math.random()<.5?1:-1;e.bl=[];const hx2=e.x+Math.sin(I.ry)*30,hz2=e.z+Math.cos(I.ry)*30,hy=e.y+26;
   for(let i=0;i<3&&G.pt.length<228;i++){const a=Math.random()*6.283,r=22+Math.random()*18,x0=hx2+Math.cos(a)*r,y0=hy+(Math.random()-.4)*20,z0=hz2+Math.sin(a)*r;G.pt.push({x:x0,y:y0,z:z0,vx:(hx2-x0)/.35,vy:(hy-y0)/.35,vz:(hz2-z0)/.35,life:.35,max:.35,c:[.75,.95,1],s:1.3,g:0});}
   if(!e.fired){e.fired=1;tone(140,0,.85,'sawtooth',.04,2.2);tone(70,.1,.7,'triangle',.05,1.4);}}
  else if(e.st<IN+T){const q=(e.st-IN)/T,a=e.ba+(ph>=3?Math.sin(q*PI*2)*1.1:e.bs*(q*2-1)*1.05);turn(a,2.2);want.br=1;want.look=clamp(wrapA(a-I.ry),-1,1);want.jaw=1;
   const hx2=e.x+Math.sin(I.ry)*32,hz2=e.z+Math.cos(I.ry)*32,hy=e.y+24;if(e.fired===1){e.fired=2;shake(1);sfx('roar');}
   G.fxs.push({id:'fbreath',x:hx2,y:hy,z:hz2,ry:a,t:0,life:.04,s:1.9+Math.random()*.15});
   for(let i=0;i<4&&G.pt.length<236;i++){const sp2=110+Math.random()*60,aa=a+(Math.random()-.5)*.38;G.pt.push({x:hx2,y:hy,z:hz2,vx:Math.sin(aa)*sp2,vy:-26-Math.random()*20,vz:Math.cos(aa)*sp2,life:.9,max:.9,c:Math.random()<.5?[.8,.95,1]:[1,1,1],c2:[.6,.85,1],s:2.6,g:-6});}
   e.fz=(e.fz||0)-d;if(e.fz<=0){e.fz=.1;for(let r=18;r<=104;r+=8){const jj=(Math.random()-.5)*r*.35;rimeFreeze(hx2+Math.sin(a)*r+Math.cos(a)*jj,hz2+Math.cos(a)*r-Math.sin(a)*jj);}e.bl.push([hx2+Math.sin(a)*70,hz2+Math.cos(a)*70]);}
   const pd=Math.hypot(p.x-hx2,p.z-hz2),pa=Math.atan2(p.x-hx2,p.z-hz2);if(pd<108&&Math.abs(wrapA(pa-a))<.26&&p.roll<=0&&p.inv<=0&&!rimeBlocked(hx2,hz2,p.y+6,p.x,p.z)){coldAdd(.25);hurt(1,hx2,hz2);}}
  else{if(!e.n){e.n=1;if(ph>=2){(e.bl||[]).forEach((b,i)=>{if(i%2===0)rimeSpike(b[0],b[1],.15+i*.04);});toast('The frozen breath shatters into ice spikes!',1.2);}}
   want.jaw=.2;if(Math.random()<d*10)G.pt.push({x:e.x+Math.sin(I.ry)*36,y:e.y+28,z:e.z+Math.cos(I.ry)*36,vx:0,vy:14,vz:0,life:.6,max:.6,c:[.85,.95,1],s:1.4,g:0});if(e.st>IN+T+.7)go('stalk');}}
 else if(S0==='stomp'){// Glacier Quake: rear up and slam; frost waves roll out (jump them) and spike lines tear across the arena
  if(e.st<.85){turn(ang,2);want.rear=Math.min(1,e.st/.65);want.jaw=.7;if(!e.fired){e.fired=1;sfx('roar');if(!e.tipw){e.tipw=1;toast('Glacier Quake! Jump over the frost waves!',1.6);}}if(Math.random()<d*12)burst(e.x,e.gy+1,e.z,[1,1,1],2,30,1,60);}
  else if(!e.n){e.n=1;want.rear=0;I.impT=0;shake(2.8);G.hitstop=.08;sfx('thud');const fx=e.x+Math.sin(I.ry)*14,fz=e.z+Math.cos(I.ry)*14;burst(fx,e.gy+2,fz,[.9,.95,1],44,95,2.2,90);G.fxs.push({id:'fcrack',x:fx,y:e.gy+.3,z:fz,ry:Math.random()*6,t:0,life:3,s:2.4});
   if(Math.hypot(p.x-fx,p.z-fz)<30&&p.y<e.gy+7&&p.roll<=0)hurt(1,fx,fz);for(let k=0;k<ph;k++)G.later.push({t:k*.55,f:()=>{rimeWave(fx,fz,62,.95);tone(120,0,.3,'triangle',.05,.6);}});
   const L=ph>=3?7:ph>=2?6:4;for(let k=0;k<L;k++){const a=I.ry+k/L*6.283+.2;for(let j=2;j<=9;j++){const [x,z]=inA(fx+Math.sin(a)*j*10,fz+Math.cos(a)*j*10,4);rimeSpike(x,z,.25+j*.08);}}}
  else if(e.st>1.9)go('stalk');else want.rear=0;}
 else if(S0==='tail'){// Tail Mace: coils away (a ring marks its reach), whips a full circle of frost, then slams the mace down behind it
  const WU=.5,T=.75;if(!e.fired){e.fired=1;e.ta0=I.ry;tone(200,0,.5,'sawtooth',.04,.4);G.fxs.push({id:'imark',x:e.x,y:e.gy+.4,z:e.z,ry:0,t:0,life:WU+.1,s:3.4});}
  if(e.st<WU){const k=ease(e.st/WU);I.ry=e.ta0-.7*k;want.ty=-1.1*k;want.rear=.15*k;}
  else{const q=Math.min(1,(e.st-WU)/T);I.ry=e.ta0-.7+ease(q)*(6.283+.7);want.ty=Math.sin(q*PI)*1.3;want.rear=0;
   if(q<1)G.fxs.push({id:'farc',x:e.x,y:e.gy+5,z:e.z,ry:I.ry+PI-.6,t:0,life:.05,s:3.1});
   if(q>.1&&q<.95&&!e.n&&dist<52&&p.y<e.gy+7&&p.roll<=0){e.n=1;hurt(1,e.x,e.z);const L=dist||1;p.vx+=dxp/L*260;p.vz+=dzp/L*260;}
   if(q>=1&&!e.m2){e.m2=1;const a=I.ry+PI,mx=e.x+Math.sin(a)*46,mz=e.z+Math.cos(a)*46;shake(1.8);G.hitstop=.05;sfx('thud');burst(mx,e.gy+2,mz,[.9,.95,1],30,80,2,90);rimeWave(mx,mz,58,.55);for(let k=0;k<6;k++){const b=k/6*6.283;rimeSpike(mx+Math.sin(b)*13,mz+Math.cos(b)*13,.1);}}}
  if(e.st>WU+T+.5){e.m2=0;go('stalk');}}
 else if(S0==='gust'){// Blizzard Wings: rears up; every wingbeat blasts you back and hurls ice shards; icicles rain on the way
  const T=3.4;turn(ang,2);want.wo=1;want.rear=.45;flapS=7;e.alt=ap(e.alt,6,3);
  if(e.st<T){G.rimeBliz=Math.atan2(p.x-e.x,p.z-e.z)||.001;const L=dist||1;if(p.roll<=0){p.vx+=dxp/L*80*d;p.vz+=dzp/L*80*d;}coldAdd(d*.05);if(!e.fired){e.fired=1;e.gp=.3;toast('Blizzard Wings! Brace, dodge the shards and hide from the wind!',1.6);}
   e.gp-=d;if(e.gp<=0){e.gp=ph>=3?.7:.85;if(p.roll<=0){p.vx+=dxp/L*150;p.vz+=dzp/L*150;}G.fxs.push({id:'ring',x:e.x,y:e.gy+8,z:e.z,ry:0,t:0,life:.45,s:2.2,grow:5});shake(.7);tone(90,0,.35,'triangle',.05,.5);
    const n=ph+2;for(let i=0;i<n;i++){const aa=ang+(i-(n-1)/2)*.22;G.orbs.push({x:e.x+Math.sin(aa)*24,y:p.y+7,z:e.z+Math.cos(aa)*24,vx:Math.sin(aa)*95,vz:Math.cos(aa)*95,life:1.6,m:'snowball',cold:.15});}}
   e.ic=(e.ic||0)-d;if(e.ic<=0){e.ic=.7;dropHaz('ice',1+ph,p.x+p.vx*.5,p.z+p.vz*.5,1,[8,30]);}
   if(G.pt.length<232)for(let i=0;i<3;i++){const a=I.ry+(Math.random()-.5)*1.4;G.pt.push({x:e.x+Math.sin(a)*20,y:e.gy+4+Math.random()*24,z:e.z+Math.cos(a)*20,vx:Math.sin(a)*180,vy:(Math.random()-.5)*10,vz:Math.cos(a)*180,life:.8,max:.8,c:[1,1,1],s:1.5,g:0});}}
  else{G.rimeBliz=0;want.rear=0;e.alt=ap(e.alt,0,5);if(e.st>T+.5){e.alt=0;go('stalk');}}}
 else if(S0==='roar'){// Avalanche Roar (phases 2-3): head thrown back, the summit shakes, spiral arms of icicles sweep out from the dragon and a frost wave rolls after them
  const T=2.4;turn(ang,1.5);want.rear=e.st<.4?e.st/.4*.7:.7;want.jaw=1;
  if(!e.fired&&e.st>.35){e.fired=1;sfx('roar');tone(60,0,1.6,'sawtooth',.05,1);shake(2.5);toast('Avalanche Roar! Find the gaps between the falling icicles!',1.6);const b0=Math.random()*6.283,arms=ph>=3?4:3;
   for(let k=0;k<16;k++)for(let m=0;m<arms;m++){const a=b0+m*6.283/arms+k*.21,r=16+k*7.5,[x,z]=inA(e.x+Math.sin(a)*r,e.z+Math.cos(a)*r,6),y=groundAt(x,z,fl+20);if(y>-900)G.haz.push({k:'ice',x,z,y,t:-k*.075,T:1});}
   G.later.push({t:.9,f:()=>{rimeWave(e.x,e.z,58,1.1);}});}
  if(e.fired&&G.pt.length<226&&Math.random()<d*30){const a=Math.random()*6.283,r=Math.random()*R;G.pt.push({x:cx+Math.sin(a)*r,y:fl+60,z:cz+Math.cos(a)*r,vx:0,vy:-70,vz:0,life:.9,max:.9,c:[1,1,1],s:1.4,g:0});}
  if(e.st>T){want.rear=0;go('stalk');}}
 else if(S0==='takeoff'){want.wo=1;flapS=10;want.fly=Math.min(1,e.st*1.5);const q=Math.min(1,e.st/1.1);e.alt=56*ease(q);if(!e.fired){e.fired=1;sfx('roar');burst(e.x,e.gy+1,e.z,[1,1,1],40,100,2,30);G.fxs.push({id:'ring',x:e.x,y:e.gy+.5,z:e.z,ry:0,t:0,life:.6,s:2,grow:4});}if(e.st>1.15){e.fa=Math.atan2(e.x-cx,e.z-cz);e.n=0;go('fly');}}
 else if(S0==='fly'){// circles the summit and lobs frost bombs where you are heading
  want.fly=1;want.wo=1;flapS=7;e.fa+=d*1.15*sp;const r=R*.78,tx=cx+Math.sin(e.fa)*r,tz=cz+Math.cos(e.fa)*r;const ta=Math.atan2(tx-e.x,tz-e.z);turn(ta,3);mv(Math.sin(I.ry)*130*sp,Math.cos(I.ry)*130*sp);e.alt=ap(e.alt,52,2);want.look=clamp(wrapA(ang-I.ry),-1,1);
  e.bb=(e.bb??.6)-d;if(e.bb<=0){e.bb=[0,1.25,1,.8][ph];const [x,z]=inA(p.x+p.vx*.9,p.z+p.vz*.9,6),y=groundAt(x,z,fl+20);if(y>-900){G.haz.push({k:'fbomb',x,z,y,t:0,T:1.05,sx:e.x+Math.sin(I.ry)*30,sy:e.y+22,sz:e.z+Math.cos(I.ry)*30});want.jaw=1;tone(300,0,.25,'sawtooth',.04,.4);}}
  e.ic=(e.ic||0)-d;if(ph>=3&&e.ic<=0){e.ic=1.1;dropHaz('ice',2,p.x+p.vx*.5,p.z+p.vz*.5,1,[10,26]);}
  if(e.st>(ph>=3?2.2:2.8)){e.passes=(e.passes||0)+1;if(e.airHits>=12){go('crash');}else if(e.passes%2===1){const a=Math.atan2(p.x-cx,p.z-cz)+PI;e.sx=cx+Math.sin(a)*R*.9;e.sz=cz+Math.cos(a)*R*.9;e.x=ap(e.x,e.sx,1);e.z=ap(e.z,e.sz,1);e.sd=Math.atan2(p.x-e.x,p.z-e.z);e.k=0;go('strafe');}else go('swoop');}}
 else if(S0==='strafe'){// marks its line, hovers a beat, then rakes the ground with breath; the frozen line erupts behind it
  want.fly=1;want.wo=1;want.jaw=1;turn(e.sd,2.5);e.alt=ap(e.alt,34,2);
  if(!e.fired){e.fired=1;toast('Strafing run! Get off the marked line!',1.3);tone(160,0,1.2,'sawtooth',.04,.8);for(let j=1;j<=12;j++){const [x,z]=inA(e.x+Math.sin(e.sd)*j*22,e.z+Math.cos(e.sd)*j*22,4);G.fxs.push({id:'imark',x,y:groundAt(x,z,fl+20)+.4,z,ry:j,t:0,life:.75+j*.05,s:.55});}}
  if(e.st<.6){flapS=9;want.br=.3;}
  else{flapS=5;want.br=1;mv(Math.sin(I.ry)*150*sp,Math.cos(I.ry)*150*sp);
   const hx2=e.x+Math.sin(I.ry)*28,hz2=e.z+Math.cos(I.ry)*28,gx=hx2+Math.sin(I.ry)*14,gz=hz2+Math.cos(I.ry)*14;for(let i=0;i<4&&G.pt.length<236;i++)G.pt.push({x:hx2,y:e.y+20,z:hz2,vx:Math.sin(I.ry)*60+(Math.random()-.5)*30,vy:-110,vz:Math.cos(I.ry)*60+(Math.random()-.5)*30,life:.6,max:.6,c:Math.random()<.5?[.8,.95,1]:[1,1,1],s:2.4,g:0});
   e.fz=(e.fz||0)-d;if(e.fz<=0){e.fz=.08;for(const o of [-8,0,8])rimeFreeze(gx+Math.cos(I.ry)*o,gz-Math.sin(I.ry)*o);}
   e.tr=(e.tr||0)-d;if(ph>=2&&e.tr<=0){e.tr=.12;rimeSpike(gx,gz,.7);}
   if(Math.hypot(p.x-gx,p.z-gz)<13&&p.roll<=0&&p.inv<=0){coldAdd(.25);hurt(1,gx,gz);}
   if(e.st>1.2&&Math.hypot(e.x-cx,e.z-cz)>R*.86){e.k++;if(e.k>=(ph>=3?2:1)||e.airHits>=12){go(e.airHits>=12?'crash':'land');}else{e.sd=Math.atan2(p.x-e.x,p.z-e.z);e.st=0;e.fired=0;}}}}
 else if(S0==='swoop'){// marks you, folds its wings and dives claws first; the impact throws out spikes and a frost wave
  want.fly=1;want.wo=e.st<.5?1:.35;flapS=e.st<.5?9:2;if(!e.fired){e.fired=1;e.sw=[p.x,p.z];tone(400,0,.6,'sawtooth',.04,.3);G.fxs.push({id:'imark',x:p.x,y:groundAt(p.x,p.z,p.y+8)+.4,z:p.z,ry:0,t:0,life:1.2,s:1.3});}
  const ta=Math.atan2(e.sw[0]-e.x,e.sw[1]-e.z),dd=Math.hypot(e.sw[0]-e.x,e.sw[1]-e.z);turn(ta,4);if(e.st>.35)mv(Math.sin(I.ry)*180*sp,Math.cos(I.ry)*180*sp);e.alt=ap(e.alt,e.st<.35?62:dd<40?3:24,3);want.jaw=.8;
  if(e.alt<14&&dist<e.r+6&&p.roll<=0)hurt(2,e.x,e.z);
  if((dd<14&&e.alt<10)||e.st>1.8){I.impT=0;shake(2.2);G.hitstop=.06;sfx('thud');burst(e.x,e.gy+1,e.z,[.9,.95,1],40,100,2.2,70);G.fxs.push({id:'fcrack',x:e.x,y:e.gy+.3,z:e.z,ry:Math.random()*6,t:0,life:3,s:2.2});rimeWave(e.x,e.z,60,.7);for(let k=0;k<8;k++){const b=k/8*6.283;rimeSpike(e.x+Math.sin(b)*22,e.z+Math.cos(b)*22,.15);}go(Math.random()<.5?'land':'takeoff');}}
 else if(S0==='land'){want.wo=1;flapS=6;want.fly=1-Math.min(1,e.st);if(!e.lt||e.st===0){const a=ang+PI+(Math.random()-.5);e.lt=inA(p.x+Math.sin(a)*40,p.z+Math.cos(a)*40,12);}const ta=Math.atan2(e.lt[0]-e.x,e.lt[1]-e.z),dd=Math.hypot(e.lt[0]-e.x,e.lt[1]-e.z);turn(ta,3);if(dd>3)mv(Math.sin(ta)*Math.min(120,dd*2.5),Math.cos(ta)*Math.min(120,dd*2.5));e.alt=ap(e.alt,0,2.6);
  if(e.alt<2&&!e.n){e.n=1;e.alt=0;e.lt=null;I.impT=0;shake(2.6);G.hitstop=.07;sfx('thud');burst(e.x,e.gy+1,e.z,[.9,.95,1],50,110,2.4,70);G.fxs.push({id:'fcrack',x:e.x,y:e.gy+.3,z:e.z,ry:Math.random()*6,t:0,life:3,s:2.6});rimeWave(e.x,e.z,60,.8);
   if(dist<30&&p.y<e.gy+7&&p.roll<=0)hurt(1,e.x,e.z);if(ph>=3)for(let k=0;k<10;k++){const a=k/10*6.283;const [x,z]=inA(e.x+Math.sin(a)*42,e.z+Math.cos(a)*42,4);rimeSpike(x,z,.2);}}
  if(e.n&&e.st>.4)go('stalk');if(e.st>3){e.alt=0;go('stalk');}}
 else if(S0==='crash'){want.fly=0;want.wo=.4;flapS=14;e.alt=Math.max(0,e.alt-d*90);I.ry+=d*4;if(!e.fired){e.fired=1;toast('Your hits ground Rimefang! It crashes down! Attack!',2);sfx('roar');}if(e.alt<=0){e.airHits=0;shake(3);G.hitstop=.08;sfx('thud');burst(e.x,e.gy+1,e.z,[.9,.95,1],60,110,2.6,60);G.fxs.push({id:'ring',x:e.x,y:e.gy+.5,z:e.z,ry:0,t:0,life:.8,s:2.4,grow:4});e.dz=3.2;go('dazed');}}
 else if(S0==='dazed'){want.dz=1;want.jaw=.3;if(Math.random()<d*6)G.pt.push({x:e.x+Math.sin(I.ry)*30+(Math.random()-.5)*8,y:e.gy+20,z:e.z+Math.cos(I.ry)*30+(Math.random()-.5)*8,vx:0,vy:10,vz:0,life:.6,max:.6,c:[1,.95,.5],s:1.2,g:0});if(e.st>(e.dz||2.5)){sfx('roar');shake(1);e.airHits=0;go('takeoff'===e.next?'takeoff':'stalk');}}
 if(!['takeoff','fly','strafe','swoop','land','crash','gust'].includes(e.state))e.alt=ap(e.alt,0,6);
 if(e.state!=='gust'&&G.rimeBliz)G.rimeBliz=0;if(e.state!=='tail')e.m2=0;
 // pose and position
 const gy=groundAt(e.x,e.z,fl+30);e.gy=gy>-900?Math.max(gy,fl):fl;e.y=e.gy+e.alt;Object.assign(I,{x:e.x,y:e.y,z:e.z});
 I.spd=ap(I.spd||0,want.spd,6);I.walk=(I.walk||0)+d*(4.5+2.5*(I.spd||0))*(I.spd>.05?1:0);I.fly=ap(I.fly||0,want.fly,3);I.wingOpen=ap(I.wingOpen||0,want.wo,4);I.flap=(I.flap||0)+d*(flapS||(I.fly>.5?7:0));
 I.rear=ap(I.rear||0,want.rear,8);I.inh=ap(I.inh||0,want.inh,7);I.impT=(I.impT??9)+d;I.breath=ap(I.breath||0,want.br,6);I.jaw=ap(I.jaw||0,want.jaw,8);I.look=ap(I.look||0,want.look,4);I.tailYaw=ap(I.tailYaw||0,want.ty,6);I.dazed=ap(I.dazed||0,want.dz,4);
 // the body shoves you aside; charges and swoops hurt
 if(e.alt<14&&dist<e.r+4&&Math.abs(p.y-e.y)<22){const L=dist||1;p.vx+=dxp/L*260*d;p.vz+=dzp/L*260*d;if(e.state==='charge'&&e.st>.75&&p.roll<=0)hurt(2,e.x,e.z);}
 if(e.alt>20&&G.pt.length<220&&Math.random()<d*8){const sx2=e.x+(Math.random()-.5)*30,sz2=e.z+(Math.random()-.5)*30;G.pt.push({x:sx2,y:e.gy+1,z:sz2,vx:(Math.random()-.5)*40,vy:6,vz:(Math.random()-.5)*40,life:.6,max:.6,c:[1,1,1],s:1.2,g:0});}}
// ===== Frostbite Peaks: freezing cold, blizzards and cracking lake ice =====
function coldAdd(v){const F=G.frost;if(!F||(G.gs&&G.gs.rime))return;F.cold=Math.min(1,F.cold+v);}
function frostStep(d){const p=G.p,F=G.frost;if(G.state!=='play')return;const bx=Math.floor(p.x/BS),bz=Math.floor(p.z/BS),C=CELL[clamp(bz,0,LL-1)*LW+clamp(bx,0,LW-1)],kind=C&&C.s?C.s.kind:'',town=kind==='town'&&C.d<=C.s.r+3,boss=!!G.lockC||!!(G.fr&&(G.fr.cave||G.fr.hall||G.ride));
 // blizzards come and go (never in the village or during the boss fight, where Rimefang makes its own)
 F.bt-=d;if(F.phase==='calm'&&F.bt<=0){F.phase='warn';F.bt=2.4;F.wa=Math.random()*6.283;if(!town&&!boss){toast(F.tip?'A blizzard is coming!':'The sky turns white: a blizzard is coming! Hide behind rocks or stay by a fire.',2.6);F.tip=1;tone(300,0,1.6,'sawtooth',.025,.4);}}
 else if(F.phase==='warn'&&F.bt<=0){F.phase='bliz';F.bt=7+Math.random()*3;}else if(F.phase==='bliz'&&F.bt<=0){F.phase='calm';F.bt=18+Math.random()*12;}
 if(G.rimeBliz){F.wa=G.rimeBliz;}const on=F.phase==='bliz'&&!town&&!boss||!!G.rimeBliz,wx=Math.sin(F.wa),wz=Math.cos(F.wa);F.k+=((on?1:F.phase==='warn'&&!town&&!boss?.25:0)-F.k)*Math.min(1,d*1.4);
 let shelter=false;if(on)for(let r=1;r<=3&&!shelter;r++)for(const h of [3,8])if(solidAt(p.x-wx*r*BS,p.y+h,p.z-wz*r*BS))shelter=true;F.shel=shelter;
 if(on&&!shelter&&p.roll<=0&&!p.swim&&!(G.gs&&G.gs.sunscorch)){p.vx+=wx*95*d;p.vz+=wz*95*d;}
 if(F.k>.05){const T=cam.tgt;for(let i=0;i<Math.round(F.k*6)&&G.pt.length<232;i++)G.pt.push({x:T[0]-wx*90+(Math.random()-.5)*160,y:T[1]+Math.random()*40-6,z:T[2]-wz*90+(Math.random()-.5)*160,vx:wx*150,vy:-12,vz:wz*150,life:1.1,max:1.1,c:[1,1,1],s:1.1,g:0});}
 // warmth: braziers, lit beacons and the village; the cold grows everywhere else, faster in blizzards and icy water
 let warm=town;if(!warm)for(const w of G.warm)if(Math.abs(w[0]-p.x)<24&&Math.abs(w[1]-p.z)<24&&Math.hypot(w[0]-p.x,w[1]-p.z)<19&&Math.abs(w[2]-p.y)<16){warm=true;break;}
 if(!warm&&G.lf)for(const b of G.lf.beacons||[])if(b.lit&&Math.hypot(b.x-p.x,b.z-p.z)<34){warm=true;break;}
 const rime=G.gs&&G.gs.rime;if(warm){F.cold=Math.max(0,F.cold-d*.4);if(F.cold>.02&&G.pt.length<220&&Math.random()<d*10)G.pt.push({x:p.x+(Math.random()-.5)*5,y:p.y+4+Math.random()*6,z:p.z+(Math.random()-.5)*5,vx:0,vy:12,vz:0,life:.6,max:.6,c:[1,.75,.45],s:.8,g:0});}
 else if(!rime)F.cold=Math.min(1,F.cold+d*(p.swim?.16:on&&!shelter?.05:.011));F.warm=warm;
 if(F.cold>=1&&!rime){F.ft-=d;if(F.ft<=0){F.ft=3.2;if(p.inv<=0){p.hp-=1;hudHearts();shake(.5);burst(p.x,p.y+7,p.z,[.75,.9,1],14,40,1.3);tone(300,0,.3,'square',.05,.5);if(p.hp<=0){G.falls++;toast('Frozen solid! Back to the last checkpoint.',3);if(LF&&G.lf)LF.dropGems();respawn();}else toast('You are freezing! Find a fire!',1.8);}}}else F.ft=Math.min(F.ft,2);
 if(F.cold>.5&&G.pt.length<220&&Math.random()<d*6)G.pt.push({x:p.x+(Math.random()-.5)*4,y:p.y+9,z:p.z+(Math.random()-.5)*4,vx:0,vy:4,vz:0,life:.8,max:.8,c:[.9,.97,1],s:.7,g:0});
 // thin lake ice cracks under you if you stand still and breaks after a moment; it freezes over again later
 const by=Math.floor((p.y-.5)/BS),key=bx+','+by+','+bz,under=p.ground?gget(bx,by,bz):0;
 for(const k in F.crk){if(k!==key||under!==37){F.crk[k]-=d*.6;if(F.crk[k]<=0)delete F.crk[k];}}
 if(under===37){const c=F.crk[key]=(F.crk[key]||0)+d,prev=c-d;if(prev<.35&&c>=.35){G.fxs.push({id:'crack',x:bx*BS+3,y:by*BS+6.2,z:bz*BS+3,ry:Math.random()*6,t:0,life:1.2,s:.5});tone(2600,0,.08,'square',.03,.5);if(!G.tipCrack){G.tipCrack=1;toast('The ice is cracking! Keep moving!',1.8);}}
  if(prev<.8&&c>=.8){G.fxs.push({id:'crack',x:bx*BS+3,y:by*BS+6.2,z:bz*BS+3,ry:Math.random()*6,t:0,life:1,s:.75});tone(1900,0,.1,'square',.04,.5);shake(.15);}
  if(c>=1.25){delete F.crk[key];gset(bx,by,bz,9);F.broken.push({x:bx,y:by,z:bz,t:10});LF.dirty=1;rebuildAt(bx,bz,bx,bz);burst(bx*BS+3,by*BS+5,bz*BS+3,[.75,.9,1],22,50,1.5,90);sfx('thud');p.ground=false;}}
 for(const b of F.broken){b.t-=d;if(b.t<=0&&!(bx===b.x&&bz===b.z)){gset(b.x,b.y,b.z,37);rebuildAt(b.x,b.z,b.x,b.z);b.done=1;burst(b.x*BS+3,b.y*BS+6,b.z*BS+3,[.9,.97,1],8,20,1,40);}}F.broken=F.broken.filter(b=>!b.done);
 if(p.swim&&!F.tipW){F.tipW=1;toast('Icy water! Get out fast, it freezes you!',1.8);}
 $('coldf').style.width=Math.round(F.cold*100)+'%';$('coldw').classList.toggle('hot',F.cold>.8);$('coldw').classList.toggle('warm',!!warm);$('frostfx').style.opacity=Math.max(0,(F.cold-.35)/.65)*.95;$('blizfx').style.opacity=F.k*(F.shel?.45:.8);}
function stepYeti(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const go=s2=>{e.state=s2;e.st=0;e.fired=0;I.t=0;},turn=k=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*k,d*k);};
 const near=dist<95&&Math.abs(p.y-e.y)<30&&!(G.lockC&&Math.hypot(e.x-G.lockC.x,e.z-G.lockC.z)>G.lockC.r);e.cool=(e.cool??1)-d;
 if(!e.state||e.state==='walk'){if(near){turn(4);if(dist<19&&e.cool<=0){go('slam');I.anim='Slam';}else if(dist>30&&dist<88&&e.cool<=0){go('throw');I.anim='Throw';}else if(dist>15){I.anim='Move';if(!eMove(e,Math.sin(I.ry)*13,Math.cos(I.ry)*13,d))I.anim='Idle';}else I.anim='Idle';}
  else{I.anim=e.wa!=null?'Move':'Idle';if(e.st>(e.wt||2.5)){e.st=0;e.wt=2+Math.random()*2;const hx2=e.home[0]-e.x,hz=e.home[1]-e.z;e.wa=Math.hypot(hx2,hz)>30?Math.atan2(hx2,hz):Math.random()<.5?null:Math.random()*6.283;}if(e.wa!=null){I.ry+=clamp(wrapA(e.wa-I.ry),-d*3,d*3);if(!eMove(e,Math.sin(I.ry)*8,Math.cos(I.ry)*8,d))e.wa=null;}}}
 else if(e.state==='throw'){I.anim='Throw';turn(3);if(e.st>=.66&&!e.fired){e.fired=1;const hx2=e.x+Math.sin(I.ry)*5,hz=e.z+Math.cos(I.ry)*5,tx=p.x+p.vx*.5,tz=p.z+p.vz*.5,L=Math.hypot(tx-hx2,tz-hz)||1;
   G.orbs.push({x:hx2,y:e.y+19,z:hz,vx:(tx-hx2)/L*62,vz:(tz-hz)/L*62,life:2.2,m:'snowball',big:1,cold:.22});tone(160,0,.25,'triangle',.05,.5);burst(hx2,e.y+19,hz,[1,1,1],6,25,1.1,40);}
  if(e.st>1.25){e.cool=2.4+Math.random()*1.6;go('walk');}}
 else if(e.state==='slam'){I.anim='Slam';turn(2);if(!e.fired){e.fired=1;tone(90,0,.5,'sawtooth',.05,.6);}
  if(e.st>=.68&&e.fired<2){e.fired=2;const cx=e.x+Math.sin(I.ry)*8,cz=e.z+Math.cos(I.ry)*8;shake(.9);sfx('thud');burst(cx,e.y+1,cz,[.9,.95,1],22,55,1.6,60);G.fxs.push({id:'ring',x:cx,y:e.y+.5,z:cz,ry:0,t:0,life:.45,s:.9,grow:2});
   if(Math.hypot(p.x-cx,p.z-cz)<15&&Math.abs(p.y-e.y)<9&&p.roll<=0){hurt(1,cx,cz);coldAdd(.12);}}
  if(e.st>1.35){e.cool=1.8+Math.random();go('walk');}}
 const g2=groundAt(e.x,e.z,e.y+3);if(g2>-900)e.y=g2;Object.assign(I,{x:e.x,y:e.y,z:e.z});
 if(dist<e.r+2.6&&p.y<e.y+e.eh&&p.y+10>e.y){if(!p.hk&&p.vy<0&&p.y>e.y+e.eh*.55){p.vy=58;p.jumps=1;p.cut=true;damage(e,3+(G.gs&&G.gs.gloop?2:0),0,0);burst(p.x,p.y,p.z,[1,1,1],6,30,1);}else if(p.roll<=0)hurt(1,e.x,e.z);}}
// invisible barriers hold enemies too: they never stand on, walk onto or fly over a fenced cell (bosses keep to their arenas instead)
// EMK = the spots on the playable area that Momo can stand on (from LF.fence): walking and flying foes live only there, never on walls, slopes or rims
function eBar(e,x,z,y){if(!FLO||!G.lvl||RUN.BOSS.includes(e.t))return false;const cx=Math.floor(x/BS),cz=Math.floor(z/BS);if(cx<0||cz<0||cx>=LW||cz>=LL)return true;const c=cz*LW+cx;if(FLO[c]&&y+1>FLO[c]*BS&&y<FHI[c]*BS)return true;return !!EMK&&!EMK[c*LH+Math.ceil(y/BS-.02)];}
// how much of the body would stick in a wall (0 = free)
function eClip(e,x,z,y){const r=Math.min(e.r,7)*.85+.6;let n=0;for(let k=0;k<8;k++){const a=k*PI/4;if(solidAt(x+Math.sin(a)*r,y+8,z+Math.cos(a)*r))n++;}return n;}
function eSafe(e){if(RUN.BOSS.includes(e.t)||!FLO)return true;const sx=Math.floor(e.x/BS),sz=Math.floor(e.z/BS),fl=(x,z,y)=>FLO[z*LW+x]&&y+1>FLO[z*LW+x]*BS&&y<FHI[z*LW+x]*BS;if(!eBar(e,e.x,e.z,e.y)&&!eClip(e,e.x,e.z,e.y))return true;let bs=1e9,bt=null;
 for(let r=0;r<=14&&!(bt&&r>bs+2);r++)for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dz))!==r)continue;const cx=sx+dx,cz=sz+dz;if(cx<0||cz<0||cx>=LW||cz>=LL)continue;const x=cx*BS+3,z=cz*BS+3;
  for(let Y=1;Y<LH;Y++){if(EMK&&!EMK[(cz*LW+cx)*LH+Y])continue;const y=EMK?groundAt(x,z,Y*BS+.5):groundAt(x,z,LH*BS);if(y<=0||fl(cx,cz,y)||waterTop(x,z)!=null||eBar(e,x,z,y))continue;const q=Math.hypot(dx,dz)+Math.abs(y-e.y)/BS*.3+eClip(e,x,z,y)*3;if(q<bs){bs=q;bt=[x,y,z];}if(!EMK)break;}}
 if(!bt)return false;const [x,y,z]=bt;e.x=x;e.z=z;e.y=y;e.home=[x,z];if(e.I)Object.assign(e.I,{x,y,z});return true;}
function eMove(e,vx,vz,d,ns){const nx=e.x+vx*d,nz=e.z+vz*d,g=groundAt(nx,nz,e.y+8);if(g>-900&&Math.abs(g-e.y)<8&&!eBar(e,nx,nz,g)&&!(eClip(e,nx,nz,g)>eClip(e,e.x,e.z,e.y))&&!(G.lockC&&e.lock&&Math.hypot(nx-G.lockC.x,nz-G.lockC.z)>G.lockC.r-8)){e.x=nx;e.z=nz;e.y=g;return true;}
 // slide along the wall instead of sticking to it
 if(!ns&&(e.t==='wolf'||e.t==='yeti'||e.t==='fmage')){if(Math.abs(vx)>Math.abs(vz)*.4&&eMove(e,vx,0,d,1))return true;if(Math.abs(vz)>Math.abs(vx)*.4&&eMove(e,0,vz,d,1))return true;}return false;}
function stepShard(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const go=s2=>{e.state=s2;e.st=0;};const near=dist<48&&Math.abs(p.y-e.y)<20;
 if(!e.state||e.state==='walk'){I.s=.6;I.dig=0;if(near){I.anim='Move';I.ry=Math.atan2(dx,dz);if(dist>14)eMove(e,dx/dist*14,dz/dist*14,d);if(e.st>1)go('dig');}else{I.anim=e.wa!=null?'Move':'Idle';if(e.st>(e.wt||2)){e.st=0;e.wt=1.5+Math.random()*2;const hx2=e.home[0]-e.x,hz=e.home[1]-e.z;e.wa=Math.hypot(hx2,hz)>30?Math.atan2(hx2,hz):Math.random()*6.283;}if(e.wa!=null){I.ry=e.wa;if(!eMove(e,Math.sin(e.wa)*9,Math.cos(e.wa)*9,d))e.wa=null;}}}
 else if(e.state==='dig'){I.dig=Math.min(1,e.st/.5);I.anim='Move';if(Math.random()<d*30)G.pt.push({x:e.x+(Math.random()-.5)*6,y:e.y+1,z:e.z+(Math.random()-.5)*6,vx:(Math.random()-.5)*20,vy:20,vz:(Math.random()-.5)*20,life:.4,max:.4,c:[.45,.42,.7],s:1.2,g:80});if(e.st>.5)go('tunnel');}
 else if(e.state==='tunnel'){I.s=.6;I.dig=1;if(dist>1){eMove(e,dx/dist*44,dz/dist*44,d);I.ry=Math.atan2(dx,dz);}if(G.pt.length<215&&Math.random()<.7){const sd=Math.random()<.5?1:-1;G.pt.push({x:e.x+Math.cos(I.ry)*sd*4,y:e.y+1,z:e.z-Math.sin(I.ry)*sd*4,vx:Math.cos(I.ry)*sd*25,vy:25,vz:-Math.sin(I.ry)*sd*25,life:.4,max:.4,c:[.42,.38,.62],s:1.2,g:110});}if(G.pt.length<220&&Math.random()<.8)G.pt.push({x:e.x+(Math.random()-.5)*4,y:e.y+.5,z:e.z+(Math.random()-.5)*4,vx:0,vy:8,vz:0,life:.5,max:.5,c:Math.random()<.5?[.48,.9,1]:[.8,.66,1],s:1,g:0});if(dist<5||e.st>2.4){go('pop');G.fxs.push({id:'cmark',x:e.x,y:e.y+.3,z:e.z,ry:0,t:0,life:.5,s:.3,grow:.4});}}
 else if(e.state==='pop'){I.s=.6;I.dig=Math.max(0,1-e.st/.45);if(e.st>.45){I.s=.6;I.dig=0;I.ry=Math.atan2(dx,dz);burst(e.x,e.y+3,e.z,[.75,.85,1],12,40,1.2);if(dist<8&&Math.abs(p.y-e.y)<10)hurt(1,e.x,e.z);go('surf');}}
 else if(e.state==='surf'){I.anim='Idle';if(e.st>1.6)go('walk');}
 Object.assign(I,{x:e.x,y:e.y,z:e.z});}
function mbBanner(on,name){$('mbbn').textContent=name||'';$('mbb').classList.toggle('on',!!on);}
function stepShardback(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const go=s2=>{e.state=s2;e.st=0;e.fired=0;};const rage=e.hp<=e.max/2,sp=rage?1.3:1,g0=e.gy;
 if(e.state==='wait'){I.s=0;e.y=g0-30;if(Math.hypot(p.x-e.home[0],p.z-e.home[1])<7*BS&&Math.abs(p.y-g0)<14){go('intro');G.mini=e;e.lock=1;G.lockC={x:e.home[0],z:e.home[1],r:9.2*BS};mbBanner(true,'Prism Shardback');sfx('rumble');}Object.assign(I,{x:e.x,y:e.y,z:e.z});return;}
 if(e.state==='intro'){const t=e.st;if(t<1.7){shake(.45);if(t>.9){I.s=1;I.dig=1;e.y=g0;}if(Math.random()<d*30){const an=Math.random()*6.283,r=Math.random()*40;G.pt.push({x:e.x+Math.cos(an)*r,y:g0+1,z:e.z+Math.sin(an)*r,vx:0,vy:30+Math.random()*30,vz:0,life:.6,max:.6,c:Math.random()<.5?[.48,.9,1]:[1,.62,.91],s:1.3,g:90});}if(t>1&&!e.fired){e.fired=1;for(let k=0;k<7;k++){const an=k/7*6.283;G.fxs.push({id:'cspk',x:e.x+Math.cos(an)*34,y:g0,z:e.z+Math.sin(an)*34,ry:an,t:0,life:2.2,s:.9});}}}
  else if(t<2.3){I.s=1;const k=(t-1.7)/.6;e.y=g0;I.dig=(1-k)**2;I.ry=Math.atan2(dx,dz);if(e.fired<2){e.fired=2;burst(e.x,g0+4,e.z,[.75,.85,1],40,80,2);shake(1.6);}}
  else{e.y=g0;I.dig=0;I.rear=Math.sin(Math.min(1,(t-2.3)/.8)*PI);if(e.fired<3){e.fired=3;sfx('roar');G.fxs.push({id:'ring',x:e.x,y:g0+.5,z:e.z,ry:0,t:0,life:.6,s:1.5,grow:3});$('bossn').textContent='Prism Shardback';$('boss').classList.add('on');}if(t>3.2){I.rear=0;go('idle');setTimeout(()=>mbBanner(false),400);}}
  Object.assign(I,{x:e.x,y:e.y,z:e.z});return;}
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';
 if(rage&&!e.raged){e.raged=1;toast('The Shardback is enraged!',1.6);shake(1.2);burst(e.x,e.y+12,e.z,[1,.4,.85],30,60,1.6);}
 I.tint=rage?[1,.35,.85,.12+.08*Math.sin(G.time*8)]:null;I.s=1;
 if(e.state==='idle'){I.dig=0;I.ball=0;I.rear=0;I.tailspin=0;I.anim='Move';I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*4,d*4);I.spd=dist>24?1:.15;if(dist>24)eMove(e,dx/dist*16*sp,dz/dist*16*sp,d);if(e.st>(rage?.6:1)){const cyc=['fan','spikes','burrow','roll','spikes'];go(BK.pick(e,cyc));}}
 else if(e.state==='spikes'){I.anim='Idle';I.spd=0;if(e.st<.7){I.rear=Math.min(1,e.st/.5);I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*5,d*5);if(!e.fired){e.fired=1;tone(300,0,.5,'sawtooth',.04,1.5);}}
  else{if(e.fired<2){e.fired=2;I.rear=0;shake(1.2);sfx('thud');burst(e.x,e.y+2,e.z,[.75,.85,1],20,50,1.5);const base=Math.atan2(dx,dz),lines=rage?[-.45,0,.45]:[0];for(const off of lines){const a=base+off;for(let k=1;k<=8;k++){const x=e.x+Math.sin(a)*(10+k*9),z=e.z+Math.cos(a)*(10+k*9),[ax2,az2]=inArena(x,z,4),y=groundAt(ax2,az2,LH*BS);if(y>0)G.haz.push({k:'crys',x:ax2,z:az2,y,t:-k*.07,T:.35,up:1});}}}
   if(e.st>1.6)go('idle');}}
 else if(e.state==='fan'){I.anim='Idle';I.spd=0;I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*5,d*5);I.rear=Math.min(1,e.st/.5);const shots=rage?[.6,1,1.4]:[.6,1.1];for(let k=0;k<shots.length;k++)if(e.st>shots[k]&&e.fired<=k){e.fired=k+1;const n=7,base=Math.atan2(dx,dz)+(k%2?.08:0);for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.17;G.orbs.push({x:e.x+Math.sin(a)*10,y:e.y+10,z:e.z+Math.cos(a)*10,vx:Math.sin(a)*72,vz:Math.cos(a)*72,life:1.6,m:'shardp'});}burst(e.x,e.y+16,e.z,[1,.62,.91],10,30,1.2);tone(880,0,.08,'square',.03);}
  if(e.st>shots[shots.length-1]+.5)go('idle');}
 else if(e.state==='burrow'){if(e.st<.6){I.dig=e.st/.6;if(Math.random()<d*30)burst(e.x,e.y+1,e.z,[.45,.42,.7],1,30,1.4);}
  else if(e.st<.6+1.6/sp){I.s=1;I.dig=1;I.spd=0;e.lock=1;if(dist>2){eMove(e,dx/dist*60*sp,dz/dist*60*sp,d);I.ry=Math.atan2(dx,dz);}e.y=groundAt(e.x,e.z,e.y+20)>-900?groundAt(e.x,e.z,e.y+20):e.y;
   if(G.pt.length<215)for(let i=0;i<3;i++){const sd=i%2?1:-1,c2=Math.cos(I.ry),s2=Math.sin(I.ry),r=Math.random();G.pt.push({x:e.x+c2*sd*9-s2*(4+Math.random()*10),y:e.y+1,z:e.z-s2*sd*9-c2*(4+Math.random()*10),vx:c2*sd*(30+Math.random()*30),vy:30+Math.random()*35,vz:-s2*sd*(30+Math.random()*30),life:.55,max:.55,c:r<.55?[.42,.38,.62]:r<.8?[.48,.9,1]:[1,.62,.91],s:r<.55?1.6:1.1,g:120});}shake(.15);}
  else if(!e.fired){e.fired=1;e.tx=e.x;e.tz=e.z;G.fxs.push({id:'cmark',x:e.x,y:e.y+.3,z:e.z,ry:0,t:0,life:.7,s:.8,grow:.3});}
  else if(e.st<.6+1.6/sp+.7){I.s=1;I.dig=1;if(Math.random()<d*20)burst(e.x,e.y+2,e.z,[.48,.9,1],2,30,1.2);}
  else if(e.fired<2){e.fired=2;I.s=1;I.dig=0;shake(1.8);G.hitstop=.05;burst(e.x,e.y+6,e.z,[.75,.85,1],40,80,2);G.fxs.push({id:'cspk',x:e.x,y:e.y,z:e.z,ry:0,t:0,life:.9,s:1.2});for(let k=0;k<6;k++){const an=k/6*6.283;G.fxs.push({id:'cspk',x:e.x+Math.cos(an)*16,y:e.y,z:e.z+Math.sin(an)*16,ry:an,t:0,life:.8,s:.7});}if(Math.hypot(p.x-e.x,p.z-e.z)<18&&p.y-e.y<14&&p.roll<=0)hurt(1,e.x,e.z);}
  else if(e.st>.6+1.6/sp+1.4)go('idle');}
 else if(e.state==='roll'){I.spd=0;if(e.st<.5){I.ball=Math.min(1,e.st/.5);I.anim='Idle';e.rv=null;I.tailspin=0;}
  else{if(!e.rv){const a=Math.atan2(dx,dz);e.rv=[Math.sin(a)*95*sp,Math.cos(a)*95*sp];e.bn=0;tone(220,0,.3,'sawtooth',.04,.5);}I.ball=1;I.ry=Math.atan2(e.rv[0],e.rv[1]);I.rollA=(I.rollA||0)+Math.hypot(e.rv[0],e.rv[1])*d/10;const L=G.lockC,nx=e.x+e.rv[0]*d,nz=e.z+e.rv[1]*d;
   if(L&&Math.hypot(nx-L.x,nz-L.z)>L.r-10){const ax=(nx-L.x),az=(nz-L.z),al=Math.hypot(ax,az),ux=ax/al,uz=az/al,dt2=e.rv[0]*ux+e.rv[1]*uz;e.rv[0]-=2*dt2*ux;e.rv[1]-=2*dt2*uz;e.bn++;shake(.9);burst(nx,e.y+6,nz,[.75,.85,1],14,40,1.3);const a2=Math.atan2(p.x-e.x,p.z-e.z),sp2=Math.hypot(...e.rv);e.rv=[Math.sin(a2)*sp2,Math.cos(a2)*sp2];}
   else{e.x=nx;e.z=nz;const g=groundAt(e.x,e.z,e.y+10);if(g>-900)e.y=g;}
   if(G.pt.length<215){G.pt.push({x:e.x,y:e.y+3,z:e.z,vx:0,vy:6,vz:0,life:.3,max:.3,c:[1,.62,.91],s:1.3,g:0});G.pt.push({x:e.x+(Math.random()-.5)*14,y:e.y+.5,z:e.z+(Math.random()-.5)*14,vx:(Math.random()-.5)*20,vy:12,vz:(Math.random()-.5)*20,life:.5,max:.5,c:[.42,.38,.62],s:1.6,g:40});}
   if(dist<e.r+4&&p.y-e.y<14)hurt(1,e.x,e.z);if(e.bn>=(rage?3:2)||e.st>2.6){go('dizzy');}}}
 else if(e.state==='dizzy'){I.ball=Math.max(0,1-e.st/.45);I.spd=0;I.anim='Idle';if(Math.random()<d*12){const a=G.time*7;G.pt.push({x:e.x+Math.cos(a)*9,y:e.y+20,z:e.z+Math.sin(a)*9,vx:0,vy:2,vz:0,life:.4,max:.4,c:[1,.9,.3],s:1.3,g:0});}if(e.st>1.3)go('idle');}
 if(e.state!=='burrow'||e.st<.6)e.y=groundAt(e.x,e.z,e.y+8)>-900?groundAt(e.x,e.z,e.y+8):e.y;
 Object.assign(I,{x:e.x,y:e.y,z:e.z});}
// ===== Prismarch upgrade: living armour, Geode Gravity, Shard Tornado, lower-arena hazards, finale =====
const TARM=[0,[5,5,6],[5,5,6],[6,6,0]];
function titanArmor(e,dmg){if(!e.arm)return dmg;const alive=[0,1,2].filter(k=>e.arm[k]>0);if(!alive.length)return dmg;const p=G.p,lx=p.x-e.x,lz=p.z-e.z,side=lx*Math.cos(e.I.ry)-lz*Math.sin(e.I.ry);
 let k=alive.includes(side<0?0:1)?(side<0?0:1):alive.includes(2)?2:alive[0];e.arm[k]-=dmg;tone(1400+k*200,0,.06,'square',.03);
 const off=[[-16,34,0],[16,34,0],[0,24,16]][k],c=Math.cos(e.I.ry),sn2=Math.sin(e.I.ry),wx=e.x+off[0]*c+off[2]*sn2,wz=e.z-off[0]*sn2+off[2]*c,wy=e.I.y+off[1];burst(wx,wy,wz,[.85,.95,1],6,40,1.2,60);
 if(e.arm[k]<=0){e.arm[k]=0;shake(1.2);G.hitstop=.08;tone(300,0,.4,'square',.05,.4);burst(wx,wy,wz,[[.48,.9,1],[1,.42,.85],[1,.75,.4]][e.ph-1],40,80,2,90);for(let i=0;i<6;i++)G.orbs.push({x:wx,y:wy,z:wz,vx:(Math.random()-.5)*60,vz:(Math.random()-.5)*60,life:.6,m:'shardp',fake:1});
  const left=[0,1,2].filter(q=>e.arm[q]>0).length;toast(left?'Armour cracked! '+left+' plate'+(left>1?'s':'')+' left.':'The armour shatters! Prismarch is exposed!',1.8);}
 return dmg*.3;}
function tSpawnTornado(e,x,z){const sh=[];for(let k=0;k<30;k++)sh.push(G.insts[G.insts.push(mkInst(e.ph===3&&k%3===0?'cdeb':'tshard',x,e.floor,z,0,'Still',{s:1}))-1]);insts=G.insts;G.torn=G.torn||[];G.torn.push({x,z,t:0,life:e.ph===3?7:6,sp:e.ph===3?30:24,sh});}
function stepTornados(e,d){const p=G.p,fl=e.floor;for(const T of G.torn||[]){T.t+=d;const dx=p.x-T.x,dz=p.z-T.z,dd=Math.hypot(dx,dz)||1;const k=Math.min(1,T.t/.6)*(T.t>T.life-.5?0:1);T.x+=dx/dd*T.sp*k*d;T.z+=dz/dd*T.sp*k*d;[T.x,T.z]=inArena(T.x,T.z,6);
  const fade=T.t>T.life-.4?Math.max(0,(T.life-T.t)/.4):Math.min(1,T.t/.4);T.sh.forEach((I,j)=>{const arm=j%3,lv=j/3|0,h=lv*4.2,a=T.t*(8-lv*.25)+arm*2.094+lv*.5,r=3+lv*1.5+Math.sin(T.t*3+lv)*.8;Object.assign(I,{x:T.x+Math.cos(a)*r,y:fl+h,z:T.z+Math.sin(a)*r,ry:-a,s:fade*(.8+lv*.05)});});
  T.rT=(T.rT||0)-d;if(T.rT<=0){T.rT=.25;G.fxs.push({id:'ring',x:T.x,y:fl+.5,z:T.z,ry:0,t:0,life:.35,s:.45,grow:1.6});}
  if(G.pt.length<225)for(let i=0;i<3;i++){const lv=Math.random()*10,a=T.t*8+Math.random()*6.283,r=3+lv*1.5;G.pt.push({x:T.x+Math.cos(a)*r,y:fl+lv*4.2,z:T.z+Math.sin(a)*r,vx:-Math.sin(a)*r*7,vy:6,vz:Math.cos(a)*r*7,life:.35,max:.35,c:Math.random()<.5?[.85,.97,1]:[.6,.85,1],s:1,g:0});}
  if(G.pt.length<220)for(let i=0;i<2;i++){const a=Math.random()*6.283;G.pt.push({x:T.x+Math.cos(a)*6,y:fl+1,z:T.z+Math.sin(a)*6,vx:-Math.sin(a)*30,vy:20+Math.random()*25,vz:Math.cos(a)*30,life:.6,max:.6,c:e.ph===3?[1,.6,.3]:[.75,.85,1],s:1.1,g:-10});}
  if(dd<30&&dd>2){p.x-=dx/dd*7*d;p.z-=dz/dd*7*d;}if(dd<8&&p.y-fl<40&&p.roll<=0)hurt(1,T.x,T.z);
  if(AR&&AR.cpil)for(const pl of AR.cpil)if(pl.alive&&pl.up===(e.floor===AR.h*BS)&&Math.hypot(pl.x*BS-T.x,pl.z*BS-T.z)<9){pl.alive=false;for(const [x,y,z] of pl.cells)gset(x,y,z,0);rebuildAt(pl.x-2,pl.z-2,pl.x+2,pl.z+2);burst(pl.x*BS,fl+12,pl.z*BS,[.75,.85,1],30,60,1.8);shake(.8);}
  if(T.t>=T.life){T.done=1;burst(T.x,fl+20,T.z,[.8,.85,1],24,70,1.5);for(const I of T.sh)I.s=0;G.insts=G.insts.filter(q=>!T.sh.includes(q));insts=G.insts;}}
 if(G.torn)G.torn=G.torn.filter(T=>!T.done);}
function stepLowerArena(e,d){if(!e.low)return;const p=G.p,fl=e.floor,ax=AR.x*BS,az=AR.z*BS;
 e.monoA=(e.monoA||0)+d*.42;(e.mono||[]).forEach((I,k)=>{const a=e.monoA+k*2.094,r=7*BS;Object.assign(I,{x:ax+Math.cos(a)*r,y:fl,z:az+Math.sin(a)*r,ry:-a});const dd=Math.hypot(p.x-I.x,p.z-I.z);if(dd<8&&p.y-fl<30&&p.roll<=0){hurt(1,I.x,I.z);}if(G.pt.length<215&&Math.random()<d*6)G.pt.push({x:I.x,y:fl+1,z:I.z,vx:(Math.random()-.5)*20,vy:8,vz:(Math.random()-.5)*20,life:.5,max:.5,c:[1,.7,.4],s:1,g:20});});
 e.ventT=(e.ventT??1.5)-d;if(e.ventT<=0){e.ventT=2.4;const vs=[...e.vents].sort(()=>Math.random()-.5).slice(0,3);for(const [x,z] of vs)G.haz.push({k:'gey',x,z,y:fl,t:0,T:.9});}
 if(G.pt.length<215&&Math.random()<d*14){const a=Math.random()*6.283,r=Math.random()*AR.r*BS;G.pt.push({x:ax+Math.cos(a)*r,y:fl+1,z:az+Math.sin(a)*r,vx:0,vy:12+Math.random()*10,vz:0,life:1.4,max:1.4,c:Math.random()<.5?[1,.55,.2]:[1,.85,.4],s:.8,g:-4});}}
function titanLowerSetup(e){const ax=AR.x*BS,az=AR.z*BS;e.low=1;e.vents=[];for(let k=0;k<6;k++){const a=k*1.047+.52;e.vents.push([ax+Math.cos(a)*4*BS,az+Math.sin(a)*4*BS]);}e.mono=[0,1,2].map(()=>G.insts[G.insts.push(mkInst('cpil',ax,e.floor,az,0,'Still',{s:1.25}))-1]);
 for(let k=0;k<4;k++){const a=k*1.57+.78;G.insts.push(mkInst('cglow3',ax+Math.cos(a)*6*BS,e.floor,az+Math.sin(a)*6*BS,0,'Still'));}insts=G.insts;}
function titanCleanup(e){for(const T of G.torn||[])G.insts=G.insts.filter(q=>!T.sh.includes(q));G.torn=[];for(const I of e.mono||[])G.insts=G.insts.filter(q=>q!==I);e.mono=[];for(const b of e.boul||[])G.insts=G.insts.filter(q=>q!==b.I);e.boul=[];e.low=0;insts=G.insts;}
function titanFinale(e){G.haz=[];G.orbs=[];titanCleanup(e);e.beam.s=0;if(e.beam2)e.beam2.s=0;if(e.proj){G.insts=G.insts.filter(q=>q!==e.proj.I);e.proj=null;}for(const o of e.orb)o.s=0;$('boss').classList.remove('on');insts=G.insts;startCine(e,'titanEnd');}
function titanPose(e,d){const I=e.I,fl=e.floor,lift=e.lift||0;e.y+=(fl-e.y)*Math.min(1,d*3);I.x=e.x;I.z=e.z;I.y=e.y+10+lift;const face=I.ry;
 for(const f of e.fists){if(f.busy)continue;const ro=I.roar||0,a=face+f.side*(1.35+ro*.35),tx=e.x+Math.sin(a)*(33+ro*10),tz=e.z+Math.cos(a)*(33+ro*10),ty=I.y+20+ro*22+Math.sin(G.time*2+f.side)*2.5;f.I.rx=ro*-1.2;f.x+=(tx-f.x)*Math.min(1,d*6);f.y+=(ty-f.y)*Math.min(1,d*6);f.z+=(tz-f.z)*Math.min(1,d*6);f.I.rx=0;}
 for(const f of e.fists)Object.assign(f.I,{x:f.x,y:f.y,z:f.z,ry:face});if((I.roar||0)>.7&&G.pt.length<220&&Math.random()<.6){const a=Math.random()*6.283;G.pt.push({x:e.x,y:I.y+30,z:e.z,vx:Math.cos(a)*90,vy:(Math.random()-.3)*40,vz:Math.sin(a)*90,life:.4,max:.4,c:[1,1,1],s:1,g:0});}
 for(const f of e.fists){if(f.busy&&G.pt.length<220&&Math.random()<.6)G.pt.push({x:f.x,y:f.y,z:f.z,vx:0,vy:0,vz:0,life:.3,max:.3,c:e.ph===3?[1,.6,.3]:e.ph===2?[1,.6,.9]:[.6,.9,1],s:1.4,g:0});if(!f.busy)f.I.rx=Math.sin(G.time*1.3+f.side)*.15;}
 e.orb.forEach((o,k)=>{const a=G.time*1.6+k*1.047;o.m=MODELS[e.ph===3?'cdeb':'cshard'];Object.assign(o,{x:e.x+Math.cos(a)*30,y:I.y+18+Math.sin(G.time*3+k)*4,z:e.z+Math.sin(a)*30,ry:G.time*2,s:e.ph>=2?1:0});});
 I.armV=I.armV||[1,1,1];if(e.arm)for(let k=0;k<3;k++){const tg=e.arm[k]>0?1:0;I.armV[k]+=(tg-I.armV[k])*Math.min(1,d*(tg?2:10));}}
function titanBeam(e,a,on){const B=e.beam;if(!on){B.s=0;return 0;}const fl=e.floor,oy=fl+4;let L=0;for(;L<210;L+=3){const x=e.x+Math.sin(a)*L,z=e.z+Math.cos(a)*L;if(L>16&&solidAt(x,oy,z))break;}Object.assign(B,{x:e.x,y:oy,z:e.z,ry:a,s:1,len:L});
 const hx2=e.x+Math.sin(a)*L,hz=e.z+Math.cos(a)*L;if(G.pt.length<225)for(let i=0;i<2;i++)G.pt.push({x:hx2,y:oy+Math.random()*4,z:hz,vx:(Math.random()-.5)*50,vy:20+Math.random()*30,vz:(Math.random()-.5)*50,life:.35,max:.35,c:[[1,.42,.85],[1,.83,.3],[.48,.9,1]][Math.random()*3|0],s:1.2,g:60});return L;}
function beamHits(e,a,L){const p=G.p,dx=p.x-e.x,dz=p.z-e.z,dd=Math.hypot(dx,dz);if(dd>L||dd<6)return false;const off=Math.abs(Math.sin(wrapA(Math.atan2(dx,dz)-a)))*dd;return off<4.5&&Math.cos(wrapA(Math.atan2(dx,dz)-a))>0&&p.y-e.floor<7;}
function titanSwap(e,ph){e.ph=ph;e.I.m=MODELS['titan'+ph];for(const f of e.fists)f.I.m=MODELS['tfist'+ph];MUS.layer=ph;}
function breakFloor(e){const A=AR,hi=A.h,cells=[];for(let z=Math.floor(A.z-A.r-1);z<=A.z+A.r+1;z++)for(let x=Math.floor(A.x-A.r-1);x<=A.x+A.r+1;x++){for(let y=hi-1;y<hi+5;y++){const t=gget(x,y,z);if(t===24||(t===23&&y>=hi)){gset(x,y,z,0);if(y===hi-1&&(x+z)%2===0||t===23)cells.push([x,y,z,t]);}}}
 for(const pl of A.cpil)if(pl.up)pl.alive=false;rebuildAt(Math.floor(A.x-A.r-2),Math.floor(A.z-A.r-2),Math.ceil(A.x+A.r+2),Math.ceil(A.z+A.r+2));
 G.ftiles=G.ftiles||[];for(const [x,y,z,t] of cells){const I={m:tileModel(t),x:x*BS,y:y*BS,z:z*BS,ry:0,anim:'',t:0,s:1,rx:0,rz:0};G.insts.push(I);G.ftiles.push({I,vy:20+Math.random()*30,vr:(Math.random()-.5)*8,ax:Math.random()<.5,dl:Math.hypot(x-A.x,z-A.z)*.03});}insts=G.insts;}
function stepFTiles(d){if(!G.ftiles||!G.ftiles.length)return;const fl=(AR.h-7)*BS;for(const f of G.ftiles){if(f.dl>0){f.dl-=d;continue;}f.vy-=170*d;f.I.y+=f.vy*d;if(f.ax)f.I.rx+=f.vr*d;else f.I.rz+=f.vr*d;if(f.I.y<fl-2){f.gone=1;if(Math.random()<.3)burst(f.I.x+3,fl+1,f.I.z+3,[.7,.65,.95],3,25,1);}}
 const gone=G.ftiles.filter(f=>f.gone).map(f=>f.I);if(gone.length){G.insts=G.insts.filter(I=>!gone.includes(I));insts=G.insts;G.ftiles=G.ftiles.filter(f=>!f.gone);}}
function resetArena(){const A=AR;if(!A||!A.saved)return;let i=0;for(let z=Math.floor(A.z-A.r-1);z<=A.z+A.r+1;z++)for(let x=Math.floor(A.x-A.r-1);x<=A.x+A.r+1;x++)for(let y=0;y<LH;y++)gset(x,y,z,A.saved[i++]);for(const pl of A.cpil)pl.alive=true;rebuildAt(Math.floor(A.x-A.r-2),Math.floor(A.z-A.r-2),Math.ceil(A.x+A.r+2),Math.ceil(A.z+A.r+2));}
function stepTitan(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const go=s2=>{e.state=s2;e.st=0;e.fired=0;e.k=0;};const fl=e.floor,ph=e.ph;
 if(e.state==='wait'){I.s=0;for(const f of e.fists)f.I.s=0;if(dist<(AR.r-4)*BS&&Math.abs(p.y-fl)<16){go('cine');e.lock=1;G.lockC={x:AR.x*BS,z:AR.z*BS,r:(AR.r-1)*BS};$('bossn').textContent='Prismarch';startCine(e,'titan');}return;}
 if(e.state==='cine')return;
 I.s=1;for(const f of e.fists)f.I.s=1;$('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';
 if(e.state!=='trans'&&e.state!=='break'){if(ph===1&&e.hp<=e.max*.66){go('trans');}else if(ph===2&&e.hp<=e.max*.33){go('break');}}
 if(e.state!=='beam')I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*1.5,d*1.5);
 const FA=e.fists,spd=ph===3?1.4:ph===2?1.18:1;stepTornados(e,d);stepLowerArena(e,d);if(e.state!=='gravity'){I.grav=0;if(e.boul&&e.boul.length){for(const b of e.boul){burst(b.I.x,b.I.y,b.I.z,[.7,.65,.9],10,40,1.4);G.insts=G.insts.filter(q=>q!==b.I);}e.boul=[];insts=G.insts;}if(e.state!=='beam'&&e.lift>0)e.lift=Math.max(0,e.lift-d*30);}
 if(['idle','slam','clap','rain'].includes(e.state)){const a=G.time*.55,r=ph===3?9:15;e.x+=clamp(AR.x*BS+Math.cos(a)*r+(p.x-AR.x*BS)*.14-e.x,-26*d,26*d);e.z+=clamp(AR.z*BS+Math.sin(a)*r+(p.z-AR.z*BS)*.14-e.z,-26*d,26*d);}
 if(e.state==='idle'){if(e.st>(ph===3?.6:ph===2?.85:1.15)){const cyc=ph===1?['slam','hurl','clap','beam','gravity','whirl']:ph===2?['slam','tornado','hurl','beam','rain','gravity','clap','whirl']:['slam','tornado','beam','gravity','rain','hurl','clap','whirl'];go(BK.pick(e,cyc));}}
 else if(e.state==='slam'){const n=ph,dur=1.25/spd,k=Math.floor(e.st/dur),q=e.st/dur-k;if(k>=n){for(const f of FA)f.busy=0;go('idle');}else{const f=FA[k%2];f.busy=1;
   if(q<.5){if(q<.4)e.tg=[p.x,p.z];f.x+=(e.tg[0]-f.x)*Math.min(1,d*8);f.z+=(e.tg[1]-f.z)*Math.min(1,d*8);f.y+=(fl+42-f.y)*Math.min(1,d*8);f.I.rx=-.6-q*1.2;if(e.k!==k*2+1){e.k=k*2+1;G.fxs.push({id:'mark',x:e.tg[0],y:fl+.4,z:e.tg[1],ry:0,t:0,life:.75/spd,s:.75});}}
   else if(q<.62){f.y+=(fl+7-f.y)*Math.min(1,d*30);f.I.rx=.9;}
   else{if(e.k!==k*2+2){e.k=k*2+2;f.y=fl+7;shake(1.4);G.hitstop=.04;sfx('thud');burst(f.x,fl+2,f.z,[.75,.85,1],24,60,1.6);G.rings.push({x:f.x,y:fl,z:f.z,r:7,v:58,life:.8,big:1});if(Math.hypot(p.x-f.x,p.z-f.z)<12&&p.y-fl<12&&p.roll<=0)hurt(1,f.x,f.z);}if(q>.9)f.busy=0;}}}
 else if(e.state==='hurl'){const f=FA[0];f.busy=1;if(!e.tp){const alive=AR.cpil.filter(q=>q.alive&&q.up===(e.floor===AR.h*BS));let best=null,bd=1e9;for(const q of alive){const dd=Math.hypot(q.x*BS-p.x,q.z*BS-p.z);if(dd<bd){bd=dd;best=q;}}if(best)e.tp={pl:best,x:best.x*BS,z:best.z*BS};else{const a=Math.random()*6.283;e.tp={pl:null,x:AR.x*BS+Math.cos(a)*(AR.r+.5)*BS,z:AR.z*BS+Math.sin(a)*(AR.r+.5)*BS};}}
  const T=e.tp;
  if(e.st<.8){f.x+=(T.x-f.x)*Math.min(1,d*5);f.z+=(T.z-f.z)*Math.min(1,d*5);f.y+=(fl+26-f.y)*Math.min(1,d*5);}
  else if(!e.fired){e.fired=1;if(T.pl){for(const [x,y,z] of T.pl.cells)gset(x,y,z,0);T.pl.alive=false;rebuildAt(T.pl.x-2,T.pl.z-2,T.pl.x+2,T.pl.z+2);}shake(1);sfx('rumble');burst(T.x,fl+4,T.z,[.75,.85,1],30,60,1.8);e.proj={I:mkInst(T.pl?'cpil':'cboul',T.x,fl,T.z,0,'Still',{s:1}),x:T.x,y:fl+6,z:T.z};G.insts.push(e.proj.I);insts=G.insts;}
  else if(e.st<1.5){f.y+=(fl+50-f.y)*Math.min(1,d*4);f.x+=(e.x-f.x)*Math.min(1,d*2)*.3;e.proj.x=f.x;e.proj.y=f.y-14;e.proj.z=f.z;e.proj.I.rx=0;}
  else if(e.fired<2){e.fired=2;e.th={x0:e.proj.x,y0:e.proj.y,z0:e.proj.z,tx:p.x+p.vx*.4,tz:p.z+p.vz*.4};[e.th.tx,e.th.tz]=inArena(e.th.tx,e.th.tz,10);G.fxs.push({id:'cmark',x:e.th.tx,y:fl+.4,z:e.th.tz,ry:0,t:0,life:1.05/spd,s:.75,grow:.1});tone(140,0,.5,'sawtooth',.04,.5);}
  else if(e.st<1.5+1/spd){const q=(e.st-1.5)*spd,H=e.th;e.proj.x=H.x0+(H.tx-H.x0)*q;e.proj.z=H.z0+(H.tz-H.z0)*q;e.proj.y=H.y0+(fl-H.y0)*q+Math.sin(q*PI)*40;e.proj.I.rx=(e.proj.I.rx||0)+d*6;f.busy=0;}
  else if(e.fired<3){e.fired=3;const H=e.th;shake(2);G.hitstop=.05;sfx('thud');burst(H.tx,fl+4,H.tz,[.8,.7,1],50,90,2.2);G.fxs.push({id:'cspk',x:H.tx,y:fl,z:H.tz,ry:0,t:0,life:.9,s:1.1});G.rings.push({x:H.tx,y:fl,z:H.tz,r:6,v:50,life:.6});if(Math.hypot(p.x-H.tx,p.z-H.tz)<14&&p.y-fl<14&&p.roll<=0)hurt(1,H.tx,H.tz);G.insts=G.insts.filter(q=>q!==e.proj.I);insts=G.insts;e.proj=null;}
  if(e.proj)Object.assign(e.proj.I,{x:e.proj.x,y:e.proj.y,z:e.proj.z,ry:e.st});
  if(e.st>1.5+1/spd+.6){e.tp=null;f.busy=0;go('idle');}}
 else if(e.state==='beam'){const ch=1.5/spd,sw=ph===1?2.6:2.2;e.lift=Math.min(12,e.st*15);
  if(e.st<ch){I.charge=e.st/ch;if(!e.fired){e.fired=1;e.a0=Math.atan2(dx,dz);e.dir=Math.random()<.5?1:-1;toast(ph===3?'Two beams! Hide behind a pillar or jump!':'Prism beam! Hide behind a pillar or jump it!',1.4);for(let i=0;i<6;i++)tone(300+i*80,i*.2,.3,'sine',.03);}
   if(G.pt.length<220)for(let i=0;i<3;i++){const an=Math.random()*6.283,r=30+Math.random()*20;G.pt.push({x:e.x+Math.cos(an)*r,y:I.y+22+(Math.random()-.5)*20,z:e.z+Math.sin(an)*r,vx:-Math.cos(an)*r*2.2,vy:0,vz:-Math.sin(an)*r*2.2,life:.4,max:.4,c:[[1,.42,.85],[1,.83,.3],[.48,.9,1]][i],s:1.1,g:0});}}
  else if(e.st<ch+sw){const q=(e.st-ch)/sw,a=e.a0-e.dir*(ph===1?1.15:1.5)+e.dir*q*(ph===1?2.3:3.0),L=titanBeam(e,a,true);I.ry=a;I.charge=1;shake(.25);if(beamHits(e,a,L))hurt(1,e.x,e.z);
   if(ph===3){const L2=titanBeam2(e,a+PI);if(beamHits(e,a+PI,L2))hurt(1,e.x,e.z);}}
  else{titanBeam(e,0,false);if(e.beam2)e.beam2.s=0;I.charge=Math.max(0,1-(e.st-ch-sw)*3);if(e.st>ch+sw+.6){e.lift=0;go('idle');}}}
 else if(e.state==='whirl'){// both fists race round him close to the floor: jump over them
  const W=1/spd,T=[0,2.6,3,3.2][ph],dir=e.wd||1;if(!e.fired){e.fired=1;e.wd=Math.random()<.5?1:-1;e.wa=Math.atan2(dx,dz)+PI/2;tone(130,0,1,'sawtooth',.05,1.7);toast('Fist whirl! Jump over them!',1.3);}
  if(e.st>W&&e.st<W+T)e.wa+=dir*d*[0,2.3,2.7,3.1][ph]*Math.min(1,(e.st-W)*2.5);const u=clamp((e.st-W)/T,0,1),r=24+(ph===1?16:24)*(.5-.5*Math.cos(u*PI*(ph===3?4:2)))+4;I.roar=.5;
  FA.forEach((f,i)=>{f.busy=1;const a=e.wa+i*PI,tx=e.x+Math.sin(a)*r,tz=e.z+Math.cos(a)*r,k=e.st<W?Math.min(1,d*7):1;if(e.st<W+T){f.x+=(tx-f.x)*k;f.z+=(tz-f.z)*k;f.y+=(fl+5-f.y)*Math.min(1,d*9);}f.I.rx=.9;
   if(e.st<W&&BK.every(e,d,10))G.fxs.push({id:'mark',x:tx,y:fl+.4,z:tz,ry:0,t:0,life:.12,s:.7});
   if(e.st>W&&e.st<W+T){if(G.pt.length<225)G.pt.push({x:f.x,y:fl+1,z:f.z,vx:(Math.random()-.5)*30,vy:25+Math.random()*25,vz:(Math.random()-.5)*30,life:.4,max:.4,c:[[1,.42,.85],[.48,.9,1]][i],s:1.6,g:80});if(Math.hypot(p.x-f.x,p.z-f.z)<11&&p.y-fl<9&&p.roll<=0)hurt(1,f.x,f.z);}});
  if(e.st>W+T+.35){I.roar=0;for(const f of FA)f.busy=0;go('idle');}}
 else if(e.state==='clap'){// fists close in on you from both sides
  const n=ph===3?2:1,T=1.45/spd,k=Math.floor(e.st/T),u=e.st/T-k;if(k>=n){for(const f of FA)f.busy=0;go('idle');}
  else{if(e.k!==k+1){e.k=k+1;e.ca=Math.atan2(dx,dz)+PI/2;e.fired=0;}if(u<.5){e.tg=inArena(p.x+p.vx*.12,p.z+p.vz*.12,10);if(BK.every(e,d,12)){G.fxs.push({id:'mark',x:e.tg[0],y:fl+.4,z:e.tg[1],ry:0,t:0,life:.1,s:.8});BK.line(e.tg[0]-Math.sin(e.ca)*42,e.tg[1]-Math.cos(e.ca)*42,e.ca,84,fl,.3);}}
   FA.forEach((f,i)=>{f.busy=1;const sd=i?1:-1,r=u<.55?44:u<.68?44-38*((u-.55)/.13):6,kk=u<.55?Math.min(1,d*9):1;f.x+=(e.tg[0]+Math.sin(e.ca)*sd*r-f.x)*kk;f.z+=(e.tg[1]+Math.cos(e.ca)*sd*r-f.z)*kk;f.y+=(fl+8-f.y)*Math.min(1,d*10);f.I.rx=.3;});
   if(u>=.68&&!e.fired){e.fired=1;shake(1.8);G.hitstop=.05;sfx('thud');burst(e.tg[0],fl+6,e.tg[1],[.8,.7,1],40,90,2);if(Math.hypot(p.x-e.tg[0],p.z-e.tg[1])<13&&p.y-fl<16&&p.roll<=0)hurt(1,e.tg[0],e.tg[1]);const m=ph===1?6:10;for(let i=0;i<m;i++){const a=i/m*6.283+.2;G.orbs.push({x:e.tg[0]+Math.sin(a)*8,y:fl+7,z:e.tg[1]+Math.cos(a)*8,vx:Math.sin(a)*52,vz:Math.cos(a)*52,life:1.5,m:'shardp'});}}}}
 else if(e.state==='rain'){for(const f of FA){f.busy=1;f.y+=(fl+60-f.y)*Math.min(1,d*4);}e.cd=(e.cd||0)-d;if(e.st>.5&&e.st<2.6&&e.cd<=0){e.cd=.12/spd;e.k++;let x,z;if(e.k%4===0){x=p.x;z=p.z;}else{const an=Math.random()*6.283,r=Math.random()*(AR.r-2)*BS;x=AR.x*BS+Math.cos(an)*r;z=AR.z*BS+Math.sin(an)*r;}G.haz.push({k:'crys',x,z,y:fl,t:0,T:.9});}if(e.st>3){for(const f of FA)f.busy=0;go('idle');}}
 else if(e.state==='gravity'){const pull=ph===3?27:ph===2?23:19;e.boul=e.boul||[];
  if(e.st<.8){e.lift=Math.min(16,e.st*22);I.grav=Math.min(1,e.st/.8);if(!e.fired){e.fired=1;tone(70,0,3,'sawtooth',.05,.6);tone(105,0,3,'sine',.06,.7);toast('Geode Gravity! Run and roll against the pull!',1.6);for(let k=0;k<(ph===3?6:5);k++){const I2=mkInst('cboul',e.x,fl-10,e.z,0,'Still',{s:.8});G.insts.push(I2);e.boul.push({I:I2,a:k/(ph===3?6:5)*6.283,r:44});}insts=G.insts;}}
  else if(e.st<3.4){I.grav=1;const dx2=e.x-p.x,dz2=e.z-p.z,dd=Math.hypot(dx2,dz2)||1;if(dd>10){p.x+=dx2/dd*pull*d;p.z+=dz2/dd*pull*d;}if(dd<15&&p.y-fl<20&&p.roll<=0)hurt(1,e.x,e.z);shake(.2);
   if(G.pt.length<222)for(let i=0;i<3;i++){const a=Math.random()*6.283,r=40+Math.random()*30;G.pt.push({x:e.x+Math.cos(a)*r,y:fl+2+Math.random()*24,z:e.z+Math.sin(a)*r,vx:-Math.cos(a)*r*1.6+Math.sin(a)*40,vy:0,vz:-Math.sin(a)*r*1.6-Math.cos(a)*40,life:.6,max:.6,c:[.55,.3,.95],s:1.2,g:0});}}
  if(e.st>=.8&&e.st<3.4)for(const b of e.boul){b.a+=d*2.2;b.r=Math.max(24,b.r-d*6);Object.assign(b.I,{x:e.x+Math.cos(b.a)*b.r,y:fl+8+Math.sin(G.time*3+b.a)*2,z:e.z+Math.sin(b.a)*b.r,ry:G.time*2});if(Math.hypot(p.x-b.I.x,p.z-b.I.z)<7&&p.roll<=0)hurt(1,b.I.x,b.I.z);}
  else if(e.st<.8)for(const b of e.boul)Object.assign(b.I,{x:e.x+Math.cos(b.a)*b.r,y:fl-10+e.st/.8*18,z:e.z+Math.sin(b.a)*b.r});
  if(e.st>=3.4&&e.fired<2){e.fired=2;I.grav=0;shake(1.4);tone(160,0,.5,'square',.05,.4);for(const b of e.boul){G.orbs.push({x:b.I.x,y:fl+8,z:b.I.z,vx:Math.cos(b.a)*64,vz:Math.sin(b.a)*64,life:2.2,big:1,m:'cboul'});G.insts=G.insts.filter(q=>q!==b.I);}e.boul=[];insts=G.insts;}
  if(e.st>3.4){e.lift=Math.max(0,e.lift-d*30);}if(e.st>4.2){e.lift=0;go('idle');}}
 else if(e.state==='tornado'){for(const f of FA){f.busy=1;const a=I.ry+f.side*1.9;f.x+=(e.x+Math.sin(a)*30-f.x)*Math.min(1,d*4);f.y+=(I.y+30-f.y)*Math.min(1,d*4);f.z+=(e.z+Math.cos(a)*30-f.z)*Math.min(1,d*4);f.I.rx=e.st*8;}I.roar=Math.min(1,e.st);
  if(G.pt.length<220)for(let i=0;i<3;i++){const a=Math.random()*6.283;G.pt.push({x:e.x+Math.cos(a)*24,y:I.y+10+Math.random()*30,z:e.z+Math.sin(a)*24,vx:-Math.sin(a)*60,vy:6,vz:Math.cos(a)*60,life:.5,max:.5,c:ph===3?[1,.6,.3]:[.75,.85,1],s:1.2,g:0});}
  if(e.st>1&&!e.fired){e.fired=1;sfx('roar');tone(400,0,.8,'sawtooth',.04,1.6);const a0=Math.atan2(dx,dz);tSpawnTornado(e,e.x+Math.sin(a0)*20,e.z+Math.cos(a0)*20);if(ph===3){tSpawnTornado(e,e.x+Math.sin(a0+2)*30,e.z+Math.cos(a0+2)*30);}toast(ph===3?'Two Shard Tornados!':'Shard Tornado! Keep moving!',1.4);}
  if(e.st>1.8){I.roar=0;for(const f of FA)f.busy=0;go('idle');}}
 else if(e.state==='trans'){I.roar=Math.sin(Math.min(1,e.st/1.2)*PI);I.tint=[1,1,1,Math.min(.8,e.st*.6)];shake(.6);if(e.st>1.2&&!e.fired){e.fired=1;I.tint=null;titanSwap(e,2);e.arm=[...TARM[2]];sfx('roar');shake(2);burst(e.x,I.y+22,e.z,[1,.42,.85],60,100,2.4);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2,grow:4});toast('Prismarch awakens its true power!',2.2);}if(e.st>2.4){I.roar=0;go('idle');}}
 else if(e.state==='break'){for(const f of FA)f.busy=1;const [L,Rf]=FA;
  if(e.st<1){for(const f of FA){f.y+=(fl+60-f.y)*Math.min(1,d*4);f.x+=(e.x+f.side*10-f.x)*Math.min(1,d*4);f.z+=(e.z-f.z)*Math.min(1,d*4);}I.roar=e.st;}
  else if(e.st<1.25){for(const f of FA)f.y+=(fl+6-f.y)*Math.min(1,d*30);}
  else if(!e.fired){e.fired=1;shake(3);G.hitstop=.08;sfx('thud');sfx('rumble');burst(e.x,fl+3,e.z,[1,.42,.85],50,90,2.4);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2.5,grow:4});toast('The floor is cracking!',1.6);}
  else if(e.st<2.4){shake(.7);if(G.pt.length<220)for(let i=0;i<3;i++){const an=Math.random()*6.283,r=Math.random()*AR.r*BS;G.pt.push({x:AR.x*BS+Math.cos(an)*r,y:fl+.5,z:AR.z*BS+Math.sin(an)*r,vx:0,vy:20+Math.random()*30,vz:0,life:.5,max:.5,c:[1,.42,.85],s:1.1,g:60});}}
  else if(e.fired<2){e.fired=2;breakFloor(e);e.floor=(AR.h-7)*BS;titanSwap(e,3);e.arm=[...TARM[3]];titanLowerSetup(e);G.lockC={x:AR.x*BS,z:AR.z*BS,r:(AR.r-1.5)*BS};sfx('roar');toast('The floor shatters!',2);I.roar=0;}
  else if(e.st>4){for(const f of FA)f.busy=0;go('idle');}}
 titanPose(e,d);}
function titanBeam2(e,a){if(!e.beam2){e.beam2=mkInst('pbeam',e.x,e.floor+4,e.z,a,'Still',{s:0});G.insts.push(e.beam2);insts=G.insts;}const B=e.beam,save={x:B.x,y:B.y,z:B.z,ry:B.ry,s:B.s,len:B.len};e.beam=e.beam2;const L=titanBeam(e,a,true);e.beam=B;Object.assign(B,save);return L;}
// ===== Windy Dunes: Dune Scorpion, Sandstorm Emperor, Sirocco =====
// pincer clamp (both scorpions): rear and open, lunge and snap; a catch holds you, squeezes, then throws you back
function scorpClamp(e,d,dx,dz,dist,emp){const I=e.I,p=G.p,k=emp?1.5:1,face=r=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*r,d*r);};I.anim='Idle';I.spd=0;
 if(e.cs==='open'){face(5);I.clamp=Math.min(1,e.st/.5);I.grip=0;if(e.st>.5){e.cs='lunge';e.st=0;e.cHit=0;tone(500,0,.06,'square',.03);}}
 else if(e.cs==='lunge'){I.clamp=1+Math.min(1,e.st/.22);if(e.st<.2)eMove(e,Math.sin(I.ry)*70*k,Math.cos(I.ry)*70*k,d);
  if(!e.cHit&&e.st>.16){e.cHit=1;const fx=e.x+Math.sin(I.ry)*10*k,fz=e.z+Math.cos(I.ry)*10*k,dd=Math.hypot(p.x-fx,p.z-fz);
   if(dd<8*k&&Math.abs(p.y-e.y)<10*k&&p.roll<=0&&!G.ride){e.cs='hold';e.st=0;I.grip=1;p.inv=0;hurt(1,e.x,e.z);shake(.6);tone(160,0,.2,'square',.05,.6);burst(fx,e.y+5,fz,[1,.85,.5],10,30,1.2);}
   else{burst(fx,e.y+2,fz,[.95,.8,.5],10,40,1.3,60);tone(900,0,.05,'square',.03);}}
  if(e.cs==='lunge'&&e.st>.45){e.cs='rec';e.st=0;}}
 else if(e.cs==='hold'){I.clamp=2;I.grip=1;const fx=e.x+Math.sin(I.ry)*11*k,fz=e.z+Math.cos(I.ry)*11*k;if(p.hp<=0||G.state!=='play'||(e.st>.05&&Math.hypot(p.x-fx,p.z-fz)>15)){e.cs='rec';e.st=0;I.grip=0;return false;}Object.assign(p,{x:fx,z:fz,y:e.y+2*k,vx:0,vy:0,vz:0});p.inv=Math.max(p.inv,.3);if(Math.random()<d*8)burst(fx,e.y+6,fz,[1,.85,.5],3,20,1);
  if(e.st>(emp?.9:.7)||(e.flash>0&&e.st>.2)){e.cs='rec';e.st=0;I.grip=0;const a=I.ry;p.vx=Math.sin(a)*(emp?85:65);p.vz=Math.cos(a)*(emp?85:65);p.vy=45;p.ground=false;p.inv=1.2;shake(.5);sfx('thud');}}
 else{I.clamp=Math.max(0,2-e.st*4);I.grip=0;if(e.st>(emp?.6:.5)){I.clamp=0;e.cs=null;return true;}}
 return false;}
function stepScorp(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const go=s2=>{e.state=s2;e.st=0;};const near=dist<60&&Math.abs(p.y-e.y)<18,face=r=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*r,d*r);};
 if(!e.state||e.state==='walk'){I.sting=0;I.clamp=0;I.grip=0;if(near){I.anim='Move';face(5);I.spd=dist>13?1:0;if(dist>13)eMove(e,Math.sin(I.ry)*20,Math.cos(I.ry)*20,d);if(dist<18&&e.st>.8){e.alt=(e.alt||0)+1;if(e.alt%2){go('clamp');e.cs='open';}else go('wind');}}else{I.anim=e.wa!=null?'Move':'Idle';I.spd=e.wa!=null?.6:0;if(e.st>(e.wt||2)){e.st=0;e.wt=1.5+Math.random()*2;e.wa=Math.random()*6.283;}if(e.wa!=null){I.ry=e.wa;if(!eMove(e,Math.sin(e.wa)*8,Math.cos(e.wa)*8,d))e.wa=null;}}}
 else if(e.state==='clamp'){if(scorpClamp(e,d,dx,dz,dist,false))go('walk');}
 else if(e.state==='wind'){I.anim='Idle';I.spd=0;face(3);I.sting=Math.min(1,e.st/.6)*.6;if(e.st>.6){go('strike');tone(900,0,.08,'square',.03);}}
 else if(e.state==='strike'){I.sting=1;if(e.st<.2)eMove(e,Math.sin(I.ry)*55,Math.cos(I.ry)*55,d);if(!e.hit&&e.st>.12){e.hit=1;const a=Math.atan2(dx,dz);if(dist<15&&Math.abs(wrapA(a-I.ry))<.8&&Math.abs(p.y-e.y)<10)hurt(1,e.x,e.z);burst(e.x+Math.sin(I.ry)*10,e.y+2,e.z+Math.cos(I.ry)*10,[.95,.8,.5],8,30,1.2,60);}if(e.st>.9){e.hit=0;go('walk');}}
 Object.assign(I,{x:e.x,y:e.y,z:e.z});}
function stepScorpK(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const g0=e.gy,go=s2=>{e.state=s2;e.st=0;e.fired=0;e.k=0;},rage=e.hp<=e.max/2,sp=rage?1.3:1,face=r=>{I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*r,d*r);};
 if(e.state==='wait'){I.s=0;I.bur=1;if(Math.hypot(p.x-e.home[0],p.z-e.home[1])<7*BS&&Math.abs(p.y-g0)<16){go('intro');G.mini=e;e.lock=1;G.lockC={x:e.home[0],z:e.home[1],r:9*BS};mbBanner(true,'Sandstorm Emperor');sfx('rumble');}return;}
 if(e.state==='intro'){const t=e.st;I.s=1.5;if(t<1.2){I.bur=1;shake(.45);if(G.pt.length<225)for(let i=0;i<3;i++){const a=Math.random()*6.283,r=10+Math.random()*30;G.pt.push({x:e.x+Math.cos(a)*r,y:g0+1,z:e.z+Math.sin(a)*r,vx:-Math.sin(a)*40,vy:10+Math.random()*20,vz:Math.cos(a)*40,life:.7,max:.7,c:[.95,.8,.5],s:1.4,g:30});}}
  else if(t<1.9){I.bur=1-(t-1.2)/.7;if(!e.fired){e.fired=1;burst(e.x,g0+4,e.z,[.95,.8,.5],50,90,2.2,60);shake(1.8);sfx('thud');}}
  else if(t<3.2){I.bur=0;I.clamp=Math.min(1,(t-1.9)*2.5)*(t<2.8?1:Math.max(0,(3.2-t)/.4));I.sting=Math.max(0,Math.sin((t-1.9)*2.4))*.65;face(3);if(e.fired<2&&t>2.4){e.fired=2;sfx('roar');G.fxs.push({id:'ring',x:e.x,y:g0+.5,z:e.z,ry:0,t:0,life:.6,s:1.4,grow:3});$('bossn').textContent='Sandstorm Emperor';$('boss').classList.add('on');}}
  else{I.clamp=0;I.sting=0;go('idle');setTimeout(()=>mbBanner(false),300);}
  Object.assign(I,{x:e.x,y:e.y,z:e.z});return;}
 if(e.state!=='burrow'&&G.pt.length<220&&Math.random()<d*(rage?14:7)){const sx=e.x-Math.sin(I.ry)*2,sz=e.z-Math.cos(I.ry)*2;G.pt.push({x:sx+(Math.random()-.5)*3,y:e.y+30+Math.random()*4,z:sz+(Math.random()-.5)*3,vx:0,vy:-6,vz:0,life:.9,max:.9,c:[.78,.48,1],s:1.1,g:90});}
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';if(rage&&!e.raged){e.raged=1;toast('The Emperor is enraged!',1.6);shake(1.2);}I.tint=rage?[.75,.4,1,.12+.08*Math.sin(G.time*8)]:null;
 if(e.state==='idle'){I.bur=0;I.clamp=0;I.grip=0;I.sting=0;I.anim='Move';face(4);I.spd=dist>22?1:0;if(dist>22)eMove(e,dx/dist*18*sp,dz/dist*18*sp,d);if(e.st>(rage?.6:1)){const cyc=rage?['stab','clamp','burrow','stab','clamp']:['stab','clamp','burrow'];go(BK.pick(e,cyc));if(e.state==='clamp')e.cs='open';}}
 else if(e.state==='stab'){const n=rage?5:3,per=.7/sp,k=Math.floor(e.st/per),q=e.st/per-k,R=17;I.anim='Idle';I.spd=0;face(7);if(k>=n){I.sting=0;go('idle');}else{if(q<.6&&dist>R+3)eMove(e,dx/dist*55*sp,dz/dist*55*sp,d);e.tx=e.x+Math.sin(I.ry)*R;e.tz=e.z+Math.cos(I.ry)*R;if(e.k!==k*2+1){e.k=k*2+1;G.fxs.push({id:'mark',x:e.tx,y:groundAt(e.tx,e.tz,LH*BS)+.4,z:e.tz,ry:0,t:0,life:per*.75,s:.5});}I.sting=q<.7?q/.7*.7:Math.min(1,.7+(q-.7)*6);
   if(q>.75&&e.k!==k*2+2){e.k=k*2+2;burst(e.tx,g0+2,e.tz,[.95,.8,.5],12,40,1.3,60);burst(e.tx,g0+3,e.tz,[.78,.48,1],10,30,1.2,40);G.fxs.push({id:'ring',x:e.tx,y:g0+.4,z:e.tz,ry:0,t:0,life:.3,s:.5,grow:1.4});tone(700,0,.08,'square',.03);if(Math.hypot(p.x-e.tx,p.z-e.tz)<8&&p.roll<=0)hurt(1,e.tx,e.tz);}}}
 else if(e.state==='clamp'){if(scorpClamp(e,d,dx,dz,dist,true))go('idle');}
 else if(e.state==='burrow'){if(e.st<.5){I.bur=e.st/.5;if(Math.random()<.5)burst(e.x,g0+1,e.z,[.95,.8,.5],2,30,1.3,60);}
  else if(e.st<.5+1.6/sp){I.bur=1;e.lock=1;if(dist>3)eMove(e,dx/dist*70*sp,dz/dist*70*sp,d);if(G.pt.length<225)for(let i=0;i<2;i++)G.pt.push({x:e.x+(Math.random()-.5)*10,y:g0+.5,z:e.z+(Math.random()-.5)*10,vx:0,vy:12,vz:0,life:.6,max:.6,c:[.95,.8,.5],s:1.4,g:20});shake(.15);}
  else if(!e.fired){e.fired=1;G.fxs.push({id:'mark',x:e.x,y:g0+.4,z:e.z,ry:0,t:0,life:.6,s:1});}
  else if(e.st<.5+1.6/sp+.6){I.bur=1;}
  else if(e.fired<2){e.fired=2;I.bur=0;shake(1.8);sfx('thud');burst(e.x,g0+4,e.z,[.95,.8,.5],40,80,2,60);for(let k=0;k<6;k++){const a=k/6*6.283;G.haz.push({k:'sand',x:e.x+Math.cos(a)*16,z:e.z+Math.sin(a)*16,y:g0,t:0,T:.4});}if(Math.hypot(p.x-e.x,p.z-e.z)<11&&p.roll<=0)hurt(1,e.x,e.z);}
  else if(e.st>.5+1.6/sp+1.3)go('idle');}
 if(e.state!=='burrow'||e.st<.5){const g=groundAt(e.x,e.z,e.y+8);if(g>-900)e.y=g;}Object.assign(I,{x:e.x,y:e.y,z:e.z});}
function stepDevils(d){const p=G.p;for(const D of G.devils||[]){D.t+=d;const dx=p.x-D.x,dz=p.z-D.z,dd=Math.hypot(dx,dz)||1,k=D.t>D.life-.5?0:Math.min(1,D.t/1.1);D.x+=dx/dd*D.sp*k*d;D.z+=dz/dd*D.sp*k*d;[D.x,D.z]=inArena(D.x,D.z,6);const fl=D.y,fade=D.t>D.life-.4?Math.max(0,(D.life-D.t)/.4):k;
  D.m.forEach((I,j)=>{const lv=j/2|0,a=D.t*9+j*2.6,r=2+lv*1.3;Object.assign(I,{x:D.x+Math.cos(a)*r,y:fl+lv*3.2,z:D.z+Math.sin(a)*r,ry:a,s:fade*1.6});});
  if(G.pt.length<225)for(let i=0;i<2;i++){const a=Math.random()*6.283,lv=Math.random()*8;G.pt.push({x:D.x+Math.cos(a)*(2+lv*1.3),y:fl+lv*3.2,z:D.z+Math.sin(a)*(2+lv*1.3),vx:-Math.sin(a)*40,vy:8,vz:Math.cos(a)*40,life:.4,max:.4,c:[.95,.8,.5],s:1.2,g:0});}
  if(k>=1&&dd<18&&dd>2){p.x+=(-dz/dd*7-dx/dd*2)*d;p.z+=(dx/dd*7-dz/dd*2)*d;}if(k>=1&&dd<5&&p.y-fl<22&&p.roll<=0&&D.t<D.life-.5){hurt(1,D.x,D.z);D.t=D.life-.5;burst(D.x,fl+8,D.z,[.95,.8,.5],20,50,1.4,0);}if(D.t>=D.life){D.done=1;for(const I of D.m)G.insts=G.insts.filter(q=>q!==I);insts=G.insts;}}
 if(G.devils)G.devils=G.devils.filter(D=>!D.done);}
function djinnSwap(e,ph){e.ph=ph;e.I.m=MODELS['djinn'+ph];MUS.layer=ph;}
function djinnClean(){const dj=G.djinn;if(dj&&dj.bI){G.insts=G.insts.filter(q=>q!==dj.bI);dj.bI=null;dj.I.beam=0;}for(const D of G.devils||[])for(const I of D.m)G.insts=G.insts.filter(q=>q!==I);G.devils=[];G.qs=[];G.storm=0;G.windCirc=0;insts=G.insts;}
function stepDjinn(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;const fl=e.floor,go=s2=>{e.state=s2;e.st=0;e.fired=0;e.k=0;},ph=e.ph;
 if(e.state==='wait'){I.s=0;if(dist<(AR.r-4)*BS&&Math.abs(p.y-fl)<16){go('cine');e.lock=1;G.lockC={x:AR.x*BS,z:AR.z*BS,r:(AR.r-1)*BS};$('bossn').textContent='Sirocco';startCine(e,'djinn');}return;}
 if(e.state==='cine')return;
 I.s=1;$('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';stepDevils(d);
 if(e.state!=='trans'){if(ph===1&&e.hp<=e.max*.66){go('trans');e.nph=2;}else if(ph===2&&e.hp<=e.max*.33){go('trans');e.nph=3;}}
 I.cast=Math.max(0,(I.cast||0)-d*2);I.roar=Math.max(0,(I.roar||0)-d*1.5);
 if(I.cast>.6&&e.state!=='cine'){const C=[0,[1,.85,.4],[.55,1,.95],[1,.45,.2]][ph],cx=e.x+Math.sin(I.ry)*9,cz=e.z+Math.cos(I.ry)*9,cy=I.y+30;
  if(G.pt.length<222)for(let i=0;i<3;i++){const a=Math.random()*6.283,r=22+Math.random()*10,sx=cx+Math.cos(a)*r,sy=cy+(Math.random()-.5)*20,sz=cz+Math.sin(a)*r;G.pt.push({x:sx,y:sy,z:sz,vx:(cx-sx)*2.4,vy:(cy-sy)*2.4,vz:(cz-sz)*2.4,life:.4,max:.4,c:Math.random()<.3?[1,1,1]:C,s:1.3,g:0});}
  e.cfx=(e.cfx||0)-d;if(e.cfx<=0){e.cfx=.3;G.fxs.push({id:'cmark',x:e.x,y:e.floor+.5,z:e.z,ry:G.time*2,t:0,life:.35,s:1.6});}
  const cpn=I._c0!=null?((performance.now()/1000-I._c0)%1.5)/1.5:0;if(cpn<.3)e.thr=0;else if(cpn>.36&&!e.thr){e.thr=1;burst(cx,cy+8,cz,C,26,80,1.8,0);G.fxs.push({id:'ring',x:e.x,y:e.floor+.5,z:e.z,ry:0,t:0,life:.5,s:1.3,grow:2.4});shake(.5);tone([0,520,660,330][ph],0,.25,'triangle',.04,2);}}I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*2,d*2);
 // quicksand pits
 for(const Q of G.qs||[]){Q.t+=d;if(Q.t<Q.warn){if(Math.random()<.4)G.fxs.push({id:'mark',x:Q.x,y:fl+.4,z:Q.z,ry:0,t:0,life:.25,s:1.1});continue;}const qd=Math.hypot(p.x-Q.x,p.z-Q.z);if(qd<14&&p.y-fl<6){const k=1-qd/14;p.x+=(Q.x-p.x)/(qd||1)*20*k*d;p.z+=(Q.z-p.z)/(qd||1)*20*k*d;if(qd<3.5&&p.roll<=0)hurt(1,Q.x,Q.z);}
  if(G.pt.length<222)for(let i=0;i<2;i++){const a=Math.random()*6.283,r=3+Math.random()*11;G.pt.push({x:Q.x+Math.cos(a)*r,y:fl+.6,z:Q.z+Math.sin(a)*r,vx:-Math.sin(a)*r*2-Math.cos(a)*6,vy:1,vz:Math.cos(a)*r*2-Math.sin(a)*6,life:.5,max:.5,c:Math.random()<.5?[.85,.62,.35]:[.7,.48,.25],s:1.3,g:0});}if(Q.t>Q.warn+Q.life)Q.done=1;}
 if(G.qs)G.qs=G.qs.filter(Q=>!Q.done);
 if(G.storm>0){G.storm-=d;e.stT=(e.stT||0)-d;if(e.stT<=0){e.stT=ph===3?.3:.52;const a=Math.random()*6.283,R2=(AR.r-1)*BS,sx=AR.x*BS+Math.cos(a)*R2,sz=AR.z*BS+Math.sin(a)*R2,an=Math.atan2(p.x-sx,p.z-sz);G.orbs.push({x:sx,y:fl+6,z:sz,vx:Math.sin(an)*52,vz:Math.cos(an)*52,life:3,big:1,m:'scythe'});}}
 if(G.windCirc){const ax=AR.x*BS,az=AR.z*BS,rx=p.x-ax,rz=p.z-az,rr=Math.hypot(rx,rz)||1;p.x+=-rz/rr*11*d;p.z+=rx/rr*11*d;if(G.pt.length<215&&Math.random()<d*20){const a=Math.random()*6.283,r=Math.random()*AR.r*BS;G.pt.push({x:ax+Math.cos(a)*r,y:fl+2+Math.random()*20,z:az+Math.sin(a)*r,vx:-Math.sin(a)*60,vy:0,vz:Math.cos(a)*60,life:.6,max:.6,c:[1,.5,.35],s:1,g:0});}}
 const cyc=[0,['scythes','beam','rush','devils','topple'],['scythes','storm','beam','quicksand','devils','topple','rush'],['beam','storm','scythes','quicksand','devils','rush','topple']][ph],next=()=>go(BK.pick(e,cyc));
 if(e.state==='idle'){const a=G.time*.75;e.x+=(AR.x*BS+Math.cos(a)*28-e.x)*Math.min(1,d*1.6);e.z+=(AR.z*BS+Math.sin(a)*28-e.z)*Math.min(1,d*1.6);if(e.st>[0,1.4,1.1,.75][ph])next();}
 else if(e.state==='rush'){// turns into a sand gale and blows straight through you
  const n=ph+1,T=[0,1.15,1,.86][ph],k=Math.floor(e.st/T),u=e.st/T-k;I.roar=.8;if(k>=n){I.roar=0;go('idle');e.st=-.5;}
  else{if(e.k!==k+1){e.k=k+1;e.hitk=0;e.sx=e.x;e.sz=e.z;tone(300,0,.5,'sawtooth',.04,2);if(!e.tipR){e.tipR=1;toast('Sand rush! Step off the line!',1.4);}}
   if(u<.5){e.ra=Math.atan2(p.x+p.vx*.25-e.x,p.z+p.vz*.25-e.z);[e.ex,e.ez]=inArena(p.x+Math.sin(e.ra)*46,p.z+Math.cos(e.ra)*46,14);I.ry+=clamp(wrapA(e.ra-I.ry),-d*8,d*8);if(BK.every(e,d,12))BK.line(e.x,e.z,e.ra,Math.hypot(e.ex-e.x,e.ez-e.z),fl,.5);}
   else if(u<.85){const q=ease((u-.5)/.35);e.x=e.sx+(e.ex-e.sx)*q;e.z=e.sz+(e.ez-e.sz)*q;I.ry=e.ra;if(G.pt.length<226)for(let i=0;i<4;i++){const a=Math.random()*6.283;G.pt.push({x:e.x+Math.cos(a)*10,y:fl+2+Math.random()*34,z:e.z+Math.sin(a)*10,vx:-Math.sin(a)*70,vy:10,vz:Math.cos(a)*70,life:.5,max:.5,c:ph===3?[1,.5,.3]:ph===2?[.6,.95,.9]:[.95,.8,.5],s:1.9,g:0});}if(BK.every(e,d,10))G.haz.push({k:'sand',x:e.x,z:e.z,y:fl,t:0,T:.65});if(!e.hitk&&Math.hypot(p.x-e.x,p.z-e.z)<13&&p.y-fl<18&&p.roll<=0){e.hitk=1;hurt(1,e.x,e.z);}}}}
 else if(e.state==='scythes'){I.cast=1;const shots=ph===3?[.6,1.1,1.6]:[.6,1.2];for(let k=0;k<shots.length;k++)if(e.st>shots[k]&&e.fired<=k){e.fired=k+1;const n=ph>=2?7:5,base=Math.atan2(dx,dz)+(k%2?.12:0);for(let i=0;i<n;i++){const a=base+(i-(n-1)/2)*.2;G.orbs.push({x:e.x+Math.sin(a)*12,y:fl+8,z:e.z+Math.cos(a)*12,vx:Math.sin(a)*[0,42,48,56][ph],vz:Math.cos(a)*[0,42,48,56][ph],life:2.6,big:1,m:'scythe'});}tone(600,0,.25,'sawtooth',.03,1.8);burst(e.x,fl+30,e.z,[1,.9,.6],12,40,1.3,0);}
  if(e.st>shots[shots.length-1]+.6)next();}
 else if(e.state==='devils'){I.cast=1;if(e.st>.7&&!e.fired){e.fired=1;tone(180,0,.8,'sawtooth',.04,2);toast(ph===3?'Two dust devils!':'A dust devil! Keep moving!',1.3);for(let k=0;k<(ph===3?2:1);k++){const a=Math.random()*6.283,x=AR.x*BS+Math.cos(a)*40,z=AR.z*BS+Math.sin(a)*40,m=[];for(let j=0;j<16;j++)m.push(G.insts[G.insts.push(mkInst('sandmote',x,fl,z,0,'Still',{s:1.6}))-1]);(G.devils=G.devils||[]).push({x,z,y:fl,t:0,life:5.5,sp:ph===3?16:13,m});}insts=G.insts;}if(e.st>1.4)next();}
 else if(e.state==='storm'){I.cast=1;I.roar=.6;if(!e.fired){e.fired=1;G.storm=ph===3?4.5:3.6;toast('Sandstorm! Watch for the wind blades!',1.6);tone(90,0,4,'sawtooth',.05,.7);}if(e.st>1.2)next();}
 else if(e.state==='quicksand'){I.cast=1;if(e.st>.6&&!e.fired){e.fired=1;sfx('rumble');shake(.8);const pts=[[p.x,p.z]];for(let k=0;k<(ph===3?2:1);k++){const a=Math.random()*6.283,r=30+Math.random()*25;pts.push(inArena(p.x+Math.cos(a)*r,p.z+Math.sin(a)*r,12));}for(const [x,z] of pts)(G.qs=G.qs||[]).push({x,z,t:0,warn:.9,life:4.5});toast('Quicksand! Don\'t stand still!',1.3);}if(e.st>1.3)next();}
 else if(e.state==='topple'){const up=(G.obel||[]).filter(o=>o.up);if(up.length<=2&&!e.ob){go('scythes');return;}
  if(!e.ob){let best=up[0],bd=1e9;for(const o of up){const dd=Math.hypot(o.x-p.x,o.z-p.z);if(dd<bd){bd=dd;best=o;}}e.ob=best;e.oa=Math.atan2(p.x-best.x,p.z-best.z);best.I.ry=e.oa;}
  const o=e.ob;I.cast=1;if(e.st<1.1){if(((e.st*10)|0)!==e.k){e.k=(e.st*10)|0;for(let k=1;k<=6;k++)G.fxs.push({id:'mark',x:o.x+Math.sin(e.oa)*k*6,y:fl+.4,z:o.z+Math.cos(e.oa)*k*6,ry:0,t:0,life:.12,s:.45});}if(!e.fired){e.fired=1;tone(300,0,1,'sawtooth',.04,.5);burst(o.x,fl+30,o.z,[1,.9,.6],20,50,1.4);}o.I.fall=Math.sin(e.st*30)*.03;}
  else if(e.st<1.45){o.I.fall=Math.pow((e.st-1.1)/.35,2)*PI/2;}
  else if(e.fired<2){e.fired=2;o.I.fall=PI/2;o.up=false;shake(2.4);sfx('thud');G.hitstop=.06;for(let k=1;k<=6;k++)burst(o.x+Math.sin(e.oa)*k*6,fl+3,o.z+Math.cos(e.oa)*k*6,[.95,.8,.5],8,50,1.6,60);const ux=Math.sin(e.oa),uz=Math.cos(e.oa),rx=p.x-o.x,rz=p.z-o.z,along=rx*ux+rz*uz,off=Math.abs(rx*uz-rz*ux);if(along>-2&&along<38&&off<6&&p.roll<=0)hurt(1,o.x,o.z);}
  else if(e.st>2){e.ob=null;next();}}
 else if(e.state==='beam'){const R2=(AR.r-1)*BS,T=ph===3?2.3:3,span=ph===3?3.2:2.4;
  if(!e.fired){e.fired=1;e.bdir=Math.random()<.5?1:-1;e.ba0=Math.atan2(dx,dz)-e.bdir*span*.45;e.bhit=0;tone(400,0,1.3,'sawtooth',.03,2.2);if(!G.tipBeam){G.tipBeam=1;toast('Sun-eye beam! Hide behind an obelisk, jump it or roll!',2.6);}}
  const wind=1.3,ang=e.st<wind?e.ba0:e.ba0+e.bdir*span*Math.min(1,(e.st-wind)/T),sa=Math.sin(ang),ca=Math.cos(ang);I.ry=ang;
  let len=R2;for(const o of G.obel||[]){if(!o.up)continue;const ox=o.x-e.x,oz=o.z-e.z,al=ox*sa+oz*ca,pp=Math.abs(ox*ca-oz*sa);if(al>4&&pp<4.5&&al-3<len)len=al-3;}
  if(e.st<wind){I.beam=e.st/wind;if(((e.st*12)|0)!==e.k){e.k=(e.st*12)|0;for(let k=1;k*10<len;k++)G.fxs.push({id:'mark',x:e.x+sa*k*10,y:fl+.4,z:e.z+ca*k*10,ry:0,t:0,life:.1,s:.35});}
   if(G.pt.length<220)for(let i=0;i<3;i++){const a=Math.random()*6.283;G.pt.push({x:e.x+Math.cos(a)*14,y:I.y+52+Math.sin(a)*14,z:e.z+4,vx:-Math.cos(a)*40,vy:-Math.sin(a)*40,vz:0,life:.35,max:.35,c:[1,.9,.5],s:1.3,g:0});}}
  else if(e.st<wind+T){I.beam=1;if(!e.bI){e.bI=mkInst('sbeam',e.x,fl+3,e.z,ang,'Still',{s:1,len:1});G.insts.push(e.bI);insts=G.insts;shake(1);sfx('roar');}
   Object.assign(e.bI,{x:e.x+sa*4,y:fl+3,z:e.z+ca*4,ry:ang,len:Math.max(.05,(len-4)/60)});shake(.25);
   if(G.pt.length<226)for(let i=0;i<4;i++){const r=4+Math.random()*(len-4);G.pt.push({x:e.x+sa*r,y:fl+2,z:e.z+ca*r,vx:(Math.random()-.5)*20,vy:20+Math.random()*20,vz:(Math.random()-.5)*20,life:.4,max:.4,c:Math.random()<.5?[1,.95,.7]:[1,.6,.2],s:1.4,g:40});}
   if(G.pt.length<228){const ey=I.y+52;for(let i=0;i<2;i++){const f=Math.random();G.pt.push({x:e.x+sa*(4+f*6),y:ey+(fl+3-ey)*f,z:e.z+ca*(4+f*6),vx:0,vy:0,vz:0,life:.12,max:.12,c:[1,1,.8],s:2,g:0});}}
   if(len<R2-1&&Math.random()<.5)burst(e.x+sa*len,fl+6,e.z+ca*len,[1,.85,.4],3,40,1.2,0);
   const px=p.x-e.x,pz=p.z-e.z,al=px*sa+pz*ca,pp=Math.abs(px*ca-pz*sa);if(!e.bhit&&al>4&&al<len&&pp<3.4&&p.y-fl<7&&p.roll<=0){e.bhit=1;hurt(1,e.x,e.z);}}
  else{I.beam=Math.max(0,1-(e.st-wind-T)*3);if(e.bI){G.insts=G.insts.filter(q=>q!==e.bI);insts=G.insts;e.bI=null;}if(e.st>wind+T+.5)next();}}
 else if(e.state==='trans'){I.roar=1;shake(.6);if(e.st>1&&!e.fired){e.fired=1;djinnSwap(e,e.nph);sfx('roar');G.hitstop=.08;burst(e.x,fl+40,e.z,e.ph===2?[.4,.9,.85]:[1,.35,.25],70,110,2.4,0);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2.2,grow:4});toast(e.ph===2?'Sirocco\'s mask cracks! The sand turns to glass!':'The mask shatters! A red storm rises!',2.4);for(const o of G.obel||[])if(!o.up){o.up=true;o.I.fall=0;burst(o.x,fl+10,o.z,[.95,.8,.5],24,50,1.6,40);}if(e.ph===3){G.windCirc=1;shake(2.5);}}if(e.st>2){e.cyc=0;next();}}
 else next();
 e.y=fl;Object.assign(I,{x:e.x,y:fl+4+Math.sin(G.time*1.5)*2,z:e.z});}
function stepBramble(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;
 if(e.state==='wait'){I.anim='Idle';if(dist<(AR.r-3)*BS&&Math.abs(p.y-e.y)<16){e.state='cine';G.lockC={x:e.home[0],z:e.home[1],r:(AR.r-.7)*BS};$('bossn').textContent='Bramble Unbound';startCine(e,'bramble');}return;}
 if(e.state==='cine')return;
 $('bossfill').style.width=(Math.max(0,e.hp)/e.max*100)+'%';
 I.ry+=clamp(wrapA(Math.atan2(dx,dz)-I.ry),-d*1.1,d*1.1);const rage=e.hp<=e.max/2;e.tired=Math.max(0,(e.tired||0)-d);
 if(rage&&!e.raged){e.raged=1;toast('Bramble Unbound is enraged!',2);shake(1.6);burst(e.x,e.y+40,e.z,[1,.5,.15],40,80,2);}
 const go=(s,a)=>{e.state=s;e.st=0;e.fired=0;I.anim=a;I.t=0;};
 if(e.state==='idle'){I.anim='Idle';if(e.st>(rage?.8:1.3)){const cyc=rage?['swipe','thorns','roar','swipe','ultimate','thorns']:['swipe','thorns','swipe','roar'];const n=cyc[(e.cyc=(e.cyc||0)+1)%cyc.length];go(n,n==='swipe'?'Swipe':n==='ultimate'?'Ultimate':'Roar');if(n==='swipe')toast('Vine sweep! Jump!',1);}return;}
 if(e.state==='swipe'){if(e.st>.95&&!e.fired){e.fired=1;G.rings.push({x:e.x,y:e.y,z:e.z,r:20,v:68,life:1.05,big:1});shake(1.2);burst(e.x,e.y+2,e.z,[.6,.4,.25],20,60,1.6);}
  if(rage&&e.st>1.45&&e.fired===1){e.fired=2;G.rings.push({x:e.x,y:e.y,z:e.z,r:20,v:80,life:.95,big:1});shake(.8);}if(e.st>2.2)go('idle','Idle');return;}
 if(e.state==='thorns'){if(e.st>.6&&!e.fired){e.fired=1;sfx('rumble');dropHaz('thorn',rage?6:4,p.x+p.vx*.4,p.z+p.vz*.4,1.15,[12,28]);}if(e.st>1.9)go('idle','Idle');return;}
 if(e.state==='roar'){if(e.st>.8&&!e.fired){e.fired=1;sfx('roar');shake(1);for(const a of [-1,1]){const an=I.ry+a*1.1,x=e.x+Math.sin(an)*36,z=e.z+Math.cos(an)*36;if(groundAt(x,z,LH*BS)>0&&waterTop(x,z)==null&&G.en.filter(q=>!q.dead&&q.t!=='bramble').length<5){const m=spawnEnemy(a<0?'burr':'slime',x,z,a<0?[x-30,x+30]:null);burst(m.x,m.y+4,m.z,[1,.6,.2],12,30,1.3);}}}if(e.st>2)go('idle','Idle');return;}
 if(e.state==='ultimate'){if(e.st>1.6&&!e.fired){e.fired=1;shake(2.2);G.hitstop=.06;G.rings.push({x:e.x,y:e.y,z:e.z,r:20,v:60,life:1.2,big:1});for(let k=0;k<8;k++){const an=k/8*6.283,x=e.x+Math.cos(an)*44,z=e.z+Math.sin(an)*44;const y=groundAt(x,z,LH*BS);if(y>0&&waterTop(x,z)==null)G.haz.push({k:'thorn',x,z,y,t:0,T:.7});}}
  if(e.st>1.75&&e.fired===1){e.fired=2;G.rings.push({x:e.x,y:e.y,z:e.z,r:20,v:85,life:1,big:1});}
  if(e.st>3.4){go('idle','Idle');e.st=-1.6;e.tired=2.6;toast('It is worn out! Hit it hard!',1.6);}return;}
 go('idle','Idle');}
/* ===== BOSS KIT: what every boss and mini boss shares ===== */
// break meter (hits fill it; full = the boss is stunned and takes double damage), varied attack order, retry point at the arena,
// short intro on a retry, hearts at phase changes, slow-motion finish and a result card with a rank
const BOSSN={queen:'Queen Gloop',matriarch:'Hex Owl Matriarch',bramble:'Bramble Unbound',wyrm:'Mossjaw',titan:'Prismarch',djinn:'Sirocco',rime:'Rimefang',gloom:'Gloomwing',shardback:'Prism Shardback',scorpk:'Sandstorm Emperor',jarl:'Jarl Brumtusk'};
const BK={f:null,slow:0,hist:[],ht:0,lt:0,seen:{},ar:null,
 // states in which a full meter may stop the boss
 SAFE:{queen:['hop','spit'],matriarch:['volley','hop','nova','feathers','summon'],bramble:['idle'],titan:['idle'],djinn:['idle'],rime:['stalk'],wyrm:['rise','spit'],gloom:['hover'],shardback:['idle'],scorpk:['idle'],jarl:['idle']},
 max:e=>e.bkM||(e.bkM=e.max*.2),
 hit(e,dmg){if(!BOSSN[e.t]||e.brk>0||e.brP||e.ult||['dazed','stuck','dizzy','trans','break'].includes(e.state))return;const M=BK.max(e);e.bk=Math.min(M,(e.bk||0)+Math.max(.5,dmg)*(wepNow().type==='hammer'?1.5:1));if(e.bk>=M){e.brP=1;tone(880,0,.12,'triangle',.05);tone(1320,.08,.2,'triangle',.05);}},
 pop(t){const el=$('brkt');if(!el)return;el.textContent=t;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');},
 stars(e,h,r,d){if(G.pt.length<228&&Math.random()<d*22){const a=G.time*6+Math.floor(Math.random()*3)*2.094;G.pt.push({x:e.x+Math.cos(a)*r,y:e.y+h,z:e.z+Math.sin(a)*r,vx:-Math.sin(a)*14,vy:1,vz:Math.cos(a)*14,life:.4,max:.4,c:[1,.9,.3],s:1.8,g:0});}},
 // true while the boss is stunned (its own code does not run then)
 hold(e,d){if(!BOSSN[e.t])return false;const I=e.I,p=G.p;
  if(e.brk>0){e.brk-=d;const big={titan:46,djinn:52,bramble:60,queen:34,matriarch:44}[e.t]||e.eh+6;BK.stars(e,big,e.r*.9+4,d);I.tint=[1,.85,.3,.16+.1*Math.sin(G.time*14)];
   if(e.t==='queen'){I.qy=Math.max(0,(I.qy||0)-d*30);I.sq=.82+Math.sin(G.time*9)*.05;I.ry+=d*2;e.safe=true;}
   else if(e.t==='titan'){e.lift=Math.max(-7,(e.lift||0)-d*30);for(const f of e.fists){f.busy=1;f.y+=(e.floor+6-f.y)*Math.min(1,d*9);}I.charge=0;I.roar=0;titanPose(e,d);}
   else if(e.t==='djinn'){I.y+=(e.floor-7-I.y)*Math.min(1,d*7);I.cast=I.roar=0;}
   else if(e.t==='gloom'){e.y+=(e.gy+1-e.y)*Math.min(1,d*7);I.flap=2;I.dive=0;}
   else if(e.t==='matriarch'){I.act='';I.anim='Hurt';I.tuck=I.spin=0;}
   else if(e.t==='jarl')I.anim='Dizzy';else{I.anim='Idle';I.spd=0;}
   if(e.t!=='djinn'&&e.t!=='titan')Object.assign(I,{x:e.x,y:e.y,z:e.z});
   if(e.brk<=0){e.brk=0;e.bk=0;e.bkM=Math.min(e.max*.34,BK.max(e)*1.2);I.tint=null;e.st=0;e.fired=0;if(e.t==='titan'){e.lift=0;for(const f of e.fists)f.busy=0;}burst(e.x,e.y+10,e.z,[1,.9,.5],30,80,2);G.fxs.push({id:'ring',x:e.x,y:(e.floor??e.gy??e.y)+.5,z:e.z,ry:0,t:0,life:.4,s:1.4,grow:2.6});shake(.8);const L=Math.hypot(p.x-e.x,p.z-e.z)||1;if(L<34){p.vx=(p.x-e.x)/L*95;p.vz=(p.z-e.z)/L*95;p.vy=34;p.ground=false;p.inv=Math.max(p.inv,.5);}}
   return true;}
  if(BK.ultStep(e,d))return true;
  if(e.brP&&!e.air&&(BK.SAFE[e.t]||[]).includes(e.state)&&!(e.t==='queen'&&(I.qy||0)>.6)&&!(e.t==='wyrm'&&e.st<.3)){e.brP=0;BK.pop('BREAK!');shake(2);G.hitstop=.12;sfx('breakk');const top=e.t==='wyrm'?e.y:e.y+16;burst(e.x,top,e.z,[1,.95,.6],50,110,2.4);G.fxs.push({id:'ring',x:e.x,y:e.y+.5,z:e.z,ry:0,t:0,life:.5,s:1.6,grow:3});if(!BK.tip){BK.tip=1;toast('You broke its guard! Hit it now for double damage!',2.2);}
   if(e.t==='rime'){e.state='dazed';e.st=0;e.fired=0;e.dz=3.6;e.bk=0;e.bkM=Math.min(e.max*.34,BK.max(e)*1.2);return false;}
   if(e.t==='wyrm'){// the head crashes down between its pool and the middle of the arena
    const P=AR.pools[e.pool],px=P[0]*BS,pz=P[1]*BS,a=Math.atan2(AR.x*BS-px,AR.z*BS-pz);e.tgt=[px+Math.sin(a)*32,pz+Math.cos(a)*32];e.state='lunge';e.st=.81;e.fired=1;e.bk=0;e.bkM=Math.min(e.max*.34,BK.max(e)*1.2);return false;}
   e.brk=3.4;return true;}
  return false;},
 // next attack: never one of the last two, if there is a choice
 pick(e,list){let c=list.filter(n=>n!==e.l1&&n!==e.l2);if(!c.length)c=list.filter(n=>n!==e.l1);if(!c.length)c=list;const n=c[Math.floor(Math.random()*c.length)];e.l2=e.l1;e.l1=n;e.cyc=(e.cyc||0)+1;return n;},
 line(x,z,a,len,y,s=.45,id='mark'){for(let k=1;k*11<len;k++)G.fxs.push({id,x:x+Math.sin(a)*k*11,y:y+.4,z:z+Math.cos(a)*k*11,ry:G.time*3,t:0,life:.12,s});},
 every(e,d,n){return Math.floor(e.st*n)!==Math.floor((e.st-d)*n);},
 boss(){return sndBoss();},
 tick(d){const p=G.p;if(!p)return;if(G.time<BK.lt-1){stage.classList.remove('ult');BK.f=null;BK.hist=[];BK.slow=0;}BK.lt=G.time;const b=BK.boss();
  if(!G.lockC&&p.ground&&!p.onDyn&&!p.swim&&!G.ride){BK.ht-=d;if(BK.ht<=0){BK.ht=.4;BK.hist.push([p.x,p.y,p.z]);if(BK.hist.length>5)BK.hist.shift();}}
  if(b&&b.state!=='wait'&&(!BK.f||BK.f.e!==b)){BK.f={e:b,t:0,hits:0,h:0,fy:b.floor??b.gy??(b.t==='wyrm'||b.t==='rime'?AR.h*BS:b.y)};// retry point: where you stood a moment before the fight
   const q=BK.hist[0];if(q&&groundAt(q[0],q[2],q[1]+4)>-900)G.cp={x:q[0],y:q[1],z:q[2]};BK.seen[b.t]=1;if(b.t==='rime'&&!BK.ar)BK.saveArena();}
  const f=BK.f;if(!f){return;}
  if(f.e.dead){if(f.e.ult)BK.ultEnd(f.e);BK.finish(f);BK.f=null;return;}if(f.e.state==='wait'){BK.f=null;return;}f.t+=d;if(f.e.t==='titan')f.fy=f.e.floor;BK.dodge(d);const q=f.e.hp/f.e.max;
  for(const lim of [.66,.33])if(q<=lim&&f.h<(lim<.5?2:1)){f.h=lim<.5?2:1;BK.slow=.5;shake(1.6);if(p.hp<maxHP()){const a=Math.random()*6.283;addPk('heart',f.e.x,f.e.y+16,f.e.z);const k=G.pk[G.pk.length-1];k.vx=(p.x-f.e.x)*.35+Math.sin(a)*14;k.vz=(p.z-f.e.z)*.35+Math.cos(a)*14;k.vy=62;}}
  const el=$('bbrk');if(el){const M=BK.max(f.e),w=f.e.brk>0?f.e.brk/3.4*100:(f.e.bk||0)/M*100;el.firstElementChild.style.width=w+'%';el.classList.toggle('full',!!f.e.brP||f.e.brk>0);}},
 finish(f){const e=f.e,p=G.p,t=Math.round(f.t),r=f.hits===0?'S':f.hits<=2?'A':f.hits<=4?'B':'C',B=SAVE.best=SAVE.best||{},o=B[e.t],rk='SABC',nb=!o||rk.indexOf(r)<rk.indexOf(o.r)||r===o.r&&t<o.t;if(nb)B[e.t]={r,t,h:f.hits};saveGear();
  BK.slow=1.1;G.orbs=[];const n={S:24,A:14,B:8,C:4}[r];for(let k=0;k<n;k++){const a=k/n*6.283;addPk('gem',e.x,(e.y||p.y)+12,e.z);const g=G.pk[G.pk.length-1];g.vx=Math.cos(a)*(18+k%3*9);g.vz=Math.sin(a)*(18+k%3*9);g.vy=62;G.gemTotal++;}
  const el=$('bres');if(el){el.innerHTML=`<small>Defeated</small><b>${BOSSN[e.t]}</b><div><span>Time <i>${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}</i></span><span>Hits taken <i>${f.hits}</i></span><em class="r${r}">${r}</em></div><u>${nb?(o?'New best!':'+'+n+' gems'):'Best: '+o.r+' · '+Math.floor(o.t/60)+':'+String(o.t%60).padStart(2,'0')}</u>`;el.classList.add('on');clearTimeout(BK.rt);BK.rt=setTimeout(()=>el.classList.remove('on'),6500);}},
 // Rimefang breaks pillars and freezes the floor: put it all back for the next try
 saveArena(){const A=AR,q=[];for(let z=Math.floor(A.z-A.r);z<=A.z+A.r;z++)for(let x=Math.floor(A.x-A.r);x<=A.x+A.r;x++)for(let y=A.h-1;y<Math.min(LH,A.h+9);y++)q.push(gget(x,y,z));BK.ar={q,x:A.x,z:A.z};},
 loadArena(){const A=AR,S=BK.ar;if(!S||S.x!==A.x||S.z!==A.z)return;let i=0;for(let z=Math.floor(A.z-A.r);z<=A.z+A.r;z++)for(let x=Math.floor(A.x-A.r);x<=A.x+A.r;x++)for(let y=A.h-1;y<Math.min(LH,A.h+9);y++)gset(x,y,z,S.q[i++]);rebuildAt(Math.floor(A.x-A.r-1),Math.floor(A.z-A.r-1),Math.ceil(A.x+A.r+1),Math.ceil(A.z+A.r+1));},
 respawn(){G.orbs=[];G.rings=[];BK.f=null;BK.slow=0;for(const e of G.en)if(!e.dead&&BOSSN[e.t]){if(e.ult)BK.ultEnd(e);e.ultT=0;e.bk=e.brk=e.brP=0;e.bkM=0;e.l1=e.l2=null;e.air=0;e.st=0;if(e.state==='wait'&&e.home){e.x=e.home[0];e.z=e.home[1];Object.assign(e.I,{x:e.x,z:e.z,tint:null});}}
  const w=G.rime;if(w&&!w.dead&&w.state!=='wait'){Object.assign(w,{hp:w.max,state:'wait',st:0,alt:0,ph:1,cyc:0,airHits:0,x:w.home[0],z:w.home[1],fired:0});w.I.s=0;w.I.tint=null;w.I.plates=6;G.rimeBliz=0;G.rimeDirty=null;G.lockC=null;$('boss').classList.remove('on');BK.loadArena();}}};
window.BK=BK;
/* ----- ultimates: one named attack per boss that fills the whole arena; afterwards the boss is worn out ----- */
const UL={R:()=>G.lockC.r,fl:(x,z)=>{const y=groundAt(x,z,(BK.f?BK.f.fy:G.p.y)+22);return y;},
 haz(k,x,z,delay,T,o){const L=G.lockC;if(!L||Math.hypot(x-L.x,z-L.z)>L.r-3||G.haz.length>150)return;const y=UL.fl(x,z);if(y<-900||waterTop(x,z)!=null||Math.abs(y-BK.f.fy)>14)return;G.haz.push({k,x,z,y,t:-delay,T,...o});},
 // a moving wall of balls with one gap
 wall(S,u,every,n,v,m,cold){const k=Math.floor(u/every);if(k===S.k||k>=n)return;S.k=k;const L=G.lockC,R=L.r-2,a=(S.a=(S.a??Math.random()*6.283)+PI/2+(k%2?PI:0)),dx=Math.sin(a),dz=Math.cos(a),gap=(Math.random()*2-1)*R*.5;tone(170,0,.5,'sawtooth',.05,1.6);shake(.6);
  for(let l=-R;l<=R;l+=8.5){if(Math.abs(l-gap)<15)continue;const q=Math.sqrt(Math.max(0,R*R-l*l));if(q<8)continue;G.orbs.push({x:L.x-dx*q+dz*l,y:BK.f.fy+7,z:L.z-dz*q-dx*l,vx:dx*v,vz:dz*v,life:2*q/v,m,cold});}
  for(let q=0;q<3;q++)G.fxs.push({id:'aimmark',x:L.x+dz*gap-dx*(26-q*18),y:BK.f.fy+.5,z:L.z-dx*gap-dz*(26-q*18),ry:a,t:0,life:.9,s:1.1});}};
const ULT={
 queen:{n:'Royal Goo Tsunami',h:'Run through the gaps!',T:8.6,f(e,u,d,S){UL.wall(S,u,1.55,5,43,'goob');e.I.sq=.86+.14*Math.sin(u*8);e.I.ry+=d*3;}},
 matriarch:{n:'Thousand Eyes',h:'Keep moving off the lines!',T:7.4,f(e,u,d,S){const k=Math.floor(u/.62);e.I.act='nova';e.I.actT=.4+.3*Math.sin(u*5);if(k!==S.k&&u<6.4){S.k=k;const p=G.p,a=Math.random()*PI,cx=p.x+p.vx*.3,cz=p.z+p.vz*.3;tone(600+k*40,0,.2,'sine',.05,.6);for(let q=-7;q<=7;q++)UL.haz('hex',cx+Math.sin(a)*q*14,cz+Math.cos(a)*q*14,Math.abs(q)*.035,.95);}}},
 wyrm:{n:'Wrath of the Bog',h:'Stand where no thorns grow!',T:7.6,f(e,u,d,S){const k=Math.floor(u/1.45),L=G.lockC;e.I.jaw=.9;e.I.frill=1;e.I.thrash=.5;e.y=e.wy+27+Math.sin(u*3)*2;wyrmBody(e);if(k!==S.k&&k<5){S.k=k;S.s=S.s==null?Math.atan2(G.p.x-L.x,G.p.z-L.z)+.8:S.s+(Math.random()<.5?1:-1)*(.8+Math.random()*.5);sfx('rumble');for(let r=12;r<L.r;r+=13){const n=Math.ceil(r*6.283/15);for(let i=0;i<n;i++){const a=i/n*6.283;if(Math.abs(wrapA(a-S.s))<.52)continue;UL.haz('thorn',L.x+Math.sin(a)*r,L.z+Math.cos(a)*r,0,1.12);}}}}},
 titan:{n:'Prism Lattice',h:'Step onto the free squares!',T:8,f(e,u,d,S){const k=Math.floor(u/1.4),L=G.lockC;e.I.roar=1;e.lift=9;for(const f of e.fists){f.busy=1;f.y+=(e.floor+58-f.y)*Math.min(1,d*4);f.I.rx=u*4;}titanPose(e,d);if(k!==S.k&&k<5){S.k=k;tone(520+k*90,0,.4,'triangle',.05,1.5);const c=18,n=Math.ceil(L.r/c);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if((i+j+k)&1)UL.haz('crys',L.x+i*c,L.z+j*c,0,1.1,{up:k%2});}}},
 djinn:{n:'Eye of the Storm',h:'Stay inside the calm circle!',T:9,f(e,u,d,S){const L=G.lockC,p=G.p,rr=S.r=u<1.6?26:Math.max(16,26-(u-1.6)*1.6);e.I.cast=1;e.I.roar=1;e.I.y=e.floor+8+Math.sin(u*3)*3;if(S.x==null){S.x=L.x;S.z=L.z;S.tx=L.x;S.tz=L.z;S.o=0;}if(u>1.6&&Math.hypot(S.tx-S.x,S.tz-S.z)<2){const a=Math.random()*6.283,r=Math.random()*(L.r-24);S.tx=L.x+Math.sin(a)*r;S.tz=L.z+Math.cos(a)*r;}
   const q=Math.hypot(S.tx-S.x,S.tz-S.z)||1,v=Math.min(q,23*d);S.x+=(S.tx-S.x)/q*v;S.z+=(S.tz-S.z)/q*v;if(BK.every(S,d,14))G.fxs.push({id:'cmark',x:S.x,y:e.floor+.5,z:S.z,ry:u*2,t:0,life:.1,s:rr/16});
   if(G.pt.length<228)for(let i=0;i<5;i++){const a=Math.random()*6.283,r=rr+Math.random()*(L.r);const x=S.x+Math.cos(a)*r,z=S.z+Math.sin(a)*r;G.pt.push({x,y:e.floor+Math.random()*26,z,vx:-Math.sin(a)*130,vy:0,vz:Math.cos(a)*130,life:.45,max:.45,c:i%2?[.95,.75,.45]:[1,.55,.35],s:1.8,g:0});}
   const out=Math.hypot(p.x-S.x,p.z-S.z)>rr+2;S.o=out&&u>1.8?S.o+d:Math.max(0,S.o-d*2);if(S.o>.55){S.o=0;hurt(1,2*p.x-S.x,2*p.z-S.z);}}},
 rime:{n:'Absolute Zero',h:'Hide behind an ice pillar!',T:8,f(e,u,d,S){const I=e.I,p=G.p,L=G.lockC,fl=AR.h*BS;I.jaw=.9;I.rear=Math.min(1,u*2);if(!S.up){S.up=1;S.n=0;S.c=[];const a0=Math.random()*6.283;for(let k=0;k<9&&S.c.length<5;k++){const a=a0+k*.8,x=e.x+Math.sin(a)*48,z=e.z+Math.cos(a)*48;if(Math.hypot(x-L.x,z-L.z)>L.r-24||Math.hypot(x-p.x,z-p.z)<13)continue;const bx=Math.floor(x/BS),bz=Math.floor(z/BS);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let y=AR.h;y<AR.h+5-((i*j)&1);y++)gset(bx+i,y,bz+j,y===AR.h+4?33:35);rebuildAt(bx-2,bz-2,bx+2,bz+2);S.c.push([x,z]);burst(x,fl+6,z,[.8,.95,1],30,70,2,90);}LF.dirty=1;LF.unstick();sfx('rumble');shake(1.5);}
   const at=[3.7,6.9][S.n];if(at!=null){const q=clamp(1-(at-u)/2.6,0,1);if(G.pt.length<226)for(let i=0;i<4;i++){const a=Math.random()*6.283,r=20+(1-q)*60;G.pt.push({x:e.x+Math.cos(a)*r,y:fl+4+Math.random()*34,z:e.z+Math.sin(a)*r,vx:-Math.cos(a)*r*2,vy:0,vz:-Math.sin(a)*r*2,life:.4,max:.4,c:[.7,.93,1],s:1.6+q,g:0});}shake(q*.5);
    if(u>=at){S.n++;sfx('roar');shake(3);G.hitstop=.08;const fx=$('flashfx');fx.classList.add('on');setTimeout(()=>fx.classList.remove('on'),110);for(let k=0;k<3;k++)G.fxs.push({id:'fwave',x:e.x,y:fl+1+k*5,z:e.z,ry:k,t:0,life:.8,s:.5,grow:9});if(!rimeBlocked(e.x,e.z,fl+8,p.x,p.z)){p.inv=0;hurt(1,e.x,e.z);coldAdd(.4);}else toast('Safe behind the ice!',1);}}}},
 gloom:{n:'Night Terror',h:'Slip between the claw marks!',T:6.8,f(e,u,d,S){const I=e.I,L=G.lockC;G.dark=u<6.2?1:0;I.flap=14;I.red=1;e.y+=(e.gy+34-e.y)*Math.min(1,d*3);const k=Math.floor(u/1.2);if(k!==S.k&&k<5){S.k=k;S.a=(S.a??0)+1.1;tone(1500,0,.3,'square',.035,.4);const off=(k%2)*13;for(let r=-L.r;r<=L.r;r+=26)for(let q=-L.r;q<=L.r;q+=14)UL.haz('hex',L.x+Math.sin(S.a)*(r+off)+Math.cos(S.a)*q,L.z+Math.cos(S.a)*(r+off)-Math.sin(S.a)*q,(q+L.r)*.0035,1);}}},
 shardback:{n:'Shard Hurricane',h:'Circle with the spiral!',T:6.6,f(e,u,d,S){const I=e.I;I.rear=1;I.ry+=d*(u<3.3?3:-3);S.c=(S.c||0)-d;if(u>.8&&u<6&&S.c<=0){S.c=.16;const a0=u<3.3?u*1.2:7.92-u*1.2;for(let k=0;k<3;k++){const a=a0+k*2.094;G.orbs.push({x:e.x+Math.sin(a)*12,y:e.y+7,z:e.z+Math.cos(a)*12,vx:Math.sin(a)*35,vz:Math.cos(a)*35,life:2.3,m:'shardp'});}if(Math.random()<.3)tone(1500,0,.05,'square',.02);}}},
 scorpk:{n:'Sand Maelstrom',h:'Fight the pull and dodge the bursts!',T:7,f(e,u,d,S){const I=e.I,p=G.p,L=G.lockC;I.sting=.8+.2*Math.sin(u*9);I.ry+=d*4;const dx=e.x-p.x,dz=e.z-p.z,q=Math.hypot(dx,dz)||1;if(u>.7&&q>9&&p.roll<=0){p.x+=dx/q*9*d;p.z+=dz/q*9*d;}if(u>.7&&q<12&&p.y-e.y<12&&p.roll<=0)hurt(1,e.x,e.z);
   S.c=(S.c||0)-d;if(u<6&&S.c<=0){S.c=.17;for(const o of [0,3.1416]){const r=14+(u*21+o*9)%(L.r-14),a=u*2.6+o;UL.haz('sand',e.x+Math.sin(a)*r,e.z+Math.cos(a)*r,0,.95);}}if(G.pt.length<226)for(let i=0;i<3;i++){const a=Math.random()*6.283,r=20+Math.random()*40;G.pt.push({x:e.x+Math.cos(a)*r,y:e.y+1+Math.random()*6,z:e.z+Math.sin(a)*r,vx:-Math.cos(a)*40-Math.sin(a)*70,vy:4,vz:-Math.sin(a)*40+Math.cos(a)*70,life:.6,max:.6,c:[.95,.8,.5],s:1.5,g:0});}}},
 jarl:{n:'Anchor Storm',h:'Jump over the chain!',T:8.2,f(e,u,d,S){const I=e.I,p=G.p,L=G.lockC,g=e.gy;I.anim='Idle';if(S.a==null){S.a=Math.atan2(p.x-e.x,p.z-e.z)+PI;S.h=0;}const on=u>1&&u<7.6,dir=u<4.3?1:-1,rate=on?Math.min(1,Math.abs(u-4.3)*2,(u-1)*1.5)*(2.3+u*.12):0;S.a+=dir*rate*d;I.ry=S.a;I.noA=1;I.anim='Sweep';I.k=.42;I.root=0;
   let len=20;while(len<120&&Math.hypot(e.x+Math.sin(S.a)*len-L.x,e.z+Math.cos(S.a)*len-L.z)<L.r-2)len+=3;len*=Math.min(1,u);Object.assign(e.aI,{x:e.x+Math.sin(S.a)*len,y:g+4,z:e.z+Math.cos(S.a)*len,ry:S.a,s:.8});e.ch.forEach((c,i)=>{const q=(i+.8)/9.6*len;Object.assign(c,{x:e.x+Math.sin(S.a)*q,y:g+4+Math.sin(u*20+i)*.4,z:e.z+Math.cos(S.a)*q,ry:S.a,s:1.2});});
   if(G.pt.length<224&&on)for(let i=0;i<2;i++){const q=Math.random()*len;G.pt.push({x:e.x+Math.sin(S.a)*q,y:g+1,z:e.z+Math.cos(S.a)*q,vx:0,vy:16,vz:0,life:.4,max:.4,c:[.85,.96,1],s:1.6,g:30});}
   const rx=p.x-e.x,rz=p.z-e.z,al=rx*Math.sin(S.a)+rz*Math.cos(S.a),off=Math.abs(rx*Math.cos(S.a)-rz*Math.sin(S.a));if(on&&al>6&&al<len+8&&off<(al>len-10?8:3.4)&&p.y-g<8&&p.roll<=0)hurt(1,2*p.x-e.x,2*p.z-e.z);if(u>8)FR.jarlHide(e);}}};
BK.LIM={gloom:.42,shardback:.42,scorpk:.42,jarl:.42};
BK.ultGo=e=>{const Q=ULT[e.t];e.ult={t:0,S:{st:0}};e.brP=0;const el=$('ultb');if(el){el.innerHTML='<b>'+Q.n+'</b><span>'+Q.h+'</span>';el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}stage.classList.add('ult');sfx('ult');sfx('roar');shake(1.6);BK.slow=.45;G.fxs.push({id:'ring',x:e.x,y:BK.f.fy+.5,z:e.z,ry:0,t:0,life:.7,s:1.6,grow:5});};
BK.ultEnd=(e,ok)=>{const n=e.t;e.ult=null;e.ultT=24;stage.classList.remove('ult');const el=$('ultb');if(el)el.classList.remove('on');G.dark=0;for(const q of G.en)if(!q.dead&&q.I)q.I.tint=null;if(n==='jarl'){FR.jarlHide(e);e.I.noA=null;}if(!ok)return;BK.pop('WORN OUT!');sfx('worn');if(n==='titan'){e.lift=0;e.I.roar=0;}if(n==='rime'){e.state='dazed';e.st=0;e.fired=0;e.dz=3.4;e.I.rear=0;}else if(n==='wyrm'){e.brP=1;e.state='rise';e.st=.4;}else e.brk=3;};
BK.ultStep=(e,d)=>{const Q=ULT[e.t];if(!Q||!BK.f||BK.f.e!==e)return false;const I=e.I;
 if(e.ult){const U=e.ult,p=U.t;U.t+=d;U.S.st=U.t;Q.f(e,U.t,d,U.S);I.tint=[1,.3,.2,.1+.08*Math.sin(G.time*12)];if(!['titan','djinn','wyrm','rime'].includes(e.t))Object.assign(I,{x:e.x,y:e.y,z:e.z});if(U.t>=Q.T)BK.ultEnd(e,true);return true;}
 e.ultT=(e.ultT??0)-d;if(e.ultT>0||e.hp>e.max*(BK.LIM[e.t]||.36)||e.air||!(BK.SAFE[e.t]||[]).includes(e.state)||e.t==='queen'&&(I.qy||0)>.6||e.t==='wyrm'&&(e.state!=='spit'||e.st<.1))return false;
 if(['titan','matriarch'].includes(e.t)&&e.ph<3||e.t==='djinn'&&e.ph<3)return false;BK.ultGo(e);return true;};
/* perfect dodge: roll at the last moment and time slows, the break meter jumps up */
BK.danger=()=>{const p=G.p,f=BK.f;for(const o of G.orbs)if(!o.fake&&Math.hypot(o.x-p.x,o.z-p.z)<10&&Math.abs(o.y-p.y-5)<14)return true;for(const r of G.rings)if(r.life>0&&p.y-r.y<4&&Math.abs(Math.hypot(p.x-r.x,p.z-r.z)-r.r)<8)return true;
 for(const h of G.haz)if(!h.done&&h.k!=='pud'&&h.t>0&&h.T-h.t<.24&&Math.hypot(p.x-h.x,p.z-h.z)<10&&Math.abs(p.y-h.y)<10)return true;if(f&&f.v>58&&f.v<900&&Math.hypot(f.e.x-p.x,f.e.z-p.z)<f.e.r+17&&Math.abs((f.e.alt||0)+f.e.y-p.y)<26)return true;return false;};
BK.dodge=d=>{const p=G.p,f=BK.f,e=f.e;f.v=Math.hypot(e.x-(f.lx??e.x),e.z-(f.lz??e.z))/Math.max(d,.001);f.lx=e.x;f.lz=e.z;if(!(p.roll>0)){f.dg=0;return;}if(f.dg||p.roll<.18)return;if(!BK.danger())return;f.dg=1;f.pd=(f.pd||0)+1;BK.slow=.42;p.inv=Math.max(p.inv,.6);BK.pop('PERFECT!');sfx('perfect');burst(p.x,p.y+6,p.z,[.6,.95,1],24,60,1.5,0);G.fxs.push({id:'ring',x:p.x,y:p.y+.5,z:p.z,ry:0,t:0,life:.4,s:.7,grow:2.6});
 if(!e.ult&&!(e.brk>0)&&!e.brP){const M=BK.max(e);e.bk=Math.min(M,(e.bk||0)+M*.28);if(e.bk>=M)e.brP=1;}if(!BK.tipD){BK.tipD=1;toast('Perfect dodge! It fills the yellow break bar.',2);}};
/* Queen Gloop: three phases, always on the move. Hop chase, big slam (dizzy after), a chain of leaps, goo fans and a puddle slide */
function stepQueen(e,d,dx,dz,dist){const I=e.I,p=G.p;e.st+=d;I.sq=1+sn(e.st*3)*.04;e.safe=false;const go=s=>{e.state=s;e.st=0;e.fired=0;e.k=-1;e.landed=0;e.mark=null;};
 if(e.state==='wait'){I.anim='Idle';if(Math.hypot(p.x-e.home[0],p.z-e.home[1])<(ROUTE[ROUTE.length-1][3]-3)*BS&&Math.abs(p.y-e.y)<12){e.state='cine';e.st=0;G.lockC={x:e.home[0],z:e.home[1],r:(ROUTE[ROUTE.length-1][3]-.7)*BS};$('bossn').textContent='Queen Gloop';startCine(e,'queen');}return;}
 if(e.state==='cine')return;if(e.state==='intro'){go('hop');return;}
 const q0=e.hp/e.max,ph=q0>.66?1:q0>.33?2:3,put2=(x,z)=>{[x,z]=inArena(x,z,13);const g=groundAt(x,z,e.y+14);if(g>-900&&waterTop(x,z)==null){e.x=x;e.z=z;e.y=g;return true;}return false;},wave=(v=60,life=1.1)=>G.rings.push({x:e.x,y:e.y,z:e.z,r:14,v,life,big:1});
 if(ph>(e.ph||1)){e.ph=ph;go('hop');I.qy=0;sfx('roar');shake(2.2);G.hitstop=.08;burst(e.x,e.y+26,e.z,[.45,.95,.35],60,110,2.6);wave(70,1.2);toast(ph===2?'Queen Gloop splits off her guards! Goo rain!':'Queen Gloop boils with rage!',2.2);
  for(let k=0;k<ph;k++){const a=k/ph*6.283+.6,x=e.x+Math.sin(a)*30,z=e.z+Math.cos(a)*30;if(groundAt(x,z,e.y+12)>0&&waterTop(x,z)==null&&G.en.filter(q=>!q.dead&&q.t==='slime').length<5){const s=spawnEnemy('slime',x,z);burst(x,s.y+4,z,[.45,.95,.35],16,45,1.6);}}}
 if(ph>=2){I.tint=ph===3?[1,.35,.25,.12+.08*Math.sin(G.time*9)]:null;e.rainT=(e.rainT??1.5)-d;if(e.rainT<=0){e.rainT=ph===3?2.5:3.4;dropHaz('goo',ph===3?4:3,p.x+p.vx*.5,p.z+p.vz*.5,1.1,[10,26]);}}
 const next=()=>go(BK.pick(e,[0,['slam','bounce','spit'],['bounce','slide','slam','spit'],['slide','bounce','slam','spit','bounce']][ph]));
 if(e.state==='hop'){const D=[0,1,.88,.76][ph],h=e.st%D/D;I.ry=Math.atan2(dx,dz);
  if(h<.28)I.sq=1-ease(h/.28)*.3;else if(h<.78){const q=(h-.28)/.5;I.qy=sn(q*PI)*12;I.sq=1.12;if(dist>22)put2(e.x+dx/dist*[0,34,40,48][ph]*d,e.z+dz/dist*[0,34,40,48][ph]*d);}
  else{I.qy=0;I.sq=1-sn((h-.78)/.22*PI)*.28;if(!e.landed){e.landed=1;shake(.5);burst(e.x,e.y+1,e.z,[.95,.92,.85],8,35,1.4);if(ph>=2)G.rings.push({x:e.x,y:e.y,z:e.z,r:14,v:55,life:.5});}}
  if(h<.78)e.landed=0;if(e.st>=D*2){I.qy=0;next();}return;}
 if(e.state==='slam'){const s=e.st,H2=30;e.mark=null;
  if(s<.6){I.sq=1-ease(s/.6)*.38;I.qy=0;e.safe=s<.3;}
  else if(s<1.0){I.qy=ease((s-.6)/.4)*H2;I.sq=1.18;e.mark=1;}
  else if(s<1.5){I.qy=H2;e.mark=1;if(dist>3)put2(e.x+dx/dist*Math.min(dist/d,[0,48,58,66][ph])*d,e.z+dz/dist*Math.min(dist/d,[0,48,58,66][ph])*d);}
  else if(s<1.72){I.qy=H2*(1-ease((s-1.5)/.22));I.sq=1.2;e.mark=1;}
  else{if(!e.landed){e.landed=1;I.qy=0;shake(2);G.hitstop=.07;sfx('thud');wave(62,1.25);if(ph===3)setTimeout(()=>{if(!e.dead&&G.lockC)wave(62,1.25);},380);burst(e.x,e.y+1,e.z,[.95,.92,.85],24,70,2);if(dist<17&&p.y-e.y<8&&p.roll<=0)hurt(1,e.x,e.z);}
   I.sq=1-sn(clamp((s-1.72)/.3,0,1)*PI)*.35;if(s>2.1){go('dizzy');toast('She is dizzy! Hit her now!',1.4);}}return;}
 if(e.state==='bounce'){// leaps straight at you, again and again
  const n=[0,2,3,4][ph],T=[0,1.05,.95,.82][ph],k=Math.floor(e.st/T),u=e.st/T-k;if(k>=n){I.qy=0;go('hop');return;}if(e.k!==k){e.k=k;e.landed=0;e.sx=e.x;e.sz=e.z;tone(260+k*60,0,.2,'sine',.05,1.7);}
  if(u<.3){I.sq=1-ease(u/.3)*.36;I.qy=0;I.ry=Math.atan2(dx,dz);[e.tx,e.tz]=inArena(p.x+p.vx*.35,p.z+p.vz*.35,13);if(waterTop(e.tx,e.tz)!=null){e.tx=e.sx;e.tz=e.sz;}}
  else if(u<.8){const q=(u-.3)/.5;I.qy=sn(q*PI)*17;I.sq=1.16;put2(e.sx+(e.tx-e.sx)*q,e.sz+(e.tz-e.sz)*q);if(BK.every(e,d,14))G.fxs.push({id:'mark',x:e.tx,y:groundAt(e.tx,e.tz,e.y+20)+.4,z:e.tz,ry:0,t:0,life:.1,s:1});}
  else{I.qy=0;I.sq=1-sn((u-.8)/.2*PI)*.32;if(!e.landed){e.landed=1;shake(1.1);sfx('thud');burst(e.x,e.y+1,e.z,[.45,.95,.35],22,60,1.8);G.rings.push({x:e.x,y:e.y,z:e.z,r:12,v:52,life:.75});if(Math.hypot(p.x-e.x,p.z-e.z)<16&&p.y-e.y<8&&p.roll<=0)hurt(1,e.x,e.z);}}return;}
 if(e.state==='spit'){I.qy=0;I.ry=Math.atan2(dx,dz);const sh=ph===3?[.6,1,1.4]:ph===2?[.6,1.1]:[.65];I.sq=1-.22*Math.max(0,...sh.map(s=>1-Math.abs(e.st-s+.12)/.25));
  for(let k=0;k<sh.length;k++)if(e.st>sh[k]&&e.fired<=k){e.fired=k+1;const n=ph===1?5:7,b=Math.atan2(dx,dz)+(k%2?.12:0);for(let i=0;i<n;i++){const a=b+(i-(n-1)/2)*.24;G.orbs.push({x:e.x+Math.sin(a)*16,y:e.y+7,z:e.z+Math.cos(a)*16,vx:Math.sin(a)*[0,42,48,54][ph],vz:Math.cos(a)*[0,42,48,54][ph],life:2.4,m:'goob'});}burst(e.x+Math.sin(b)*16,e.y+14,e.z+Math.cos(b)*16,[.45,.95,.35],16,45,1.5);tone(240,0,.2,'sine',.06,.5);}
  if(e.st>sh[sh.length-1]+.5)go('hop');return;}
 if(e.state==='slide'){// melts flat and races after you, leaving puddles; you can jump on her
  if(e.st<.55){I.sq=1-ease(e.st/.55)*.5;I.qy=0;e.sa=Math.atan2(dx,dz);if(!e.fired){e.fired=1;tone(200,0,.6,'sine',.06,.5);if(!e.tipP){e.tipP=1;toast('She melts into a slide! Jump over her!',1.6);}}if(BK.every(e,d,12))BK.line(e.x,e.z,e.sa,60,e.y);}
  else if(e.st<2.9){I.sq=.52+sn(e.st*22)*.04;e.sa+=clamp(wrapA(Math.atan2(dx,dz)-e.sa),-d*1.9,d*1.9);I.ry=e.sa;const v=ph===3?78:66;if(!put2(e.x+Math.sin(e.sa)*v*d,e.z+Math.cos(e.sa)*v*d))e.sa+=1.6;if(BK.every(e,d,3.2))G.haz.push({k:'pud',x:e.x-Math.sin(e.sa)*12,z:e.z-Math.cos(e.sa)*12,y:e.y,t:0,T:3.6});if(Math.random()<d*40)burst(e.x-Math.sin(e.sa)*14,e.y+1,e.z-Math.cos(e.sa)*14,[.45,.95,.35],2,35,1.4,60);}
  else{I.sq=.52+.48*ease(Math.min(1,(e.st-2.9)/.4));e.safe=true;if(e.st>3.4)go(ph===3?'hop':'dizzy');}return;}
 if(e.state==='dizzy'){e.safe=true;I.qy=0;I.sq=1+sn(e.st*9)*.06;I.ry+=d*2.5;BK.stars(e,34,14,d);if(e.st>[0,2.8,2.4,2][ph])go('hop');return;}
 go('hop');}
/* ===== end of the boss kit ===== */

/* ---- pickups, checkpoints, villagers, portal ---- */
function stepWorld(d){const p=G.p;
 buildNear(p.x,p.z,230,1);G.gs=G.gs||gearStats();
 if(THEME==='mine'){const p=G.p;G.dripT=(G.dripT||0)-d;G.drips=G.drips||[];if(G.dripT<=0){G.dripT=.18+Math.random()*.4;const x=p.x+(Math.random()-.5)*130,z=p.z+(Math.random()-.5)*130,y=groundAt(x,z,LH*BS);if(y>0){G.pt.push({x,y:y+46,z,vx:0,vy:-20,vz:0,life:.62,max:.62,c:[.6,.85,1],s:.7,g:200});G.drips.push({x,z,y,t:.6});}}
  for(const q of G.drips){q.t-=d;if(q.t<=0){q.done=1;for(let i=0;i<3;i++)G.pt.push({x:q.x,y:q.y+.5,z:q.z,vx:(Math.random()-.5)*14,vy:10+Math.random()*8,vz:(Math.random()-.5)*14,life:.3,max:.3,c:[.7,.9,1],s:.6,g:90});if(Math.hypot(q.x-p.x,q.z-p.z)<40&&Math.random()<.5)tone(1800+Math.random()*900,0,.07,'sine',.012,.6);}}G.drips=G.drips.filter(q=>!q.done);
  for(const I of G.flora||[]){if(Math.abs(I.x-p.x)>140||Math.abs(I.z-p.z)>140||G.pt.length>205||Math.random()>d*5)continue;const a=Math.random()*6.283,r=Math.random()*8*I.s;G.pt.push({x:I.x+Math.cos(a)*r,y:I.y+18*I.s,z:I.z+Math.sin(a)*r,vx:(Math.random()-.5)*4,vy:5+Math.random()*4,vz:(Math.random()-.5)*4,life:2.4,max:2.4,c:Math.random()<.6?[.5,1,.9]:[.85,1,.95],s:.7,g:-1});}
  if(G.pt.length<200&&Math.random()<d*5){const an=Math.random()*6.283,r=10+Math.random()*50;G.pt.push({x:p.x+Math.cos(an)*r,y:p.y+4+Math.random()*24,z:p.z+Math.sin(an)*r,vx:(Math.random()-.5)*3,vy:1.5,vz:(Math.random()-.5)*3,life:3,max:3,c:Math.random()<.5?[.6,1,.8]:[.9,1,.6],s:.55,g:0});}}
 if(THEME==='dunes'){const p=G.p;if(G.pt.length<205&&Math.random()<d*10){const T=cam.tgt;G.pt.push({x:T[0]-120+Math.random()*40,y:T[1]+Math.random()*30,z:T[2]+(Math.random()-.5)*160,vx:70+Math.random()*30,vy:-2,vz:10,life:2.6,max:2.6,c:[.95,.82,.55],s:.6,g:1});}
  const cx=Math.floor(p.x/BS),cz=Math.floor(p.z/BS),C2=CELL[clamp(cz,0,LL-1)*LW+clamp(cx,0,LW-1)],inWind=C2&&C2.s&&(C2.s.kind==='wind'||C2.s.kind==='causeway')&&G.state==='play',gp=C2&&C2.s&&C2.s.kind==='causeway'?11:30;G.gustT=(G.gustT??2)-d;
  if(inWind){if(G.gustT<=0&&!G.gust){G.gust=1.6;G.gustDir=(G.gustDir||1)*-1;tone(220,0,1.2,'sawtooth',.03,.4);if(!G.tipGust){G.tipGust=1;toast('Gust! Hold against the wind!',2);}}
   if(G.gust>0){G.gust-=d;if(p.roll<=0&&!(G.gs&&G.gs.sunscorch)){p.x+=G.gustDir*gp*d;}for(let i=0;i<4&&G.pt.length<228;i++)G.pt.push({x:p.x-G.gustDir*80+(Math.random()-.5)*40,y:p.y+Math.random()*24,z:p.z+(Math.random()-.5)*90,vx:G.gustDir*170,vy:0,vz:0,life:.6,max:.6,c:[1,.9,.7],s:.8,g:0});if(G.gust<=0){G.gust=0;G.gustT=3.4;}}}
  else{G.gust=0;}}
 if(THEME==='frost'&&!(G.fr&&(G.fr.cave||G.fr.hall))){if(G.pt.length<205&&Math.random()<d*12){const T=cam.tgt;G.pt.push({x:T[0]+(Math.random()-.5)*200,y:T[1]+22+Math.random()*30,z:T[2]+(Math.random()-.5)*200,vx:(Math.random()-.5)*6+4,vy:-9-Math.random()*4,vz:(Math.random()-.5)*6,life:4,max:4,c:Math.random()<.85?[1,1,1]:[.8,.92,1],s:.7,g:0});}}
 if(THEME==='crystal'){const p=G.p;if(G.pt.length<205&&Math.random()<d*5){const an=Math.random()*6.283,r=8+Math.random()*70,c=[[.55,.92,1],[.8,.7,1],[1,.65,.9],[1,1,1]][Math.random()*4|0];G.pt.push({x:p.x+Math.cos(an)*r,y:p.y+2+Math.random()*30,z:p.z+Math.sin(an)*r,vx:0,vy:2+Math.random()*2,vz:0,life:2.6,max:2.6,c,s:.55+Math.random()*.35,g:-.5});}}
 if(THEME==='mine'||THEME==='crystal'){G.ff=G.ff||[];const T=cam.tgt;let add2=false;
  while(G.ff.length<GQS[GQ].ff){const an=Math.random()*6.283,r=30+Math.random()*110,x=T[0]+Math.cos(an)*r,z=T[2]+Math.sin(an)*r,g0=groundAt(x,z,LH*BS),y=Math.max(g0,T[1]-10)+6+Math.random()*20;
   const I=mkInst('firefly',x,y,z,Math.random()*6.283,'Fly',{s:.5});I.halo=true;I.lk=.5;G.insts.push(I);add2=true;G.ff.push({I,x,y,z,vx:0,vy:0,vz:0,tx:x,ty:y,tz:z,ph:Math.random()*99,o:Math.random()*6,rt:0});}
  for(const f of G.ff){f.ph+=d;f.rt-=d;const pd=Math.hypot(p.x-f.x,p.z-f.z);
   if(pd<20&&Math.abs(p.y-f.y)<20){const a=Math.atan2(f.x-p.x,f.z-p.z);f.tx=f.x+Math.sin(a)*30;f.tz=f.z+Math.cos(a)*30;f.ty=Math.max(f.ty,p.y+16);f.rt=1.2;}
   else if(f.rt<=0){f.rt=1.5+Math.random()*2.5;const a=Math.random()*6.283,r=8+Math.random()*22;f.tx=f.x+Math.sin(a)*r;f.tz=f.z+Math.cos(a)*r;const g0=groundAt(f.tx,f.tz,LH*BS);f.ty=Math.max(g0,T[1]-12)+5+Math.random()*18;}
   const dx=f.tx-f.x,dy=f.ty-f.y,dz=f.tz-f.z,L=Math.hypot(dx,dy,dz)||1,flee=pd<20?2.2:1,sp=12*flee;
   f.vx+=(dx/L*sp-f.vx)*Math.min(1,d*2.5);f.vy+=(dy/L*sp*.6-f.vy)*Math.min(1,d*2.5);f.vz+=(dz/L*sp-f.vz)*Math.min(1,d*2.5);
   f.x+=f.vx*d;f.y+=f.vy*d+Math.sin(f.ph*2.3+f.o)*3.6*d;f.z+=f.vz*d;const g1=groundAt(f.x,f.z,f.y+4);if(f.y<g1+3)f.y=g1+3;
   const b=Math.max(0,Math.sin(f.ph*2.2+f.o))**3;Object.assign(f.I,{x:f.x,y:f.y,z:f.z,b,lk:.12+.88*b});if(Math.hypot(f.vx,f.vz)>1)f.I.ry+=wrapA(Math.atan2(f.vx,f.vz)-f.I.ry)*Math.min(1,d*6);f.I.tilt=clamp(f.vy/20,-.5,.5);
   if(Math.hypot(f.x-T[0],f.z-T[2])>170)f.dead=1;}
  if(G.ff.some(f=>f.dead)){G.insts=G.insts.filter(I=>!G.ff.some(f=>f.dead&&f.I===I));}G.ff=G.ff.filter(f=>!f.dead);insts=G.insts;
  const S=SHAFT;if(S&&Math.hypot(p.x-S.x*BS,p.z-S.z*BS)<(S.R+12)*BS&&G.pt.length<210&&Math.random()<d*14){const an=Math.random()*6.283,r=Math.random()*(S.R-1)*BS;G.pt.push({x:S.x*BS+Math.cos(an)*r,y:10,z:S.z*BS+Math.sin(an)*r,vx:(Math.random()-.5)*6,vy:16+Math.random()*20,vz:(Math.random()-.5)*6,life:2.2,max:2.2,c:Math.random()<.6?[1,.5,.12]:[1,.8,.3],s:1,g:-3});}}
 else G.ff=null;
 if(AR){const ax=AR.x*BS,az=AR.z*BS;if(Math.hypot(p.x-ax,p.z-az)<AR.r*BS+70&&G.pt.length<200){for(const q of AR.pil)if(Math.random()<d*2.5)G.pt.push({x:q[0]*BS+3+(Math.random()-.5)*2,y:q[2]*BS+11,z:q[1]*BS+3+(Math.random()-.5)*2,vx:(Math.random()-.5)*6,vy:14+Math.random()*8,vz:(Math.random()-.5)*6,life:.7,max:.7,c:Math.random()<.5?[1,.6,.2]:[1,.85,.35],s:.9,g:-4});
  if(Math.random()<d*(AR.mine?12:7)){const an=Math.random()*6.283,r=Math.random()*(AR.r-3)*BS;G.pt.push(AR.mine?{x:ax+Math.cos(an)*r,y:AR.h*BS+.5,z:az+Math.sin(an)*r,vx:0,vy:10+Math.random()*8,vz:0,life:1.6,max:1.6,c:Math.random()<.5?[.77,.42,1]:[1,.8,1],s:.8,g:-2}:{x:ax+Math.cos(an)*r-20,y:AR.h*BS+50,z:az+Math.sin(an)*r,vx:8+Math.random()*6,vy:-6,vz:3,life:4,max:4,c:Math.random()<.5?[1,.62,.78]:[1,.85,.9],s:1,g:2});}}}G.wcd=(G.wcd||0)-d;
 if(G.gs.ember){if(Math.random()<d*18){const an=Math.random()*6.283;G.pt.push({x:p.x+Math.cos(an)*4,y:p.y+1+Math.random()*4,z:p.z+Math.sin(an)*4,vx:0,vy:14,vz:0,life:.45,max:.45,c:Math.random()<.5?[1,.55,.15]:[1,.85,.3],s:1,g:-10});}G.emT=(G.emT||0)+d;if(G.emT>.8){G.emT=0;for(const e of G.en)if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<11+e.r)damage(e,1,0,0,1);}}
 if(G.gs.glitch&&Math.random()<d*3)G.pt.push({x:p.x+(Math.random()-.5)*8,y:p.y+Math.random()*10,z:p.z+(Math.random()-.5)*8,vx:0,vy:0,vz:0,life:.15,max:.15,c:Math.random()<.5?[1,.18,.6]:[.17,1,.53],s:1.2,g:0});
 if(G.gs.regen&&p.hp<maxHP()){G.regenT+=d;if(G.regenT>12){G.regenT=0;p.hp++;hudHearts();burst(p.x,p.y+8,p.z,[1,.6,.8],8,20,1,20);}}
 let ncart=null;if(!G.ride)for(const c of G.carts){if(!c.used&&Math.hypot(p.x-c.x,p.z-c.z)<12&&Math.abs(p.y-c.y)<8)ncart=c;}
 if(ncart&&G.state==='play'&&(IN.talkP||IN.jumpP&&false)){G.ride={c:ncart,s:ncart.a};IN.talkP=false;toast('Hold on tight!',1.2);}
 if(G.vault&&!G.vault.started&&Math.hypot(p.x-G.vault.x,p.z-G.vault.z)<G.vault.R){const V2=G.vault;V2.started=true;G.lockC={x:V2.x,z:V2.z,r:V2.R+BS};$('bossn').textContent='Hex Owl Matriarch';V2.list=[];const mt=spawnEnemy('matriarch',V2.x,V2.z+8);mt.state='cine';mt.vault=1;V2.boss=mt;V2.list.push(mt);startCine(mt,'matriarch');
  ['bat','burr','slime','bat'].forEach((t,k)=>{const an=k/4*6.283+.8,x=V2.x+Math.cos(an)*V2.R*.7,z=V2.z+Math.sin(an)*V2.R*.6;if(groundAt(x,z,LH*BS)>0){const e=spawnEnemy(t,x,z,t==='burr'?[V2.x-30,V2.x+30]:null,t==='slime'?'slime2':null);e.vault=1;e.sleep=1;V2.list.push(e);}});V2.n=V2.list.length;}
 if(G.vault&&G.vault.started&&!G.vault.cleared&&!G.cine){const mb=G.vault.boss;$('bossfill').style.width=(Math.max(0,mb.hp)/mb.max*100)+'%';if(mb.dead){for(const e of G.vault.list)if(!e.dead)kill(e);G.vault.cleared=true;G.haz=[];G.lockC=null;G.portalOpen=true;$('boss').classList.remove('on');toast('The Matriarch falls! Open the treasure, then take the portal.',4);dropGear(mb.x,mb.y+20,mb.z,true,p.x,p.z);}}
 const mag=G.gs.mag;for(const k of G.pk){if(k.got||k.vy!=null)continue;const dd=Math.hypot(p.x-k.x,p.z-k.z),dy=p.y+5-k.y;
  if(!k.pull&&k.type==='gem'&&dd<GEM_R*mag&&Math.abs(dy)<26)k.pull=true;
  if(!k.pull&&k.type!=='gem'&&mag>1&&dd<16*mag&&dd>1){k.x+=(p.x-k.x)/dd*40*d;k.z+=(p.z-k.z)/dd*40*d;k.I.x=k.x;k.I.z=k.z;}
  if(k.pull){k.sp=Math.min(260,(k.sp||25)+d*320);const L=Math.hypot(dd,dy)||1,st=Math.min(L,k.sp*d);k.x+=(p.x-k.x)/L*st;k.z+=(p.z-k.z)/L*st;k.y+=dy/L*st;k.I.x=k.x;k.I.z=k.z;if(G.pt.length<220&&Math.random()<.5)G.pt.push({x:k.x,y:k.y,z:k.z,vx:0,vy:0,vz:0,life:.18,max:.18,c:[.45,.95,1],s:.8,g:0});}}
 for(const k of G.pk){if(k.got)continue;if(k.vy!=null){k.x+=k.vx*d;k.z+=k.vz*d;k.vy-=140*d;k.y+=k.vy*d;const g=groundAt(k.x,k.z,k.y+6)+3;if(k.y<g){k.y=g;k.vy=null;}k.I.x=k.x;k.I.z=k.z;k.I.y=k.y-3;}else k.I.y=k.y-3+(k.pull?0:sn(G.time*3+k.x)*1);if(Math.hypot(p.x-k.x,p.z-k.z)<6*(G.gs?G.gs.mag:1)&&p.y<k.y+6&&p.y+10>k.y-6){if(k.type==='heart'&&p.hp>=maxHP())continue;k.got=true;G.insts=G.insts.filter(I=>I!==k.I);insts=G.insts;
   if(k.type==='key'){G.keys=(G.keys||0)+1;hudKeys();toast('You got a key! It opens an epic chest.',2.4);burst(k.x,k.y,k.z,[1,.85,.3],16,30,1.2,30);sfx('key');}
   else if(k.type==='gem'){G.gems++;burst(k.x,k.y,k.z,[.4,.95,1],8,25,1,30);const n=G.gemChain=(G.time-(G.gemT||0)<.6?(G.gemChain||0)+1:0);G.gemT=G.time;sfx('gem',n);}else{p.hp++;burst(k.x,k.y,k.z,[1,.35,.45],8,25,1,30);sfx('heart');hudHearts();}hudGems();}}
 for(const c of G.cps){if(!c.on&&Math.hypot(p.x-c.x,p.z-c.z)<12){c.on=true;c.I.altP=FLAGON;G.cp={x:c.x,y:c.y,z:c.z};toast('Checkpoint!',1.8);burst(c.x+5,c.y+16,c.z,[1,.5,.7],14,30,1.2,40);}}
 for(const w of G.waves){if(w.done||Math.hypot(p.x-w.x,p.z-w.z)>w.R)continue;w.done=true;toast('Ambush!',1.6);shake(.5);for(let k=0;k<5;k++){const an=k/5*6.283+.4,x=w.x+Math.cos(an)*w.R*.7,z=w.z+Math.sin(an)*w.R*.7;if(groundAt(x,z,LH*BS)>0){const e=spawnEnemy(G.frost?(k%2?'wolf':'ibat'):k===4?'bat':w.k===13?'bat':'slime',x,z);e.wv=1;burst(e.x,e.y+4,e.z,G.frost?[.85,.95,1]:[.6,1,.5],10,30,1.3);}}}
 let nc=null;for(const c of G.chests){if(c.open)continue;if(Math.hypot(p.x-c.x,p.z-c.z)<12&&Math.abs(p.y-c.y)<8)nc=c;}
 for(const c of G.chests)if(c.open&&c.I.open<1)c.I.open=Math.min(1,c.I.open+d*3);
 for(const c of G.chests)if(c!==nc&&!c.open&&c.prog){c.prog=Math.max(0,c.prog-d*2);c.I.x=c.x;}
 if(nc&&G.state==='play'){const T=CHT[nc.tier||'common'],hold=IN.talk&&!p.atk;if((p.atk||IN.atkP)&&(nc.prog||0)>.05){chestInterrupt(nc,'Opening interrupted! Don\'t attack.');}
  if(nc.tier==='epic'&&!(G.keys>0)){if(IN.talkP)toast('Locked tight. You need a key!',1.6);nc.prog=0;}
  else if(hold){nc.prog=(nc.prog||0)+d;const f=nc.prog/T;nc.I.x=nc.x+Math.sin(G.time*55)*.5*f;if(Math.random()<d*(4+f*20)){const col={common:[1,.85,.3],rare:[.85,.9,1],epic:[1,.45,.35],boss:[.85,.55,1]}[nc.tier||'common'];G.pt.push({x:nc.x+(Math.random()-.5)*10,y:nc.y+4+Math.random()*6,z:nc.z+(Math.random()-.5)*10,vx:0,vy:14,vz:0,life:.5,max:.5,c:col,s:.9,g:-4});}nc.I.shake=f;if(nc.prog>=T){nc.I.x=nc.x;nc.I.shake=0;openChest(nc);}}
  else{nc.prog=Math.max(0,(nc.prog||0)-d*2);nc.I.x=nc.x;nc.I.shake=0;}}
 stepLoot(d);stepFTiles(d);
 let near=null;for(const n of G.npcs){const dd=Math.hypot(p.x-n.x,p.z-n.z);if(dd<15&&Math.abs(p.y-n.I.y)<8)near=n;}G.near=near;
 const rn=G.rune&&Math.hypot(p.x-G.rune.x,p.z-G.rune.z)<17&&!near&&!nc&&!ncart;if(rn&&Math.random()<d*8)G.pt.push({x:G.rune.x+(Math.random()-.5)*10,y:G.rune.I.y+6,z:G.rune.z+(Math.random()-.5)*10,vx:0,vy:12+Math.random()*10,vz:0,life:1.1,max:1.1,c:Math.random()<.5?[.45,.8,1]:[1,.85,.4],s:.9,g:-2});
 if(rn&&IN.talkP&&G.state==='play'){IN.talkP=false;openMap();}
 if(THEME==='thorn'&&G.pt.length<200&&Math.random()<d*9){const T=cam.tgt;G.pt.push({x:T[0]+(Math.random()-.5)*200-30,y:T[1]+40+Math.random()*30,z:T[2]+(Math.random()-.5)*120,vx:10+Math.random()*8,vy:-7,vz:4,life:4.5,max:4.5,c:[[1,.55,.2],[.9,.3,.15],[1,.75,.3]][Math.random()*3|0],s:1.1,g:1.5});}
 const pr=$('prompt');if(rn&&G.state==='play'){pr.innerHTML='<kbd>'+(G.pad?'Y':'E')+'</kbd> Open the world map';pr.classList.add('on');}else if(ncart&&!near&&G.state==='play'){pr.innerHTML='<kbd>'+(G.pad?'Y':'E')+'</kbd> Ride the minecart';pr.classList.add('on');}else if(near&&G.state==='play'){pr.innerHTML='<kbd>'+(G.pad?'Y':'E')+'</kbd> Talk to '+NPC[near.id].n;pr.classList.add('on');}else if(nc&&G.state==='play'){const tn={common:'chest',rare:'rare chest',epic:'epic chest',boss:'boss chest'}[nc.tier||'common'],T=CHT[nc.tier||'common'];pr.innerHTML=nc.tier==='epic'&&!(G.keys>0)?'🔒 Epic chest · needs a key':`Hold <kbd>${G.pad?'Y':'E'}</kbd> Open ${tn}<span class="pgb"><i style="width:${Math.min(100,(nc.prog||0)/T*100)}%"></i></span>`;pr.classList.add('on');}else pr.classList.remove('on');$('tk').hidden=!(near||nc||ncart||rn);
 if(near&&IN.talkP&&G.state==='play'){G.state='talk';G.dlg={n:near,i:0};near.I.ry=Math.atan2(p.x-near.x,p.z-near.z);near.I.anim='Talk';p.ry=Math.atan2(near.x-p.x,near.z-p.z);G.pI.ry=p.ry;showDlg();}
 if(G.portalOpen&&G.portal){const Pt=G.portal,PC=[null,[1,.62,.8],[.72,.55,1],[.6,1,.45]][G.lvl];
  if(Pt.rise<1){if(Pt.rise===0){sfx('rumble');toast('The ground rumbles...',1.6);}Pt.rise=Math.min(1,Pt.rise+d/2.8);const k=Pt.rise,e2=1-(1-k)**3;Pt.y=Pt.y0-40*(1-e2);shake(.45*(1-k)+.1);
   if(G.pt.length<230)for(let i=0;i<3;i++){const an=Math.random()*6.283,r=10+Math.random()*12;G.pt.push({x:Pt.x+Math.cos(an)*r,y:Pt.y0+1,z:Pt.z+Math.sin(an)*r,vx:Math.cos(an)*14,vy:20+Math.random()*40,vz:Math.sin(an)*14,life:.9,max:.9,c:Math.random()<.5?[.55,.45,.35]:[.62,.6,.68],s:1.5+Math.random(),g:150});}
   if(Math.random()<d*3)G.fxs.push({id:'ring',x:Pt.x,y:Pt.y0+.4,z:Pt.z,ry:0,t:0,life:.6,s:1,grow:1.6});
   if(k>=1){shake(1.2);burst(Pt.x,Pt.y0+2,Pt.z,[.6,.5,.4],30,60,2);sfx('thud');tone(523,0,.25,'triangle',.06);tone(784,.12,.35,'triangle',.05);tone(1046,.26,.5,'triangle',.05);}}
  else{Pt.va=Math.min(1,(Pt.va||0)+d*1.6);if(G.pt.length<220&&Math.random()<d*26){const x=Pt.x+(Math.random()-.5)*16*Math.cos(Pt.ry),z=Pt.z+(Math.random()-.5)*16*Math.sin(Pt.ry);G.pt.push({x,y:Pt.y0+2+Math.random()*20,z,vx:(Pt.x-x)*.6,vy:6+Math.random()*10,vz:(Pt.z-z)*.6,life:1.2,max:1.2,c:Math.random()<.3?[1,1,1]:PC,s:.9,g:-2});}
   if(Math.random()<d*1.2)G.fxs.push({id:'ring',x:Pt.x,y:Pt.y0+.4,z:Pt.z,ry:0,t:0,life:1.2,s:.8,grow:.8});
   if(Pt.va>.8&&Math.hypot(p.x-Pt.x,p.z-Pt.z)<10)win();}}
 // boss bar
 const q=G.queen;if(q&&!q.dead&&q.state!=='wait')$('bossfill').style.width=(q.hp/q.max*100)+'%';}
// weapons are favoured: 60% of drops are a weapon while any weapon is still missing
const pickW=pool=>{if(!pool.length)return null;const w=pool.filter(p=>p[0]==='wep');const src=w.length&&Math.random()<.6?w:pool;return src[Math.floor(Math.random()*src.length)];};
function pickGear(uniq){const pend=(G.loot||[]).map(l=>l.it.join('|')),fresh=it=>!pend.includes(it.join('|'));const opts=[],un=[];
 for(const k of ['helmet','chest','legs','boots']){for(const id of RARE)if(!SAVE.arm[k].includes(id))opts.push(['arm',k,id]);for(const id of UNIQ)if(!SAVE.arm[k].includes(id))un.push(['arm',k,id]);}for(const w of WPN)if(!SAVE.wep.includes(w.id)&&!w.bp)opts.push(['wep','weapon',w.id]);
 const o2=opts.filter(fresh),u2=un.filter(fresh),pool=(uniq||Math.random()<.18)&&u2.length?u2:o2.length?o2:u2;return pickW(pool);}
function grantGear(it,quiet){const [kind,slot,id]=it;if(kind==='arm'){if(!SAVE.arm[slot].includes(id))SAVE.arm[slot].push(id);}else if(!SAVE.wep.includes(id))SAVE.wep.push(id);saveGear();
 if(!quiet){const name=kind==='arm'?ARMOR[id].n+' '+SLOTN[slot]:WPN.find(w=>w.id===id).n;toast((lootRar(it)===2?'Unique! ':'Got ')+name+'! Press L to equip.',3.2);}}
const lootRar=it=>it[0]==='arm'?ARMOR[it[2]].r:WRAR[it[2]],RARC=['#e8e0d0','#5ab8ff','#ffb84a'];
const LOOTM={};function lootModel(it){const [kind,slot,id]=it,key=slot+id;if(LOOTM[key])return LOOTM[key];const ik=slot==='weapon'?WPN.find(w=>w.id===id).type:slot,pal=slot==='weapon'?WPC[id]:(ARMOR[id].c||NONEP);
 const v=V(-7,0,-2,7,13,2);ICO[ik].forEach((r,j)=>[...r].forEach((ch,i)=>{const c=ch==='#'?'#1a1622':ch==='A'?pal.b:ch==='L'?pal.l:ch==='D'?pal.d:ch==='X'?pal.a:null;if(c)for(let z=-1;z<=1;z++)if(ch!=='#'||z===0)put(v,i-6,12-j,z,c,ch==='X'&&lootRar(it)===2?1:0);}));
 return LOOTM[key]=model('loot','prop',13,[part('i',v,[0,6,0],-1,{noise:.03})]);}
const CHT={common:1,rare:3,epic:5,boss:3};
function pickGearR(rar){const pend=(G.loot||[]).map(l=>l.it.join('|')),pool=[];for(const k of ['helmet','chest','legs','boots'])for(const id of Object.keys(ARMOR))if(ARMOR[id].c&&!ARMOR[id].bp&&ARMOR[id].r===rar&&!SAVE.arm[k].includes(id)&&!pend.includes(['arm',k,id].join('|')))pool.push(['arm',k,id]);
 for(const w of WPN)if(WRAR[w.id]===rar&&!SAVE.wep.includes(w.id)&&!pend.includes(['wep','weapon',w.id].join('|')))pool.push(['wep','weapon',w.id]);return pickW(pool);}
function dropGearR(x,y,z,rar,tx,tz){const it=pickGearR(rar)||(rar?pickGearR(Math.floor(Math.random()*3)):null);if(it)spawnLoot(it,x,y,z,tx,tz);}
function openChest(nc){const p=G.p,tier=nc.tier||'common';nc.open=true;nc.prog=0;if(tier==='epic'){G.keys--;hudKeys();const hc={moss:[[.36,.75,.29],[1,.62,.77]],crystal:[[.48,.9,1],[.78,.66,1]],mush:[[.69,.42,1],[.37,.94,1]],sand:[[.91,.78,.45],[.85,.7,.35]]}[nc.hide||'moss']||[[.4,.8,.3],[1,1,1]];for(const c of hc)burst(nc.x,nc.y+10,nc.z,c,16,45,1.4,70);}
 toast({common:'Chest opened!',rare:'Rare chest opened!',epic:'Epic chest opened!',boss:'Boss chest opened!'}[tier],1.6);const col={common:[1,.85,.3],rare:[.85,.9,1],epic:[1,.4,.3],boss:[.85,.55,1]}[tier];
 burst(nc.x,nc.y+6,nc.z,col,tier==='common'?16:30,tier==='common'?40:60,1.4);if(tier!=='common'){shake(.7);G.fxs.push({id:'ring',x:nc.x,y:nc.y+.5,z:nc.z,ry:0,t:0,life:.5,s:.7,grow:2});tone(523,0,.15,'triangle',.05);tone(784,.1,.2,'triangle',.05);tone(1046,.2,.4,'triangle',.05);}
 const n={common:5,rare:8,epic:12,boss:18}[tier];for(let k=0;k<n;k++){const an=Math.random()*6.283;addPk(k%5===4&&Math.random()<.6?'heart':'gem',nc.x,nc.y+8,nc.z);const q=G.pk[G.pk.length-1];q.vx=Math.cos(an)*22;q.vz=Math.sin(an)*22;q.vy=55+Math.random()*15;if(q.type==='gem')G.gemTotal++;}
 if(nc.big){dropGear(nc.x,nc.y+9,nc.z,true,p.x,p.z);dropGear(nc.x,nc.y+9,nc.z,false,p.x,p.z);}
 else if(tier==='boss'){dropGearR(nc.x,nc.y+9,nc.z,2,p.x,p.z);dropGearR(nc.x,nc.y+9,nc.z,1,p.x,p.z);}
 else if(Math.random()<{common:.12,rare:.3,epic:.55}[tier])dropGearR(nc.x,nc.y+8,nc.z,tier==='common'?0:Math.floor(Math.random()*3),p.x,p.z);
 if(nc.key){addPk('key',nc.x,nc.y+10,nc.z);const q=G.pk[G.pk.length-1];q.vx=(p.x-nc.x)*.4;q.vz=(p.z-nc.z)*.4;q.vy=60;}if(LF&&nc.bp)LF.giveBP();if(LF&&nc.lfItem)LF.addItem(nc.lfItem,nc.x+(p.x-nc.x)*.35,nc.z+(p.z-nc.z)*.35,nc.y);IN.talkP=false;}
function spawnLoot(it,x,y,z,tx,tz){G.loot=G.loot||[];const an=tx!=null?Math.atan2(tx-x,tz-z)+(Math.random()-.5)*.9:Math.random()*6.283,sp=24+Math.random()*12;
 const I=mkInst('x',x,y,z,0,'Still',{s:.9});I.m=lootModel(it);G.insts.push(I);insts=G.insts;G.loot.push({it,x,y,z,vx:Math.sin(an)*sp,vz:Math.cos(an)*sp,vy:78,I,t:0,land:false});burst(x,y,z,hexRGB(RARC[lootRar(it)]),14,40,1.3,60);}
function dropGear(x,y,z,uniq,tx,tz){const it=pickGear(uniq);if(!it)return;G.loot=G.loot||[];const an=tx!=null?Math.atan2(tx-x,tz-z)+(Math.random()-.5)*.9:Math.random()*6.283,sp=24+Math.random()*12;
 const I=mkInst('x',x,y,z,0,'Still',{s:.9});I.m=lootModel(it);G.insts.push(I);insts=G.insts;G.loot.push({it,x,y,z,vx:Math.sin(an)*sp,vz:Math.cos(an)*sp,vy:78,I,t:0,land:false});burst(x,y,z,hexRGB(RARC[lootRar(it)]),14,40,1.3,60);}
function stepLoot(d){const p=G.p;for(const L of G.loot||[]){L.t+=d;const c=hexRGB(RARC[lootRar(L.it)]);
  if(!L.land){L.x+=L.vx*d;L.z+=L.vz*d;L.vy-=150*d;L.y+=L.vy*d;if(solidAt(L.x,L.y+6,L.z)){L.x-=L.vx*d;L.z-=L.vz*d;L.vx*=-.3;L.vz*=-.3;}const g=groundAt(L.x,L.z,L.y+8);if(L.vy<0&&L.y<=g){L.y=g;if(L.vy<-40){L.vy=-L.vy*.35;L.vx*=.5;L.vz*=.5;burst(L.x,g+1,L.z,[.9,.85,.75],5,18,1,60);}else{L.land=true;L.g=g;G.fxs.push({id:'ring',x:L.x,y:g+.4,z:L.z,ry:0,t:0,life:.5,s:.5,grow:1.4});}}if(L.y<-60){L.land=true;L.x=p.x;L.z=p.z;L.y=L.g=p.y;}}
  const by=L.land?L.g+3+sn(L.t*3)*1.2:L.y;Object.assign(L.I,{x:L.x,y:by,z:L.z,ry:L.land?L.t*2:L.t*9});
  if(L.land&&Math.random()<d*(lootRar(L.it)?14:6))G.pt.push({x:L.x+(Math.random()-.5)*4,y:L.g+1,z:L.z+(Math.random()-.5)*4,vx:0,vy:12+Math.random()*16,vz:0,life:1,max:1,c,s:.8,g:-2});
  if(L.t>.7&&Math.hypot(p.x-L.x,p.z-L.z)<8&&Math.abs(p.y-(L.g??L.y))<12){L.got=true;grantGear(L.it);burst(L.x,by+6,L.z,c,22,45,1.4,30);G.fxs.push({id:'ring',x:L.x,y:(L.g??L.y)+.4,z:L.z,ry:0,t:0,life:.45,s:.6,grow:2});G.insts=G.insts.filter(I=>I!==L.I);insts=G.insts;}}
 if(G.loot)G.loot=G.loot.filter(L=>!L.got);}
function stepRide(d){const R=G.ride,p=G.p,c=R.c;R.s+=d*64/1.5;const i=Math.min(Math.floor(R.s),SAMP.length-2),f=R.s-i,a=SAMP[i],b=SAMP[i+1];
 const x=(a.x+(b.x-a.x)*f)*BS,z=(a.z+(b.z-a.z)*f)*BS,y=Math.floor(a.h)*BS,ry=Math.atan2(b.x-a.x,b.z-a.z),dl=Math.hypot(b.x-a.x,b.z-a.z)||1;
 c.I.ride=1;c.I.wspin=(c.I.wspin||0)+d*26;const bump=Math.abs(Math.sin(G.time*19))*.35+Math.max(0,Math.sin(G.time*2.3)*Math.sin(G.time*5.1)-.6)*2.2;if(Math.random()<d*.8){shake(.18);tone(140+Math.random()*80,0,.06,'square',.02);}
 Object.assign(c.I,{x,y,z,ry});Object.assign(p,{x,y:y+3+bump,z,ry,vx:(b.x-a.x)/dl*64,vz:(b.z-a.z)/dl*64,vy:0,ground:true,hs:30,inv:.3});Object.assign(G.pI,{x:p.x,y:p.y,z:p.z,ry});
 if(Math.random()<d*30)G.pt.push({x:x+Math.cos(ry)*3*(Math.random()<.5?1:-1),y:y+1,z:z-Math.sin(ry)*3,vx:(Math.random()-.5)*20,vy:15+Math.random()*15,vz:(Math.random()-.5)*20,life:.3,max:.3,c:[1,.85,.3],s:.8,g:120});
 for(const e of G.en)if(!e.dead&&Math.hypot(e.x-x,e.z-z)<8+e.r)damage(e,3,Math.sin(ry)*60,Math.cos(ry)*60);
 if(R.s>=c.b){c.used=true;c.I.ride=0;c.x=x;c.z=z;c.y=y;G.ride=null;p.vy=55;p.ground=false;p.y+=2;p.x+=Math.sin(ry)*6;p.z+=Math.cos(ry)*6;toast('Wheee!',1);}}
function showDlg(){const g=G.dlg,ls=getLines(g.n.id);$('dlgn').textContent=NPC[g.n.id].n;g.full=ls[g.i].replace('{h}',HERO[G.hero].n);g.c=0;$('dlgt').textContent='';$('dlg').classList.add('on','typing');}
function advDlg(){const g=G.dlg;if(g.full&&g.c<g.full.length){g.c=g.full.length;$('dlgt').textContent=g.full;$('dlg').classList.remove('typing');return;}g.i++;if(g.i>=getLines(g.n.id).length){$('dlg').classList.remove('on');g.n.I.anim=g.n.id==='elder'?'Talk':'Idle';G.state='play';G.dlg=null;if(LF)LF.dlgEnd(g.n.id);PREV.jump=true;PREV.atk=true;return;}showDlg();}
function win(){RUN.clear(G.lvl);RUN.off=true;for(const L of G.loot||[])grantGear(L.it,true);G.loot=[];G.state='won';G.portalOpen=false;const t=Math.round(G.time),mm=Math.floor(t/60),ss=String(t%60).padStart(2,'0');
 SAVE.clr=SAVE.clr||[];SAVE.wins=(SAVE.wins||0)+1;SAVE.bank=(SAVE.bank||0)+(G.gems||0);if(!SAVE.clr.includes(G.lvl))SAVE.clr.push(G.lvl);saveGear();$('next').textContent='Back to the orb';$('won').querySelector('h2').textContent='World '+G.lvl+' clear!';$('won').querySelector('p').textContent=G.lvl===1?'Queen Gloop is defeated and Petal Meadow is safe again.':G.lvl===2?'The vault is yours. The Glowroot Mine is quiet again.':G.lvl===3?'Mossjaw sinks for good. The Thornwood bog is calm again.':G.lvl===4?'Prismarch lies in pieces. The Crystal Hollows sing again.':G.lvl===6?'Rimefang is shattered. The beacons of Frostbite Peaks burn bright again.':'Sirocco is scattered on the wind. The Windy Dunes are calm again.';$('wstats').innerHTML=`<div><b>${G.gems}</b><span>gems</span></div><div><b>${mm}:${ss}</b><span>time</span></div><div><b>${G.falls}</b><span>knockouts and falls</span></div>`;ov('won');}


/* ---- boss intro cinematics ---- */
const CINE={queen:{name:'QUEEN GLOOP',sub:'Jelly Monarch of Petal Meadow',c1:'#3fae4f',c2:'#6ee06e',ink:'#ffd34e',len:9.4},
 matriarch:{name:'HEX OWL MATRIARCH',sub:'Keeper of the Glowroot Vault',c1:'#4a2a7a',c2:'#7a4ab8',ink:'#ff6bf0',len:9.4},
 bramble:{name:'BRAMBLE UNBOUND',sub:'Heart of the Thornwood',c1:'#5a2a16',c2:'#a8542a',ink:'#ffb347',len:9.6},
 djinn:{name:'SIROCCO',sub:'Djinn of the Windy Dunes',c1:'#5a3a1a',c2:'#e8a050',ink:'#ffd34e',len:9.2},
 titanEnd:{name:'PRISMARCH FALLS',sub:'The Crystal Hollows sing again',c1:'#2a1a5a',c2:'#ff8a3c',ink:'#ffd060',len:7.4},
 titan:{name:'PRISMARCH',sub:'The Geode Titan of Crystal Hollows',c1:'#2a1a5a',c2:'#5a3aa8',ink:'#7ae8ff',len:9.8},
 wyrm:{name:'MOSSJAW',sub:'The Bog Wyrm of Thornwood Hollow',c1:'#1e3a24',c2:'#3e6a32',ink:'#ffe060',len:9.4},
 rime:{name:'RIMEFANG',sub:'The Frost Dragon of Frostbite Peaks',c1:'#14305a',c2:'#5aa0d8',ink:'#e8fbff',len:9}};
let AC=null;function tone(f,t0,dur,type='square',vol=.06,slide=0){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(SND){SND.cue(f,t0,dur,type,vol,slide);return;}const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(sfxBus());o.start(t);o.stop(t+dur+.02);}catch(e){}}
// ===== sound: instruments, songs, ambience and effects live in js/sound.js; this part decides what plays when =====
let SFXB=null;function sfxBus(){if(!SFXB){SFXB=AC.createGain();SFXB.gain.value=(SET?SET.sv:100)/100;SFXB.connect(AC.destination);}return SFXB;}
const MUS={on:true,bus:null,want:null,layer:1};
function musBus(){if(!MUS.bus){MUS.bus=AC.createGain();MUS.bus.gain.value=MUS.on?.8*SET.mv/100:0;MUS.bus.connect(AC.destination);}return MUS.bus;}
let SCALE=null;const SND=window.SOUND?window.SOUND({ac:()=>AC,music:musBus,fx:sfxBus,note:(d,o)=>SCALE?SCALE(d,o):440}):null;
function acStart(){if(!SND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended'&&!document.hidden)AC.resume();}catch(e){}}
for(const ev of ['pointerdown','keydown','touchend'])window.addEventListener(ev,acStart,{passive:true});
document.addEventListener('visibilitychange',()=>{if(AC)try{document.hidden?AC.suspend():AC.resume();}catch(e){}});
const WTH=['meadow','meadow','mine','thorn','crystal','dunes','frost'];
// who is fighting you right now (boss or mini boss)?
function sndBoss(){if(G.mini&&!G.mini.dead)return G.mini;if(!G.lockC&&G.state!=='cine')return null;return G.en.find(e=>!e.dead&&['queen','matriarch','bramble','wyrm','titan','djinn','rime'].includes(e.t)&&e.state!=='wait')||null;}
// the theme of the place Momo is in; Frostbite Peaks has one for the sled, the ice cave and Frosthold
function sndPlace(){const l=G.lvl||0,F=G.fr;if(l!==6||!F)return l?WTH[l]:'title';if(G.ride)return 'sled';if(F.cave)return 'icecave';return F.hall||['fort','ramp','mini'].includes(F.kind)?'hold':'frost';}
const SURF={1:'grass',17:'grass',16:'grass',2:'dirt',3:'dirt',19:'dirt',4:'dirt',5:'wood',12:'wood',18:'wood',20:'wood',25:'sand',26:'sand',29:'stone',33:'snow',36:'snow',38:'snow',57:'snow',58:'snow',35:'ice',37:'ice',53:'ice',55:'ice',60:'ice',54:'ice',22:'crystal',23:'crystal',24:'crystal',21:'stone'};
function sndSurf(){const p=G.p;if(p.onDyn)return G.lvl===5||G.lvl===6?(G.lvl===6?'ice':'sand'):'wood';const x=Math.floor(p.x/BS),z=Math.floor(p.z/BS),y=Math.floor((p.y-.6)/BS);if(gget(x,Math.floor((p.y+1)/BS),z)===9)return 'water';return SURF[gget(x,y,z)]||'stone';}
const EHIT={slime:'slime',queen:'slime',bat:'wing',owl:'wing',matriarch:'wing',gloom:'wing',burr:'plant',bramble:'plant',wyrm:'flesh',shard:'crystal',shardback:'crystal',titan:'crystal',beetle:'shell',scorp:'shell',scorpk:'shell',djinn:'wind',yeti:'flesh',wolf:'flesh',fmage:'ice',rime:'ice',jarl:'flesh'},EDIE={slime:'slime',bat:'wing',owl:'owl',burr:'plant',shard:'crystal',beetle:'shell',scorp:'shell',yeti:'beast',wolf:'wolf',fmage:'ice'};
const EROAR={queen:'queen',matriarch:'owl',gloom:'owl',wyrm:'wyrm',bramble:'wyrm',titan:'titan',shardback:'titan',djinn:'djinn',scorpk:'beast',rime:'rime',jarl:'jarl'};
const SW={};// last seen player state
function sndTick(dt){if(!SND||!AC)return;const p=G.p,st=G.state,live=st==='play',e=sndBoss(),l=G.lvl||0;let want=null,o={low:st==='paused'||st==='loadout',lvl:l};
 if(st==='start'||st==='won'||BOOT&&BOOT.active)want='title';else if(e){want=e===G.mini?'mini'+l:'boss'+(e.t==='bramble'?3:l);const q=e.hp/e.max;o.L=Math.max(e.ph||1,q<.34?3:q<.67?2:1);o.ult=!!e.ult;}else want=sndPlace();
 if(want&&!SND.TRACKS[want])want=want.startsWith('mini')?'mini2':want.startsWith('boss')?'boss1':'title';
 // foes that are close add drums; the villages play without them
 let near=0;if(live&&!e)for(const q of G.en)if(!q.dead&&Math.hypot(q.x-p.x,q.z-p.z)<62&&Math.abs(q.y-p.y)<30&&!(q.state==='wait')){near=1;break;}if(G.lf&&(G.lf.lockins||[]).some(q=>q.state==='fight'))near=1.3;if(G.fr&&G.fr.av)near=1.2;
 SW.hot=(SW.hot||0)+((near?near:0)-(SW.hot||0))*Math.min(1,dt*(near?2.5:.45));o.hot=SW.hot>.25?Math.min(1.3,SW.hot):0;
 if(p&&SAMP.length){const v=SAMP[0];o.calm=!near&&want!=='title'&&Math.hypot(p.x/BS-v.x,p.z/BS-v.z)<12;}
 MUS.want=want;SCALE=want?SND.scale(want):null;SND.music(MUS.on?want:null,o,dt);
 if(MUS.bus){const g=(MUS.on?.8*SET.mv/100:0)*(o.low?.4:1);if(SW.mg!==g){SW.mg=g;MUS.bus.gain.setTargetAtTime(g,AC.currentTime,.15);}}
 const weak=live&&p&&p.hp<=1&&p.hp>0;SND.mood(o.low?750:weak?3200:19000);if(weak){SW.bt=(SW.bt||0)-dt;if(SW.bt<=0){SW.bt=1.05;SND.play('beat');}}else SW.bt=0;
 const pl=want==='title'?null:sndPlace(),am=st==='start'||st==='won'?null:l===0?'meadow':pl==='sled'?'frost':pl;SND.ambience(am,{mute:!am||o.low,quiet:!!e,storm:G.frost?G.frost.k||0:l===5?Math.min(1,(G.storm||0)*.5+(G.gust>0?.6:0)):0,speed:G.ride?1:0},dt);
 const ec=l===2?.5:l===4?.55:pl==='icecave'?.8:pl==='hold'?.25:l===3?.12:.05;if(SW.ec!==ec){SW.ec=ec;SND.echo(ec);}
 if(!p||!live){SW.g=p&&p.ground;SW.hp=p&&p.hp;SW.lvl=null;return;}
 if(SW.lvl!==l){Object.assign(SW,{lvl:l,g:p.ground,hp:p.hp,j:p.jumps,sw:!!p.swim,rl:p.roll,ch:G.chests.filter(c=>c.open).length,cp:G.cps.filter(c=>c.on).length,po:G.portalOpen,fa:G.falls,atk:p.atk,ph:0});return;}
 const S=SND.play;
 if(!G.ride){const sf=sndSurf();if(p.ground&&!SW.g&&(p.lastFall||0)<-25&&!p.swim)S('land',Math.min(1.4,-p.lastFall/80),sf);if(!p.ground&&SW.g&&p.vy>30)S('jump',1,sf);if(p.roll>0&&!(SW.rl>0))S('roll',1,sf);if(!!p.swim!==!!SW.sw)S('splash');
  const ph=Math.floor(p.phase/PI+.5);if(p.ground&&!p.swim&&!(p.roll>0)&&p.hs>9&&ph!==SW.ph){S('step_'+sf,p.hs>30?1:.65);if(G.hero==='rusty')S('clank');}else if(p.swim&&p.hs>9&&ph!==SW.ph)S('step_water',.8);SW.ph=ph;}
 else if(SW.g!==p.ground){}SW.g=p.ground;SW.rl=p.roll;SW.sw=!!p.swim;
 // creatures nearby make small noises of their own
 SW.vt=(SW.vt??2)-dt;if(SW.vt<=0){SW.vt=1.6+Math.random()*3.2;const L=e?[]:G.en.filter(q=>!q.dead&&!q.sleep&&VOICE[q.t]&&Math.hypot(q.x-p.x,q.z-p.z)<115&&Math.abs(q.y-p.y)<40);if(L.length){const q=L[Math.random()*L.length|0];sndAt(q.x,q.z);S('v_'+(q.ice?'ice':VOICE[q.t]),.7+Math.random()*.4);sndAt();}}
 const a=p.atk,w=SAVE.eq.weapon;if(a&&a!==SW.atk){SW.sl=0;SW.rc=0;if(a.type==='blade')S('swing_'+({ember:'fire',scim:'sun',rimeblade:'ice',moon:'moon'}[w]||'blade'),a.combo===2?1.25:1);else if(a.type==='spear')S('swing_spear',a.combo===2?1.4:1);else if(a.type==='hammer')S('swing_hammer');else if(a.type==='bow')S('bow_draw');}
 if(a){if(a.type==='hammer'&&!SW.sl&&a.t>a.d*.47){SW.sl=1;S('slam');}if(a.type==='bow'&&a.rec&&!SW.rc){SW.rc=1;S('bow');}}SW.atk=a;
 if(p.hp<SW.hp&&G.falls===SW.fa)S('hurt');SW.hp=p.hp;if(G.falls>SW.fa)S('faint');SW.fa=G.falls;
 const ch=G.chests.filter(c=>c.open).length;if(ch>SW.ch)S('chest');SW.ch=ch;const cp=G.cps.filter(c=>c.on).length;if(cp>SW.cp)S('checkpoint');SW.cp=cp;
 if(G.portalOpen&&!SW.po)S('victory');SW.po=G.portalOpen;}
window.addEventListener('keydown',e=>{if(e.code==='KeyM'&&mode==='play'&&G.state!=='start'){MUS.on=!MUS.on;SET.music=MUS.on?1:0;saveSet();applySet();toast(MUS.on?'Music on (M)':'Music off (M)',1.2);}});
// the next sounds come from this spot of the world (left/right on the screen, softer when far); sndAt() = right here
function sndAt(x,z,boss){if(!SND)return;if(x==null){SND.at(0,1);return;}const p=G.p,dx=x-p.x,dz=z-p.z,q=Math.hypot(dx,dz);SND.at((dx*Math.cos(cam.yaw)-dz*Math.sin(cam.yaw))/95,boss||q<75?1:q<125?.6:q<190?.3:.08);}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('button,.seg'))sfx('ui');});
const VOICE={slime:'slime',bat:'wing',owl:'owl',beetle:'shell',scorp:'shell',shard:'crystal',yeti:'beast',wolf:'wolf',burr:'plant',fmage:'ice'};
function sfx(k,v){if(!SND)return;if(k==='roar'){const e=sndBoss()||(G.cine&&G.cine.e);k='roar_'+(e&&EROAR[e.t]||'beast');}acStart();SND.play(k,v);}
function startCine(e,kind){const C=CINE[kind];buildNear(e.x,e.z,300,99);G.cine={e,kind,t:0,C,stage:0,quick:!!BK.seen[kind]&&kind!=='titanEnd'};G.state='cine';const p=G.p;p.vx=p.vz=0;p.atk=null;
 const cn=$('cine');cn.style.setProperty('--c1',C.c1);cn.style.setProperty('--c2',C.c2);cn.style.setProperty('--ink',C.ink);$('cname').innerHTML=[...C.name].map((ch,i)=>`<span style="animation-delay:${(i*.045).toFixed(3)}s">${ch===' '?'&nbsp;':ch}</span>`).join('');$('csub').textContent=C.sub;
 cn.classList.add('on');requestAnimationFrame(()=>cn.classList.add('bars'));$('boss').classList.remove('on');$('prompt').classList.remove('on');
 G.cine.cam0={tgt:[...cam.tgt],yaw:cam.yaw,pitch:cam.pitch,dist:cam.dist};if(kind==='queen')e.I.qy=75;if(kind==='matriarch'){e.I.qy=0;e.oy=e.y;}if(kind==='bramble'){e.oy=e.y;e.y=e.oy-80;}if(kind==='wyrm'){e.I.s=1;wyrmBody(e);}if(kind==='rime'){e.I.s=.85;e.alt=140;}if(kind==='titan'){e.I.s=1;e.lift=-46;for(const f of e.fists){f.I.s=1;f.busy=1;f.x=e.x+f.side*120;f.y=e.floor+60;f.z=e.z;}}sfx('rumble');}
function endCine(){const c=G.cine;if(!c)return;const cn=$('cine');cn.classList.remove('bars','tcard');setTimeout(()=>cn.classList.remove('on'),500);
 if(c.kind==='titanEnd'){const e=c.e;G.insts=G.insts.filter(q=>q!==e.I&&!e.fists.some(f=>f.I===q));insts=G.insts;G.cine=null;G.state='play';G.lockC=null;MUS.layer=1;$('boss').classList.remove('on');toast('Prismarch shatters! A portal opens.',4);dropGear(e.x,e.floor+20,e.z,true,G.p.x,G.p.z);const P=G.portal;if(P){P.y0=groundAt(P.x,P.z,LH*BS);P.y=P.y0-40;}G.portalOpen=true;PREV={jump:true,atk:true};return;}
 const e=c.e;e.I.qy=0;e.I.sq=1;if(c.kind==='matriarch'||c.kind==='bramble')e.y=e.oy;if(c.kind==='bramble')e.I.anim='Idle';if(c.kind==='titan'){e.lift=0;e.I.charge=0;e.beam.s=0;for(const f of e.fists)f.busy=0;}e.state=c.kind==='queen'?'hop':c.kind==='bramble'||c.kind==='titan'||c.kind==='djinn'?'idle':c.kind==='wyrm'?'spit':c.kind==='rime'?'stalk':'volley';e.st=0;G.cine=null;G.state='play';$('boss').classList.add('on');toast('Fight!',1);PREV={jump:true,atk:true};}
function stepCine(dt){const c=G.cine,e=c.e,I=e.I,t=(c.t+=dt),C=c.C,p=G.p;const k=1-Math.exp(-3.2*dt);const goal=(tgt,yaw,pitch,dist,kk=k)=>{for(let i=0;i<3;i++)cam.tgt[i]+=(tgt[i]-cam.tgt[i])*kk;cam.yaw+=wrapA(yaw-cam.yaw)*kk;cam.pitch+=(pitch-cam.pitch)*kk;cam.dist+=(dist-cam.dist)*kk;};
 const fr=Math.atan2(p.x-e.x,p.z-e.z);I.ry=fr;G.pI.ry=p.ry=Math.atan2(e.x-p.x,e.z-p.z);const by=e.y,cx=e.x,cz=e.z;
 if((t>.4&&(IN.talkP||IN.jumpP||IN.atkP||IN.atkTap)||c.quick&&t>.3)&&t<C.len-.8){c.t=C.len-.8;}IN.atkTap=false;
 if(c.kind==='queen'){
  if(t<1.1){goal([cx,by+10,cz],PI*1.25,.85,180);shake(.15);}
  else if(t<2.3){const q=(t-1.1)/1.2;I.qy=75*(1-q*q);I.sq=1.25;goal([cx,by+12,cz],PI*1.25,.78,200);if(Math.random()<.4)G.pt.push({x:cx+(Math.random()-.5)*30,y:by+I.qy*3+20,z:cz+(Math.random()-.5)*30,vx:0,vy:-30,vz:0,life:.5,max:.5,c:[.5,1,.5],s:1.2,g:0});}
  else if(c.stage<1){c.stage=1;I.qy=0;shake(3);G.hitstop=.05;sfx('thud');burst(cx,by+1,cz,[.95,.92,.85],40,90,2.2);G.fxs.push({id:'ring',x:cx,y:by+.5,z:cz,ry:0,t:0,life:.7,s:2,grow:4});}
  else if(t<3.3){const q=(t-2.3)/1;I.sq=1-sn(Math.min(1,q*2)*PI)*.45;goal([cx,by+14,cz],fr,.74,150,1-Math.exp(-4*dt));}
  else if(t<5.3){if(c.stage<2){c.stage=2;sfx('roar');}const q=t-3.3;I.sq=1+sn(q*22)*.09*(1-q/2);shake(.6);goal([cx,by+16,cz],fr+.5*Math.sin(q*.8),.72,135,1-Math.exp(-2*dt));if(Math.random()<.5)burst(cx+(Math.random()-.5)*20,by+30,cz+(Math.random()-.5)*20,[.45,1,.45],3,40,1.4,60);}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');}const q=t-5.3;I.sq=1+sn(q*4)*.05;I.qy=Math.abs(sn(q*2.5))*2;goal([cx+Math.sin(fr+.9)*8,by+18,cz+Math.cos(fr+.9)*8],fr+.6,.7,128+q*3,1-Math.exp(-1.5*dt));if(Math.random()<.3)G.pt.push({x:cx+(Math.random()-.5)*14,y:by+40,z:cz+(Math.random()-.5)*14,vx:0,vy:8,vz:0,life:.6,max:.6,c:[1,.85,.3],s:1,g:0});}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 else if(c.kind==='rime'){const fl=AR.h*BS;I.st='cine';
  if(t<2.8){const q=t/2.8;e.alt=140*(1-q)*(1-q);I.fly=1;I.wingOpen=1;I.flap=(I.flap||0)+dt*7;I.spd=0;I.y=fl+e.alt;I.ry=fr+Math.sin(t*1.3)*.6;goal([e.x,fl+30+e.alt*.4,e.z],PI*1.25,.5,280);
   if(G.pt.length<230&&Math.random()<.5){const a=Math.random()*6.283;G.pt.push({x:e.x+Math.cos(a)*40,y:fl+1,z:e.z+Math.sin(a)*40,vx:Math.cos(a)*60,vy:6,vz:Math.sin(a)*60,life:.8,max:.8,c:[1,1,1],s:1.6,g:0});}}
  else if(c.stage<1){c.stage=1;e.alt=0;I.y=fl;I.fly=0;shake(3);G.hitstop=.06;sfx('thud');burst(e.x,fl+1,e.z,[.9,.95,1],60,110,2.4,60);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2.6,grow:4.5});}
  else if(t<5.4){const q=t-2.8;if(c.stage<2&&q>.5){c.stage=2;sfx('roar');}I.fly=0;I.wingOpen=Math.min(1,q*1.5);I.flap=(I.flap||0)+dt*2.5;I.rear=Math.sin(Math.min(1,q/2.2)*PI)*.8;I.jaw=q>.5?1:q*2;shake(q>.5?.7:.2);goal([e.x,fl+28,e.z],fr+.35*Math.sin(q*.7),.42,190,1-Math.exp(-1.6*dt));
   if(q>.5&&G.pt.length<230)for(let i=0;i<3;i++){const a=I.ry+(Math.random()-.5)*.8;G.pt.push({x:e.x+Math.sin(a)*34,y:fl+30,z:e.z+Math.cos(a)*34,vx:Math.sin(a)*90,vy:-4,vz:Math.cos(a)*90,life:.7,max:.7,c:Math.random()<.5?[.8,.95,1]:[1,1,1],s:1.6,g:0});}}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');}I.rear=0;I.jaw=.2;I.wingOpen=Math.max(0,(I.wingOpen||0)-dt*.8);goal([e.x+Math.sin(fr+.9)*10,fl+30,e.z+Math.cos(fr+.9)*10],fr+.6,.45,175,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');I.jaw=0;goal(c.cam0.tgt,PI*1.25,.9,170,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 else if(c.kind==='djinn'){const fl=e.floor;I.y=fl+4;
  if(t<2.6){const k=t/2.6;I.s=k*k;I.ry+=dt*(8-k*6);goal([e.x,fl+30,e.z],PI*1.25,.6,200);shake(.3);if(G.pt.length<228)for(let i=0;i<5;i++){const a=Math.random()*6.283,r=20+Math.random()*60*(1-k);G.pt.push({x:e.x+Math.cos(a)*r,y:fl+1+Math.random()*40*k,z:e.z+Math.sin(a)*r,vx:-Math.sin(a)*80-Math.cos(a)*30,vy:12,vz:Math.cos(a)*80-Math.sin(a)*30,life:.6,max:.6,c:Math.random()<.5?[.95,.8,.5]:[1,.9,.65],s:1.4,g:0});}}
  else if(c.stage<1){c.stage=1;I.s=1;I.roar=1;sfx('roar');shake(2.5);G.hitstop=.06;burst(e.x,fl+50,e.z,[.3,.9,.85],40,80,2,0);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2.4,grow:4});c.a0=I.ry;}
  else if(t<6.4){const q=t-2.6;I.roar=Math.max(0,1-q);goal([e.x,fl+40,e.z],PI*1.25+.4,.45,220,1-Math.exp(-1.5*dt));if(q>1){I.cast=Math.min(1,(q-1)*2);if(q>1.6&&(c.sc||0)<3&&q>1.6+(c.sc||0)*.6){c.sc=(c.sc||0)+1;tone(600,0,.3,'sawtooth',.04,1.8);for(let i=0;i<5;i++){const a=I.ry+(i-2)*.3+c.sc;for(let j=0;j<10;j++)G.pt.push({x:e.x+Math.sin(a)*10,y:fl+8+j*.3,z:e.z+Math.cos(a)*10,vx:Math.sin(a)*(110+j*8),vy:0,vz:Math.cos(a)*(110+j*8),life:.9,max:.9,c:j%3?[1,.9,.65]:[1,1,1],s:1.6-j*.08,g:0});}}}}
  else if(t<C.len-.8){if(c.stage<2){c.stage=2;$('cine').classList.add('tcard');sfx('fanfare');I.cast=0;}goal([e.x,fl+44,e.z],fr+.5,.5,190,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 else if(c.kind==='titanEnd'){const fl=e.floor;I.s=c.stage<1?1:0;
  if(t<1.6){I.stag=1;I.roar=.6;I.tint=[1,1,1,t/1.6*.45];shake(.5);goal([e.x,fl+34,e.z],fr+.4,.45,150);for(const f of e.fists){f.vy=(f.vy||0)-160*dt;f.y=Math.max(fl+5,f.y+f.vy*dt);f.I.rx+=dt*3;Object.assign(f.I,{x:f.x,y:f.y,z:f.z});if(f.y<=fl+5&&!f.hit){f.hit=1;shake(1.5);burst(f.x,fl+2,f.z,[.8,.8,.9],20,50,1.6);sfx('thud');}}
   if(Math.random()<.5)burst(e.x+(Math.random()-.5)*30,I.y+10+Math.random()*30,e.z+(Math.random()-.5)*20,[[.48,.9,1],[1,.42,.85],[1,.75,.4]][Math.random()*3|0],6,40,1.4);}
  else if(t<3.6){const q=(t-1.6)/2;e.lift=(e.lift||0)+dt*14;I.y=e.y+10+e.lift;I.charge=1;I.roar=1;I.tint=[1,1,1,.45+q*.4];shake(.5+q);goal([e.x,fl+40+q*10,e.z],fr+.4+q*.6,.4,170);I.armV=I.armV||[1,1,1];for(let k=0;k<3;k++)if(q>.2+k*.22&&I.armV[k]>0){I.armV[k]=0;burst(e.x,I.y+30,e.z,[1,1,1],30,90,1.8,60);tone(900-k*150,0,.3,'square',.04,.4);}
   if(G.pt.length<230)for(let i=0;i<6;i++){const a=Math.random()*6.283,b=(Math.random()-.3)*1.2;G.pt.push({x:e.x,y:I.y+24,z:e.z,vx:Math.cos(a)*Math.cos(b)*140,vy:Math.sin(b)*140,vz:Math.sin(a)*Math.cos(b)*140,life:.5,max:.5,c:[[.48,.9,1],[1,.42,.85],[1,.83,.3],[1,1,1]][i%4],s:1.3,g:0});}}
  else if(c.stage<1){c.stage=1;I.s=0;for(const f of e.fists)f.I.s=0;const fx=$('flashfx');fx.classList.add('on');setTimeout(()=>fx.classList.remove('on'),140);shake(4);G.hitstop=.2;sfx('thud');sfx('fanfare');tone(130,0,2.5,'sine',.1,.5);
   for(let k=0;k<4;k++){burst(e.x,I.y+20,e.z,[[.48,.9,1],[1,.42,.85],[1,.83,.3],[.8,.66,1]][k],70,140,2.8,40);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:-k*.12,life:.9,s:2,grow:5});}}
  else if(t<C.len-.8){if(c.stage<2&&t>4.4){c.stage=2;$('cine').classList.add('tcard');}goal([e.x,fl+30,e.z],fr+1.2+(t-3.6)*.1,.55,210,1-Math.exp(-1.2*dt));if(G.pt.length<225&&Math.random()<.9){const a=Math.random()*6.283,r=Math.random()*60;G.pt.push({x:e.x+Math.cos(a)*r,y:fl+60+Math.random()*30,z:e.z+Math.sin(a)*r,vx:0,vy:-14,vz:0,life:3,max:3,c:[[.48,.9,1],[1,.62,.91],[1,.85,.5]][Math.random()*3|0],s:.9,g:4});}}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 else if(c.kind==='titan'){const fl=e.floor,ax=AR.x*BS,az=AR.z*BS;
  if(t<1.5){goal([ax,fl+14,az],PI*1.25,.8,240);e.lift=-46;if(G.pt.length<225)for(let i=0;i<4;i++){const an=Math.random()*6.283,r=(AR.r+1)*BS;G.pt.push({x:e.x+Math.cos(an)*r,y:fl+10+Math.random()*40,z:e.z+Math.sin(an)*r,vx:-Math.cos(an)*r*.8,vy:0,vz:-Math.sin(an)*r*.8,life:1.2,max:1.2,c:[[.48,.9,1],[.8,.66,1],[1,.62,.91]][i%3],s:1.4,g:0});}shake(.2);}
  else if(t<3.1){const q=(t-1.5)/1.6;e.lift=-46*(1-(1-q)**3);shake(.6);goal([ax,fl+24,az],PI*1.25+.25,.66,210);for(const f of e.fists){const a=I.ry+f.side*1.45;f.x+=(e.x+Math.sin(a)*24-f.x)*Math.min(1,dt*3);f.z+=(e.z+Math.cos(a)*24-f.z)*Math.min(1,dt*3);f.y+=(e.y+28-f.y)*Math.min(1,dt*3);}if(Math.random()<.5)burst(e.x+(Math.random()-.5)*40,fl+1,e.z+(Math.random()-.5)*40,[.55,.5,.8],3,50,1.6);}
  else if(c.stage<1){c.stage=1;e.lift=0;shake(2.5);G.hitstop=.05;sfx('roar');burst(e.x,fl+20,e.z,[.75,.85,1],50,100,2.4);G.fxs.push({id:'ring',x:e.x,y:fl+.5,z:e.z,ry:0,t:0,life:.8,s:2.4,grow:4});c.a0=I.ry;}
  else if(t<6.7){const q=t-3.1;I.ry=c.a0;if(q<1.1){I.charge=q/1.1;e.lift=q*10;if(G.pt.length<225)for(let i=0;i<3;i++){const an=Math.random()*6.283,r=30;G.pt.push({x:e.x+Math.cos(an)*r,y:e.y+32+(Math.random()-.5)*16,z:e.z+Math.sin(an)*r,vx:-Math.cos(an)*70,vy:0,vz:-Math.sin(an)*70,life:.4,max:.4,c:[[1,.42,.85],[1,.83,.3],[.48,.9,1]][i],s:1.1,g:0});}goal([e.x,fl+30,e.z],c.a0+PI+.6,.5,170,1-Math.exp(-2*dt));}
   else if(q<3.2){const a=c.a0-1.6+(q-1.1)/2.1*3.2;titanBeam(e,a,true);shake(.3);goal([e.x,fl+20,e.z],PI*1.25,.95,250,1-Math.exp(-2*dt));if(c.stage<2){c.stage=2;tone(110,0,2,'sawtooth',.05);tone(165,0,2,'square',.03);}}
   else{titanBeam(e,0,false);I.charge=Math.max(0,1-(q-3.2)*3);}}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');}e.lift=Math.max(0,e.lift-dt*20);const q=t-6.7;goal([e.x,fl+28,e.z],fr+.5+q*.1,.55,175,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}
  titanPose(e,dt);}
 else if(c.kind==='wyrm'){const P=AR.pools[e.pool],px=P[0]*BS,pz=P[1]*BS,ay=AR.h*BS;
  if(t<1.3){goal([AR.x*BS,ay+6,AR.z*BS],PI*1.25,.78,210);if(Math.random()<.8)G.pt.push({x:px+(Math.random()-.5)*20,y:e.wy,z:pz+(Math.random()-.5)*20,vx:0,vy:16+Math.random()*10,vz:0,life:.5,max:.5,c:[.75,.9,.6],s:1.5,g:0});e.y=e.wy-30;}
  else if(c.stage<1){c.stage=1;shake(2.4);sfx('thud');burst(px,e.wy+2,pz,[.6,.85,.95],50,90,2.2,90);G.fxs.push({id:'ring',x:px,y:ay+.5,z:pz,ry:0,t:0,life:.7,s:2,grow:3});}
  else if(t<3.3){const q=Math.min(1,(t-1.3)/.8);e.y=e.wy-30+60*(1-(1-q)**3);I.jaw=.5;goal([px,ay+24,pz],PI*1.25+.2,.6,160);}
  else if(t<5.4){if(c.stage<2){c.stage=2;sfx('roar');}I.jaw=.85+Math.sin(t*30)*.05;shake(.5);goal([px,e.y+10,pz],fr+.35*Math.sin((t-3.3)*.8),.5,120,1-Math.exp(-2.5*dt));if(Math.random()<.5)G.pt.push({x:px+Math.sin(I.ry)*18,y:e.y+8,z:pz+Math.cos(I.ry)*18,vx:(Math.random()-.5)*30,vy:10,vz:(Math.random()-.5)*30,life:.5,max:.5,c:[.6,.85,.5],s:1.2,g:40});}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');}I.jaw=.2;const q=t-5.4;goal([px+Math.sin(fr+.9)*10,e.y+8,pz+Math.cos(fr+.9)*10],fr+.6,.5,120+q*4,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}
  e.x=px;e.z=pz;wyrmBody(e);}
 else if(c.kind==='bramble'){const oy=e.oy;
  if(t<1.2){goal([cx,oy+20,cz],PI*1.25,.8,230);shake(.25);I.anim='Idle';if(Math.random()<.5)burst(cx+(Math.random()-.5)*50,oy+1,cz+(Math.random()-.5)*50,[.6,.4,.25],2,30,1.3);}
  else if(t<3.3){const q=(t-1.2)/2.1;e.y=oy-80*(1-ease(q));shake(.7);goal([cx,oy+30,cz],PI*1.25+.3*q,.66,215);if(Math.random()<.7)burst(cx+(Math.random()-.5)*44,oy+1,cz+(Math.random()-.5)*44,[.55,.38,.22],3,50,1.6);}
  else if(c.stage<1){c.stage=1;e.y=oy;shake(2.8);G.hitstop=.05;sfx('thud');burst(cx,oy+2,cz,[.6,.42,.25],40,90,2.2);G.fxs.push({id:'ring',x:cx,y:oy+.5,z:cz,ry:0,t:0,life:.7,s:2.6,grow:4});}
  else if(t<5.4){if(c.stage<2&&t>3.6){c.stage=2;sfx('roar');I.anim='Roar';I.t=0;}shake(t>3.6?.55:0);goal([cx,oy+34,cz],fr+.35*Math.sin((t-3.3)*.8),.62,190,1-Math.exp(-2.5*dt));if(Math.random()<.4)G.pt.push({x:cx+(Math.random()-.5)*60,y:oy+50+Math.random()*20,z:cz+(Math.random()-.5)*60,vx:0,vy:-12,vz:0,life:1.2,max:1.2,c:Math.random()<.5?[1,.55,.15]:[.9,.3,.15],s:1.4,g:4});}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');I.anim='Idle';}const q=t-5.4;goal([cx+Math.sin(fr+.9)*10,oy+34,cz+Math.cos(fr+.9)*10],fr+.6,.6,180+q*4,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 else{const wing=t<3.2;
  if(t<1.1){goal([cx,by+12,cz],PI*1.25,.85,180);shake(.12);I.anim='Idle';e.y=by;}
  else if(t<3.2){const q=(t-1.1)/2.1,R=40*(1-q),an=q*PI*3;e.y=e.oy+60*(1-q);e.x=G.vault.x+Math.cos(an)*R;e.z=G.vault.z+8+Math.sin(an)*R;I.anim='Move';goal([e.x,e.y+18,e.z],PI*1.25,.75,180);}
  else if(c.stage<1){c.stage=1;e.y=e.oy;e.x=G.vault.x;e.z=G.vault.z+8;shake(2.5);sfx('thud');burst(e.x,e.oy+1,e.z,[.75,.6,1],36,80,2);G.fxs.push({id:'ring',x:e.x,y:e.oy+.5,z:e.z,ry:0,t:0,life:.7,s:2,grow:4});}
  else if(t<5.3){if(c.stage<2&&t>3.6){c.stage=2;sfx('roar');}I.anim=t>3.6?'Attack':'Idle';shake(t>3.6?.5:0);if(t>4.1&&(c.nv||0)<1||t>4.6&&(c.nv||0)<2){c.nv=(c.nv||0)+1;tone(500,0,.4,'sawtooth',.04,1.8);G.fxs.push({id:'ring',x:e.x,y:e.oy+.5,z:e.z,ry:0,t:0,life:.6,s:1,grow:3.5});for(let k=0;k<16;k++){const an=(k+(c.nv===2?.5:0))/16*6.283;for(let j=0;j<3;j++)G.pt.push({x:e.x+Math.sin(an)*8,y:e.oy+14+j,z:e.z+Math.cos(an)*8,vx:Math.sin(an)*(70+j*12),vy:0,vz:Math.cos(an)*(70+j*12),life:1,max:1,c:j?[1,.42,.94]:[1,.9,1],s:1.8-j*.3,g:0});}}goal([e.x,e.oy+20,e.z],fr+.4*Math.sin((t-3.2)*.8),.7,135,1-Math.exp(-3*dt));if(t>3.6&&Math.random()<.5)G.pt.push({x:e.x+(Math.random()-.5)*30,y:e.oy+10+Math.random()*30,z:e.z+(Math.random()-.5)*30,vx:0,vy:0,vz:0,life:.4,max:.4,c:[1,.42,.94],s:1.4,g:-20});}
  else if(t<C.len-.8){if(c.stage<3){c.stage=3;$('cine').classList.add('tcard');sfx('fanfare');}I.anim='Idle';const q=t-5.3;goal([e.x+Math.sin(fr+.9)*8,e.oy+20,e.z+Math.cos(fr+.9)*8],fr+.6,.68,128+q*3,1-Math.exp(-1.5*dt));}
  else{$('cine').classList.remove('tcard');goal(c.cam0.tgt,PI*1.25,.9,150,1-Math.exp(-6*dt));if(t>=C.len)endCine();}}
 G.shake*=Math.exp(-6*dt);const a=SET.shake?G.shake:0;cam.sh=[(Math.random()-.5)*a*2,(Math.random()-.5)*a*2,(Math.random()-.5)*a*2];}

/* ---- per frame ---- */
function gameStep(dt){readInput(dt);RUN.tick(dt);
 if(IN.pauseP){if(G.state==='play'){G.state='paused';heroRow($('hsw2'));ov('pause');}else if(G.state==='paused'){G.state='play';ov(null);}}
 if(G.state==='choose'){G.gdt=dt;G.time+=dt;stepChoose(dt);stepFx(dt);IN.atkTap=false;return;}
 if(G.state==='fly'&&G.fly){G.gdt=dt;G.time+=dt;stepFly(dt);stepFx(dt);for(const e of G.en)if(!e.dead)Object.assign(e.I,{x:e.x,y:e.y,z:e.z});IN.atkTap=false;return;}
 if(G.state==='cine'&&G.cine){buildNear(cam.tgt[0],cam.tgt[2],300,2);G.gdt=dt;G.time+=dt;stepCine(dt);stepFx(dt);for(const e of G.en)if(!e.dead)Object.assign(e.I,{x:e.x,y:e.y,z:e.z});return;}
 if(G.state==='loadout'){if(IN.relP)toggleLoadout();G.gdt=0;IN.atkTap=false;return;}
 if(G.state==='talk'){if(IN.talkP||IN.jumpP||IN.atkP||IN.atkTap)advDlg();IN.atkTap=false;G.gdt=dt;stepFx(dt);camFollow(dt);return;}

 if(G.state==='trans'&&G.trans){G.gdt=dt;G.time+=dt;stepTrans(dt);stepFx(dt);camFollow(dt);IN.atkTap=false;return;}
 if(G.state==='map'){G.gdt=dt;IN.atkTap=false;if(IN.pauseP||IN.relP)closeMap();return;}
 if(window.TOUR&&TOUR.on){G.gdt=dt;IN.atkTap=false;return;}
 if(G.state!=='play'){G.gdt=G.state==='start'||G.state==='won'?dt:0;if(G.state!=='paused')camFollow(dt,true);IN.atkTap=false;return;}
 aimUpdate(dt);if(IN.atkTap){IN.atkP=true;if(wepNow().type==='bow'&&!G.p.atk){fireArrow(false);G.p.atk={type:'bow',t:0,d:.22,rec:true};IN.atkP=false;}}
 if(BK.slow>0){BK.slow-=dt;dt*=.3;}BK.tick(dt);
 if(G.hitstop>0){G.hitstop-=dt;G.gdt=0;IN.atkTap=false;camFollow(dt);return;}
 const d=G.gdt=dt;G.time+=d;if(LF)LF.pre(d);if(G.ride&&G.ride.sled)FR.ride(d);else if(G.ride)stepRide(d);else stepPlayer(d);if(G.frost)frostStep(d);stepWeaponFx(d);stepEnemies(d);sndAt();stepWorld(d);if(LF)LF.post(d);emberFx(d);stepArrows(d);stepFx(d);camFollow(d);IN.atkTap=false;
 uiTick(d);
 if(G.toastT>0){G.toastT-=d;if(G.toastT<=0)$('toast').classList.remove('on');}}
function stepArrows(d){for(const a of G.ar){a.life-=d;a.x+=a.vx*d;a.z+=a.vz*d;if(a.vy)a.y+=a.vy*d;if(G.pt.length<230&&Math.random()<.7)G.pt.push({x:a.x,y:a.y,z:a.z,vx:0,vy:a.comet?6:0,vz:0,life:a.comet?.35:.18,max:a.comet?.35:.18,c:a.comet?[1,.5+Math.random()*.3,.15]:a.pierce?[1,.92,.5]:[.92,.95,1],s:a.comet?1.3:.8,g:0});if(solidAt(a.x,a.y,a.z)){a.life=0;burst(a.x,a.y,a.z,a.comet?[1,.8,.3]:[.8,.65,.45],a.comet?14:4,a.comet?40:15,1.2);if(a.comet)for(const e of G.en)if(!e.dead&&Math.hypot(e.x-a.x,e.z-a.z)<14)damage(e,2,0,0);continue;}
  for(const e of G.en){if(e.dead||a.hit.has(e))continue;const ey=e.y+(e.t==='bat'?6:0)+(e.t==='queen'?(e.I.qy||0):0),up=wyUp(e)||e.t==='rime'&&e.alt>8,[ex,ez]=tgtXZ(e);if(Math.hypot(ex-a.x,ez-a.z)<e.r+(up?5:1.5)&&(up||a.y>ey-1&&a.y<ey+e.eh+1)){a.hit.add(e);damage(e,a.dmg,a.vx*.2,a.vz*.2);if(a.root&&!e.dead&&!RUN.BOSS.includes(e.t)){e.stun=Math.max(e.stun||0,1.4);e.rootT=1.4;burst(e.x,e.y+2,e.z,[.35,.7,.25],10,25,1.2,30);}if(a.prism)burst(a.x,a.y,a.z,[.85,.65,1],6,25,1,20);if(!a.pierce){a.life=0;break;}}}}G.ar=G.ar.filter(a=>a.life>0);}
function stepFx(d){for(const q of G.pt){q.life-=d;q.vy-=q.g*d;q.x+=q.vx*d;q.y+=q.vy*d;q.z+=q.vz*d;q.vx*=Math.exp(-3*d);q.vz*=Math.exp(-3*d);}G.pt=G.pt.filter(q=>q.life>0);
 if(G.pt.length<200&&Math.random()<d*(light==='torch'?8:5)){const t=cam.tgt,dk=light==='torch';G.pt.push({x:t[0]+(Math.random()-.5)*160,y:t[1]+(dk?2+Math.random()*20:25+Math.random()*25),z:t[2]+(Math.random()-.5)*160,vx:dk?(Math.random()-.5)*6:9,vy:dk?(Math.random()-.5)*3:-5,vz:dk?(Math.random()-.5)*6:4,life:dk?3:6,max:dk?3:6,c:dk?[1,.95,.4]:(Math.random()<.5?[1,.62,.8]:[1,.95,.98]),s:dk?.8:1,g:0});}
 for(const f of G.fxs){f.t+=d;if(f.vy)f.y+=f.vy*d*(1-f.t/f.life*.7);}G.fxs=G.fxs.filter(f=>f.t<f.life);G.shake*=Math.exp(-9*d);}
G.fxs=[];
function camFollow(d,idle){const p=G.p;if(!p)return;
 // fixed isometric angle like a dungeon crawler: no rotation, smooth follow with a little look-ahead
 if(idle){cam.yaw+=d*.12;}else{cam.yaw+=wrapA(PI*1.25-cam.yaw)*Math.min(1,3*d);cam.pitch+=(.9-cam.pitch)*Math.min(1,3*d);}
 const lm=G.ride&&G.ride.sled?46:14,lx=clamp(p.vx*(lm>14?.5:.35),-lm,lm),lz=clamp(p.vz*(lm>14?.5:.35),-lm,lm);G.lead=G.lead||[0,0];G.lead[0]+=(lx-G.lead[0])*Math.min(1,2.5*d);G.lead[1]+=(lz-G.lead[1])*Math.min(1,2.5*d);
 const k=1-Math.exp(-6*d),ky=1-Math.exp(-3*d),B=G.rime&&G.lockC&&!G.rime.dead&&G.rime.state!=='wait'?G.rime:null,bw=B?clamp(.32-Math.hypot(B.x-p.x,B.z-p.z)/1200,.12,.3):0,tx=p.x+G.lead[0]+(B?(B.x-p.x)*bw:0),tz=p.z+G.lead[1]+(B?(B.z-p.z)*bw:0);cam.tgt[0]+=(tx-cam.tgt[0])*k;cam.tgt[2]+=(tz-cam.tgt[2])*k;cam.tgt[1]+=(Math.max(p.y,0)+6+(B?Math.min(14,B.alt*.2):0)-cam.tgt[1])*ky;
 if(B){const want=clamp(160+Math.hypot(B.x-p.x,B.z-p.z)*.4+B.alt*.5,170,290);cam.dist+=(want-cam.dist)*Math.min(1,2*d);}if(!B&&BK.f&&G.lockC&&G.state==='play'&&!BK.f.e.dead){const e=BK.f.e,D=Math.hypot(e.x-p.x,e.z-p.z),k2=Math.min(1,2*d),w=clamp(158+D*.35+(e.ult?22:0),165,218);cam.dist+=(w-cam.dist)*k2;const m=clamp(.26-D/900,.1,.24)*Math.min(1,6*d);cam.tgt[0]+=(e.x-cam.tgt[0])*m;cam.tgt[2]+=(e.z-cam.tgt[2])*m;}cam.dist=clamp(cam.dist,100,B?300:220);if(window.__camHook)window.__camHook(cam);const a=G.shake;cam.sh=[(Math.random()-.5)*a*2,(Math.random()-.5)*a*2,(Math.random()-.5)*a*2];}
// all particles go into one shared buffer and are drawn with a single call
const PTB={b:null,a:new Float32Array(240*36*11),I:[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]};
const PTF=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
function ptBatch(t){if(!PTB.b)PTB.b=gl.createBuffer();const A=PTB.a;let o=0,n=0;
 for(const q of G.pt){if(n>=240)break;if(Math.abs(q.x-t[0])>140||Math.abs(q.z-t[2])>140)continue;const age=1-q.life/q.max,cc=q.c2?q.c.map((v,k)=>v+(q.c2[k]-v)*Math.min(1,age*1.25)):(q.c||[1,1,1]);
  const sc=q.grow?q.s*(1+age*q.grow)*(age>.8?(1-age)*5:1):q.s*Math.max(.2,q.life/q.max),h=sc/2,cx=q.x,cy=q.y+h,cz=q.z;n++;
  for(const nv of PTF){const ax=nv[0]?0:nv[1]?1:2,u=(ax+1)%3,w=(ax+2)%3,sg=nv[ax];const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>{const p=[0,0,0];p[ax]=sg*h;p[u]=a*h;p[w]=b*h;return p;});
   for(const k of (sg>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])){const p=c[k];A[o++]=cx+p[0];A[o++]=cy+p[1];A[o++]=cz+p[2];A[o++]=nv[0];A[o++]=nv[1];A[o++]=nv[2];A[o++]=cc[0];A[o++]=cc[1];A[o++]=cc[2];A[o++]=1;A[o++]=0;}}}
 return o/11;}
function playExtras(){const out=[];
 if(SOFT&&GQS[GQ].pt)for(const q of G.pt){const age=1-q.life/q.max,cc=q.c2?q.c.map((v,k)=>v+(q.c2[k]-v)*Math.min(1,age*1.25)):(q.c||[1,1,1]);out.push({m:MODELS.pcube,x:q.x-.5,y:q.y,z:q.z-.5,ry:0,s:q.grow?q.s*(1+age*q.grow)*(age>.8?(1-age)*5:1):q.s*Math.max(.2,q.life/q.max),anim:'',t:0,fxc:1,ptint:[...cc,1]});}
 for(const c of G.cyc){const g=Math.min(1,(c.max-c.life)*4,c.life*3+.3);out.push({m:MODELS.sandtwister,x:c.x,y:c.y,z:c.z,ry:-c.a,s:.75*g,anim:'',t:0,fxc:1});}
 for(const a of G.ar)out.push({m:MODELS[a.m||'arrow'],x:a.x,y:a.y,z:a.z,ry:a.ry,s:a.m?.7:.6,anim:'',t:0,fxc:1});
 for(const o of G.orbs||[])out.push({m:o.m?MODELS[o.m]:MODELS.orbfx,x:o.x,y:o.y,z:o.z,ry:o.m?Math.atan2(o.vx,o.vz):G.time*4,s:o.m?1:o.big?1.6:.8,anim:'',t:0,fxc:1});
 for(const r of G.rings)out.push({m:MODELS[r.m||'wave'],x:r.x,y:r.y,z:r.z,ry:G.time*.7,s:r.r/32,anim:'',t:0,fxc:1});
 const q=G.queen;if(q&&!q.dead&&q.mark)out.push({m:MODELS.mark,x:q.x,y:q.y+.3,z:q.z,ry:G.time*2,s:1+sn(G.time*20)*.05,anim:'',t:0,fxc:1});
 for(const f of G.fxs){const q=f.t/f.life;out.push({m:MODELS[f.id],x:f.x,y:f.y,z:f.z,ry:f.ry,s:f.s*(f.grow?1+q*f.grow:1),anim:'',t:0,fxc:1,rz:f.rz});}
 for(const h of G.haz||[]){const q=clamp(h.t/h.T,0,1);if(h.t<0)continue;
  if(h.k==='goo'&&!h.done){out.push({m:MODELS.gmark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*2,s:.35+.25*q,anim:'',t:0,fxc:1});out.push({m:MODELS.goob,x:h.x,y:h.y+4+(1-q)*(1-q)*130,z:h.z,ry:G.time*3,s:1,anim:'',t:0,fxc:1});}
  if(h.k==='pud')out.push({m:MODELS.gpud,x:h.x,y:h.y+.25,z:h.z,ry:h.x,s:Math.max(.05,Math.min(1,h.t*4)*(h.t>h.T-.8?(h.T-h.t)/.8:1)),anim:'',t:0,fxc:1});
  if(h.k==='sand'&&!h.done)out.push({m:MODELS.cmark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*3,s:.3+.2*q,anim:'',t:0,fxc:1});
  if(h.k==='echo'&&!h.done){out.push({m:MODELS.cmark,x:h.x,y:h.y+.3,z:h.z,ry:-G.time*3,s:.25+.2*q,anim:'',t:0,fxc:1});out.push({m:MODELS.orbfx,x:h.sx+(h.x-h.sx)*q,y:h.sy+(h.y+2-h.sy)*q+Math.sin(q*PI)*14,z:h.sz+(h.z-h.sz)*q,ry:G.time*6,s:1.1,anim:'',t:0,fxc:1});}
  if(h.k==='gey'&&!h.done)out.push({m:MODELS.cmark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*3,s:.35+.2*q,anim:'',t:0,fxc:1});
  if(h.k==='ice'&&!h.done){out.push({m:MODELS.imark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*2,s:.3+.15*q,anim:'',t:0,fxc:1});out.push({m:MODELS.icfall,x:h.x,y:h.y+(1-q)*(1-q)*130,z:h.z,ry:h.x,s:1,anim:'',t:0,fxc:1});}
  if(h.k==='fbomb'&&!h.done){const u=clamp(h.t/h.T,0,1);out.push({m:MODELS.imark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*3,s:.4+.25*u,anim:'',t:0,fxc:1});out.push({m:MODELS.fbomb,x:h.sx+(h.x-h.sx)*u,y:h.sy+(h.y+3-h.sy)*u+Math.sin(u*PI)*30,z:h.sz+(h.z-h.sz)*u,ry:G.time*6,s:1.2,anim:'',t:0,fxc:1});}
  if(h.k==='ispk'&&!h.done)out.push({m:MODELS.imark,x:h.x,y:h.y+.3,z:h.z,ry:-G.time*(1+q*4),s:.5+.06*sn(G.time*30)*q,anim:'',t:0,fxc:1});
  if(h.k==='crys'&&!h.done){out.push({m:MODELS.cmark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*2,s:.3+.15*q,anim:'',t:0,fxc:1});if(!h.up)out.push({m:MODELS.cfall,x:h.x,y:h.y+(1-q)*(1-q)*140,z:h.z,ry:h.x,s:1,anim:'',t:0,fxc:1});}
  if(h.k==='thorn'&&!h.done)out.push({m:MODELS.tmark,x:h.x,y:h.y+.3,z:h.z,ry:-G.time*(1+q*4),s:.62+.06*sn(G.time*30)*q,anim:'',t:0,fxc:1});
  if(h.k==='hex'&&!h.done)out.push({m:MODELS.hexmark,x:h.x,y:h.y+.3,z:h.z,ry:G.time*(1+q*5),s:.64+.05*sn(G.time*30)*q,anim:'',t:0,fxc:1});}
 return out;}

/* ---- player animation: speed-matched, leaning, squash and stretch ---- */
// Rook's sprint: a real sprinter's stride. Knee drive in front, heel kick behind, big bent-arm pumps, deep lean and a flight phase between footfalls.
function rookSprint(S,ph,k,t,armRhold){const sw=Math.sin(ph),cw=Math.cos(ph),k2=k*k;
 const leg=(phi)=>{const sp=Math.sin(phi),cp=Math.cos(phi),f=Math.max(0,-sp),b=Math.max(0,sp),kick=b*Math.max(0,-cp);return {r:-1.75*f**.8*k+1.05*b*k-.15*kick*k,y:(2.6*f+2.4*kick)*k,z:(1.7*f-1.6*kick)*k};};
 const L=leg(ph),Rl=leg(ph+Math.PI);S('legL',[L.r,0,0],[0,L.y,L.z]);S('legR',[Rl.r,0,0],[0,Rl.y,Rl.z]);
 const arm=(phi)=>{const sp=Math.sin(phi),f=Math.max(0,-sp),b=Math.max(0,sp);return 1.0*f*k-1.95*b**.9*k;};
 const aL=arm(ph),aR=arm(ph+Math.PI);S('armL',[aL-.25*k,0,-.18*k],[0,Math.max(0,-aL)*.6,Math.max(0,-aL)*.9]);
 if(armRhold<-.4)S('armR',[armRhold*(1-k)+(aR-.25*k)*.55,0,.18*k],[0,Math.max(0,-aR)*.6,Math.max(0,-aR)*.9]);
 else S('armR',[armRhold*(1-k)+(1.25+Math.sin(ph)*.12)*k,.25*k,.35*k],[0,.6*k,-.8*k]);S('wep',[1.3*k,0,0]);
 const flight=1-Math.abs(sw),foot=Math.abs(sw)**8,lean=.1+.6*k2,tw=sw*.34*k;
 S('body',[lean,tw,0]);S('head',[-lean*.55,-tw*.75,0]);S('cape',[.6+1.7*k+flight*.35*k,0,Math.sin(t*26)*.16*k]);
 return {r:[.2*k,0,sw*.06*k],t:[0,flight*3.1*k-foot*.9*k,0],s:[1+foot*.07*k,1-foot*.1*k,1+foot*.07*k]};}
function posePlayer(I){const p=G.p,o={},S=(k,r,t,s)=>{o[k]={r:r||[0,0,0],t:t||[0,0,0],s:s||[1,1,1]};};if(!p)return o;
 const H0=HERO[G.hero],run=Math.min(1,p.hs/H0.maxs),ph=p.phase,sw=sn(ph),lift=Math.abs(sn(ph)),t=I.t,rel=wepNow().type,hold=rel==='bow'?-.5:-.35;
 // sprint: deep lean, high knees, pumping arms, shoulder twist, bounce between footfalls
 const k=run,k2=k*k,cw=Math.cos(ph),flight=1-Math.abs(sw),foot=Math.abs(sw)**6;
 let root={r:[0,0,sw*.05*k],t:[0,flight*1.9*k+sn(t*2.2)*.12*(1-k),0],s:[1+foot*.05*k,1+sn(t*2.2)*.015*(1-k)-foot*.07*k,1+foot*.05*k]};
 const lean=.06+.42*k2+(p.dashT>0?.08:0),bank=-p.turn*.4*k,tw=sw*.26*k;
 S('body',[lean,tw,bank]);S('head',[-lean*.85,-tw*.8+p.turn*.35,-bank*.6]);
 const lfL=Math.max(0,-sw)*k,lfR=Math.max(0,sw)*k;
 S('legL',[sw*1.25*k-lfL*.25,0,0],[0,lfL*1.6,lfL*1.2]);S('legR',[-sw*1.25*k-lfR*.25,0,0],[0,lfR*1.6,lfR*1.2]);
 S('armL',[-sw*1.35*k-.3*k+(1-k)*sn(t*2.2)*.06,0,-.12-.18*k],[0,0,0]);
 S('armR',[hold*(1-k)+(sw*1.15*k-.35*k),0,.12+.18*k]);
 S('cape',[.4+1.3*k+flight*.25*k,0,sn(t*14)*.08*k]);
 if(G.hero==='rook'&&p.ground&&!p.roll&&!p.swim&&!G.ride){const dt=G.gdt||0;
  if(k>.05){root=rookSprint(S,ph,k,t,hold);S('head',[-(.1+.6*k2)*.55,p.turn*.35,0]);S('body',[.1+.6*k2+(p.launch>0?p.launch*1.1:0)+(p.dashT>0?.1:0),Math.sin(ph)*.34*k,-p.turn*.45*k]);
   if(p.launch>0){root.t[1]-=p.launch*5;S('armL',[.9,0,-.3]);S('armR',[-1.7,0,.3]);}}
  else{const b=sn(t*3.4);root={r:[0,0,0],t:[0,-.35+b*.25,0],s:[1,1+b*.015,1]};S('body',[.14,.12,0]);S('head',[-.12,-.1+sn(t*.9)*.25,0]);S('legL',[-.22,0,.05],[0,.15,0]);S('legR',[.18,0,0]);S('armL',[-.45+b*.06,0,-.22]);S('armR',[hold-.1+b*.05,0,.2]);S('cape',[.35+sn(t*2)*.05,0,0]);}
  if(p.skid>0){const q=Math.min(1,p.skid/.3);root.t[1]=-1.4*q;S('body',[-.38*q,0,0]);S('head',[.2*q,0,0]);S('legL',[-1.05*q,0,0],[0,0,1.2*q]);S('legR',[.55*q,0,0],[0,.8*q,0]);S('armL',[-.4,0,-1.1*q]);S('armR',[hold,0,1.0*q]);S('cape',[1.4*q+.3,0,0]);}}
 if(!p.ground&&!p.roll){const fw=clamp(p.hs/H0.maxs,0,1);root={r:[0,0,-p.turn*.15],t:[0,0,0],s:[1,1,1]};
  if(p.glide){const fl=sn(t*9),sway=sn(t*2.6);S('armL',[.15+fl*.12,0,-1.55+fl*.22]);S('armR',[.15-fl*.12,0,1.55-fl*.22]);S('legL',[.5+sn(t*4)*.12,0,.12]);S('legR',[.2-sn(t*4)*.12,0,-.12]);S('body',[.45,0,bank*1.6+sway*.08]);S('head',[-.35,p.turn*.3,0]);S('cape',[1.5,0,sn(t*13)*.18]);root.t[1]+=sway*.5;root.r[2]+=-p.turn*.3+sway*.05;}
  else if(p.leap>0){const q=1-p.leap/.55;S('body',[.95-.4*q,0,0]);S('head',[-.75,0,0]);S('armL',[-2.9,0,-.25]);S('armR',[rel==='bow'?-2.6:-2.9,0,.25]);S('legL',[.7,0,0],[0,1,0]);S('legR',[.5,0,0],[0,1.4,0]);S('cape',[2,0,sn(t*30)*.15]);root.r[0]=.35*(1-q);}
  else if(p.vy>18){const k=clamp(p.vy/H0.jump,0,1),j=p.jt/.14;S('body',[.12+.25*fw,0,bank]);S('head',[-.15,p.turn*.3,0]);S('armL',[-2.4*k-.5,0,-.35-.3*k]);S('armR',[rel==='blade'?-1.4:-2.0*k-.5,0,.35+.3*k]);
   S('legL',[-1.35*k-.2,0,0],[0,1.6*k,.8*k]);S('legR',[.55*k+.1,0,0],[0,.4,0]);root.s=[1-.1*j-.04*k,1+.18*j+.06*k,1-.1*j-.04*k];S('cape',[1.2+.6*k,0,0]);}
  else if(p.vy>-24){const a=1-Math.abs(p.vy)/24;S('body',[.2+.2*fw,0,bank]);S('head',[-.2,p.turn*.3,0]);S('armL',[-.9,0,-.9-.3*a]);S('armR',[rel==='blade'?-1.1:-.9,0,.9+.3*a]);S('legL',[-.8-.4*a,0,0],[0,1.4*a,.6*a]);S('legR',[-.5-.3*a,0,0],[0,1*a,.4*a]);S('cape',[1.5,0,0]);root.s=[1+.04*a,1-.05*a,1+.04*a];}
  else{const k=clamp(-p.vy/110,0,1),w=sn(t*16);S('body',[.05,0,bank]);S('head',[-.3*k,p.turn*.3,0]);S('armL',[-2.3-k*.5+w*.2*k,0,-.75-k*.35]);S('armR',[rel==='blade'?-1.6:-2.3-k*.5-w*.2*k,0,.75+k*.35]);S('legL',[.25+w*.25*k,0,0]);S('legR',[-.45-w*.25*k,0,0],[0,.6,0]);S('cape',[2.1+k*.6,0,sn(t*22)*.14*k]);root.s=[1-.05*k,1+.08*k,1-.05*k];}
  if(p.flip>0){const q=1-p.flip/.42,e=q<.5?2*q*q:1-2*(1-q)*(1-q),th=e*PI*2,c=5.5,tk=Math.sin(q*PI);root.r[0]=th;root.t=[0,c-c*Math.cos(th)+tk*1.2,-c*Math.sin(th)];root.s=[1,1,1];
   S('legL',[-2*tk-.2,0,0],[0,2.2*tk,1.4*tk]);S('legR',[-2*tk-.2,0,0],[0,2.2*tk,1.4*tk]);S('armL',[-1.6*tk,0,-.4-.6*(1-tk)]);S('armR',[-1.6*tk,0,.4+.6*(1-tk)]);S('body',[.6*tk,0,0]);S('head',[.5*tk,0,0]);S('cape',[1.8,0,0]);}}
 if(p.pop>0&&p.ground){const k=p.pop/.16;root.s=[1-.06*k,1+.1*k,1-.06*k];root.t[1]+=k*.8;}
 if(p.land>0&&!p.roll){const L=.14+.14*(p.landK||.5),q=p.land/L,k=q*(.6+.6*(p.landK||.5)),bo=Math.sin((1-q)*PI)*.0;root.s=[1+.2*k,1-.3*k,1+.2*k];root.t[1]-=1.4*k;S('legL',[-.7*k,0,0],[0,.8*k,.4*k]);S('legR',[.3*k,0,0]);S('body',[.45*k+lean*(1-k),0,bank]);S('head',[-.3*k,0,0]);S('armL',[.5*k,0,-.6*k]);S('armR',[hold*(1-k)+.4*k,0,.6*k]);S('cape',[.4+.9*k,0,0]);}
 if(p.roll>0){const q=1-p.roll/.38,e=q<.5?2*q*q:1-2*(1-q)*(1-q),th=e*PI*2,tk=Math.min(1,Math.sin(Math.min(1,q*1.25)*PI)*1.6),c=4.6;
  root.r=[th,0,0];root.t=[0,c-c*Math.cos(th)-1.6*tk,-c*Math.sin(th)];root.s=[1+.06*tk,1-.12*tk,1+.06*tk];
  S('legL',[-2.1*tk,0,0],[0,2.4*tk,1.2*tk]);S('legR',[-2.1*tk,0,0],[0,2.4*tk,1.2*tk]);S('armL',[-1.7*tk-.2,0,-.3]);S('armR',[-1.7*tk-.2,0,.3]);S('head',[.7*tk,0,0]);S('body',[.75*tk,0,0]);S('cape',[.3+1.2*tk,0,0]);S('wep',[0,0,0]);}
 if(p.hk){const H=p.hk,c=hand(p),up=Math.atan2(H.y-c[1],Math.hypot(H.x-c[0],H.z-c[2])||1);root.s=[1,1,1];
  if(H.st==='wind'){const a=(H.a||0)-p.ry,w=ease(H.t/.07);root.r=[-.12*w,0,0];S('body',[-.12*w+sn(a)*.1,-.75*w,cs(a)*.1]);S('head',[-.15,.6*w,0]);S('armL',[-2.9*w,0,-.15+sn(a)*.22]);S('armR',[.35,0,.75]);S('legL',[.55*w,0,.05]);S('legR',[-.65*w,0,-.05]);}
  else if(H.st==='out'){const w=ease(H.t/.07);root.r=[.32*w,0,0];S('body',[.4*w,-.75+1.7*w,0]);S('head',[-.45*w,-.7*w,0]);S('armL',[-2.9+(1.33-up)*w,0,-.05]);S('armR',[.35+.8*w,0,.8]);S('legL',[.55-1.5*w,0,.05]);S('legR',[-.65+1.5*w,0,-.05]);}
  else if(H.st==='yank'){const w=ease((H.t-.05)/.12),v=1-w;root.r=[-.35*w,0,0];S('body',[.4*v-.55*w,.95*v-1.25*w,0]);S('head',[-.3+.4*w,-.6*v+.9*w,0]);S('armL',[-1.57*v+.75*w-up*v,0,-.05-.5*w]);S('armR',[-.5*w+.6*v,0,.7]);S('legL',[-.95,0,.05]);S('legR',[.85*v+.2*w,0,-.05]);}
  else if(H.t<.08){root.r=[-.45,0,0];S('body',[-.25,.45,0]);S('head',[.25,-.35,0]);S('armL',[-1.45-up,0,-.1]);S('armR',[-1.2,0,-.35]);S('legL',[-1.15,0,.1]);S('legR',[-.9,0,-.1]);}
  else{const w=ease((H.t-.08)/.1),f2=sn(H.t*38)*.12;root.r=[.95*w-up*.6,0,0];S('body',[.18,.55,0]);S('head',[-.9*w,-.4,0]);S('armL',[-2.55*w-1.3*(1-w),0,-.05]);S('armR',[.9*w,0,.55+f2]);S('legL',[.65*w+f2,0,.08]);S('legR',[.95*w-f2,0,-.08]);}}
 const a=p.atk,eo=x=>1-(1-x)**3;
 if(a&&a.type==='blade'){const q=clamp(a.t/a.d,0,1);
  if(a.combo<2){const dir=a.combo===0?1:-1,w=q<.26?ease(q/.26):1,s=q<.26?0:eo(clamp((q-.26)/.3,0,1)),rc=q>.62?ease((q-.62)/.38):0,k=1-.7*rc;
   const tw=dir*(.85*w-2.1*s)*k;S('body',[(.12+.3*s)*k+lean*.3,tw,dir*.12*s*k]);S('head',[-.1,-tw*.55,0]);
   S('armR',[(-1.4-.25*s+.3*(1-w))*k-.35*(1-k),dir*(1.0*w-2.2*s)*k,(.25+.2*w)*k]);S('wep',[0,0,dir*(-.5*w+.7*s)*k]);
   S('armL',[(-.7+.5*s)*k,0,(-.5-.4*s)*k]);S('legL',[-.55*dir*k,0,0],[0,0,0]);S('legR',[.55*dir*k,0,0],[0,0,0]);
   root.t[1]+=(a.combo===1?Math.sin(clamp((q-.2)/.5,0,1)*PI)*1.8:0);root.r[2]+=-dir*.08*s*k;S('cape',[.8+s*.8,0,-dir*.3*s]);}
  else{const c0=q<.2?ease(q/.2):1,sp=q<.2?0:q<.8?ease((q-.2)/.6):1,ld=q>.8?(q-.8)/.2:0;
   root.r[1]=-PI*2*sp;root.t[1]+=(q>.2&&q<.8?Math.sin((q-.2)/.6*PI)*7:0)-1.6*c0*(q<.2?1:0);root.s=q<.2?[1+.12*c0,1-.16*c0,1+.12*c0]:ld>0?[1+.15*(1-ld),1-.2*(1-ld),1+.15*(1-ld)]:[.95,1.08,.95];
   S('body',[q<.2?.4*c0:ld>0?.5*(1-ld):-.1,0,0]);S('armR',[-1.55,0,1.3*(1-ld)+.2]);S('armL',[-1.4,0,-1.2*(1-ld)-.2]);S('wep',[0,0,-.4]);
   S('legL',[q<.2?-.7*c0:-.3,0,0]);S('legR',[q<.2?-.7*c0:.4,0,0]);S('cape',[1.6,0,0]);S('head',[-.2,0,0]);}}
 if(a&&a.type==='bow'){const c=a.hold?clamp(a.charge/.55,0,1):0,rc=a.rec?1-a.t/a.d:0,full=c>=1?sn(t*60)*.025:0;
  S('body',[-.05-.08*c+.2*rc,-.75-.15*c,full]);S('armR',[-1.57+.35*rc,.55,0]);S('armL',[-1.45-.1*c,.35,0],[0,0,-c*3+rc*1.6]);S('head',[0,.8,0]);
  S('legL',[.5,0,.18]);S('legR',[-.45,0,-.18]);root.t[1]+=-.9*c;root.t[2]=(root.t[2]||0)-rc*1.5;S('wep',[0,0,-.15*c+.25*rc]);S('cape',[.5+rc,0,0]);if(c>=1)I.tint=[1,.95,.6,.22+sn(t*30)*.1];}
 if(a&&a.type==='spear'){const q=clamp(a.t/a.d,0,1);
  if(a.combo<2){const w=q<.3?ease(q/.3):1,s=q<.3?0:eo(clamp((q-.3)/.22,0,1)),rc=q>.6?ease((q-.6)/.4):0,k=1-rc,side=a.combo?-1:1,ax=(-1.05-.5*s)*k;
   S('armR',[ax,0,.12*k],[0,0,(-2.2*w+4.4*s)*k]);S('wep',[(-ax-.33)*k,0,0]);S('armL',[(-1.1-.35*s)*k,0,-.35*k],[0,0,1.6*s*k]);
   S('body',[(.1+.25*s)*k,(-.45*w+.25*s)*k*side,0]);S('head',[-.1,.3*w*k*side,0]);S('legL',[-.6*k,0,0]);S('legR',[.55*k,0,0]);S('cape',[.6+.8*s,0,0]);}
  else{const c0=q<.16?ease(q/.16):1,d0=q>=.16&&q<.58,rc=q>.62?ease((q-.62)/.38):0,k=1-rc;
   root.t[1]+=(q<.16?-1.5*c0:d0?1.4:0)*k;S('body',[(q<.16?.5*c0:.7)*k,0,0]);S('armR',[-1.6*k,0,.05],[0,0,(q<.16?-2:4.5)*k]);S('wep',[.9*k,0,0]);S('armL',[-1.45*k,0,-.2],[0,0,2*k]);
   S('legL',[(q<.16?-.9:-1.2)*k,0,0]);S('legR',[(q<.16?.6:1.1)*k,0,0]);S('head',[-.6*k,0,0]);S('cape',[1.9*k+.3,0,sn(t*30)*.1]);}}
 if(a&&a.type==='hammer'){const q=clamp(a.t/a.d,0,1);let ar,b,ry=0,wp=0;
  if(q<.4){const k=ease(q/.4);ar=-.3-2.95*k;b=-.38*k;wp=-.7*k;root.t[1]+=k*2.6;root.s=[1-.05*k,1+.07*k,1-.05*k];ry=.25*k;}
  else if(q<.47){const k=(q-.4)/.07,k2=k*k;ar=-3.25+2.25*k2;b=-.38+1.1*k2;wp=-.7+.8*k2;root.t[1]+=2.6-4.2*k2;}
  else if(q<.72){const k=(q-.47)/.25;ar=-1+.05*k;b=.72-.1*k;wp=.1;root.t[1]+=-1.6+.4*k;root.s=[1.12-.06*k,.86+.06*k,1.12-.06*k];}
  else{const k=ease((q-.72)/.28);ar=-.95+.25*k;b=.62*(1-k);wp=.1*(1-k);root.t[1]+=-1.2*(1-k);}
  S('armR',[ar,ry,.05]);S('armL',[ar*.94,ry,-.05]);S('body',[b,-ry,0]);S('head',[-b*.5,0,0]);S('wep',[wp,0,0]);S('legL',[-.5,0,0]);S('legR',[.5,0,0]);S('cape',[1-b*.6,0,0]);}
 if(p.swim&&!G.ride){const sp=clamp(p.hs/(H0.maxs*.6),0,1),st=p.phase*1.6,tr=1-sp;root={r:[0,0,sn(st)*.08*sp],t:[0,sn(t*3.2)*.35,0],s:[1,1,1]};
  S('body',[.55*sp+.08,sn(st)*.25*sp,0]);S('head',[-.5*sp,-sn(st)*.2*sp,0]);const aL=(st%(2*PI))-PI,aR=((st+PI)%(2*PI))-PI;
  S('armL',[aL*sp-.5*tr,0,-.25*sp+tr*(-1.25+sn(t*4)*.35)]);S('armR',[aR*sp-.5*tr,0,.25*sp+tr*(1.25-sn(t*4)*.35)]);
  S('legL',[.55*sp+sn(st*2.4)*.55*sp+tr*sn(t*4)*.45,0,0]);S('legR',[.55*sp-sn(st*2.4)*.55*sp-tr*sn(t*4)*.45,0,0]);S('cape',[.3+.9*sp,0,sn(t*5)*.12]);
  if(p.dive>0){S('body',[1.1,0,0]);S('head',[.2,0,0]);S('armL',[-3,0,-.15]);S('armR',[-3,0,.15]);S('legL',[.3+sn(t*14)*.3,0,0]);S('legR',[.3-sn(t*14)*.3,0,0]);root.r=[.5,0,0];}}
 if(G.ride){root={r:[0,0,0],t:[0,sn(t*30)*.3,0],s:[1,1,1]};S('legL',[-1.5,0,0]);S('legR',[-1.5,0,0]);S('armL',[-2.9,0,-.4+sn(t*8)*.15]);S('armR',[-2.9,0,.4-sn(t*8)*.15]);S('body',[-.15,0,sn(t*5)*.06]);S('head',[-.2,0,0]);S('cape',[1.6,0,sn(t*20)*.1]);}
 o.root=root;if(!G.ride&&p.inv>0&&!p.roll&&((p.inv*16)|0)%2)I.tint=[1,1,1,.7];
 return o;}

/* ---- HUD ---- */
const HEARTP=['.xx.xx.','xxxxxxx','xxxxxxx','.xxxxx.','..xxx..','...x...'].flatMap((r,y)=>[...r].map((c,x)=>c==='x'?`<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`:'')).join('');
function hudHearts(){const p=G.p;if(!p)return;const m=maxHP();let h='';for(let i=0;i<m;i++)h+=`<svg viewBox="0 0 7 6" class="ht${i<p.hp?'':' off'}" aria-hidden="true">${HEARTP}</svg>`;$('hearts').innerHTML=h;$('hud').classList.toggle('low',p.hp<=1&&p.hp>0);$('hearts').setAttribute('aria-label',p.hp+' of '+m+' hearts');}
function hudGems(){$('gems').textContent=G.gems;}
function hudKeys(){$('keyw').hidden=!(G.keys>0||G.lvl===4);$('keys').textContent=G.keys||0;}
function hudRelics(){const w=wepNow(),st=gearStats();$('relics').innerHTML=`<button data-r="w" aria-pressed="true"><b>${w.type==='blade'?'/':w.type==='bow'?')':'T'}</b>${w.n}</button><button data-r="l" aria-pressed="false"><b>L</b>Loadout · armour ${st.def}</button>`;}
function hud(on){$('hud').classList.toggle('on',on);if(on){$('lvn').innerHTML=(G.lvl?'World '+G.lvl:'Tutorial')+' <span>·</span> '+LVN[G.lvl];$('hud').classList.toggle('tut',G.lvl===0);rpInit();hudHearts();hudGems();hudRelics();hudKeys();}}
function rpInit(){const L=SAMP.length;let mi=-1,bi=-1;SAMP.forEach((q,i)=>{if(q.kind==='mini'&&mi<0)mi=i;if(q.kind==='arena'&&bi<0)bi=i;});if(G.lvl===0){mi=-1;bi=-1;}G.rp={mi,bi,L,best:0};
 $('rmk').innerHTML=(mi>0?`<i class="mk mini" style="left:${mi/L*100}%"></i>`:'')+(bi>0?`<i class="mk boss" style="left:${bi/L*100}%"></i>`:'');}
function uiTick(d){const R2=G.rp,p=G.p;if(R2&&p&&SAMP.length){R2.t=(R2.t||0)-d;if(R2.t<=0){R2.t=.25;let bi=0,bd=1e9;const px=p.x/BS,pz=p.z/BS;for(let i=0;i<SAMP.length;i+=2){const q=SAMP[i],dd=(q.x-px)**2+(q.z-pz)**2;if(dd<bd){bd=dd;bi=i;}}
   R2.best=Math.max(R2.best,bi);const f=Math.min(1,R2.best/(R2.L-1));$('rf').style.width=f*100+'%';$('rme').style.left=(bi/(R2.L-1)*100)+'%';$('rpct').textContent=Math.round(f*100)+'%';
   const mk=$('rmk').children;for(const m of mk){if(m.classList.contains('mini'))m.classList.toggle('done',!!(G.en.find(e=>['shardback','scorpk','gloom','jarl'].includes(e.t)&&e.dead)));if(m.classList.contains('boss'))m.classList.toggle('done',!!G.portalOpen);}}}
 const bf=$('bossfill'),bt=$('bosstr');if(bf&&$('boss').classList.contains('on')){const w=parseFloat(bf.style.width)||0;G.btw=G.btw==null||G.btw<w?w:G.btw;if((G.bwl??w)>w+.01){$('boss').classList.remove('hit');void $('boss').offsetWidth;$('boss').classList.add('hit');G.btd=.5;}G.bwl=w;G.btd=(G.btd||0)-d;if(G.btd<=0)G.btw=Math.max(w,G.btw-d*40);bt.style.width=G.btw+'%';
  const nm=$('bossn').textContent,nt=nm==='Sirocco'||nm==='Prismarch'||nm==='Hex Owl Matriarch'||nm==='Queen Gloop'||nm==='Rimefang'?[66,33]:nm==='Gloomwing'||nm==='Jarl Brumtusk'||nm==='Sandstorm Emperor'||nm==='Prism Shardback'||nm.startsWith('Mossjaw')?[50]:[];if(G.bnm!==nm){G.bnm=nm;$('bnt').innerHTML=nt.map(x=>`<i class="nt" style="left:${x}%"></i>`).join('');}
  $('boss').classList.toggle('p2',nt.length===2&&w<=66&&w>33||nt.length===1&&w<=50);$('boss').classList.toggle('p3',nt.length===2&&w<=33);}
 else{G.btw=null;G.bwl=null;}
 const g=G.dlg;if(g&&g.full&&g.c<g.full.length){g.c=Math.min(g.full.length,g.c+d*55);$('dlgt').textContent=g.full.slice(0,g.c|0);if(g.c>=g.full.length)$('dlg').classList.remove('typing');if((g.c|0)%3===0&&g.lc!==(g.c|0)){g.lc=g.c|0;try{tone(520+Math.random()*120,0,.03,'square',.012);}catch(e){}}}
 $('darkfx').classList.toggle('on',!!G.dark&&G.state==='play');if(!G.frost||G.state!=='play'&&G.state!=='paused'){$('frostfx').style.opacity=0;$('blizfx').style.opacity=0;}$('sandfx').classList.toggle('on',(G.storm||0)>0&&G.state==='play');$('rprog').style.opacity=$('boss').classList.contains('on')?0:1;
 $('keyhelp').classList.toggle('dim',G.time>14&&G.state==='play'&&G.lvl>0);if(G.tut)tutTick(d);}
function ov(which){if(which==='start')try{refreshStart();}catch(e){}for(const id of ['start','pause','won','loadout','mapov'])$(id).classList.toggle('on',id===which);}

/* ================= UI ================= */
const $=id=>document.getElementById(id),labBox=$('labels');
function makeLabels(){labBox.innerHTML='';for(const L of labels){const b=document.createElement(L.row?'div':'button');b.className='lab'+(L.row?' row':'');b.textContent=L.txt;if(!L.row)b.onclick=()=>{cur=L.id;selAnim=null;setMode('model');};labBox.appendChild(b);L.el=b;}}
function setMode(m){if(mode==='play'&&m!=='play'&&G.state==='play'){G.state='paused';}mode=m;sceneVer++;hud(m==='play');$('hint').style.display=m==='play'?'none':'';for(const b of $('views')?$('views').children:[])b.setAttribute('aria-pressed',b.dataset.v===m);fx=[];cam.auto=true;
 if(m==='play'){if(!G.p){const l=SAVE.last;RUN.skip=1;newGame('momo');if(l!=null){SAVE.last=l;saveGear();}G.state='start';}insts=G.insts;labels=[];ov(G.state==='start'?'start':G.state==='paused'?'pause':G.state==='won'?'won':null);cam.auto=false;$('panel').classList.remove('on');makeLabels();return;}else ov(null);
 if(m==='diorama'){sceneDiorama();Object.assign(cam,{yaw:.7,pitch:.6,dist:Math.min(230,190*Math.max(1,1.1*H/W)),tgt:[0,12,0]});}
 if(m==='lineup'){if(!GDONE)galleryMeta();sceneLineup();Object.assign(cam,{yaw:0,pitch:.82,dist:W<600?1040:780,tgt:[0,0,44]});cam.auto=false;}
 if(m==='model'){sceneModel();cam.yaw=.5;}
 $('panel').classList.toggle('on',m==='model');makeLabels();if(m==='model')panel();}
const GCATS=['Heroes','Relics','Enemies','Critters','Mini bosses','Bosses','Villagers','Town','Props','Portals','Chests & keys','Doors','Platforms','Items','Blocks'];let GDONE=false;
function galleryMeta(){GDONE=true;const set=(id,cat,info,anims,name)=>{const m=MODELS[id];if(!m)return;m.cat=cat;if(info)m.info=info;if(anims)m.anims=anims;if(name)m.name=name;};
 set('queen','Bosses','Boss of Petal Meadow',['Idle','Hop']);set('matri','Bosses','Boss of Glowroot Mine · a great horned owl sorceress · glows purple at 66%, red at 33% · orb volley, moon nova, feather storm, hex-eye beam, summon, talon dive',['Idle','Move','Volley','Nova','Feathers','Beam','Summon','Dive','Hurt']);
 set('wyrm','Bosses','Boss of Thornwood Hollow · breath, tail whip, root eruptions',['Idle','Bite','Roar','Breath']);set('wtail','Bosses','Mossjaw\'s tail club',['Idle'],'Mossjaw tail');set('wseg','Bosses','Mossjaw body segment',['Idle'],'Mossjaw body');set('titan1','Bosses','Boss of Crystal Hollows · living crystal armour, three phases',['Idle','Charge','Roar','Gravity','Armour off'],'Prismarch');for(const k of ['titan2','titan3'])set(k,'Bosses',null,['Idle','Charge','Roar','Gravity','Armour off']);
 set('scorpk','Mini bosses','Mini boss of Windy Dunes · evolved Dune Scorpion with a seven-plate venom tail: stinger barrage, claw sweep, burrow ambush',['Idle','Move','Sting','Sweep','Lash','Burrow']);set('djinn1','Bosses','Boss of Windy Dunes · sun-eye beam, wind blades, dust devils, sandstorm, quicksand, toppling obelisks',['Idle','Cast','Roar','Beam'],'Sirocco');for(const k of ['djinn2','djinn3'])set(k,'Bosses',null,['Idle','Cast','Roar','Beam']);set('obel','Props','Sirocco can topple these',['Idle']);set('tent','Town',null,['Idle']);
 set('gloom','Mini bosses','Mini boss of Glowroot Mine · evolved giant bat: swoops, screech rings, echo bombs, lights out',['Hover','Hang','Swoop','Screech','Rage']);set('shardback','Mini bosses','Mini boss of Crystal Hollows · evolved Shardling: six-legged gait, whipping crystal-club tail, ploughs through the ground with only its crystal back showing, curls into a ball to roll',['Idle','Move','Dig','Roll','Rear']);
 set('shard',null,null,['Idle','Move','Dig','Rear']);MODELS.shard.cat='Enemies';set('beetle','Enemies','Bombardier beetle: when the fuse is lit its shells open over a glowing bomb sac. It goes off like a small nuke with a shockwave. Hit it first or run!',['Idle','Move','Fuse']);set('firefly','Critters','Glowing cave bug of the mines');
 for(const k of ['gmush','gfern','groot'])set(k,'Props');for(const [k,n] of [['cart','Minecart'],['flag','Checkpoint'],['p_cauldron','Bog cauldron'],['bannerQ','Queen banner'],['bannerM','Vault banner'],['bannerB','Thornwood banner'],['cpil','Crystal pillar'],['rune','Travel orb']])set(k,'Props',null,null,n);
 for(const k of ['t_hut','t_stump'])set(k,'Town');for(const [k,n] of [['portal','Meadow portal'],['portal2','Mine portal'],['portal3','Bog portal'],['portal4','Crystal portal']])set(k,'Portals',null,null,n);
 for(const k of ['chest','chestb','chest_rare','chest_epic_moss','chest_epic_crystal','chest_epic_mush','chest_epic_sand','chest_boss'])set(k,'Chests & keys',null,['Closed','Open']);set('chest','Chests & keys','Common chest · opens in 1 s',['Closed','Open'],'Common chest');set('chestb','Chests & keys','Vault treasure chest',['Closed','Open'],'Vault chest');set('p_key','Chests & keys','Opens epic chests');
 for(const id in MODELS){const m=MODELS[id];if(m.cat&&!m.anims)m.anims=['Idle'];}}
function panel(){if(!GDONE)galleryMeta();const m=MODELS[cur];$('mn').textContent=m.name;$('md').textContent=(m.cat?m.cat+' · ':'')+(m.info||'');
 const I=insts.find(i=>i.m.id===cur||i.m===m);const an=I?I.anim:'';
 $('anims').innerHTML=(m.anims||['Idle']).map(a=>`<button aria-pressed="${a===an}" data-a="${a}">${a}</button>`).join('');
 let o='';if(m.kind==='hero')o=WPN.map(w=>`<button class="w" aria-pressed="${w.id===curW}" data-w="${w.id}">${w.n}</button>`).join('');
 const base=cur.replace(/[12]$/,'');if(['slime','bat','burr','owl'].includes(base))o=[['', 'Normal'],['1','Loop 5'],['2','Loop 10']].map(([k,n])=>`<button class="w" aria-pressed="${cur===base+k}" data-m="${base+k}">${n}</button>`).join('');
 if(/^djinn[123]$/.test(cur))o=[['djinn1','Phase 1'],['djinn2','Phase 2'],['djinn3','Phase 3']].map(([k,n])=>`<button class="w" aria-pressed="${cur===k}" data-m="${k}">${n}</button>`).join('');
 if(/^titan[123]$/.test(cur))o=[['titan1','Phase 1'],['titan2','Phase 2'],['titan3','Phase 3']].map(([k,n])=>`<button class="w" aria-pressed="${cur===k}" data-m="${k}">${n}</button>`).join('');
 $('opts').innerHTML=o;$('opts').style.display=o?'':'none';
 let cats='',lastC='';const ids=Object.keys(MODELS).filter(id=>{const q=MODELS[id];return q.cat&&q.cat!=='Mutated'&&id!=='titan2'&&id!=='titan3'&&id!=='djinn2'&&id!=='djinn3';}).sort((a,b)=>{const ca=GCATS.indexOf(MODELS[a].cat),cb=GCATS.indexOf(MODELS[b].cat);return (ca<0?99:ca)-(cb<0?99:cb);});for(const id of ids){const q=MODELS[id];if(q.cat!==lastC){cats+=`<em>${q.cat}</em>`;lastC=q.cat;}cats+=`<button aria-pressed="${id===cur.replace(/^(slime|bat|burr|owl)[12]$/,'$1').replace('king2','king').replace(/^titan[23]$/,'titan1').replace(/^djinn[23]$/,'djinn1')}" data-id="${id}">${q.name}</button>`;}
 $('chips').innerHTML=cats;const on=$('chips').querySelector('[aria-pressed=true]');if(on)on.scrollIntoView({block:'nearest',inline:'center'});}
$('anims').onclick=e=>{const a=e.target.dataset.a;if(!a)return;selAnim=a;const I=insts.find(i=>i.m.id===cur||i.m===MODELS[cur]);if(I){I.anim=a;I.t=0;}panel();};
$('opts').onclick=e=>{const w=e.target.dataset.w,m=e.target.dataset.m;if(w){curW=w;}if(m){cur=m;}sceneModel();makeLabels();panel();};
$('chips').onclick=e=>{const id=e.target.dataset.id;if(!id)return;cur=id;selAnim=null;sceneModel();makeLabels();panel();};
if($('views'))$('views').onclick=e=>{const v=e.target.dataset.v;if(v)setMode(v);};
function setLight(l){light=l;for(const b of $('lights')?$('lights').children:[])b.setAttribute('aria-pressed',b.dataset.l===l);stage.classList.toggle('torch',l==='torch');}
function setGfx(q,quiet){if(!GQS[q])return;const old=GQ;GQ=q;try{localStorage.setItem('momo3d-gfx',q);}catch(e){}for(const b of $('gfx')?$('gfx').children:[])b.setAttribute('aria-pressed',b.dataset.g===q);stage.classList.toggle('lowq',q==='low');resize();
 if(quiet)return;if(G.ff&&G.ff.length>GQS[q].ff){const drop=G.ff.slice(GQS[q].ff);G.ff=G.ff.slice(0,GQS[q].ff);G.insts=G.insts.filter(I=>!drop.some(f=>f.I===I));if(mode==='play')insts=G.insts;}
 if((old==='low')!==(q==='low')&&CHQ.length&&G.p){for(const c of CHQ){if(!c.built)continue;const o=[c.I,c.W].filter(Boolean);CHUNKS=CHUNKS.filter(I=>!o.includes(I));if(G.insts)G.insts=G.insts.filter(I=>!o.includes(I));c.built=false;c.I=c.W=null;}buildNear(G.p.x,G.p.z,200,999);if(mode==='play')insts=G.insts;}}
if($('gfx'))$('gfx').onclick=e=>{const q=e.target.dataset.g;if(q){setGfx(q);applySet();}};setGfx(GQ,true);
function applySet(){MUS.on=!!SET.music;SW.mg=null;if(SFXB)SFXB.gain.value=SET.sv/100;
 stage.classList.toggle('nokeys',!SET.keys);stage.classList.toggle('nojourney',!SET.journey);
 const cur={diff:SET.diff,gfx:GQ,light,music:String(SET.music),shake:String(SET.shake),keys:String(SET.keys),journey:String(SET.journey),aim:String(SET.aim||0)};
 $('set_difd').textContent=DIF().d;$('sdifd').textContent=DIF().d;for(const g of document.querySelectorAll('#sets .sopt,#sdiff'))for(const b of g.children)b.setAttribute('aria-pressed',b.dataset.v===cur[g.dataset.k]);
 $('set_mv').value=SET.mv;$('set_mvo').textContent=SET.mv;$('set_sv').value=SET.sv;$('set_svo').textContent=SET.sv;$('set_mv').style.setProperty('--p',SET.mv+'%');$('set_sv').style.setProperty('--p',SET.sv+'%');$('set_mv').disabled=!SET.music;}
$('sets').addEventListener('click',e=>{const b=e.target.closest('.sopt button');if(!b)return;const k=b.parentElement.dataset.k,v=b.dataset.v;
 if(k==='gfx')setGfx(v);else if(k==='diff')setDiff(v);else{SET[k]=+v;saveSet();}
 applySet();if(k==='music'||k==='shake')tone(660,0,.06,'square',.04);});
$('sdiff').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setDiff(b.dataset.v);applySet();try{refreshStart();}catch(err){}tone(660,0,.06,'square',.04);});
for(const [id,k] of [['set_mv','mv'],['set_sv','sv']])$(id).addEventListener('input',e=>{SET[k]=+e.target.value;saveSet();applySet();});
$('set_sv').addEventListener('change',()=>tone(880,0,.08,'square',.06));
$('setreset').onclick=()=>{SET=Object.assign({},SETD);saveSet();setGfx('high');applySet();};
// stop game keys (WASD, J, Space…) from reaching the sliders/buttons as page scrolls while the box is open
$('sets').addEventListener('keydown',e=>{if(e.code==='Escape'||e.code==='KeyP')return;e.stopPropagation();},true);
applySet();
if($('lights'))$('lights').onclick=e=>{const l=e.target.dataset.l;if(!l)return;light=l;for(const b of $('lights').children)b.setAttribute('aria-pressed',b.dataset.l===l);stage.classList.toggle('torch',l==='torch');try{applySet();}catch(err){}};
window.addEventListener('keydown',e=>{if(mode!=='model'||!['ArrowLeft','ArrowRight'].includes(e.key))return;const ids=[...$('chips').querySelectorAll('button')].map(b=>b.dataset.id);const i=ids.indexOf(cur);if(i<0)return;cur=ids[(i+(e.key==='ArrowRight'?1:ids.length-1))%ids.length];selAnim=null;sceneModel();makeLabels();panel();});

/* ---- game UI wiring ---- */
function playFrom(lvl){const run=()=>{newGame(SAVE.hero||'momo',lvl);ov(null);if(G.state!=='choose')G.state='play';G.gs=gearStats();PREV={jump:true,atk:true,talk:true};};if(lvl>0&&!(navigator.webdriver&&!window.__bootTest)){ov(null);loadWorld(lvl,run);}else run();}
$('go').onclick=()=>{RUN.wantPos=!!SAVE.hero;playFrom(SAVE.hero?(SAVE.last||1):0);};$('gotut').onclick=()=>playFrom(0);
// hero switch on the start card and in the pause box; armour, weapons and progress are shared
function heroRow(el){if(!el)return;el.hidden=!SAVE.hero||!!(G.tut&&G.state==='choose');el.innerHTML=Object.keys(HERO).map(h=>`<button data-h="${h}" aria-pressed="${h===SAVE.hero}"><i class="sw ${h}"></i><span><b>${HERO[h].n}</b><small>${maxHP(h)} hearts · ${HTXT[h][2]}</small></span></button>`).join('');}
function setHero(h){if(!HERO[h]||h===SAVE.hero)return;const p=G.p,k=p?p.hp/maxHP():1;SAVE.hero=G.hero=h;saveGear();if(p&&G.pI){p.hp=clamp(Math.floor(k*maxHP()+.01),1,maxHP());hookEnd(p);p.glide=false;p.atk=null;G.pI.m=heroModel();hudHearts();}sfx('checkpoint');refreshStart();heroRow($('hsw2'));}
for(const id of ['hsw1','hsw2'])if($(id))$(id).addEventListener('click',e=>{const b=e.target.closest('button[data-h]');if(b)setHero(b.dataset.h);});
function refreshStart(){heroRow($('hsw1'));const h=SAVE.hero,c=(SAVE.clr||[]).length;$('go').textContent=h?'Continue':'Begin adventure';$('gotut').hidden=!h;$('golo').hidden=!h;if(h)G.hero=h;
 $('startinfo').innerHTML=h?`<div class="sh"><i class="sw ${h}"></i><div><b>${HERO[h].n}</b><span>${maxHP(h)} hearts · ${HTXT[h][2]}</span></div><div class="ss"><b>${LVN[SAVE.last||1]}</b><span>${RUN.get(SAVE.last||1)?'Progress saved':'Last land visited'} · ${c} cleared</span></div></div>`:`<p class="sintro">A new adventure begins in the <b>Starting Glade</b>. There you will choose your hero and learn the ways of the realm. The orb at its end opens the roads to every land.</p>`;}
setTimeout(()=>{try{refreshStart();}catch(e){}},0);
$('next').onclick=()=>{ov(null);G.state='play';$('boss').classList.remove('on');const [x,z]=bw(30,13);Object.assign(G.p,{x,z,y:groundAt(x,z,LH*BS)+2,vx:0,vy:0,vz:0});burst(x,G.p.y+6,z,[1,.9,.5],24,50,1.6);toast('Back at the orb. Touch it to choose a land.',2.4);PREV={jump:true,atk:true,talk:true};};
let loSlot='helmet',loBack='play';
function toggleLoadout(){if(G.state==='loadout'){G.state=loBack;ov(loBack==='start'?'start':loBack==='paused'?'pause':null);G.gs=gearStats();if(G.pI)G.pI.m=heroModel();hudRelics();PREV={jump:true,atk:true,rel:true};return;}
 G.loSeen=1;loBack=G.state;G.state='loadout';ov('loadout');renderLo();}
const ICO={helmet:['............','...######...','..#LLAAAA#..','.#LAAAAAAAD#'.slice(0,12),'.#AAAAAAAAD#'.slice(0,12),'.#AAXXXXAAD#'.slice(0,12),'.#AA#..#AD#.','.#AA#..#AD#.','.#DD#..#DD#.','..##....##..','............','............'],
 chest:['............','.###....###.','#LAA#..#AAD#','#LAAA##AAAD#','.#AAAAAAAD#.','..#AAXXAA#..','..#AAXXAD#..','..#AAAAAD#..','..#AAAAAD#..','..#DDDDDD#..','...######...','............'],
 legs:['............','..########..','..#LAAAAD#..','..#LAXXAD#..','..#AA##AD#..','..#AA##AD#..','..#AA##AD#..','..#AA##AD#..','..#DD##DD#..','..########..','............','............'],
 boots:['............','............','..###..###..','..#L#..#A#..','..#A#..#A#..','..#A#..#A#..','..#AX#.#AX#.','.#AAAA##AAA#','.#DDDD##DDD#','.##########.','............','............'],
 blade:['..........#.','.........#L#','........#LA#','.......#LA#.','......#LA#..','.....#LA#...','..#.#LA#....','..##LA#.....','...#X#......','..#D##......','.#D#........','.##.........'],
 bow:['..##........','.#LA#.......','.#A#.#......','#A#...#.....','#A#....#....','#X#.....#...','#X#.....#...','#A#....#....','#A#...#.....','.#A#.#......','.#LA#.......','..##........'],
 spear:['.........###','.........#LA','........#LX#','.......#D#..','......#D#...','.....#D#....','....#D#.....','...#D#......','..#D#.......','.#X#........','#D#.........','##..........'],
 hammer:['..########..','..#LAAAAD#..','..#AAXXAD#..','..#DDDDDD#..','..########..','.....##.....','.....#D.....','.....#D.....','.....#D.....','.....#D.....','.....#X.....','.....##.....']};
const WPC={scim:{b:'#ffd34e',l:'#ffffff',d:'#5a3a1a',a:'#3ad8c8'},prismlance:{b:'#c8a8ff',l:'#ffffff',d:'#3a3870',a:'#7ae8ff'},glowpick:{b:'#7a7490',l:'#ffb84d',d:'#4a3420',a:'#c46bff'},bramblebow:{b:'#4f8f36',l:'#e8c06a',d:'#3a2414',a:'#ff8aa8'},twig:{b:'#cfc8e0',l:'#f4f0ff',d:'#7a4a2a',a:'#5e7a34'},ember:{b:'#ff7a2e',l:'#ffd34e',d:'#3a1a10',a:'#c25a1c'},moon:{b:'#b8a8ff',l:'#ffffff',d:'#4a3a6e',a:'#6e5aa8'},pebble:{b:'#c8a070',l:'#e0c090',d:'#8a6040',a:'#f0e6d0'},thorn:{b:'#6ee06e',l:'#c8ffb0',d:'#2d6b35',a:'#ff7aa8'},comet:{b:'#ffd34e',l:'#fff3a0',d:'#c89a20',a:'#ffffff'},clay:{b:'#c8906a',l:'#e0b08a',d:'#8a5a3a',a:'#9a6a4a'},quake:{b:'#6a7a8a',l:'#8fd0ff',d:'#4a4a5a',a:'#8fd0ff'},star:{b:'#fff07a',l:'#ffffff',d:'#c89a20',a:'#ffd34e'},ash:{b:'#cfd8e0',l:'#f4f8ff',d:'#a8743f',a:'#5a3a1a'},tide:{b:'#8fd8ff',l:'#e8fbff',d:'#2a6a7a',a:'#ffffff'},fang:{b:'#7aff6a',l:'#c8ffb8',d:'#e8dcc8',a:'#5aa84a'}};
const WRAR={twig:0,pebble:0,clay:0,ash:0,ember:1,moon:1,thorn:1,comet:1,quake:1,tide:1,star:2,fang:2,scim:2,prismlance:2,glowpick:2,bramblebow:2},WTN={blade:'Blade',bow:'Bow',hammer:'Hammer',spear:'Spear'},WST={blade:[2,3,1],bow:[1,2,3],hammer:[3,1,1],spear:[2,2,2]},WSP={twig:'Fast three-hit combo',ember:'Sets foes ablaze: +1 damage',moon:'Finisher throws a crescent wave',pebble:'Hold to charge a piercing shot',thorn:'Fires a spread of arrows',comet:'Arrows pierce and explode on walls',clay:'Slow, heavy slam',quake:'Huge double shockwave',star:'Slams stun every foe nearby',ash:'Long thrusts. Third hit is a charging lunge',tide:'Longer thrusts. The lunge throws a wave',fang:'Every hit poisons. Poisoned foes keep taking damage'};
const ICC={};function icon(kind,pal,key){if(ICC[key])return ICC[key];const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d');
 ICO[kind].forEach((r,j)=>[...r].forEach((ch,i)=>{const col=ch==='#'?'#0c0a10':ch==='A'?pal.b:ch==='L'?pal.l:ch==='D'?pal.d:ch==='X'?pal.a:null;if(col){x.fillStyle=col;x.fillRect(i,j,1,1);}}));return ICC[key]=c.toDataURL();}
const NONEP={b:'#2e2a38',l:'#3a3546',d:'#24212d',a:'#2e2a38'};
const itIcon=(slot,id)=>slot==='weapon'?icon(WPN.find(w=>w.id===id).type,WPC[id],'w'+id):icon(slot,ARMOR[id].c||NONEP,slot+id);
const itRar=(slot,id)=>slot==='weapon'?WRAR[id]:ARMOR[id].r;
const owned=(slot,id)=>slot==='weapon'?SAVE.wep.includes(id):SAVE.arm[slot].includes(id);
let loSel=null,PV=null,loTry=null,loFilt='all',loSort='rar',loHov=null;window.__pv=()=>PV;const PVM={};
function prevModel(){const e=loTry?{...SAVE.eq,[loTry[0]]:loTry[1]}:SAVE.eq,key=[G.hero||SAVE.hero||'momo',e.helmet,e.chest,e.legs,e.boots,e.weapon].join('|');if(PVM[key])return PVM[key];const hero=G.hero||SAVE.hero||'momo';
 const parts=humanoid({...HB[hero],wep:e.weapon,armor:e}).map(p=>({n:p.n,mesh:(()=>{const q=mesh(p.v,p.noise??.08,1);return {q,nq:q.length/21};})(),alt:null,piv:p.piv||[0,0,0],par:p.par??-1}));
 parts.forEach(p=>{if(typeof p.par==='string')p.par=parts.findIndex(q=>q.n===p.par);});return PVM[key]={parts,kind:'hero',id:hero,lights:[],h:20};}
function drawPrev(){const cv2=$('lprev');if(!cv2||!$('loadout').classList.contains('on'))return;const RW=300,RH=380;
 if(!PV){const ctx=cv2.getContext('2d'),img=ctx.createImageData(RW,RH);PV={ctx,img,cb:new Uint32Array(img.data.buffer),zb:new Float32Array(RW*RH),yaw:.5,drag:null};
  cv2.addEventListener('pointerdown',ev=>{PV.drag=ev.clientX;cv2.setPointerCapture(ev.pointerId);});cv2.addEventListener('pointermove',ev=>{if(PV.drag!=null){PV.yaw-=(ev.clientX-PV.drag)*.02;PV.drag=ev.clientX;}});cv2.addEventListener('pointerup',()=>{PV.drag=null;});}
 if(!PV.ped){const v=V(-11,-4,-11,11,0,11);for(let x=-11;x<=11;x++)for(let z=-11;z<=11;z++){const r=Math.hypot(x,z);if(r>10.6)continue;for(let y=-4;y<=0;y++){if(y<-1&&r>9.6)continue;const top=y===0,rim=r>9.4,rune=top&&r>6.6&&r<8&&(Math.round(Math.atan2(z,x)/6.283*20)+20)%2===0;put(v,x,y,z,rune?'#ffd34e':top?(rim?'#c89a20':(Math.floor((x+12)/3)+Math.floor((z+12)/3))%2?'#3e3a52':'#4a4562'):y===-1?'#6a5218':(x+y+z)%4===0?'#24202e':'#2e2a3c',rune?1:0);}}
  const q=mesh(v,.04,1);PV.ped={q,nq:q.length/21};}
 if(PV.drag==null)PV.yaw+=.008;const oSC=SC,oF=FOG;SC={RW,RH,cb:PV.cb,zb:PV.zb};FOG=[1e5,2e5];PV.cb.fill(0);PV.zb.fill(Infinity);
 const VP=M.mul(M.persp(.5,RW/RH,2,500),M.look([0,19,70],[0,10.5,0],[0,1,0])),Lc=LIGHT.sun,sdn=Lc.sd.map(x=>x/Math.hypot(...Lc.sd));
 sdraw(PV.ped,M.mul(M.T(0,-.2,0),M.RY(PV.yaw*.25)),null,VP,Lc,sdn,[]);
 const I={m:prevModel(),x:0,y:0,z:0,ry:PV.yaw,s:1,t:performance.now()/1000,anim:'Idle',wtype:(loTry&&loTry[0]==='weapon'?WPN.find(w=>w.id===loTry[1]):wepNow()).type},mats=partMats(I,pose(I));
 I.m.parts.forEach((p,i)=>sdraw(p.mesh,mats[i],null,VP,Lc,sdn,[]));SC=oSC;FOG=oF;PV.ctx.putImageData(PV.img,0,0);}
const ownKeys=()=>[...['helmet','chest','legs','boots'].flatMap(k=>SAVE.arm[k].map(id=>k+':'+id)),...SAVE.wep.map(id=>'weapon:'+id)];
function isNew(k,id){if(!SAVE.seen){SAVE.seen=ownKeys();saveGear();}return owned(k,id)&&id!=='none'&&!SAVE.seen.includes(k+':'+id);}
function markSeen(k,id){if(isNew(k,id)){SAVE.seen.push(k+':'+id);saveGear();}}
function statsWith(k,id){const o=SAVE.eq[k];SAVE.eq[k]=id;const st=gearStats();SAVE.eq[k]=o;return st;}
const itName=(k,id)=>k==='weapon'?WPN.find(w=>w.id===id).n:ARMOR[id].n+(ARMOR[id].c?' '+SLOTN[k]:'');
function renderLo(){const e=SAVE.eq,st=gearStats();if(!loSel||!owned(loSlot,loSel)&&!(loSlot==='weapon'?WPN.some(w=>w.id===loSel):ARMOR[loSel]))loSel=e[loSlot];
 const slotBtn=k=>{const id=e[k],r=itRar(k,id);return `<button class="slot" data-s="${k}" aria-pressed="${k===loSlot}" style="--rc:${RAR[r][1]}" aria-label="${SLOTN[k]}: ${k==='weapon'?wepNow().n:ARMOR[id].n}"><img alt="" src="${itIcon(k,id)}"><span class="lb">${SLOTN[k]}</span></button>`;};
 $('lslL').innerHTML=['helmet','chest','legs','boots'].map(slotBtn).join('');
 $('lslR').innerHTML=slotBtn('weapon')+`<div class="armv"><b>${st.def}</b>armour</div><div class="armv"><b>${Math.round(st.block*100)}%</b>block</div><div class="armv"><b>${Math.round(st.spd*100)}%</b>speed</div>`;
 const all=k=>k==='weapon'?WPN.map(w=>w.id):Object.keys(ARMOR),nNew=k=>all(k).filter(id=>isNew(k,id)).length;
 $('ltabs').innerHTML=SLOTS.map(k=>`<button data-s="${k}" aria-pressed="${k===loSlot}">${SLOTN[k]}${nNew(k)?'<span class="dot" aria-label="new items"></span>':''}</button>`).join('');
 const nn=nNew(loSlot);$('lfil').innerHTML=[['all','All'],['own','Owned'],['new','New'+(nn?' ('+nn+')':'')]].map(([f,l])=>`<button data-f="${f}" aria-pressed="${loFilt===f}">${l}</button>`).join('')+`<span class="sp"></span><label>Sort <select id="lsort" aria-label="Sort items"><option value="rar"${loSort==='rar'?' selected':''}>Rarity</option><option value="pow"${loSort==='pow'?' selected':''}>${loSlot==='weapon'?'Power':'Armour'}</option><option value="name"${loSort==='name'?' selected':''}>Name</option></select></label>`;
 const pw=id=>loSlot==='weapon'?WST[WPN.find(w=>w.id===id).type][0]:ARMOR[id].def;
 let ids=all(loSlot).filter(id=>loFilt==='all'||(loFilt==='own'?owned(loSlot,id):isNew(loSlot,id)));
 ids.sort((a,b)=>a==='none'?-1:b==='none'?1:loSort==='name'?itName(loSlot,a).localeCompare(itName(loSlot,b)):loSort==='pow'?pw(b)-pw(a)||itRar(loSlot,b)-itRar(loSlot,a):(owned(loSlot,b)-owned(loSlot,a))||itRar(loSlot,b)-itRar(loSlot,a)||itName(loSlot,a).localeCompare(itName(loSlot,b)));
 $('litems').innerHTML=ids.length?ids.map(id=>{const own=owned(loSlot,id),r=itRar(loSlot,id),nw=isNew(loSlot,id);return `<button class="tile${own?'':' lk'}" data-i="${id}" aria-pressed="${id===loSel}" style="--rc:${own?RAR[r][1]:'#2e2a38'}" aria-label="${itName(loSlot,id)}${own?'':' (locked)'}${nw?' (new)':''}"><img alt="" src="${itIcon(loSlot,id)}">${e[loSlot]===id?'<span class="eq">E</span>':''}${nw?'<span class="nw">NEW</span>':''}</button>`;}).join(''):'<p style="margin:0;color:#9a93ad;font:15px Nunito,sans-serif">Nothing new here. Open chests and beat bosses to find more.</p>';
 renderDet(loHov||loSel);}
function renderDet(id){const e=SAVE.eq,k=loSlot,own=owned(k,id),r=itRar(k,id),isEq=e[k]===id,pip=(n,m)=>Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('');let body='',cmp='';
 const dl=(a,b,f=x=>x,inv)=>{const d=b-a;if(Math.abs(d)<1e-6)return `<span class="eq0">±0</span>`;const good=inv?d<0:d>0;return `<span class="${good?'up':'dn'}">${d>0?'▲ +':'▼ '}${f(d)}</span>`;};
 if(k==='weapon'){const w=WPN.find(q=>q.id===id),S0=WST[w.type],cur=wepNow(),S1=WST[cur.type];body=`<h3 style="color:${RAR[r][1]}">${w.n}</h3><div class="rr" style="color:${RAR[r][1]}">${RAR[r][0]} ${WTN[w.type]}</div><div class="pips">Power ${pip(S0[0],3)}</div><div class="pips">Speed ${pip(S0[1],3)}</div><div class="pips">Reach ${pip(S0[2],3)}</div><p>${own?WSP[id]:'Locked. Find it in a chest.'}</p>`;
  if(!isEq)cmp=`<div class="cmp"><span class="h">Compared with ${cur.n}</span>${['Power','Speed','Reach'].map((n,i)=>`<span>${n}</span><b>${S0[i]}</b>${dl(S1[i],S0[i])}`).join('')}</div>`;}
 else{const a=ARMOR[id],st=gearStats(),nx=statsWith(k,id),have=nx.set[id]||0;body=`<h3 style="color:${RAR[r][1]}">${itName(k,id)}</h3><div class="rr" style="color:${RAR[r][1]}">${a.c?RAR[r][0]+' armour':'Empty slot'}</div>`+(a.c?`<div class="pips">Armour ${pip(a.def,3)}</div>${a.spd?`<div class="pips">Speed ${a.spd>0?'+':''}${Math.round(a.spd*100)}%</div>`:''}`:'')+
   (a.set?`<div class="setb${have===4?'':' off'}">Set ${have}/4 · ${a.set}</div>`:'')+`<p>${own?a.d:r===2?'Locked. Unique pieces drop from bosses and rare chests.':'Locked. Find it in a chest.'}</p>`;
  if(!isEq){const cur=ARMOR[e[k]];cmp=`<div class="cmp"><span class="h">Instead of ${cur.c?itName(k,e[k]):'nothing'}</span><span>Armour</span><b>${nx.def}</b>${dl(st.def,nx.def)}<span>Block</span><b>${Math.round(nx.block*100)}%</b>${dl(st.block*100,nx.block*100,x=>Math.round(x)+'%')}<span>Speed</span><b>${Math.round(nx.spd*100)}%</b>${dl(st.spd*100,nx.spd*100,x=>Math.round(x)+'%')}</div>`;}}
 $('ldet').style.setProperty('--rc',RAR[r][1]);
 $('ldet').innerHTML=`<div class="dl"><div class="big" style="--rc:${own?RAR[r][1]:'#2e2a38'}"><img alt="" src="${itIcon(k,id)}" style="${own?'':'filter:brightness(0) opacity(.4)'}"></div><div class="act"><button id="leq" ${own&&!isEq?'':'disabled'}>${isEq?'Equipped':own?'Equip':'Locked'}</button></div></div><div class="dr">${body}${cmp}</div>`;
 loTry=own&&!isEq?[k,id]:null;$('lpvl').textContent=loTry?'Trying on: '+itName(k,id):'';}
function equipSel(){if(!owned(loSlot,loSel))return;loTry=null;SAVE.eq[loSlot]=loSel;saveGear();G.gs=gearStats();if(G.pI)G.pI.m=heroModel();renderLo();}
const pickSlot=e=>{const b=e.target.closest('button[data-s]');if(!b)return;loSlot=b.dataset.s;loSel=SAVE.eq[loSlot];loHov=null;loFilt='all';renderLo();};
$('lfil').onclick=e=>{const b=e.target.closest('button[data-f]');if(!b)return;loFilt=b.dataset.f;renderLo();};$('lfil').onchange=e=>{if(e.target.id==='lsort'){loSort=e.target.value;renderLo();}};
const hovTile=e=>{const b=e.target.closest&&e.target.closest('button[data-i]');const id=b?b.dataset.i:null;if(id===loHov)return;loHov=id;if(id){markSeen(loSlot,id);const nb=b.querySelector('.nw');if(nb)nb.remove();}renderDet(loHov||loSel);};
$('litems').addEventListener('mouseover',hovTile);$('litems').addEventListener('focusin',hovTile);$('litems').addEventListener('mouseleave',()=>{loHov=null;renderDet(loSel);});
$('lrl').onclick=()=>{if(PV)PV.yaw+=.6;};$('lrr').onclick=()=>{if(PV)PV.yaw-=.6;};
$('lslL').onclick=pickSlot;$('lslR').onclick=pickSlot;$('ltabs').onclick=pickSlot;
$('litems').onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;loSel=b.dataset.i;markSeen(loSlot,loSel);loHov=null;if(owned(loSlot,loSel)){equipSel();const t=$('litems').querySelector(`[data-i="${loSel}"]`);if(t){t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop');}}else renderLo();};
$('litems').ondblclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;loSel=b.dataset.i;equipSel();};
$('ldet').onclick=e=>{if(e.target.id==='leq')equipSel();};
$('lclose').onclick=()=>toggleLoadout();$('golo').onclick=()=>toggleLoadout();$('plo').onclick=()=>toggleLoadout();
// ===== world map: 20 named lands linked by roads; clearing a land opens the roads leading on from it =====
const REALM=[
 {id:'meadow',n:'Petal Meadow',rg:'The Heartlands',x:118,y:112,to:['mine','thorn'],lv:1,ic:'flower',d:'Rolling hills, slimes and Queen Gloop. Where every hero starts.'},
 {id:'mine',n:'Glowroot Mine',rg:'Greyspine Mountains',x:140,y:76,to:['crystal','ember'],lv:2,ic:'pick',d:'Minecart rails, a lava mineshaft and the Hex Owl Matriarch.'},
 {id:'thorn',n:'Thornwood Hollow',rg:'The Mirewood',x:72,y:138,to:['marsh','dunes'],lv:3,ic:'mush',d:'A misty bog of boardwalks, lily pads and Mossjaw the Bog Wyrm.'},
 {id:'crystal',n:'Crystal Hollows',rg:'Greyspine Mountains',x:112,y:52,to:['frost'],lv:4,ic:'gem',d:'Singing caves of glowing crystal, burrowing Shardlings, and Prismarch the Geode Titan.'},
 {id:'ember',n:'Emberforge Depths',rg:'The Ashlands',x:188,y:84,to:['caldera'],ic:'anvil',d:'An old dwarven forge that never went cold.'},
 {id:'marsh',n:'Mirelight Marsh',rg:'The Mirewood',x:56,y:160,to:['shrine'],ic:'wisp',d:'Will-o-wisps lead travellers astray over sinking ground.'},
 {id:'dunes',n:'Windy Dunes',rg:'The Sunscorch',x:150,y:160,to:['temple','canyon'],lv:5,ic:'wind',d:'Sand that never stops moving, and things that swim through it.'},
 {id:'temple',n:'Withered Temple',rg:'The Sunscorch',x:186,y:184,to:['tomb'],ic:'temple',d:'A crumbling temple to a forgotten sun god.'},
 {id:'canyon',n:'Sandy Canyons',rg:'The Sunscorch',x:206,y:146,to:['oasis'],ic:'canyon',d:'Red rock bridges high above dry rivers.'},
 {id:'frost',n:'Frostbite Peaks',rg:'The Whitecrown',x:150,y:30,to:['glacier','skyreef'],lv:6,ic:'peak',d:'Blizzards, ice slides and yetis on the roof of the world.'},
 {id:'caldera',n:'Cinder Caldera',rg:'The Ashlands',x:232,y:98,to:['obsidian'],ic:'volcano',d:'Inside a sleeping volcano. Do not wake it.'},
 {id:'shrine',n:'Sunken Shrine',rg:'The Drowned Coast',x:26,y:118,to:['abyss'],ic:'shrine',d:'A sea shrine that sank in a single night.'},
 {id:'oasis',n:'Mirage Oasis',rg:'The Sunscorch',x:250,y:166,to:[],ic:'palm',d:'Is it real? Only one way to find out.'},
 {id:'tomb',n:'Tomb of Whispers',rg:'The Sunscorch',x:222,y:182,to:[],ic:'skull',d:'The walls whisper names. Some of them are yours.'},
 {id:'glacier',n:'Aurora Glacier',rg:'The Whitecrown',x:96,y:22,to:[],ic:'aurora',d:'Ice that glows under dancing northern lights.'},
 {id:'skyreef',n:'Skyreef Isles',rg:'The Upper Winds',x:212,y:24,to:['storm'],ic:'cloud',d:'Islands drifting on the wind, tied together with rope.'},
 {id:'obsidian',n:'Obsidian Keep',rg:'The Ashlands',x:274,y:110,to:['throne'],ic:'tower',d:'A black glass fortress guarding the second relic.'},
 {id:'abyss',n:'Coral Abyss',rg:'The Drowned Coast',x:22,y:66,to:[],ic:'shell',d:'Deep under the waves, glowing coral hides a door.'},
 {id:'storm',n:'Stormspire',rg:'The Upper Winds',x:262,y:30,to:['throne'],ic:'bolt',d:'A tower struck by lightning every minute of every day.'},
 {id:'throne',n:'The Relic Throne',rg:'The Shattered Crown',x:298,y:64,to:[],ic:'crown',d:'Where the three relics were made. Where it all ends.'}];
const RBY=Object.fromEntries(REALM.map(r=>[r.id,r])),RPAR={};REALM.forEach(r=>r.to.forEach(t=>(RPAR[t]=RPAR[t]||[]).push(r.id)));
const clrIds=()=>(SAVE.clr||[]).map(n=>REALM.find(r=>r.lv===n)).filter(Boolean).map(r=>r.id);
function realmState(r){const c=clrIds();if(c.includes(r.id))return 'clr';const open=r.lv||!RPAR[r.id]||RPAR[r.id].some(pp=>c.includes(pp));if(open)return r.lv?'open':'soon';
 const near=(RPAR[r.id]||[]).some(pp=>{const q=RBY[pp];return q.lv||c.includes(q.id)||(RPAR[pp]||[]).some(g=>c.includes(g));});return near?'lk':'fog';}
let MAPBG=null,mapSel=null,mapRaf=0;
function vnz(x,y,s,sc){const X=x/sc,Y=y/sc,ix=Math.floor(X),iy=Math.floor(Y),fx=X-ix,fy=Y-iy,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),h=(a,b)=>hx(a,b,s)%1000/1000;return h(ix,iy)*(1-u)*(1-v)+h(ix+1,iy)*u*(1-v)+h(ix,iy+1)*(1-u)*v+h(ix+1,iy+1)*u*v;}
function buildMapBG(){const W=320,H=200,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),img=x.createImageData(W,H),D=img.data;
 const BIO=[['meadow',118,112,'#6fcf5a','#5cbf4a','#86e070'],['mount',136,66,'#8a8496','#76708a','#a29cae'],['snow',140,24,'#eef4ff','#d8e4f4','#ffffff'],['glacier',92,22,'#bfe4f8','#a0d0ee','#dff4ff'],
  ['swamp',58,148,'#4a6a3a','#3e5a32','#5a7a44'],['desert',196,166,'#e8c872','#d8b45a','#f4d88a'],['canyon',214,140,'#d8804a','#c06a3a','#e8986a'],['ash',240,100,'#4a3a3e','#3a2c30','#5a484c'],['pine',200,54,'#2f6a3a','#285a32','#3a7a44'],['coast',30,112,'#d8c890','#c8b47a','#e8d8a8']];
 const LAND=(px,py)=>{const n=vnz(px,py,3,22)*.6+vnz(px,py,5,9)*.3+vnz(px,py,7,4)*.1;const dx=(px-165)/135,dy=(py-112)/84,main=1.05-Math.sqrt(dx*dx+dy*dy);
  const isl=Math.max(.55-Math.hypot(px-298,py-62)/26,.5-Math.hypot(px-212,py-26)/13,.44-Math.hypot(px-236,py-18)/8,.44-Math.hypot(px-190,py-16)/7,.48-Math.hypot(px-262,py-32)/9,.5-Math.hypot(px-96,py-24)/14,.5-Math.hypot(px-150,py-28)/18);return Math.max(main+n*.5-.28,isl+n*.25-.12);};
 const lavaR=(px,py)=>Math.abs(py-(98+Math.sin(px*.15)*5)-(px-200)*.25)<1.1&&px>200&&px<268;
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const k=(py*W+px)*4,l=LAND(px,py);let col;
  if(l<=0){const dep=Math.min(1,-l*5),wv=(Math.sin(px*.35+py*.9)+Math.sin(px*.13-py*.3))>1.6;col=wv?'#6aa8e0':mix('#3a86c8','#1e4a8a',dep);if(l>-.05)col='#7ab8e8';}
  else{let best=null,bd=1e9;for(const b of BIO){const d=Math.hypot(px-b[1]+(vnz(px,py,11,14)-.5)*36,py-b[2]+(vnz(px,py,13,14)-.5)*36);if(d<bd){bd=d;best=b;}}
   const hh=hx(px,py,17)%100;col=hh<12?best[4]:hh<30?best[5]:best[3];if(l<.045)col='#e8d8a0';if(px>270&&Math.hypot(px-298,py-62)<30)col=hh<20?'#3a2a4a':'#4a3a5a';
   if(best[0]==='ash'&&lavaR(px,py))col=hh<50?'#ff6a1a':'#ffb03a';}
  const v=col.length===7?parseInt(col.slice(1),16):0;D[k]=v>>16;D[k+1]=v>>8&255;D[k+2]=v&255;D[k+3]=255;}
 x.putImageData(img,0,0);const r=(a,b,w,h,cc)=>{x.fillStyle=cc;x.fillRect(Math.round(a),Math.round(b),w,h);},R=rnd(42);
 const onB=(px,py,id)=>{if(LAND(px,py)<.06)return false;let best=null,bd=1e9;for(const b of BIO){const d=Math.hypot(px-b[1]+(vnz(px,py,11,14)-.5)*36,py-b[2]+(vnz(px,py,13,14)-.5)*36);if(d<bd){bd=d;best=b[0];}}return best===id;};
 // mountains, trees, dunes, ice, dead trees, rocks
 for(let i=0;i<900;i++){const px=Math.floor(R()*W),py=Math.floor(R()*H);
  if(onB(px,py,'mount')&&i%3===0){for(let k=0;k<6;k++)r(px-k,py+k,k*2+1,1,k<2?'#ffffff':k%2?'#5a5468':'#6a6478');r(px,py+5,1,1,'#4a4458');}
  else if(onB(px,py,'snow')&&i%3===1){for(let k=0;k<5;k++)r(px-k,py+k,k*2+1,1,k<3?'#ffffff':'#b8c4d8');}
  else if(onB(px,py,'meadow')&&i%2===0){r(px,py,3,2,'#3f8a3a');r(px+1,py-1,1,1,'#7be36b');r(px+1,py+2,1,1,'#6a4226');if(i%13===0)r(px+3,py+1,1,1,'#ff9ec4');}
  else if(onB(px,py,'swamp')){r(px,py,3,3,i%2?'#2a4a2a':'#3a2a3a');r(px+1,py+3,1,1,'#2a1a10');if(i%5===0)r(px-2,py+4,4,1,'#5a8a5a');}
  else if(onB(px,py,'desert')&&i%2===0){r(px,py,4,1,'#c8a04a');r(px+1,py-1,2,1,'#f8e4a0');if(i%17===0){r(px,py-3,1,3,'#4a8a3a');r(px-1,py-2,1,1,'#4a8a3a');}}
  else if(onB(px,py,'canyon')&&i%2===0){r(px,py,3,1,'#8a3a1a');r(px,py-1,2,1,'#f0a878');}
  else if(onB(px,py,'ash')&&i%3===0){r(px,py,1,3,'#1a1012');r(px-1,py,1,1,'#1a1012');if(i%7===0)r(px,py-1,1,1,'#ff6a1a');}
  else if(onB(px,py,'pine')&&i%2===0){r(px,py,1,1,'#1e4a28');r(px-1,py+1,3,1,'#1e4a28');r(px-1,py+2,3,1,'#2a5a32');r(px,py+3,1,1,'#3a2418');}
  else if(onB(px,py,'glacier')&&i%2===0){r(px,py,3,1,'#ffffff');r(px+1,py+1,2,1,'#88c0e0');}}
 // landmarks: volcano, pyramid temple, keep, castle, sunken shrine pillars, floating isles, mine entrance, big tree
 const tri=(cx,cy,h,c1,c2)=>{for(let k=0;k<h;k++)r(cx-k,cy+k,k*2+1,1,k%2?c1:c2);};
 tri(232,88,10,'#3a2c30','#4a3a3e');r(229,86,7,3,'#ff6a1a');r(231,84,3,2,'#ffb03a');for(let k=0;k<5;k++)r(230+k%3,80-k*2,2,2,'#6a6070');
 tri(186,176,7,'#c8a04a','#d8b45a');r(185,180,3,3,'#3a2418');tri(150,22,9,'#d8e4f4','#ffffff');tri(140,70,8,'#5a5468','#76708a');r(139,75,3,3,'#1a1418');r(138,74,5,1,'#8a5a2a');
 r(270,100,9,12,'#1a1418');r(268,98,3,3,'#1a1418');r(277,98,3,3,'#1a1418');r(273,95,3,5,'#2a2030');r(274,104,1,2,'#ff6a1a');
 r(292,56,13,10,'#2a1a3a');for(const xx of [290,297,304])r(xx,50,4,8,'#3a2a5a');r(297,46,4,4,'#ffd34e');r(298,60,2,6,'#ffd34e');
 for(const [xx,yy] of [[22,116],[27,121],[31,114]])r(xx,yy,2,5,'#c8c0b0');r(20,64,9,4,'#ff7aa8');r(22,62,5,2,'#ffb8d4');
 for(const [xx,yy,w] of [[204,24,16],[230,16,8],[186,14,7]]){r(xx-w/2+2,yy+6,w-4,2,'#1e4a8a');}
 tri(212,22,4,'#8a5a3a','#6a4226');r(100,52,3,4,'#6fe3c8');r(104,49,2,6,'#b8a8ff');r(108,53,2,3,'#6fe3c8');
 r(70,128,5,8,'#2e2016');r(66,124,13,6,'#3a2a3a');r(68,122,9,3,'#4a3448');
 // rivers
 x.strokeStyle='#4a90d8';x.lineWidth=1.4;x.beginPath();x.moveTo(146,40);x.bezierCurveTo(150,70,110,90,124,120);x.bezierCurveTo(132,140,100,150,94,190);x.stroke();
 // compass rose, title cartouche, sea serpent, ship, border
 const cx0=40,cy0=24;r(cx0-1,cy0-10,3,21,'#f4e8cc');r(cx0-10,cy0-1,21,3,'#f4e8cc');r(cx0-1,cy0-10,3,6,'#c8402a');r(cx0-3,cy0-3,7,7,'#c89a3a');r(cx0-1,cy0-1,3,3,'#fff3c8');
 x.fillStyle='#f4e8cc';x.font='bold 7px monospace';x.fillText('N',cx0-2,cy0-12);
 for(let k=0;k<4;k++){r(280+k*6,170+Math.round(Math.sin(k*1.4)*3),4,3,'#3a8a6a');r(281+k*6,169+Math.round(Math.sin(k*1.4)*3),2,1,'#6ac89a');}r(302,166,4,4,'#3a8a6a');r(304,166,1,1,'#ffe060');
 r(60,186,10,3,'#6a4226');r(64,178,1,8,'#3a2418');r(65,179,4,4,'#f4e8cc');
 x.strokeStyle='#120e16';x.lineWidth=2;x.strokeRect(1,1,W-2,H-2);x.strokeStyle='#c89a3a';x.lineWidth=1;x.strokeRect(3.5,3.5,W-7,H-7);
 return c;}
function realmIcon(x,r,px,py,st,t){const k=st==='clr'?'#ffd34e':st==='open'?'#ffffff':st==='soon'?'#cfe0ee':st==='lk'?'#6a6478':'#4a4458',rr=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(px+a,py+b,w,h);};
 const pul=st==='open'||st==='soon'?Math.round(1+Math.sin(t*4)):0;rr(-5-pul,-1,11+pul*2,3,'#120e16');rr(-1,-5-pul,3,11+pul*2,'#120e16');rr(-4,-4,9,9,'#120e16');rr(-3,-3,7,7,k);
 const ic={flower:['#ff9ec4','#7be36b'],pick:['#8a8496','#6fe3c8'],mush:['#b06bff','#e8dcc8'],gem:['#6fe3c8','#b8a8ff'],anvil:['#5a5468','#ff6a1a'],wisp:['#8affc8','#3a6a4a'],wind:['#e8c872','#ffffff'],temple:['#d8b45a','#8a5a2a'],canyon:['#d8804a','#8a3a1a'],peak:['#ffffff','#8a8496'],volcano:['#4a3a3e','#ff6a1a'],shrine:['#c8c0b0','#3a86c8'],palm:['#4a8a3a','#e8c872'],skull:['#f4ecd8','#3a2a2a'],aurora:['#8aff9a','#b8a8ff'],cloud:['#ffffff','#9ad0ff'],tower:['#1a1418','#ff6a1a'],shell:['#ff9ec4','#ffd0e8'],bolt:['#ffe060','#5a5468'],crown:['#ffd34e','#c8402a']}[r.ic];
 if(st==='fog'){rr(-1,-1,3,3,'#8a8498');return;}if(st==='lk'){rr(-1,-1,3,2,'#2a2630');rr(-2,0,5,3,'#2a2630');return;}rr(-2,-2,5,5,ic[1]);rr(-1,-1,3,3,ic[0]);
 if(st==='clr'){rr(-1,-9,1,5,'#3a2418');rr(0,-9,4,3,'#c8402a');}}
function drawMapFx(){const c=$('mapfx');if(!c||!$('mapov').classList.contains('on')){mapRaf=0;return;}const x=c.getContext('2d'),t=performance.now()/1000,W=320,H=200;x.clearRect(0,0,W,H);x.imageSmoothingEnabled=false;
 const st=Object.fromEntries(REALM.map(r=>[r.id,realmState(r)]));
 // roads: gold if walked, white if open, dim if locked
 for(const r of REALM)for(const to of r.to){const b=RBY[to],sa=st[r.id],sb=st[to],n=Math.hypot(b.x-r.x,b.y-r.y)|0,col=sa==='clr'&&sb!=='fog'?(sb==='clr'?'#ffd34e':'#fff8e0'):sb==='fog'?'rgba(40,30,50,.35)':'rgba(40,30,50,.7)';
  const mx=(r.x+b.x)/2+(b.y-r.y)*.12,my=(r.y+b.y)/2-(b.x-r.x)*.12;for(let k=0;k<n;k+=3){const u=k/n,qx=(1-u)*(1-u)*r.x+2*u*(1-u)*mx+u*u*b.x,qy=(1-u)*(1-u)*r.y+2*u*(1-u)*my+u*u*b.y;x.fillStyle=col;x.fillRect(Math.round(qx),Math.round(qy),2,2);}}
 // fog of war over far, unknown lands
 for(const r of REALM)if(st[r.id]==='fog'){for(let i=0;i<14;i++){const a=i*2.4+t*.15,d=4+i%5*3;x.fillStyle=`rgba(${200+i%3*10},${196+i%3*10},${214},.55)`;x.fillRect(Math.round(r.x+Math.cos(a)*d)-4,Math.round(r.y+Math.sin(a)*d*.6)-2,8+i%3*2,4);}}
 // drifting clouds, sparkles on the sea, lava glow, sky island bob
 for(let i=0;i<6;i++){const cx=((i*61+t*(4+i%3))%380)-30,cy=12+i*31%170;x.fillStyle='rgba(255,255,255,.55)';x.fillRect(Math.round(cx),cy,14,3);x.fillRect(Math.round(cx)+3,cy-2,8,2);}
 for(let i=0;i<10;i++){const k=Math.floor(t*2+i*7)%40,sx=(i*97+k*13)%300+10,sy=(i*53+k*29)%180+10;const p=x.getImageData?null:null;x.fillStyle=`rgba(255,255,255,${.5+.5*Math.sin(t*6+i)})`;if((sx<60||sy>178||sx>300)&&(i+k)%2)x.fillRect(sx,sy,1,1);}
 x.fillStyle=`rgba(255,120,40,${.25+.2*Math.sin(t*3)})`;x.fillRect(226,80,13,10);
 // the hero's marker
 const here=REALM.find(r=>r.lv===G.lvl);
 for(const r of REALM)realmIcon(x,r,r.x,r.y,st[r.id],t);
 if(here){const by=Math.round(Math.sin(t*5)*1.5);x.fillStyle='#120e16';x.fillRect(here.x-3,here.y-16+by,7,7);x.fillStyle='#ff9ec4';x.fillRect(here.x-2,here.y-15+by,5,5);x.fillStyle='#ffe0d0';x.fillRect(here.x-1,here.y-14+by,3,2);x.fillStyle='#120e16';x.fillRect(here.x,here.y-9+by,1,2);}
 if(mapSel){const r=RBY[mapSel],a=.6+.4*Math.sin(t*6);x.strokeStyle=`rgba(255,211,78,${a})`;x.lineWidth=1;x.strokeRect(r.x-7.5,r.y-7.5,15,15);}
 mapRaf=requestAnimationFrame(drawMapFx);}
function mapInfo(id){mapSel=id;const r=RBY[id],st=realmState(r),c=clrIds();const STT={clr:['★ Cleared','#ffd34e'],open:['Open','#8ae06a'],soon:['Open · not built yet','#cfe0ee'],lk:['Locked','#9a93ad'],fog:['Unexplored','#8a8498']}[st];
 const name=st==='fog'?'???':r.n,par=(RPAR[id]||[]).map(q=>RBY[q].n);
 $('mapinfo').innerHTML=`<div class="rg">${st==='fog'?'Unknown lands':r.rg}</div><h3>${name}</h3><span class="stt" style="color:${STT[1]}">${STT[0]}</span><p>${st==='fog'?'Nobody has mapped this far yet.':r.d}</p>`+
  (r.to.length&&st!=='fog'?`<div class="lead">Leads to: ${r.to.map(q=>`<b>${realmState(RBY[q])==='fog'?'???':RBY[q].n}</b>`).join(' and ')}</div>`:'')+(st==='lk'||st==='fog'?`<div class="lead">Clear ${par.map(q=>`<b>${q}</b>`).join(' or ')} to open the road.</div>`:'')+
  `<button id="mapgo" ${r.lv&&r.lv!==G.lvl&&(st==='open'||st==='clr')?'':'disabled'}>${r.lv===G.lvl?'You are here':r.lv?'Travel here':'Coming soon'}</button>`+
  `<div class="mapk"><span><i style="background:#ffd34e"></i>Cleared</span><span><i style="background:#fff"></i>Open</span><span><i style="background:#cfe0ee"></i>Not built yet</span><span><i style="background:#6a6478"></i>Locked</span></div>`;
 const go=$('mapgo');if(go&&!go.disabled)go.onclick=()=>{closeMap();startTravel(r.lv);};
 for(const b of $('mapnodes').children)b.classList.toggle('sel',b.dataset.id===id);}
function openMap(){if(G.state!=='play')return;G.state='map';if(G.tut&&G.tut.step===7)tutNext();ov('mapov');if(!MAPBG)MAPBG=buildMapBG();const x=$('mapcv').getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(MAPBG,0,0);
 $('mapnodes').innerHTML=REALM.map(r=>{const st=realmState(r);return `<button class="mnode ${st==='lk'?'lk':st==='fog'?'fog':''}" data-id="${r.id}" style="left:${r.x/3.2}%;top:${r.y/2}%" aria-label="${st==='fog'?'Unexplored land':r.n+', '+{clr:'cleared',open:'open',soon:'open, not built yet',lk:'locked'}[st]}"><span class="lbl">${st==='fog'?'???':r.n}</span></button>`;}).join('');
 const here=REALM.find(r=>r.lv===(G.lvl||1))||REALM[0];mapInfo(here.id);if(!mapRaf)mapRaf=requestAnimationFrame(drawMapFx);PREV={jump:true,atk:true,talk:true};setTimeout(()=>{const b=$('mapnodes').querySelector(`[data-id="${here.id}"]`);if(b)b.focus();},30);}
function closeMap(){if(G.state!=='map')return;G.state='play';ov(null);PREV={jump:true,atk:true,talk:true};}
$('mapx').onclick=closeMap;$('mapnodes').onclick=e=>{const b=e.target.closest('.mnode');if(b)mapInfo(b.dataset.id);};$('mapnodes').addEventListener('focusin',e=>{const b=e.target.closest('.mnode');if(b)mapInfo(b.dataset.id);});
// travelling: the land breaks into its blocks, then the new land's blocks fly up and lock into place
const TILEM={};function tileModel(t){const key=THEME+t;if(TILEM[key])return TILEM[key];const v=V(-1,-1,-1,7,7,7);blockVox(v,0,0,0,t);if(t===9||t===15){box(v,0,0,0,5,3,5,t===15?'#4a1a10':THEME==='mine'?'#1f4a5a':THEME==='thorn'?'#3a4a2a':'#2a6ab8');}return TILEM[key]=model('tile','tile',6,[part('b',v,[3,3,3],-1,{noise:.05})]);}
function topAt(x,z){for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t)return [t,y];}return [0,-1];}
// ===== run save: progress inside each world (position, bosses, doors, chests, quests...) =====
// One snapshot per world in localStorage 'momo3d-run'. Entities are matched by spawn order, which newGame keeps fixed.
const RUN={K:'momo3d-run',t:0,wantPos:false,off:false,
 BOSS:['queen','matriarch','bramble','wyrm','titan','djinn','gloom','shardback','scorpk','rime','jarl'],
 all(){try{return JSON.parse(localStorage.getItem(this.K)||'{}')||{};}catch(e){return {};}},
 put(lvl,s){const a=this.all();if(s)a[lvl]=s;else delete a[lvl];try{localStorage.setItem(this.K,JSON.stringify(a));}catch(e){}},
 get(lvl){return this.all()[lvl]||null;},
 clear(lvl){this.put(lvl,null);},
 // only save where loading back is safe: standing still on solid ground, not riding, flying or swimming
 safe(anyState){const p=G.p;return !this.off&&G.lvl>0&&G.n0&&p&&(anyState?['play','paused','loadout'].includes(G.state):G.state==='play')&&p.ground&&!p.onDyn&&!G.ride&&!G.trans&&!G.cine&&!(G.lf&&G.lf.fly)&&!p.swim&&p.hp>0;},
 save(anyState){if(!this.safe(anyState))return false;try{this.put(G.lvl,this.snap());return true;}catch(e){return false;}},
 tick(dt){if(G.state!=='play')return;this.t+=dt;if(this.t>=1.5){this.t=0;this.save();}},
 snap(){const p=G.p,L=G.lf,N=G.n0,r1=v=>Math.round(v*100)/100;
  const s={v:G.lvl===6?2:1,at:Date.now(),n:N,p:[p.x,p.y,p.z,p.ry,p.hp].map(r1),cp:G.cp?[G.cp.x,G.cp.y,G.cp.z].map(r1):null,
   g:{gems:G.gems,gemTotal:G.gemTotal,keys:G.keys,falls:G.falls,time:r1(G.time),portal:G.portalOpen?1:0,vault:G.vault&&G.vault.cleared?1:0},
   cps:G.cps.map(c=>c.on?1:0),waves:G.waves.map(w=>w.done?1:0),carts:G.carts.map(c=>c.used?[c.x,c.y,c.z].map(r1):0),
   en:[],xen:[],pk:[],xpk:[],ch:[],xch:[],loot:(G.loot||[]).filter(l=>!l.got).map(l=>[l.it,r1(l.x),r1(l.land?l.g:l.y),r1(l.z)])};
  G.en.forEach((e,i)=>{if(i<N.en)s.en.push(e.dead?0:[r1(e.hp),e.max,r1(e.x),r1(e.y),r1(e.z)]);else if(e.wv&&!e.dead)s.xen.push([e.ice?'ibat':e.t,r1(e.x),r1(e.z),r1(e.hp)]);});
  G.pk.forEach((k,i)=>{if(i<N.pk){if(k.got)s.pk.push(i);}else if(!k.got)s.xpk.push([k.type,r1(k.x),r1(k.vy!=null?groundAt(k.x,k.z,k.y+6)+3:k.y),r1(k.z),k.keep?1:0]);});
  G.chests.forEach((c,i)=>{if(i<N.ch){if(c.open)s.ch.push(i);}else s.xch.push([r1(c.x),r1(c.y),r1(c.z),c.tier||'common',c.hide||'',c.bp||0,c.lfItem||0,c.key||0,c.open?1:0]);});
  if(G.fr)s.fr=FR.snap();
  if(L){const seqs={};for(const g in L.seqs)if(L.seqs[g].solved)seqs[g]=1;
   s.lf={doors:L.doors.map(d=>(d.state==='open'||d.state==='opening')&&!(d.timer>0)?1:0),seals:L.doors.map(d=>d.I.seals||0),
    levers:L.levers.map(l=>l.on?1:0),mazes:L.mazes.map(m=>m.s),seqs,lockins:L.lockins.map(li=>li.state==='done'?1:0),
    cracks:L.cracks.map(k=>k.broken?1:0),secrets:L.secrets,inv:Object.assign({},L.inv),
    items:L.items.map((it,i)=>i<N.items?(it.got?1:0):(it.got?0:[it.kind,r1(it.x),r1(it.z),r1(it.y),it.qid||0])),
    hearts:L.hearts.map(h=>h.dead?-1:h.hp),cages:L.cages.map(c=>c.open?1:0),beacons:(L.beacons||[]).map(b=>b.lit?1:0),
    quests:L.quests.map(q=>[q.state,q.have,q.target&&!q.target.dead?r1(q.target.hp):null])};}
  return s;},
 // remove an entity's instances (body, tail, fists, orbs...) from the scene
 hide(e,gone,all){for(const k in e){const v=e[k];if(all.has(v))gone.add(v);else if(Array.isArray(v))for(const q of v){if(all.has(q))gone.add(q);else if(q&&typeof q==='object'&&all.has(q.I))gone.add(q.I);}}},
 enter(lvl){const L=G.lf;G.n0={en:G.en.length,pk:G.pk.length,ch:G.chests.length,items:L?L.items.length:0};const pos=this.wantPos,skip=this.skip;this.wantPos=false;this.skip=0;this.off=false;this.t=0;
  if(!(lvl>0)||skip)return;const s=this.get(lvl);if(!s||s.v!==(lvl===6?2:1))return;try{this.apply(s,pos);}catch(e){console.warn('run save could not be loaded',e);}},
 apply(s,pos){const N=G.n0,M=s.n||{},L=G.lf,all=new Set(G.insts),gone=new Set(),th=LF.th();
  Object.assign(G,{gems:s.g.gems|0,gemTotal:s.g.gemTotal|0,keys:s.g.keys|0,falls:s.g.falls|0,time:s.g.time||0});
  s.cps.forEach((on,i)=>{const c=G.cps[i];if(c&&on){c.on=true;c.I.altP=FLAGON;}});
  if(s.cp)G.cp={x:s.cp[0],y:s.cp[1],z:s.cp[2]};
  s.waves.forEach((d,i)=>{if(G.waves[i])G.waves[i].done=!!d;});
  s.carts.forEach((c,i)=>{const C=G.carts[i];if(C&&c){C.used=true;[C.x,C.y,C.z]=c;Object.assign(C.I,{x:c[0],y:c[1],z:c[2]});}});
  // enemies and bosses: bosses keep their health but wait in their arena; the fight starts again when you walk in
  if(M.en===N.en)s.en.forEach((r,i)=>{const e=G.en[i];if(!e)return;if(!r){e.dead=true;this.hide(e,gone,all);if(e===G.mini)G.mini=null;return;}
   e.hp=Math.min(r[0],r[1]);e.max=r[1];if(!this.BOSS.includes(e.t)){e.x=r[2];e.y=r[3];e.z=r[4];}});
  for(const [t,x,z,hp] of s.xen||[]){if(groundAt(x,z,LH*BS)<=0)continue;const e=spawnEnemy(t,x,z);e.hp=hp;e.wv=1;}
  // pickups, chests and dropped gear
  if(M.pk===N.pk)for(const i of s.pk){const k=G.pk[i];if(k){k.got=true;gone.add(k.I);}}
  for(const [t,x,y,z,keep] of s.xpk||[]){addPk(t,x,y,z);if(keep)G.pk[G.pk.length-1].keep=1;}
  if(M.ch===N.ch)for(const i of s.ch){const c=G.chests[i];if(c){c.open=true;c.prog=0;c.I.open=1;}}
  for(const [x,y,z,tier,hide,bp,item,key,open] of s.xch||[]){const id=tier==='common'?'chest':tier==='rare'?'chest_rare':tier==='epic'?'chest_epic_'+(hide||'sand'):'chest_boss';
   const I=mkInst(id,x,y,z,0,'Still',{s:.75,open:open?1:0});G.insts.push(I);G.chests.push({x,y,z,I,open:!!open,tier,hide,bp:bp||undefined,lfItem:item||undefined,key:key||undefined});}
  for(const [it,x,y,z] of s.loot||[]){spawnLoot(it,x,y+4,z);const l=G.loot[G.loot.length-1];l.vx=l.vz=0;l.vy=0;}
  if(s.g.vault&&G.vault)G.vault.cleared=true;
  if(s.g.portal){G.portalOpen=true;if(G.portal){G.portal.rise=1;G.portal.y=G.portal.y0;}}
  // level features
  const F=s.lf;if(L&&F){const lockDoors=new Set();
   L.lockins.forEach((li,i)=>{if(F.lockins[i])li.state='done';else for(const id of li.doors||[])lockDoors.add(id);});
   L.doors.forEach((d,i)=>{if(F.seals[i])d.I.seals=F.seals[i];if(lockDoors.has(d.id)||F.doors[i]==null)return;const open=!!F.doors[i];
    if(open&&d.state!=='open'){d.state='open';d.t=9;if(d.kind==='seal'){d.I.rise=0;d.I.s=0;}else d.I.open=1;LF.stampDoor(d,false);}
    else if(!open&&d.state==='open'){d.state='closed';d.t=0;d.I.open=0;d.I.rise=1;LF.stampDoor(d,true);}});
   L.levers.forEach((l,i)=>{if(F.levers[i]){l.on=true;l.I.pull=1;}});
   (F.beacons||[]).forEach((v,i)=>{const b=(L.beacons||[])[i];if(b&&v){b.lit=true;b.I.lit=1;}});if(L.beacons)L.inv.beacon=L.beacons.filter(b=>b.lit).length;
   L.mazes.forEach((m,i)=>{const want=F.mazes[i]|0;if(want===m.s)return;m.s=want;LF.dirty=1;
    m.rows.forEach((row,j)=>{for(let k=0;k<row.length;k++){const ch=row[k];if(ch!=='A'&&ch!=='B')continue;const up=(ch==='A')!==(m.s===1);for(let y=m.y;y<m.y+LF.mzh(m,k,j);y++)gset(m.x0+k,y,m.z0+j,up?31:0);}});
    rebuildAt(m.x0,m.z0,m.x0+m.rows[0].length,m.z0+m.rows.length);});
   for(const g in F.seqs||{}){const order=L.plates.filter(q=>q.group==g);L.seqs[g]={prog:order.length,demo:0,solved:1};for(const q of order){q.lock=1;q.I.press=1;}}
   L.cracks.forEach((k,i)=>{if(!F.cracks[i]||k.broken)return;k.broken=true;LF.dirty=1;for(const [cx,cz] of k.cells)for(let y=k.by;y<k.by+3;y++)gset(cx,y,cz,0);
    rebuildAt(Math.min(...k.cells.map(c=>c[0])),Math.min(...k.cells.map(c=>c[1])),Math.max(...k.cells.map(c=>c[0])),Math.max(...k.cells.map(c=>c[1])));});
   if(s.fr)FR.load(s.fr);L.secrets=F.secrets|0;Object.assign(L.inv,F.inv||{});
   if(M.items===N.items)F.items.forEach((r,i)=>{const it=L.items[i];if(i<N.items){if(it&&r===1){it.got=true;gone.add(it.I);}}});
   for(const r of F.items)if(Array.isArray(r))LF.addItem(r[0],r[1],r[2],r[3],{qid:r[4]||undefined});
   L.hearts.forEach((h,i)=>{const v=F.hearts[i];if(v==null)return;if(v<0){h.dead=true;gone.add(h.I);}else h.hp=v;});
   L.cages.forEach((c,i)=>{if(!F.cages[i])return;c.open=true;gone.add(c.I);gone.add(c.N);const [tx,tz]=LF.c2w(...(c.home||[31,13]));
    const I=mkInst('v_'+c.npc,tx,groundAt(tx,tz,LH*BS),tz,0,'Idle',{s:.6});G.insts.push(I);G.npcs.push({id:c.npc,I,x:tx,z:tz,ry0:0});});
   L.quests.forEach((q,i)=>{const r=F.quests[i];if(!r)return;if(q.state!=='claimed')q.state=r[0];q.have=r[1];
    if(q.type==='hunt'&&q.state==='active'&&!q.have&&r[2]!=null){const [x,z]=LF.c2w(...q.at);const e=q.target=spawnEnemy(q.enemy,x,z);e.max=e.hp*4;e.hp=Math.min(r[2],e.max);e.I.s*=1.4;e.I.tint=[1,.85,.3,.25];e.elite=1;}});}
  G.insts=G.insts.filter(I=>!gone.has(I));
  if(pos){const p=G.p;[p.x,p.y,p.z,p.ry]=s.p;p.y+=.1;p.hp=Math.max(1,Math.min(s.p[4],maxHP()));p.inv=1.5;p.vx=p.vy=p.vz=0;
   Object.assign(G.pI,{x:p.x,y:p.y,z:p.z,ry:p.ry});buildNear(p.x,p.z,240,99);G.insts=[...CHUNKS,...G.insts.filter(I=>I.m.kind!=='chunk')];cam.tgt=[p.x,p.y+8,p.z];}
  insts=G.insts;hudGems();hudKeys();hudHearts();if(L)LF.trk(true);
  if(pos)setTimeout(()=>{try{toast('Welcome back! Your progress in '+LVN[G.lvl]+' was restored.',2.6);}catch(e){}},50);}};
window.RUN=RUN;addEventListener('pagehide',()=>RUN.save(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)RUN.save(true);});
function startTravel(lvl){const p=G.p,obx=Math.floor(p.x/BS),obz=Math.floor(p.z/BS),RR=SOFT?8:16,old=[];
 for(let dz=-RR;dz<=RR;dz++)for(let dx=-RR;dx<=RR;dx++){if(dx*dx+dz*dz>RR*RR)continue;const [t,y]=topAt(obx+dx,obz+dz);old.push({dx,dz,t,y,m:t?tileModel(t):null});}
 const oldCh=CHUNKS.slice(),oldProps=G.insts.filter(I=>I.m.kind!=='chunk'&&!I.player);for(const I of oldProps)I.s0=I.s;
 const go2=()=>{const hero=G.hero;newGame(hero,lvl);G.gs=gearStats();const nbx=Math.floor(G.p.x/BS),nbz=Math.floor(G.p.z/BS),sx=(nbx-obx)*BS,sz=(nbz-obz)*BS;
 for(const I of oldCh){I.x=sx;I.z=sz;I.dl=Math.random()*.5;}for(const I of oldProps){I.x+=sx;I.z+=sz;}
 const tiles=[];for(const o of old){const [t,y]=topAt(nbx+o.dx,nbz+o.dz);if(!o.t&&!t)continue;const yo=o.t?o.y:y,yn=t?y:o.y;
  tiles.push({m:o.m||tileModel(t),m0:o.m,m1:t?tileModel(t):null,x:(nbx+o.dx)*BS,y:yo*BS,z:(nbz+o.dz)*BS,ry:0,anim:'',t:0,s:o.t?1:0,y0:yo*BS,y1:yn*BS,yp:Math.max(yo,yn)*BS+12+Math.random()*16,dl:.25+Math.random()*1.7,ax:Math.random()<.5,sg:Math.random()<.5?1:-1,rx:0,rz:0});}
 const newInsts=G.insts,newProps=newInsts.filter(I=>I.m.kind!=='chunk'&&!I.player);for(const I of newProps){I.s0=I.s;I.s=0;}
 G.trans={t:0,to:lvl,tiles,oldCh,oldProps,newInsts,newProps};G.insts=[G.pI,...tiles,...oldCh,...oldProps];insts=G.insts;G.state='trans';
 $('prompt').classList.remove('on');toast('Travelling to '+LVN[lvl]+'...',2.4);sfx('rumble');};
 if(lvl>0&&!(navigator.webdriver&&!window.__bootTest)){G.state='paused';loadWorld(lvl,()=>{G.state='play';go2();});}else go2();}
const backOut=k=>{const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2;};
function stepTrans(dt){const T=G.trans,t=(T.t+=dt);
 for(const I of T.oldCh){const k=clamp((t-I.dl)/.55,0,1);I.y=-k*k*320;}
 for(const I of T.oldProps)I.s=I.s0*Math.max(0,1-t*2.4);
 for(const b of T.tiles){const k=(t-b.dl)/1.15;if(k<=0)continue;
  if(k<.33){b.y=b.y0+(b.yp-b.y0)*(1-(1-k/.33)**3);b.rx=b.rz=0;}
  else if(k<.7){const f=(k-.33)/.37,ang=(f<.5?f:f-1)*PI*b.sg;b.y=b.yp+Math.sin(f*PI)*3;if(f>=.5&&!b.sw){b.sw=1;b.m=b.m1||b.m;b.s=b.m1?1:0;if(G.pt.length<230&&Math.random()<.35)G.pt.push({x:b.x+3,y:b.y+3,z:b.z+3,vx:(Math.random()-.5)*20,vy:10+Math.random()*14,vz:(Math.random()-.5)*20,life:.5,max:.5,c:[1,.95,.7],s:1,g:20});}
   if(f<.5&&!b.m0)b.s=0;else if(f<.5)b.s=1;if(b.ax)b.rx=ang;else b.rz=ang;}
  else{const f=Math.min(1,(k-.7)/.3);b.y=b.yp+(b.y1-b.yp)*backOut(f);b.rx=b.rz=0;if(!b.sw){b.sw=1;b.m=b.m1||b.m;b.s=b.m1?1:0;}}}
 const done=t>3.2;if(done&&!T.fin){T.fin=1;G.insts=T.newInsts;insts=G.insts;T.pop=t;}
 if(T.fin){const k=clamp((t-T.pop)/.45,0,1);for(const I of T.newProps)I.s=I.s0*backOut(k);
  if(k>=1){for(const I of T.newProps){I.s=I.s0;delete I.s0;}G.trans=null;G.state='play';PREV={jump:true,atk:true,talk:true};if(!(navigator.webdriver&&!window.__bootTest)&&T.to>0)setTimeout(startFly,200);else{toast('World '+T.to+' · '+LVN[T.to],2.4);sfx('fanfare');}}}}
$('resume').onclick=()=>{G.state='play';ov(null);};
$('restart').onclick=()=>{RUN.clear(G.lvl);newGame(G.hero);ov(null);};
$('again').onclick=()=>{newGame(G.hero,G.lvl);ov(null);G.state='play';G.gs=gearStats();PREV={jump:true,atk:true};};
$('relics').onclick=e=>{const b=e.target.closest('button');if(b&&b.dataset.r==='l'&&G.state==='play')toggleLoadout();};
$('dlg').onclick=()=>{if(G.state==='talk')advDlg();};
const coarse=()=>stage.classList.toggle('coarse',matchMedia('(pointer:coarse)').matches||'ontouchstart' in window&&innerWidth<1100);coarse();window.addEventListener('resize',coarse);
{const joy=$('joy'),kn=$('knob');let jid=null;const mv=e=>{const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),m=r.width/2-10;if(l>m){dx*=m/l;dy*=m/l;}kn.style.transform=`translate(${dx}px,${dy}px)`;TS.mx=dx/m;TS.my=-dy/m;};
 joy.addEventListener('pointerdown',e=>{jid=e.pointerId;joy.setPointerCapture(jid);mv(e);e.stopPropagation();});joy.addEventListener('pointermove',e=>{if(e.pointerId===jid)mv(e);});
 const end=e=>{if(e.pointerId!==jid)return;jid=null;TS.mx=TS.my=0;kn.style.transform='';};joy.addEventListener('pointerup',end);joy.addEventListener('pointercancel',end);
 for(const [id,k] of [['bj','jump'],['ba','atk'],['br','roll'],['bq','rel'],['tk','talk'],['bp','pause']]){const b=$(id);b.addEventListener('pointerdown',e=>{TS[k]=1;b.setPointerCapture(e.pointerId);e.preventDefault();});const u=()=>{TS[k]=0;};b.addEventListener('pointerup',u);b.addEventListener('pointercancel',u);b.addEventListener('contextmenu',e=>e.preventDefault());}}
// ===== Level features runtime: doors, levers, plates, shifting mazes, platforms, crumbling floors, pads, lock-in battles, secrets, quests, blueprints, forge, tracker =====
var LF={defs:{},spec:null,lastAtk:null};
// a melting wall (fire on ice): the blocks go in five waves from the top down, with steam rising and water dripping
LF.meltGo=k=>{k.mt=0;k.mn=0;k.ml=[];for(const [x,z] of k.cells)for(let y=0;y<3;y++)k.ml.push([x,k.by+y,z,(2-y)+Math.random()*.9]);k.ml.sort((a,b)=>a[3]-b[3]);};
LF.meltStep=(k,d)=>{const T=1.5,W=5,tot=k.cells.length*3;k.mt+=d;const want=Math.min(W,1+Math.floor(k.mt/T*W));if(want>k.mn){k.mn=want;const keep=Math.round(tot*(1-want/W)),xs=[],zs=[];while(k.ml.length>keep){const [x,y,z]=k.ml.shift();gset(x,y,z,0);xs.push(x);zs.push(z);burst(x*BS+3,y*BS+3,z*BS+3,[.75,.93,1],5,24,1.4,110);}if(xs.length)rebuildAt(Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs));}
 for(let i=0;i<4&&G.pt.length<228;i++){const c=k.ml.length?k.ml[Math.random()*k.ml.length|0]:null;if(!c)break;const x=(c[0]+Math.random())*BS,z=(c[2]+Math.random())*BS,y=c[1]*BS+6;if(i%2)G.pt.push({x,y,z,vx:(Math.random()-.5)*6,vy:16+Math.random()*12,vz:(Math.random()-.5)*6,life:1,max:1,c:[.95,.98,1],c2:[.7,.8,.9],s:2.2,g:-8});else G.pt.push({x,y:y-3,z,vx:(Math.random()-.5)*10,vy:4,vz:(Math.random()-.5)*10,life:.55,max:.55,c:Math.random()<.3?[1,.75,.35]:[.5,.8,1],s:1.1,g:130});}
 if(k.mn>=W){k.mt=null;k.ml=null;LF.unstick();}};
LF.th=()=>['crystal','mine','thorn','frost'].includes(THEME)?THEME:'dunes';
LF.base=()=>({dunes:26,crystal:21,mine:14,thorn:3,frost:34}[LF.th()]);LF.wall=()=>({dunes:26,crystal:21,mine:14,thorn:16,frost:33}[LF.th()]);LF.floor=()=>({dunes:25,crystal:22,mine:13,thorn:19,frost:36}[LF.th()]);
// ===== invisible fences: spots Rook can double-jump onto but Momo cannot reach get a player-only wall =====
// Reachability runs over standing spots (x,z,y). FLO/FHI[z*LW+x] = fenced block range (0 = none). Only the player collides.
var FLO=null,FHI=null,EMK=null;
LF.CLIMB={momo:2,rook:4,rusty:2};
LF.fence=()=>{const W=LW,L=LL,N=W*L,Lf=G.lf;EMK=null;FLO=new Uint16Array(N);FHI=new Uint16Array(N);const FW=window.__FW=new Uint8Array(N);LF.fenceN=0;LF.fenceSkip=[];if(!(G.lvl>1))return; // Petal Meadow (1) is left as it is
 const idx=(x,z)=>z*W+x,inb=(x,z)=>x>=0&&z>=0&&x<W&&z<L;
 // treat doors as open, cracks as broken and maze walls as lowered: all of them open up eventually
 const open=new Set(),ok=(x,y,z)=>x+','+y+','+z;
 for(const m of Lf?Lf.mazes:[])m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='A'||row[i]==='B')for(let y=m.y;y<m.y+LF.mzh(m,i,j);y++)open.add(ok(m.x0+i,y,m.z0+j));});
 for(const k of Lf?Lf.cracks:[])for(const [x,z] of k.cells)for(let y=k.by;y<k.by+3;y++)open.add(ok(x,y,z));
 let CLOSED=false;const T=(x,y,z)=>{if(y<0)return 3;if(y>=LH)return 0;const t=gget(x,y,z);if(CLOSED)return t;return !t||t===30||(open.size&&open.has(ok(x,y,z)))?0:t;};
 const solid=(x,y,z)=>{const t=T(x,y,z);return t&&t!==9&&SH(t)>0;},air=(x,y,z)=>{const t=T(x,y,z);return !t||t===9&&false||!SH(t)&&t!==9;};
 // extra floors: moving platforms and crumbling tiles
 const xf=new Set(),nearPlat=new Set();
 for(const pl of Lf?Lf.plats:[]){const [ax,az,ay]=pl.a,[bx,bz,by]=pl.b,n=Math.ceil(Math.hypot(bx-ax,bz-az))*2+2;for(let k=0;k<=n;k++){const q=k/n,x=Math.floor(ax+(bx-ax)*q+.5),z=Math.floor(az+(bz-az)*q+.5),y=Math.round(ay+(by-ay)*q);
  for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(inb(x+dx,z+dz))nearPlat.add(idx(x+dx,z+dz));for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)xf.add(ok(x+dx,y,z+dz));}}
 for(const c of Lf?Lf.crumbs:[])xf.add(ok(Math.floor(c.x/BS),Math.round(c.y/BS),Math.floor(c.z/BS)));
 // playable area: the route corridor and branches, plus every level feature and object (2 cells around it)
 const DES=new Uint8Array(N),des=(x,z,r=0)=>{for(let dz=-r;dz<=r;dz++)for(let dx=-r;dx<=r;dx++)if(inb(x+dx,z+dz))DES[idx(x+dx,z+dz)]=1;},desW=(x,z,r)=>des(Math.floor(x/BS),Math.floor(z/BS),r);
 for(let c=0;c<N;c++){const C=CELL&&CELL[c];if(C&&C.s&&C.d<=C.s.r+.3)DES[c]=1;}
 const S=LF.spec||{};
 for(const r of S.rooms||[])for(let z=r.z0-1;z<=r.z1+1;z++)for(let x=r.x0-1;x<=r.x1+1;x++)des(x,z);
 for(const m of Lf?Lf.mazes:[])for(let j=-1;j<=m.rows.length;j++)for(let i=-1;i<=m.rows[0].length;i++)des(m.x0+i,m.z0+j);
 for(const k of Lf?Lf.cracks:[])for(const [x,z] of k.cells)des(x,z,1);
 // doors: only the low ground around them (forecourts) is playable, not the rock beside them
 const ctop=(x,z)=>{for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t&&t!==30&&SH(t))return y+1;}return 0;};
 for(const d of Lf?Lf.doors:[])for(const [x0,z0] of d.cells)for(let dz=-7;dz<=7;dz++)for(let dx=-7;dx<=7;dx++){const x=x0+dx,z=z0+dz;if(inb(x,z)&&ctop(x,z)<=d.y0+3)DES[idx(x,z)]=1;}
 for(const pd of Lf?Lf.pads:[]){desW(pd.x,pd.z,2);des(pd.to[0],pd.to[1],2);}
 for(const li of Lf?Lf.lockins:[])desW(li.x,li.z,Math.ceil(li.R/BS));
 for(const k of xf){const [x,,z]=k.split(',').map(Number);des(x,z,1);}
 for(const o of [...G.pk,...G.npcs,...G.cps])desW(o.x,o.z,0);
 for(const o of [...G.chests,...G.carts,...(Lf?[...Lf.levers,...Lf.plates,...Lf.items,...Lf.hearts,...Lf.cages]:[])])desW(o.x,o.z,1);
 if(SHAFT)des(Math.floor(SHAFT.x),Math.floor(SHAFT.z),Math.ceil(SHAFT.R)+1);
 const wet=(x,y,z)=>T(x,y-1,z)===9;
 const fz=(x,y,z)=>{if(!CLOSED)return false;const c=idx(x,z);return FLO[c]&&y+1.7>FLO[c]&&y<FHI[c];};
 const stand=(x,y,z)=>inb(x,z)&&y>0&&y<LH&&!fz(x,y,z)&&air(x,y,z)&&air(x,y+1,z)&&(solid(x,y-1,z)||wet(x,y,z)&&!(T(x,y,z)===9)||xf.has(ok(x,y,z)));
 const fall=(x,z,y)=>{for(let yy=y;yy>0;yy--){if(!air(x,yy,z)&&!(T(x,yy,z)===9))return -1;if(stand(x,yy,z))return yy;}return -1;};
 // one-way links: launch pads and minecart rails (from any spot in the cell)
 const links=new Map(),link=(a,b)=>{if(!links.has(a))links.set(a,[]);links.get(a).push(b);};
 for(const pd of Lf?Lf.pads:[])link(idx(Math.floor(pd.x/BS),Math.floor(pd.z/BS)),[pd.to[0],pd.to[1],pd.to[2]]);
 for(const [a0,b0] of RUNS){const s0=SAMP[a0],s1=SAMP[b0];if(!s0||!s1)continue;const A=[Math.floor(s0.x),Math.floor(s0.z),Math.floor(s0.h)+1],B=[Math.floor(s1.x),Math.floor(s1.z),Math.floor(s1.h)+1];link(idx(A[0],A[1]),B);link(idx(B[0],B[1]),A);}
 const D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],key=(x,z,y)=>idx(x,z)*LH+y;
 const reach=(climb,par,only)=>{const upOk=(x,z)=>!only||only[idx(x,z)];const seen=new Uint8Array(N*LH),q=[];let cur=-1;const push=(x,z,y,why)=>{if(y<1||!inb(x,z))return;const k=key(x,z,y);if(!seen[k]){seen[k]=1;q.push(k);if(par)par.set(k,[cur,why||'']);}};
  const sx=Math.floor(G.p.x/BS),sz=Math.floor(G.p.z/BS),sy=fall(sx,sz,Math.floor(G.p.y/BS)+1);push(sx,sz,sy>0?sy:Math.round(G.p.y/BS));
  while(q.length){const k=q.pop();cur=k;const y=k%LH,c=(k-y)/LH,x=c%W,z=(c/W)|0,lim=wet(x,y,z)?1:climb;
   for(const [dx,dz] of D8){const nx=x+dx,nz=z+dz;if(!inb(nx,nz))continue;
    if(dx&&dz&&!(air(x+dx,y,z)&&air(x+dx,y+1,z))&&!(air(x,y,z+dz)&&air(x,y+1,z+dz)))continue;
    if(air(nx,y,nz)&&air(nx,y+1,nz)){const ny=fall(nx,nz,y);if(ny>0)push(nx,nz,ny,'walk');
     // jump or glide across a gap of up to 8 cells onto ground no higher than one block up
     if(ny<y-1)for(let g=2;g<=6;g++){const gx=x+dx*g,gz=z+dz*g;if(!inb(gx,gz))break;if(!(air(gx,y+1,gz)&&air(gx,y+2,gz)))break;let hit=-1;for(const yy of g<=4?[y+1,y,y-1]:[y,y-1])if(stand(gx,yy,gz)){hit=yy;break;}if(hit>0){if(hit<=y||upOk(gx,gz))push(gx,gz,hit,'gap');break;}}}
    else for(let dy=1;dy<=lim;dy++){if(!air(x,y+dy+1,z))break;if(stand(nx,y+dy,nz)){if(upOk(nx,nz))push(nx,nz,y+dy,'climb');break;}}}
   for(const [tx,tz,ty] of links.get(c)||[]){const ny=fall(tx,tz,ty+1);push(tx,tz,ny>0?ny:ty,'link');}}
  return seen;};
 // Momo may only climb onto playable ground; Rook may climb anywhere. Whatever only Rook reaches gets fenced.
 const momo=reach(LF.CLIMB.momo,null,DES),rook=reach(LF.CLIMB.rook);
 if(window.__fenceDbg){LF._reach=reach;LF._DES=DES;}
 const busy=new Set(),mark=(x,z)=>busy.add(idx(Math.floor(x/BS),Math.floor(z/BS)));
 for(const k of G.pk)mark(k.x,k.z);for(const c of G.chests)mark(c.x,c.z);for(const n of G.npcs)mark(n.x,n.z);for(const c of G.cps)mark(c.x,c.z);
 if(Lf){for(const l of Lf.levers)mark(l.x,l.z);for(const p of Lf.plates)mark(p.x,p.z);for(const p of Lf.pads)mark(p.x,p.z);for(const it of Lf.items)mark(it.x,it.z);for(const h of Lf.hearts)mark(h.x,h.z);for(const c of Lf.cages)mark(c.x,c.z);for(const d of Lf.doors)for(const [x,z] of d.cells)busy.add(idx(x,z));}
 // fenced spot: Rook reaches it and either Momo cannot, or it is off the playable area and 2+ blocks above the route floor there
 const fy=(c,y)=>{const k=c*LH+y;if(!rook[k])return false;if(!momo[k])return true;if(DES[c])return false;const C=CELL&&CELL[c];return !!(C&&C.s&&y>=Math.floor(C.s.h)+2);};
 for(let c=0;c<N;c++){if(nearPlat.has(c))continue;let lo=0;for(let y=1;y<LH;y++)if(fy(c,y)){lo=y;break;}if(!lo)continue;
  if(busy.has(c)){LF.fenceSkip.push([c%W,(c/W)|0,lo]);continue;}
  let hi=LH+40;for(let y=lo+1;y<LH;y++)if(momo[c*LH+y]&&!fy(c,y)){hi=y-2;break;}if(hi<=lo)continue;FLO[c]=lo;FHI[c]=hi;FW[c]=1;LF.fenceN++;}
 // reshaped (eroded) rock is scenery only: fenced from its surface so the new slopes never form a path
 if(ERO)for(let c=0;c<N;c++){if(!ERO[c]||busy.has(c)||nearPlat.has(c))continue;const x=c%W,z=(c/W)|0;let top=0;for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t&&t!==30&&SH(t)){top=y+1;break;}}if(!top)continue;if(!FLO[c]||FLO[c]>top){FLO[c]=top;FHI[c]=LH+40;FW[c]=2;}}
 // door side walls are never walked on: fence them (and the row in front/behind) so nobody climbs around a closed door
 for(const d of Lf?Lf.doors:[]){const half=(d.w-1)/2,fl=(d.fl??d.flank??3)+2;for(const sd of [-1,1])for(let q=1;q<=fl;q++)for(const t of [-1,0,1]){const o=sd*(half+q),cx=d.ax==='x'?Math.round(d.c[0]+o):d.c[0]+t,cz=d.ax==='z'?Math.round(d.c[1]+o):d.c[1]+t;
  if(!inb(cx,cz))continue;const c=idx(cx,cz);if(busy.has(c))continue;let top=0;for(let y=LH-1;y>=0;y--){const tt=gget(cx,y,cz);if(tt&&tt!==30&&SH(tt)){top=y+1;break;}}if(top>=d.y0+2&&(!FLO[c]||FLO[c]>top)){FLO[c]=top;FHI[c]=LH+40;FW[c]=3;}}}
 // the bramble ring around the Thornwood arena is a wall, never a path
 {const g=(LF.spec||{}).ring;if(g)for(let z=Math.floor(g.c[1]-g.r1-1);z<=g.c[1]+g.r1+1;z++)for(let x=Math.floor(g.c[0]-g.r1-1);x<=g.c[0]+g.r1+1;x++){if(!inb(x,z))continue;const q=Math.hypot(x+.5-g.c[0]-.5,z+.5-g.c[1]-.5);if(q<g.r0-.5||q>g.r1+.5)continue;const c=idx(x,z);if(busy.has(c))continue;let top=0;for(let y=LH-1;y>=0;y--){const t=gget(x,y,z);if(t&&t!==30&&SH(t)){top=y+1;break;}}if(top&&(!FLO[c]||FLO[c]>top)){FLO[c]=top;FHI[c]=LH+40;FW[c]=4;}}}
 // maze walls: always capped just above the wall top, so lowered walls can still be walked through
 for(const m of Lf?Lf.mazes:[])m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const x=m.x0+i,z=m.z0+j,ch=row[i];if(!inb(x,z)||(ch!=='A'&&ch!=='B'&&ch!=='#'))continue;const c=idx(x,z);if(ch==='#'&&busy.has(c))continue;FLO[c]=m.y+(ch==='#'?LF.mzh(m,i,j):3);FHI[c]=LH+40;FW[c]=5;}});
 // doors closed: wherever Rook could climb from the start area onto a spot Momo cannot reach yet, fence that entry
 CLOSED=true;for(let it=0;it<3;it++){const mc=reach(LF.CLIMB.momo,null,DES),rc=reach(3);let added=0;
  for(let c=0;c<N;c++){if(nearPlat.has(c)||busy.has(c))continue;const C=CELL&&CELL[c];if(C&&C.s&&C.d<=C.s.r+.3)continue;const x=c%W,z=(c/W)|0;
   for(let y=1;y<LH;y++){const k=c*LH+y;if(!rc[k]||mc[k])continue;
    // an entry: a neighbouring spot Momo reaches lies lower (Rook climbed up from it)
    let entry=false;for(const [dx,dz] of D8){const nx=x+dx,nz=z+dz;if(!inb(nx,nz))continue;const nc=idx(nx,nz);for(let yy=Math.max(1,y-4);yy<=y-3;yy++)if(mc[nc*LH+yy]){entry=true;break;}if(entry)break;}
    if(entry&&(!FLO[c]||FLO[c]>y)){FLO[c]=y;FHI[c]=LH+40;FW[c]=6;added++;}break;}}
  if(window.__fenceDbg&&it===0){window.__mc=mc;window.__rc=rc;}if(!added)break;}
 CLOSED=false;
 EMK=new Uint8Array(N*LH);for(let c=0;c<N;c++)if(DES[c]&&!nearPlat.has(c))for(let y=1;y<LH;y++){if(!momo[c*LH+y])continue;const C=CELL&&CELL[c];if(C&&C.s&&C.d<=C.s.r+.3&&y>Math.floor(C.s.h)+3&&FW[c])continue;EMK[c*LH+y]=1;}
 if(window.__fenceDbg)LF._dbg={momo,rook,DES,nearPlat,busy,CELL};window.__CELL=CELL;};
// player-only: does the box overlap a fenced range? A player already standing inside one can walk out.
LF.fenceHit=(o,w,h)=>{const W=LW,inF=(c,y0,y1)=>FLO[c]&&y1>FLO[c]*BS+.01&&y0<FHI[c]*BS-.01;const cx=Math.floor(o.x/BS),cz=Math.floor(o.z/BS);
 if(cx>=0&&cz>=0&&cx<W&&cz<LL&&inF(cz*W+cx,o.y,o.y+h))return false;
 for(let bx=Math.floor((o.x-w)/BS);bx<=Math.floor((o.x+w)/BS);bx++)for(let bz=Math.floor((o.z-w)/BS);bz<=Math.floor((o.z+w)/BS);bz++){if(bx<0||bz<0||bx>=W||bz>=LL)continue;if(inF(bz*W+bx,o.y,o.y+h))return true;}return false;};
LF.mzh=(m,i,j)=>{if(m.hb&&m.hb[i+','+j])return m.hb[i+','+j];const R=m.rows,H=R.length,Wd=R[0].length,edge=i===0||j===0||i===Wd-1||j===H-1;
 // outer wall next to an entrance gap: rocks step down into the opening
 if(edge&&R[j][i]==='#'){let g=9;for(let q=1;q<=2;q++)for(const [a,b] of [[i-q,j],[i+q,j],[i,j-q],[i,j+q]]){if(a<0||b<0||a>=Wd||b>=H)continue;const oe=a===0||b===0||a===Wd-1||b===H-1;if(oe&&R[b][a]==='.')g=Math.min(g,q);}if(g===1)return 2;if(g===2)return 3;}
 return 3+(hx(m.x0+i,41,m.z0+j)%3===0?1:0)+(rnz(m.x0+i,m.z0+j,43,2.5)>.7?1:0)+(hx(m.x0+i,47,m.z0+j)%23===0?1:0);};
LF.c2w=(cx,cz)=>[cx*BS+BS/2,cz*BS+BS/2];
LF.top=(cx,cz)=>{for(let y=LH-1;y>=0;y--){const t=gget(cx,y,cz);if(t&&t!==30&&SH(t))return y+1;}return 0;};
LF.stampDoor=(d,on)=>{LF.dirty=1;for(const [cx,cz] of d.cells)for(let y=d.y0;y<d.y0+d.h;y++)if(on){if(!gget(cx,y,cz))gset(cx,y,cz,30);}else if(gget(cx,y,cz)===30)gset(cx,y,cz,0);};
LF.doorCells=d=>{const w=d.w,cells=[];for(let k=0;k<w;k++){const o=k-(w-1)/2;cells.push(d.ax==='x'?[Math.round(d.c[0]+o),d.c[1]]:[d.c[0],Math.round(d.c[1]+o)]);}return cells;};
// --- terrain stamping (after buildLevel) ---
LF.build=()=>{const S=LF.spec=LF.defs[LVL]?LF.defs[LVL]():null;if(!S)return;
 for(const r of S.rooms||[]){for(let z=r.z0;z<=r.z1;z++)for(let x=r.x0;x<=r.x1;x++){for(let y=0;y<LH;y++)gset(x,y,z,y<r.y?(y===r.y-1?(r.floor||LF.floor()):LF.base()):0);}}
 for(const r of S.rooms||[])for(let z=r.z0-1;z<=r.z1+1;z++)for(let x=r.x0-1;x<=r.x1+1;x++){if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1)continue;if(x<1||z<1||x>=LW-1||z>=LL-1)continue;if(LF.top(x,z)<r.y+3){for(let y=0;y<r.y+4&&y<LH;y++)gset(x,y,z,y<r.y?LF.base():LF.wall());}}
 for(const k of S.cracks||[])if(k.auto){const [fx,fz]=k.auto[0],[tx,tz]=k.auto[1],L2=Math.hypot(tx-fx,tz-fz),seen=new Set(),cells=[];const inRoom=(x,z)=>(S.rooms||[]).some(r=>x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1);
  let lastR=null;for(let q=0;q<=L2;q+=.4){const x=Math.round(fx+(tx-fx)*q/L2),z=Math.round(fz+(tz-fz)*q/L2),key=x+','+z;if(seen.has(key))continue;seen.add(key);if(inRoom(x,z)){lastR=[x,z];continue;}if(LF.top(x,z)<=k.y+1)break;cells.push([x,z]);for(const o of [[0,1],[1,0]]){const nx=x+o[0]*(Math.abs(tz-fz)>Math.abs(tx-fx)?1:0),nz=z+o[1]*(Math.abs(tx-fx)>=Math.abs(tz-fz)?1:0);}}
  if(!cells.length&&lastR)cells.push(lastR);const side=Math.abs(tx-fx)>=Math.abs(tz-fz)?[0,1]:[1,0];k.cells=cells.concat(cells.map(([x,z])=>[x+side[0],z+side[1]]));k.auto=null;}
 for(const k of S.cracks||[])for(const [cx,cz] of k.cells){for(let y=0;y<LH;y++)gset(cx,y,cz,y<k.y?LF.base():y<k.y+3?(k.melt?56:32):k.cap&&y<k.y+3+k.cap?(k.capT||LF.wall()):0);}
 if(S.ring){const g=S.ring;for(let z=Math.floor(g.c[1]-g.r1-1);z<=g.c[1]+g.r1+1;z++)for(let x=Math.floor(g.c[0]-g.r1-1);x<=g.c[0]+g.r1+1;x++){const q=Math.hypot(x+.5-g.c[0]-.5,z+.5-g.c[1]-.5);if(q<g.r0||q>g.r1)continue;if(x>=g.gx[0]&&x<=g.gx[1]&&z<g.gz)continue;const t=LF.top(x,z);for(let y=Math.max(1,t-1);y<t+g.h;y++)gset(x,y,z,31);}}
 for(const m of S.mazes||[]){m.y=m.y??LF.top(m.x0+1,m.z0+1);
  // outer wall: where the land outside stands higher, the wall rises to meet it (the maze is cut into the hill)
  m.hb=null;{const R=m.rows,Hh=R.length,Wd=R[0].length,hb={};for(let j=0;j<Hh;j++)for(let i=0;i<Wd;i++){if(R[j][i]!=='#'||(i>0&&j>0&&i<Wd-1&&j<Hh-1))continue;const b0=LF.mzh(m,i,j);if(b0<3)continue;
    let ot=0;for(const [a,b] of [[i-1,j],[i+1,j],[i,j-1],[i,j+1]])if(a<0||b<0||a>=Wd||b>=Hh)ot=Math.max(ot,LF.top(m.x0+a,m.z0+b));
    const want=Math.min(8,ot-m.y+(hx(m.x0+i,53,m.z0+j)%3)-1);if(want>b0)hb[i+','+j]=want;}m.hb=hb;}m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i],cx=m.x0+i,cz=m.z0+j;for(let y=0;y<LH;y++)gset(cx,y,cz,y<m.y?(y===m.y-1?LF.floor():LF.base()):0);if(ch==='#'||ch==='A')for(let y=m.y;y<m.y+LF.mzh(m,i,j);y++)gset(cx,y,cz,31);}});}
 const inMz=(x,z)=>(S.mazes||[]).some(m=>x>=m.x0-1&&x<=m.x0+m.rows[0].length&&z>=m.z0-1&&z<=m.z0+m.rows.length);
 for(const d of S.doors||[])d.cells=LF.doorCells(d);
 const inRing=(x,z)=>{if(!S.ring)return false;const r=Math.hypot(x+.5-S.ring.c[0]-.5,z+.5-S.ring.c[1]-.5);return r>=S.ring.r0-1.5&&r<=S.ring.r1+1.5;};
 const dCell=new Set();for(const d of S.doors||[])for(const [x,z] of d.cells)dCell.add(x+','+z);
 for(const d of S.doors||[]){d.y0=d.y0??Math.min(...d.cells.map(([x,z])=>LF.top(x,z)));
  // the doorway itself is always clear: no stray terrain left inside it
  for(const [cx,cz] of d.cells){for(let y=d.y0;y<LH;y++)gset(cx,y,cz,0);if(!SH(gget(cx,d.y0-1,cz)))gset(cx,d.y0-1,cz,LF.floor());}
  if(d.closed!==false)LF.stampDoor(d,true);
  // a roomy forecourt on both sides so the gate can be seen and reached
  const big=d.kind==='great'||d.kind==='sun'||d.kind==='thorn'||d.kind==='frost',D=d.court??(big?7:5),HW=Math.round((d.w-1)/2)+(d.courtW??(big?4:3));d.fl=Math.max(d.flank??3,HW-Math.round((d.w-1)/2)+1);
  if(d.closed!==false)for(const sd of [-1,1])for(let k=1;k<=D;k++)for(let o=-HW;o<=HW;o++){const cx=d.ax==='x'?Math.round(d.c[0]+o):d.c[0]+sd*k,cz=d.ax==='x'?d.c[1]+sd*k:Math.round(d.c[1]+o);
   if(cx<1||cz<1||cx>=LW-1||cz>=LL-1||inMz(cx,cz)||inRing(cx,cz)||dCell.has(cx+','+cz))continue;const t=LF.top(cx,cz);if(t>d.y0&&t<=d.y0+d.h+3){for(let y=d.y0;y<LH;y++)gset(cx,y,cz,0);gset(cx,d.y0-1,cz,LF.floor());}else if(t===d.y0-1&&k<=2)gset(cx,d.y0-1,cz,LF.floor());}}
 for(const d of S.doors||[]){
  const half=(d.w-1)/2;for(const sd of [-1,1])for(let k=1;k<=(d.fl??d.flank??3);k++){const o=sd*(half+k),cx=d.ax==='x'?Math.round(d.c[0]+o):d.c[0],cz=d.ax==='z'?Math.round(d.c[1]+o):d.c[1];if(LF.top(cx,cz)<d.y0+d.h)for(let y=0;y<d.y0+d.h;y++)gset(cx,y,cz,y<d.y0?LF.base():LF.wall());}}
};
// --- dynamic collision boxes (moving platforms, crumbling tiles) ---
LF.dynHit=(o,w,h)=>{for(const b of G.dyn||[])if(!b.off&&o.x+w>b.x0&&o.x-w<b.x1&&o.z+w>b.z0&&o.z-w<b.z1&&o.y<b.y1-.001&&o.y+h>b.y0)return b;return null;};
LF.dynTop=(o,w,h)=>{let t=-1e9;for(const b of G.dyn||[])if(!b.off&&o.x+w>b.x0&&o.x-w<b.x1&&o.z+w>b.z0&&o.z-w<b.z1&&o.y<b.y1&&o.y+h>b.y0)t=Math.max(t,b.y1);return t;};
// --- spawn entities (after newGame) ---
LF.spawn=()=>{G.dyn=[];const S=LF.spec;G.lf=null;if(!S)return;const th=LF.th(),A=I=>{G.insts.push(I);return I;};
 const L=G.lf={doors:[],levers:[],plates:[],mazes:[],plats:[],crumbs:[],pads:[],lockins:[],cracks:[],items:[],cages:[],quests:[],inv:{seal:0,dkey:0,gkey:0,parcel:0,beacon:0},secrets:0,secretN:(S.cracks||[]).filter(k=>!k.melt).length,seqs:{},msgT:0,ticks:[]};
 for(const d of S.doors||[]){const [x,z]=LF.c2w(...d.c),y=d.y0*BS,cx=d.ax==='x'?x+((d.w%2)?0:BS/2):x,cz=d.ax==='z'?z+((d.w%2)?0:BS/2):z,id={key:'door_key_'+th,gate:'door_gate_'+th,seal:'runeseal',sun:'sungate',great:th==='crystal'?'greatdoor':'vaultdoor',thorn:'thornwall',frost:'frostgate'}[d.kind];
  const I=A(mkInst(id,cx,y,cz,(d.ax==='x'?0:PI/2)+(d.flip===false?0:PI),'Idle',{s:d.kind==='seal'?d.w/3:1,open:0,seals:0,rise:d.closed===false?0:1,lk1:0,lk2:0}));
  const o={...d,x:cx,z:cz,y,I,state:d.closed===false?'open':'closed',t:0};L.doors.push(o);
  if(d.guards){o.gl=[];for(const [t,gx,gz] of d.guards){const [wx,wz]=LF.c2w(gx,gz),e=spawnEnemy(t,wx,wz);o.gl.push(e);}}}
 for(const m of S.mazes||[]){const mz={...m,s:0,anim:[],pend:[]};L.mazes.push(mz);m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i],cx=m.x0+i,cz=m.z0+j;if(ch==='P')S.plates=(S.plates||[]).concat([{c:[cx,cz],mode:'maze',maze:m.id}]);if(ch==='K')(S.chests=S.chests||[]).push({c:[cx,cz],tier:'rare',item:'dkey'});}});}
 for(const l of S.levers||[]){const [x,z]=LF.c2w(...l.c);L.levers.push({...l,x,z,y:LF.top(...l.c)*BS,I:A(mkInst('lever',x,LF.top(...l.c)*BS,z,l.ry||0,'Idle',{pull:0})),on:false});}
 for(const pl of S.plates||[]){const [x,z]=LF.c2w(...pl.c),y=LF.top(...pl.c)*BS;L.plates.push({...pl,x,z,y,I:A(mkInst('plate',x,y,z,0,'Idle',{press:0})),down:false,t:0});}
 for(const pl of S.plats||[]){const I=A(mkInst('mplat_'+th,0,0,0,pl.ry||0,'Idle'));const bx={x0:0,x1:0,y0:0,y1:0,z0:0,z1:0,plat:1};G.dyn.push(bx);L.plats.push({...pl,I,box:bx,t:pl.ph||0,px:0,py:0,pz:0});}
 for(const c of S.crumbs||[]){for(const [cx,cz] of c.cells){const x=cx*BS,z=cz*BS,y=c.y*BS,I=A(mkInst('crumb_'+th,x+3,y-6,z+3,0,'Idle'));const b={x0:x,x1:x+BS,y0:y-6,y1:y,z0:z,z1:z+BS,crumb:1};G.dyn.push(b);L.crumbs.push({x:x+3,z:z+3,y,I,b,st:'idle',t:0});}}
 for(const pd of S.pads||[]){const [x,z]=LF.c2w(...pd.c),y=LF.top(...pd.c)*BS;L.pads.push({...pd,x,z,y,I:A(mkInst('pad_'+th,x,y,z,0,'Idle',{launch:0})),cd:0});}
 L.beacons=[];for(const b of S.beacons||[]){const [x,z]=LF.c2w(...b),y=LF.top(...b)*BS;L.beacons.push({x,z,y,I:A(mkInst('beacon',x,y,z,0,'Idle',{lit:0,s:.8})),lit:false});}
 for(const li of S.lockins||[]){const [x,z]=LF.c2w(...li.c);L.lockins.push({...li,x,z,R:li.R*BS,state:'idle',wave:-1,list:[],t:0});}
 L.hearts=[];for(const h of S.hearts||[]){const [x,z]=LF.c2w(...h.c),y=LF.top(...h.c)*BS;L.hearts.push({x,z,y,I:A(mkInst('heartpod',x,y,z,0,'Idle',{s:1,hit:0})),hp:3,dead:false});}
 for(const k of S.cracks||[]){const pts=k.cells.map(([a,b])=>LF.c2w(a,b));L.cracks.push({...k,x:pts.reduce((s,q)=>s+q[0],0)/pts.length,z:pts.reduce((s,q)=>s+q[1],0)/pts.length,y:k.y*BS,by:k.y,broken:false});}
 for(const it of S.items||[])LF.addItem(it.kind,...LF.c2w(...it.c),it.y!=null?it.y*BS:null,it);
 for(const c of S.chests||[]){const [x,z]=LF.c2w(...c.c),y=LF.top(...c.c)*BS,id=c.tier==='common'?'chest':c.tier==='rare'?'chest_rare':c.tier==='epic'?'chest_epic_'+(c.hide||'sand'):'chest_boss';
  const I=A(mkInst(id,x,y,z,c.ry??0,'Still',{s:.75,open:0}));G.chests.push({x,z,y,I,open:false,tier:c.tier,hide:c.hide,bp:c.bp,lfItem:c.item});}
 for(const c of S.cps||[]){if(THEME==='frost'){const [bx,bz]=LF.c2w(c[0]-1.4,c[1]),by=groundAt(bx,bz,LH*BS);if(by>0){A(mkInst('brazier',bx,by,bz,0,'Still'));G.warm.push([bx,bz,by]);}}const [x,z]=LF.c2w(...c),y=LF.top(...c)*BS;const I=A(mkInst('flag',x+8,LF.top(Math.floor((x+8)/BS),c[1])*BS,z,0,'Still',{s:.8}));G.cps.push({x,z,y,on:false,I});}
 for(const c of S.cages||[]){const [x,z]=LF.c2w(...c.c),y=LF.top(...c.c)*BS;L.cages.push({...c,x,z,y,I:A(mkInst('cage',x,y,z,c.ry||0,'Idle')),N:A(mkInst('v_'+c.npc,x,y+.5,z,(c.ry||0),'Idle',{s:.6})),hits:0,open:false});}
 for(const n of S.npcs||[]){const [x,z]=LF.c2w(...n.c),I=A(mkInst('v_'+n.id,x,LF.top(...n.c)*BS,z,n.ry||0,'Idle',{s:.6}));G.npcs.push({id:n.id,I,x,z,ry0:n.ry||0});}
 for(const [t,cx,cz] of S.foes||[]){const [x,z]=LF.c2w(cx,cz);if(groundAt(x,z,LH*BS)>0)spawnEnemy(t,x,z);}
 for(const q of S.quests||[])L.quests.push({...q,have:0,state:(SAVE.qdone||[]).includes(q.id)?'claimed':'offer'});
 insts=G.insts;LF.trk(true);
};
LF.addItem=(kind,x,z,y,o={})=>{const L=G.lf,yy=y??groundAt(x,z,LH*BS);const I=mkInst(kind,x,yy+7,z,0,'Spin',{s:kind==='gkey'?.8:.9});G.insts.push(I);L.items.push({kind,x,z,y:yy,I,qid:o.qid,got:false});insts=G.insts;};
// --- helpers ---
LF.say=(t,s=2.2)=>toast(t,s);
LF.door=id=>G.lf.doors.find(d=>d.id===id);
LF.openDoor=(d,quiet)=>{if(!d||d.state==='open'||d.state==='opening')return;d.state='opening';d.t=0;if(!quiet&&SND)SND.play('door',1,d.kind==='frost'?'ice':d.kind==='thorn'?'plant':G.lvl===3?'wood':'stone');if(!quiet){shake(d.kind==='sun'||d.kind==='great'?1.2:.4);}
 if(d.kind==='key'){tone(880,0,.12,'square',.04);tone(1320,.15,.2,'square',.04);sfx('thud');}else if(d.kind==='gate'){tone(140,0,.9,'sawtooth',.03,.6);}else if(d.kind==='seal'){tone(1200,0,.3,'triangle',.05,2.5);}};
LF.closeDoor=d=>{if(!d||d.state==='closed'||d.state==='closing')return;d.state='closing';d.t=0;tone(180,0,.35,'square',.04,.4);};
LF.toggleMaze=(m)=>{LF.dirty=1;m.s^=1;sfx('rumble');shake(.5);LF.say(m.s?'The maze walls shift!':'The walls shift back!',1.4);const th=LF.th();
 m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch!=='A'&&ch!=='B')continue;const up=(ch==='A')!==(m.s===1),cx=m.x0+i,cz=m.z0+j;
  const I=mkInst('mwall_'+th,cx*BS,m.y*BS,cz*BS,0,'Idle');G.insts.push(I);m.anim.push({I,cx,cz,up,t:0});if(!up)for(let y=m.y;y<m.y+LF.mzh(m,i,j);y++)gset(cx,y,cz,0);}});
 rebuildAt(m.x0,m.z0,m.x0+m.rows[0].length,m.z0+m.rows.length);insts=G.insts;};
LF.unstick=()=>{const p=G.p;if(!hits(p,2.3,10))return;for(let r=1;r<=3;r++)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const ox=p.x,oz=p.z;p.x+=dx*r*BS;p.z+=dz*r*BS;if(!hits(p,2.3,10))return;p.x=ox;p.z=oz;}};
LF.giveBP=()=>{const pool=(LF.BP[G.lvl]||[]).filter(b=>{const own=b[0]==='arm'?SAVE.arm[b[1]].includes(b[2]):SAVE.wep.includes(b[1]);const k=b.join('|');return !own&&!(SAVE.bp||[]).includes(k)&&!(SAVE.forge||[]).some(f=>f.k===k);});
 if(!pool.length){for(let k=0;k<10;k++){addPk('gem',G.p.x,G.p.y+8,G.p.z);const q=G.pk[G.pk.length-1],an=Math.random()*6.283;q.vx=Math.cos(an)*20;q.vz=Math.sin(an)*20;q.vy=50;}LF.say('No new blueprints left here: a bag of gems instead!',2.4);return;}
 const b=pool[Math.floor(Math.random()*pool.length)];(SAVE.bp=SAVE.bp||[]).push(b.join('|'));saveGear();LF.say('Blueprint found: '+LF.bpName(b.join('|'))+'! Any village smith can forge it.',3.2);tone(660,0,.15,'triangle',.05);tone(990,.12,.3,'triangle',.05);burst(G.p.x,G.p.y+10,G.p.z,[.35,.65,1],24,50,1.4,20);LF.trk(true);};
LF.bpName=k=>{const b=k.split('|');return b[0]==='arm'?(ARMOR[b[2]].n+' '+SLOTN[b[1]]):(WPN.find(w=>w.id===b[1])||{n:b[1]}).n;};
LF.dropGems=()=>{const p=G.p,n=Math.min(G.gems,Math.max(G.gems>0?3:0,Math.floor(G.gems*.3)),25);if(!n)return;G.gems-=n;hudGems();for(let k=0;k<n;k++){addPk('gem',p.x,p.y+8,p.z);const q=G.pk[G.pk.length-1],an=k/n*6.283;q.vx=Math.cos(an)*24;q.vz=Math.sin(an)*24;q.vy=55+Math.random()*20;q.keep=1;}LF.say('You dropped '+n+' gems where you fell. Go grab them!',3);};
LF.onRespawn=()=>{const L=G.lf;if(!L)return;for(const li of L.lockins)if(li.state==='fight'){for(const e of li.list)if(!e.dead){e.dead=true;G.insts=G.insts.filter(I=>I!==e.I);}li.list=[];li.state='idle';li.wave=-1;for(const id of li.doors)LF.openDoor(LF.door(id),true);}insts=G.insts;LF.trk(true);};
LF.onKill=e=>{const L=G.lf;if(!L)return;for(const q of L.quests)if(q.type==='hunt'&&q.state==='active'&&e===q.target){q.have=1;LF.say('Target down! Return to '+NPC[q.giver].n+'.',2.6);LF.trk(true);}};
// --- per-frame, before the player moves: platforms carry the player ---
LF.pre=d=>{const L=G.lf;if(!L)return;const p=G.p;
 for(const pl of L.plats){pl.t+=d;const k=(1-Math.cos(pl.t/pl.T*6.283))/2,[ax,az,ay]=pl.a,[bx,bz,by]=pl.b,x=(ax+(bx-ax)*k)*BS+BS/2,z=(az+(bz-az)*k)*BS+BS/2,y=(ay+(by-ay)*k)*BS;
  const dx=x-pl.px,dy=y-pl.py,dz=z-pl.pz;if(p.onDyn===pl.box&&pl.px){p.x+=dx;p.y+=dy;p.z+=dz;}pl.px=x;pl.py=y;pl.pz=z;const hw=pl.hw||9,hl=pl.hl||(th2=>12)();Object.assign(pl.box,{x0:x-hw,x1:x+hw,z0:z-hl,z1:z+hl,y0:y-3,y1:y+1});Object.assign(pl.I,{x,y,z});}
 if(L.fly){const f=L.fly;f.t+=d;const q=Math.min(1,f.t/f.T),x=f.x0+(f.x1-f.x0)*q,z=f.z0+(f.z1-f.z0)*q,y=f.y0+(f.y1-f.y0)*q+Math.sin(q*PI)*f.hgt;Object.assign(p,{x,y,z,vx:0,vz:0,vy:0});p.inv=Math.max(p.inv,.1);
  if(G.pt.length<220)G.pt.push({x,y:y+2,z,vx:0,vy:0,vz:0,life:.4,max:.4,c:LF.th()==='dunes'?[.95,.8,.5]:[.6,.9,1],s:1.4,g:0});if(q>=1){L.fly=null;p.vy=-10;}}};
// --- per-frame, after the world step ---
LF.post=d=>{const L=G.lf;if(!L||G.state!=='play')return;const p=G.p,th=LF.th();let prompt=null,act=null;
 // which dynamic box are we standing on?
 p.onDyn=null;if(p.ground)for(const b of G.dyn)if(!b.off&&p.x+2.3>b.x0&&p.x-2.3<b.x1&&p.z+2.3>b.z0&&p.z-2.3<b.z1&&Math.abs(p.y-b.y1)<.6){p.onDyn=b;break;}
 // attacks (melee swing start or arrows) that can hit levers, cracks and cage locks
 const hitsAt=[];if(p.atk&&p.atk!==LF.lastAtk){LF.lastAtk=p.atk;hitsAt.push([p.x+Math.sin(p.ry)*8,p.z+Math.cos(p.ry)*8,12]);}if(!p.atk)LF.lastAtk=null;for(const a of G.ar||[])hitsAt.push([a.x,a.z,6,a]);
 const struck=(x,z,y)=>{if(p.atk&&LF.lastAtk===p.atk&&!p.atk._lf&&Math.hypot(p.x-x,p.z-z)<11&&Math.abs(p.y-y)<16){p.atk._lf=1;return true;}for(const h of hitsAt)if(Math.hypot(h[0]-x,h[1]-z)<h[2]&&Math.abs(p.y-y)<16){if(h[3])h[3].life=0;return true;}return false;};
 // doors
 for(const dd of L.doors){const dist=Math.hypot(p.x-dd.x,p.z-dd.z);
  if(dd.state==='opening'){dd.t+=d;const T=dd.kind==='sun'||dd.kind==='great'||dd.kind==='thorn'||dd.kind==='frost'?3:dd.kind==='seal'?.6:1.8;if(dd.kind==='frost'&&G.pt.length<225&&Math.random()<d*40)G.pt.push({x:dd.x+(Math.random()-.5)*dd.w*BS*1.2,y:dd.y+Math.random()*30,z:dd.z+(Math.random()-.5)*6,vx:0,vy:-30,vz:0,life:.6,max:.6,c:[.6,.85,1],s:1,g:120});if(dd.kind==='seal'){dd.I.rise=Math.max(0,1-dd.t/T);if(dd.t<.05){for(let k=0;k<30;k++){const an=Math.random()*6.283;G.pt.push({x:dd.x+(Math.random()-.5)*dd.w*BS,y:dd.y+Math.random()*18,z:dd.z,vx:Math.cos(an)*60,vy:30+Math.random()*40,vz:Math.sin(an)*60,life:.8,max:.8,c:Math.random()<.5?[1,.42,.85]:[1,1,1],s:1.5,g:80});}}}
   else dd.I.open=Math.min(1,dd.t/T);if((dd.kind==='sun'||dd.kind==='great'||dd.kind==='gate'||dd.kind==='thorn')&&Math.random()<d*20)burst(dd.x+(Math.random()-.5)*dd.w*BS,dd.y+1,dd.z,dd.kind==='thorn'?[.45,.35,.2]:th==='dunes'?[.95,.8,.5]:[.7,.7,.9],2,30,1.3,40);if(dd.kind==='sun'||dd.kind==='great'||dd.kind==='thorn'||dd.kind==='frost')shake(.15);
   if(dd.t>=T){dd.state='open';LF.stampDoor(dd,false);if(dd.kind==='seal')dd.I.s=0;if(dd.onOpen)dd.onOpen();}}
  else if(dd.state==='closing'){dd.t+=d;dd.I.rise=Math.min(1,dd.t/.35);dd.I.open=0;if(dd.t>=.35){dd.state='closed';LF.stampDoor(dd,true);LF.unstick();shake(.6);burst(dd.x,dd.y+2,dd.z,[1,.42,.85],18,50,1.4,40);}}
  else if(dd.state==='closed'){
   if(dd.kind==='key'&&dist<16){const ck=L.inv.dkey<=0&&G.lvl===6&&G.keys>0;/* older saves hold a chest key instead of the door key */if(L.inv.dkey>0||ck){prompt='Unlock the door';if(IN.talkP){act=()=>{if(ck){G.keys--;hudKeys();}else L.inv.dkey--;LF.openDoor(dd);LF.trk(true);};}}else if(!dd.hint&&dist<12){dd.hint=1;LF.say('Locked. Find a door key somewhere in this area.',2.2);}}
   if(dd.kind==='seal'&&dd.gl&&dd.gl.every(e=>e.dead)){LF.openDoor(dd);LF.say('The monster seal shatters!',1.6);}
   if(dd.openAt&&G.time>=dd.openAt){dd.openAt=0;LF.openDoor(dd);}
   if(dd.kind==='sun'&&dist<26){if(L.inv.seal>(dd.I.seals||0)){dd.sealT=(dd.sealT||0)+d;if(dd.sealT>.7){dd.sealT=0;dd.I.seals=(dd.I.seals||0)+1;tone(500+dd.I.seals*160,0,.4,'triangle',.05,1.5);shake(.5);burst(dd.x+[-9,0,9][dd.I.seals-1],dd.y+26,dd.z+3,[1,.85,.3],20,40,1.3,0);if(dd.I.seals>=3){LF.say('The Sun Gate awakens!',2.4);dd.openAt=G.time+.9;}}}
    else if(!dd.hint&&L.inv.seal<3){dd.hint=1;LF.say('The Sun Gate needs three sun seals ('+L.inv.seal+'/3). They lie in the west, east and south-east wings.',3.4);}}
   if(dd.kind==='great'&&dist<24){dd.I.lk1=L.levers.some(l=>l.great===1&&l.on)?1:0;dd.I.lk2=L.levers.some(l=>l.great===2&&l.on)?1:0;const nk=dd.key!==false,ok=(!nk||L.inv.gkey>0)&&dd.I.lk1&&dd.I.lk2;if(ok){prompt=nk?'Unlock the Great Door':'Open the Vault Door';if(IN.talkP)act=()=>{if(nk)L.inv.gkey--;LF.openDoor(dd);LF.say(nk?'The Great Crystal Door opens!':'Gears grind... the Vault Door swings open!',2.4);};}
    else if(!dd.hint||(G.time-dd.hint>8)){dd.hint=G.time;LF.say(nk?'Great Door: '+(L.inv.gkey?'great key ✓':'needs the great key')+' · levers '+(dd.I.lk1+dd.I.lk2)+'/2':'Vault Door: pull both vault levers ('+(dd.I.lk1+dd.I.lk2)+'/2). One lies in the lower galleries, one up in the pump works.',3);}}
   if(dd.kind==='frost'&&dist<34){const lit=L.beacons.filter(b=>b.lit).length;dd.I.lit=lit;if(lit>=L.beacons.length&&L.beacons.length){LF.openDoor(dd);LF.say('The beacons blaze! The Frost Gate melts away!',2.6);}else if(!dd.hint||(G.time-dd.hint>9)){dd.hint=G.time;LF.say('The Frost Gate is sealed in glacier ice. Light all three old beacons ('+lit+'/'+L.beacons.length+'): west of the frozen lake, behind the light puzzle in the ice cave, and on the tower of Frosthold.',3.6);}}
   if(dd.kind==='thorn'&&dist<34){const left=L.hearts.filter(h=>!h.dead).length;dd.I.hearts=L.hearts.length-left;if(!left){LF.openDoor(dd);LF.say('The great bramble wall withers away!',2.6);}else if(!dd.hint||(G.time-dd.hint>9)){dd.hint=G.time;LF.say('The bramble wall is fed by thorn hearts. Destroy all three ('+(L.hearts.length-left)+'/3)!',3);}}}}
 // timed gates close again
 for(const dd of L.doors)if(dd.timer>0){dd.timer-=d;if(Math.floor(dd.timer*2)!==Math.floor((dd.timer+d)*2))tone(dd.timer<2?1200:900,0,.05,'square',.03);if(dd.timer<=0){dd.timer=0;if(dd.state==='open'){const T2=dd.cells.some(([cx,cz])=>Math.floor(p.x/BS)===cx&&Math.floor(p.z/BS)===cz);if(T2)dd.timer=.3;else{dd.state='closing2';dd.t=0;}}}}
 for(const dd of L.doors)if(dd.state==='closing2'){dd.t+=d;dd.I.open=Math.max(0,1-dd.t/.6);if(dd.t>=.6){dd.state='closed';LF.stampDoor(dd,true);LF.unstick();shake(.4);sfx('thud');}}
 // summit beacons: strike one (or press E) to light it
 for(const b of L.beacons||[]){b.I.lit+=((b.lit?1:0)-b.I.lit)*Math.min(1,d*3);if(b.lit)continue;const dist=Math.hypot(p.x-b.x,p.z-b.z),light=()=>{b.lit=true;L.inv.beacon=L.beacons.filter(q=>q.lit).length;sfx('fanfare');shake(.6);burst(b.x,b.y+22,b.z,[1,.6,.2],40,70,1.8,20);G.fxs.push({id:'ring',x:b.x,y:b.y+.5,z:b.z,ry:0,t:0,life:.6,s:1,grow:2.5});LF.say('Beacon lit! ('+L.inv.beacon+'/'+L.beacons.length+') Its fire warms you, too.',2.6);LF.trk(true);};
  if(dist<15&&Math.abs(p.y-b.y)<12){prompt='Light the beacon';if(IN.talkP)act=light;}if(struck(b.x,b.z,b.y))light();}
 // levers
 for(const l of L.levers){const dist=Math.hypot(p.x-l.x,p.z-l.z);l.I.pull+=((l.on?1:0)-l.I.pull)*Math.min(1,d*10);if(l.on&&!l.toggle)continue;
  const go=()=>{l.on=!l.on;tone(300,0,.12,'square',.04);tone(200,.1,.15,'square',.04);burst(l.x,l.y+10,l.z,[1,.85,.4],8,25,1.1);
   if(l.maze){const m=L.mazes.find(q=>q.id===l.maze);if(m)LF.toggleMaze(m);}for(const id of l.link||[]){const dd=LF.door(id);if(dd){LF.openDoor(dd);LF.say('A gate grinds open somewhere!',1.6);}}if(l.great)LF.say('A crystal lock on the Great Door lights up!',2);};
  if(dist<13&&Math.abs(p.y-l.y)<10){prompt=l.on?'Pull the lever back':'Pull the lever';if(IN.talkP)act=go;}if(struck(l.x,l.z,l.y))go();}
 // pressure plates
 for(const pl of L.plates){const on=p.ground&&Math.abs(p.x-pl.x)<6&&Math.abs(p.z-pl.z)<6&&Math.abs(p.y-pl.y)<3;pl.I.press+=((on||pl.lock?1:0)-pl.I.press)*Math.min(1,d*14);
  if(on&&!pl.down){pl.down=true;tone(260,0,.1,'square',.04);
   if(pl.mode==='maze'){const m=L.mazes.find(q=>q.id===pl.maze);if(m)LF.toggleMaze(m);}
   else if(pl.mode==='timed'){for(const id of pl.link){const dd=LF.door(id);if(dd&&dd.state!=='open'){LF.openDoor(dd);dd.timer=pl.dur;LF.say('Quick! The gate closes in '+pl.dur+' seconds!',2);}else if(dd)dd.timer=pl.dur;}}
   else if(pl.mode==='seq'&&!pl.lock){const sq=L.seqs[pl.group]=L.seqs[pl.group]||{prog:0,demo:0};const order=L.plates.filter(q=>q.group===pl.group).sort((a,b)=>a.seq-b.seq);
    if(order[sq.prog]===pl){sq.prog++;pl.lock=1;burst(pl.x,pl.y+3,pl.z,[1,.85,.3],10,30,1.2);tone(400+sq.prog*120,0,.2,'triangle',.05);if(sq.prog>=order.length){sq.solved=1;LF.say('The glyphs blaze! The way is open.',2);for(const id of pl.link||order[0].link||[])LF.openDoor(LF.door(id));}}
    else{sq.prog=0;for(const q of order)q.lock=0;tone(120,0,.4,'sawtooth',.05);shake(.3);LF.say('Wrong order! Watch the glyphs light up.',1.8);sq.demo=1.5;}}}
  if(!on)pl.down=false;}
 // sequence demos: plates flash in order until solved
 for(const g in L.seqs){}
 for(const pl of L.plates)if(pl.mode==='seq'){const sq=L.seqs[pl.group]=L.seqs[pl.group]||{prog:0,demo:2};if(sq.solved)continue;const order=L.plates.filter(q=>q.group===pl.group).sort((a,b)=>a.seq-b.seq);if(pl!==order[0])continue;const nearAny=order.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<60);if(!nearAny)continue;
  sq.demo-=d;if(sq.demo<=0&&sq.prog===0){sq.demo=7;sq.show=0;}if(sq.show!=null&&sq.prog===0){sq.show+=d;const k=Math.floor(sq.show/.7);if(k<order.length&&sq.show-k*.7<d*1.5){const q=order[k];burst(q.x,q.y+4,q.z,[1,.85,.3],14,35,1.3,0);G.fxs.push({id:'ring',x:q.x,y:q.y+.5,z:q.z,ry:0,t:0,life:.45,s:.6,grow:1.6});tone(400+(k+1)*120,0,.18,'triangle',.04);}if(k>=order.length)sq.show=null;}}
 // maze wall animations
 for(const m of L.mazes){let done=true,rebuild=false;for(const a of m.anim){a.t+=d;const k=Math.min(1,a.t/.6);a.I.y=m.y*BS+(a.up?-18*(1-k):-18*k)+(k<1?Math.sin(a.t*60)*.3:0);if(k<1){done=false;if(Math.random()<d*6)burst(a.cx*BS+3,m.y*BS+1,a.cz*BS+3,th==='dunes'?[.95,.8,.5]:[.7,.7,.9],1,20,1.2,40);}else if(!a.fin){a.fin=1;if(a.up){for(let y=m.y;y<m.y+LF.mzh(m,a.cx-m.x0,a.cz-m.z0);y++)gset(a.cx,y,a.cz,31);rebuild=true;}}}
  if(rebuild){rebuildAt(m.x0,m.z0,m.x0+m.rows[0].length,m.z0+m.rows.length);LF.unstick();}if(done&&m.anim.length){for(const a of m.anim)G.insts=G.insts.filter(I=>I!==a.I);m.anim=[];insts=G.insts;}}
 // crumbling floors
 for(const c of L.crumbs){if(c.st==='idle'&&p.onDyn===c.b){c.st='shake';c.t=0;c.I.fallT=0;tone(150,0,.3,'sawtooth',.03);}
  if(c.st==='shake'){c.t+=d;c.I.shk=Math.min(1,c.t/.55);c.I.x=c.x+Math.sin(c.t*70)*.3;if(Math.random()<d*12)burst(c.x,c.y-1,c.z,th==='dunes'?[.95,.8,.5]:[.7,.7,.9],1,10,1,60);if(c.t>.55){c.st='fall';c.t=0;c.b.off=true;c.vy=0;}}
  else if(c.st==='fall'){c.t+=d;c.I.fallT=c.t;c.vy-=170*d;c.I.y+=c.vy*d;c.I.x=c.x;if(c.t>3.2){c.st='idle';c.b.off=false;c.I.y=c.y-6;c.I.s=0;c.I.shk=0;c.I.fallT=0;}}
  else if(c.st==='idle'&&c.I.s<1){c.I.s=Math.min(1,c.I.s+d*3);}}
 // launch pads
 for(const pd of L.pads){pd.cd-=d;pd.I.launch=Math.max(0,(pd.I.launch||0)-d*3);if(!L.fly&&pd.cd<=0&&p.ground&&Math.hypot(p.x-pd.x,p.z-pd.z)<6&&Math.abs(p.y-pd.y)<4){pd.cd=1.2;pd.I.launch=1;burst(pd.x,pd.y+8,pd.z,th==='mine'?[.95,.95,1]:th==='crystal'?[.55,.9,1]:th==='thorn'?[1,.6,.85]:[.45,.75,1],22,60,1.4,90);const [tx,tz]=LF.c2w(pd.to[0],pd.to[1]),ty=pd.to[2]*BS;L.fly={x0:p.x,y0:p.y,z0:p.z,x1:tx,y1:ty,z1:tz,T:pd.T||1.1,hgt:pd.hgt||22,t:0};p.ground=false;
  burst(pd.x,pd.y+4,pd.z,th==='dunes'?[.95,.8,.5]:[.6,.9,1],30,90,1.8,20);G.fxs.push({id:'ring',x:pd.x,y:pd.y+.5,z:pd.z,ry:0,t:0,life:.5,s:.8,grow:2.4});tone(220,0,.5,'sawtooth',.04,3);shake(.5);if(!L.padTip){L.padTip=1;LF.say(th==='dunes'?'Whoosh! Sand geysers blast you up to high ledges.':'Boing! Crystal springs launch you up.',2.2);}}}
 // lock-in battles
 for(const li of L.lockins){if(li.state==='done')continue;const dist=Math.hypot(p.x-li.x,p.z-li.z);
  if(li.state==='idle'&&dist<li.R*.8){li.state='fight';li.wave=-1;li.t=1.2;for(const id of li.doors)LF.closeDoor(LF.door(id));LF.say(li.title||'Ambush! The doors slam shut!',2);sfx('roar');MUS.layer=2;}
  if(li.state==='fight'){if(li.list.every(e=>e.dead)){li.t-=d;if(li.t<=0){li.wave++;if(li.wave>=li.waves.length){li.state='done';for(const id of li.doors)LF.openDoor(LF.door(id));LF.say('Battle won! The seals shatter.',2.2);MUS.layer=1;tone(523,0,.15,'triangle',.05);tone(784,.12,.2,'triangle',.05);tone(1046,.25,.4,'triangle',.05);
     if(li.reward){const [x,z]=[li.x,li.z],y=groundAt(x,z,LH*BS),id=li.reward==='rare'?'chest_rare':li.reward==='epic'?'chest_epic_'+({dunes:'sand',crystal:'crystal',mine:'mush',thorn:'moss',frost:'frost'}[th]):'chest';const I=mkInst(id,x,y+60,z,0,'Still',{s:.75,open:0});G.insts.push(I);insts=G.insts;const c={x,z,y,I,open:false,tier:li.reward,hide:'sand',bp:li.bp,lfItem:li.item,key:li.key};G.chests.push(c);L.drops=(L.drops||[]).concat([{I,y}]);}}
    else{const W=li.waves[li.wave];LF.say((li.wave===li.waves.length-1?'Final wave!':'Wave '+(li.wave+1)+'/'+li.waves.length),1.4);li.list=W.map((t,k)=>{const an=k/W.length*6.283+li.wave,r=li.R*.55,x=li.x+Math.cos(an)*r,z=li.z+Math.sin(an)*r;const e=spawnEnemy(t,x,z);if(li.elite&&li.wave===li.waves.length-1&&k===0){e.hp*=3;e.max=(e.max||e.hp);e.I.s*=1.35;e.I.tint=[1,.85,.3,.22];}
     burst(x,e.y+3,z,th==='dunes'?[.95,.8,.5]:[.7,.6,1],22,60,1.6,60);G.fxs.push({id:'ring',x,y:e.y+.5,z,ry:0,t:0,life:.4,s:.6,grow:2});return e;});tone(200,0,.3,'sawtooth',.04,.5);li.t=1.4;}}}}}
 for(const dr of L.drops||[]){if(dr.I.y>dr.y){dr.I.y=Math.max(dr.y,dr.I.y-d*90);if(dr.I.y===dr.y){shake(.6);burst(dr.I.x,dr.y+2,dr.I.z,[1,.85,.4],20,50,1.4,40);}}}
 // secret cracks
 for(const k of L.cracks){if(k.mt!=null)LF.meltStep(k,d);if(k.broken)continue;{const dd=k.melt?Math.min(...k.cells.map(c=>{const [x,z]=LF.c2w(...c);return Math.hypot(p.x-x,p.z-z);})):99;if(k.melt&&dd<24&&Math.abs(p.y-k.y)<14&&!FR.hot()&&!(k.hintT>G.time)){k.hintT=G.time+9;LF.say('This ice can melt! Hit a brazier so your weapon burns, then hit the glowing cracks.',2.6);}}
  if((!k.melt||FR.hot())&&(k.go||k.cells.some(c=>struck(...LF.c2w(...c),k.y)))){k.broken=true;LF.dirty=1;if(k.melt)LF.meltGo(k);else{for(const [cx,cz] of k.cells)for(let y=k.by;y<k.by+3;y++)gset(cx,y,cz,0);rebuildAt(Math.min(...k.cells.map(c=>c[0])),Math.min(...k.cells.map(c=>c[1])),Math.max(...k.cells.map(c=>c[0])),Math.max(...k.cells.map(c=>c[1])));}
  if(!k.melt)for(let i=0;i<4;i++)burst(k.x,k.y+4+i*3,k.z,th==='dunes'?[.85,.65,.4]:[.5,.5,.7],16,60,1.8,90);shake(k.melt?.3:.8);sfx(k.melt?'melt':'thud');if(k.melt)LF.say(k.say||'The ice melts away!',2.4);else{L.secrets++;LF.say('A secret passage! ('+L.secrets+'/'+L.secretN+' secrets)',2.4);}tone(523,0,.15,'triangle',.05);tone(659,.12,.15,'triangle',.05);tone(784,.24,.3,'triangle',.05);LF.trk(true);}}
 // pickups
 for(const it of L.items){if(it.got)continue;if(Math.hypot(p.x-it.x,p.z-it.z)<8&&Math.abs(p.y-it.y)<14){it.got=true;G.insts=G.insts.filter(I=>I!==it.I);insts=G.insts;burst(it.x,it.y+8,it.z,it.kind==='seal'?[1,.85,.3]:it.kind==='gkey'?[.5,.9,1]:[1,.9,.6],24,50,1.5,20);tone(660,0,.12,'triangle',.05);tone(880,.1,.12,'triangle',.05);tone(1320,.2,.3,'triangle',.05);
  if(it.kind==='seal'){L.inv.seal++;LF.say('Sun seal '+L.inv.seal+'/3! Bring them to the Sun Gate.',2.6);shake(.6);}
  else if(it.kind==='dkey'){L.inv.dkey++;LF.say('Door key! It opens one key door.',2);}
  else if(it.kind==='gkey'){L.inv.gkey++;LF.say('The Great Key! It opens the Great Crystal Door.',2.6);shake(.6);}
  else if(it.kind==='bp')LF.giveBP();
  else if(it.qid){const q=L.quests.find(q=>q.id===it.qid);if(q){q.have++;LF.say(q.item+' '+q.have+'/'+q.need+(q.have>=q.need?'! Return to '+NPC[q.giver].n+'.':''),2);}}
  LF.trk(true);}}
 // thorn hearts: three hits each
 for(const h of L.hearts){if(h.dead)continue;h.I.hit=Math.max(0,(h.I.hit||0)-d*4);const dist=Math.hypot(p.x-h.x,p.z-h.z);if(dist<16&&!h.hint){h.hint=1;LF.say('A thorn heart! Strike it to destroy it.',1.8);}
  if(struck(h.x,h.z,h.y)){h.hp--;h.I.hit=1;shake(.4);tone(300-h.hp*40,0,.15,'sawtooth',.05);burst(h.x,h.y+8,h.z,[1,.45,.65],14,40,1.3,40);
   if(h.hp<=0){h.dead=true;G.insts=G.insts.filter(I=>I!==h.I);insts=G.insts;for(let i=0;i<3;i++)burst(h.x,h.y+4+i*4,h.z,i%2?[1,.45,.65]:[.4,.7,.3],24,70,1.7,60);shake(1);sfx('roar');const n=L.hearts.filter(q=>q.dead).length;LF.say('Thorn heart destroyed! ('+n+'/'+L.hearts.length+')',2.4);LF.trk(true);}}}
 // cages (rescue): hit the lock three times
 for(const c of L.cages){if(c.open)continue;const dist=Math.hypot(p.x-c.x,p.z-c.z);if(dist<14&&!c.hint){c.hint=1;LF.say('Someone is locked in here! Strike the lock.',2);}
  if(struck(c.x,c.z,c.y)){c.hits++;c.I.hits=c.hits;c.I.hitT=performance.now()/1000;shake(.3);tone(700,0,.08,'square',.04);burst(c.x,c.y+8,c.z,[1,.7,.3],10,30,1.1);if(c.hits>=3){c.open=true;G.insts=G.insts.filter(I=>I!==c.I&&I!==c.N);insts=G.insts;burst(c.x,c.y+10,c.z,[1,1,1],30,60,1.6);const q=L.quests.find(q=>q.id===c.quest);if(q){q.have=1;if(q.state==='offer')q.state='active';}LF.say(NPC[c.npc].n+' is free! "Thank you! I\'ll run home!"',3);
   const tw=S2=>S2;const [tx,tz]=LF.c2w(...(c.home||[31,13]));G.npcs.push({id:c.npc,I:(()=>{const I=mkInst('v_'+c.npc,tx,groundAt(tx,tz,LH*BS),tz,0,'Idle',{s:.6});G.insts.push(I);insts=G.insts;return I;})(),x:tx,z:tz,ry0:0});LF.trk(true);}}}
 // elite hunt targets glow and leave a trail
 for(const q of L.quests)if(q.type==='hunt'&&q.target&&!q.target.dead&&Math.random()<d*10)G.pt.push({x:q.target.x+(Math.random()-.5)*8,y:q.target.y+6,z:q.target.z+(Math.random()-.5)*8,vx:0,vy:14,vz:0,life:.6,max:.6,c:[1,.85,.3],s:1,g:0});
 if(G.fr){const q=FR.post(d,struck);if(q&&!prompt){prompt=q.t;if(IN.talkP)act=q.f;}}
 const pr=$('prompt');if(prompt&&!pr.classList.contains('on')){pr.innerHTML='<kbd>'+(G.pad?'Y':'E')+'</kbd> '+prompt;pr.classList.add('on');$('tk').hidden=false;}
 if(act){IN.talkP=false;act();}
 L.trkT=(L.trkT||0)-d;if(L.trkT<=0)LF.trk();};
// --- quests through villager dialogue ---
LF.qFor=id=>G.lf&&G.lf.quests.find(q=>q.giver===id||q.to===id);
LF.lines=id=>{if(id==='smith'&&G.lvl>0)return ['Got any blueprints, {h}? Hand them over, pay in gems, and I\'ll fire up the forge.','Forging takes a while: it\'s ready after you finish three more levels. Any village smith can hand it over.'];const q=LF.qFor(id);if(!q)return null;
 if(q.to===id){if(q.state==='active'&&G.lf.inv.parcel)return q.toLines;return null;}
 if(q.state==='offer')return q.offer;if(q.state==='active')return q.have>=q.need?q.done:q.mid;if(q.state==='claimed')return q.after;return null;};
LF.dlgEnd=id=>{if(id==='smith'){setTimeout(()=>LF.forge(true),60);return;}const L=G.lf,q=LF.qFor(id);if(!L||!q)return;
 if(q.to===id&&q.state==='active'&&L.inv.parcel){L.inv.parcel=0;q.have=1;LF.reward(q);return;}
 if(q.state==='offer'){q.state='active';LF.say('Quest: '+q.title,2.6);tone(523,0,.12,'triangle',.05);tone(659,.1,.2,'triangle',.05);
  if(q.type==='find')for(const c of q.spots)LF.addItem(q.model,...LF.c2w(...c),null,{qid:q.id});
  if(q.type==='hunt'){const [x,z]=LF.c2w(...q.at);const e=q.target=spawnEnemy(q.enemy,x,z);e.hp*=4;e.max=e.hp;e.I.s*=1.4;e.I.tint=[1,.85,.3,.25];e.elite=1;}
  if(q.type==='delivery'){L.inv.parcel=1;}
  if(q.type==='rescue'&&q.have>=1){}}
 else if(q.state==='active'&&q.have>=q.need&&q.type!=='delivery')LF.reward(q);
 LF.trk(true);};
LF.reward=q=>{q.state='claimed';(SAVE.qdone=SAVE.qdone||[]).push(q.id);saveGear();for(let k=0;k<(q.gems||30);k++){addPk('gem',G.p.x,G.p.y+8,G.p.z);const g=G.pk[G.pk.length-1],an=Math.random()*6.283;g.vx=Math.cos(an)*24;g.vz=Math.sin(an)*24;g.vy=55;}setTimeout(()=>LF.giveBP(),400);LF.say('Quest complete: '+q.title+'!',2.6);};
// --- objective tracker (pixel panel) ---
LF.trk=force=>{const L=G.lf;let el=$('lftrk');if(!el){el=document.createElement('div');el.id='lftrk';document.querySelector('.hud').appendChild(el);}
 if(!L||!G.lvl){el.style.display='none';return;}L.trkT=.3;const rows=[];
 if(G.lvl===6)rows.push(['✦','Summit beacons',(L.inv.beacon||0)+'/3',(L.inv.beacon||0)>=3]);
 if(G.lvl===5)rows.push(['☀','Sun seals',L.inv.seal+'/3',L.inv.seal>=3]);
 if(G.lvl===3)rows.push(['❦','Thorn hearts',L.hearts.filter(h=>h.dead).length+'/'+L.hearts.length,L.hearts.every(h=>h.dead)]);
 if(G.lvl===2)rows.push(['⚙','Vault levers',L.levers.filter(l=>l.great&&l.on).length+'/2',L.levers.filter(l=>l.great&&l.on).length>=2]);
 if(G.lvl===4){const dd=L.doors.find(d=>d.kind==='great');rows.push(['◆','Great key',L.inv.gkey?'✓':'—',!!L.inv.gkey]);rows.push(['⚙','Crystal levers',L.levers.filter(l=>l.great&&l.on).length+'/2',L.levers.filter(l=>l.great&&l.on).length>=2]);}
 if(L.inv.dkey)rows.push(['⚷','Door keys',''+L.inv.dkey,false]);
 const li=L.lockins.find(l=>l.state==='fight');if(li)rows.push(['⚔','Battle','wave '+Math.max(1,li.wave+1)+'/'+li.waves.length,false]);
 for(const q of L.quests)if(q.state==='active')rows.push(['!',q.short,q.type==='delivery'?(L.inv.parcel?'carry it':'✓'):q.have+'/'+q.need,q.have>=q.need]);
 if(L.secretN)rows.push(['?','Secrets',L.secrets+'/'+L.secretN,L.secrets>=L.secretN]);
 const html=rows.map(r=>`<div class="${r[3]?'ok':''}"><i>${r[0]}</i><span>${r[1]}</span><b>${r[2]}</b></div>`).join('');if(force||el.innerHTML!==html)el.innerHTML=html;el.style.display=rows.length&&G.state!=='start'?'':'none';};
// --- forge (any village smith) ---
LF.COST={arm:60,wep:90};
LF.forge=open=>{let el=$('lfforge');if(!el){el=document.createElement('div');el.id='lfforge';document.getElementById('stage').appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,act=b.dataset.a;
  if(act==='close'){LF.forge(false);return;}
  if(act==='forge'){const c=LF.COST[k.split('|')[0]];if((SAVE.bank||0)<c){LF.say('Not enough gems in your bank.',1.6);return;}SAVE.bank-=c;SAVE.bp=SAVE.bp.filter(x=>x!==k);(SAVE.forge=SAVE.forge||[]).push({k,at:(SAVE.wins||0)+3});saveGear();tone(200,0,.1,'square',.05);tone(300,.12,.1,'square',.05);tone(200,.24,.1,'square',.05);}
  if(act==='collect'){SAVE.forge=SAVE.forge.filter(f=>f.k!==k);const b2=k.split('|');grantGear(b2[0]==='arm'?['arm',b2[1],b2[2]]:['wep','weapon',b2[1]],true);saveGear();tone(523,0,.15,'triangle',.05);tone(784,.12,.2,'triangle',.05);tone(1046,.25,.4,'triangle',.05);}
  LF.forge(true);});}
 if(!open){el.classList.remove('on');if(G.state==='forge')G.state='play';return;}
 G.state='forge';const wins=SAVE.wins||0,bps=SAVE.bp||[],fg=SAVE.forge||[];
 const row=(k,right)=>{const b=k.split('|'),slot=b[0]==='arm'?SLOTN[b[1]]:'Weapon';return `<div class="fr"><span class="ic ${b[0]}"></span><div><b>${LF.bpName(k)}</b><small>${slot} blueprint</small></div>${right}</div>`;};
 el.innerHTML=`<div class="fp"><div class="fh"><h3>⚒ Smith's Forge</h3><span class="bank">💎 ${SAVE.bank||0} gems banked</span><button data-a="close">Done</button></div>
  <p class="fn">Hand in a blueprint and pay gems. Forging finishes after you complete 3 more levels. Any village smith can hand it to you.</p>
  <h4>Blueprints</h4>${bps.length?bps.map(k=>row(k,`<button data-a="forge" data-k="${k}">Forge · ${LF.COST[k.split('|')[0]]} 💎</button>`)).join(''):'<p class="fe">No blueprints yet. Find them in secret rooms and as quest rewards.</p>'}
  <h4>In the forge</h4>${fg.length?fg.map(f=>f.at<=wins?row(f.k,`<button class="ready" data-a="collect" data-k="${f.k}">Collect!</button>`):row(f.k,`<em>ready in ${f.at-wins} level${f.at-wins>1?'s':''}</em>`)).join(''):'<p class="fe">Nothing is being forged.</p>'}</div>`;
 el.classList.add('on');};
// --- blueprint pools (level-exclusive) ---
LF.BP={6:[['arm','helmet','rime'],['arm','chest','rime'],['arm','legs','rime'],['arm','boots','rime'],['wep','rimeblade']],2:[['arm','helmet','deepdelver'],['arm','chest','deepdelver'],['arm','legs','deepdelver'],['arm','boots','deepdelver'],['wep','glowpick']],3:[['arm','helmet','bramble'],['arm','chest','bramble'],['arm','legs','bramble'],['arm','boots','bramble'],['wep','bramblebow']],5:[['arm','helmet','sunscorch'],['arm','chest','sunscorch'],['arm','legs','sunscorch'],['arm','boots','sunscorch'],['wep','scim']],4:[['arm','helmet','prism'],['arm','chest','prism'],['arm','legs','prism'],['arm','boots','prism'],['wep','prismlance']]};
LF.prismBurst=()=>{const p=G.p;for(const e of G.en)if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<20&&Math.abs(e.y-p.y)<14)damage(e,1,(e.x-p.x)*2,(e.z-p.z)*2);for(let k=0;k<14;k++){const an=k/14*6.283;G.pt.push({x:p.x,y:p.y+4,z:p.z,vx:Math.cos(an)*90,vy:6,vz:Math.sin(an)*90,life:.3,max:.3,c:k%2?[.8,.65,1]:[.5,.95,1],s:1.4,g:0});}};

// ===== Glowroot Mine (World 2): the Vault Door needs two levers =====
LF.defs[2]=()=>({
 doors:[{id:'vault',kind:'great',key:false,c:[34,268],ax:'x',w:5,h:6,flank:4},
  {id:'m_key',kind:'key',c:[70,133],ax:'x',w:3,h:4},
  {id:'m_seal',kind:'seal',c:[58,92],ax:'z',w:3,h:4,guards:[['beetle',52,89],['bat',54,86],['beetle',50,92],['owl',53,94]]},
  {id:'p_in',kind:'seal',c:[84,262],ax:'x',w:3,h:4,closed:false,flip:false},{id:'p_out',kind:'seal',c:[84,242],ax:'x',w:3,h:4,closed:false,flip:false}],
 levers:[{c:[72,154],great:1,ry:PI},{c:[84,232],great:2}],
 mazes:[{id:'m1',x0:57,z0:99,y:7,rows:["#############..##########", "#P........K.#.....#P....#", "#...........#.....#.....#", "#..#############..####..#", "#..#...........#..#.....#", "#..#...........#..#.....#", "#..#..#######..#..#..####", "#.....#.....#..#..#.....#", "#.....#.....#..#..#.....#", "#..####..####..#..####..#", "#........#.....#.....#..#", "#........#.....#.....#..#", "#..#######..#..####..#..#", "#..#.....#..#.....#.....#", "#..#.....#..#.....#.....#", "####..#..#..##########AA#", "#.....#.....#.....#.....#", "#.....#.....#.....#.....#", "#..####..####..#..#..####", "#.....#..#.....#.....#..#", "#.....#..#.....#.....#..#", "#..#..####..##########..#", "#..#........#...........#", "#..#........#...........#", "#..###################..#", "#.....B.................#", "#.....B.................#", "#############..##########"]}],
 plats:[{a:[68,248,16-1/6],b:[68,255,16-1/6],T:6,hl:9},{a:[68,257,16-1/6],b:[68,264.5,16-1/6],T:5.4,ph:2.4,hl:9}],
 crumbs:[{y:16,cells:[[70,270],[71,271],[72,272],[73,272],[74,272],[75,272],[76,272],[77,272],[78,272],[79,272],[80,272],[81,271],[82,270]]}],
 pads:[{c:[58,226],to:[66,237,16],T:1.2,hgt:26}],
 lockins:[{id:'li_p',c:[84,252],R:6,doors:['p_in','p_out'],waves:[['beetle','bat','beetle'],['owl','beetle','bat','burr'],['beetle','beetle','owl','bat','burr']],reward:'rare',elite:true,title:'The Pump Room locks down! Three waves of mine critters!'}],
 rooms:[{x0:1,x1:5,z0:116,z1:122,y:6},{x0:40,x1:47,z0:232,z1:237,y:12}],
 cracks:[{auto:[[5,119],[10,124]],y:6},{auto:[[43,232],[43,226]],y:12}],
 chests:[{c:[3,119],tier:'rare',bp:true,ry:PI/2},{c:[44,235],tier:'rare',bp:true}],
 npcs:[{id:'dorn',c:[86,236],ry:-PI/2}],
 cps:[[56,90],[70,129],[72,148],[46,226],[66,238],[68,268],[84,264],[84,238]],
 foes:[['bat',70,138],['beetle',72,150],['owl',66,240],['bat',84,268],['beetle',70,216],['owl',58,214],['beetle',62,96]],
 quests:[{id:'m_hunt',giver:'gus',type:'hunt',title:'Hunt Old Sparkjaw',short:'Old Sparkjaw',need:1,gems:35,enemy:'beetle',at:[24,106],
   offer:['There\'s a spark beetle down by the underground lake that\'s been chewing through my rails, {h}.','Old Sparkjaw, we call him. Glows gold, bites hard. Squash him for me?'],
   mid:['Old Sparkjaw lurks by the underground lake. Look for the golden glow.'],done:['Ha! No more chewed rails. Here, take this.'],after:['The rails are safe again. Thanks, {h}!']},
  {id:'m_deliver',giver:'tamsin',to:'dorn',type:'delivery',title:'Oil for the pump works',short:'Lamp oil for Dorn',need:1,gems:30,
   offer:['Dorn runs the pumps up in the high works and his lamps are nearly dry.','Take him this crate of lamp oil? Ride the shaft up and follow the steam.'],
   mid:['Dorn is in the pump works, past the steam vent and the Pump Room, by the second vault lever.'],done:['Thank you!'],after:['Dorn says the pump works have never been brighter.'],
   toLines:['Lamp oil! You climbed all the way up here with that? You\'re a hero, {h}.','Here, I found this plan in an old locker. A smith could make something fine from it.']}]});
// ===== Thornwood Hollow (World 3): a ring around Mossjaw's island, three thorn hearts =====
LF.defs[3]=()=>({
 doors:[{id:'thorn',kind:'thorn',c:[30,166],ax:'x',w:5,h:6,flank:3,court:4,courtW:3},
  {id:'t_key',kind:'key',c:[15,245],ax:'x',w:3,h:4},
  {id:'t_seal',kind:'seal',c:[33,211],ax:'x',w:3,h:4,guards:[['owl',30,206],['slime',34,206],['burr',27,204],['slime',36,204]]},
  {id:'e_in',kind:'seal',c:[51,140],ax:'x',w:3,h:4,closed:false,flip:false},{id:'e_out',kind:'seal',c:[50,120],ax:'x',w:3,h:4,closed:false,flip:false}],
 hearts:[{c:[14,259]},{c:[52,273]},{c:[48,103]}],
 mazes:[{id:'m1',x0:2,z0:213,y:7,rows:["#############..##########", "#........#.....#.....#..#", "#........#.....#.....#..#", "#..####..#..####..#..#..#", "#..#P.#.....#.....#.....#", "#..#..#.....#.....#.....#", "#..#..#######..#..#######", "#.....#.....#..#........#", "#.....#.....#..#........#", "####..#..####..#######..#", "#.....#........#.....#..#", "#.....#........#.....#..#", "#..####..#######..#..#..#", "#..A..#.....#.....#.....#", "#..A..#.....#.....#.....#", "####..####..#..##########", "#P....#K....#.....#.....#", "#.....#.....#.....#.....#", "#..#############..#..#..#", "#..#.....#.....#.....#..#", "#..#.....#.....#.....#..#", "#..#..#..#..#..#######..#", "#.....#..#..#.....#.....#", "#.....#..#..#.....#.....#", "#######..#..####..#..#..#", "#...........#..B.....#..#", "#...........#..B.....#..#", "#############..##########"]}],
 plats:[{a:[30,219,8-1/6],b:[38,219,8-1/6],T:5,hl:12},{a:[38,225,8-1/6],b:[30,225,8-1/6],T:5.6,ph:1,hl:12},{a:[30,231,8-1/6],b:[38,231,8-1/6],T:5.2,ph:2,hl:12},{a:[34,234,8-1/6],b:[34,236,8-1/6],T:3,hl:12}],
 crumbs:[{y:12,cells:[[45,253],[45,254],[46,255],[46,256],[47,257],[47,258],[48,259],[48,260],[49,261],[50,262],[50,263],[51,264]]}],
 pads:[{c:[36,240],to:[44,251,12],T:1.15,hgt:24}],
 ring:{c:[30,180],r0:12.8,r1:14.4,h:5,gx:[27,33],gz:170},
 lockins:[{id:'li_e',c:[50,130],R:7,doors:['e_in','e_out'],waves:[['slime','burr','owl'],['slime','slime','bat','burr'],['owl','burr','slime','bat','slime']],reward:'rare',elite:true,title:'Ambush in the clearing! The thorn seals close!'}],
 rooms:[{x0:1,x1:5,z0:96,z1:102,y:4},{x0:39,x1:44,z0:184,z1:189,y:8}],
 cracks:[{auto:[[5,99],[18,100]],y:4},{auto:[[44,186],[52,180]],y:8}],
 chests:[{c:[3,99],tier:'rare',bp:true,ry:PI/2},{c:[41,186],tier:'rare',bp:true,ry:-PI/2}],
 cages:[{c:[47,248],npc:'fern',quest:'t_rescue',home:[24,16],ry:PI}],
 cps:[[15,210],[15,242],[33,214],[35,240],[44,251],[52,266],[52,152],[50,116]],
 foes:[['slime',15,250],['owl',14,240],['bat',34,212],['slime',46,252],['owl',54,240],['burr',52,150],['slime',48,108]],
 quests:[{id:'t_idols',giver:'nan',type:'find',title:"Nan's frog idols",short:'Frog idols',item:'Frog idol',model:'idol',need:5,gems:30,spots:[[38,58],[12,86],[8,128],[52,180],[46,162]],
   offer:['My five little frog idols, {h}! The bog swallowed them in the last flood.','One sank near the old boardwalk, one by the lily pads, one on the west boardwalk, and two on the far side of the ring.','Find them and I\'ll give you something special.'],
   mid:['Five frog idols: the old boardwalk, the lily pads, the west boardwalk and two on the east side of the ring.'],done:['My idols! All five! Here, this is for you.'],after:['The frogs sing again at night. Thank you, dear.']},
  {id:'t_rescue',giver:'pell',type:'rescue',title:'Find Fern',short:'Rescue Fern',need:1,gems:40,
   offer:['Have you seen my sister Fern? She went to find the glowing mushrooms in the north.','The bog trolls cage anyone they catch! If you find her, strike the lock!'],
   mid:['Fern went north, past the log rafts and the bouncy mushrooms.'],done:['Fern is home! Thank you, thank you! Take this blueprint, it was our grandpa\'s.'],after:['Fern promised to stay out of the deep bog. We\'ll see.']}]});

// ===== Crystal Hollows (World 4): a long chain of chambers, a great gauntlet and the Great Crystal Door =====
LF.defs[4]=()=>({
 doors:[{id:'c_gate',kind:'gate',c:[30,158],ax:'x',w:3,h:4},
  {id:'c_seal',kind:'seal',c:[26,174],ax:'x',w:3,h:4,guards:[['shard',25,164],['shard',28,166],['bat',26,168],['owl',24,162]]},
  {id:'c_key',kind:'key',c:[28,226],ax:'x',w:3,h:4},
  {id:'g_in',kind:'seal',c:[40,318],ax:'x',w:3,h:4,closed:false},{id:'g_out',kind:'seal',c:[40,350],ax:'x',w:3,h:4,closed:false},
  {id:'great',kind:'great',c:[30,398],ax:'x',w:5,h:6,flank:4}],
 levers:[{c:[10,337],great:1,ry:PI},{c:[52,416],great:2,ry:PI}],
 mazes:[{id:'m1',x0:12,z0:178,y:9,rows:["#############..##########", "#P.#........#..#........#", "#..#........#..#........#", "#..#..####..#..#..####..#", "#.....#..#.....#..#.....#", "#.....#..#.....#..#.....#", "#..####..#######..#######", "#..#P.............#.....#", "#..#..............#.....#", "#..#..#######..####..#..#", "#..#.....#K.#........#..#", "#..#.....#..#........#..#", "#..####..#..##########..#", "#..#.....#..#...........#", "#..#.....#..#...........#", "#..#..####..#..#######..#", "#..#........#.....#.....#", "#..#........#.....#.....#", "#..####..#######..#######", "#.....#..#.....#........#", "#.....#..#.....#........#", "####..#..#..#..#######..#", "#.....#..#..#........#..#", "#.....#..#..#........#..#", "#..#######..#######AA#..#", "#...........#..B........#", "#...........#..B........#", "#############..##########"]}],
 plates:[{c:[25,141],mode:'timed',link:['c_gate'],dur:5}],
 plats:[0,1,2,3,4,5].map(k=>({a:[26,248+k*4.2,10-1/6],b:[34,248+k*4.2,10-1/6],T:4.6+(k%3)*.6,ph:k*1.3,hl:9})).concat([{a:[52,393.5,10-1/6],b:[52,408.5,10-1/6],T:8,hl:9}]),
 crumbs:[{y:16,cells:[[8,357],[8,356],[8,355],[8,354],[8,353],[8,352],[8,351],[8,350],[8,349],[8,348],[8,347],[8,346],[8,345],[8,344]]}],
 pads:[{c:[19,378],to:[12,371,16],T:1.2,hgt:26}],
 lockins:[{id:'li_g',c:[40,334],R:10,doors:['g_in','g_out'],waves:[['shard','shard','bat'],['shard','owl','beetle','shard'],['beetle','beetle','shard','owl','bat'],['shard','shard','owl','beetle','shard','bat']],reward:'rare',item:'gkey',elite:true,title:'The Crystal Gauntlet! Four waves stand between you and the Great Key!'}],
 rooms:[{x0:7,x1:13,z0:72,z1:78,y:7,floor:22},{x0:3,x1:9,z0:287,z1:293,y:10,floor:22}],
 cracks:[{cells:[[14,75],[14,76],[15,75],[15,76]],y:7},{cells:[[10,290],[10,291],[11,290],[11,291]],y:10}],
 chests:[{c:[10,75],tier:'rare',bp:true,ry:PI/2},{c:[6,290],tier:'rare',bp:true,ry:PI/2}],
 npcs:[{id:'lumi',c:[27,381],ry:PI/2}],
 cps:[[27,168],[28,216],[30,240],[34,303],[38,360],[22,378],[12,368],[46,388]],
 foes:[['shard',30,232],['bat',30,276],['owl',14,366],['shard',8,338],['bat',48,388],['shard',52,418],['owl',28,410],['beetle',36,300]],
 quests:[{id:'c_hunt',giver:'brom',type:'hunt',title:'Hunt Glimmerfang',short:'Glimmerfang',need:1,gems:40,enemy:'shard',at:[40,132],
   offer:['Psst, {h}. There\'s a shardling down by the crystal lake that glows like gold. Glimmerfang, we call it.','It\'s tough and it bites hard. Bring it down and I\'ll pay you with something rare.'],
   mid:['Glimmerfang lurks by the crystal lake. Look for the golden glow.'],done:['You got Glimmerfang! Here, a hunter keeps his word.'],after:['Nothing glows down there now but the crystals. Good work.']},
  {id:'c_deliver',giver:'tamsin',to:'lumi',type:'delivery',title:'Lantern for Lumi',short:'Lantern for Lumi',need:1,gems:35,
   offer:['Lumi has been mining down in the deep hall for weeks and her lantern broke.','Could you carry this crystal lantern to her? She camps by the Great Door.'],
   mid:['Lumi camps in the great hall, right before the Great Crystal Door.'],done:['Thank you!'],after:['Lumi sent word: her new lantern is the brightest in the hollows.'],
   toLines:['Is that... a crystal lantern? From Tamsin? Oh, thank you!','Take this, I dug it out of the deep vein. A smith will know what to do with it.']}]});

// ===== Windy Dunes (World 5): Sun Court hub, three seal wings =====
LF.defs[6]=()=>FR.def();
LF.defs[5]=()=>({
 doors:[{id:'sun',kind:'sun',c:[40,157],ax:'x',w:5,h:6,flank:4},
  {id:'w_gate',kind:'gate',c:[16,160],ax:'x',w:3,h:4},
  {id:'w_key',kind:'key',c:[15,212],ax:'x',w:3,h:4},
  {id:'e_seal',kind:'seal',c:[67,129],ax:'z',w:3,h:4,guards:[['scorp',58,131],['scorp',62,127],['owl',60,134],['burr',56,129]]},
  {id:'e_in',kind:'seal',c:[80,208],ax:'x',w:3,h:4,closed:false},{id:'e_out',kind:'seal',c:[82,228],ax:'x',w:3,h:4,closed:false},
  {id:'se_in',kind:'seal',c:[76,80],ax:'x',w:3,h:4,closed:false,flip:false},{id:'se_out',kind:'seal',c:[80,60],ax:'x',w:3,h:4,closed:false,flip:false},
  {id:'se_gate',kind:'gate',c:[86,32],ax:'x',w:3,h:4,flip:false}],
 levers:[{c:[29,131],link:['w_gate'],ry:PI/4}],
 mazes:[{id:'m1',x0:5,z0:171,y:6,rows:["##########..##########", "#........#........#..#", "#........#........#..#", "#..#############..#..#", "#.....#........#..#..#", "#.....#........#..#..#", "#..#..#..####..#..#..#", "#..#.....#..#.....#..#", "#..#.....#..#.....#..#", "#..#######..#######..#", "#..#..............#..#", "#..#..............#..#", "#..#..####..####..#..#", "#..#P.#.....#..#.....#", "#..#..#.....#..#.....#", "#..####..####..####..#", "#........#........#..#", "#........#........#..#", "##########..#..####..#", "#.....#P....#..#.....#", "#.....#.....#..#.....#", "####..#..####..#..####", "#.....#..#K.#..#..A..#", "#.....#..#..#..#..A..#", "#..#..#..#..#..####..#", "#..#..#.....#..#.....#", "#..#..#.....#..#.....#", "#..#######BB#..#..####", "#...........#........#", "#...........#........#", "##########..##########"]}],
 plates:[{c:[81,40],mode:'seq',group:'se',seq:2,link:['se_gate']},{c:[84,46],mode:'seq',group:'se',seq:0,link:['se_gate']},{c:[87,40],mode:'seq',group:'se',seq:1,link:['se_gate']}],
 plats:[{a:[82,157.5,13-1/6],b:[82,167.5,13-1/6],T:7},{a:[82,171,13-1/6],b:[82,182.5,13-1/6],T:6,ph:3}],
 crumbs:[{y:13,cells:[[86,189],[86,190],[86,191],[86,192],[86,193],[86,194],[86,195],[86,196],[86,197],[86,198],[86,199],[86,200],[85,201],[84,202],[83,203]]}],
 pads:[{c:[74,128],to:[80,143,13],T:1.25,hgt:28}],
 lockins:[{id:'li_e',c:[80,216],R:7,doors:['e_in','e_out'],waves:[['scorp','scorp','burr'],['scorp','owl','scorp','burr'],['scorp','scorp','owl','owl','burr']],reward:'rare',title:'Lock-in! The seals slam shut. Survive three waves!'},
  {id:'li_se',c:[78,70],R:6,doors:['se_in','se_out'],waves:[['burr','scorp','scorp'],['owl','scorp','scorp','burr'],['scorp','scorp','scorp','owl']],reward:'rare',key:true,elite:true,title:'Lock-in! An elite scorpion leads the last wave!'}],
 rooms:[{x0:2,x1:7,z0:109,z1:114,y:6},{x0:49,x1:55,z0:244,z1:249,y:11}],
 cracks:[{cells:[[8,111],[8,112]],y:6},{cells:[[47,246],[47,247],[48,246],[48,247]],y:11}],
 chests:[{c:[4,111],tier:'rare',bp:true,ry:PI/2},{c:[53,247],tier:'rare',bp:true,ry:-PI/2}],
 items:[{kind:'seal',c:[11,237]},{kind:'seal',c:[86,21]}],
 cages:[{c:[88,46],npc:'tarek',quest:'d_rescue',home:[24,17],ry:PI}],
 cps:[[15,166],[16,205],[80,145],[83,186],[81,236],[60,116],[82,52],[40,226]],
 foes:[['scorp',16,166],['burr',15,207],['owl',12,230],['scorp',80,147],['owl',84,150],['scorp',82,186],['burr',62,118],['scorp',70,96],['owl',82,54],['scorp',86,26],['scorp',64,200],['owl',62,176]],
 quests:[{id:'d_charms',giver:'zahra',type:'find',title:"Zahra's lost charms",short:'Scarab charms',item:'Scarab charm',model:'charm',need:5,gems:30,spots:[[50,56],[36,72],[4,83],[30,133],[69,97]],
   offer:['Oh, {h}! A gust tore my bag open and my five scarab charms blew across the dunes.','One flew up the windy ridge, one rolled to the oasis, one into a crack in the canyon, one into the Sun Court, and one out onto the causeway.','Bring them back and I will give you something special.'],
   mid:['Five charms, scattered by the wind. The ridge, the oasis, the canyon crack, the Sun Court and the causeway.'],done:['My charms! All five! Here, take this. A smith can make it into something wonderful.'],after:['The charms hum happily again. Thank you, {h}.']},
  {id:'d_rescue',giver:'nima',type:'rescue',title:'Find Tarek',short:'Rescue Tarek',need:1,gems:40,
   offer:['Please help! My brother Tarek went to the old glyph hall in the south-east and never came back.','People say bandits lock travellers in cages out there. Strike the lock to free him!'],
   mid:['Tarek is somewhere past the causeway, in the glyph hall. Hurry!'],done:['Tarek is home! You found him! Take this blueprint. Our family kept it for a hero.'],after:['Tarek will never wander off again. Probably.']}]});

window.__vox={AC:()=>AC,MUS,SND,sndPlace,sndSurf,AIM:()=>AIM,SETG:()=>SET,M:()=>MODELS,INS:()=>insts,GS:(n,d)=>{for(let i=0;i<n;i++)gameStep(d||1/30);},CH:()=>CHUNKS,TR:()=>TREES,AR:()=>AR,SHAFT:()=>SHAFT,SAVE:()=>SAVE,renderLo,G,IN,KEYS,TS,newGame,gget,SAMP:()=>SAMP,SB:()=>SAMPB,MX:()=>M,FL:()=>FALL,dims:()=>[LW,LL,LH],SH,ROUTE,count:()=>{const s=m=>m.parts.reduce((a,p)=>a+p.mesh.n,0);const o={};for(const k in MODELS)o[k]=s(MODELS[k]);o.terrain=s(terrain);o.floor=s(floor);return JSON.stringify(o);},setMode,setLight:l=>$('lights').querySelector(`[data-l=${l}]`).click(),cam,pick:(id,a,w)=>{cur=id;selAnim=a||null;if(w)curW=w;setMode('model');}};
// ===== Boot / world loading screen: a scrolling pixel panorama of the six worlds, a real progress bar, then "press any key" =====
const BOOT=(()=>{
 const WD=[{n:'Petal Meadow',acc:'#ff8fc0',side:'#8a5a3a'},{n:'Glowroot Mine',acc:'#6fe3c8',side:'#3a3058'},{n:'Thornwood Hollow',acc:'#c8ff6a',side:'#4a3a2a'},{n:'Crystal Hollows',acc:'#7ae8ff',side:'#4a3a7a'},{n:'Windy Dunes',acc:'#ffd34e',side:'#d49a50'},{n:'Frostbite Peaks',acc:'#9af0ff',side:'#8a9ab8'}];
 let on=false,closing=false,mode='',cb=null,ready=false,tipT=0,tipI=0,prog=0,shown=0,last=0;
 const TIPS=['Tip: hold jump to glide with Momo.','Tip: roll through attacks with K.','Tip: every weapon plays differently. Try them all!','Tip: E talks to villagers and opens chests.','Tip: L opens your loadout.','Tip: Esc opens the settings.','Tip: braziers keep you warm on the peaks.'];
 function loop(now){if(!on)return;const dt=Math.min(.05,(now-(last||now))/1000);last=now;tipT+=dt;if(tipT>3.6){tipT=0;tipI=(tipI+1)%TIPS.length;$('btip').textContent=TIPS[tipI];}
  shown+=(prog-shown)*Math.min(1,dt*8);$('bfill').style.width=(shown*100).toFixed(1)+'%';$('boot').classList.toggle('t3',!!(window.TOUR&&TOUR.on));stage.classList.toggle('booting',on&&!closing);requestAnimationFrame(loop);}
 const el=()=>$('boot');
 let t0=0;function show(m,lvl){t0=performance.now();mode=m;on=true;closing=false;ready=false;prog=0;shown=0;last=0;const b=el();b.className='on'+(m==='world'?' world':'')+(window.TOUR&&TOUR.on?' t3':'');
  if(window.TOUR&&TOUR.go)TOUR.go(m==='world'?lvl-1:-1);
  $('bsub').textContent=m==='world'?'World '+lvl+' · '+WD[lvl-1].n:'A voxel adventure';$('bfill').style.width='0%';tipI=Math.floor(Math.random()*TIPS.length);$('btip').textContent=TIPS[tipI];requestAnimationFrame(loop);}
 function setProg(p,msg){prog=Math.max(prog,Math.min(1,p));if(msg)$('bmsg').textContent=msg;}
 function hide(){const b=el();closing=true;stage.classList.remove('booting');b.classList.add('out');setTimeout(()=>{on=false;closing=false;b.className='';},650);}
 function done(then){prog=1;if(mode==='boot'&&!(navigator.webdriver&&!window.__bootTest)){ready=true;setTimeout(()=>el().classList.add('ready'),250);cb=then;}else{setTimeout(()=>{hide();then&&then();},mode==='world'?Math.max(350,1800-(performance.now()-Math.max(t0,window.TOUR&&TOUR.bornAt||0))):0);}}
 const go=e=>{if(!on||!ready)return;e.preventDefault();e.stopPropagation();ready=false;try{sfx('fanfare');}catch(_){}hide();const f=cb;cb=null;f&&f();};
 addEventListener('keydown',go,true);addEventListener('pointerdown',go,true);
 return {show,setProg,done,hide,WD,get on(){return on;},get t0(){return t0;},get active(){return on&&!closing;}};})();
// the 3D world tour runs behind the loading screen and the start card. Its world is built by the levels' own chunk builder: within() lends the
// builder the tour's block grid for one step and then hands the level's state back, so both can be built side by side.
const TW={OUTON:false,EXT:0,AR:null,CELL:null,SHAFT:null,BEAMS:[],CHUNKS:[],WATER:null};
function within(ST,theme,f){const o=[LW,LL,LH,EXT,OUTON,GR,FALL,THEME,TREES,RAILS,BEAMS,LILY,AR,CELL,SHAFT,CHUNKS,WATER,G.insts,G.spouts,G.lspouts];
 LW=ST.W;LL=ST.LEN;LH=ST.LH;EXT=0;OUTON=false;GR=ST.GR;FALL=ST.FALL;THEME=theme;TREES=ST.TREES;RAILS=ST.RAILS;BEAMS=TW.BEAMS;LILY=ST.LILY;AR=null;CELL=null;SHAFT=null;CHUNKS=[];WATER=TW.WATER;G.insts=null;G.spouts=null;G.lspouts=null;
 try{f();}finally{TW.WATER=WATER;[LW,LL,LH,EXT,OUTON,GR,FALL,THEME,TREES,RAILS,BEAMS,LILY,AR,CELL,SHAFT,CHUNKS,WATER,G.insts,G.spouts,G.lspouts]=o;}}
function freeChunk(c){for(const m of [c.I&&c.I.m.parts[0].mesh,...(c.W?c.W.wf:[])])if(m&&m.b&&gl)gl.deleteBuffer(m.b);}
function tourTick(dt){if(!TOUR.on){TOUR.on=1;TOUR.prevLight=light;stage.classList.add('tour');}const R=TOUR.step(dt,cam,G,BOOT.active?40:24);if(!R)return;LIGHT.tour=R.light;light='tour';
 if(TOUR.bg!==R.bg){TOUR.bg=R.bg;stage.style.background=R.bg;}const tf=$('tourfade');if(tf)tf.style.opacity=Math.max(R.fade,TOUR.out?Math.min(1,(performance.now()-TOUR.out)/550):0).toFixed(2);
 const tn=$('tourname');if(tn&&TOUR.nm!==R.name){TOUR.nm=R.name;tn.innerHTML=(R.future?'<i>Coming soon</i>':'<i>World tour</i>')+R.name;tn.classList.remove('in');void tn.offsetWidth;tn.classList.add('in');}
 stepFx(dt);}
function tourOff(){TOUR.on=0;TOUR.out=0;TOUR.free();stage.classList.remove('tour');stage.style.background='';TOUR.bg=null;TOUR.nm=null;if(light==='tour')light=TOUR.prevLight||'sun';const tf=$('tourfade');if(tf)tf.style.opacity=0;const tn=$('tourname');if(tn)tn.classList.remove('in');G.pt=[];
 cam.yaw=PI*1.25;cam.pitch=.9;cam.dist=170;cam.roll=0;cam.fov=0;TOUR.ff=null;if(G.p)cam.tgt=[G.p.x,G.p.y+8,G.p.z];}
window.__vox.BOOT=BOOT;window.__vox.fly=()=>G.fly;
// run a list of build steps in small time slices so the loading screen keeps animating; generator steps report progress per yield
function runSteps(steps,onP,done){const tot=steps.reduce((a,s)=>a+s.w,0);let i=0,it=null,k=0,acc=0;
 let end=performance.now();const tick=()=>{const t0=performance.now(),slice=Math.max(34,Math.min(300,t0-end));try{while(i<steps.length&&performance.now()-t0<slice){const s=steps[i];
   if(s.gen){if(!it){it=s.f();k=0;}const r=it.next();k++;if(r.done){it=null;acc+=s.w;i++;}else onP((acc+s.w*Math.min(.98,k/(s.n||20)))/tot,s.msg);}
   else{s.f();acc+=s.w;i++;}onP(acc/tot,steps[i]&&steps[i].msg);}}catch(err){console.error(err);$('bmsg').textContent='Something went wrong: '+err;return;}
  end=performance.now();if(i<steps.length)setTimeout(tick,0);else done();};setTimeout(tick,0);}
function levelSteps(n){return [{f:()=>{LVL=n;ROUTE=[ROUTE0,ROUTE1,ROUTE2,ROUTE3,ROUTE4,ROUTE5,ROUTE6][n];THEME=['meadow','meadow','mine','thorn','crystal','dunes','frost'][n];LL=[112,292,300,290,480,312,476][n];LW=n===5?92:n===2||n===6?96:60;LH=n===6?34:22;OUTON=false;OUTH=new Map();GR=new Uint8Array(LW*LH*LL);FALL=new Uint8Array(LW*LL);},w:.2,msg:'Unrolling the map…'},
 {f:buildLevel,w:2,msg:'Raising the terrain…'},{f:()=>{if(LF)LF.build();},w:1,msg:'Hiding doors and treasure…'},{f:roughTerrain,w:1,msg:'Weathering the rock…'},{f:erodeEdges,w:1.5,msg:'Eroding the cliffs…'},{f:initChunks,w:.2,msg:'Waking the monsters…'}];}
// load a world behind the loading screen (that world's panorama), then run `then`
// end of the loading flight: the firefly slows down while the picture fades out, so the pause of newGame happens in the dark
function* tourLeave(){if(!window.TOUR||!TOUR.on||!TOUR.tilesReady)return;const t0=performance.now();while(performance.now()-Math.max(BOOT.t0,TOUR.bornAt||0)<1700&&performance.now()-t0<2500)yield;TOUR.out=performance.now();while(performance.now()-TOUR.out<650)yield;}
function loadWorld(lvl,then){if(!(lvl>0)||(navigator.webdriver&&!window.__bootTest)){then();return;}BOOT.show('world',lvl);
 runSteps([...(window.TOUR&&TOUR.tilesReady?[{f:()=>TOUR.primeG(),gen:1,n:90,w:1.5,msg:'Unrolling the map…'}]:[]),...levelSteps(lvl),{f:tourLeave,gen:1,n:60,w:1,msg:'Waking the monsters…'},{f:()=>{LF.dirty=0;then();},w:2,msg:'Waking the monsters…'}],p=>BOOT.setProg(p),()=>BOOT.done(()=>startFly()));
 BOOT.setProg(0,'Unrolling the map…');}
// ===== World flyover: a firefly (js/tour.js) races along the route from the boss arena back to the village, circles the hero and becomes the game camera =====
const FLYTAG=['','Where the journey begins','Deep under the mountain','Mind the bog wyrm','Everything glitters, nothing is safe','The sand never sleeps','Climb to the summit'];
// terrain for the flight in small slices (ms per frame), nearest to (x,z) first; `front` = everything within r is there
let FJOB=null;function flyBuild(x,z,R,r,ms){const t0=performance.now();let ok=true;do{if(!FJOB){let b=null,bd=1e9;for(const c of CHQ)if(!c.built){const d=Math.hypot(c.cx-x,c.cz-z);if(d<bd&&d<R){bd=d;b=c;}}if(!b)break;FJOB={c:b,g:buildChunkG(b)};}if(FJOB.g.next().done)FJOB=null;}while(performance.now()-t0<ms);for(const c of CHQ)if(!c.built&&Math.hypot(c.cx-x,c.cz-z)<r)ok=false;return ok;}
function flyBuildEnd(){if(FJOB){while(!FJOB.g.next().done);FJOB=null;}}
function startFly(){const L=G.lvl;if(!(L>0)||!SAMP.length||G.state!=='play'||(navigator.webdriver&&!window.__bootTest))return;
 const pts=[];for(let i=0;i<SAMP.length;i+=3){const s=SAMP[i];pts.push([(s.x+.5)*BS,s.h*BS,(s.z+.5)*BS]);}const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][2]-pts[i-1][2]));
 const tot=cum[cum.length-1];G.fly={t:0,T:clamp(tot/250,7,11),pts,cum,tot,cam0:{yaw:cam.yaw,pitch:cam.pitch,dist:cam.dist},yaw:null,stage:0};G.state='fly';const p=G.p;p.vx=p.vz=0;p.atk=null;
 {const F=G.fly;F.T=clamp(tot/235,8,13);F.d=0;F.hd=null;F.slow=1;const at=[];for(const e of G.en)if(!e.dead)at.push([e.x,e.y+(e.eh||10)*.5,e.z,BOSSN[e.t]?26:8]);for(const n of G.npcs||[])at.push([n.x,(n.y||groundAt(n.x,n.z,LH*BS))+8,n.z,8]);
  F.ff=new Firefly({wide:16,keep:.42,rush:.5,vel:()=>F.vel||[0,0,0],spots:()=>at,floor:(x,z)=>{let h=0;for(const [i,j] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])h=Math.max(h,groundAt(x+i*7,z+j*7,LH*BS));return h;}});}
 const w=BOOT.WD[L-1],cn=$('cine');cn.style.setProperty('--c1',w.acc);cn.style.setProperty('--c2',w.side);cn.style.setProperty('--ink','#fff');
 $('cname').innerHTML=[...LVN[L]].map((ch,i)=>`<span style="animation-delay:${(i*.045).toFixed(3)}s">${ch===' '?'&nbsp;':ch}</span>`).join('');$('csub').textContent='World '+L+' · '+FLYTAG[L];
 cn.querySelector('.cskip').textContent='Any key / tap to skip';cn.classList.add('on');requestAnimationFrame(()=>cn.classList.add('bars'));$('prompt').classList.remove('on');
 const P=pts[pts.length-1],P2=flyAt(G.fly,Math.max(0,tot-150));buildNear(P[0],P[2],180,99);buildNear(P2[0],P2[2],170,99);$('hud').classList.add('fly');const tf=$('tourfade');if(tf)tf.style.opacity=1;}
function flyAt(F,d){const c=F.cum;let lo=0,hi=c.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(c[m]<=d)lo=m;else hi=m;}const a=F.pts[lo],b=F.pts[hi],t=c[hi]>c[lo]?(d-c[lo])/(c[hi]-c[lo]):0;return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];}
function stepFly(dt){const F=G.fly,p=G.p;F.t+=dt;{const tf=$('tourfade');if(tf)tf.style.opacity=Math.max(0,1-F.t/.8,F.cut!=null?1-(F.t-F.cut)/.45:0).toFixed(2);}if(F.skip&&!F.end){F.d=F.tot;F.quick=1;F.skip=0;}const T=F.T;
 const near=(x,z)=>Math.hypot(x-p.x,z-p.z);
 if(!F.end&&F.d<F.tot-60){
  // average pace: what is left of the way in what is left of the time; the firefly's own rate makes it hover and dart
  const v0=clamp((F.tot-F.d)/Math.max(2.4,T-F.t),40,330)*F.ff.rate*Math.min(1,F.t*.7+.1)*F.slow,vEnd=60+(F.tot-F.d)*.62,vm=Math.min(v0,vEnd),v=F.v==null?vm:F.v+(vm-F.v)*Math.min(1,dt*5);F.d=Math.min(F.tot,F.d+v*dt);F.v=v;
  const P=flyAt(F,F.tot-F.d),A=flyAt(F,Math.max(0,F.tot-F.d-60)),q=Math.hypot(A[0]-P[0],A[2]-P[2]);if(q>1){const h=Math.atan2(A[0]-P[0],A[2]-P[2]);F.hd=F.hd==null?h:F.hd+wrapA(h-F.hd)*Math.min(1,dt*3);}
  F.vel=[Math.sin(F.hd)*v,0,Math.cos(F.hd)*v];F.y=F.y==null?P[1]:F.y+(P[1]-F.y)*Math.min(1,dt*5);F.ff.step(dt,{x:P[0],y:F.y,z:P[2],dx:Math.sin(F.hd),dz:Math.cos(F.hd)});F.ff.view(cam);
  const e=F.ff.p,W=flyAt(F,Math.max(0,F.tot-F.d-110)),rd=flyBuild(W[0],W[2],235,125,F.slow<.9?16:11);F.slow+=((rd?1:.3)-F.slow)*Math.min(1,dt*(rd?1.6:2.2));F.ev=[...F.ff.v];if(F.c)F.cv=[0,1,2].map(i=>(cam.tgt[i]-F.c[i])/Math.max(dt,.004));F.e=[...e];F.c=[...cam.tgt];
  if(F.stage===0&&F.t>.5){F.stage=1;$('cine').classList.add('tcard');sfx('fanfare');}if(F.stage===1&&F.t>Math.min(T-2,4.8)){F.stage=2;$('cine').classList.remove('tcard');}}
 else{// one turn around the hero, sinking and slowing down, then it hands over to the game camera
  if(F.stage<2){F.stage=2;$('cine').classList.remove('tcard');}const E=F.cam0,ch=[p.x,p.y+8,p.z],ey=[ch[0]+Math.sin(E.yaw)*Math.cos(E.pitch)*E.dist,ch[1]+Math.sin(E.pitch)*E.dist,ch[2]+Math.cos(E.yaw)*Math.cos(E.pitch)*E.dist];
  if(!F.end){if(!F.e||near(F.e[0],F.e[2])>420){F.e=[ey[0]*.5+ch[0]*.5+60,ey[1]+30,ey[2]*.5+ch[2]*.5-60];F.c=[...ch];F.ev=F.cv=null;F.cut=F.t;flyBuildEnd();buildNear(p.x,p.z,190,99);}const dx=F.e[0]-p.x,dz=F.e[2]-p.z,r=Math.max(8,Math.hypot(dx,dz)),ev=F.ev||[0,0,0],cv=F.cv||[0,0,0],a=Math.atan2(dx,dz),w=clamp((ev[0]*dz-ev[2]*dx)/(r*r),-2.6,2.6);
   // speed at the hand-over: around the hero (av), outwards (rv) and up (hv); the turn goes on the way it was already going
   const N=F.end={t:0,a,av:w,r,rv:clamp((ev[0]*dx+ev[2]*dz)/r,-330,330),h:F.e[1]-p.y,hv:ev[1],c:F.c,cv:cv.map(q=>clamp(q,-330,330)),roll:cam.roll||0,fov:cam.fov||.95};let to=a+wrapA(E.yaw-a);const dir=Math.abs(w)>.15?Math.sign(w):to>=a?1:-1;if(F.quick)to=a+wrapA(E.yaw-a);else if((to-a)*dir<1.1)to+=dir*6.283;N.to=to;N.D=F.quick?1.5:clamp(1.5+Math.abs(to-a)*.42+r*.003,2.8,4.6);}
  // all paths are curves that begin with the speed the firefly has and end at rest (quintic Hermite)
  const N=F.end,D=N.D;N.t+=dt;const q=Math.min(1,N.t/D),q3=q*q*q,s=q3*(q*(q*6-15)+10),her=(x0,v0,x1)=>x0+(x1-x0)*s+v0*D*(q-6*q3+8*q3*q-3*q3*q*q);
  const a=her(N.a,N.av,N.to),dip=Math.sin(PI*s)**2,R1=Math.cos(E.pitch)*E.dist,rad=Math.max(8,her(N.r,N.rv,R1)-dip*clamp((N.r+R1)/2-62,0,60)),h=her(N.h,N.hv,ey[1]-p.y)-dip*22;
  const e=[p.x+Math.sin(a)*rad,p.y+h,p.z+Math.cos(a)*rad];{const sg=Math.sign(N.to-N.a)||1;let f=-999;for(const o of [0,.15,.35,.6,.85])for(const k of [-7,0,7])f=Math.max(f,groundAt(p.x+Math.sin(a+sg*o)*(rad+k),p.z+Math.cos(a+sg*o)*(rad+k),LH*BS));f+=9;const need=Math.max(0,f-e[1]);N.up=(N.up||0)+(need-(N.up||0))*Math.min(1,dt*(need>(N.up||0)?6:1.8));e[1]=Math.max(e[1]+N.up*(1-s*s*s*s),groundAt(e[0],e[2],LH*BS)+4);}
  const c=[0,1,2].map(i=>her(N.c[i],N.cv[i],ch[i])),dx=e[0]-c[0],dy=e[1]-c[1],dz=e[2]-c[2],dd=Math.hypot(dx,dy,dz)||1;
  // the head turns at most ~170 degrees a second
  const yw=Math.atan2(dx,dz);N.yw=N.yw==null?cam.yaw:N.yw+clamp(wrapA(yw-N.yw)*Math.min(1,dt*(8+30*s)),-3*dt,3*dt);const fl=Math.hypot(dx,dz);
  cam.tgt=[e[0]-Math.sin(N.yw)*fl,c[1],e[2]-Math.cos(N.yw)*fl];cam.dist=dd;cam.pitch=Math.asin(dy/dd);cam.yaw=N.yw;cam.fov=N.fov+(.55-N.fov)*s;cam.roll=N.roll*(1-s)+Math.sign(N.to-N.a)*-.12*dip;flyBuild(p.x,p.z,300,0,9);
  if(q>=1)endFly();}}
function endFly(){const F=G.fly;G.fly=null;{const tf=$('tourfade');if(tf)tf.style.opacity=0;}flyBuildEnd();$('hud').classList.remove('fly');if(F){cam.yaw=F.cam0.yaw;cam.pitch=F.cam0.pitch;cam.dist=F.cam0.dist;cam.roll=cam.fov=0;}const cn=$('cine');cn.classList.remove('bars','tcard');setTimeout(()=>{if(G.state!=='cine'){cn.classList.remove('on');cn.querySelector('.cskip').textContent='E / tap to skip';}},500);
 if(G.state==='fly')G.state='play';PREV={jump:true,atk:true,talk:true};}
addEventListener('keydown',e=>{if(G.state==='fly'&&G.fly&&e.key!=='Escape'){G.fly.skip=1;e.preventDefault();e.stopPropagation();}},true);
addEventListener('pointerdown',e=>{if(G.state==='fly'&&G.fly)G.fly.skip=1;},true);
requestAnimationFrame(frame);
BOOT.show('boot');BOOT.setProg(0,'Stacking blocks…');
const TAPI={V,put,get,box,part,model,reg,MODELS,ball,xtalV,chunkG:buildChunkG,within,freeChunk},TTER=APP==='game'&&!(navigator.webdriver&&!window.__bootTest);
runSteps([...(TTER?[{f:()=>buildTourG(TAPI),gen:1,n:2,w:.3,msg:'Mapping the realm…'},{f:()=>TOUR.primeG(),gen:1,n:90,w:1,msg:'Stacking blocks…'}]:[]),
 {f:buildAllG,gen:1,n:21,w:.5,msg:'Carving the heroes…'},...(APP==='viewer'?[{f:()=>{floor=buildFloor(30,37);diorama=buildDiorama();},w:.4,msg:'Building the diorama…'}]:[]),{f:extraModelsG,gen:1,n:39,w:1.2,msg:'Waking the monsters…'},{f:frostModelsG,gen:1,n:22,w:.3,msg:'Freezing the peaks…'},{f:()=>window.tourModelsG?tourModelsG(TAPI):[][Symbol.iterator](),gen:1,n:11,w:.3,msg:'Dreaming of new worlds…'},
 {f:()=>{if(window.TOUR&&TOUR.finish)TOUR.finish();},w:.2,msg:'Placing the landmarks…'},{f:()=>setMode(APP==='viewer'?'diorama':'play'),w:.4,msg:'Planting the meadow…'}],
 (p,msg)=>BOOT.setProg(p,msg),()=>{window.__vox.ready=1;BOOT.setProg(1,APP==='viewer'?'Ready':'Ready!');BOOT.done(()=>{});});
}
