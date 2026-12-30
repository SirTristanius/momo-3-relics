"""Films the steam train ride with the game's own camera while a bot plays: OUT.mp4 [from] [to] or stills OUT.jpg "330:30 560:10" (way of the first wagon : pictures to wait). About a second per picture."""
import sys,base64,subprocess,time,io,os
from playwright.sync_api import sync_playwright
OUT=sys.argv[1];H=os.environ.get('HERO','momo');M=os.environ.get('MODE','coal')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':854,'height':480});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:600]))
    g.add_init_script("localStorage.setItem('momo3d-gfx','med')");g.goto('file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=250000)
    g.add_style_tag(content='#hud>*:not(#toast),header{display:none!important}')
    g.evaluate("""([M,H])=>{let cb=[];window.requestAnimationFrame=f=>{cb.push(f);return cb.length;};const V=__vox;const S=V.SAVE();S.eq.weapon='ember';if(!S.wep.includes('ember'))S.wep.push('ember');newGame(H,7);ov(null);const G=V.G;G.gs=gearStats();G.gs.block=0;const p=G.p,W=G.em.wag,K=V.KEYS;G.state='play';p.x=W.x;p.z=W.z;p.y=W.y+.2;let n=30;window.wasted=0;window.hw=0;
     const go=(x,z)=>{const dx=x-p.x,dz=z-p.z,q=Math.hypot(dx,dz)||1,y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]];V.TS.mx=(dx*r[0]+dz*r[1])/q;V.TS.my=(dx*f[0]+dz*f[1])/q;},stop=()=>{V.TS.mx=V.TS.my=0;};
     const DEC=()=>{n+=N1;K.clear();if(G.state!=='play')G.state='play';if(p.hp<3)p.hp=5;if(W.st==='dock'&&!W.at||W.st==='halt'){if(n%40<3&&(W.st!=='halt'||(window.hw=(window.hw||0)+1)>8))K.add('KeyE');stop();}
      else if(W.st==='go'){let t=null,m=1e9;for(const e of G.en)if(!e.dead&&e.car&&Math.abs(e.y-p.y)<13&&!['perch','sit','throw','rise','wait','hold','rammed'].includes(e.md)){const q=Math.hypot(e.x-p.x,e.z-p.z);if(q<m){m=q;t=e;}}
       // where not to stand
       const c=W.tc?W.c2:W,L=EM.loc(c,p.x,p.z),B=[];for(const q of W.rk)if(q.c===c)B.push([q.u,q.v,11]);for(const q of W.df)if(q.c===c)B.push([q.u,q.v,8]);for(const q of W.er)if(q.t<2.8)B.push([q.sd*18,L[1],22]);for(const q of W.bm)if(q.c===c&&q.st!=='back'){B.push([q.u,q.v,18]);if(q.st==='fuse'&&Math.hypot(q.x-p.x,q.z-p.z)<20){p.ry=Math.atan2(q.x-p.x,q.z-p.z);if(n%9<4)K.add('KeyJ');}}
       for(const e of G.en)if(!e.dead&&e.t==='lbat'&&e.md==='dive'&&e.st<1.2)B.push([e.u1,e.v1+(W.tc?54:0),12]);for(const e of G.en)if(!e.dead&&e.t==='lbat'&&e.md==='drop'&&e.st<1.9){for(const u of [-10,0,10])B.push([u,e.v1+(W.tc?54:0),8]);}
       const tb=W.tbk;if(tb&&!tb.dead&&tb.car===c&&['smash','sweep','leap'].includes(tb.md)&&tb.st<1.1)B.push([tb.md==='leap'?tb.tu:tb.u,tb.md==='leap'?tb.tv:tb.v,22]);
       const bad=(u,v)=>B.reduce((s,[a,b2,r])=>s+Math.max(0,r-Math.hypot(u-a,v-b2)),0);
       if(bad(L[0],L[1])>0){let bu=0,bv=0,bs=1e9;for(let u=-12;u<=12;u+=3)for(let v=-18;v<=18;v+=3){const s=bad(u,v)*4+Math.hypot(u-L[0],v-L[1])*.4;if(s<bs){bs=s;bu=u;bv=v;}}const [x,z]=EM.glo(c,bu,bv);go(x,z);}
       else if(t&&m<17){stop();p.ry=Math.atan2(t.x-p.x,t.z-p.z);if(n%9<4)K.add('KeyJ');}else if(t&&m<70&&t.md!=='air'&&t.md!=='leap')go(t.x,t.z);else{const [x,z]=EM.glo(W,0,13);if(Math.hypot(x-p.x,z-p.z)>4)go(x,z);else stop();}
       if(W.cool<=0&&(M==='coal'||M==='fight'&&W.s<1190||(window.wasted>1&&M==='late'))&&n%9<4&&!W.lump)K.add('KeyE');}
};let N1=1;
     window.FF=(s)=>{N1=1;for(let i=0;i<9000&&!(W.s>=s&&(s<1190||W.mid));i++){DEC();gameStep(1/60);for(const e of G.en)if(e.I&&!e.car)e.I.t+=1/60;G.pI.t+=1/60;}return W.s;};
     window.T0=performance.now()+100;window.FN=0;window.HAVE=()=>cb.length>0;
     window.NEXT=()=>{FN++;N1=3;const f=cb;cb=[];DEC();for(const q of f)q(T0+FN*50);const c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];return [c.toDataURL('image/jpeg',.9),W.st,W.at,W.s];};0}""",[M,H])
    g.wait_for_function('HAVE()',polling=100,timeout=60000)
    if OUT.endswith('.jpg'):
        from PIL import Image
        ims=[]
        for q in sys.argv[2].split():
            s=float(q.split(':')[0]);k=int((q.split(':')+['14'])[1]);r=g.evaluate('s=>FF(s)',s)
            for i in range(k):u=g.evaluate('NEXT()')
            print(q,round(r),round(u[3]),flush=True);ims.append(Image.open(io.BytesIO(base64.b64decode(u[0].split(',')[1]))).convert('RGB').resize((800,450)))
        c=2;o=Image.new('RGB',(800*c,450*-(-len(ims)//c)));[o.paste(m,(k%c*800,k//c*450)) for k,m in enumerate(ims)];o.save(OUT);b.close();sys.exit()
    if len(sys.argv)>2:g.evaluate('s=>FF(s)',float(sys.argv[2]))
    to=float(sys.argv[3]) if len(sys.argv)>3 else 1e9
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','20','-c:v','mjpeg','-i','-','-vf','scale=854:480','-c:v','libx264','-crf','21','-preset','medium','-pix_fmt','yuv420p','-movflags','+faststart',OUT],stdin=subprocess.PIPE);t=time.time();end=None
    for k in range(2600):
        u=g.evaluate('NEXT()');ff.stdin.write(base64.b64decode(u[0].split(',')[1]))
        if k%50==0:print(k,u[1],round(u[3]),round(time.time()-t),flush=True)
        if end is None and (u[2] or u[3]>to):end=k
        if end is not None and k>end+(50 if u[2] else 0):break
    ff.stdin.close();ff.wait();b.close();print('done',k)
