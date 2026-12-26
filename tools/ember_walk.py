"""A simple bot walks Emberforge Depths from the camp to the last arena with real movement: follows the route, jumps over lava, rides the plates, waits on the blocks while the lava is high.
Prints place, time, burns and hits per kind of section; stops if it is stuck. HERO=momo"""
import os, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
JS = '''(hero)=>{const V=__vox,G=V.G,TS=V.TS;localStorage.removeItem('momo3d-run');newGame(hero,7);ov(null);G.gs=gearStats();const p=G.p,S=V.SAMP(),E=G.em;for(const e of G.en){e.dead=true;e.I.s=0;}const fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-fw[1],fw[0]];
 let i=8,n=0,best=0,bn=0,burns=0,lp=0,land=0;const log={},B=EM.burn;EM.burn=m=>{burns++;const k=S[i].kind;(log[k]=log[k]||{b:0,h:0,t:0}).b++;p.hp=5;B(m);p.hp=5;};
 const lava=(x,z)=>{const X=Math.floor(x/6),Z=Math.floor(z/6);for(let y=Math.floor((p.y+7)/6);y>Math.floor(p.y/6)-3;y--){const t=V.gget(X,y,Z);if(t===15)return true;if(t)return false;}return false;};
 const plat=()=>G.lf.plats.map(q=>[(q.box.x0+q.box.x1)/2,(q.box.z0+q.box.z1)/2,q]);
 const SK=new Set(['cart','steam','works','cool','shaft7']);/* wagon, gears, water and lift are played by ember_rides.py */
 const gl=[...document.querySelectorAll('canvas')].map(c=>c.getContext('webgl')).find(q=>q);for(;n<60*900;n++){if(gl&&n%300===0)gl.finish();G.state='play';if(land&&p.ground&&!p.onDyn){i=land;land=0;}const nk=[0,8,16,24].map(q=>S[Math.min(i+q,S.length-1)].kind).find(q=>SK.has(q));if(nk){while(S[i].kind!==nk)i++;while(SK.has(S[i].kind)||(()=>{let y=59,t=0;while(y>=0&&!(t=V.gget(Math.floor(S[i].x),y,Math.floor(S[i].z))))y--;return t===15;})())i++;i+=14;p.x=S[i].x*6;p.z=S[i].z*6;p.y=groundAt(p.x,p.z,400)+1;p.vy=0;land=0;E.safe={x:p.x,y:p.y,z:p.z};if(G.cp)G.cp={x:p.x,y:p.y,z:p.z};best=i;bn=n;continue;}const s=S[i],k=s.kind,L=log[k]=log[k]||{b:0,h:0,t:0};L.t++;if(i<best-60&&p.ground&&!p.onDyn&&!land)i=Math.max(8,i);let tx=s.x*6,tz=s.z*6,go=1,jump=0;
  if(land&&!p.onDyn&&!p.ground){tx=S[land].x*6;tz=S[land].z*6;}else if(EM.river(s)&&!p.onDyn){// wait at the edge for a plate, then hop on
   let j=i;while(EM.river(S[j]))j--;let e=i;while(EM.river(S[e]))e++;const M=S[(j+e)>>1],q=plat().filter(a=>Math.hypot(a[0]-M.x*6,a[1]-M.z*6)<40).map(a=>[Math.hypot(a[0]-p.x,a[1]-p.z),a]).sort((a,b)=>a[0]-b[0])[0];if(q[0]<30){tx=q[1][0];tz=q[1][1];if(p.ground&&q[0]>8)jump=1;}else{tx=S[j-3].x*6;tz=S[j-3].z*6;go=Math.hypot(tx-p.x,tz-p.z)>4;if(p.ground)go=go&&1;}}
  else if(p.onDyn){let j=i;while(EM.river(S[j]))j++;const c=plat().sort((a,b)=>Math.hypot(a[0]-p.x,a[1]-p.z)-Math.hypot(b[0]-p.x,b[1]-p.z))[0];const D=Math.hypot(S[j+2].x*6-p.x,S[j+2].z*6-p.z);if(D<42){tx=S[j+4].x*6;tz=S[j+4].z*6;jump=1;land=j+4;}else{tx=c[0];tz=c[1];go=Math.hypot(tx-p.x,tz-p.z)>2;}}
  else if(k==='tide'&&['warn','rise','high','fall'].includes(E.tide.st)&&(E.tide.st!=='fall')){let b=null;for(let a=0;a<6.28;a+=.2)for(const r of [0,6,12,18,24,30]){const x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r,g=groundAt(x,z,p.y+16);if(Math.abs(g-32*6)<1&&(!b||r<b[2]))b=[x,z,r];}if(b){tx=b[0];tz=b[1];go=b[2]>1;jump=b[2]>0&&b[2]<13;}}
  else{// follow the route, look for firm ground a little to the side when lava is in the way, wait for hammers
   while(i<S.length-6&&Math.hypot(S[i].x*6-p.x,S[i].z*6-p.z)<14&&!EM.river(S[i]))i++;tx=S[i].x*6;tz=S[i].z*6;const a=Math.atan2(tx-p.x,tz-p.z);
   if(p.ground){let bo=null;for(const o of [0,.3,-.3,.6,-.6,.9,-.9,1.3,-1.3])if(!lava(p.x+Math.sin(a+o)*6,p.z+Math.cos(a+o)*6)&&!lava(p.x+Math.sin(a+o)*10,p.z+Math.cos(a+o)*10)){bo=o;break;}
    if(bo===null||Math.abs(bo)>.65){jump=lava(p.x+Math.sin(a)*4.5,p.z+Math.cos(a)*4.5);let q=null;for(const o of [0,.25,-.25,.5,-.5,.8,-.8])for(const r of [14,18,22,26,30,34])if(!q&&!lava(p.x+Math.sin(a+o)*r,p.z+Math.cos(a+o)*r)&&!lava(p.x+Math.sin(a+o)*(r+3),p.z+Math.cos(a+o)*(r+3)))q=[o,r];if(q){p._o=a+q[0];p._r=r=>0;tx=p.x+Math.sin(p._o)*20;tz=p.z+Math.cos(p._o)*20;}}
    else{tx=p.x+Math.sin(a+bo)*20;tz=p.z+Math.cos(a+bo)*20;p._o=null;}
    for(const h of E.ham){const c=(E.t+h.ph)%3.2,D=Math.hypot(h.x-p.x,h.z-p.z);if(D<34&&D>14&&((h.x-p.x)*Math.sin(a)+(h.z-p.z)*Math.cos(a))>0&&c>.9&&c<2.5)go=0;}
    if(groundAt(p.x+Math.sin(a)*5,p.z+Math.cos(a)*5,p.y+14)>p.y+3)jump=1;}
   else if(p._o!=null){tx=p.x+Math.sin(p._o)*20;tz=p.z+Math.cos(p._o)*20;}}
  const dx=tx-p.x,dz=tz-p.z,q=Math.hypot(dx,dz)||1;TS.mx=go?(dx*rt[0]+dz*rt[1])/q:0;TS.my=go?(dx*fw[0]+dz*fw[1])/q:0;const K=V.KEYS;K.clear();if(jump&&p.ground&&n%4<2||!p.ground&&p.vy>10)K.add('Space');const hp=p.hp;gameStep(1/60);if(p.hp<hp){L.h+=hp-p.hp;}p.hp=5;
  if(i>best){best=i;bn=n;}if(n-bn>60*75)return JSON.stringify({stuck:[s.kind,s.seg,+s.t.toFixed(2)],p:[p.x/6,p.y/6,p.z/6].map(v=>+v.toFixed(1)),min:+(n/3600).toFixed(1),burns,log,dyn:!!p.onDyn});if(i>=S.length-8)break;}
 EM.burn=B;for(const k in log)log[k].t=Math.round(log[k].t/60);return JSON.stringify({done:i>=S.length-8,min:+(n/3600).toFixed(1),burns,log});}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        print(await pg.evaluate(JS, os.environ.get('HERO', 'momo'))); await b.close()
asyncio.run(main())
