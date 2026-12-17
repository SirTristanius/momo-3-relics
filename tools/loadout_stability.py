import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,sys,time
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':int(sys.argv[1]),'height':int(sys.argv[2])});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/'+sys.argv[3]);await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    await pg.evaluate("newGame('rook',1);ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(500)
    await pg.keyboard.press('l');await pg.wait_for_timeout(1500)
    r=await pg.evaluate("""(()=>{const inv=document.querySelector('#loadout .inv'),bx=()=>{const r=inv.getBoundingClientRect();return [Math.round(r.y),Math.round(r.height)].join(',');},d=document.getElementById('ldet');const out=[bx()];let m=0;
      for(const b of [...document.querySelectorAll('#litems .tile')]){renderDet(b.dataset.i);out.push(bx());const o=d.style.height;d.style.height='auto';d.style.overflow='visible';m=Math.max(m,d.getBoundingClientRect().height);d.style.height=o;d.style.overflow='';}
      return {boxes:[...new Set(out)],maxDet:m};})()""")
    print(sys.argv[3],'immediate',r,flush=True)
    await pg.wait_for_timeout(1500)
    print('after fit tick',await pg.evaluate("(()=>{const r=document.querySelector('#loadout .inv').getBoundingClientRect();return [Math.round(r.y),Math.round(r.height)];})()"))
    await pg.screenshot(path=OUT+'/lo_'+sys.argv[3][:4]+'.png')
    print(errs[:3]);await b.close()
asyncio.run(main())
