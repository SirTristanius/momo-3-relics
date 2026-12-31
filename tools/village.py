"""The old village (VL in momo.js, js/village.js): frees the lost person in every world, rebuilds all houses, uses forge, shop and task board, checks the save. FILM=dir takes pictures. LV=1,2.."""
import os, sys, base64, io
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'));FILM=os.environ.get('FILM');LV=[int(x) for x in os.environ.get('LV','1,2,3,4,5,6,7,8').split(',')];bad=0
def ok(n,c,x=''):
    global bad
    print('ok ' if c else 'BAD',n,x);bad+=not c
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':1100,'height':680});errs=[];g.on('pageerror',lambda e:errs.append((e.stack or str(e))[:500]))
    g.goto('file://'+ROOT+'/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=170000)
    def shot(n,hud=0):
        if not FILM:return
        g.evaluate("()=>{__vox.G.state=__vox.G.state==='forge'?'forge':'paused'}");g.wait_for_timeout(2500)
        if hud:g.screenshot(path=f'{FILM}/{n}.png');return
        u=g.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r([...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0].toDataURL('image/jpeg',.9)))))")
        open(f'{FILM}/{n}.jpg','wb').write(base64.b64decode(u.split(',')[1]));g.evaluate("()=>{__vox.G.state='play'}")
    CAM="([x,z,d])=>{const G=__vox.G;window.__camHook=c=>{c.dist=d;c.pitch=.75;c.yaw=Math.PI*1.25;c.tgt[0]=x*6;c.tgt[2]=z*6;c.tgt[1]=G.vil.at.forge.y+8;}}"
    for l in LV:
        r=g.evaluate("""l=>{newGame('momo',l);ov(null);const G=__vox.G,V=__vox.VL(),S=__vox.SAVE();for(let i=0;i<30;i++)gameStep(1/60);const c=G.vil.cage;if(!c)return {no:1};
          const o=[c.k,c.x/6,c.z/6];G.en.length=0;G.p.x=c.x-7;G.p.z=c.z-3;G.p.y=c.y+1;for(let h=0;h<4&&G.vil.cage;h++){for(let i=0;i<40;i++)gameStep(1/60);G.p.x=c.x-7;G.p.z=c.z-3;G.p.atk={type:'blade',t:0,combo:0,hit:true};gameStep(1/60);}
          return {o,free:!G.vil.cage,p:[...S.vil.p],npc:!!G.vil.at[c.k].N};}""",l)
        ok('world %d person'%l,r.get('free') and r.get('npc'),r)
        if FILM:
            g.evaluate(CAM,[12,9,150]);g.evaluate("()=>{const G=__vox.G;G.p.x=19*6;G.p.z=8.5*6;G.p.y=G.vil.at.forge.y+1;}");shot('ruin%d'%l)
    # rebuild everything in the last world
    r=g.evaluate("""()=>{const G=__vox.G,V=__vox.VL(),S=__vox.SAVE();S.bank=5000;S.ore=9;const o=[];for(const k in V.S)for(let l=0;l<3;l++){V.open(k);const b0=S.bank;V.click('build');o.push(b0-S.bank);for(let i=0;i<200;i++)gameStep(1/60);}return {o,b:S.vil.b,state:G.state,g:Object.values(G.vil.at).map(q=>q.I.grow)};}""")
    ok('all built',all(v==3 for v in r['b'].values()) and len(r['b'])==8,r)
    r=g.evaluate("""()=>{const G=__vox.G,V=__vox.VL(),S=__vox.SAVE();V.open('forge');const w=S.eq.weapon;for(let i=0;i<4;i++)V.click('wep',w);const l=V.wl();V.open('shop');const st=V.stock().length,h=G.p.hp;V.click('buy','0');V.click('buy','3');V.open('board');const t=S.vil.t.length;S.vil.t[0].h=S.vil.t[0].n;const b=S.bank;V.click('claim','0');return {l,st,hb:S.vil.hb,h,h2:G.p.hp,t,b:S.bank-b,t2:S.vil.t.length,ore:S.ore};}""")
    ok('forge shop board',r['l']==3 and r['st']==5 and r['hb']==1 and r['t']==3 and r['b']>0 and r['t2']==3,r)
    for k in ['forge','shop','board','mason']:
        g.evaluate("k=>__vox.VL().open(k)",k)
        if FILM:shot('win_'+k,1)
    g.evaluate("()=>LF.forge(false)")if g.evaluate("typeof LF!=='undefined'") else g.evaluate("()=>document.querySelector('#lfforge [data-a=close]').click()")
    for l in LV:
        g.evaluate("l=>{newGame('momo',l);ov(null);for(let i=0;i<30;i++)gameStep(1/60);const G=__vox.G;G.p.x=19*6;G.p.z=8.5*6;G.p.y=G.vil.at.forge.y+1;}",l)
        ok('world %d built village'%l,g.evaluate("()=>__vox.G.npcs.length>=8&&Object.values(__vox.G.vil.at).every(o=>/_3_/.test(o.I.m.id))"))
        # walk down the street with real movement
        w=g.evaluate("""()=>{const G=__vox.G,p=G.p,y0=p.y;p.x=21*6;p.z=8.4*6;let i=0;for(;i<900&&p.x>6.3*6;i++){__vox.KEYS.clear&&0;p.x-=.6;gameStep(1/60);if(p.y<y0-6)break;}return [p.x/6,p.y-y0];}""");ok('street free %d'%l,w[0]<6.5 and abs(w[1])<5,w)
        if FILM:g.evaluate(CAM,[12,9,150]);g.evaluate("()=>{const G=__vox.G;G.p.x=20*6;G.p.z=8.5*6;}");shot('full%d'%l)
    g.reload();g.wait_for_function('window.__vox&&__vox.ready',timeout=170000);r=g.evaluate("()=>[__vox.SAVE().vil,__vox.SAVE().wl]");ok('saved',len(r[0]['p'])==len(LV) and r[1],r)
    print('errors',errs);b.close();sys.exit(bad+len(errs))
