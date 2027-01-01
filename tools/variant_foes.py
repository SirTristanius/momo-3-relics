"""The special versions of slime, bat, burr, beetle and shardling in every world: which one lives where, that they move, hurt and die properly, and the ghost moves of world 8. Prints PASS."""
import os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); bad = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox']); g = b.new_page(viewport={'width': 800, 'height': 500}); errs = []
    g.on('pageerror', lambda e: errs.append((e.stack or str(e))[:500])); g.goto('file://' + ROOT + '/index.html'); g.wait_for_function('window.__vox&&__vox.ready', timeout=180000)
    for lv in map(int, os.environ.get('LV', '2,3,4,5,6,8').split(',')):
        r = json.loads(g.evaluate("""l=>{const t0=performance.now();newGame('momo',l);ov(null);const G=__vox.G,out={start:Math.round(performance.now()-t0),n:G.en.length},c=out.c={};for(const e of G.en)if(['slime','bat','burr','beetle','shard'].includes(e.t)){const k=e.t+'>'+e.I.m.id;c[k]=(c[k]||0)+1;}
          G.state='play';out.r={};if(l===8)return JSON.stringify(out);for(const t of ['slime','bat','burr','beetle']){const p=G.p,e=spawnEnemy(t,p.x+18,p.z+6,t==='burr'?[p.x-30,p.x+40]:null),an={};for(let i=0;i<200;i++){p.hp=9;e.I.t+=1/60;gameStep(1/60);an[e.I.anim]=1;if(e.dead)break;}const d0=e.dead;if(!e.dead)damage(e,99,0,0);const f=G.fxs.filter(f=>f.anim==='Shatter').pop();
           out.r[t]=[e.I.m.id,Object.keys(an).join('/'),Math.round(Math.hypot(e.x-e.home[0],e.z-e.home[1])),f?f.id:0,d0];for(let i=0;i<150;i++)gameStep(1/60);}return JSON.stringify(out);}""", lv))
        print(lv, json.dumps(r))
        for t, q in r['r'].items():
            if '_' in q[0] and q[3] != 'shat_' + q[0]: bad.append((lv, t, q))
    # world 8: every place stands on firm ground; what each of the three does in both worlds
    r = json.loads(g.evaluate("""()=>{const G=__vox.G,p=G.p,E=G.hg,out={bad:[],r:{}};for(const e of G.en)if(e.mob){const y=groundAt(e.x,e.z,e.y+6);if(y<-900||Math.abs(y-e.y)>7)out.bad.push([e.t,Math.round(e.x/6),Math.round(e.z/6),y]);}
      out.mobs=G.en.filter(e=>e.mob).length;const s=HG.at(3,.6);for(const w of [0,1])for(const t of ['slime','burr','shard']){p.x=s.x*6;p.z=s.z*6;p.y=groundAt(p.x,p.z,300);E.lan=1;E.cd=0;if(E.w!==w)HG.flip();for(const q of G.en)if(Math.hypot(q.x-p.x,q.z-p.z)<300)q.dead=true;G.en=G.en.filter(q=>!q.dead);
        const [x,z]=HG.off(s,3.6),e=spawnEnemy(t,x*6,z*6),st={},x0=p.x,z0=p.z;let hits=0,fire=0,orb=0,thr=0;for(let i=0;i<900;i++){p.x=x0;p.z=z0;p.vx=p.vz=0;E.fog=0;p.hp=9;e.hp=99;p.inv=Math.min(p.inv,.2);gameStep(1/60);if(p.hp<9)hits++;st[e.state]=(st[e.state]||0)+1;fire=Math.max(fire,E.gf.length);orb=Math.max(orb,G.orbs.length);thr=Math.max(thr,E.thr.length);if(e.dead)break;}
        e.hp=5;const hp=e.hp;e.state='idle';damage(e,1,0,0);const hurt1=e.hp<hp;damage(e,99,0,0);out.r[t+w]={id:e.I.m.id,gh:e.I.gh,st,hits,fire,orb,thr,hurt1,dead:e.dead};for(let i=0;i<60;i++)gameStep(1/60);}return JSON.stringify(out);}"""))
    print(json.dumps(r, indent=0).replace('\n', ' ')); bad += r['bad']
    for k, q in r['r'].items():
        if not q['dead'] or not q['hurt1'] or not q['hits'] or k[-1] == '1' and not (q['fire'] or q['orb'] or q['thr']): bad.append((k, q))
    print('errors', errs[:3]); print('FAIL ' + str(bad) if bad or errs else 'PASS'); b.close()
