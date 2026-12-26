// node tools/loose_machines.js [id ...] – builds the machines of Emberforge (js/depths.js) without a browser and lists every piece of the solid parts that touches nothing (also not another part)
const fs=require('fs');global.window=global;global.document={documentElement:{dataset:{app:'viewer'}}};
const V=(x0,y0,z0,x1,y1,z1)=>{const w=x1-x0+1,h=y1-y0+1,d=z1-z0+1;return {x0,y0,z0,x1,y1,z1,w,h,d,a:new Uint32Array(w*h*d)};},R=Math.round;
const ix=(v,x,y,z)=>x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1?-1:(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h;
const put=(v,x,y,z,c)=>{const i=ix(v,R(x),R(y),R(z));if(i>=0)v.a[i]=c==null?0:1<<25;},get=(v,x,y,z)=>{const i=ix(v,x,y,z);return i<0?0:v.a[i];};
eval(fs.readFileSync(__dirname+'/../js/detail.js','utf8'));eval(fs.readFileSync(__dirname+'/../js/depths.js','utf8'));const M={},want=process.argv.slice(2);let bad=0;
for(const _ of window.depthsG({V,put,get,box(){},part:(n,v,piv,par,o)=>({n,v,piv,par,...o}),model:(name,kind,h,parts)=>({name,parts}),reg:(id,m)=>{M[id]=m;},MODELS:M}));
for(const id in M){if(want.length&&!want.includes(id))continue;const S=new Map();for(const p of M[id].parts){if(/^[snfqx]\d/.test(p.n)||!p.v)continue;const v=p.v;for(let z=v.z0;z<=v.z1;z++)for(let y=v.y0;y<=v.y1;y++)for(let x=v.x0;x<=v.x1;x++)if(get(v,x,y,z))S.set(x+','+y+','+z,p.n);}
 const all=S.size,out=[];while(S.size){const k0=S.keys().next().value,st=[k0],n0=S.get(k0);S.delete(k0);let n=0;while(st.length){const [x,y,z]=st.pop().split(',').map(Number);n++;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const k=(x+a)+','+(y+b)+','+(z+c);if(S.delete(k))st.push(k);}}out.push([n,n0,k0]);}
 out.sort((a,b)=>b[0]-a[0]);bad+=out.length-1;console.log(id,all,'voxels, loose pieces',out.length-1,out.slice(1,12).map(q=>q[1]+' '+q[0]+' @'+q[2]).join(' | '));}
process.exitCode=bad?1:0;
