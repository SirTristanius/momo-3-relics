"""Render models from the viewer as a grid: one row per spec, one column per animation time.
Usage: python3 tools/model_shots.py OUT.png "id:Anim:t1,t2,t3[:yaw[:pitch[:zoom]]]" ...
Example: python3 tools/model_shots.py shots/sb.png "shardback:Walk:0,.2,.4,.6" "shardback:Roll:0,.3,.6:1.2"
Append "@js" to a spec to run JavaScript after the model is picked (e.g. to set a test variable).
Frames are taken by setting the instance's animation time (I.t) directly, so they are exact and repeatable."""
import os, sys, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = sys.argv[1]; SPECS = sys.argv[2:]
CW, CH = 300, 240

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 520, 'height': 440}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:600]))
        await pg.goto('file://' + ROOT + '/models.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.click('#views [data-v=model]'); await pg.wait_for_timeout(300); await pg.click('#ixx'); await pg.wait_for_timeout(300)
        await pg.evaluate("document.getElementById('panel').style.display='none';document.querySelector('.hint').style.display='none';0")
        rows = []
        for spec in SPECS:
            js = ''
            if '@' in spec: spec, js = spec.split('@', 1)
            parts = spec.split(':'); mid, anim = parts[0], parts[1] or ''; ts = [float(t) for t in parts[2].split(',')] if len(parts) > 2 and parts[2] else [0]
            yaw = float(parts[3]) if len(parts) > 3 and parts[3] else .7; pitch = float(parts[4]) if len(parts) > 4 and parts[4] else .35; zoom = float(parts[5]) if len(parts) > 5 and parts[5] else 1
            await pg.evaluate(f"__vox.pick('{mid}','{anim}');0"); await pg.wait_for_timeout(400)
            await pg.evaluate(f"(()=>{{const c=__vox.cam;c.auto=false;c.yaw={yaw};c.pitch={pitch};c.dist*= {1/zoom};window.__TT=null;}})()")
            if js: await pg.evaluate(js + ';0')
            row = []
            for t in ts:
                await pg.evaluate(f"window.__TT={t};0"); await pg.wait_for_timeout(250)
                fn = '/tmp/_ms.png'; await pg.screenshot(path=fn, clip={'x': 10, 'y': 70, 'width': 500, 'height': 360})
                im = Image.open(fn).resize((CW, int(CW * 360 / 500)))
                d = ImageDraw.Draw(im); d.rectangle([0, 0, 150, 14], fill=(0, 0, 0)); d.text((3, 2), f'{mid} {anim} {t}', fill=(255, 255, 0))
                row.append(im)
            rows.append(row)
        W = max(len(r) for r in rows) * CW; H = len(rows) * int(CW * 360 / 500)
        c = Image.new('RGB', (W, H), (255, 255, 255))
        for j, r in enumerate(rows):
            for i, im in enumerate(r): c.paste(im, (i * CW, j * int(CW * 360 / 500)))
        c.save(OUT); print('saved', OUT, errs[:3]); await b.close()
asyncio.run(main())
