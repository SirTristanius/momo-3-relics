"""Thornwood: with all three thorn hearts beaten every hero must get through the bramble gate into Mossjaw's arena,
straight or slanting, after a knock-out and after a reload; with the gate closed nobody may."""
import asyncio,os
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PRE='''()=>{const V=__vox,G=V.G;window.goB=(x0,z0,x1,z1,sec,jump)=>{const p=G.p;if(x0!=null){Object.assign(p,{x:x0*6,z:z0*6,vx:0,vy:0,vz:0,roll:0,atk:null});p.y=groundAt(p.x,p.z,999)+.1;}
 const TS=V.TS;for(let i=0;i<sec*60;i++){if(G.state==='cine'){TS.mx=TS.my=0;V.KEYS.clear();return 'FIGHT';}const yw=V.cam.yaw,fw=[-Math.sin(yw),-Math.cos(yw)],rt=[-fw[1],fw[0]];p.hp=5;p.inv=2;const dx=x1*6-p.x,dz=z1*6-p.z,q=Math.hypot(dx,dz)||1;
 TS.mx=(dx*rt[0]+dz*rt[1])/q;TS.my=(dx*fw[0]+dz*fw[1])/q;V.KEYS.clear();if(jump&&i%40<6)V.KEYS.add('Space');gameStep(1/60);}TS.mx=TS.my=0;return 'no '+[p.x/6,p.y/6,p.z/6].map(v=>v.toFixed(1));};
 window.prepB=(h,open)=>{localStorage.removeItem('momo3d-run');newGame(h,3);ov(null);G.gs=gearStats();G.state='play';for(const e of G.en)if(e.t!=='wyrm'){e.dead=true;e.I.s=0;}if(open)for(const q of G.lf.hearts){q.dead=true;q.I.s=0;}};}'''
JS='''()=>{const G=__vox.G,out=[];let ok=true;const t=(n,r,want)=>{const g=(r==='FIGHT')===want;ok=ok&&g;out.push((g?'ok   ':'FAIL ')+n+': '+r);};
for(const h of ['momo','rook','rusty']){for(const [a,b] of [[30.5,30.5],[29.3,28.5],[32.3,32.3],[29.3,32.3],[32.3,28.7]]){prepB(h,1);t(h+' x '+a+' to '+b,goB(a,163.6,b,174,9,1),true);}
 prepB(h,0);t(h+' gate closed',goB(30.5,162,30.5,174,6,1),false);}
prepB('momo',1);goB(30.5,162,30.5,174,9,1);for(let i=0;i<900&&G.state==='cine';i++)gameStep(1/60);G.state='play';G.cine=null;for(let i=0;i<60;i++)gameStep(1/60);GH.die('Knocked out!');respawn();G.state='play';
t('after a knock-out',goB(30.5,162,30.5,174,9,1),true);
return {ok,out};}'''
async def main():
  async with async_playwright() as p:
    ex=os.environ.get('CHROME');b=await p.chromium.launch(**({'executable_path':ex} if ex else {}),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':300,'height':200});pg.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:500]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    await pg.evaluate(PRE);r=await pg.evaluate(JS);print('\n'.join(r['out']))
    sv=await pg.evaluate("()=>{const G=__vox.G;prepB('momo',1);goB(30.5,158,30.5,161,4,1);__vox.KEYS.clear();for(let i=0;i<60;i++)gameStep(1/60);G.cine=null;G.trans=null;return RUN.save(true)}")
    await pg.reload();await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000);await pg.evaluate(PRE)
    q=await pg.evaluate("()=>{const G=__vox.G;RUN.wantPos=true;newGame('momo',3);ov(null);G.gs=gearStats();G.state='play';for(const e of G.en)if(e.t!=='wyrm'){e.dead=true;e.I.s=0;}return [G.lf.hearts.filter(q=>q.dead).length,goB(null,0,30.5,174,12,1)]}")
    print('after a reload: saved',sv,'hearts',q[0],q[1]);r['ok']=r['ok'] and q[1]=='FIGHT'
    print('PASS' if r['ok'] else 'FAIL');await b.close()
asyncio.run(main())
