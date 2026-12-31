"""Every boss ultimate against a bot that looks ahead and dodges by walking and jumping only (no roll): prints hits per ultimate.
0-1 hits = fair. ONLY=queen,rime to pick, N=3 repeats, SHOTS=dir saves a screenshot of each."""
import os, asyncio, json
from playwright.async_api import async_playwright
HERO = os.environ.get('HERO', 'momo')
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
B = {'queen':1,'gloom':2,'matriarch':2,'wyrm':3,'shardback':4,'titan':4,'scorpk':5,'djinn':5,'jarl':6,'rime':6,'hound':7,'wyrml':7,'forge':7,'gkeep':8,'hollow':8}
SETUP = """([t,lvl])=>{const V=__vox,G=V.G,TS=V.TS;newGame('HEROID',lvl);ov(null);G.state='play';const p=G.p,A=V.AR();let e=G.en.find(q=>q.t===t);
 const mini=['gloom','shardback','scorpk','jarl','hound','wyrml','gkeep'].includes(t),c=t==='matriarch'?{x:G.vault.x,z:G.vault.z}:mini?{x:e.home[0],z:e.home[1]}:{x:A.x*6,z:A.z*6};
 p.x=c.x-14;p.z=c.z-10;p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;
 window.ST=()=>{p.hp=5;if(G.frost)G.frost.cold=0;if(G.fr&&G.fr.av)G.fr.av=null;if(G.state==='cine')V.KEYS.add('KeyE');gameStep(1/60);V.KEYS.clear();};
 for(let i=0;i<900;i++){p.inv=1;ST();if(t==='matriarch'&&!e)e=G.vault.boss;}window.E0=e;return !!e&&!!G.lockC;}"""
