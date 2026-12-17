import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[];pg=await b.new_page(viewport={'width':400,'height':280});pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    await pg.goto('file://'+ROOT+'/'+sys.argv[1]);await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    ev=lambda js:pg.evaluate(js)
    await pg.click('#views button[data-v="play"]');await pg.wait_for_timeout(300)
    for lv,spots in [(1,{'dry':[33,189],'wet':[177,837]}),(3,{'dry':[33,189],'wet':[69,531]})]:
      await ev(f"newGame('rook',{lv});ov(null);__vox.G.state='play';for(let i=0;i<400;i++)buildNear(__vox.G.p.x,__vox.G.p.z,9999,1);0")
      for name,(x,z) in spots.items():
        await ev(f"const G=__vox.G;G.en.length=0;G.p.x={x};G.p.z={z};G.p.y=groundAt({x},{z},200);G.p.hp=99;window.__camHook=c=>{{c.tgt=[G.p.x,G.p.y+6,G.p.z];}};for(let i=0;i<400;i++)buildNear({x},{z},9999,1);0");await pg.wait_for_timeout(6000)
        r=await ev("""(()=>{const G=__vox.G;const ins=G.insts.filter(I=>{const cx=I.cx??I.x,cz=I.cz??I.z;return Math.hypot(cx-G.p.x,cz-G.p.z)<165;});let lights=0,water=0,chunks=0,tris=0;for(const I of ins){lights+=(I.m.lights||[]).length;if(I.m.id==='water'){water++;tris+=I.m.parts[0].mesh.n/3;}if(I.m.kind==='chunk')chunks++;}return {near:ins.length,lights,waterInst:water,waterTris:Math.round(tris),chunks,pt:G.pt.length,fx:G.fxs.length};})()""")
        r0=await ev("""new Promise(res=>{const QS=[WebGL2RenderingContext.prototype,WebGLRenderingContext.prototype];let v=0,c=0,bu=0;const O=QS.map(Q=>[Q.drawArrays,Q.bufferData]);QS.forEach((Q,i)=>{Q.drawArrays=function(m,f,n){v+=n;c++;return O[i][0].call(this,m,f,n);};Q.bufferData=function(a,b,u){bu+=(b&&b.byteLength)||0;return O[i][1].call(this,a,b,u);};});
          requestAnimationFrame(()=>{v=0;c=0;bu=0;requestAnimationFrame(()=>{QS.forEach((Q,i)=>{Q.drawArrays=O[i][0];Q.bufferData=O[i][1];});res({verts:v,calls:c,upKB:Math.round(bu/1024)});});});})""")
        print(lv,name,r,r0,flush=True)
    print(errs[:3]);await b.close()
asyncio.run(main())
