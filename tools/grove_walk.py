"""A bot plays the Haunted Grove from the village to the tree with real input: takes the lantern, changes worlds at walls and bridges (also in the middle of a jump), stands still for the eyes, hits roots, carries the ghost flame to the gate, goes to the four great lanterns.
Prints time, hits and falls per kind of place; stops if it is stuck. HERO=momo START=<sample>"""
import os, asyncio
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
JS = '''([hero,start])=>{const V=__vox,G=V.G,TS=V.TS,K=V.KEYS;localStorage.removeItem('momo3d-run');newGame(hero,8);ov(null);G.gs=gearStats();const p=G.p,S=V.SAMP(),E=G.hg;for(const e of G.en){e.dead=true;e.I.s=0;}const fw=[-Math.sin(Math.PI*1.25),-Math.cos(Math.PI*1.25)];
 let i=start||8,n=0,best=0,bn=0,flips=0,last='';const log={},say=[],LA=HG.at(4,.1).i;if(start){E.lan=1;p.x=S[i].x*6;p.z=S[i].z*6;p.y=groundAt(p.x,p.z,300)+1;}
 const WA=HG.WA.map(([k,t,w])=>({i:HG.at(k,t).i,w})),PL=E.th.filter(q=>q.b.plank),hy=(a,b)=>Math.hypot(a-p.x,b-p.z),isG=s=>{const q=!s.br&&HG.BR[s.seg];return q&&s.t>q[0]&&s.t<q[1];};
 for(;n<60*1500;n++){G.state='play';K.clear();TS.talk=0;TS.lan=0;let tx,tz,go=1,jump=0,want=E.w;const s=S[i],k=HG.kind(s),L=log[k]=log[k]||{t:0,h:0,f:0};L.t++;
  const flip=w=>{if(E.w!==w&&n%12<3){TS.lan=1;}};
  if(!E.lan&&i>=LA-26){tx=E.al.x-14;tz=E.al.z-4;if(hy(E.al.x,E.al.z)<19)TS.talk=n%6<2?1:0;}
  else{const gap=isG(s)||isG(S[Math.min(S.length-1,i+5)]);
   if(gap||p.onDyn&&PL.some(q=>q.b===p.onDyn)||!p.ground&&E.tg){// bridges: from piece to piece
    let e=i;while(!isG(S[e]))e++;const seg=S[e].seg;let e2=e;while(isG(S[e2]))e2++;const pr=q=>{const a=S[e],b=S[e2],x=(b.x-a.x),z=(b.z-a.z),l=Math.hypot(x,z);return ((q.x/6-a.x)*x+(q.z/6-a.z)*z)/l;},me=pr(p),P=PL.filter(q=>{const c=pr(q.I),a=S[e],b=S[e2],Lb=Math.hypot(b.x-a.x,b.z-a.z);return Math.hypot(q.I.x/6-(a.x+b.x)/2,q.I.z/6-(a.z+b.z)/2)<Lb;}).sort((a,b)=>pr(a.I)-pr(b.I)),on=p.onDyn&&P.find(q=>q.b===p.onDyn),nx=P.find(q=>pr(q.I)>(on?pr(on.I)+.4:me-(p.ground?(me<4?3:.6):1.2)))||null,end=S[Math.min(S.length-1,e2+5)];
    if(p.ground)E.tg=nx;const T=p.ground?nx:E.tg;if(T){tx=T.I.x;tz=T.I.z;const D=hy(tx,tz),cont=on&&on.w===T.w&&Math.abs(on.I.x-T.I.x)<19.5&&Math.abs(on.I.z-T.I.z)<19.5;if(p.ground&&!cont){const ex=on?((p.x-on.I.x)*(tx-on.I.x)+(p.z-on.I.z)*(tz-on.I.z))/Math.hypot(tx-on.I.x,tz-on.I.z)>5.5:!V.gget(Math.floor((p.x+(tx-p.x)/D*5)/6),Math.floor(p.y/6)-1,Math.floor((p.z+(tz-p.z)/D*5)/6));if(ex)jump=1;if(!on&&T.w!==E.w)flip(T.w);if(!on&&T.w!==E.w)go=0;}
      if(!p.ground&&T.w!==E.w&&(!on)){const c=P.find(q=>q.w===E.w&&Math.abs(p.x-q.I.x)<11&&Math.abs(p.z-q.I.z)<11);if(!c||p.vy<20)TS.lan=n%4<2?1:0;}if(cont&&T.w!==E.w)flip(T.w);}
     else{tx=end.x*6;tz=end.z*6;E.tg=null;if(p.ground&&on)jump=((p.x-on.I.x)*(tx-on.I.x)+(p.z-on.I.z)*(tz-on.I.z))/Math.hypot(tx-on.I.x,tz-on.I.z)>5.5;if(p.ground&&!on&&me>1){i=e2+3;}}
     if(E.tg&&!p.ground&&me>pr(E.tg.I)+1.6)E.tg=null;
   }else{while(i<S.length-6&&Math.hypot(S[i].x*6-p.x,S[i].z*6-p.z)<13&&!isG(S[i])){i++;}tx=S[i].x*6;tz=S[i].z*6;E.tg=null;
    // walls: the nearest one ahead decides the world
    const w=WA.filter(q=>q.i>i-7&&q.i<i+22).sort((a,b)=>a.i-b.i)[0];if(w&&p.ground)flip(1-w.w);
    // the ghost flame
    const ia=HG.at(19,.12).i;if(!E.gate.on&&i>ia-4&&i<HG.at(21,.98).i+8){if(!E.fl){tx=E.A.x-6;tz=E.A.z-12;i=ia-3;if(hy(E.A.x,E.A.z)<19){flip(1);if(E.w)TS.talk=n%6<2?1:0;go=0;}}else if(i>HG.at(21,.55).i){tx=E.B.x;tz=E.B.z;}}
    if(E.gate.on&&E.gate.open<1&&hy(E.gate.x,E.gate.z)<40)go=0;
    // cold wisps: walk round them on the free side
    if(E.fl&&!E.gate.on)for(const w of E.ws)if(!w.cd){const X=tx-p.x,Z=tz-p.z,L=Math.hypot(X,Z)||1,ah=((w.x-p.x)*X+(w.z-p.z)*Z)/L,sd=((w.x-p.x)*Z-(w.z-p.z)*X)/L;if(ah>-3&&ah<26&&Math.abs(sd)<13){const m=-Math.sign(sd||1)*22;tx=p.x+X/L*14+Z/L*m;tz=p.z+Z/L*14-X/L*m;if(ah<11&&Math.abs(sd)<9)go=-1;}}
    // lamps in the fog, eyes
    for(const l of E.lp)if(!E.w&&l.lit<6&&hy(l.x,l.z)<34){tx=l.x;tz=l.z;if(hy(l.x,l.z)<12)TS.talk=n%6<2?1:0;}
    if(E.ey.some(e=>['look','charge'].includes(e.st)&&hy(e.x,e.z)<84)&&!E.w)go=0;
    const a=Math.atan2(tx-p.x,tz-p.z);if(p.ground&&groundAt(p.x+Math.sin(a)*5,p.z+Math.cos(a)*5,p.y+14)>p.y+3)jump=1;if(p.ground&&n-bn>150&&n%50<3)jump=1;}}
  if(p.ground&&!jump&&!isG(s)&&!p.onDyn){const a=Math.atan2(tx-p.x,tz-p.z);if(go&&groundAt(p.x+Math.sin(a)*5,p.z+Math.cos(a)*5,p.y+14)>p.y+3)jump=1;}
  if(E.root&&n%16<4)K.add('KeyJ');
  const dx=tx-p.x,dz=tz-p.z,q=Math.hypot(dx,dz)||1,y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]];TS.mx=go*(dx*r[0]+dz*r[1])/q;TS.my=go*(dx*f[0]+dz*f[1])/q;if(jump&&n%4<2||!p.ground&&p.vy>8)K.add('Space');
  const hp=p.hp,w0=E.w,px=p.x,pz=p.z;gameStep(1/60);if(E.w!==w0)flips++;if(Math.hypot(p.x-px,p.z-pz)>14){L.f++;E.tg=null;let b=1e9,bi=i;for(let j=Math.max(0,i-60);j<Math.min(S.length,i+20);j++){const D=hy(S[j].x*6,S[j].z*6);if(D<b&&!isG(S[j])){b=D;bi=j;}}i=bi;}if(p.hp<hp)L.h+=hp-p.hp;p.hp=5;
  if(i>best){best=i;bn=n;}if(n-bn>60*50)return JSON.stringify({stuck:[k,s.seg,+s.t.toFixed(2),i],p:[p.x/6,p.y/6,p.z/6].map(v=>+v.toFixed(1)),w:E.w,fl:E.fl,gate:E.gate.on,dyn:!!p.onDyn,min:+(n/3600).toFixed(1),flips,log});if(i>=S.length-60)break;}
 for(const k in log)log[k].t=Math.round(log[k].t/60);
 // the four great lanterns and the chests, on foot from the path
 const side=[];BR8.forEach((b,bi)=>{const P=b.slice(0);p.x=P[0][0]*6+3;p.z=P[0][1]*6+3;p.y=groundAt(p.x,p.z,300)+1;p.vx=p.vz=0;E.fog=0;let j=1,m=0;for(;m<60*22&&j<P.length;m++){G.state='play';K.clear();const t=P[j],D=Math.hypot(t[0]*6+3-p.x,t[1]*6+3-p.z);if(D<(j===P.length-1?24:12)){j++;continue;}const y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]],dx=(t[0]*6+3-p.x)/D,dz=(t[1]*6+3-p.z)/D;TS.mx=dx*r[0]+dz*r[1];TS.my=dx*f[0]+dz*f[1];if(p.ground&&groundAt(p.x+dx*5,p.z+dz*5,p.y+14)>p.y+3||!p.ground&&p.vy>8)K.add('Space');gameStep(1/60);p.hp=5;}TS.mx=TS.my=0;if(bi<4){for(let q=0;q<30;q++){TS.talk=q%6<2?1:0;gameStep(1/60);}TS.talk=0;}side.push([j>=P.length,bi<4?!!E.big[bi].lit:null]);});
 return JSON.stringify({done:i>=S.length-60,min:+(n/3600).toFixed(1),flips,log,side,save:HG.snap()});}'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={'width': 300, 'height': 200}); pg.on('pageerror', lambda e: print('ERR', (e.stack or str(e))[:400]))
        await pg.goto('file://' + ROOT + '/index.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=180000)
        print(await pg.evaluate(JS, [os.environ.get('HERO', 'momo'), int(os.environ.get('START', 0))])); await b.close()
asyncio.run(main())
