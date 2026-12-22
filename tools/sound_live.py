"""Plays the real game with sound on and measures the output: every world, a boss ultimate, positions left/right, low health, no script errors."""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
TAP = """(()=>{const D=AudioNode.prototype.connect;AudioNode.prototype.connect=function(n,...a){if(n===this.context.destination&&!(this.context instanceof OfflineAudioContext)&&this!==window.__tap){const c=this.context;if(!window.__tap){const s=window.__spl=c.createChannelSplitter(2),t=window.__tap=c.createGain();t.channelCount=2;t.channelCountMode='explicit';window.__an=[0,1].map(i=>{const q=c.createAnalyser();q.fftSize=32768;D.call(s,q,i);return q;});D.call(t,s);D.call(t,c.destination);}return D.call(this,window.__tap);}return D.call(this,n,...a);};
window.LV=()=>__an.map(q=>{const b=new Float32Array(32768);q.getFloatTimeDomainData(b);let s=0,m=0;for(const x of b){s+=x*x;m=Math.max(m,Math.abs(x));}return [+(10*Math.log10(s/32768+1e-9)).toFixed(1),+m.toFixed(2)];});})()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'])
        pg = await b.new_page(viewport={'width': 480, 'height': 320}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:300])); await pg.add_init_script(TAP)
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=120000); await pg.keyboard.press('Shift')
        await pg.evaluate("window.CE=[];const S=__vox.SND;for(const k in S.F){const f=S.F[k];S.F[k]=(v,m)=>{try{return f(v,m);}catch(e){CE.push(k+': '+e.message);throw e;}};}0")
        for l in range(1, 7):
            await pg.evaluate(f"newGame('momo',{l});ov(null);__vox.G.state='play';0"); await pg.wait_for_timeout(5000)
            print('world', l, await pg.evaluate("[__vox.SND.P.cur,...LV()]"))
        # position: the same effect left and right of Momo, rendered offline (left level, right level)
        print('pan', await pg.evaluate('''async()=>{const o=[];for(const x of [-1,0,1]){const C=new OfflineAudioContext(2,44100,44100),g=C.createGain();g.connect(C.destination);Object.defineProperty(C,'state',{value:'running'});const S=SOUND({ac:()=>C,music:()=>g,fx:()=>g,note:()=>440});S.at(x,1);S.play('die_slime');S.cue(300,0,.5,'sawtooth',.05,1.5);const B=await C.startRendering();o.push([x,...[0,1].map(i=>{let s=0;for(const v of B.getChannelData(i))s+=v*v;return +(10*Math.log10(s/44100+1e-9)).toFixed(1);})]);}return o;}'''))
        # a boss ultimate
        src = open(ROOT + '/tools/ult_fair.py').read(); S = src.split('SETUP = """')[1].split('"""')[0]
        await pg.evaluate("__vox.MUS.on=true;0"); await pg.evaluate(S, ['jarl', 6]); await pg.evaluate("E0.hp=E0.max*.3;E0.ultT=0;0")
        for _ in range(8):
            await pg.evaluate("__vox.G.p.hp=1;__vox.G.p.inv=9;0"); await pg.wait_for_timeout(1500); print('boss', await pg.evaluate("[__vox.SND.P.cur,!!E0.ult,E0.state,...LV()]"))
        print('effect errors', await pg.evaluate("[...new Set(CE)]"), 'page errors', errs); await b.close()
asyncio.run(main())
