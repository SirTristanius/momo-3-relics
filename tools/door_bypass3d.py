"""Door bypass check in 3D: with every door closed, which side of each closed door can Momo and Rook reach from the
start? Walks real standing spots (like the game), counts invisible fences, mazes as built, cracks unbroken.
Compare against an older build with BASE=path/to/old/index.html: a door whose far side becomes reachable is a bypass."""
import os, sys, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LVS = [int(x) for x in sys.argv[1:]] or [2, 3, 4, 5, 6]

JS = """(climb=>{const G=__vox.G,[W,L,LH]=__vox.dims(),gg=__vox.gget,SHf=__vox.SH,N=W*L,inb=(x,z)=>x>=0&&z>=0&&x<W&&z<L,idx=(x,z)=>z*W+x;
 const T=(x,y,z)=>y<0?3:y>=LH?0:gg(x,y,z),solid=(x,y,z)=>{const t=T(x,y,z);return t===30||(t&&t!==9&&SHf(t)>0);},air=(x,y,z)=>!solid(x,y,z)&&T(x,y,z)!==9;
 const wet=(x,y,z)=>T(x,y-1,z)===9,fenced=(x,y,z)=>{if(!window.FLO)return false;const c=idx(x,z);return FLO[c]&&y+1.7>FLO[c]&&y<FHI[c];};
 const stand=(x,y,z)=>inb(x,z)&&y>0&&y<LH&&air(x,y,z)&&air(x,y+1,z)&&(solid(x,y-1,z)||wet(x,y,z))&&!fenced(x,y,z);
 const fall=(x,z,y)=>{for(let yy=y;yy>0;yy--){if(solid(x,yy,z))return -1;if(stand(x,yy,z))return yy;}return -1;};
 const seen=new Uint8Array(N*LH),q=[],push=(x,z,y)=>{if(y<1||!inb(x,z))return;const k=idx(x,z)*LH+y;if(!seen[k]){seen[k]=1;q.push(k);}};
 const sx=Math.floor(G.p.x/6),sz=Math.floor(G.p.z/6);push(sx,sz,fall(sx,sz,Math.floor(G.p.y/6)+1));
 const D8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 while(q.length){const k=q.pop(),y=k%LH,c=(k-y)/LH,x=c%W,z=(c/W)|0,lim=wet(x,y,z)?1:climb;
  for(const [dx,dz] of D8){const nx=x+dx,nz=z+dz;if(!inb(nx,nz))continue;if(dx&&dz&&!(air(x+dx,y,z)&&air(x+dx,y+1,z))&&!(air(x,y,z+dz)&&air(x,y+1,z+dz)))continue;
   if(air(nx,y,nz)&&air(nx,y+1,nz)){const ny=fall(nx,nz,y);if(ny>0)push(nx,nz,ny);}
   else for(let dy=1;dy<=lim;dy++){if(!air(x,y+dy+1,z))break;if(stand(nx,y+dy,nz)){push(nx,nz,y+dy);break;}}}}
 const any=(x,z)=>{if(!inb(x,z))return 0;for(let y=0;y<LH;y++)if(seen[idx(x,z)*LH+y])return 1;return 0;};const out={};
 for(const d of G.lf.doors){if(d.state!=='closed')continue;const r=[];for(const sd of [-1,1]){const k=3,cx=d.ax==='x'?d.c[0]:d.c[0]+sd*k,cz=d.ax==='x'?d.c[1]+sd*k:d.c[1];let v=0;for(let o=-1;o<=1;o++)v|=d.ax==='x'?any(cx+o,cz):any(cx,cz+o);r.push(v);}out[d.id]=r;}
 let n=0;for(let i=0;i<N;i++)if(any(i%W,(i/W)|0))n++;return {doors:out,cells:n};})"""

async def run(pg, f):
    await pg.goto('file://' + f); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
    res = {}
    for lv in LVS:
        await pg.evaluate(f"newGame('rook',{lv});ov(null);__vox.G.state='paused';0"); await pg.wait_for_timeout(200)
        res[lv] = {h: await pg.evaluate(JS + f"({c})") for h, c in (('momo', 2), ('rook', 3))}
    return res

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); errs = []; pg.on('pageerror', lambda e: errs.append(e.stack[:300]))
        base = os.environ.get('BASE')
        A = await run(pg, base) if base else None
        B = await run(pg, os.path.join(ROOT, 'index.html'))
        bad = 0
        for lv in B:
            for h in ('momo', 'rook'):
                print(f'world {lv} {h}: reachable cells', (A[lv][h]['cells'] if A else '-'), '->', B[lv][h]['cells'])
                for d, v in B[lv][h]['doors'].items():
                    old = A[lv][h]['doors'].get(d) if A else None
                    flag = old is not None and sum(v) > sum(old) and v == [1, 1]
                    bad += flag
                    print(f'   {d:8} {old} -> {v}' + ('   <-- NEW BYPASS' if flag else ''))
        print('errors', errs[:3]); print('FAIL' if bad or errs else 'PASS')
        await b.close()
asyncio.run(main())
