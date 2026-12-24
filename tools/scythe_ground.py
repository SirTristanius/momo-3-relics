"""How deep does the scythe dip into the floor? Lowest point of the weapon above the feet (world units) for every step of an attack. HERO=momo"""
import asyncio, os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
JS = '''([w,h,hold])=>{const V=__vox,G=V.G,S=V.SAVE();S.eq.weapon=w;V.newGame(h,1);ov(null);G.gs=gearStats();for(const e of G.en){e.dead=true;e.I.s=0;}const q=V.SAMP()[44],p=G.p;const x=q.x*6,z=q.z*6;p.x=x;p.z=z;p.y=groundAt(x,z,999)+.1;
 const pts=ARMS_PTS[w],o=[];for(let i=0;i<hold+70;i++){G.state='play';p.hp=5;p.inv=9;p.x=x;p.z=z;p.ry=1.7;const K=V.KEYS;K.clear();if(i>5&&(w==='sandmoon'?i%8<4:i<hold))K.add('KeyJ');gameStep(1/60);const I=G.insts.find(I=>I.player),P=pose(I),M=partMats(I,P),k=I.m.parts.findIndex(a=>a.n==='wep'),m=M[k];
  let lo=99;for(const [a,b,c] of pts){const y=m[1]*(a+4)+m[5]*(b+4)+m[9]*c+m[13]-p.y;if(y<lo)lo=y;}o.push(Math.round(lo*10)/10);}return o.join(' ');}'''
PTS = '''()=>{window.ARMS_PTS={};for(const id of ['harvest','sandmoon','molten']){const a=[];ARMS.build(id,(x,y,z)=>a.push([x+.5,y+.5,z+.5]));ARMS_PTS[id]=a;}}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 320, 'height': 240}); pg.on('pageerror', lambda e: print('ERR', str(e)[:300]))
        await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000); await pg.evaluate(PTS)
        for w, h in (('harvest', 70), ('sandmoon', 50), ('molten', 78)): print(w, await pg.evaluate(JS, [w, os.environ.get('HERO', 'momo'), h]))
        await b.close()
asyncio.run(main())
