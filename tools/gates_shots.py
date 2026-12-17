import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,sys
from playwright.async_api import async_playwright
CASES=[(2,'vault'),(2,'m_key'),(3,'thorn'),(3,'t_key'),(4,'c_gate'),(4,'great'),(5,'sun'),(5,'w_key')]
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':640,'height':480});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    tag=sys.argv[1] if len(sys.argv)>1 else 'a'
    for lv,did in CASES:
      await ev(f"newGame('rook',{lv});ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(400)
      info=await ev(f"""(()=>{{const G=__vox.G,d=LF.door('{did}');const s=d.flip===false?1:-1;const dx=d.ax==='x'?0:1,dz=d.ax==='x'?1:0;const ry=d.I.ry;const fx=Math.sin(ry),fz=Math.cos(ry);G.en.length=0;
        G.p.x=d.x+fx*4*6;G.p.z=d.z+fz*4*6;G.p.y=groundAt(G.p.x,G.p.z,99);G.p.ry=Math.atan2(d.x-G.p.x,d.z-G.p.z);G.pI.ry=G.p.ry;window.__camHook=c=>{{c.tgt=[d.x,d.y+10,d.z];c.yaw=Math.PI*1.25;c.pitch=.9;c.dist=130;}};return [d.x,d.z,ry,G.p.x,G.p.z,G.p.y,d.y];}})()""")
      await pg.wait_for_timeout(1200);await ev("__vox.G.state='paused';0");await pg.wait_for_timeout(300)
      await pg.screenshot(path=OUT+f'/gs_{tag}_{lv}_{did}.png');print(lv,did,[round(v,1) for v in info])
    print(errs[:3]);await b.close()
asyncio.run(main())
