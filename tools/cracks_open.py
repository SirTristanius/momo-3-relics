"""Every secret cracked wall and every ice wall in all worlds, with each weapon type: hit it, check that the blocks are really gone, walk through,
reload the world and check that it is still open. Ice walls: nothing without fire; light the weapon at the nearest brazier, walk over, hit. LV=2,6 to pick."""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
H = open(ROOT + '/tools/frost_play.py').read().split('H = """')[1].split('"""')[0]
RUN = """([lv,i,weapon])=>{const V=__vox;try{localStorage.removeItem('momo3d-run');}catch(e){}RUN.clear&&RUN.clear(lv);V.SAVE().eq.weapon=weapon;newGame('momo',lv);ov(null);const G=V.G,p=G.p,K=G.lf.cracks[i];if(!K)return null;G.state='play';G.gs=gearStats();G.gs.jump=1;for(const e of G.en)e.dead=true;
 const was=K.broken,cy=K.y/6,solid=()=>K.cells.reduce((n,c)=>n+[0,1,2].filter(y=>V.gget(c[0],cy+y,c[1])>0).length,0),n0=solid();
 // free standing spots next to the wall, two on each side if there are any
 const free=(x,z)=>{for(const dy of [0,1,-1])if(V.gget(x,cy+dy-1,z)>0&&!V.gget(x,cy+dy,z)&&!V.gget(x,cy+dy+1,z))return cy+dy;return null;},inK=(x,z)=>K.cells.some(c=>c[0]===x&&c[1]===z);
 const spots=[];for(const c of K.cells)for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let k=1;while(inK(c[0]+dx*k,c[1]+dz*k))k++;const x=c[0]+dx*k,z=c[1]+dz*k,y=free(x,z);if(y==null)continue;let q=1;while(inK(x-dx*q,z-dz*q))q++;const y2=free(x-dx*q,z-dz*q);if(y2!=null)spots.push([x+.5,z+.5,y,-dx,-dz,q]);}
 if(!spots.length)return {i,melt:!!K.melt,spots:0,n0};const s=spots[Math.floor(spots.length/2)];
 const hit=()=>{for(let k=0;k<3&&!K.broken;k++){p.ry=Math.atan2(s[3],s[4]);V.TS.atk=1;T.step(30);V.TS.atk=0;T.step(30);}};let cold=null,fire=null,walked=null;
 if(K.melt){T.safe();T.at(s[0],s[1],s[2]);hit();cold=K.broken;const w=G.warm.slice().sort((a,b)=>Math.hypot(a[0]/6-s[0],a[1]/6-s[1])-Math.hypot(b[0]/6-s[0],b[1]/6-s[1]))[0];T.at((w[0]+(s[0]*6>w[0]?8:-8))/6,w[1]/6,w[2]/6);T.press('talk');fire=+G.fr.fire.toFixed(1);walked=T.go(s[0],s[1],1000);const left=+G.fr.fire.toFixed(1);fire=[fire,left];if(!walked)T.at(s[0],s[1],s[2]);}
 else{T.safe();T.at(s[0],s[1],s[2]);}
 hit();T.step(130);const n1=solid();let far=-9,why='';for(const s2 of spots){T.at(s2[0],s2[1],s2[2]);const a=[p.x,p.z];T.wish(s2[3],s2[4]);let f=0;for(let k=0;k<110;k++){T.safe();V.TS.jump=k%40>20&&k%40<32?1:0;T.step();f=Math.max(f,((p.x-a[0])*s2[3]+(p.z-a[1])*s2[4])/6);}T.stop();if(f-s2[5]>far-s[5]||far<0){far=f-s2[5]+s[5];why=[s2,LF.fenceHit?!!LF.fenceHit({x:(s2[0]+s2[3])*6,z:(s2[1]+s2[4])*6,y:s2[2]*6+1},2.3,10):0];}if(f>=s2[5]-.3)break;}
 T.at(s[0],s[1],s[2]);T.step(120);RUN.save&&RUN.save();newGame('momo',lv);ov(null);const K2=G.lf.cracks[i],n2=K2.cells.reduce((n,c)=>n+[0,1,2].filter(y=>V.gget(c[0],cy+y,c[1])>0).length,0);
 return {i,melt:!!K.melt,blocks:[n0,n1],through:+far.toFixed(1),need:s[5],at:why,noFire:cold,flame:fire,walked,afterReload:n2,ok:n0>0&&n1===0&&far>=s[5]-.3&&n2===0&&!cold&&walked!==false};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); bad = 0
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000); await pg.evaluate(H)
        for lv in [int(x) for x in os.environ.get('LV', '2,3,4,5,6').split(',')]:
            for i in range(6):
                rs = {}
                for w in os.environ.get('W', 'twig,pebble,clay,ash').split(','):
                    r = await pg.evaluate(RUN, [lv, i, w])
                    if r is None: break
                    rs[w] = r
                if not rs: break
                fails = {w: r for w, r in rs.items() if not r.get('ok')}; bad += len(fails)
                print('world', lv, 'wall', i, 'ice' if rs['twig']['melt'] else 'secret', 'PASS' if not fails else 'FAIL', json.dumps(rs['twig'] if not fails else fails), flush=True)
        print('FAILED' if bad or errs else 'ALL PASS', errs[:3]); await b.close()
asyncio.run(main())
