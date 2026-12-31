"""Simulates every boss and mini boss: a bot circles and strikes; prints the states seen, how far the boss moved, hits taken, breaks, the result card,
and checks that being knocked out resets the fight and keeps the retry point outside the arena. ONLY=queen,wyrm to pick."""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
B = {'queen':1,'gloom':2,'matriarch':2,'wyrm':3,'shardback':4,'titan':4,'scorpk':5,'djinn':5,'jarl':6,'rime':6,'hound':7,'wyrml':7,'forge':7,'gkeep':8,'hollow':8}
JS = """([t,lvl])=>{const V=__vox,G=V.G,TS=V.TS;newGame('momo',lvl);ov(null);G.state='play';TS.mx=TS.my=TS.jump=0;const p=G.p,A=V.AR();let e=G.en.find(q=>q.t===t);
 const c=t==='matriarch'?{x:G.vault.x,z:G.vault.z,r:G.vault.R}:e.home?(['gloom','shardback','scorpk','jarl','hound','wyrml','gkeep'].includes(t)?{x:e.home[0],z:t==='jarl'?327.5*6:e.home[1],r:50}:{x:A.x*6,z:A.z*6,r:A.r*6}):0;
 // walk in from outside so a retry point exists
 const aE=t==='matriarch'||!['gloom','shardback','scorpk','jarl','hound','wyrml','gkeep'].includes(t)?A.aE:-Math.PI/2;const S=V.SAMP().concat(V.SB());let bi=0,bd=1e9;S.forEach((s,i)=>{const d=Math.abs(Math.hypot(s.x*6-c.x,s.z*6-c.z)-(c.r+34));if(d<bd&&s.kind!=='pit'){bd=d;bi=i;}});const s0=S[bi];p.x=s0.x*6;p.z=s0.z*6;p.y=groundAt(p.x,p.z,240)+.1;p.hp=5;
 const step=()=>{p.hp=Math.max(p.hp,4);if(G.frost)G.frost.cold=0;if(G.fr&&G.fr.av)G.fr.av=null;if(G.state==='cine')V.KEYS.add('KeyE');gameStep(1/60);V.KEYS.clear();};
 for(let i=0;i<150;i++)step();const out0=BK.hist.length;p.x=c.x+Math.cos(aE)*c.r*.35;p.z=c.z+Math.sin(aE)*c.r*.35;p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;for(let i=0;i<30;i++)step();if(t==='matriarch')e=G.vault.boss;if(!e)return 'no boss';
 const seen={},cp=[G.cp.x,G.cp.z];let mv=0,lx=e.x,lz=e.z,n=0,breaks=0,was=0,lh=0,hits=0,maxd=0;const M=e.max;
 const loop=(sec,dps)=>{const n1=n+sec*60;while(n<n1&&!e.dead){n++;const L=G.lockC;if(L&&n%2===0){const a=n/150,tx=L.x+Math.sin(a)*L.r*.6,tz=L.z+Math.cos(a)*L.r*.6,dx=tx-p.x,dz=tz-p.z,q=Math.hypot(dx,dz)||1,f=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],r=[-f[1],f[0]];TS.mx=(dx*r[0]+dz*r[1])/q;TS.my=(dx*f[0]+dz*f[1])/q;}
   if(n%35===0&&dps&&e.state!=='cine'&&!(dps===1&&e.hp<e.max*.5))damage(e,dps,0,0);const h=p.inv;step();if(p.inv>h+.8)hits++;const d=Math.hypot(e.x-lx,e.z-lz);if(d<60)mv+=d;lx=e.x;lz=e.z;if(L)maxd=Math.max(maxd,Math.hypot(e.x-L.x,e.z-L.z)/L.r);seen[e.state]=(seen[e.state]||0)+1;const b=e.brk>0||['dazed','stuck'].includes(e.state);if(b&&!was)breaks++;was=b;}};
 loop(45,1);const mid={sec:Math.round(n/60),moved:Math.round(mv/6),hits,breaks,hp:e.hp+'/'+M};
 // knocked out: must reset
 for(const k in V.KEYS)0;const st0=e.state;p.inv=0;p.roll=0;G.ride=null;for(let q=0;q<12&&!e.dead;q++){const f0=G.falls;p.inv=0;p.hp=.1;hurt(5,p.x+3,p.z);if(G.falls>f0)break;}const rs={hp:p.hp,at:Math.round(Math.hypot(p.x-c.x,p.z-c.z)/6),r:Math.round(c.r/6),lock:!!G.lockC,state:e.state,bhp:e.dead?'gone':e.hp};
 for(let i=0;i<60;i++)step();p.x=c.x+Math.cos(aE)*c.r*.35;p.z=c.z+Math.sin(aE)*c.r*.35;p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;TS.mx=TS.my=0;let w=0;for(;w<900;w++){step();if(t==='matriarch')e=G.vault.boss;if(!['wait','cine','intro'].includes(e.state)&&G.lockC)break;}n=0;
 let ult=0,uh=0;for(let g=0;g<14&&!ult&&!e.dead;g++){if(e.hp>e.max*.2)e.hp=Math.max(e.max*.2,e.hp-e.max*.12);const h0=hits;loop(5,0);if(e.ult){const n0=n;while(e.ult&&n-n0<700)loop(.25,0);ult=+((n-n0)/60).toFixed(1);uh=hits-h0;}}const worn=e.brk>0||['dazed','stuck','lunge','rise'].includes(e.state);
 while(!e.dead&&n<60*110)loop(5,3);for(let i=0;i<30||G.state==='cine'&&i<1200;i++)step();for(let i=0;i<60;i++)step();TS.mx=TS.my=0;return {...mid,ult,ultHits:uh,worn,out0,seen,maxd:+maxd.toFixed(2),reset:rs,retrySec:+(w/60).toFixed(1),killSec:Math.round(n/60),dead:e.dead,card:document.getElementById('bres').innerText.replace(/\\n+/g,' | '),portal:G.portalOpen};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for t in (os.environ.get('ONLY') or ','.join(B)).split(','):
            pg = await b.new_page(viewport={'width': 300, 'height': 200}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:400]))
            await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
            try: print(t, json.dumps(await pg.evaluate(JS, [t, B[t]])))
            except Exception as e: print(t, 'EXC', str(e)[:500])
            if errs: print('   errors', errs[:2])
            await pg.close()
        await b.close()
asyncio.run(main())
