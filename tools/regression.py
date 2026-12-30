import os
HERO = os.environ.get('HERO', 'rook')
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':400,'height':300});pg.set_default_timeout(150000);pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await pg.wait_for_timeout(300)
    for w in ['quake','clay','star']:
      for lv in [1,2,3,4,5,6]:
        await pg.evaluate(f"const S=__vox.SAVE();if(!S.wep.includes('{w}'))S.wep.push('{w}');S.eq.weapon='{w}';newGame('{HERO}',{lv});ov(null);__vox.G.state='play';for(let i=0;i<60;i++)gameStep(1/60);0")
        await pg.wait_for_timeout(300)
    # the model viewer is its own page
    await pg.goto('file://'+ROOT+'/models.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    for v in ['model','lineup','diorama']:
      await pg.click(f'#views button[data-v="{v}"]');await pg.wait_for_timeout(1200)
      for l in ['torch','sun']:
        await pg.click(f'#lights button[data-l="{l}"]');await pg.wait_for_timeout(300)
    print('errors',errs[:3]);await b.close()
asyncio.run(main())
