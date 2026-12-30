"""Lava bat, Goblin bomber, Track breaker on foot: goes to every extra group of Emberforge, stands there (MODE=stand) or fights (default), and prints which attacks came, hits, whether they can be beaten, and rule breaks (in walls, in lava, lost)."""
import os
from playwright.sync_api import sync_playwright
M=os.environ.get('MODE','fight');H=os.environ.get('HERO','momo');W=os.environ.get('W','ember');T=int(os.environ.get('SEC','40'))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':300,'height':200});bad=[]
    g.on('pageerror',lambda e:(bad.append(1),print('ERR',(e.stack or str(e))[:700])))
    g.goto('file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=250000)
    NEW='''([H,W])=>{const V=__vox;localStorage.removeItem('momo3d-run');const S=V.SAVE();S.eq.weapon=W;if(!S.wep.includes(W))S.wep.push(W);newGame(H,7);ov(null);const G=V.G;G.gs=gearStats();G.gs.block=0;window.GR=[];const R=G.en.filter(e=>['lbat','gbomb','tbrk'].includes(e.t));
      for(const e of R){let q=GR.find(q=>Math.hypot(q[0].home[0]-e.home[0],q[0].home[1]-e.home[1])<34);if(q)q.push(e);else GR.push([e]);}return GR.length;}'''
    n=g.evaluate(NEW,[H,W])
    for k in [int(x) for x in os.environ['G'].split(',')] if os.environ.get('G') else range(n):
        g.evaluate(NEW,[H,W])
        r=g.evaluate('''([k,M,T])=>{const V=__vox,G=V.G,p=G.p,K=V.KEYS,E=G.em,Q=GR[k],h=Q[0].home,seen={},o=[];let hits=0,bad={},t=0;const fw=[-Math.sin(V.cam.yaw),-Math.cos(V.cam.yaw)],rt=[-fw[1],fw[0]],go=(x,z)=>{const dx=x-p.x,dz=z-p.z,q=Math.hypot(dx,dz)||1;V.TS.mx=(dx*rt[0]+dz*rt[1])/q;V.TS.my=(dx*fw[0]+dz*fw[1])/q;},stop=()=>{V.TS.mx=V.TS.my=0;};
         let s=null;for(const q of V.SAMP()){const d=Math.hypot(q.x*6-h[0],q.z*6-h[1]);if(d>38&&d<60&&(!s||d<s[1])&&Math.abs(groundAt(q.x*6,q.z*6,400)-Q[0].hy)<14)s=[q,d];}if(!s){for(const o2 of [[40,0],[0,40],[-40,0],[0,-40]]){const g=groundAt(h[0]+o2[0],h[1]+o2[1],Q[0].hy+9);if(g>0&&Math.abs(g-Q[0].hy)<8)s=[{x:(h[0]+o2[0])/6,z:(h[1]+o2[1])/6}];}}if(!s)return 'no place to stand at '+h;
         for(const e of G.en)if(!Q.includes(e)&&!e.dead&&Math.hypot(e.x-h[0],e.z-h[1])<170&&!RUN.BOSS.includes(e.t)){e.dead=true;e.I.s=0;}p.x=s[0].x*6;p.z=s[0].z*6;p.y=groundAt(p.x,p.z,400)+.1;p.vx=p.vy=p.vz=0;p.hp=5;G.falls=0;const fl0=G.falls;let n=0,tk=0;
         for(;t<T&&Q.some(e=>!e.dead);t+=1/60){n++;K.clear();if(G.state!=='play')G.state='play';if(p.hp<3)p.hp=5;const hp=p.hp;stop();
          if(M==='fight'){let b=null,m=1e9;for(const e of G.en)if(!e.dead&&(Q.includes(e)||e.wv)){const D=Math.hypot(e.x-p.x,e.z-p.z),r=D+(Math.abs(e.y-p.y)>12?60:0);if(r<m){m=r;b=e;}}const tb=Q.find(e=>e.t==='tbrk'&&!e.dead);let danger=tb&&(['smash','sweep'].includes(tb.md)&&tb.st<1);
           for(const x of [...E.shots.filter(h=>h.st!=='back').map(h=>[h.x,h.z]),...E.kegs.filter(k=>k.st==='roll').map(k=>[k.x,k.z])])if(Math.hypot(x[0]-p.x,x[1]-p.z)<19&&n%10<4){p.ry=Math.atan2(x[0]-p.x,x[1]-p.z);K.add('KeyJ');}
           if(danger&&m<27)go(p.x*2-tb.x,p.z*2-tb.z);else if(b){const D=Math.hypot(b.x-p.x,b.z-p.z);if(Math.abs(b.y-p.y)<13&&D<15){p.ry=Math.atan2(b.x-p.x,b.z-p.z);if(n%9<4)K.add('KeyJ');}else if(Math.abs(b.y-p.y)<13&&b.md!=='hide')go(b.x,b.z);else if(b.md==='hide')go(b.home[0],b.home[1]);}}
          else if(Q[0].t==='tbrk'&&Q[0].md==='hide')go(h[0],h[1]);
          gameStep(1/60);for(const e of G.en)if(e.I&&!e.emb)e.I.t+=1/60;for(const e of G.en)if(e.t==='cimp')e.I.t+=1/60;G.pI.t+=1/60;if(p.hp<hp)hits++;
          for(const e of Q){if(e.dead)continue;if(e.md&&!seen[e.t+':'+e.md])seen[e.t+':'+e.md]=1;if(!isFinite(e.x+e.y+e.z))bad.nan=1;if(e.md==='hide'||e.by&&!e.by.dead)continue;if(e.t!=='lbat'&&V.gget(Math.floor(e.x/6),Math.floor((e.y-1)/6),Math.floor(e.z/6))===15&&e.md!=='fall')bad['lava '+e.t]=(bad['lava '+e.t]||0)+1;if(e.t==='lbat'&&V.solidAt&&V.solidAt(e.x,e.y+7,e.z))bad.wall=(bad.wall||0)+1;}
          for(const e of Q)if(e.thr||E.scr)tk++;}
         stop();K.clear();return Q.map(e=>e.t).join('+')+' at '+h.map(v=>Math.round(v/6))+' | '+Object.keys(seen).join(' ')+' | '+t.toFixed(0)+' s, hits taken '+hits+', falls '+G.falls+', left '+Q.filter(e=>!e.dead).map(e=>e.t+' '+e.hp.toFixed(1)).join(',')+' | bad '+JSON.stringify(bad);}''',[k,M,T])
        print(r,flush=True)
    b.close();print('PASS' if not bad else 'FAIL')
