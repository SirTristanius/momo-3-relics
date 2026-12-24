"""Films the flail attacks in the real game, one rendered picture per game step (the chain follows the drawn hand). W=minerflail OUT=x.png AT=4,40,60 (steps to keep) HOLD=70 (steps the button is held) WALK=1"""
import asyncio, os, io
from pathlib import Path
from playwright.async_api import async_playwright
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent; W = os.environ.get('W', 'minerflail'); AT = [int(k) for k in os.environ.get('AT', '4,50,76,84,90,96,104,130').split(',')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 520, 'height': 430}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:500]))
        await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.evaluate('''([w,h,hold,walk])=>{const V=__vox,G=V.G,S=V.SAVE();S.eq.weapon=w;V.newGame(h,1);ov(null);G.gs=gearStats();for(const e of G.en){e.dead=true;e.I.s=0;}for(const I of G.insts)if(I.m.kind==='villager')I.s=0;
          const q=V.SAMP()[44],p=G.p;Object.assign(p,{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1});const x=p.x,z=p.z;window.__E=[[17,2],[14,-12]].map(([a,b])=>spawnEnemy('slime',x+a,z+b));for(const e of __E){e.hp=e.max=50;}document.getElementById('hud').style.display='none';
          window.__camHook=c=>{c.dist=%s;c.tgt=[x+4,p.y+7,z];c.pitch=.45;c.yaw=3.6;};let n=0;window.__one=()=>{n++;G.state='play';p.hp=5;if(!walk){p.ry=1.7;p.x=x;p.z=z;}const K=V.KEYS;K.clear();if(n>3&&n<hold)K.add('KeyJ');if(walk)K.add('KeyD');for(const e of __E){e.x=e.home[0];e.z=e.home[1];}gameStep(1/60);G.pI.t+=1/60;G.state='paused';return n;};}''' % os.environ.get('DIST', '66'), [W, os.environ.get('HERO', 'momo'), int(os.environ.get('HOLD', '72')), int(os.environ.get('WALK', '0'))])
        ims = []
        for i in range(1, max(AT) + 1):
            await pg.evaluate('()=>{__one();return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));}')
            if i in AT: ims.append(Image.open(io.BytesIO(await pg.screenshot(clip={'x': 0, 'y': 56, 'width': 520, 'height': 374}))).convert('RGB'))
        c = Image.new('RGB', (520 * 4, 374 * ((len(ims) + 3) // 4)))
        for i, im in enumerate(ims): c.paste(im, (i % 4 * 520, i // 4 * 374))
        c.save(os.environ.get('OUT', ROOT / 'shots/flail.png')); await b.close()
asyncio.run(main())
