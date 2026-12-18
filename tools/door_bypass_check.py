import os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
import asyncio,sys,json
LVS=[int(x) for x in sys.argv[1:]] or [2,3,4,5,6]
from playwright.async_api import async_playwright
JS="""(()=>{const G=__vox.G,gg=__vox.gget;const [W,L,LH]=__vox.dims(),SH=t=>!(!t||t===6||t===9||t===15||t===30),BS=6;const hh=(x,z)=>{for(let y=LH-1;y>=0;y--){const t=gg(x,y,z);if(t===30||(t&&SH(t)))return y+1;}return 0;};
const H=new Int16Array(W*L);for(let z=0;z<L;z++)for(let x=0;x<W;x++)H[z*W+x]=hh(x,z);
const sx=Math.floor(G.p.x/BS),sz=Math.floor(G.p.z/BS);const seen=new Uint8Array(W*L);const q=[sz*W+sx];seen[q[0]]=1;
while(q.length){const c=q.pop(),x=c%W,z=(c/W)|0;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,nz=z+dz;if(nx<0||nz<0||nx>=W||nz>=L)continue;const n=nz*W+nx;if(seen[n])continue;if(H[n]<=0||H[n]>H[c]+2)continue;if(window.FLO&&FLO[n]&&FLO[n]<=H[n]+1&&FHI[n]>H[n])continue; /* invisible borders block like in the game */seen[n]=1;q.push(n);}}
let cnt=0;for(const v of seen)cnt+=v;const out={cnt,doors:{},W,seen:Array.from(seen).join('')};
for(const d of G.lf.doors){if(d.state!=='closed')continue;const r=[];for(const sd of [-1,1]){const k=3,cx=d.ax==='x'?d.c[0]:d.c[0]+sd*k,cz=d.ax==='x'?d.c[1]+sd*k:d.c[1];r.push(seen[cz*W+cx]);}out.doors[d.id]=r;}return out;})()"""
async def run(pg,f):
    await pg.goto('file://'+f);await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await pg.wait_for_timeout(300)
    res={}
    for lv in LVS:
      await pg.evaluate(f"newGame('rook',{lv});ov(null);__vox.G.state='paused';0");await pg.wait_for_timeout(300)
      res[lv]=await pg.evaluate(JS)
    return res
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':300,'height':200});errs=[];pg.on('pageerror',lambda e:errs.append(e.stack[:300]))
    A=await run(pg,os.environ.get('BASE') or os.path.join(ROOT,'index.html'));B=await run(pg,os.path.join(ROOT,'index.html'))
    for lv in A:
      W=A[lv]['W'];sa=A[lv]['seen'];sb=B[lv]['seen'];new=[(i%W,i//W) for i in range(len(sa)) if sa[i]=='0' and sb[i]=='1'];lost=[(i%W,i//W) for i in range(len(sa)) if sa[i]=='1' and sb[i]=='0']
      import collections;cl=collections.Counter((x//8*8,z//8*8) for x,z in new);S=set(new);old=set((i%W,i//W) for i in range(len(sa)) if sa[i]=='1');fr=[c for c in new if any((c[0]+dx,c[1]+dz) in old for dx,dz in [(1,0),(-1,0),(0,1),(0,-1)])];print('frontier',fr[:20]);print(lv,'new',len(new),'lost',len(lost),sorted(cl.items(),key=lambda t:-t[1])[:12])
    for lv in A:print(lv,'cells',A[lv]['cnt'],'->',B[lv]['cnt']);[print('  ',k,A[lv]['doors'][k],'->',B[lv]['doors'].get(k)) for k in A[lv]['doors']]
    print(errs[:3]);await b.close()
asyncio.run(main())
