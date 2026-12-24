"""Pictures of Emberforge Depths in the play camera: AT="seg:t,seg:t,..." (route segment and position), OUT=x.png, SIM=n (steps to run first), KEY=KeyW (held key)."""
import os, asyncio, io
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
AT = [a.split(':') for a in os.environ.get('AT', '1:0,3:.6,5:.5,8:.4,9:.5,12:.5,16:.5,20:.9,24:.5,28:.5,31:.3,35:.9').split(',')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 760, 'height': 520}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.evaluate("newGame('momo',7);ov(null);__vox.G.gs=gearStats();0"); ims = []
        for g, t in AT:
            print(g, t, await pg.evaluate('''([g,t,n,dist])=>{const V=__vox,G=V.G,p=G.p,s=EM.at(+g,+t);G.state='play';p.inv=99;p.hp=5;Object.assign(p,{x:s.x*6,z:s.z*6,vx:0,vy:0,vz:0});p.y=groundAt(p.x,p.z,360)+.2;buildNear(p.x,p.z,200,99);const c=V.cam;for(let i=0;i<n;i++){p.inv=99;p.hp=5;gameStep(1/60);}c.tgt=[p.x,p.y+8,p.z];c.dist=dist;G.state='paused';const st=EM.at(+g,+t);return [st.kind,Math.round(p.x/6),Math.round(p.z/6),Math.round(p.y/6*10)/10,G.falls,G.em.tide.st].join(' ');}''', [g, t, int(os.environ.get('SIM', 30)), float(os.environ.get('DIST', 170))]))
            await pg.wait_for_timeout(1200); ims.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
        n = int(os.environ.get('COLS', 3)); o = Image.new('RGB', (760 * n, 520 * -(-len(ims) // n)))
        for i, im in enumerate(ims): o.paste(im, (i % n * 760, i // n * 520))
        o.save(os.environ.get('OUT', ROOT + '/shots/ember.png')); await b.close()
asyncio.run(main())
