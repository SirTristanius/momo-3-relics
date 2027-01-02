()=>{/* visits every group of the army in Skyreef Isles, stands and strikes back, and logs which states every kind goes through, hits taken and hits dealt (run with tools/eval_game.py) */
 const V=__vox,G=V.G,K=V.KEYS,TS=V.TS;localStorage.removeItem('momo3d-run');newGame('momo',9);ov(null);G.gs=gearStats();const p=G.p,E=G.sk,out={},bad=[];
 const grs=[...new Set(G.en.filter(e=>e.sky).map(e=>e.grp))];let n=0;
 for(const g of grs){const e0=g[0],t=e0.t,o=out[t]=out[t]||{st:{},hurt:0,groups:0,dead:0,fell:0,t:[]};o.groups++;for(const e of G.en)if(e.sky&&e.grp!==g&&!e.dead&&e.isl===e0.isl)e.mute=1;
  const s=SK.ISL[e0.isl],q=SK.spot(...(s[5]!=null?[(s[0]+s[5])/2,(s[1]+s[6])/2]:[s[0],s[1]]).map(v=>v*6));p.x=q[0];p.z=q[1];p.y=q[2]+.1;p.vx=p.vy=p.vz=0;p.ground=true;G.cp={x:p.x,y:p.y,z:p.z};let T=0;
  const others=G.en.filter(e=>e.mute),keep=others.map(e=>[e,e.y]);G.en=G.en.filter(e=>!e.mute);
  for(let i=0;i<60*75;i++){G.state='play';G.hitstop=0;K.clear();TS.mx=TS.my=0;const hp=p.hp=9;p.inv=Math.min(p.inv,.3);const al=g.filter(e=>!e.dead);if(!al.length)break;const e=al.sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];
   const d=Math.hypot(e.x-p.x,e.z-p.z);if(i>60*20&&i%22===0&&d<34&&Math.abs(e.y-p.y)<16)damage(e,1.2,0,0);
   for(const I of [e.I])if(!isFinite(I.x+I.y+I.z+I.ry))bad.push(t+' NaN '+e.state);const was=p.y;gameStep(1/60);for(const q of g)if(!q.dead){o.st[q.state]=(o.st[q.state]||0)+1;q.I.t+=(q.state==='idle'||q.state==='fly'||q.I.sce)?1/60:1/60;if(!q.I.sce&&q.state!=='hide'&&q.t!=='fhawk'){const gr=groundAt(q.x,q.z,q.y+4);if(q.state==='idle'&&(gr<-900||Math.abs(gr-q.y)>3))bad.push(t+' floats '+q.state+' '+(q.y-gr).toFixed(0));}}
   if(p.hp<9)o.hurt++;if(p.y<-60){o.fell++;}T++;}
  o.dead+=g.filter(e=>e.dead).length+'/'+g.length+' ';o.t.push(Math.round(T/60));for(const e of g)e.dead=true;for(const [e] of keep){e.mute=0;if(!e.dead&&!G.en.includes(e))G.en.push(e);}}
 return JSON.stringify({out,bad:[...new Set(bad)].slice(0,12),tips:Object.keys(E.tips)});}
