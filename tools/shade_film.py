# films the shadow's moves in play: rows = hero:weapon, columns = moments. OUT=shots/shade_film.png
import asyncio, os, io
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
ROWS = os.environ.get('ROWS', 'momo:ember:wait,momo:ember:fight,rook:clay:fight,momo:pebble:fight,rook:twig:special,momo:twig:special,rusty:ash:special').split(',')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 560, 'height': 400}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:400]))
        await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
        W, H, N = 420, 300, 5; sheet = Image.new('RGB', (W * N, H * len(ROWS)))
        for r, row in enumerate(ROWS):
            h, w, m = row.split(':')
            await pg.evaluate('''([h,w,m])=>{const V=__vox,G=V.G,SV=V.SAVE();localStorage.removeItem('momo3d-run');V.newGame(h,1);SV.eq.weapon=w;V.newGame(h,1);ov(null);G.state='play';G.gs=gearStats();for(const e of G.en){e.dead=true;e.I.s=0;}
             const q=V.SAMP()[14],p=G.p;Object.assign(p,{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1});GH.hist=[];const D=m==='special'?34:15,e=GH.spawn(p.x+D*.8,groundAt(p.x+D*.8,p.z+D*.6,999),p.z+D*.6,h,{...SV.eq},10);
             e.q.ry=Math.atan2(p.x-e.x,p.z-e.z);window.__camHook=c=>{c.dist=70;c.tgt=[(p.x+e.x)/2,p.y+8,(p.z+e.z)/2];c.pitch=.55;};document.getElementById('hud').style.display='none';
             window.__S=n=>{for(let i=0;i<n;i++){if(m!=='wait'){if(e.state==='wait'){e.state='fight';e.st=0;e.cool=0;e.mv=m==='special'?0:9;}}else e.st=0;p.hp=4;G.state='play';p.inv=m==='wait'?9:-1;p.ry=Math.atan2(e.x-p.x,e.z-p.z);gameStep(1/60);}G.state='paused';};__S(20);}''', [h, w, m])
            for c in range(N):
                await pg.evaluate('()=>{window.__f=0;const g=()=>{window.__f++;requestAnimationFrame(g)};requestAnimationFrame(g)}')
                await pg.wait_for_function('window.__f>2', timeout=60000)
                im = Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').resize((W, H)); sheet.paste(im, (c * W, r * H)); ImageDraw.Draw(sheet).text((c * W + 6, r * H + 4), row, fill='red')
                await pg.evaluate('n=>__S(n)', {'wait': 30, 'fight': 13, 'special': 13}[m])
        sheet.save(os.environ.get('OUT', ROOT / 'shots/shade_film.png')); await b.close()
asyncio.run(main())
