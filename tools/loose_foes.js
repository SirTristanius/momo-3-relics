// node tools/loose_foes.js [id…] – builds the creatures of the Haunted Grove (grove_foes.js, grove_boss.js) without a browser, lists pieces that touch nothing (rest pose) and the height.
// Things held in the hands (sy, sd, sw, sp…) are drawn at the origin and placed by the pose: they are left out, like flames (f), straw and viewer extras (x).
const fs=require('fs');global.window=global;global.document={documentElement:{dataset:{app:'game'}}};const R=Math.round,M={};
const V=(x0,y0,z0,x1,y1,z1)=>({x0,y0,z0,x1,y1,z1,w:x1-x0+1,h:y1-y0+1,d:z1-z0+1,a:new Uint32Array((x1-x0+1)*(y1-y0+1)*(z1-z0+1))}),
 ix=(v,x,y,z)=>{x=R(x);y=R(y);z=R(z);return x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?-1:(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h;},
 put=(v,x,y,z,c,g)=>{const i=ix(v,x,y,z);if(i>=0)v.a[i]=c==null?0:(parseInt(c.slice(1),16)|1<<25|(g?1<<24:0))>>>0;},get=(v,x,y,z)=>{const i=ix(v,x,y,z);return i<0?0:v.a[i];};
for(const f of ['detail','grove_kit','grove_foes','grove_boss'])if(fs.existsSync(__dirname+'/../js/'+f+'.js'))eval(fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8'));
const A={V,put,get,part:(n,v,piv,par,o)=>({n,v,piv,par,...o}),model:(name,kind,h,parts,x)=>{const P=parts.map(p=>({...p}));P.forEach(p=>{if(typeof p.par==='string'){const i=P.findIndex(q=>q.n===p.par);if(i<0)throw Error(name+': '+p.n+' hangs on '+p.par+', which does not exist');p.par=i;}});return {name,parts:P,...x};},reg:(id,m)=>{M[id]=m;}};
for(const f of ['groveFoesG','groveBossG'])if(global[f]){let t=Date.now();for(const _ of global[f](A)){}console.log(f,Date.now()-t,'ms');}
let bad=0;const want=process.argv.slice(2);for(const id in M){if(want.length&&!want.includes(id))continue;const all=new Map();let hi=0;
 for(const p of M[id].parts)if(!/^(f\d|sy|sd|sw|sp$|st$|x|th$|k\d)/.test(p.n))for(let z=p.v.z0;z<=p.v.z1;z++)for(let y=p.v.y0;y<=p.v.y1;y++)for(let x=p.v.x0;x<=p.v.x1;x++)if(get(p.v,x,y,z)){all.set(x+','+y+','+z,p.n);hi=Math.max(hi,y);}
 const seen=new Set(),C=[];for(const k of all.keys()){if(seen.has(k))continue;const st=[k],c=[];let low=99;seen.add(k);while(st.length){const q=st.pop();c.push(q);const [x,y,z]=q.split(',').map(Number);low=Math.min(low,y);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let e=-1;e<=1;e++){const n=(x+a)+','+(y+b)+','+(z+e);if(all.has(n)&&!seen.has(n)){seen.add(n);st.push(n);}}}c.low=low;C.push(c);}
 C.sort((a,b)=>b.length-a.length);const L=C.slice(1).filter(c=>c.low>1);bad+=L.length;console.log(id,'high',hi,'voxels',all.size,'loose',L.length,L.slice(0,9).map(c=>all.get(c[0])+'@'+c[0]+'x'+c.length).join(' '));}
console.log(bad?'FAIL':'PASS');process.exit(bad?1:0);
