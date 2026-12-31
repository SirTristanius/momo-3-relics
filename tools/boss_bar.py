"""The boss health bar must be visible with the right name in every fight, also when your shadow has just woken up next to the arena, and gone after a restart of the world. B=queen,rime"""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LV = {'queen':1,'gloom':2,'matriarch':2,'wyrm':3,'shardback':4,'titan':4,'scorpk':5,'djinn':5,'jarl':6,'rime':6,'hound':7,'wyrml':7,'forge':7,'gkeep':8,'hollow':8}
JS = """([t,lvl,sh])=>{BK.f=null;const V=__vox,G=V.G;localStorage.removeItem('momo3d-run');newGame('momo',lvl);ov(null);G.state='play';G.gs=gearStats();const p=G.p,A=V.AR();let e=G.en.find(q=>q.t===t);const B=document.getElementById('boss'),N=document.getElementById('bossn');
 const mini=['gloom','shardback','scorpk','jarl','hound','wyrml','gkeep'].includes(t),c=t==='matriarch'?{x:G.vault.x,z:G.vault.z}:mini?{x:e.home[0],z:t==='jarl'?325*6:e.home[1]}:{x:A.x*6,z:A.z*6};
 const st=()=>{p.hp=5;p.inv=1;if(G.fr&&G.fr.av)G.fr.av=null;if(G.state==='cine')V.KEYS.add('KeyE');gameStep(1/60);V.KEYS.clear();};
 if(sh!=null){const s=GH.spawn(p.x+15,p.y,p.z,'momo',{...V.SAVE().eq},5);s.st=9;GH.wake(s);for(let k=0;k<sh;k++)st();}
 Object.assign(p,{x:c.x-14,z:c.z-10,vx:0,vy:0,vz:0});p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;if(sh!=null&&GH.cur){GH.cur.x=p.x+20;GH.cur.z=p.z;}
 for(let k=0;k<1500;k++){st();if(t==='matriarch')e=G.vault.boss||e;if(BK.f&&G.state==='play'&&!['wait','intro','cine'].includes(e.state))break;}
 let on=0;for(let k=0;k<300;k++){st();if(B.classList.contains('on')&&!N.textContent.startsWith('Shadow'))on++;}const name=N.textContent;newGame('momo',lvl);ov(null);G.state='play';for(let k=0;k<20;k++)gameStep(1/60);return [on+'/300',name,'after restart: '+(B.classList.contains('on')?'STILL THERE':'gone')];}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 220}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        for t in os.environ.get('B', ','.join(LV)).split(','):
            for sh in (None, 2, 120): print(t, 'no shadow' if sh is None else 'shadow awake for %d frames' % sh, json.dumps(await pg.evaluate(JS, [t, LV[t], sh])), flush=True)
        await b.close()
asyncio.run(main())
