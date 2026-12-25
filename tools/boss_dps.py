"""How fast does a boss fall to a player who only stands close and attacks? Prints seconds to kill and damage per second for each weapon. B=jarl,rime W=twig,quake SEC=120"""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LV = {'queen':1,'gloom':2,'matriarch':2,'wyrm':3,'shardback':4,'titan':4,'scorpk':5,'djinn':5,'jarl':6,'rime':6,'hound':7,'wyrml':7,'forge':7}
JS = """([t,lvl,w,sec])=>{BK.f=null;const V=__vox,G=V.G,TS=V.TS;localStorage.removeItem('momo3d-run');V.SAVE().eq.weapon=w;newGame('momo',lvl);ov(null);G.state='play';G.gs=gearStats();const p=G.p,A=V.AR();let e=G.en.find(q=>q.t===t);
 const mini=['gloom','shardback','scorpk','jarl','hound','wyrml'].includes(t),c=t==='matriarch'?{x:G.vault.x,z:G.vault.z}:mini?{x:e.home[0],z:t==='jarl'?325*6:e.home[1]}:{x:A.x*6,z:A.z*6};p.x=c.x-14;p.z=c.z-10;p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;
 const st=()=>{p.hp=5;p.inv=2;if(G.frost)G.frost.cold=0;if(G.fr&&G.fr.av)G.fr.av=null;if(G.state==='cine')V.KEYS.add('KeyE');gameStep(1/60);V.KEYS.clear();if(G.state==='dead'||G.state==='over')G.state='play';};
 let k=0;for(;k<1500;k++){st();if(t==='matriarch'&&!e)e=G.vault.boss;if(BK.f&&G.state==='play'&&!['wait','intro','cine'].includes(e.state))break;}
 const h0=e.hp;let n=0,brk=0,was=0;const fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-fw[1],fw[0]],bow=['pebble','thorn','comet','brambow'].includes(w);
 for(;n<sec*60&&!e.dead;n++){const dx=e.x-p.x,dz=e.z-p.z,q=Math.hypot(dx,dz)||1,far=q>(bow?60:e.r+8),m=far?1:.02;TS.mx=(dx*rt[0]+dz*rt[1])/q*m;TS.my=(dx*fw[0]+dz*fw[1])/q*m;if(!far)p.ry=Math.atan2(dx,dz);TS.atk=/dag$/.test(w)?+(w!=='boltdag'||n%138<100):w==='molten'?+(n%150<104):w==='harvest'?+(n%112<64):w==='icestar'?+(n%180<96):w==='minerflail'?+(n%118<68):w==='geodeflail'?+(n%92<56):n%12<6?1:0;st();if(e.brk>0&&!was)brk++;was=e.brk>0;}
 TS.mx=TS.my=TS.atk=0;const s=n/60;return {sec:+s.toFixed(1),dps:+((h0-Math.max(0,e.hp))/s).toFixed(2),hp:h0,left:Math.max(0,e.hp),breaks:brk,dead:e.dead};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 200, 'height': 150}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:200]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        ws = os.environ.get('W', 'twig,ember,moon,scim,rimeblade,clay,quake,star,glowpick,ash,tide,prism').split(',')
        for t in os.environ.get('B', 'jarl,rime').split(','):
            for w in ws: print(t, w, json.dumps(await pg.evaluate(JS, [t, LV[t], w, int(os.environ.get('SEC', 90))])), flush=True)
        await b.close()
asyncio.run(main())
