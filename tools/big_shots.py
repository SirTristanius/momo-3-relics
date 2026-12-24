"""Like model_shots.py, but few and large: python3 tools/big_shots.py OUT.png COLS "id[@weapon]:Anim:t:yaw:pitch:zoom" ... (one 760x600 picture per spec)."""
import os, sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); OUT, N, SPECS = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 800, 'height': 700}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto('file://' + ROOT + '/models.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.click('#views [data-v=model]'); await pg.wait_for_timeout(300)
        if os.environ.get('TORCH'): await pg.evaluate("__vox.setLight('torch');0")
        await pg.evaluate("document.getElementById('panel').style.display='none';document.querySelector('.hint').style.display='none';0"); ims = []
        for s in SPECS:
            q = (s.split(':') + [''] * 6)[:6]; yaw, pitch, zoom = float(q[3] or .5), float(q[4] or .3), float(q[5] or 1)
            await pg.evaluate("([id,an])=>{const [m,w]=id.split('@');if(w)__vox.wep(w);__vox.pick(m,an);}",[q[0],q[1]]); await pg.wait_for_timeout(300)
            await pg.evaluate(f"(()=>{{const c=__vox.cam;c.auto=false;c.yaw={yaw};c.pitch={pitch};c.dist*={1/zoom};window.__TT={float(q[2] or 0)};}})()"); await pg.wait_for_timeout(350)
            await pg.screenshot(path='/tmp/_bs.png', clip={'x': 20, 'y': 70, 'width': 760, 'height': 600}); ims.append(Image.open('/tmp/_bs.png').convert('RGB'))
        c = Image.new('RGB', (760 * N, 600 * ((len(ims) + N - 1) // N)))
        for i, im in enumerate(ims): c.paste(im, (i % N * 760, i // N * 600))
        c.save(OUT); print('saved', OUT, errs[:3]); await b.close()
asyncio.run(main())
