import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':400,'height':300});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    for lv,did in [(2,'m_key'),(3,'t_key'),(4,'c_key'),(5,'w_key')]:
      await ev(f"newGame('rook',{lv});ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(300)
      await ev(f"""const G=__vox.G,d=LF.door('{did}'),f=[Math.sin(d.I.ry),Math.cos(d.I.ry)];G.en.length=0;G.lf.inv.dkey=1;G.p.x=d.x+f[0]*9;G.p.z=d.z+f[1]*9;G.p.y=groundAt(G.p.x,G.p.z,99);G.p.vx=G.p.vz=0;0""")
      await pg.keyboard.down('e');await ev("for(let i=0;i<2;i++)gameStep(1/60);0");await pg.keyboard.up('e')
      st=await ev(f"LF.door('{did}').state")
      await ev("for(let i=0;i<200;i++)gameStep(1/60);0")
      r=await ev(f"""(()=>{{const G=__vox.G,d=LF.door('{did}'),f=[Math.sin(d.I.ry),Math.cos(d.I.ry)],out=[];for(const k of [1.5,0,-1.5,-3]){{const o={{x:d.x+f[0]*k*6,z:d.z+f[1]*k*6}};o.y=groundAt(o.x,o.z,99);out.push([k,+(o.y-d.y).toFixed(1),hits(o,2.3,10)?'HIT':'ok']);}}return [d.state,G.lf.inv.dkey,out];}})()""")
      print(lv,did,'after E:',st,r)
    print(errs[:3]);await b.close()
asyncio.run(main())
