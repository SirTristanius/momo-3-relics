import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':1100,'height':700});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/models.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await pg.click('#views button[data-v="lineup"]');await pg.wait_for_timeout(2500)
    await pg.screenshot(path=OUT+'/ln.png')
    await pg.evaluate("const c=__vox.cam;c.auto=false;c.dist=420;c.pitch=.5;c.yaw=0;c.tgt=[0,0,60];0");await pg.wait_for_timeout(1500);await pg.screenshot(path=OUT+'/ln2.png')
    print(errs[:3]);await b.close()
asyncio.run(main())
