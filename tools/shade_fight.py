# dying: the curse, enemies that come back, your shadow, the run save, and a bot that fights the shadow with every weapon type
# WHAT=rules,fight  HERO=momo  W=ember,twig,...  LV=1..6
import asyncio, json, os
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
WHAT = os.environ.get('WHAT', 'rules,fight').split(',')
RULES = '''(lv)=>{const V=__vox,out={};localStorage.removeItem('momo3d-run');V.newGame('momo',lv);ov(null);const G=V.G;G.state='play';G.gs=gearStats();
 const S=n=>{for(let i=0;i<n;i++){if(G.state==='talk')G.state='play';gameStep(1/60);}},p=()=>G.p,die=()=>{p().inv=0;p().roll=0;p().hp=1;let k=0;while(G.falls===f0&&k++<40){p().inv=0;p().hp=1;hurt(9,p().x+3,p().z);}f0=G.falls;};let f0=G.falls;
 S(30);const m0=GH.max();G.gems=17;
 // beat three ordinary foes
 const foes=G.en.filter(e=>!RUN.BOSS.includes(e.t)&&!e.dead).slice(0,3);for(const e of foes)kill(e);out.log=GH.log.length;
 // stand somewhere along the way, then die
 const q=V.SAMP()[Math.floor(V.SAMP().length*.12)];Object.assign(p(),{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1,vy:0});S(60);const at=[p().x,p().z];die();
 const g=GH.cur;out.gems=[G.gems,g&&g.gems];out.hearts=[m0,GH.max(),p().hp];out.back=foes.map(e=>!e.dead&&e.hp===e.max&&G.insts.includes(e.I)).every(Boolean);out.ghostNearDeath=g&&Math.round(Math.hypot(g.x-at[0],g.z-at[1]));out.ghostFromCp=Math.round(Math.hypot(g.x-G.cp.x,g.z-G.cp.z));
 // second death: the old gems are gone, the shadow stays
 G.gems=5;const gx=g.x;die();out.second=[GH.cur===g,g.gems,g.x===gx,GH.max()];for(let k=0;k<6;k++)die();out.floor=GH.max();
 // run save round trip
 G.gems=3;S(120);RUN.save(true);const s=JSON.parse(localStorage.getItem('momo3d-run'))[lv];V.newGame('momo',lv);ov(null);G.state='play';f0=G.falls;out.loaded=[!!s.gh.g,!!GH.cur,GH.cur&&GH.cur.gems,GH.max(),G.gems];
 // a new checkpoint lifts the curse
 const c=G.cps.find(c=>!c.on);if(c){Object.assign(p(),{x:c.x,z:c.z,y:c.y+.1,vy:0});S(5);out.lift=[GH.max(),p().hp,G.curse];}
 const e=GH.cur,before=G.gems;e.gems=9;e.state='fight';e.hp=.1;e.bud=3;damage(e,2,0,0);out.won=[e.dead,GH.cur===null,G.gems-before,!G.insts.includes(e.I),document.getElementById('boss').classList.contains('on')];S(30);
 V.newGame('momo',lv,1);out.fresh=[G.curse];localStorage.removeItem('momo3d-run');return out;}'''
FIGHT = '''([h,w,sec,dodge])=>{const V=__vox,G=V.G,SV=V.SAVE();localStorage.removeItem('momo3d-run');SV.eq.weapon=w;V.newGame(h,1);SV.eq.weapon=w;ov(null);G.state='play';G.gs=gearStats();for(const e of G.en)e.dead=true;
 const q=V.SAMP()[8],p=G.p;Object.assign(p,{x:q.x*6,z:q.z*6,y:groundAt(q.x*6,q.z*6,999)+.1});GH.hist=[];const e=GH.spawn(p.x+20,groundAt(p.x+20,p.z,999),p.z+10,h,{...SV.eq},10);
 const K=V.KEYS,st={},r={h,w,hits:0,specials:0,rolls:0,swings:0,shots:0,maxd:0,fell:0};let t=0,ph=0,la=null,lr=0,lh=null,air=0,tp=0;const y0=e.hy;
 for(;t<sec&&!e.dead;t+=1/60){if(G.state!=='play')G.state='play';const dx=e.x-p.x,dz=e.z-p.z,D=Math.hypot(dx,dz)||1,ty=GH.wep().type,R={blade:12,spear:19,hammer:13,bow:45,flail:20,scythe:17,daggers:10}[ty];K.clear();
  // walk towards it in camera directions, swing in reach, sometimes roll when it winds up
  const f=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-f[1],f[0]];let mx=0,mz=0;if(D>R){mx=dx/D;mz=dz/D;}const iy=mx*f[0]+mz*f[1],ix=mx*rt[0]+mz*rt[1];if(iy>.38)K.add('KeyW');if(iy<-.38)K.add('KeyS');if(ix>.38)K.add('KeyD');if(ix<-.38)K.add('KeyA');
  if(D<R+3){p.ry=Math.atan2(dx,dz);tp+=1/60;if(ty==='flail'||['harvest','molten'].includes(GH.wep().id)?(tp%1.3)<.75:ty==='bow'?(tp%1.0)<.75:(tp%.24)<.1)K.add('KeyJ');}
  if(dodge&&e.q.atk&&!e.q.atk.hit&&e.q.atk.t>.1&&Math.random()<.04)K.add('KeyK');
  if(p.hp<3)p.hp=3;const h0=p.hp;gameStep(1/60);if(p.hp<h0)r.hits++;
  if(e.q.atk&&e.q.atk!==la){r.swings++;}la=e.q.atk;if(e.q.roll>0&&!(lr>0))r.rolls++;lr=e.q.roll;if((e.air||e.q.hk)&&!air)r.specials++;air=e.air||e.q.hk;st[e.state]=(st[e.state]||0)+1;r.maxd=Math.max(r.maxd,Math.round(Math.hypot(e.x-e.home[0],e.z-e.home[1])));if(e.y<y0-30)r.fell=1;}
 K.clear();r.sec=Math.round(t);r.dead=e.dead;r.left=Math.round(e.hp*10)/10;r.st=st;return r;}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 640, 'height': 420}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:500]))
        await pg.goto((ROOT / 'index.html').as_uri()); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000)
        if 'rules' in WHAT:
            for lv in [int(c) for c in os.environ.get('LV', '123456')]: print('world', lv, json.dumps(await pg.evaluate(RULES, lv)), flush=True)
        if 'fight' in WHAT:
            for h in os.environ.get('HERO', 'momo,rook,rusty').split(','):
                for w in os.environ.get('W', 'ember,twig,pebble,clay,ash').split(','): print(json.dumps(await pg.evaluate(FIGHT, [h, w, int(os.environ.get('SEC', 150)), 1])), flush=True)
        await b.close()
asyncio.run(main())
