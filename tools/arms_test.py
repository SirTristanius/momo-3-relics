"""Flails, scythes and daggers in play: damage, effects, no errors, time to beat a dummy; the bot also fights the shadow with them. FILM=1 writes shots/arms.png."""
import asyncio, os, io, json
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
IDS = os.environ.get('W', 'minerflail,geodeflail,icestar,harvest,sandmoon,molten,irondag,venomdag,boltdag,broad,bulwark,shift,titanaxe,colhammer,twig,ember,clay,ash').split(',')
RUN = '''([w,h])=>{const V=__vox,G=V.G,S=V.SAVE();localStorage.removeItem('momo3d-run');S.eq.weapon=w;V.newGame(h,1);ov(null);G.state='play';G.gs=gearStats();for(const e of G.en){e.dead=true;e.I.s=0;}
 const q=V.SAMP()[44],p=G.p;Object.assign(p,{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1});const K=V.KEYS,ty=GH.wep().type,o={w};
 const E=[[0,13],[6,16],[-7,15]].map(([a,b])=>spawnEnemy('owl',p.x+a,p.z+b));for(const e of E){e.hp=e.max=60;e.sleep=1;e.cool=99;}const h0=E.map(e=>e.hp);let t=0;
 for(;t<8;t+=1/60){for(const e of E){e.stun=Math.max(e.stun||0,0);e.x=e.home[0];e.z=e.home[1];e.cool=99;}p.inv=9;K.clear();p.ry=0;if(w==='molten'||w==='titanaxe'?(t%2.5)<1.4:ty==='flail'||w==='harvest'?(t%1.6)<1.0:w==='boltdag'?(t%2.3)<1.7:ty==='daggers'?true:(t%.22)<.1)K.add('KeyJ');if(Math.hypot(p.x-q.x*6,p.z-q.z*6)>7){p.x=q.x*6;p.z=q.z*6;}gameStep(1/60);p.I;G.pI.t+=1/60;}
 K.clear();o.dps=E.map((e,i)=>Math.round((h0[i]-Math.max(0,e.hp))/8*10)/10);o.insts=G.insts.length;
 // fireflies / kills
 for(const e of E){e.dead=true;e.I.s=0;}const F=[[0,12],[5,15],[-6,14],[2,40],[-3,48]].map(([a,b])=>spawnEnemy('slime',p.x+a,p.z+b));for(let i=0;i<300;i++){p.inv=9;K.clear();p.ry=0;if(ty==='flail'||w==='harvest'||w==='molten'||w==='titanaxe'?(i%130)<84:w==='boltdag'?(i%138)<100:ty==='daggers'?true:(i%13)<6)K.add('KeyJ');gameStep(1/60);}K.clear();o.killed=F.filter(e=>e.dead).length;
 p.atk=null;S.eq.weapon='twig';for(let i=0;i<5;i++)gameStep(1/60);o.left=G.insts.filter(I=>/^f[bk]_/.test(I.m.id)).length;S.eq.weapon=w;return JSON.stringify(o);}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 560, 'height': 420}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:500]))
        await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        if not os.environ.get('FILM'):
            for w in IDS: print(await pg.evaluate(RUN, [w, os.environ.get('HERO', 'momo')]), flush=True)
        else:
            from PIL import Image
            N, W, H = 6, 420, 315; sheet = Image.new('RGB', (W * N, H * len(IDS)))
            for r, w in enumerate(IDS):
                await pg.evaluate('''([w,h])=>{const V=__vox,G=V.G,S=V.SAVE();S.eq.weapon=w;V.newGame(h,1);ov(null);G.state='play';G.gs=gearStats();for(const e of G.en){e.dead=true;e.I.s=0;}for(const I of G.insts)if(I.m.kind==='villager')I.s=0;const q=V.SAMP()[17],p=G.p;Object.assign(p,{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1});window.__E=[[15,-3],[13,-11],[8,-15]].map(([a,b])=>spawnEnemy('slime',p.x+a,p.z+b));for(const e of __E){e.hp=e.max=50;}document.getElementById('hud').style.display='none';
                  const ty=GH.wep().type;window.__n=0;window.__S=n=>{G.state='play';for(let i=0;i<n;i++){__n++;p.inv=0;p.hp=5;p.ry=2.1;p.x=q.x*6;p.z=q.z*6;const K=V.KEYS;K.clear();if(ty==='flail'||w==='harvest'||w==='molten'||w==='titanaxe'?__n<84:(__n%13)<6)K.add('KeyJ');for(const e of __E){e.x=e.home[0];e.z=e.home[1];}p.inv=.01;gameStep(1/60);p.inv=0;}G.state='paused';};window.__camHook=c=>{c.dist=74;c.tgt=[p.x+5,p.y+8,p.z-4];c.pitch=.55;c.yaw=3.93;};}''', [w, os.environ.get('HERO', 'momo')])
                fl = 'flail' in w or w == 'icestar'; hold = w != 'icestar'
                for c, n in enumerate([30, 26, 14, 6, 8, 16] if fl else [24, 30, 36, 12, 14, 12] if w=='titanaxe' else [12, 26, 33, 38, 8, 8] if w=='shift' else [16, 8, 6, 8, 8, 12] if w=='colhammer' else [16, 6, 26, 14, 12, 12] if w in ('harvest', 'sandmoon', 'molten') else [5, 9, 12, 10, 8, 8]):
                    await pg.evaluate('n=>__S(n)', n); await pg.evaluate('()=>{window.__f=0;const g=()=>{window.__f++;requestAnimationFrame(g)};requestAnimationFrame(g)}'); await pg.wait_for_function('window.__f>2', timeout=60000)
                    im = Image.open(io.BytesIO(await pg.screenshot())).convert('RGB').resize((W, H)); sheet.paste(im, (c * W, r * H))
            sheet.save(os.environ.get('OUT', ROOT / 'shots/arms.png'))
        await b.close()
asyncio.run(main())
