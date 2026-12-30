"""A bot rides the steam train of Emberforge Depths from start to end with real keys: fights, dodges marks, throws coal, rests at the halt. Prints what happens where (s = way of the first wagon), hits and the time.
MODE=coal (throws whenever it can) | late (misses the bridge twice) | fight (no coal after the halt: the Track breaker climbs over) | none (never). HERO=rook"""
import os,sys
from playwright.sync_api import sync_playwright
M=os.environ.get('MODE','coal');H=os.environ.get('HERO','momo')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':320,'height':220});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:700]))
    g.goto('file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/index.html');g.wait_for_function('window.__vox&&__vox.ready',timeout=250000)
    g.evaluate('''([M,H])=>{const V=__vox;localStorage.removeItem('momo3d-run');const S=V.SAVE();S.eq.weapon='ember';if(!S.wep.includes('ember'))S.wep.push('ember');newGame(H,7);ov(null);const G=V.G;G.gs=gearStats();G.gs.block=0;const p=G.p,W=G.em.wag,K=V.KEYS;p.x=W.x;p.z=W.z;p.y=W.y+1;window.LOG=[];window.TT=0;window.hits=0;window.wasted=0;const T0=window.toast;window.lastT='';
     const go=(x,z)=>{const dx=x-p.x,dz=z-p.z,q=Math.hypot(dx,dz)||1,y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]];V.TS.mx=(dx*r[0]+dz*r[1])/q;V.TS.my=(dx*f[0]+dz*f[1])/q;},stop=()=>{V.TS.mx=V.TS.my=0;};let n=0,lt='';
     window.RUNN=sec=>{for(let i=0;i<sec*60;i++){n++;TT+=1/60;K.clear();G.state=G.state==='talk'?'play':G.state;if(G.state!=='play')G.state='play';const hp=p.hp;if(hp<3)p.hp=5;
      let danger=null;if(W.st==='dock'&&!W.at||W.st==='halt'){if(n%40<3&&(W.st!=='halt'||(window.hw=(window.hw||0)+1)>8))K.add('KeyE');stop();}
      else if(W.st==='go'){let t=null,m=1e9;for(const e of G.en)if(!e.dead&&e.car&&Math.abs(e.y-p.y)<13&&!['perch','sit','throw','rise','wait','hold','rammed'].includes(e.md)){const q=Math.hypot(e.x-p.x,e.z-p.z);if(q<m){m=q;t=e;}}
       // where not to stand
       const c=W.tc?W.c2:W,L=EM.loc(c,p.x,p.z),B=[];for(const q of W.rk)if(q.c===c)B.push([q.u,q.v,11]);for(const q of W.df)if(q.c===c)B.push([q.u,q.v,8]);for(const q of W.er)if(q.t<2.8)B.push([q.sd*18,L[1],22]);for(const q of W.bm)if(q.c===c&&q.st!=='back'){B.push([q.u,q.v,18]);if(q.st==='fuse'&&Math.hypot(q.x-p.x,q.z-p.z)<20){p.ry=Math.atan2(q.x-p.x,q.z-p.z);if(n%9<4)K.add('KeyJ');}}
       for(const e of G.en)if(!e.dead&&e.t==='lbat'&&e.md==='dive'&&e.st<1.2)B.push([e.u1,e.v1+(W.tc?54:0),12]);for(const e of G.en)if(!e.dead&&e.t==='lbat'&&e.md==='drop'&&e.st<1.9){for(const u of [-10,0,10])B.push([u,e.v1+(W.tc?54:0),8]);}
       const tb=W.tbk;if(tb&&!tb.dead&&tb.car===c&&['smash','sweep','leap'].includes(tb.md)&&tb.st<1.1)B.push([tb.md==='leap'?tb.tu:tb.u,tb.md==='leap'?tb.tv:tb.v,22]);
       const bad=(u,v)=>B.reduce((s,[a,b2,r])=>s+Math.max(0,r-Math.hypot(u-a,v-b2)),0);
       if(bad(L[0],L[1])>0){let bu=0,bv=0,bs=1e9;for(let u=-12;u<=12;u+=3)for(let v=-18;v<=18;v+=3){const s=bad(u,v)*4+Math.hypot(u-L[0],v-L[1])*.4;if(s<bs){bs=s;bu=u;bv=v;}}const [x,z]=EM.glo(c,bu,bv);go(x,z);}
       else if(t&&m<17){stop();p.ry=Math.atan2(t.x-p.x,t.z-p.z);if(n%9<4)K.add('KeyJ');}else if(t&&m<70&&t.md!=='air'&&t.md!=='leap')go(t.x,t.z);else{const [x,z]=EM.glo(W,0,13);if(Math.hypot(x-p.x,z-p.z)>4)go(x,z);else stop();}
       if(W.cool<=0&&(M==='coal'||M==='fight'&&W.s<1190||(window.wasted>1&&M==='late'))&&n%9<4&&!W.lump)K.add('KeyE');}
      gameStep(1/60);for(const e of G.en)if(e.I&&!e.car)e.I.t+=1/60;G.pI.t+=1/60;if(p.hp<hp){hits++;LOG.push(TT.toFixed(1)+' HIT s='+W.s.toFixed(0)+' '+[W.er.length&&'er',W.rk.length&&'rk',W.bm.length&&'bm',W.df.length&&'df',W.tbk&&!W.tbk.dead&&W.tbk.md,...G.en.filter(e=>!e.dead&&e.t==='lbat').map(e=>e.md)].filter(Boolean).join(','));}
      if(W.br.bk===2&&!window._b)window._b=1,wasted++;if(!W.br.bk)window._b=0;
      const to=document.getElementById('toast').textContent;if(to!==lt){lt=to;LOG.push(TT.toFixed(1)+' s='+W.s.toFixed(0)+' "'+to.slice(0,60)+'"');}
      if(W.at){LOG.push('END '+TT.toFixed(1)+' hits '+hits+' falls '+G.falls+' gems '+G.gems);return 1;}}
      LOG.push(TT.toFixed(0)+'| '+W.st+' s='+W.s.toFixed(0)+' v='+W.v.toFixed(0)+' foes '+G.en.filter(e=>!e.dead&&e.car).map(e=>e.t+':'+e.md).join(' ')+' fps-insts '+G.insts.length+' on '+EM.onWag()+' trk '+W.ti);return 0;};0}''',[M,H])
    for k in range(60):
        e=g.evaluate('RUNN(5)');
        for l in g.evaluate('LOG.splice(0)'):print(l)
        if e:break
    b.close()
