"""World 4 with its overgrown enemies: every slime, bat, burr and beetle there is the crystal version, they move, burst when beaten, and come back after a reload. Pictures: shots/cf*.png"""
import os, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1100, 'height': 700}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        for lv in (2, 3, 4, 5):
            print(lv, await pg.evaluate("(l)=>{newGame('momo',l);ov(null);const c={};for(const e of __vox.G.en){const k=e.t+'>'+e.I.m.id;if(['slime','bat','burr','beetle'].includes(e.t))c[k]=(c[k]||0)+1;}return JSON.stringify(c);}", lv))
        r = await pg.evaluate("""()=>{newGame('momo',4);ov(null);const G=__vox.G,out={};G.state='play';
          for(const t of ['slime','bat','burr','beetle']){const p=G.p,e=spawnEnemy(t,p.x+18,p.z+6,t==='burr'?[p.x-30,p.x+40]:null);const an={};for(let i=0;i<240;i++){p.hp=9;gameStep(1/60);an[e.I.anim]=(an[e.I.anim]||0)+1;if(e.dead)break;}
            const n=G.fxs.filter(f=>f.anim).length;if(!e.dead)damage(e,99,0,0);const f=G.fxs.filter(f=>f.anim).pop();out[t]={id:e.I.m.id,an,moved:Math.round(Math.hypot(e.x-e.home[0],e.z-e.home[1])),dead:e.dead,shards:f&&f.id};for(let i=0;i<150;i++)gameStep(1/60);out[t].left=G.fxs.filter(f=>f.anim).length;}
          const b2=spawnEnemy('burr',G.p.x+90,G.p.z,[G.p.x+70,G.p.x+110]);gameStep(1/60);out.farBurr=b2.I.anim;return JSON.stringify(out);}""")
        print(r)
        for k, t in enumerate(['slime', 'bat', 'burr', 'beetle']):
            await pg.evaluate("""(t)=>{newGame('momo',4);ov(null);const G=__vox.G,p=G.p;G.state='paused';for(const [dx,dz] of [[14,12],[-14,14]]){const e=spawnEnemy(t,p.x+dx,p.z+dz,[0,1]);e.I.ry=.3;e.I.anim=t==='burr'?'Walk':'Move';}
              window.__camHook=c=>{c.tgt=[p.x,p.y+6,p.z+10];c.dist=95;c.yaw=.35;c.pitch=.5;};}""", t)
            await pg.wait_for_timeout(1500); await pg.screenshot(path=f'{ROOT}/shots/cf{k}.png')
        await pg.evaluate("""()=>{newGame('momo',4);ov(null);const G=__vox.G,p=G.p;const e=[...'abc'].map((_,i)=>spawnEnemy(['slime','burr','beetle'][i],p.x-16+i*16,p.z+16,[0,1]));for(const q of e)damage(q,99,0,0);for(const f of G.fxs)f.t=.45;G.state='paused';window.__camHook=c=>{c.tgt=[p.x,p.y+6,p.z+10];c.dist=95;c.yaw=.35;c.pitch=.5;};}""")
        await pg.wait_for_timeout(1200); await pg.screenshot(path=f'{ROOT}/shots/cf4.png')
        print('errors', errs[:3]); await b.close()
asyncio.run(main())
