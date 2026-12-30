// node tools/loose_parts.js – builds the special enemies (js/variants.js) without a browser and lists every piece that touches nothing (rest pose), and every left/right difference
globalThis.document={documentElement:{dataset:{app:"viewer"}}};
const fs=require('fs');global.window=global;
const V=(x0,y0,z0,x1,y1,z1)=>({x0,y0,z0,w:x1-x0+1,h:y1-y0+1,d:z1-z0+1,m:new Map()}),R=Math.round,K=(x,y,z)=>x+','+y+','+z;
const put=(v,x,y,z,c)=>{x=R(x);y=R(y);z=R(z);if(x<v.x0||y<v.y0||z<v.z0||x>=v.x0+v.w||y>=v.y0+v.h||z>=v.z0+v.d)return;if(c==null)v.m.delete(K(x,y,z));else v.m.set(K(x,y,z),c);},get=(v,x,y,z)=>v.m.get(K(R(x),R(y),R(z)));
const M={};for(const f of ['variants','variants2','ember_foes','ember_riders','ember_bosses','ember_power','ember_titan','ember_colossus'])eval(fs.readFileSync(__dirname+'/../js/'+f+'.js','utf8'));
for(const _ of window.variantModelsG({V,put,get,box(){},part:(n,v,piv,par,o)=>({n,v,piv,par,...o}),model:(name,kind,h,parts)=>({name,parts}),reg:(id,m)=>{M[id]=m;}}));
let bad=0;for(const id in M){if(id.startsWith('shat'))continue;const all=new Map();for(const p of M[id].parts)if(!/^x\d/.test(p.n))for(const k of p.v.m.keys())all.set(k,p.n);
 const seen=new Set(),C=[];for(const k of all.keys()){if(seen.has(k))continue;const st=[k],c=[];seen.add(k);while(st.length){const q=st.pop();c.push(q);const [x,y,z]=q.split(',').map(Number);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let e=-1;e<=1;e++){if(Math.abs(a)+Math.abs(b)+Math.abs(e)>2)continue;const n=K(x+a,y+b,z+e);if(all.has(n)&&!seen.has(n)){seen.add(n);st.push(n);}}}C.push(c);}
 C.sort((a,b)=>b.length-a.length);if(!C.length)continue;let mir=0;for(const k of all.keys()){const [x,y,z]=k.split(',').map(Number);if(!all.has(K(-x,y,z)))mir++;}
 console.log(id,'voxels',all.size,'loose pieces',C.length-1,C.slice(1,9).map(c=>all.get(c[0])+'@'+c[0]+'x'+c.length).join(' '),'| not mirrored',mir);bad+=C.length-1;}
process.exit(bad?1:0);
