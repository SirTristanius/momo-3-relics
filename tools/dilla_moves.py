"""Dilla's moves with real input: jump height and reach against Momo and Rook, dash and slam damage, roll, hero switch; SHOTS=dir saves the screens."""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); SH = os.environ.get('SHOTS')
AIR = """(h)=>{newGame(h,5);ov(null);const V=__vox,G=V.G,p=G.p,K=V.KEYS,TS=V.TS;G.state='play';G.gs=gearStats();G.en.length=0;G.storm=0;const s=V.SAMP()[12];
 // jump from an invisible ledge high above the ground and measure until the same height is reached again
 const go=run=>{p.x=s.x*6;p.z=s.z*6;p.y=groundAt(p.x,p.z,240)+75;p.vx=p.vz=0;p.vy=0;p.jumps=0;p.ground=false;p.coyote=.2;p.dash=p.slam=0;const f=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)];if(run){p.vx=f[0]*HM[h];p.vz=f[1]*HM[h];}
  const y0=p.y,sx=p.x,sz=p.z;let top=0,n=0,ph=0;TS.my=run?1:0;TS.jump=1;for(;n<400;n++){if(!ph&&p.vy<8&&n>5){TS.jump=0;ph=1;}else if(ph===1){TS.jump=1;ph=2;}gameStep(1/60);G.gust=0;top=Math.max(top,p.y-y0);if(n>8&&p.y<=y0&&p.vy<=0)break;}const r=[top/6,Math.hypot(p.x-sx,p.z-sz)/6,n/60];TS.jump=TS.my=0;gameStep(1/60);return r;};
 const HM={momo:34,rook:40,dilla:32};const a=go(0),b=go(1);return {height:+a[0].toFixed(2),reach:+b[1].toFixed(1),air:+b[2].toFixed(2)};}"""
FIGHT = """()=>{newGame('dilla',2);ov(null);const V=__vox,G=V.G,p=G.p,TS=V.TS;G.state='play';G.gs=gearStats();for(let i=0;i<20;i++)gameStep(1/60);const out={hearts:p.hp};
 const foe=(dx,dz)=>{const e=spawnEnemy('beetle',p.x+dx,p.z+dz);e.hp=e.max=50;e.sleep=0;return e;};const clear=()=>{for(const e of G.en)e.dead=true;p.inv=0;p.rollCd=0;TS.mx=TS.my=TS.jump=TS.roll=0;for(let i=0;i<50;i++)gameStep(1/60);p.inv=0;};
 const at=[p.x,p.y,p.z],home=()=>{p.x=at[0];p.y=at[1]+.1;p.z=at[2];p.vx=p.vy=p.vz=0;};const fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)];
 clear();home();let e=foe(fw[0]*16,fw[1]*16);TS.my=1;TS.roll=1;gameStep(1/60);TS.roll=0;let n=0;while(p.roll>0&&n++<90)gameStep(1/60);out.roll={dmg:50-e.hp,sec:+(n/60).toFixed(2),hurt:out.hearts-p.hp};
 clear();home();p.hp=6;e=foe(fw[0]*26,fw[1]*26);TS.jump=1;for(let i=0;i<9;i++)gameStep(1/60);TS.jump=0;gameStep(1/60);TS.my=1;TS.jump=1;gameStep(1/60);out.dashOn=p.dash>0;TS.jump=0;let y0=p.y,up=0;n=0;while(p.dash>0&&n++<60){gameStep(1/60);up=Math.max(up,p.y-y0);}out.dash={dmg:50-e.hp,climb:+up.toFixed(1)};
 clear();home();p.hp=6;e=foe(12,4);const e2=foe(-60,0);TS.jump=1;for(let i=0;i<16;i++)gameStep(1/60);TS.jump=0;TS.roll=1;gameStep(1/60);TS.roll=0;out.slamOn=p.slam;n=0;while(p.slam&&n++<120)gameStep(1/60);out.slam={near:50-e.hp,far:50-e2.hp,stun:+(e.stun||0).toFixed(1),sec:+(n/60).toFixed(2),hp:p.hp};
 clear();home();const b=foe(0,0);b.x=p.x;b.z=p.z;p.y+=30;p.jumps=1;p.ground=false;p.coyote=0;TS.roll=1;gameStep(1/60);TS.roll=0;n=0;while(n++<70)gameStep(1/60);out.slamOnTop=50-b.hp;return out;}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1100, 'height': 700}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
        async def shot(n, w=3500):
            if SH: await pg.wait_for_timeout(w); await pg.screenshot(path=f'{SH}/h_{n}.png')
        for h in ('momo', 'rook', 'dilla'): print(h, json.dumps(await pg.evaluate(AIR, h)))
        print(json.dumps(await pg.evaluate(FIGHT)))
        if SH:
            await pg.evaluate("localStorage.clear();0"); await pg.reload(); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
            await pg.click('#go'); await pg.wait_for_timeout(1500); await pg.keyboard.press('d'); await pg.wait_for_timeout(900); await pg.keyboard.press('d'); await shot('choose', 6000); await pg.click('#chgo'); await shot('tut', 4000); print('chosen', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp]"))
            await pg.keyboard.press('Escape'); await shot('pause', 2500); await pg.click('#hsw2 [data-h=rook]'); print('switched', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp,__vox.G.pI.m.name||'']")); await pg.click('#hsw2 [data-h=dilla]'); print('back', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp]"))
            await pg.reload(); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000); await shot('start', 3500)
            await pg.click('#golo'); await shot('loadout', 3000)
        print('errors', errs); await b.close()
asyncio.run(main())
