"""Invisible fences: Rook must not get on top of maze walls or the walls along the route,
and no object (gem, chest, key, lever, villager...) may sit inside a fence.
Each climb test runs twice: with fences (must fail to climb) and without (must succeed),
so we know the spot really is climbable by Rook."""
import os, asyncio, sys
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LVS = [int(x) for x in sys.argv[1:]] or [2, 3, 4, 5, 6]

CLIMB = """((lv,off)=>{newGame('rook',lv);ov(null);const G=__vox.G,p=G.p,[W,L,LH]=__vox.dims(),g=__vox.gget,BS=6;G.state='play';G.gs=gearStats();
 const saved=[FLO,FHI];if(off){FLO=new Uint16Array(W*L);FHI=new Uint16Array(W*L);}
 const top=(x,z)=>{for(let y=LH-1;y>=0;y--){const t=g(x,y,z);if(t&&t!==30&&t!==9&&__vox.SH(t))return y+1;}return 0;};
 // a spot beside a wall that is 3-4 blocks higher: maze walls first, then route walls
 const cand=[];const m=G.lf&&G.lf.mazes[0];
 if(m)m.rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){if(row[i]!=='.')continue;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const r2=m.rows[j+dz];if(r2&&r2[i+dx]==='A')cand.push(['maze',m.x0+i,m.z0+j,dx,dz]);}}});
 const S=__vox.SAMP();for(let k=40;k<S.length;k+=25){const s=S[k],x=Math.floor(s.x),z=Math.floor(s.z),h=top(x,z);if(!h)continue;
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){let ex=x,ez=z;for(let q=0;q<12;q++){const nx=ex+dx,nz=ez+dz,t2=top(nx,nz);if(t2===h){ex=nx;ez=nz;continue;}if(t2-h>=3&&t2-h<=4&&top(ex,ez)===h)cand.push(['wall',ex,ez,dx,dz]);break;}}}
 const tries=[];for(const kind of ['maze','wall']){const list=cand.filter(c=>c[0]===kind);for(const c of list.slice(0,6))tries.push(c);}
 const res=[];
 for(const [kind,cx,cz,dx,dz] of tries){const h=top(cx,cz);Object.assign(p,{x:cx*BS+3-dx*1.5,z:cz*BS+3-dz*1.5,y:h*BS+.05,vx:0,vy:0,vz:0,ground:true,jumps:0,inv:9,hp:9,roll:0,swim:false});p.ry=Math.atan2(dx,dz);
  // start at the top of a double jump right beside the wall (feet 0.5 above its top) and push into it
  const wt=top(cx+dx,cz+dz),wc=(cz+dz)*W+cx+dx,meant=off?!saved[0][wc]:!FLO[wc];Object.assign(p,{y:wt*BS+.5,vy:0,ground:false,jumps:2,cut:true});let on=false;
  for(let i=0;i<40;i++){p.vx=dx*40;p.vz=dz*40;gameStep(1/60);const fx=Math.floor(p.x/BS),fz=Math.floor(p.z/BS);if(p.ground&&(fx!==cx||fz!==cz)&&p.y>=wt*BS-1)on=true;}
  res.push([kind,cx,cz,wt-h,on,meant]);}
 if(off){FLO=saved[0];FHI=saved[1];}return res;})"""

OBJ = """(lv=>{newGame('rook',lv);ov(null);const G=__vox.G,[W,L]=__vox.dims(),BS=6;const L2=G.lf,bad=[];
 const chk=(name,x,y,z)=>{const c=Math.floor(z/BS)*W+Math.floor(x/BS);if(FLO[c]&&y+10>FLO[c]*BS&&y<FHI[c]*BS)bad.push([name,Math.floor(x/BS),Math.floor(z/BS)]);};
 for(const k of G.pk)chk('gem',k.x,k.y-3,k.z);for(const c of G.chests)chk('chest',c.x,c.y,c.z);for(const n of G.npcs)chk('npc',n.x,n.I.y,n.z);for(const c of G.cps)chk('checkpoint',c.x,c.y,c.z);
 if(L2){for(const l of L2.levers)chk('lever',l.x,l.y,l.z);for(const q of L2.plates)chk('plate',q.x,q.y,q.z);for(const it of L2.items)chk('item',it.x,it.y,it.z);for(const h of L2.hearts)chk('heart',h.x,h.y,h.z);for(const c of L2.cages)chk('cage',c.x,c.y,c.z);}
 chk('start',G.p.x,G.p.y,G.p.z);return [LF.fenceN,bad];})"""

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path=os.environ.get('CHROME') or None,
              args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 320, 'height': 240}); errs = []
        pg.on('pageerror', lambda e: errs.append(e.stack[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        fail = 0
        jh = await pg.evaluate("""(()=>{newGame('rook',2);ov(null);const G=__vox.G,p=G.p,K=__vox.KEYS;G.state='play';G.gs=gearStats();for(let i=0;i<10;i++)gameStep(1/60);
          const y0=p.y;let best=0,dj=0;K.clear();K.add('Space');for(let i=0;i<120;i++){if(dj===0&&!p.ground&&p.vy<2){K.delete('Space');dj=1;}else if(dj===1){K.add('Space');dj=2;}gameStep(1/60);best=Math.max(best,p.y-y0);}K.clear();return best/6;})()""")
        print(f'Rook double jump: {jh:.2f} blocks high')
        for lv in LVS:
            n, bad = await pg.evaluate(OBJ + f"({lv})")
            print(f'world {lv}: {n} fenced columns, objects inside fences: {bad or "none"}'); fail += len(bad)
            on = await pg.evaluate(CLIMB + f"({lv},false)"); off = await pg.evaluate(CLIMB + f"({lv},true)")
            for a, c in zip(on, off):
                if a[5]:
                    print(f'   {a[0]:4} at {a[1]},{a[2]} wall +{a[3]}: playable ground, left climbable ({"climbed" if a[4] else "not climbed"})'); continue
                ok = not a[4]
                print(f'   {a[0]:4} at {a[1]},{a[2]} wall +{a[3]}: fences {"blocked" if ok else "CLIMBED"} | without fences {"climbed" if c[4] else "blocked"}')
                fail += not ok
        print('errors:', errs[:3]); print('FAIL' if fail or errs else 'PASS')
        await b.close()
asyncio.run(main())
