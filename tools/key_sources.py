"""Every key door must have a door key ('dkey') that really exists in its level: maze K cell, chest item, lock-in reward or loose item."""
import os, asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(); await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        r = await pg.evaluate("""[2,3,4,5,6].map(l=>{if(!LF.defs[l])return [l,0,0];const S=LF.defs[l](),n=(S.doors||[]).filter(d=>d.kind==='key').length;
          const k=(S.mazes||[]).reduce((a,m)=>a+m.rows.join('').split('K').length-1,0)+(S.chests||[]).filter(c=>c.item==='dkey').length+(S.lockins||[]).filter(c=>c.item==='dkey').length+(S.items||[]).filter(c=>c.kind==='dkey').length;return [l,n,k];})""")
        bad = [x for x in r if x[2] < x[1]]
        for l, n, k in r: print(f'world {l}: key doors {n}, door keys {k}')
        print('FAIL' if bad else 'PASS', bad); await b.close()
asyncio.run(main())
