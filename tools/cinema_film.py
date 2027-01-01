# film.py OUT COLS mode t0,t1,step [js]   mode film|doom|cine:<lvl>
import sys,io,base64,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
OUT,C,MODE,TT=sys.argv[1],int(sys.argv[2]),sys.argv[3],[float(x) for x in sys.argv[4].split(',')]
JS=sys.argv[5] if len(sys.argv)>5 else ''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':640,'height':420});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:700],flush=True));g.on('console',lambda m:m.type in('error','warning') and 'GL Driver' not in m.text and 'ERR_' not in m.text and print('C',m.text[:600]))
    g.add_init_script("window.__bootTest=1;"+("localStorage.setItem('momo3d-gfx','low');" if __import__('os').environ.get('LOW') else '')+("localStorage.setItem('momo3d-film','1');" if MODE=='short' else ''))
    g.goto('file:///home/claude/momo-3-relics/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=170000);print('loaded',flush=True)
    if MODE in('film','short'):g.wait_for_timeout(400);g.keyboard.press('Enter');g.wait_for_timeout(300)
    else:g.wait_for_timeout(400);g.evaluate("localStorage.setItem('momo3d-film','1');");g.keyboard.press('Enter');g.wait_for_timeout(900);g.evaluate("__vox.CIN.film.close()");g.wait_for_timeout(300)
    g.evaluate("window.__Q=[];window.requestAnimationFrame=f=>{__Q.push(f);return 1;};0");g.wait_for_timeout(300)
    if JS:g.evaluate(JS)
    step="""(n)=>{for(let i=0;i<n;i++){if(window.__bot)__bot();const q=__Q.splice(0);window.__clk=(window.__clk||performance.now())+50;q.forEach(f=>f(__clk));}const X=__vox.CIN,G=__vox.G;return [X.film.on?X.film.t:-1,X.film.wait,X.doom.on?X.doom.t:-1,G.cine?(G.cine.sh?G.cine.sh.r:G.cine.t):-1,G.state,X.doom.rt||0];}"""
    idx={'film':0,'short':0,'doom':2}.get(MODE,3)
    ims=[];nx=TT[0];t0=time.time();last=None;act=0
    while time.time()-t0<float(__import__('os').environ.get('CAP','400')) and nx<=TT[1]:
        r=g.evaluate(step,2);t=r[idx]
        if t<0:
            if act:print('ended',r);break
            if time.time()-t0>90:print('never started',r);break
            continue
        act=1
        if r[1] and idx==0:continue
        if t>=nx:
            im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');ImageDraw.Draw(im).text((8,60),f'{t:.1f} {r[4]}',fill=(255,255,255));ims.append(im);nx+=TT[2]
    if not ims:sys.exit()
    W,H=ims[0].size;o=Image.new('RGB',(W*C,H*-(-len(ims)//C)))
    for i,m in enumerate(ims):o.paste(m,(i%C*W,i//C*H))
    if o.width>2400:o=o.resize((2400,o.height*2400//o.width))
    o.save(OUT);print(len(ims),'pictures',r,int(time.time()-t0),'s');b.close()
