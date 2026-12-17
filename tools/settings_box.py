import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':int(sys.argv[1]),'height':int(sys.argv[2])});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    await ev("newGame('rook',1);ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(800)
    await pg.keyboard.down('Escape');await pg.wait_for_timeout(250);await pg.keyboard.up('Escape');await pg.wait_for_timeout(800)
    print('state',await ev("__vox.G.state"),await ev("document.getElementById('pause').classList.contains('on')"))
    await pg.screenshot(path=OUT+'/set_'+sys.argv[1]+'.png')
    await pg.click('#sets [data-k=gfx] [data-v=low]');await pg.click('#sets [data-k=keys] [data-v="0"]');await pg.click('#sets [data-k=light] [data-v=torch]')
    await pg.fill('#set_sv','40');await pg.dispatch_event('#set_sv','input');await pg.click('#sets [data-k=music] [data-v="0"]')
    await pg.wait_for_timeout(400)
    print(await ev("[localStorage.getItem('momo3d-set'),localStorage.getItem('momo3d-gfx'),document.querySelector('#gfx [data-g=low]').getAttribute('aria-pressed'),document.querySelector('#lights [data-l=torch]').getAttribute('aria-pressed'),getComputedStyle(document.getElementById('keyhelp')).display]"))
    await pg.screenshot(path=OUT+'/set2_'+sys.argv[1]+'.png')
    await pg.click('#setreset');await pg.wait_for_timeout(300)
    print('reset',await ev("[localStorage.getItem('momo3d-set'),localStorage.getItem('momo3d-gfx'),getComputedStyle(document.getElementById('keyhelp')).display]"))
    await pg.keyboard.down('Escape');await pg.wait_for_timeout(250);await pg.keyboard.up('Escape');await pg.wait_for_timeout(500)
    print('after esc',await ev("__vox.G.state"))
    print(errs[:3]);await b.close()
asyncio.run(main())
