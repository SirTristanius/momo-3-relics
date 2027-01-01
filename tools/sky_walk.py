"""A bot crosses Skyreef Isles with real input: waits for the flying islands, runs over tipping and breaking pieces, slides down the ropes, turns the sails, carries the three stones to the scale, rides the wind.
At every edge it looks for the next ground ahead and only jumps when it can reach it. HERO=momo FROM=<step>. Must print done:true"""
import os
from playwright.sync_api import sync_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
JS='''([hero,from])=>{const V=__vox,G=V.G,TS=V.TS,K=V.KEYS;localStorage.removeItem('momo3d-run');newGame(hero,9);ov(null);G.gs=gearStats();const p=G.p,E=G.sk,log=[];let n=0,falls=0,hits0=0,say='';
 const F=i=>()=>[E.fe[i].x,E.fe[i].z],W=(x,z)=>()=>[x*6,z*6],use=q=>({use:q});
 const S=[['first isles',W(44,16.5),W(52,20),W(60,24.5),W(65.4,25.4),W(73,29.5),W(84.5,35.5),W(94,42),W(100,44)],['ferry',W(108,46.5),F(0),W(144,53)],['wind ridge',W(149.6,54.4),W(152.5,56.8),W(157,62.9),W(161.4,69),W(163.5,76)],['storm',W(160,84),W(153,92),W(147.6,98)],['tipping',W(138,99.5),W(129.5,101),W(118.6,105),W(107.6,109.6),W(98,113)],
  ['side: lone 1',W(90,103),F(1),W(90,86),F(1),W(90,106)],['rope 1',W(84,116),W(81.5,119.6),use('rope')],['wreck',W(44,153),W(49,159)],['tower isle',W(58.5,159.7),W(65,165),W(72.6,169),W(79,172.8),W(85,177),W(91,181.4),W(97,185)],
  ['sails',W(97,192.2),use('v0'),W(108.4,192),use('v1')],['wind well',W(112.6,194.2),'up',W(124,203)],['side: lone 2',W(139,202.5),W(146,199.5),W(152,196),W(146,199.5),W(138,203)],['rope 2-4',W(134,213),W(133.3,216),use('rope')],['land',W(114,297),W(99,300)],['convoy',F(2),F(3),F(4),W(61,327)],
  ['side: lone 3',W(41.5,322),F(5),W(26,319),use('st2'),F(5),W(41.5,326),W(42.6,331),use('pan')],['stones',W(46.5,323),use('st0'),W(43,331),use('pan'),W(57,331.5),use('st1'),W(44,332),use('pan')],['scale',W(50,334),W(49,337.5),'lift',W(48,346)],['field',W(53,356),W(58.6,361),W(64.2,365.6),W(69.7,370.7),W(75,376),W(82,381)],['rods',W(90,385),W(98,389)],['tip 5',W(105,391.5),W(113,397)],
  ['side: lone 4',W(131,393.6),'up2',W(140,386.5),W(133,393),W(125,400)],['rope 5',W(129,406.5),use('rope')],['rest',W(154,440),W(157,446),W(150,449)],['arena',F(6),W(139,480),W(127,488)]];
 const gnd=(x,z,y)=>{let g=groundAt(x,z,y);for(const b of G.dyn)if(!b.off&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&b.y1<=y)g=Math.max(g,b.plat?b.y1:-999);return g;};
 const step=(tx,tz,o={})=>{G.state='play';K.clear();TS.talk=0;const D=Math.hypot(tx-p.x,tz-p.z)||1,dx=(tx-p.x)/D,dz=(tz-p.z)/D;let go=1,jump=0;if(o.stop)go=0;
  if(p.ground&&go){const a=gnd(p.x+dx*2.4,p.z+dz*2.4,p.y+3);if(D>4&&a<p.y-9){let f=0;for(let q=5;q<=26;q+=1){const g=gnd(p.x+dx*q,p.z+dz*q,p.y+11.5);if(g>p.y-40&&g<=p.y+11.5){f=q;break;}}if(f&&f<20.5)jump=1;else go=0;}else if(hitsAt(p.x+dx*4,p.z+dz*4)){jump=1;}}
  const y=V.cam.yaw,f=[-Math.sin(y),-Math.cos(y)],r=[-f[1],f[0]];let mx=go*(dx*r[0]+dz*r[1]),my=go*(dx*f[0]+dz*f[1]);if(D<3&&!o.ex){mx*=.3;my*=.3;}TS.mx=mx;TS.my=my;if(jump||!p.ground&&p.vy>6&&!E.on)K.add('Space');if(o.e&&n%8<2)TS.talk=1;const hp=p.hp,x0=p.x,z0=p.z;gameStep(1/60);n++;if(Math.hypot(p.x-x0,p.z-z0)>16){falls++;say+=' F'+cur+'@'+(x0/6).toFixed(0)+','+(z0/6).toFixed(0);return 1;}if(p.hp<hp)hits0+=hp-p.hp;p.hp=6;return 0;};
 const hitsAt=(x,z)=>{const q={x,y:p.y+3.4,z};for(const b of G.dyn)if(!b.off&&!b.plat&&x+2>b.x0&&x-2<b.x1&&z+2>b.z0&&z-2<b.z1&&q.y<b.y1&&q.y+8>b.y0)return true;return V.gget(Math.floor(x/6),Math.floor((p.y+3.4)/6),Math.floor(z/6))>0;};
 let cur='';for(let si=from;si<S.length;si++){const [nm,...L]=S[si];cur=nm;const t0=n,f0=falls;if(si===from&&from){const q=S[si][1];let w=typeof q==='function'?q():[p.x,p.z];if(S[si-1]){const l=S[si-1].slice().reverse().find(k=>typeof k==='function');if(l&&groundAt(...l(),400)>0)w=l();}p.x=w[0];p.z=w[1];p.y=groundAt(p.x,p.z,400)+1;p.ground=true;}
  for(let i=1;i<=L.length;i++){const q=L[i-1];let m=0,ok=false;
   for(;m<60*45;m++){
    if(q==='up'||q==='up2'){const u=E.up[q==='up'?0:1];if(!u.on){step(p.x,p.z,{stop:1});continue;}const T=q==='up'?[127*6,204*6]:[140*6,386.5*6];if(p.y>u.hi-14||p.y>u.hi-34&&!p.ground&&Math.hypot(p.x-u.x,p.z-u.z)>12){step(T[0],T[1]);if(p.ground&&p.y>u.hi-34){ok=true;break;}}else if(step(u.x,u.z,{ex:1})){}continue;}
    if(q==='lift'){if(E.lift.y>E.lift.y1-1){ok=true;break;}step(E.lift.x,E.lift.z);continue;}
    if(q.use){const k=q.use;if(k==='rope'){if(E.on){while(E.on&&m<4000){step(p.x,p.z,{stop:1});m++;}let j=0;while(!p.ground&&j++<400){if(E.on)break;const d=[Math.sin(p.ry),Math.cos(p.ry)];step(p.x+d[0]*30,p.z+d[1]*30);}if(E.on)continue;ok=true;break;}step(p.x,p.z,{stop:1,e:1});if(m>300)break;continue;}
     if(k[0]==='v'){const j=+k[1];if(E.va.v[j].d===E.va.want[j]){ok=true;break;}step(p.x,p.z,{stop:1,e:m%30<8});continue;}
     if(k.slice(0,2)==='st'){const s=E.st[+k[2]];if(s.s===1){ok=true;break;}if(Math.hypot(s.x-p.x,s.z-p.z)<10)step(p.x,p.z,{stop:1,e:1});else step(s.x,s.z);continue;}
     if(k==='pan'){if(!E.st.some(s=>s.s===1)){ok=true;break;}step(E.lift.ax,E.lift.az,{stop:Math.hypot(E.lift.ax-p.x,E.lift.az-p.z)<27?1:0,e:Math.hypot(E.lift.ax-p.x,E.lift.az-p.z)<29?1:0});continue;}}
    const [x,z]=q(),D=Math.hypot(x-p.x,z-p.z);const onF=p.onDyn&&p.onDyn.f&&Math.abs(p.onDyn.f.x-x)<1;if(p.ground&&(D<7||onF&&D<12)){ok=true;break;}if(step(x,z)){/* fell: back to the first point of this part that is near */let b=1e9,bi=i;for(let j=1;j<=i;j++)if(typeof L[j-1]==='function'){const w=L[j-1](),e=Math.hypot(w[0]-p.x,w[1]-p.z);if(e<b&&groundAt(...w,p.y+30)>0){b=e;bi=j;}}i=bi;m=0;if(falls-f0>9)break;const qq=L[i-1];return_:;L._=1;break;}}
   if(L._){L._=0;i--;if(falls-f0>9)return JSON.stringify({stuck:nm,i,p:[p.x/6,p.y/6,p.z/6].map(v=>+v.toFixed(1)),say,log});continue;}
   if(!ok)return JSON.stringify({stuck:nm,i,p:[p.x/6,p.y/6,p.z/6].map(v=>+v.toFixed(1)),on:!!p.onDyn,g:p.ground,say,log});}
  log.push(nm+' '+Math.round((n-t0)/60)+'s'+(falls>f0?' '+(falls-f0)+' falls':''));}
 return JSON.stringify({done:true,min:+(n/3600).toFixed(1),falls,hits:hits0,say,log});}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROME') or None,args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':300,'height':200});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:500]))
    g.goto('file://'+ROOT+'/index.html');g.wait_for_function('window.__vox&&window.__vox.ready',timeout=180000)
    print(g.evaluate(JS,[os.environ.get('HERO','momo'),int(os.environ.get('FROM',0))]));b.close()
