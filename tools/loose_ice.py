"""World 6: a burning weapon melts the loose ice (cave pillars, ice spires), it drops gems and stays gone after a reload; cold weapons and old ice do nothing.
Saves shots/loose_ice.png (glowing wall, cave pillar before and after)."""
import os, asyncio, json
from playwright.async_api import async_playwright
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
H = open(ROOT + '/tools/frost_play.py').read().split('H = """')[1].split('"""')[0]
JS = """()=>{const V=__vox;V.SAVE().eq.weapon='twig';newGame('rusty',6);ov(null);const G=V.G,p=G.p,F=G.fr;G.state='play';G.gs=gearStats();for(const e of G.en)e.dead=true;const S=V.SAMP();
const res=[];const solid=q=>q.bl?q.cells.reduce((n,[x,z])=>n+(V.gget(x,16,z)?1:0),0):(V.TR().includes(q.tr)?1:0);
const spot=q=>{for(let r=2;r<2.3;r+=.2)for(let k=0;k<16;k++){const x=q.x/6+Math.sin(k*.4)*r,z=q.z/6+Math.cos(k*.4)*r,y=groundAt(x*6,z*6,q.y+9);if(y>0&&Math.abs(y-q.y)<8&&!V.gget(Math.floor(x),Math.floor(y/6)+1,Math.floor(z)))return [x,z,y/6];}return null;};
const list=[...F.loose];let ok=0,cold=0,n=0,no=0;const pk0=G.pk.length;const ids=[];for(const q of list){if(q.gone)continue;const s=spot(q);if(!s){no++;continue;}T.safe();T.at(...s);if(Math.abs(p.y-q.y)>10){no++;continue;}n++;p.ry=Math.atan2(q.x-p.x,q.z-p.z);F.fire=0;V.TS.atk=1;T.step(20);V.TS.atk=0;T.step(25);if((!solid(q)||q.gone)&&!(F.fire>0))cold++;for(let h=0;h<4&&!q.gone;h++){F.fire=9;V.TS.atk=1;T.step(20);V.TS.atk=0;T.step(60);}if(!solid(q)&&q.gone){ok++;ids.push(q.id);}else res.push([q.id,solid(q)]);}
const gem=G.pk.length-pk0;T.at(46,214);T.step(60);RUN.save();newGame('rusty',6);const F2=V.G.fr;const back=ids.filter(i=>{const q=F2.loose.find(q=>q.id===i);return !(q&&q.gone&&!solid(q));}).length;
return {pillars:list.filter(q=>q.bl).length,spires:list.filter(q=>q.tr).length,noSpot:no,tried:n,melted:ok,meltedCold:cold,gems:gem,backAfterReload:back,res:res.slice(0,6)};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 640, 'height': 440}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000); await pg.evaluate(H)
        r = await pg.evaluate(JS); print(json.dumps(r)); print('OK' if r['melted'] == r['tried'] and not r['meltedCold'] and not r['backAfterReload'] else 'FAILED')
        await pg.add_style_tag(content='#hud{display:none!important}header{display:none!important}')
        await pg.evaluate("(()=>{RUN.clear&&RUN.clear(6);localStorage.removeItem('momo3d-run');newGame('rusty',6);ov(null);for(const e of __vox.G.en)e.dead=true;const G=__vox.G;G.state='play';T.safe();T.at(52.5,311,18);T.step(40);G.state='paused';})()"); ims = []
        async def shot():
            await pg.wait_for_timeout(5000); await pg.screenshot(path='/tmp/_li.png'); ims.append(Image.open('/tmp/_li.png').convert('RGB'))
        await shot(); await pg.evaluate("(()=>{const G=__vox.G,q=G.fr.loose.filter(q=>q.bl)[1];G.state='play';T.at(46,222.5+5);window._q=q;T.at((q.x+(276-q.x)*.3)/6,(q.z+(1332-q.z)*.3)/6);G.p.ry=Math.atan2(q.x-G.p.x,q.z-G.p.z);T.step(40);G.state='paused';})()"); await shot()
        await pg.evaluate("(()=>{const G=__vox.G;G.state='play';FR.meltIce(_q);G.fr.fire=9;T.step(42);G.state='paused';})()"); await shot()
        W = Image.new('RGB', (1920, 440)); [W.paste(i, (640 * k, 0)) for k, i in enumerate(ims)]; W.save(ROOT + '/shots/loose_ice.png'); await b.close()
asyncio.run(main())
