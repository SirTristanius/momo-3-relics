"""Run save: play part of Thornwood (world 3), change lots of state, reload the page,
press Continue and check that everything came back (position, boss health, doors,
gems, chests, kills, checkpoint, quests). Also checks Restart wipes the save."""
import os, json, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LVL = int(os.environ.get('LVL', '3'))

STATE = """(()=>{const G=__vox.G,L=G.lf,p=G.p,boss=G.en.find(e=>RUN.BOSS.includes(e.t));return {
 lvl:G.lvl,pos:[p.x,p.y,p.z].map(v=>Math.round(v)),hp:p.hp,gems:G.gems,
 dead:G.en.slice(0,G.n0.en).filter(e=>e.dead).length,boss:boss?[boss.t,boss.hp,boss.max,boss.state]:null,
 got:G.pk.slice(0,G.n0.pk).filter(k=>k.got).length,chests:G.chests.filter(c=>c.open).length,
 cps:G.cps.filter(c=>c.on).length,cp:G.cp&&[Math.round(G.cp.x),Math.round(G.cp.z)],
 doors:L?L.doors.map(d=>d.state[0]).join(''):'',levers:L?L.levers.filter(l=>l.on).length:0,
 inv:L?L.inv:null,quests:L?L.quests.map(q=>q.state[0]).join(''):'',
 insts:G.insts.length};})()"""

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,
              args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--allow-file-access-from-files'])
        ctx = await b.new_context(viewport={'width': 640, 'height': 480})
        errs = []
        pg = await ctx.new_page(); pg.on('pageerror', lambda e: errs.append(e.stack[:300]))
        url = 'file://' + ROOT + '/index.html'
        await pg.goto(url); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        ev = pg.evaluate
        await ev("localStorage.removeItem('momo3d-run');const S=__vox.SAVE();S.hero='rook';S.tut=1;localStorage.setItem('momo3d-gear',JSON.stringify(S));0")
        await pg.click('#views button[data-v="play"]'); await pg.wait_for_timeout(300)
        await ev(f"newGame('rook',{LVL});ov(null);__vox.G.state='play';__vox.G.gs=gearStats();0")
        # change a lot of state
        await ev("""(()=>{const G=__vox.G,L=G.lf,p=G.p;
          for(let i=0;i<12;i++){const k=G.pk[i];if(k&&!k.got){k.got=true;G.gems++;G.insts=G.insts.filter(I=>I!==k.I);}}
          let n=0;for(const e of G.en){if(!RUN.BOSS.includes(e.t)&&!e.dead&&n<3){kill(e);n++;}}
          const boss=G.en.find(e=>RUN.BOSS.includes(e.t));if(boss)boss.hp=Math.round(boss.max*.4);
          const c=G.chests.find(c=>!c.open&&c.tier!=='epic');if(c)openChest(c);
          if(L){const d=L.doors.find(d=>d.kind==='key'&&d.state==='closed');if(d)LF.openDoor(d,true);if(L.levers[0])L.levers[0].on=true;L.inv.seal=1;
            const q=L.quests.find(q=>q.state==='offer');if(q)q.state='active';}
          const cp=G.cps[1]||G.cps[0];if(cp){cp.on=true;G.cp={x:cp.x,y:cp.y,z:cp.z};}
          for(let i=0;i<240;i++)gameStep(1/60);
          // walk somewhere along the route: pick a later route sample on dry ground
          const S=__vox.SAMP();for(let i=Math.floor(S.length*.45);i<S.length;i++){const s=S[i],x=s.x*6,z=s.z*6,g=groundAt(x,z,999);if(g>0&&waterTop(x,z)==null&&!G.en.some(e=>!e.dead&&Math.hypot(e.x-x,e.z-z)<40)){p.x=x;p.z=z;p.y=g;p.vy=0;break;}}
          p.hp=Math.max(1,p.hp-2);for(let i=0;i<60;i++)gameStep(1/60);return RUN.save();})()""")
        before = await ev(STATE)
        saved = await ev("!!RUN.get(__vox.G.lvl)")
        # reload and continue
        await pg.reload(); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.click('#views button[data-v="play"]'); await pg.wait_for_timeout(600)
        info = await ev("document.getElementById('startinfo').innerText")
        await ev("document.getElementById('go').click();0"); await pg.wait_for_timeout(500)
        await ev("for(let i=0;i<30;i++)gameStep(1/60);0")
        after = await ev(STATE)
        keys = ['lvl', 'pos', 'hp', 'gems', 'dead', 'boss', 'got', 'chests', 'cps', 'cp', 'doors', 'levers', 'inv', 'quests']
        print('saved:', saved, '| start card:', info.replace('\n', ' / '))
        bad = 0
        for k in keys:
            a, c = before[k], after[k]
            if k == 'pos': ok = all(abs(x - y) <= 2 for x, y in zip(a, c))
            elif k == 'boss': ok = (a is None and c is None) or (a[:3] == c[:3])
            else: ok = a == c
            bad += not ok
            print(('ok  ' if ok else 'DIFF'), k, a, '->', c)
        await pg.screenshot(path=os.path.join(ROOT, 'shots', 'run_save.png'))
        # restart wipes the save
        await ev("document.getElementById('restart').click();0"); await pg.wait_for_timeout(300)
        r = await ev("[!!RUN.get(__vox.G.lvl),__vox.G.gems,__vox.G.en.filter(e=>e.dead).length]")
        print('after restart (save, gems, dead):', r)
        print('errors:', errs[:3]); print('FAIL' if bad or errs or r[0] else 'PASS')
        await b.close()
asyncio.run(main())
