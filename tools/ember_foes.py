"""Fights with every enemy of Emberforge Depths in the ash field: does it see the hero, move, use all its attacks, hurt, take damage by its rules, crumble; none may stand in lava.
Also: bombs fly back at the mortar, the guard blocks from the front, opens after a hammer blow, takes double from behind. W=scim, HERO=momo; FILM=1 takes pictures."""
import asyncio,os,json
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=os.path.join(ROOT,'shots');os.makedirs(OUT,exist_ok=True)
PRE='''()=>{const V=__vox,G=V.G;window.setE=(t,D=50,w='ember')=>{localStorage.removeItem('momo3d-run');V.SAVE().eq.weapon=w;newGame('momo',7);ov(null);G.gs=gearStats();G.state='play';for(const e of G.en){e.dead=true;e.I.s=0;}const p=G.p;p.x=66*6;p.z=37*6;p.y=groundAt(p.x,p.z,999)+.1;for(let i=0;i<20;i++)gameStep(1/60);
  const e=spawnEnemy(t,p.x+D*(window.SIDE?-.8:.6),p.z+D*(window.SIDE?.6:.8));e.cool=.4;return e;};window.stepE=(n,f)=>{for(let i=0;i<n;i++){G.state='play';for(const I of G.insts)I.t+=1/60;if(f)f(i);gameStep(1/60);}};}'''
JS='''()=>{const G=__vox.G,out=[];let ok=true;const say=(n,c,x='')=>{ok=ok&&c;out.push((c?'ok   ':'FAIL ')+n+' '+x);};
 const n0={};localStorage.removeItem('momo3d-run');newGame('momo',7);let lav=0;for(const e of G.en){n0[e.t]=(n0[e.t]||0)+1;if(__vox.gget(Math.floor(e.x/6),Math.floor((e.y+1)/6),Math.floor(e.z/6))===15)lav++;}out.push('in the level: '+JSON.stringify(n0));say('nobody starts in lava',!lav,lav);
 for(const t of ['iguard','cimp','lcent','mortar','lmage','slime','beetle']){const e=setE(t,t==='mortar'?80:50),p=G.p,st={},an={};let hits=0,x0=e.x,z0=e.z,far=0,inl=0,hp=p.hp;let li=0;stepE(60*40,i=>{p.hp=5;if(p.inv>li+.3)hits++;li=p.inv;if(e.dead)return;st[e.state]=1;an[e.I.anim]=1;far=Math.max(far,Math.hypot(e.x-x0,e.z-z0));if(__vox.gget(Math.floor(e.x/6),Math.floor((e.y+1)/6),Math.floor(e.z/6))===15)inl++;
   if(i%260===255){const D=[22,60,36,90][(i/260|0)%4];let q=null;for(let a=0;a<6.3&&!q;a+=.3){const x=e.x+Math.sin(a)*D,z=e.z+Math.cos(a)*D,g=groundAt(x,z,e.y+12);if(g>-900&&Math.abs(g-e.y)<7&&__vox.gget(Math.floor(x/6),Math.floor((g+1)/6),Math.floor(z/6))!==15)q=[x,g,z];}if(q){p.x=q[0];p.y=q[1]+.1;p.z=q[2];p.vx=p.vz=p.vy=0;}}});
  say(t,hits>0&&far>4&&!inl&&e.emb===1,JSON.stringify({states:Object.keys(st),anims:Object.keys(an),hitsIn40s:hits,moved:Math.round(far),lava:inl}));}
 const face=(e,back)=>{const p=G.p,a=e.I.ry+(back?Math.PI:0);p.x=e.x+Math.sin(a)*13;p.z=e.z+Math.cos(a)*13;p.y=groundAt(p.x,p.z,e.y+8);p.ry=a+Math.PI;p.inv=9;};
 {let e=setE('iguard',30);e.stun=0;stepE(5);face(e);let h=e.hp;damage(e,1,0,0);say('guard blocks from the front',e.hp===h);face(e,1);damage(e,1,0,0);say('double from behind',e.hp===h-2,e.hp);face(e);damage(e,4,0,0);say('heavy blow opens the shield',e.open>0&&e.hp===h-2);damage(e,1,0,0);say('open guard is hurt',e.hp===h-3);stepE(200);say('shield comes back',!(e.open>0));}
 for(const w of ['ember','clay','ash','icestar','molten','irondag','pebble']){let e=setE('mortar',80,w);const p=G.p,K=__vox.KEYS;let b=null,back=0,h0=e.hp,done=0;stepE(60*14,i=>{if(done)return;p.hp=5;p.inv=2;const s=G.em.shots.find(q=>q.k==='bomb');K.clear();if(s&&s.st==='back')back=1;if(back&&!s||e.dead)done=1;if(s&&s.st==='fuse'){const a=Math.atan2(e.x-s.x,e.z-s.z);p.x=s.x-Math.sin(a)*(w==='pebble'?22:9);p.z=s.z-Math.cos(a)*(w==='pebble'?22:9);p.y=groundAt(p.x,p.z,p.y+9);p.ry=a;if(i%14<5)K.add('KeyJ');}});K.clear();say('bomb knocked back with '+w,back&&(e.dead||e.hp<h0),'hp '+h0+' -> '+e.hp);}
 {const e=setE('lmage',45),p=G.p;e.n=1;e.cool=0;let g=null,hid=0,mx=0;stepE(60*30,()=>{p.hp=5;p.inv=2;const L=G.en.filter(q=>!q.dead&&q.boss===e);mx=Math.max(mx,L.length);if(L[0]){g=g||L[0];if(L[0].rise>0){const h=L[0].hp;damage(L[0],5,0,0);if(L[0].hp===h)hid=1;}}});say('warlock calls a guard',!!g&&mx===1,'at most '+mx+' at a time, hp '+(g&&g.max));say('guard cannot be hit while he climbs out',!!hid);say('called guard fights',g&&['idle','slam','bash','open'].includes(g.state),g&&g.state);damage(e,999,0,0);stepE(90);say('guards crumble with the warlock',g.dead&&!G.en.some(q=>!q.dead&&q.boss===e));}
 for(const t of ['iguard','cimp','lcent','mortar','lmage','slime','beetle']){const e=setE(t,40);stepE(30);e.open=1;const n=G.fxs.length;damage(e,99,0,0);say(t+' crumbles',e.dead&&G.fxs.some(f=>f.anim==='Crumble'));stepE(150);}
 return {ok,out};}'''
