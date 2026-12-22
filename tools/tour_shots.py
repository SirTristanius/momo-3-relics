"""World tour (loading screen / start card background): one screenshot per biome. BI=0,3 picks biomes, OUT=dir, POS=0..1 position inside the biome."""
import os, asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
OUT = Path(os.environ.get('OUT', ROOT / 'shots')); OUT.mkdir(exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        errs = []; pg = await b.new_page(viewport={'width': 1000, 'height': 600})
        pg.on('pageerror', lambda e: errs.append(str(e)[:400])); pg.on('console', lambda m: m.type == 'error' and 'ERR_' not in m.text and errs.append(m.text[:300]))
        await pg.add_init_script("window.__bootTest=1")
        await pg.goto((ROOT / 'index.html').as_uri())
        await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=300000)
        await pg.keyboard.press('Space'); await pg.wait_for_timeout(900)
        await pg.add_style_tag(content='#start{display:none!important}')
        for bi in [int(x) for x in os.environ.get('BI', '0,1,2,3,4,5,6,7,8,9').split(',')]:
            await pg.evaluate(f"TOUR.go({bi});TOUR.z=TOUR.lockLen()*{os.environ.get('POS', '.35')};0")
            await pg.wait_for_function('TOUR.primed&&TOUR.t-TOUR.born>1&&TOUR.front>1e8', timeout=200000)
            await pg.screenshot(path=str(OUT / f'tour{bi}.png'))
        print('errors', errs[:5]); await b.close()
asyncio.run(main())
