"""Plays the rides, puzzles and the quest of Emberforge Depths with real steps (wagon, gears, water, furnaces, lift, knock-out, reload).
FILM=out.png takes pictures. HERO=momo ONLY=wagon,gears,water,fur,lift,save"""
import os, io, base64, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
INIT = '''h=>{const V=__vox,G=V.G,S=V.SAVE(),K=V.KEYS;localStorage.removeItem('momo3d-run');S.eq.weapon='ember';if(!S.wep.includes('ember'))S.wep.push('ember');newGame(h,7);ov(null);G.gs=gearStats();G.gs.block=0;const E=G.em,p=G.p;
 window.T={E,p,put(x,z,y){p.x=x;p.z=z;p.y=(y??groundAt(x,z,400))+.1;p.vx=p.vy=p.vz=0;p.inv=0;p.hp=5;p.atk=null;p.ground=true;K.clear();},
  step(n,f){for(let i=0;i<n;i++){K.clear();if(f)for(const k of f(i)||[])K.add(k);G.state=G.state==='talk'?'play':G.state;gameStep(1/60);for(const e of G.en)if(e.I)e.I.t+=1/60;G.pI.t+=1/60;}K.clear();},
  aim(){let b=null,m=1e9;for(const e of G.en)if(!e.dead){const d=Math.hypot(e.x-p.x,e.z-p.z);if(d<m&&Math.abs(e.y-p.y)<14){m=d;b=e;}}return [b,m];},
  go(x,z){const dx=x-p.x,dz=z-p.z,q=Math.hypot(dx,dz)||1,y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]];V.TS.mx=(dx*r[0]+dz*r[1])/q;V.TS.my=(dx*f[0]+dz*f[1])/q;return q;},stop(){V.TS.mx=V.TS.my=0;}};return 'ok';}'''
