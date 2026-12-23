"""Film Rusty's hook in the real game, frame by frame from the side: small foe, big foe, ledge. Saves shots/hook_film.png (one row per case)."""
import os, asyncio
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SET = """w=>{window._x0=window._z0=undefined;newGame('rusty',6);__camHook=null;__vox.cam.yaw=Math.PI*1.25;ov(null);const V=__vox,G=V.G,p=G.p;G.state='play';G.gs=gearStats();G.storm=0;for(const e of G.en)e.dead=true;G.insts=G.insts.filter(I=>!G.en.some(e=>e.I===I));for(let i=0;i<20;i++)gameStep(1/60);const s=V.SAMP()[40],q=V.SAMP()[60],f=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)];{const A=V.AR();p.x=A.x*6-f[0]*20;p.z=A.z*6-f[1]*20;}p.y=groundAt(p.x,p.z,240)+.1;for(let i=0;i<10;i++)gameStep(1/60);if(w!=='ledge'){const e=spawnEnemy(w,p.x+f[0]*42,p.z+f[1]*42);e.hp=e.max=50;}
 const x=p.x+f[0]*18,z=p.z+f[1]*18,y=p.y+12;window.__camHook=null;const Y=V.cam.yaw+1.35;window.__camHook=c=>{c.yaw=Y;c.pitch=.38;c.dist=92;c.tgt=[x,y,z];};p.ry=Math.atan2(f[0],f[1]);V.TS.jump=1;for(let i=0;i<14;i++)gameStep(1/60);V.TS.jump=0;gameStep(1/60);V.TS.jump=1;gameStep(1/60);V.TS.jump=0;G.state='paused';}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 560, 'height': 420}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000); await pg.add_style_tag(content='#hud,header{display:none!important}')
        rows = []
        for w in ('slime', 'yeti', 'ledge'):
            await pg.evaluate(SET, w); row = []; await pg.wait_for_timeout(2500)
            for k in range(8):
                st = await pg.evaluate("n=>{window.__yaw=1;const G=__vox.G;G.state='play';for(let i=0;i<n;i++)gameStep(1/60);G.state='paused';return [G.p.hk&&G.p.hk.st,Math.round(Math.hypot(G.p.x-(window._x0??(window._x0=G.p.x)),G.p.z-(window._z0??(window._z0=G.p.z)))),Math.round(G.p.y)]}", 5); await pg.wait_for_timeout(900)
                await pg.screenshot(path='/tmp/_h.png'); row.append(Image.open('/tmp/_h.png').convert('RGB').resize((373, 280))); print(w, st, end=' ')
            rows.append(row); print()
        W = Image.new('RGB', (373 * 4, 280 * 6))
        for j, r in enumerate(rows): [W.paste(i, (373 * (k % 4), 280 * (j * 2 + k // 4))) for k, i in enumerate(r)]
        W.save(ROOT + '/shots/hook_film.png'); await b.close()
asyncio.run(main())
