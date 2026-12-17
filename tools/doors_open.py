import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':400,'height':300});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    for lv in [2,3,4,5]:
      await ev(f"newGame('rook',{lv});ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(800)
      r=await ev("""(()=>{const G=__vox.G,gg=__vox.gget,out=[];for(const d of G.lf.doors){const blk=()=>{let n=0,ids=new Set();for(const [cx,cz] of d.cells)for(let y=d.y0;y<d.y0+d.h;y++){const v=gg(cx,y,cz);if(v){n++;ids.add(v);}}return [n,[...ids].join('/')];};out.push({id:d.id,kind:d.kind,w:d.w,h:d.h,ax:d.ax,state:d.state,before:blk(),y0:d.y0,c:d.c});LF.openDoor(d,true);}return out;})()""")
      await ev('for(let i=0;i<300;i++)gameStep(1/60);0')
      r2=await ev("""(()=>{const G=__vox.G,gg=__vox.gget;return G.lf.doors.map(d=>{let n=0,ids=new Set();for(const [cx,cz] of d.cells)for(let y=d.y0;y<d.y0+d.h;y++){const v=gg(cx,y,cz);if(v){n++;ids.add(v);}}return [d.state,n,[...ids].join('/'),+d.I.open.toFixed?.(2)];});})()""")
      for a,bb in zip(r,r2):print(lv,a,bb)
    print(errs[:3]);await b.close()
asyncio.run(main())
