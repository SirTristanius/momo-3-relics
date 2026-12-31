"""How long is every boss signal (time from the start of an attack until the boss's own clock has passed the warning) and how long does the boss rest between attacks?
Prints per attack: seconds of warning now, extra seconds. The player only stands there and cannot die. B=queen,... SEC=90"""
import os, asyncio, json
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LV = {'queen':1,'gloom':2,'matriarch':2,'wyrm':3,'shardback':4,'titan':4,'scorpk':5,'djinn':5,'jarl':6,'rime':6,'hound':7,'wyrml':7,'forge':7,'gkeep':8,'hollow':8}
JS = """([t,lvl,sec])=>{BK.f=null;const V=__vox,G=V.G;localStorage.removeItem('momo3d-run');newGame('momo',lvl);ov(null);G.state='play';G.gs=gearStats();const p=G.p,A=V.AR();let e=G.en.find(q=>q.t===t);
 const mini=['gloom','shardback','scorpk','jarl','hound','wyrml','gkeep'].includes(t),c=t==='matriarch'?{x:G.vault.x,z:G.vault.z}:mini?{x:e.home[0],z:t==='jarl'?325*6:e.home[1]}:{x:A.x*6,z:A.z*6};p.x=c.x-14;p.z=c.z-10;p.y=groundAt(p.x,p.z,t==='jarl'?23*6:A.h*6+30)+.1;
 const st=()=>{p.hp=5;p.inv=2;if(G.frost)G.frost.cold=0;if(G.fr&&G.fr.av)G.fr.av=null;if(G.state==='cine')V.KEYS.add('KeyE');G.hitstop=0;BK.slow=0;gameStep(1/60);V.KEYS.clear();};
 for(let k=0;k<1500;k++){st();if(t==='matriarch'&&!e)e=G.vault.boss;if(BK.f&&G.state==='play'&&!['wait','intro','cine'].includes(e.state))break;}
 const sig={},rests=[],bad=[];let run=0,name='',r=0,maxu=0,last='',same=0;
 for(let n=0;n<sec*60;n++){if(n===Math.floor(sec*20))e.hp=e.max*.6;if(n===Math.floor(sec*40))e.hp=e.max*.3;e.ultT=99;const s0=e.state;st();const S=!e.ult&&BK.SIG[t](e,e.st,e.state);
  if(S&&!(e.idl>0)){if(name!==e.state){if(run>.1)(sig[name]=sig[name]||[]).push([run,maxu]);run=0;name=e.state;}run+=1/60;maxu=S;}else if(run){if(run>.1)(sig[name]=sig[name]||[]).push([run,maxu]);run=0;name='';}
  if(e.idl>0)r+=1/60;else if(r){rests.push(+r.toFixed(2));r=0;}if(e.state===s0)same+=1/60;else same=0;if(same>12&&last!==e.state){last=e.state;bad.push('stuck in '+e.state);}}
 const o={};for(const k in sig){const a=sig[k],m=a.reduce((x,q)=>x+q[0],0)/a.length;o[k]=m.toFixed(2)+'s (+'+[...new Set(a.map(q=>q[1][1]))].join('/')+')';}
 return {signals:o,rest:[Math.min(...rests),Math.max(...rests),rests.length],bad};}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 200, 'height': 150}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:300]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        for t in os.environ.get('B', ','.join(LV)).split(','): print(t, json.dumps(await pg.evaluate(JS, [t, LV[t], int(os.environ.get('SEC', 90))])), flush=True)
        await b.close()
asyncio.run(main())
