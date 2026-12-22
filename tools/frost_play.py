"""Plays the special parts of Frostbite Peaks with real input: sled run (with and without jumping), sliding-block puzzle (pushing),
mirrors, melting ice with fire, avalanche (in the open and behind a rock), Jarl Brumtusk, wolves and mages, saving."""
import os, asyncio, json
from playwright.async_api import async_playwright
HERO = os.environ.get('HERO', 'momo')
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
H = """window.T=(()=>{const V=__vox,G=V.G,TS=V.TS,p=()=>G.p,top=(x,z)=>{for(let y=V.dims()[2]-1;y>0;y--)if(V.gget(Math.floor(x),y,Math.floor(z)))return (y+1)*6;return 0;};
 const wish=(dx,dz)=>{const c=V.cam,f=[-Math.sin(c.yaw),-Math.cos(c.yaw)],r=[-f[1],f[0]];TS.mx=dx*r[0]+dz*r[1];TS.my=dx*f[0]+dz*f[1];},stop=()=>{TS.mx=TS.my=0;TS.jump=TS.atk=TS.talk=0;};
 const step=(n=1)=>{for(let i=0;i<n;i++)gameStep(1/60);},safe=()=>{p().hp=5;p().inv=9;if(G.frost)G.frost.cold=0;};
 const at=(x,z,y)=>{Object.assign(p(),{x:x*6,z:z*6,y:(y!=null?y*6:top(x,z))+.1,vx:0,vy:0,vz:0,swim:false});stop();step(3);};
 const press=k=>{TS[k]=1;step(2);TS[k]=0;step(2);};
 // walk to a point (grid units), jumping when stuck
 const go=(x,z,n=400)=>{for(let i=0;i<n;i++){const dx=x*6-p().x,dz=z*6-p().z,L=Math.hypot(dx,dz);if(L<1.2){stop();step(6);return true;}wish(dx/L*Math.min(1,L/6),dz/L*Math.min(1,L/6));step();}stop();return false;};
 return {G,p,at,step,stop,press,go,wish,safe,top,TS};})();"""
