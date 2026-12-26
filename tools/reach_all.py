"""Can Momo still reach everything? Opens every door, lowers every maze wall and breaks every crack, then walks
standing spots from the start (2-block climb, short jumps over gaps, launch pads, invisible fences count) and lists
objects she cannot reach: chests, items (keys, seals), levers, plates, cages, thorn hearts, checkpoints, the arena.
With BASE=old/index.html it compares and only fails on objects that were reachable before."""
import os, sys, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LVS = [int(x) for x in sys.argv[1:]] or [2, 3, 4, 5, 6]

JS = """(()=>{const G=__vox.G,L2=G.lf,[W,L,LH]=__vox.dims(),gg=__vox.gget,SHf=__vox.SH,N=W*L,inb=(x,z)=>x>=0&&z>=0&&x<W&&z<L,idx=(x,z)=>z*W+x;
 const open=new Set(),ok=(x,y,z)=>x+','+y+','+z;
 for(const d of L2.doors)for(const [x,z] of d.cells)for(let y=0;y<LH;y++)if(gg(x,y,z)===30)open.add(ok(x,y,z));
 for(const m of L2.mazes)m.rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='A'||r[i]==='B')for(let y=m.y;y<m.y+6;y++)open.add(ok(m.x0+i,y,m.z0+j));});
 for(const k of L2.cracks){const ky=Math.round(k.y/6);for(const [x,z] of k.cells)for(let y=ky;y<ky+3;y++)open.add(ok(x,y,z));}
 const T=(x,y,z)=>{if(y<0)return 3;if(y>=LH)return 0;const t=gg(x,y,z);return open.has(ok(x,y,z))?0:t;};
 const solid=(x,y,z)=>{const t=T(x,y,z);return t===30||(t&&t!==9&&SHf(t)>0);},air=(x,y,z)=>!solid(x,y,z)&&T(x,y,z)!==9,wet=(x,y,z)=>T(x,y-1,z)===9;
 const mazeCell=(x,z)=>L2.mazes.some(m=>x>=m.x0&&z>=m.z0&&x<m.x0+m.rows[0].length&&z<m.z0+m.rows.length&&'AB'.includes(m.rows[z-m.z0][x-m.x0]));
 const fenced=(x,y,z)=>{if(!window.FLO||mazeCell(x,z))return false;const c=idx(x,z);return FLO[c]&&y+1.7>FLO[c]&&y<FHI[c];};
 const stand=(x,y,z)=>inb(x,z)&&y>0&&y<LH&&air(x,y,z)&&air(x,y+1,z)&&(solid(x,y-1,z)||wet(x,y,z))&&!fenced(x,y,z);
 const fall=(x,z,y)=>{for(let yy=y;yy>0;yy--){if(solid(x,yy,z))return -1;if(stand(x,yy,z))return yy;}return -1;};
 const seen=new Uint8Array(N*LH),q=[],push=(x,z,y)=>{if(y<1||!inb(x,z))return;const k=idx(x,z)*LH+y;if(!seen[k]){seen[k]=1;q.push(k);}};
 const sx=Math.floor(G.p.x/6),sz=Math.floor(G.p.z/6);push(sx,sz,fall(sx,sz,Math.floor(G.p.y/6)+1));
 const pads=new Map();for(const p of L2.pads)pads.set(idx(Math.floor(p.x/6),Math.floor(p.z/6)),p.to);
 const D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(q.length){const k=q.pop(),y=k%LH,c=(k-y)/LH,x=c%W,z=(c/W)|0,lim=wet(x,y,z)?1:2;
  for(const [dx,dz] of D8){const nx=x+dx,nz=z+dz;if(!inb(nx,nz))continue;if(dx&&dz&&!(air(x+dx,y,z)&&air(x+dx,y+1,z))&&!(air(x,y,z+dz)&&air(x,y+1,z+dz)))continue;
   if(air(nx,y,nz)&&air(nx,y+1,nz)){const ny=fall(nx,nz,y);if(ny>0)push(nx,nz,ny);
    if(ny<y-1)for(let g=2;g<=6;g++){const gx=x+dx*g,gz=z+dz*g;if(!inb(gx,gz))break;if(!(air(gx,y+1,gz)&&air(gx,y+2,gz)))break;let hit=-1;for(const yy of g<=4?[y+1,y,y-1]:[y,y-1])if(stand(gx,yy,gz)){hit=yy;break;}if(hit>0){push(gx,gz,hit);break;}}}
   else for(let dy=1;dy<=lim;dy++){if(!air(x,y+dy+1,z))break;if(stand(nx,y+dy,nz)){push(nx,nz,y+dy);break;}}}
  const to=pads.get(c);if(to){const ny=fall(to[0],to[1],to[2]+1);push(to[0],to[1],ny>0?ny:to[2]);}
  for(const pl of L2.plats)for(const [a,b] of [[pl.a,pl.b],[pl.b,pl.a]])if(Math.abs(x-a[0])<=2&&Math.abs(z-a[1])<=2){const ny=fall(Math.round(b[0]),Math.round(b[1]),Math.round(b[2])+1);if(ny>0)push(Math.round(b[0]),Math.round(b[1]),ny);}}
 const near=(wx,wz)=>{const cx=Math.floor(wx/6),cz=Math.floor(wz/6);for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){const x=cx+dx,z=cz+dz;if(!inb(x,z))continue;for(let y=0;y<LH;y++)if(seen[idx(x,z)*LH+y])return true;}return false;};
 const miss=[],chk=(n,o)=>{if(!near(o.x,o.z))miss.push(n+'@'+Math.floor(o.x/6)+','+Math.floor(o.z/6));};
 G.chests.forEach((c,i)=>chk('chest'+i,c));L2.items.forEach((c,i)=>chk(c.kind+i,c));L2.levers.forEach((c,i)=>chk('lever'+i,c));L2.plates.forEach((c,i)=>chk('plate'+i,c));
 L2.cages.forEach((c,i)=>chk('cage'+i,c));G.vil&&G.vil.cage&&chk('lost villager',G.vil.cage);L2.hearts.forEach((c,i)=>chk('heart'+i,c));G.cps.forEach((c,i)=>chk('cp'+i,c));L2.pads.forEach((c,i)=>chk('pad'+i,c));(L2.beacons||[]).forEach((c,i)=>chk('beacon'+i,c));
 const A=__vox.AR();chk('arena',{x:A.x*6+3,z:A.z*6+3});return miss;})()"""

async def run(pg, f):
    await pg.goto('file://' + f); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
    out = {}
    for lv in LVS:
        await pg.evaluate(f"newGame('momo',{lv});ov(null);__vox.G.state='paused';0"); await pg.wait_for_timeout(200)
        out[lv] = await pg.evaluate(JS)
    return out

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); errs = []; pg.on('pageerror', lambda e: errs.append(e.stack[:300]))
        base = os.environ.get('BASE'); A = await run(pg, base) if base else None
        B = await run(pg, os.path.join(ROOT, 'index.html')); bad = 0
        for lv in B:
            new = [m for m in B[lv] if not A or m not in A[lv]]
            print(f'world {lv}: unreachable now {B[lv]}' + (f' | before {A[lv]}' if A else ''))
            if A: bad += len(new); print('   NEWLY UNREACHABLE:', new or 'none')
        print('errors', errs[:3]); print('FAIL' if bad or errs else 'PASS')
        await b.close()
asyncio.run(main())
