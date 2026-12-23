"""The firefly camera, frame by frame at 30 fps: strips of pictures and numbers. WHAT=tour (BI=0,3 biomes) or WHAT=fly (LV=1..6), SEC=seconds, EVERY=seconds between pictures, OUT=dir, PICS=0 for numbers only."""
import os, asyncio, json, io
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); E = os.environ.get
RAF = """window.__bootTest=1;(()=>{let q=[],n=performance.now();const real=window.requestAnimationFrame.bind(window),now0=performance.now.bind(performance);window.__man=0;window.requestAnimationFrame=f=>{if(!window.__man)return real(f);q.push(f);return q.length;};window.__tick=()=>{n=Math.max(n,window.__n||0)+33.34;window.__n=n;const a=q;q=[];for(const f of a)f(n);};for(const P of [WebGLRenderingContext.prototype,window.WebGL2RenderingContext&&WebGL2RenderingContext.prototype])if(P)for(const f of ["drawArrays","drawElements"]){const o=P[f];P[f]=function(...a){if(!window.__nodraw)return o.apply(this,a);};}window.__ms=[];window.__hold=()=>{window.__man=1;n=now0();};})();"""
REC = """([k,mode])=>{const c=__vox.cam,G=__vox.G,R=[];for(let i=0;i<k;i++){window.__nodraw=i<k-1;const t0=performance.now();__tick();__ms.push(performance.now()-t0);window.__nodraw=0;const F=mode==='tour'?TOUR.ff:G.fly&&G.fly.ff;const e=[c.tgt[0]+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist,c.tgt[1]+Math.sin(c.pitch)*c.dist,c.tgt[2]+Math.cos(c.yaw)*Math.cos(c.pitch)*c.dist];const fl=mode==='tour'?TOUR.ST.top(Math.floor(e[0]/6),Math.floor(e[2]/6))*6:groundAt(e[0],e[2],400);R.push([...e,c.yaw,c.pitch,c.roll||0,e[1]-fl,F?F.mode:'-',G.state,!!(G.fly&&G.fly.end)]);}return R;}"""
async def main():
    what = E('WHAT', 'tour'); sec = float(E('SEC', 9)); ev = float(E('EVERY', .6)); pics = E('PICS', '1') == '1'; out = E('OUT', ROOT + '/shots'); os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=E('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 480, 'height': 320} if pics else {'width': 200, 'height': 160}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:400])); await pg.add_init_script(RAF)
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=300000); await pg.keyboard.press('Space'); await pg.wait_for_timeout(700)
        for it in [int(x) for x in E('BI' if what == 'tour' else 'LV', '0' if what == 'tour' else '2').split(',')]:
            if what == 'tour':
                await pg.add_style_tag(content='#start,header{display:none!important}'); await pg.evaluate(f"TOUR.go({it});0"); await pg.wait_for_function('TOUR.primed&&TOUR.front>1e8', timeout=200000); await pg.evaluate("__hold();if(!TOUR.st0)TOUR.st0=TOUR.step;TOUR.step=(dt,c,G,ms)=>TOUR.st0(dt,c,G,40);0"); await pg.wait_for_timeout(300)
            else: await pg.evaluate(f"newGame('rusty',{it});ov(null);__vox.G.state='play';__hold();0"); await pg.wait_for_timeout(400); await pg.evaluate("startFly();0")
            R = []; shots = []; n = max(1, int(ev * 30))
            while len(R) < sec * 30:
                R += await pg.evaluate(REC, [n, what])
                if pics: shots.append(Image.open(io.BytesIO(await pg.screenshot())).convert('RGB'))
                if what == 'fly' and R[-1][8] != 'fly': break
            import math
            w = lambda a: math.atan2(math.sin(a), math.cos(a)); J = [i for i in range(1, len(R)) if math.dist(R[i][:3], R[i-1][:3]) > 60]; sp = [math.dist(R[i][:3], R[i-1][:3]) * 30 for i in range(1, len(R)) if i not in J]; tr = [abs(w(R[i][3] - R[i-1][3])) * 30 * 57.3 for i in range(1, len(R)) if i not in J]; vv = [[(R[i][k] - R[i-1][k]) * 30 for k in range(3)] for i in range(1, len(R))]; ac = [(round(math.dist(vv[i], vv[i-1]) * 30), round((math.hypot(*vv[i-1]) - math.hypot(*vv[i])) * 30), i) for i in range(1, len(vv)) if not any(abs(i - j) < 3 for j in J)]; br = sorted(a[1] for a in ac); worst = max(ac, key=lambda a: a[1]); endi = next((i for i in range(len(R)) if R[i][9] if len(R[i]) > 9), None); s = sorted(sp); t = sorted(tr); modes = [r[7] for r in R]
            print(what, it, json.dumps({'jumps at': J, 'sec': round(len(R) / 30, 1), 'speed 10/50/90/max': [round(s[int(len(s) * q)]) for q in (.1, .5, .9, .999)], 'braking 90/99/max': [br[int(len(br) * .9)], br[int(len(br) * .99)], worst[1]], 'worst at s': round(worst[2] / 30, 1), 'circle from s': round(endi / 30, 1) if endi else None, 'turn deg/s 50/90/max': [round(t[int(len(t) * q)]) for q in (.5, .9, .999)], 'low': round(min(r[6] for r in R), 1), 'height 50': round(sorted(r[6] for r in R)[len(R) // 2]), 'roll max': round(max(abs(r[5]) for r in R) * 57.3), 'modes': {m: round(modes.count(m) / len(modes), 2) for m in set(modes)}, 'cpu ms 50/90/max': await pg.evaluate('(()=>{const m=__ms.splice(0).sort((a,b)=>a-b);return [.5,.9,.999].map(q=>Math.round(m[Math.floor(m.length*q)]));})()'), 'end': R[-1][8]}), flush=True)
            if pics:
                c = 5; W = Image.new('RGB', (480 * c, 320 * ((len(shots) + c - 1) // c)))
                for i, im in enumerate(shots): W.paste(im, ((i % c) * 480, (i // c) * 320))
                W.resize((W.width * 3 // 4, W.height * 3 // 4)).save(f'{out}/{what}{it}.png')
            if what == 'tour': await pg.evaluate("__man=0;0"); await pg.evaluate("__tick();0")
            else: await pg.evaluate("__man=0;__tick();0")
        print('errors', errs[:3]); await b.close()
asyncio.run(main())
