"""Film Tuskbreaker's attacks in the real fight. One row per attack. ST=sweep,rip RAGE=1 to pick; saves shots/tusk_film.png"""
import os, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); RG = int(os.environ.get('RAGE', 0))
SET = """([st,rg])=>{newGame('momo',6);ov(null);const V=__vox,G=V.G,p=G.p;G.state='play';G.gs=gearStats();G.gs.gems=0;for(const e of G.en)if(e.t!=='jarl')e.dead=true;const e=window.E=G.en.find(e=>e.t==='jarl');p.x=52.5*6;p.z=321*6;p.y=groundAt(p.x,p.z,23*6)+.1;window.ST=n=>{for(let i=0;i<n;i++){p.inv=1;p.hp=5;if(G.fr&&G.fr.av)G.fr.av=null;G.frost.cold=0;gameStep(1/60);}};ST(260);
 if(rg&&st!=='burst'){e.raged=1;e.I.bare=1;e.hp=e.max*.45;FR.hallBreak(e);}if(st==='burst')e.hp=e.max*.4;e.x=52.5*6;e.z=331*6;p.x=52.5*6-22;p.z=322*6;e.state=st;e.st=0;e.fired=0;e.wt=0;e.dg=null;e.I.ry=Math.atan2(p.x-e.x,p.z-e.z);G.haz=[];
 window.__camHook=c=>{c.dist=165;c.pitch=.55;c.tgt=[52.5*6,E.gy+14,327*6];};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 640, 'height': 460}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000); await pg.add_style_tag(content='#hud,header{display:none!important}')
        T = {'idle': [.1, .3, .3, .3], 'sweep': [.5, .5, .15, .2], 'throw': [.6, .5, .2, .8], 'slide': [.6, .5, .5, .5], 'flop': [.5, .4, .42, .25], 'rip': [.6, .4, .8, .35], 'burst': [1, .65, .6, 1.3]}; rows = []
        for st in os.environ.get('ST', 'sweep,throw,slide,flop,rip,burst').split(','):
            await pg.evaluate(SET, [st, RG]); row = []; await pg.wait_for_timeout(2500)
            for t in T[st]:
                k = .66 if RG and st not in ('burst', 'idle') else 1
                print(await pg.evaluate("n=>{__vox.G.state='play';ST(n);__vox.G.state='paused';return [E.state,__vox.G.fxs.map(f=>f.id+f.t.toFixed(1)).join()];}", round(t * k * 60))); await pg.wait_for_timeout(2600); await pg.screenshot(path='/tmp/_t.png'); im = Image.open('/tmp/_t.png').convert('RGB').resize((480, 345)); ImageDraw.Draw(im).text((8, 6), f'{st} +{t}', fill=(20, 20, 60)); row.append(im)
            rows.append(row)
        W = Image.new('RGB', (1920, 345 * len(rows))); [W.paste(i, (480 * k, 345 * j)) for j, r in enumerate(rows) for k, i in enumerate(r)]; W.save(ROOT + f'/shots/tusk_film{RG or ""}.png'); await b.close()
asyncio.run(main())
