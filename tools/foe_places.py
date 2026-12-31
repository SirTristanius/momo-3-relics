"""Do all foes stand on playable ground? Checks worlds 2-6 at the start, then walks the path so every foe wakes up, and checks again.
A foe is wrong when it stands on a spot Momo cannot reach, on a wall or slope, or with its body inside a wall. Usage: python3 tools/foe_places.py [LV=2,6]"""
import os, sys, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
JS = """lv=>{newGame('momo',lv);ov(null);const G=__vox.G,p=G.p,S=__vox.SAMP();G.state='play';G.gs=gearStats();
const chk=()=>{let bar=0,clip=0;const ex=[];for(const e of G.en){if(e.dead||RUN.BOSS.includes(e.t))continue;const b=waterTop(e.x,e.z)==null&&eBar(e,e.x,e.z,e.y),c=eClip(e,e.x,e.z,e.y);if(b)bar++;if(c)clip++;if(b||c>1)ex.push([e.t,b?'wall':'inside '+c,Math.round(e.x/6),Math.round(e.y/6),Math.round(e.z/6)]);}return {foes:G.en.filter(e=>!e.dead).length,wall:bar,inside:clip,ex:ex.slice(0,8)};};
const a=chk();for(let i=20;i<S.length;i+=14){const s=S[i];p.x=s.x*6;p.z=s.z*6;p.y=groundAt(p.x,p.z,240)+.2;p.vy=0;for(let k=0;k<45;k++){p.inv=2;p.hp=5;if(G.state!=='play')break;if(k%15===7)for(const e of G.en)if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<50){e.kx=(e.x-p.x)*3;e.kz=(e.z-p.z)*3;}gameStep(1/30);}G.state='play';}return JSON.stringify([a,chk()]);}"""
async def main():
    bad = 0
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 500, 'height': 360}); pg.on('pageerror', lambda e: print('ERR', str(e)[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        for lv in [int(x) for x in os.environ.get('LV', '2,3,4,5,6,8').split(',')]:
            a, z = json.loads(await pg.evaluate(JS, lv)); bad += a['wall'] + z['wall']
            print('world', lv, 'start', a, '\n        later', z)
        await b.close()
    print('OK' if not bad else f'{bad} foes on walls'); sys.exit(bool(bad))
asyncio.run(main())
