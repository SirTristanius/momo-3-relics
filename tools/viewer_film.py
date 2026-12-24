"""Films a model in the viewer in real time (chain simulation included): python3 tools/viewer_film.py OUT.png COLS "id[@weapon]:Anim:yaw:pitch:zoom:seconds,seconds,..." ... (one row per spec)"""
import os, sys, asyncio, io
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); OUT, N, SPECS = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 520, 'height': 560}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: 'INVALID' in m.text and errs.append(m.text[:120]))
        # a clock of its own: every drawn frame is 1/40 s, however slow the machine is
        await pg.add_init_script("(()=>{let t=0;const R=window.requestAnimationFrame.bind(window);window.__go=1e9;performance.now=()=>t;window.requestAnimationFrame=f=>R(()=>{const w=()=>{if(window.__go>0){f(t);}else R(w);};w();});R(function k(){if(window.__go>0){t+=25;window.__go--;}R(k);});})()")
        await pg.goto('file://' + ROOT + '/models.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=240000)
        await pg.click('#views [data-v=model]'); await pg.evaluate("document.getElementById('panel').style.display='none';document.querySelector('.hint').style.display='none';0"); rows = []
        for s in SPECS:
            id_, an, yaw, pitch, zoom, ts = s.split(':'); m, _, w = id_.partition('@')
            await pg.evaluate("([m,w,an,y,p,z])=>{if(w)__vox.wep(w);__vox.pick(m,an);const c=__vox.cam;c.auto=false;c.yaw=y;c.pitch=p;c.dist/=z;window.__go=1;}", [m, w, an, float(yaw), float(pitch), float(zoom)]); t0 = 0; row = []
            for t in [float(k) for k in ts.split(',')]:
                n = max(1, round((t - t0) * 40)); t0 = t; await pg.evaluate(f"()=>{{window.__go={n};return new Promise(r=>{{const k=()=>window.__go<=0?setTimeout(r,60):setTimeout(k,20);k();}});}}")
                row.append(Image.open(io.BytesIO(await pg.screenshot(clip={'x': 0, 'y': 70, 'width': 520, 'height': 470}))).convert('RGB'))
            rows.append(row)
        c = Image.new('RGB', (520 * N, 470 * len(rows)))
        for j, r in enumerate(rows):
            for i, im in enumerate(r): c.paste(im, (i * 520, j * 470))
        c.save(OUT); print('saved', OUT, errs[:3]); await b.close()
asyncio.run(main())
