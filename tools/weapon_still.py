import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':600,'height':520});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/models.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="model"]');await pg.wait_for_timeout(500)
    for i,y in enumerate([1.57,0.3,2.6]):
      await ev("__vox.pick('w_glowpick','Still');0");await pg.wait_for_timeout(400)
      await ev(f"const c=__vox.cam;c.auto=false;c.yaw={y};c.pitch=.2;c.dist=c.dist*1.35;c.tgt=[0,12,0];0");await pg.wait_for_timeout(700);await pg.screenshot(path=OUT+f'/wp_{i}.png')
    print(errs[:3]);await b.close()
asyncio.run(main())
