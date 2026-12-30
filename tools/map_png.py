"""Top-down height map of a level as PNG (LVL=6): block colours shaded by height, objects as dots. For checking layouts."""
import os, sys, asyncio, json
from PIL import Image, ImageDraw
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); LV = int(os.environ.get('LVL', 6)); S = 6
JS = """(()=>{const G=__vox.G,L=G.lf,[W,Z,H]=__vox.dims(),t=[],h=[],f=[];for(let z=0;z<Z;z++)for(let x=0;x<W;x++){let y=H-1;while(y>0&&!__vox.gget(x,y,z))y--;t.push(__vox.gget(x,y,z));h.push(y+1);f.push(window.FLO&&FLO[z*W+x]?1:0);}
 const o=[],c=(k,a)=>(a||[]).forEach(q=>o.push([k,q.x/6,q.z/6]));c('chest',G.chests);c('cp',G.cps);c('foe',G.en);c('pad',L.pads);c('door',L.doors);c('beacon',L.beacons);c('cage',L.cages);c('npc',G.npcs);for(const w of G.warm)o.push(['fire',w[0]/6,w[1]/6]);
 return {W,Z,t,h,f,o,s:(__vox.SAMP&&__vox.SAMP()||[]).filter((_,i)=>i%6===0).map(s=>[s.x,s.z])};})()"""
COL = {44:'#5a6e54',45:'#4a3a50',49:'#8a8098',15:'#ff6a14',40:'#4a444e',41:'#8a3a20',47:'#6a5a54',65:'#6a6068',66:'#8a8a98',1:'#6fc45a',9:'#1e6ea8',33:'#e8eef8',34:'#66748c',35:'#8cd4f8',36:'#c8b8a0',37:'#3a86b8',38:'#dfe6f2',51:'#7c97ba',52:'#8296b2',53:'#7fc4ee',54:'#2f6c9e',55:'#9abfd9',56:'#ffcf90',57:'#ffffff',58:'#d3e2f4',59:'#20ffff',60:'#7fb0d2'}
DOT = {'chest':'#ffb000','cp':'#ff4fa0','foe':'#e00000','pad':'#00d0a0','door':'#8000ff','beacon':'#ff6a00','cage':'#804000','npc':'#0060ff','fire':'#ff9000'}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); pg.on('pageerror', lambda e: print('ERR', e.stack[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.evaluate(f"newGame('momo',{LV});ov(null);__vox.G.state='paused';0"); D = await pg.evaluate(JS); await b.close()
    W, Z = D['W'], D['Z']; im = Image.new('RGB', (W*S, Z*S)); d = ImageDraw.Draw(im)
    for z in range(Z):
        for x in range(W):
            i = z*W+x; c = COL.get(D['t'][i], '#9a8a70').lstrip('#'); k = .45+.55*min(1, D['h'][i]/(60 if LV==7 else 32)); rgb = tuple(int(int(c[j:j+2], 16)*k) for j in (0, 2, 4))
            if D['f'][i] and (x+z) % 2: rgb = tuple(v*3//4 for v in rgb)
            d.rectangle([x*S, z*S, x*S+S-1, z*S+S-1], fill=rgb)
    for x, z in D['s']: d.rectangle([x*S-1, z*S-1, x*S+1, z*S+1], fill='#ff00ff')
    for k, x, z in D['o']: d.ellipse([x*S-5, z*S-5, x*S+5, z*S+5], fill=DOT[k], outline='#000000')
    half = Z//2; out = Image.new('RGB', (W*S*2+10, half*S+S)); out.paste(im.crop((0, 0, W*S, half*S)), (0, 0)); out.paste(im.crop((0, half*S, W*S, Z*S)), (W*S+10, 0)); os.makedirs(ROOT+'/shots', exist_ok=True); out.save(ROOT+f'/shots/map{LV}.png'); print('shots/map%d.png' % LV)
asyncio.run(main())
