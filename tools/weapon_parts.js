// node tools/weapon_parts.js – builds the weapons of js/arms.js and js/flails.js without a browser and lists loose pieces
global.window=global;require(__dirname+'/../js/arms.js');let bad=0;
require(__dirname+'/../js/flails.js');
for(const w of ARMS.list)for(const part of w.type==='flail'?['handle','ball','link']:w.type==='daggers'?[undefined,'L']:[undefined]){const M=new Map(),R=Math.round,add=(x,y,z,c)=>{const k=[R(x),R(y),R(z)].join();c?M.set(k,c):M.delete(k);};if(w.type==='flail')FLAILS.part(w.id,part,add);else ARMS.build(w.id,add,part);
 const seen=new Set(),C=[];for(const k of M.keys()){if(seen.has(k))continue;const st=[k],c=[];seen.add(k);while(st.length){const q=st.pop();c.push(q);const [x,y,z]=q.split(',').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++){if(Math.abs(a)+Math.abs(b)+Math.abs(e)>2)continue;const n=[x+a,y+b,z+e].join();if(M.has(n)&&!seen.has(n)){seen.add(n);st.push(n);}}}C.push(c);}C.sort((a,b)=>b.length-a.length);const B=[0,1,2].map(i=>{const v=[...M.keys()].map(k=>+k.split(',')[i]);return [Math.min(...v),Math.max(...v)].join('..');});
 console.log(w.id,part||'',M.size,'loose',C.length-1,C.slice(1,5).map(c=>c[0]+'x'+c.length).join(' '),'bounds',B.join(' '));bad+=C.length-1;}
if(bad)process.exitCode=1;

// the weapons of Emberforge: the body, and the sword closed and wide open, are one piece
new Function('window',require('fs').readFileSync(__dirname+'/../js/forge_arms.js','utf8'))(global);
for(const w of FARMS.list)for(const k of w.id==='shift'?[0,1,2,3]:[0]){const M=new Map(),R=Math.round,dz={},on={};FARMS.rig(w.id,(n,r,t,s)=>{dz[n]=Math.round(t[2]);on[n]=s[0];},{k,t:0,fire:0});FARMS.base(w.id,(x,y,z,c)=>c&&M.set([R(x),R(y),R(z)].join(),c));const V=FARMS.mv(w.id);for(const n in V)if(on[n])V[n]((x,y,z,c)=>c&&M.set([R(x),R(y),R(z)+dz[n]].join(),c));
 const S=new Set(M.keys()),sz=[];while(S.size){const q=[S.values().next().value];S.delete(q[0]);let n=0;while(q.length){const [x,y,z]=q.pop().split(',').map(Number);n++;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const i=[x+a,y+b,z+c].join();if(S.delete(i))q.push(i);}}sz.push(n);}
 console.log(w.id,'open',k,M.size,'loose',sz.length-1);if(sz.length>1)process.exitCode=1;}
