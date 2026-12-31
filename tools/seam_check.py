# chunk seams: a voxel one chunk believes solid beyond its border must really be drawn by its neighbour, else faces are missing (see-through)
import asyncio,sys,json,re,os,shutil
from playwright.async_api import async_playwright
import tempfile
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));T=tempfile.mkdtemp()
shutil.rmtree(T,ignore_errors=True);os.makedirs(T)
for d in('css','js'):shutil.copytree(f'{R}/{d}',f'{T}/{d}')
shutil.copy(f'{R}/index.html',T)
s=open(T+'/js/momo.js').read();x="yield;const mh=yield* upMeshG(v,lim,false,mask);";assert s.count(x)==1
s=s.replace(x,"window.__hh&&window.__hh(v,lim,c,WATER);"+x);open(T+'/js/momo.js','w').write(s)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=os.environ.get('CHROME'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':600,'height':400});pg.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:300]))
        await pg.goto(f'file://{T}/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=90000)
        for lv in [int(c) for c in os.environ.get('LV','12345678')]:
            r=await pg.evaluate('''(lv)=>{const g=__vox.gget,S=new Map();let holes=0,extra=0,n=0;const by={},ex={};
 const get=(v,x,y,z)=>(x<v.x0||y<v.y0||z<v.z0||x>v.x1||y>v.y1||z>v.z1)?0:v.a[(x-v.x0)+(y-v.y0)*v.w+(z-v.z0)*v.w*v.h];
 const plane=(v,ax,c,a0,a1)=>{const o=new Uint8Array((a1-a0+1)*v.h);let i=0;for(let a=a0;a<=a1;a++)for(let y=v.y0;y<=v.y1;y++)o[i++]=get(v,ax?a:c,y,ax?c:a)?1:0;return o;};
 window.__hh=(v,l,c)=>{n++;const put=(k,w,o,a0)=>{const e=S.get(k)||{};e[w]=o;e.y0=v.y0;e.h=v.h;e.a0=a0;S.set(k,e);};
  // border plane X=c: 'A' = chunk on the low side, 'B' = high side; i = own edge layer, o = layer beyond
  put('x'+(l[1]+1)+','+l[2],'Ai',plane(v,0,l[1],l[2],l[3]),l[2]);put('x'+(l[1]+1)+','+l[2],'Ao',plane(v,0,l[1]+1,l[2],l[3]),l[2]);
  put('x'+l[0]+','+l[2],'Bi',plane(v,0,l[0],l[2],l[3]),l[2]);put('x'+l[0]+','+l[2],'Bo',plane(v,0,l[0]-1,l[2],l[3]),l[2]);
  put('z'+(l[3]+1)+','+l[0],'Ai',plane(v,1,l[3],l[0],l[1]),l[0]);put('z'+(l[3]+1)+','+l[0],'Ao',plane(v,1,l[3]+1,l[0],l[1]),l[0]);
  put('z'+l[2]+','+l[0],'Bi',plane(v,1,l[2],l[0],l[1]),l[0]);put('z'+l[2]+','+l[0],'Bo',plane(v,1,l[2]-1,l[0],l[1]),l[0]);};
 newGame('momo',lv);ov(null);__vox.G.state='paused';buildNear(300,900,1e9,1e9);window.__hh=null;
 for(const [k,e] of S){if(!e.Ai||!e.Bi)continue;const cc=+k.slice(1).split(',')[0];
  for(let i=0;i<e.Ai.length;i++){const a=e.a0+Math.floor(i/e.h),y=e.y0+i%e.h;
   for(const [own,bel,real,sd] of [['Ai','Ao','Bi',0],['Bi','Bo','Ai',-1]]){if(e[own][i]&&e[bel][i]&&!e[real][i]){holes++;const X=k[0]==='x'?cc+(sd?0:-1):a,Z=k[0]==='x'?a:cc+(sd?0:-1);const t=g(Math.floor(X/6),Math.floor(y/6),Math.floor(Z/6));by[t]=(by[t]||0)+1;ex[t]=ex[t]||[X,y,Z];}
    if(e[own][i]&&!e[bel][i]&&e[real][i])extra++;}}}
 return {chunks:n,holes,hiddenFaces:extra,byBlock:by,ex};}''',lv)
            print(lv,json.dumps(r),flush=True)
        await b.close()
asyncio.run(main())