TESTS = {
'sled, steering round everything': """(()=>{T.at(80,45);const F=G.fr,r=[];T.press('talk');if(!G.ride)return 'no ride';const S=__vox.SAMP();let n=0,maxT=0;while(G.ride&&n++<2400){const R=G.ride,i=Math.floor(R.i);let want=0;const o=F.ob.filter(o=>o.i>R.i-3&&o.i<R.i+30).sort((a,b)=>a.i-b.i)[0];T.TS.jump=0;if(o){if(o.k==='ramp')want=o.off;else if(o.k==='log'){want=R.off;if(o.i-R.i<11&&o.i>R.i)T.TS.jump=1;}else want=o.off>0?o.off-2.6:o.off+2.6;}
  const a=S[i],b=S[Math.min(i+7,S.length-1)],w=S[Math.max(0,i-5)],L=Math.hypot(b.x-w.x,b.z-w.z)||1,rx=-(b.z-w.z)/L,rz=(b.x-w.x)/L,k=Math.max(-1,Math.min(1,(want-R.off)*1.2));T.wish(rx*k,rz*k);T.step();maxT=R.t;if(R.hits!==r[0])(window.HL=window.HL||[]).push([Math.floor(R.i),o&&o.k,o&&o.i,+R.off.toFixed(1),o&&o.off]);r[0]=R.hits;}T.stop();T.step(60);return {n:F.ob.map(o=>o.k).join(),time:+maxT.toFixed(1),hits:r[0],end:[p2(G.p.x),p2(G.p.z)],falls:G.falls,HL};})()""",
'sled, no input': """(()=>{G.fr.sl.ret=.01;T.step(5);T.safe();T.at(80,45);T.press('talk');let n=0,h=0;const f0=G.falls;while(G.ride&&n++<2400){h=G.ride.hits;T.step();}T.step(60);return {hits:h,end:[p2(G.p.x),p2(G.p.z)],falls:G.falls-f0,hp:G.p.hp};})()""",
'sliding blocks': """(()=>{const R=FR.R1,F=G.fr,D=__vox.G.lf.doors.find(d=>d.id==='g_cave'),log=[];const sol=[[6,1,0,1],[6,5,-1,0],[4,5,0,-1],[4,3,-1,0],[0,3,0,1]];
  const c=(gx,gz)=>[R.x0+gx*2+1,R.z0+gz*2+1];for(const [gx,gz,dx,dz] of sol){T.safe();const [x,z]=c(gx-dx,gz-dz);T.at(x,z,15);T.wish(dx,dz);T.step(45);T.stop();T.step(90);log.push(F.bl.map(b=>b.gx+','+b.gz).join(' '));}T.step(200);return {log,solved:F.s1,gate:D.state};})()""",
'mirrors': """(()=>{const F=G.fr,D=G.lf.doors.find(d=>d.id==='g_bea');for(const m of F.mi){T.safe();T.at((m.x+9)/6,m.z/6,15);T.press('talk');T.step(20);}T.step(200);return {lit:F.s2,gate:D.state,o:F.mi.map(m=>m.o)};})()""",
'ice wall without and with fire': """(()=>{const K=G.lf.cracks.find(k=>k.melt&&k.x<330);SAVE_eq();T.safe();for(const e of G.en)if(e.t==='wolf'||e.t==='fmage'){e.x=e.home[0];e.dead=true;}T.at(52.5,312.4);T.p().ry=0;T.press('atk');T.step(40);const a=K.broken;T.at(50.5,294.5);T.press('talk');const f=+G.fr.fire.toFixed(1);const ok=T.go(52.5,312.6,900),left=+G.fr.fire.toFixed(1);T.p().ry=0;T.press('atk');T.step(40);return {cold:a,fire:f,walked:ok,left,melted:K.broken};})()""",
'wolf den -> chest -> key -> fortress door': """(()=>{const D=G.lf.doors.find(d=>d.id==='camp'),li=G.lf.lockins[0];T.at(85.5,274.5);let n=0;while(li.state!=='done'&&n++<60*90){T.p().hp=5;T.p().inv=9;G.frost.cold=0;T.step();if(n%20===0)for(const e of li.list||[])if(!e.dead){damage(e,6,0,0);break;}}T.step(120);const c=G.chests.find(c=>c.lfItem==='dkey');T.at(c.x/6+1.2,c.z/6);T.p().ry=-1.57;for(let i=0;i<400&&!c.open;i++){T.TS.talk=1;T.p().inv=9;T.step();}T.stop();T.step(90);const it=G.lf.items.find(i=>i.kind==='dkey'&&!i.got);if(it){T.at(it.x/6,it.z/6);T.step(20);}const key=G.lf.inv.dkey;T.at(52.5,286.6);T.press('talk');T.step(200);const ok=T.go(52.5,291,500);return {den:li.state,sec:Math.round(n/60),chest:c.open,key,door:D.state,walkedIn:ok};})()""",
'jarl': """(()=>{const e=G.en.find(e=>e.t==='jarl'),seen={},st0=e.state;T.at(52.5,320);let n=0,hits=0;const hp0=e.hp;while(!e.dead&&n++<60*150){T.p().hp=5;const h=T.p().inv;T.step();if(T.p().inv>h+1)hits++;seen[e.state]=(seen[e.state]||0)+1;if(G.frost)G.frost.cold=0;const a=n/170;if(!T.p().roll){const L=G.lockC;if(L&&n%3===0&&n>300){const tx=L.x+Math.sin(a)*38,tz=L.z+Math.cos(a)*34,dx=tx-T.p().x,dz=tz-T.p().z,q=Math.hypot(dx,dz)||1;T.wish(dx/q,dz/q);}}if(n>60*60&&n%40===0)damage(e,3,0,0);}T.stop();T.step(200);const D=G.lf.doors.find(d=>d.id==='g_jarl');return {st0,states:seen,sec:Math.round(n/60),hits,dead:e.dead,gate:D.state,keys:G.pk.filter(k=>k.type==='key').length,lock:!!G.lockC};})()""",
'avalanche in the open / behind a rock': """(()=>{const F=G.fr,out={};for(const mode of ['open','rock']){const r=FR.rocks[2],x=mode==='open'?r[0]+4.5:r[0]+.5,z=mode==='open'?r[1]-1:r[1]-.6;F.av=null;F.avT=.1;T.at(x,z);T.p().hp=5;let n=0,m=5,moved=0;const x0=T.p().x,z0=T.p().z;while(n++<60*9&&(n<60||F.av)){T.p().inv=0;G.frost.cold=0;T.step();m=Math.min(m,T.p().hp);moved=Math.max(moved,Math.hypot(T.p().x-x0,T.p().z-z0));}out[mode]={hp:m,moved:Math.round(moved)};}return out;})()""",
'wolves and mage': """(()=>{const o={};for(const [t,x,z] of [['wolf',48,300],['fmage',44,352]]){for(const e of G.en)if(!e.dead&&e.t!=='rime')e.dead=true;const L=[];T.at(x,z);for(let k=0;k<(t==='wolf'?3:1);k++)L.push(spawnEnemy(t,(x+7)*6,(z+k*2-3)*6));const seen={};let hits=0;for(let n=0;n<60*25;n++){const h=T.p().inv;T.p().hp=5;G.frost.cold=0;if(G.fr.av)G.fr.av=null;T.step();if(T.p().inv>h+1)hits++;for(const e of L)seen[e.state]=(seen[e.state]||0)+1;}o[t]={seen,hits,d:L.map(e=>Math.round(Math.hypot(e.x-T.p().x,e.z-T.p().z)))};}return o;})()""",
}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); errs = []; pg.on('pageerror', lambda e: errs.append((e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        await pg.evaluate("newGame('HEROID',6);ov(null);__vox.G.state='play';window.G=__vox.G;window.p2=v=>Math.round(v/6);window.SAVE_eq=()=>{__vox.SAVE().eq.weapon='twig';};0".replace('HEROID',HERO)); await pg.evaluate(H + '0')
        only = os.environ.get('ONLY', '')
        for n, js in TESTS.items():
            if only and only not in n: continue
            try: print(n, '->', json.dumps(await pg.evaluate("(()=>{__vox.G.state='play';const r=" + js + ";__vox.G.state='paused';return r;})()")))
            except Exception as e: print(n, 'EXC', str(e)[:500])
        print('errors', errs[:3]); await b.close()
asyncio.run(main())
