"""All heroes with real input: jump height and reach, pits on the main path of every world, Rusty's hook (small foe, big foe, ledge), hero switch; SHOTS=dir saves the screens."""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); SH = os.environ.get('SHOTS')
AIR = """(h)=>{newGame(h,5);ov(null);const V=__vox,G=V.G,p=G.p,K=V.KEYS,TS=V.TS;G.state='play';G.gs=gearStats();G.en.length=0;G.storm=0;const s=V.SAMP()[12];
 // jump from an invisible ledge high above the ground and measure until the same height is reached again
 const go=run=>{p.x=s.x*6;p.z=s.z*6;p.y=groundAt(p.x,p.z,240)+75;p.vx=p.vz=0;p.vy=0;p.jumps=0;p.ground=false;p.coyote=.2;p.hk=null;p.tk=null;const f=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)];if(run){p.vx=f[0]*HM[h];p.vz=f[1]*HM[h];}
  const y0=p.y,sx=p.x,sz=p.z;let top=0,n=0,ph=0;TS.my=run?1:0;TS.jump=1;for(;n<400;n++){if(!ph&&p.vy<8&&n>5){TS.jump=0;ph=1;}else if(ph===1){TS.jump=1;ph=2;}gameStep(1/60);G.gust=0;top=Math.max(top,p.y-y0);if(n>8&&p.y<=y0&&p.vy<=0)break;}const r=[top/6,Math.hypot(p.x-sx,p.z-sz)/6,n/60];TS.jump=TS.my=0;gameStep(1/60);return r;};
 const HM={momo:34,rook:40,rusty:30};const a=go(0),b=go(1);return {height:+a[0].toFixed(2),reach:+b[1].toFixed(1),air:+b[2].toFixed(2)};}"""
HOOK = """()=>{newGame('rusty',2);ov(null);const V=__vox,G=V.G,p=G.p,TS=V.TS;G.state='play';G.gs=gearStats();for(let i=0;i<20;i++)gameStep(1/60);const out={hearts:p.hp};
 const at=[p.x,p.y,p.z],fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],reset=()=>{for(const e of G.en)e.dead=true;TS.mx=TS.my=TS.jump=TS.roll=0;p.x=at[0];p.y=at[1]+.1;p.z=at[2];p.vx=p.vy=p.vz=0;p.hkCd=0;p.inv=0;p.hp=7;p.hk=null;for(let i=0;i<30;i++)gameStep(1/60);p.ry=Math.atan2(fw[0],fw[1]);};
 const foe=(t,d)=>{const e=spawnEnemy(t,p.x+fw[0]*d,p.z+fw[1]*d);e.hp=e.max=50;e.sleep=0;return e;};
 const thr=()=>{const s=[];TS.jump=1;for(let i=0;i<14;i++)gameStep(1/60);TS.jump=0;gameStep(1/60);TS.jump=1;gameStep(1/60);TS.jump=0;let n=0;while(n++<150){if(p.hk&&s[s.length-1]!==p.hk.st)s.push(p.hk.st);if(!p.hk&&n>5)break;gameStep(1/60);}return [s.join('>'),+(n/60).toFixed(2)];};const D=e=>Math.round(Math.hypot(e.x-p.x,e.z-p.z));
 reset();let e=foe('slime',45);let r=thr();out.small={states:r,dmg:50-e.hp,distance:D(e),stun:+(e.stun||0).toFixed(1),hurt:7-p.hp};
 reset();e=foe('yeti',45);r=thr();out.big={states:r,dmg:50-e.hp,distance:D(e),hurt:7-p.hp};
 reset();e=foe('bat',45);r=thr();out.bat={states:r,dmg:50-e.hp,distance:D(e),hurt:7-p.hp};
 reset();const x0=p.x,z0=p.z;r=thr();for(let i=0;i<60;i++)gameStep(1/60);out.ledge={states:r,blocks:+(Math.hypot(p.x-x0,p.z-z0)/6).toFixed(1)};return out;}"""
