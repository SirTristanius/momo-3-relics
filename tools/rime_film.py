"""Film Rimefang in the real arena. ST=stalk,snap,wslam to pick, HP=.5 health share; saves shots/rime_film.png"""
import os, asyncio
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SET = """([st,hp])=>{BK.f=null;newGame('rusty',6);ov(null);const V=__vox,G=V.G,p=G.p,A=V.AR();G.state='play';G.gs=gearStats();for(const e of G.en)if(e.t!=='rime')e.dead=true;const e=window.E=G.rime;p.x=A.x*6-14;p.z=A.z*6-40;p.y=A.h*6+1;window.ST=n=>{for(let i=0;i<n;i++){p.inv=1;p.hp=5;G.frost.cold=0;if(G.state==='cine')V.KEYS.add('KeyE');if(BK.f)BK.f.az=9;gameStep(1/60);V.KEYS.clear();}};for(let k=0;k<900&&!(BK.f&&G.state==='play'&&e.state!=='cine');k++)ST(1);
 e.hp=e.max*hp;e.ph=hp>.66?1:hp>.33?2:3;e.I.plates=Math.ceil(hp*12);e.alt=0;e.x=A.x*6;e.z=A.z*6+20;p.x=e.x-30;p.z=e.z-44;p.y=A.h*6+1;e.state=st;e.st=0;e.fired=0;e.n=0;e.ck=0;e.wt=9;e.evT=9;e.I.ry=Math.atan2(p.x-e.x,p.z-e.z);G.haz=[];window.__camHook=c=>{c.dist=250;c.pitch=.55;c.tgt=[(E.x+p.x)/2,A.h*6+24,(E.z+p.z)/2];};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 640, 'height': 460}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000); await pg.add_style_tag(content='#hud,header{display:none!important}')
        T = {'stalk': [.3, .4, .4, .4], 'snap': [.4, .25, .35, .3], 'wslam': [.6, .3, .15, .3], 'tail': [.4, .3, .3, .3], 'swoop': [.3, .3, .3, .3]}; rows = []
        for st in os.environ.get('ST', 'stalk,snap,wslam').split(','):
            await pg.evaluate(SET, [st, float(os.environ.get('HP', 1))]); await pg.wait_for_timeout(3500); row = []
            for t in T.get(st, [.5, .5, .5, .5]):
                print(st, await pg.evaluate("n=>{__vox.G.state='play';ST(n);__vox.G.state='paused';return E.state}", round(t * 60))); await pg.wait_for_timeout(2800); await pg.screenshot(path='/tmp/_r.png'); im = Image.open('/tmp/_r.png').convert('RGB').resize((480, 345)); ImageDraw.Draw(im).text((8, 6), f'{st} +{t}', fill=(20, 20, 60)); row.append(im)
            rows.append(row)
        W = Image.new('RGB', (1920, 345 * len(rows))); [W.paste(i, (480 * k, 345 * j)) for j, r in enumerate(rows) for k, i in enumerate(r)]; W.save(ROOT + '/shots/rime_film.png'); await b.close()
asyncio.run(main())
