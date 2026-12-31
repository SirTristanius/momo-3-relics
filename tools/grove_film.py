# python3 tools/grove_film.py OUT COLS "id:Anim:t0:t1:every:yaw:pitch:dist:ty" … – films an object of the Haunted Grove in the viewer, time runs in small steps so that chains, springs and falling pieces move for real
import sys,base64,io,os
from playwright.sync_api import sync_playwright
from PIL import Image
OUT,C=sys.argv[1],int(sys.argv[2]);W,H=int(os.environ.get('W',380)),int(os.environ.get('H',380));R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':W,'height':H+60});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:600]))
    g.goto('file://'+R+'/models.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=170000);g.click('#views [data-v=model]');g.wait_for_timeout(300);g.click('#ixx');g.evaluate("document.getElementById('panel').style.display='none';window.__Q=[];window.requestAnimationFrame=f=>{__Q.push(f);return 1;};0");g.wait_for_timeout(300);ims=[]
    for a in sys.argv[3:]:
        i,n,t0,t1,ev,y,pi,d,ty=a.split(':')
        L=g.evaluate("""([i,n,t0,t1,ev,y,pi,d,ty])=>{__vox.pick(i,n);const c=__vox.cam;c.auto=false;c.yaw=y;c.pitch=pi;c.dist=d;c.tgt[0]=0;c.tgt[1]=ty;c.tgt[2]=0;const out=[];let next=t0;const st=.05;for(let t=Math.max(0,t0-2.4);t<=t1+.001;t+=st){window.__TT=t;const q=__Q.splice(0);window.__k=(window.__k||performance.now())+50;q.forEach(f=>f(__k));if(t>=next-.001){next+=ev;out.push(document.getElementById('gl').toDataURL('image/jpeg',.9));}}return out;}""",[i,n]+[float(v) for v in (t0,t1,ev,y,pi,d,ty)])
        for u in L:
            m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');k=max(W/m.width,H/m.height);m=m.resize((round(m.width*k),round(m.height*k)));x=(m.width-W)//2;v=(m.height-H)//2;ims.append(m.crop((x,v,x+W,v+H)))
        print(a,len(L),flush=True)
    o=Image.new('RGB',(W*C,H*-(-len(ims)//C)))
    for k,m in enumerate(ims):o.paste(m,(k%C*W,k//C*H))
    o.save(OUT);b.close()