PITS = """([h,lv])=>{newGame(h,lv);ov(null);const V=__vox,G=V.G,p=G.p,TS=V.TS,S=V.SAMP();G.state='play';G.gs=gearStats();for(const e of G.en)e.dead=true;const y=q=>groundAt(q.x*6,q.z*6,240),bad=q=>{const g=y(q);return g<-900||g<q.h*6-20||g<14;},res=[];
 const cr=V.cam.yaw,f=[-Math.sin(cr),-Math.cos(cr)],r=[-f[1],f[0]];
 for(let i=2;i<S.length-2;i++)if(!bad(S[i-1])&&bad(S[i])){let j=i;while(j<S.length-1&&bad(S[j]))j++;const a=S[i-1],b=S[j],gap=Math.hypot(a.x-b.x,a.z-b.z);if(gap>10||gap<1.5){i=j;continue;}let ok=false;
  for(const wait of [20,14,26,30]){const k=Math.min(i-1,Math.max(0,i-6)),dx=(b.x-a.x)/gap,dz=(b.z-a.z)/gap;p.x=a.x*6-dx*14;p.z=a.z*6-dz*14;let g=groundAt(p.x,p.z,y(a)+14);if(g<-900){p.x=a.x*6;p.z=a.z*6;g=y(a);}p.y=g+.1;p.vx=p.vy=p.vz=0;p.hk=null;p.hkCd=0;p.jumps=0;p.hp=5;p.inv=0;TS.jump=0;const f0=G.falls;let st=0,n=0,c=0;
   for(;n<260;n++){const tx=b.x*6+dx*5-p.x,tz=b.z*6+dz*5-p.z,q=Math.hypot(tx,tz)||1;TS.mx=(tx*r[0]+tz*r[1])/q;TS.my=(tx*f[0]+tz*f[1])/q;
    if(st===0&&p.ground&&(p.x/6-a.x)*dx+(p.z/6-a.z)*dz>-.35){st=1;TS.jump=1;c=0;}else if(st===1&&++c>=wait){TS.jump=0;st=2;}else if(st===2){TS.jump=1;st=3;}gameStep(1/60);G.gust=0;if(G.falls>f0)break;if(p.ground&&(p.x/6-b.x)*dx+(p.z/6-b.z)*dz>-1&&p.y>=y(b)-14){ok=true;break;}}
   TS.jump=TS.mx=TS.my=0;gameStep(1/60);if(ok)break;}
  res.push([+gap.toFixed(1),ok?1:0]);i=j;}return res;}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 1100, 'height': 700}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
        async def shot(n, w=3500):
            if SH: await pg.wait_for_timeout(w); await pg.screenshot(path=f'{SH}/h_{n}.png')
        for h in ('momo', 'rook', 'rusty'): print(h, json.dumps(await pg.evaluate(AIR, h)))
        print(json.dumps(await pg.evaluate(HOOK)))
        for lv in range(1, 7): print('pits world', lv, {h: await pg.evaluate(PITS, [h, lv]) for h in ('momo', 'rook', 'rusty')})
        if SH:
            await pg.evaluate("localStorage.clear();0"); await pg.reload(); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
            await pg.click('#go'); await pg.wait_for_timeout(1500); await pg.keyboard.press('d'); await pg.wait_for_timeout(900); await pg.keyboard.press('d'); await shot('choose', 6000); await pg.click('#chgo'); await shot('tut', 4000); print('chosen', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp]"))
            await pg.keyboard.press('Escape'); await shot('pause', 2500); await pg.click('#hsw2 [data-h=rook]'); print('switched', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp,__vox.G.pI.m.name||'']")); await pg.click('#hsw2 [data-h=rusty]'); print('back', await pg.evaluate("[__vox.SAVE().hero,__vox.G.p.hp]"))
            await pg.reload(); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000); await shot('start', 3500)
            await pg.click('#golo'); await shot('loadout', 3000)
        print('errors', errs); await b.close()
asyncio.run(main())
