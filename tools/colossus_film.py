"""Films animations of the model viewer into an mp4: python3 tools/colossus_film.py out.mp4 "id:Anim:t0:t1:yaw:pitch:dist:height" ... (FPS=20, W=560, H=560). Look at movement as a film, not only at single poses."""
import sys, os, base64, subprocess
from playwright.sync_api import sync_playwright
OUT = sys.argv[1]; FPS = int(os.environ.get('FPS', 20)); W = int(os.environ.get('W', 560)); H = int(os.environ.get('H', 560))
D = OUT + '.frames'; os.makedirs(D, exist_ok=True); n = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    g = b.new_page(viewport={'width': W, 'height': H + 60}); g.on('pageerror', lambda e: print('ERR', e))
    g.goto('file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'models.html'))); g.wait_for_function('window.__vox&&__vox.ready', timeout=170000)
    g.click('#views [data-v=model]'); g.wait_for_timeout(300); g.click('#ixx'); g.wait_for_timeout(300); g.evaluate("document.getElementById('panel').style.display='none';0")
    for a in sys.argv[2:]:
        w, a = a.split('@') if '@' in a else ('', a)  # weapon@hero:Attack:... films a hero with that weapon
        i, an, t0, t1, y, pi, d, ty = a.split(':')
        g.evaluate("([i,n,w,t])=>{window.__TT=t;if(w)__vox.wep(w);__vox.pick(i,n);}", [i, an, w, float(t0)])
        for k in range(int((float(t1) - float(t0)) * FPS)):
            u = g.evaluate("([t,y,p,d,h])=>new Promise(r=>{const c=__vox.cam;c.auto=false;c.yaw=y;c.pitch=p;c.dist=d;c.tgt[0]=0;c.tgt[1]=h;c.tgt[2]=0;window.__TT=t;let n=0;const f=()=>{if(n++<2)return requestAnimationFrame(f);const c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];r(c.toDataURL('image/jpeg',.9));};requestAnimationFrame(f);})", [float(t0) + k / FPS, float(y), float(pi), float(d), float(ty)])
            open(f'{D}/{n:05d}.jpg', 'wb').write(base64.b64decode(u.split(',')[1])); n += 1
    b.close()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', D + '/%05d.jpg', '-vf', f'scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', OUT])
print(n, 'frames', OUT)