FILM=[('lmage',40,'die',.4),('lmage',40,'die',1.2),('lmage',40,'die',2.2),('iguard',26,'die',.4),('iguard',26,'die',1.15),('iguard',26,'die',2.4),('cimp',34,'die',1.1),('lmage',55,'erupt',1.75),('lmage',50,'summon',2.2),('lmage',30,'wave',1.35),('lmage',70,None,1.2),('iguard',30,'hot',.9),('iguard',26,'slam',1.08),('cimp',34,None,1.2),('lcent',60,'roll',1.3),('mortar',60,'fire',3.95),('beetle',18,None,1.4),('slime',22,None,1.5),('lmage',26,'die',1)]
async def main():
  async with async_playwright() as p:
    ex=os.environ.get('CHROME');b=await p.chromium.launch(**({'executable_path':ex} if ex else {}),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    film=os.environ.get('FILM');pg=await b.new_page(viewport={'width':640,'height':420} if film else {'width':300,'height':200});pg.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:500]))
    await pg.goto('file://'+ROOT+'/index.html');await pg.wait_for_function('window.__vox&&window.__vox.ready',timeout=240000);await pg.evaluate(PRE)
    if film:
      from PIL import Image
      ims=[]
      for i,(t,D,st,at) in enumerate(FILM):
        await pg.evaluate('''([t,D,st,at])=>{window.SIDE=1;const G=__vox.G,e=setE(t,D);G.p.inv=99;window.__camHook=c=>{const p=G.p,k=.72;c.tgt[0]=e.x*k+p.x*(1-k);c.tgt[1]=e.y+8;c.tgt[2]=e.z*k+p.z*(1-k);c.dist=t==='lmage'?150:t==='iguard'||t==='mortar'?110:62;};if(t==='cimp')for(const o of [-14,14]){const q=spawnEnemy(t,e.x+o,e.z-o);q.cool=9;}stepE(20);if(st==='hot'){e.hp=2;}else if(st==='die'){e.state=t==='lmage'?'wave':t==='iguard'?'slam':'throw';e.st=0;e.fired=0;e.I.t=0;stepE(45,()=>{G.p.inv=9;});e.open=1;damage(e,99,0,0);}else if(st){e.I.ry=Math.atan2(G.p.x-e.x,G.p.z-e.z);e.state=st;e.st=0;e.fired=0;e.I.t=0;}else if(t==='beetle'){e.state='fuse';e.st=0;}stepE(Math.round(at*60),()=>{G.p.inv=9;});G.state='paused';for(const q of ['pausebox','ov'])document.getElementById(q)&&0;for(const q of ['hud','gfx'])if(document.getElementById(q))document.getElementById(q).style.display='none';window.WG=[0,1,2,3,4,5,6,7].map(k=>Math.round(groundAt(e.x+Math.sin(k*.785)*26,e.z+Math.cos(k*.785)*26,e.y+20)-e.y));}''',[t,D,st,at])
        await pg.wait_for_timeout(2500);print(t,st,await pg.evaluate('WG'));f=f'{OUT}/_ef{i}.png';await pg.screenshot(path=f);ims.append(Image.open(f).convert('RGB').resize((480,315)))
      c=Image.new('RGB',(480*3,315*-(-len(ims)//3)))
      for i,m in enumerate(ims):c.paste(m,(i%3*480,i//3*315))
      c.save(OUT+'/ember_foes.png');print('saved')
    else:
      r=await pg.evaluate(JS);print('\n'.join(r['out']));print('PASS' if r['ok'] else 'FAIL')
    await b.close()
asyncio.run(main())
