import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
IDS=['door_key_mine','door_gate_crystal','greatdoor','vaultdoor','door_key_thorn','door_gate_dunes']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':520,'height':420});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/models.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="model"]');await pg.wait_for_timeout(500)
    for i in IDS:
      for o in [0,.5,1]:
        await ev(f"__vox.pick('{i}','Idle');0");await pg.wait_for_timeout(300)
        await ev(f"const c=__vox.cam;c.auto=false;c.yaw=.6;c.pitch=.35;c.dist=c.dist*.75;0")
        await ev(f"(window.__PVo={o});0")
        await pg.wait_for_timeout(500);await pg.screenshot(path=OUT+f'/dm_{i}_{int(o*10)}.png')
    print(errs[:3]);await b.close()
asyncio.run(main())