RUN = """([t,stopAt])=>{const V=__vox,G=V.G,TS=V.TS,p=G.p,e=E0;let hits=0,n=0;const SPD=G.hero==='rusty'?28:32,by=[];if(!e.ult){e.ultT=0;e.brP=0;e.brk=0;e.hp=e.max*.3;if('ph' in e)e.ph=Math.max(e.ph||1,3);while(!e.ult&&n++<3000){p.inv=1;if(e.hp<e.max*.2)e.hp=e.max*.3;ST();}if(!e.ult)return 'never';p.inv=0;}
 const L=G.lockC,fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-fw[1],fw[0]];
 const risk=(x,z,tt)=>{let s=0;const U=e.ult,Q=U&&U.S;for(const h of G.haz){if(h.done||h.k==='pud')continue;const w=h.T-h.t;if(Math.abs(w-tt)<.09){const d=Math.hypot(x-h.x,z-h.z);if(d<10.5)s+=10;}}
  for(const o of G.orbs){const d=Math.hypot(o.x+o.vx*tt-x,o.z+o.vz*tt-z);if(d<9.5)s+=8;}
  const D=Math.hypot(x-e.x,z-e.z);if(t!=='titan'&&t!=='djinn'&&D<e.r+9)s+=6;if(t==='scorpk'&&D<20)s+=5;if(Math.hypot(x-L.x,z-L.z)>L.r-5)s+=3;
  if(G.em)for(const r of G.em.rgs)if(r.orb){const q=r.orb({t:r.t+tt,T:r.T});if(Math.hypot(q[0]-x,q[1]-z)<12)s+=8;}if(t==='hound'&&Q&&Q.a!=null&&U.t+tt*.62>1.9&&U.t<8)for(const g of [1,-1]){const a=Q.a+Q.v*.62*tt+g*1.02,rx=x-e.x,rz=z-e.z;if(rx*Math.sin(a)+rz*Math.cos(a)>0&&Math.abs(rx*Math.cos(a)-rz*Math.sin(a))<13)s+=8;}
  if(G.hg){for(const q of G.hg.thr)if(Math.abs(q.T-q.t-tt)<.09&&Math.hypot(x-q.x,z-q.z)<q.r+4)s+=10;if(t==='hollow'&&Q&&Q.P)s+=Math.max(0,Math.min(...Q.P.map(q=>Math.hypot(x-q[0],z-q[1])))-10)*.4;}
  if(t==='djinn'&&Q){const q=Math.hypot(Q.tx-Q.x,Q.tz-Q.z)||1,v=Math.min(q,23*tt);s+=Math.max(0,Math.hypot(x-Q.x-(Q.tx-Q.x)/q*v,z-Q.z-(Q.tz-Q.z)/q*v)-Q.r*.5);}
  if(t==='rime'&&Q&&Q.c&&Q.c.length){let b=1e9;for(const c of Q.c){const dx=c[0]-e.x,dz=c[1]-e.z,q=Math.hypot(dx,dz);b=Math.min(b,Math.hypot(c[0]+dx/q*15-x,c[1]+dz/q*15-z));}s+=b*.4;}return s;};
 let was=p.inv;while(e.ult&&n++<9000){if(stopAt&&e.ult.t>=stopAt)return {stop:1};if(n%4===0){let best=1e9,bm=[0,0];for(let k=-1;k<16;k++){const a=k*Math.PI/8,mx=k<0?0:Math.sin(a),mz=k<0?0:Math.cos(a);let s=k<0?0:.05;for(let q=1;q<=14;q++){const tt=q*.14;s+=risk(p.x+mx*SPD*tt,p.z+mz*SPD*tt,tt)*(1.25-tt*.6);}if(s<best){best=s;bm=[mx,mz];}}TS.mx=bm[0]*rt[0]+bm[1]*rt[1];TS.my=bm[0]*fw[0]+bm[1]*fw[1];
   if(t==='jarl'&&e.ult.S.a!=null){const a=Math.atan2(p.x-e.x,p.z-e.z),dir=e.ult.t<4.3?1:-1;let g=(a-e.ult.S.a)*dir;g=((g%6.283)+6.283)%6.283;TS.jump=g<.75&&e.ult.t>1?1:0;}}
  if(t==='wyrml'){TS.jump=G.em.rgs.some(r=>r.orb&&[.1,.2,.3].some(q=>{const c=r.orb({t:r.t+q,T:r.T});return Math.hypot(c[0]-p.x-p.vx*q,c[1]-p.z-p.vz*q)<11;}))?1:0;}
  const h=p.inv;ST();if(p.inv>h+.8){hits++;{const D=(o)=>Math.round(Math.hypot(o.x-p.x,o.z-p.z));if(t==='rime'&&e.ult&&window.DBG)by.push(['at',Math.round(p.x-e.x),Math.round(p.z-e.z),'pillars',e.ult.S.c.map(c=>[Math.round(c[0]-e.x),Math.round(c[1]-e.z)]),'y',Math.round(p.y-L.y||p.y)]);const c=[['boss',D(e)-e.r]];for(const o of G.orbs)c.push(['orb '+o.m,D(o)]);for(const q of G.haz)if(q.T-q.t<.15)c.push([q.k,D(q)]);for(const q of G.en)if(q!==e&&!q.dead)c.push([q.t,D(q)]);c.sort((a,b)=>a[1]-b[1]);by.push([+(e.ult?e.ult.t:9).toFixed(1),...c.slice(0,2).map(q=>q.join(':'))]);}}}TS.mx=TS.my=0;TS.jump=0;return {hits,by};}"""
async def main():
    N = int(os.environ.get('N', 3)); sh = os.environ.get('SHOTS')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for t in (os.environ.get('ONLY') or ','.join(B)).split(','):
            pg = await b.new_page(viewport={'width': 900, 'height': 640} if sh else {'width': 300, 'height': 200}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
            await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
            ok = await pg.evaluate(SETUP.replace('HEROID', HERO), [t, B[t]]); out = []
            if sh:
                await pg.evaluate(RUN, [t, 2.7]); await pg.evaluate("__vox.G.state='paused';0"); await pg.wait_for_timeout(3500); await pg.screenshot(path=f'{sh}/u_{t}.png'); await pg.evaluate("__vox.G.state='play';0")
            for _ in range(N): out.append(await pg.evaluate(RUN, [t, 0]))
            print(t, ok, json.dumps(out), flush=True); await pg.close()
        await b.close()
asyncio.run(main())