SHOT = "new Promise(r=>{const G=__vox.G,s=G.state;G.state='paused';let n=0;const f=()=>{if(n++<3)return requestAnimationFrame(f);const c=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];G.state=s;r(c.toDataURL('image/jpeg',.85));};requestAnimationFrame(f);})"
async def main():
    from PIL import Image
    ims = []; only = os.environ.get('ONLY', 'fur,wagon,gears,water,lift,save').split(',')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        g = await b.new_page(viewport={'width': 640, 'height': 420}); g.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:600]))
        await g.goto('file://' + ROOT + '/index.html'); await g.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await g.evaluate(INIT, os.environ.get('HERO', 'momo')); await g.evaluate("document.getElementById('hud').style.display='none'")
        async def shot():
            if os.environ.get('FILM'): u = await g.evaluate(SHOT); ims.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB').resize((560, 368)))
        async def ev(js): r = await g.evaluate('()=>{const V=__vox,G=V.G,{E,p}=T;' + js + '}'); print(r) if r is not None else None
        if 'fur' in only:
            for k in range(3):
                await ev(f"const f=E.fur[{k}];T.put(f.x,f.z-27);const n=f.g.filter(e=>!e.dead).length;T.step(3,()=>['KeyE']);const a=f.lit;for(const e of f.g)e.dead||(e.dead=true,e.I.s=0);T.step(5);T.step(3,i=>i?['KeyE']:[]);const L=f.lit;return 'furnace {k}: guards '+n+', lit with guards '+a+', after '+L+' dist '+Math.hypot(p.x-f.x,p.z-f.z).toFixed(0);")
                await g.evaluate('()=>T.step(40)'); await shot()
        if 'wagon' in only:
            await ev("const W=E.wag;T.put(W.x,W.z,W.y+1);T.step(20);const o=document.getElementById('prompt').textContent;T.step(3,i=>i?['KeyE']:[]);return 'prompt '+o+' | state '+W.st;")
            for k in range(20):
                await g.evaluate('''()=>{const V=__vox,G=V.G,{E,p}=T,W=E.wag;T.step(120,i=>{if(p.hp<3)p.hp=5;if(W.st!=='go'){T.stop();return [];}const [e,m]=T.aim();if(e&&m<16){T.stop();p.ry=Math.atan2(e.x-p.x,e.z-p.z);return i%9<4?['KeyJ']:[];}
                 if(e&&m<60&&(e.car===W||e.car===W.c2)&&e.md!=='air'&&e.md!=='perch'){T.go(e.x,e.z);return [];}const [x,z]=EM.glo(W,0,13);if(Math.hypot(x-p.x,z-p.z)>4)T.go(x,z);else T.stop();return W.cool<=0&&G.en.some(e=>!e.dead&&e.car===W&&e.md!=='perch')&&i%9<4?['KeyE']:[];});T.stop();}''')
                await ev("const W=E.wag,n=c=>G.en.filter(e=>!e.dead&&e.car===c).length;return ['t',((W.i-W.a)/(W.b-W.a)).toFixed(2),W.st,'v',W.v.toFixed(0),'on wagon',W.tc+1,'riders',n(W)+'+'+n(W.c2),'waiting',G.en.filter(e=>!e.dead&&e.md==='perch').length,'wave',W.wv,'track',W.ti+'/'+W.tk.length,'rising',W.tl.length,'engine to rising piece',W.tl.length?(W.tl[0].l-W.tf).toFixed(0)+' at '+W.tl[0].r.toFixed(2):'-','gems',G.gems,'fire',W.bo.toFixed(1),'hearts',p.hp,'on',EM.onWag(),'falls',G.falls].join(' ')")
                if k in (0, 2, 4, 6, 8, 10, 12, 14): await shot()
            await ev("const W=E.wag,o=[];for(const [a,b] of [[0,-24],[0,-48],[0,-70]]){}T.put(W.x,W.z,W.y+1);T.step(10);const s=EM.rp(W.b),side=[(s.x+s.tz*6)*6,(s.z-s.tx*6)*6];T.step(150,()=>{T.go(side[0],side[1]);return [];});const d1=Math.hypot(p.x-side[0],p.z-side[1]),y1=p.y;const S=V.SAMP(),b=EM.TR().b,q=S[b+30];let i=Math.round(W.b);T.step(700,()=>{let x,z;if(i<b+12){const s=EM.rp(i);x=(s.x+s.tz*6)*6;z=(s.z-s.tx*6)*6;}else{x=q.x*6;z=q.z*6;}if(i<b+12&&Math.hypot(x-p.x,z-p.z)<9)i+=3;T.go(x,z);return [];});T.stop();return 'platform: distance '+d1.toFixed(0)+' height '+y1+', way on: distance '+Math.hypot(p.x-q.x*6,p.z-q.z*6).toFixed(0)+' falls '+G.falls;"); await shot()
        if 'gears' in only:
            await ev("const o=[];for(const k of [0,1,1,2,2]){const g=E.gear[k];T.put(g.x,g.z-9);p.ry=0;T.step(30,i=>i>2&&i<6?['KeyJ']:[]);T.step(20);o.push(E.gear.map(q=>q.a%4).join(''));}T.step(150);return 'gears '+o.join(' ')+' gate '+E.gate.open+' doors off '+E.gate.bx.filter(b=>b.off).length;"); await shot()
            await ev("const gt=E.gate;T.put(gt.x+22,gt.z-26);T.step(170,()=>{T.go(gt.x-40,gt.z+48);return [];});T.stop();return 'through the gate: '+(p.z>gt.z)+' hearts '+p.hp;")
        if 'water' in only:
            for k in range(3):
                await ev(f"const t=E.tow[{k}],n=E.tow[{k+1}];T.put(t.x+(t.x-n.x>0?6:6),t.z+11);p.x=t.x;p.z=t.z;const q=EM.LAKE();const s=V.SAMP()[q[{k}]-({k}?0:7)];T.put(s.x*6,s.z*6);EM.pour(t);T.step(70);window.CR=E.crust.length;return 'tower {k}: tiles '+CR;"); await shot()
                await ev(f"const S=V.SAMP(),q=EM.LAKE();let i=q[{k}];const e=q[{k+1}]+({k}===2?7:0);let hp=p.hp,b=0;T.step(420,()=>{{while(i<e&&Math.hypot(S[i].x*6-p.x,S[i].z*6-p.z)<9)i++;T.go(S[i].x*6,S[i].z*6);if(p.hp<hp){{b++;hp=p.hp=5;}}return [];}});T.stop();const d=Math.hypot(S[e].x*6-p.x,S[e].z*6-p.z);return 'crossed, distance to the end '+d.toFixed(0)+' burns '+b;")
        if 'lift' in only:
            await ev("const L=E.lift;T.put(L.x,L.z,L.y+1);T.step(20);const o=document.getElementById('prompt').textContent;T.step(3,i=>i?['KeyE']:[]);return 'prompt '+o+' | '+L.st;")
            for k in range(9):
                await ev("const L=E.lift;T.step(240,i=>{if(p.hp<3)p.hp=5;const e=L.foe;if(e&&!e.dead&&!e.dr){const b=e.I.ry+Math.PI,x=e.x+Math.sin(b)*13,z=e.z+Math.cos(b)*13;if(Math.hypot(x-p.x,z-p.z)>6)T.go(x,z);else{T.stop();p.ry=Math.atan2(e.x-p.x,e.z-p.z);return i%9<4?['KeyJ']:[];}}else T.stop();return [];});T.stop();return [L.st,'y',L.y.toFixed(0),'warden',L.foe?L.foe.dead?'dead':L.foe.hp.toFixed(1)+' '+L.foe.state:'-','hearts',p.hp,'on',EM.onLift(),'falls',G.falls,'ore',V.SAVE().ore||0].join(' ')")
                if k in (0, 2, 4): await shot()
        if 'save' in only:
            await ev("const S=V.SAMP(),s=S[S.length-300];T.put(EM.LIFT[0]*6+70,EM.LIFT[1]*6+36);T.step(30);p.ground=true;const ok=RUN.save(true);const a=JSON.stringify(EM.snap());newGame(G.hero,7);T.E=G.em;T.p=G.p;return 'saved '+ok+' same after reload '+(JSON.stringify(EM.snap())===a)+' '+a;")
            await ev("const L=G.em.lift;p.x=L.x;p.z=L.z;p.y=L.y+1;gameStep(1/60);return 'quest '+G.lf.quests.map(q=>q.id+' '+q.state+' '+q.have)+' lift '+L.st;")
        await b.close()
    if ims:
        c = 4; o = Image.new('RGB', (560 * c, 368 * -(-len(ims) // c)))
        for i, m in enumerate(ims): o.paste(m, (i % c * 560, i // c * 368))
        o.save(os.environ['FILM'])
asyncio.run(main())
