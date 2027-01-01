import sys,io,base64,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
# boss.py OUT "lvl:type" ...
OUT=sys.argv[1];TS=[1.9,3.4,4.8,6.4,8.2,9.9,11];rows=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':560,'height':370});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:500],flush=True))
    g.add_init_script("localStorage.setItem('momo3d-gfx','med');")
    g.goto('file:///home/claude/momo-3-relics/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=170000)
    g.evaluate("window.__Q=[];window.requestAnimationFrame=f=>{__Q.push(f);return 1;};0");g.wait_for_timeout(200)
    for a in sys.argv[2:]:
        l,t=a.split(':');r=g.evaluate("""([l,t])=>{localStorage.removeItem('momo3d-run');newGame('momo',l);ov(null);const G=__vox.G,p=G.p,A=__vox.AR();G.state='play';let e=G.en.find(e=>e.t===t);if(t==='matriarch'){const v=G.vault;p.x=v.x;p.z=v.z-34;p.y=groundAt(p.x,p.z,400)+.2;e=spawnEnemy(t,v.x,v.z+8);e.oy=e.y;startCine(e,t);return 'cine matriarch';}if(!e)return 'no boss';for(const q of G.en)if(q!==e&&!q.kid)q.dead=true;if(l===8)G.hg.lan=1;const c=t==='matriarch'?[G.vault.x,G.vault.z]:[A.x*6,A.z*6];
          for(const R of [A.r*6*.8,60,40,24]){p.x=c[0];p.z=c[1]-R;p.y=groundAt(p.x,p.z,400)+.2;for(let i=0;i<90&&G.state!=='cine';i++){p.hp=9;e.sleep=0;gameStep(1/60);}if(G.state==='cine')break;}return G.state+' '+(G.cine&&G.cine.kind)+' '+R0(e);function R0(e){return [e.x|0,e.y|0,e.z|0,p.x|0,p.z|0].join()}}""",[int(l),t]);print(a,r,flush=True);ims=[]
        t0=time.time()
        for T in TS:
            s=None
            while time.time()-t0<170:
                s=g.evaluate("""(T)=>{const G=__vox.G;for(let i=0;i<4;i++){const c=G.cine;if(!c||c.sh&&c.sh.r>=T)break;const last=i===3||(c.sh&&c.sh.r+.05>=T);if(!last){gameStep(.05);for(const I of __vox.INS())I.t+=.05;}else{const q=__Q.splice(0);window.__clk=(window.__clk||performance.now())+50;q.forEach(f=>f(__clk));}}return [G.cine?G.cine.sh.r:-1,G.state];}""",T)
                if s[0]<0 or s[0]>=T:break
            im=Image.open(io.BytesIO(g.screenshot(clip={'x':0,'y':54,'width':560,'height':316}))).convert('RGB');ImageDraw.Draw(im).text((8,50),f'{a} {s[0]:.1f}',fill=(255,255,255));ims.append(im)
        rows.append(ims)
    W,H=rows[0][0].size;o=Image.new('RGB',(W*7,H*len(rows)))
    for y,I in enumerate(rows):
        for x,m in enumerate(I):o.paste(m,(x*W,y*H))
    o.resize((2100,o.height*2100//o.width)).save(OUT);b.close()
