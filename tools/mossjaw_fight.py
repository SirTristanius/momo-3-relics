import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':560,'height':440});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/models.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="model"]');await pg.wait_for_timeout(500)
    await ev("__vox.pick('wyrm','Idle');0");await pg.wait_for_timeout(500)
    await ev("const c=__vox.cam;c.auto=false;c.yaw=2.4;c.pitch=.55;c.dist=c.dist*.7;0");await pg.wait_for_timeout(900);await pg.screenshot(path=OUT+'/wyrm_head.png')
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await ev("newGame('rook',3);ov(null);__vox.G.state='play';0");await pg.wait_for_timeout(400)
    await ev("""const G=__vox.G,AR=__vox.AR();G.p.x=AR.x*6+3;G.p.z=AR.z*6+3+20;G.p.y=groundAt(G.p.x,G.p.z,200);G.p.hp=99;for(let i=0;i<20;i++)gameStep(1/60);0""")
    await ev("const G=__vox.G;for(let i=0;i<900&&(G.state!=='play'||G.wyrm.state==='cine');i++){if(G.cine)G.cine.t=999;gameStep(1/60);}0")
    r=await ev("""(()=>{const G=__vox.G,e=G.wyrm,p=G.p,h=[['max',e.max,e.hp]];let cd=0;for(let i=0;i<1500;i++){p.hp=99;const s0=e.state,hp0=e.hp;
       // stand on the shore 18 units in front of the head and swing about twice a second
       if(wyUp(e)){const [hx2,hz2]=tgtXZ(e);const a=Math.atan2(hx2-G.wyrm.home[0],hz2-G.wyrm.home[1]);}
       cd-=1/60;if(cd<=0&&wyUp(e)){cd=.5;const [hx2,hz2]=tgtXZ(e);const an=Math.random()*6.283;p.x=hx2+Math.sin(an)*14;p.z=hz2+Math.cos(an)*14;p.y=Math.max(groundAt(p.x,p.z,200),e.wy-2);p.ry=Math.atan2(hx2-p.x,hz2-p.z);hitArc(12,1.2,1,0);if(e.hp<hp0)h.push([i,e.state,+e.hp.toFixed(1)]);}
       gameStep(1/60);if(e.dead){h.push('DEAD at '+i);break;}}return h.slice(0,25);})()""")
    print(r)
    print(errs[:3]);await b.close()
asyncio.run(main())
