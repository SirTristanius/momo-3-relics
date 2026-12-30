"""Pictures of the extra groups of Emberforge with the game's own camera: OUT.jpg "group:type:state:time:distance ..." e.g. "3:tbrk:tear:1.2:55" (the hero keeps that distance and cannot be hurt)."""
import sys,base64,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
OUT=sys.argv[1];ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':760,'height':460});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:600]))
    g.add_init_script("localStorage.setItem('momo3d-gfx','med')");g.goto('file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=250000)
    g.add_style_tag(content='#hud>*:not(#toast),header{display:none!important}')
    g.evaluate("""()=>{let cb=[];window.requestAnimationFrame=f=>{cb.push(f);return cb.length;};window.HAVE=()=>cb.length>0;window.FN=0;const V=__vox;window.T0=performance.now()+100;
     window.SET=(k)=>{localStorage.removeItem('momo3d-run');newGame('momo',7);ov(null);const G=V.G;G.gs=gearStats();const R=G.en.filter(e=>['lbat','gbomb','tbrk'].includes(e.t)),GR=[];for(const e of R){let q=GR.find(q=>Math.hypot(q[0].home[0]-e.home[0],q[0].home[1]-e.home[1])<34);if(q)q.push(e);else GR.push([e]);}window.Q=GR[k];const h=Q[0].home;for(const e of G.en)if(!Q.includes(e)&&!RUN.BOSS.includes(e.t)){e.dead=true;e.I.s=0;}
      let s=null;for(const q of V.SAMP()){const d=Math.hypot(q.x*6-h[0],q.z*6-h[1]);if(d>38&&d<58&&(!s||d<s[1])&&Math.abs(groundAt(q.x*6,q.z*6,400)-Q[0].hy)<14)s=[q,d];}const p=G.p;p.x=s[0].x*6;p.z=s[0].z*6;p.y=groundAt(p.x,p.z,400)+.1;return 1;};
     const fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-fw[1],fw[0]];
     window.ST=(ty,md,t,D,hp)=>{const G=V.G,p=G.p,S=V.SAMP();for(let i=0;i<60*70;i++){if(G.state!=='play')G.state='play';p.inv=1;p.hp=5;const e=Q.find(e=>e.t===ty);if(hp&&e.md&&e.md!=='hide'&&e.md!=='rise'&&!e._h){e._h=1;e.hp=e.max*hp;e.lhp=e.hp;}if(md==='roll'?G.em.kegs.some(k=>k.t>t):e.md===md&&e.st>=t)return [md,e.st,Math.hypot(e.x-p.x,e.z-p.z)|0];
       let b=null,m=1e9;for(const q of S){const d=Math.hypot(q.x*6-p.x,q.z*6-p.z);if(d>9&&d<34){const w=Math.abs(Math.hypot(q.x*6-e.home[0],q.z*6-e.home[1])-(e.md==='hide'?20:D));if(w<m){m=w;b=q;}}}const dn=Math.hypot(e.x-p.x,e.z-p.z);if(b&&(e.md==='hide'||Math.abs(dn-D)>8)){const dx=b.x*6-p.x,dz=b.z*6-p.z,q=Math.hypot(dx,dz);V.TS.mx=(dx*rt[0]+dz*rt[1])/q;V.TS.my=(dx*fw[0]+dz*fw[1])/q;}else V.TS.mx=V.TS.my=0;gameStep(1/60);for(const e of G.en)if(e.t==='cimp')e.I.t+=1/60;}return 'never '+Q.map(e=>e.md);};
     window.NEXT=(dt)=>{FN+=dt;const f=cb;cb=[];V.TS.mx=V.TS.my=0;for(const q of f)q(T0+FN);const c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];return c.toDataURL('image/jpeg',.92);};0}""")
    g.wait_for_function('HAVE()',polling=100,timeout=60000);last=None
    for q in sys.argv[2].split():
        k,ty,md,t,D,*r=q.split(':');g.evaluate('k=>SET(k)',int(k));back=.35
        print(q,g.evaluate('a=>ST(...a)',[ty,md,max(0,float(t)-back) if md!='roll' else float(t),float(D),float(r[0]) if r else 0]),flush=True)
        g.evaluate("()=>{const c=__vox.cam,p=__vox.G.p;c.tgt[0]=p.x;c.tgt[1]=p.y+6;c.tgt[2]=p.z;c.dist=150;}")
        for i in range(7):u=g.evaluate('NEXT(50)')
        ims.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((760,460)))
    b.close()
o=Image.new('RGB',(760*3,460*-(-len(ims)//3)))
for i,m in enumerate(ims):o.paste(m,(i%3*760,i//3*460))
o.save(OUT)
