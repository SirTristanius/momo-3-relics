// node tools/weapon_parts.js – builds the weapons of js/arms.js and js/flails.js without a browser and lists loose pieces
global.window=global;require(__dirname+'/../js/arms.js');let bad=0;
require(__dirname+'/../js/flails.js');
for(const w of ARMS.list)for(const part of w.type==='flail'?['handle','ball','link']:w.type==='daggers'?[undefined,'L']:[undefined]){const M=new Map(),R=Math.round,add=(x,y,z,c)=>{const k=[R(x),R(y),R(z)].join();c?M.set(k,c):M.delete(k);};if(w.type==='flail')FLAILS.part(w.id,part,add);else ARMS.build(w.id,add,part);
 const seen=new Set(),C=[];for(const k of M.keys()){if(seen.has(k))continue;const st=[k],c=[];seen.add(k);while(st.length){const q=st.pop();c.push(q);const [x,y,z]=q.split(',').map(Number);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let e=-1;e<2;e++){if(Math.abs(a)+Math.abs(b)+Math.abs(e)>2)continue;const n=[x+a,y+b,z+e].join();if(M.has(n)&&!seen.has(n)){seen.add(n);st.push(n);}}}C.push(c);}C.sort((a,b)=>b.length-a.length);const B=[0,1,2].map(i=>{const v=[...M.keys()].map(k=>+k.split(',')[i]);return [Math.min(...v),Math.max(...v)].join('..');});
 console.log(w.id,part||'',M.size,'loose',C.length-1,C.slice(1,5).map(c=>c[0]+'x'+c.length).join(' '),'bounds',B.join(' '));bad+=C.length-1;}
process.exit(bad?1:0);
