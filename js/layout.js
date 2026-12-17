// ---- no-scroll layout: panels shrink to fit; only if they still can't fit, a pixel scrollbar appears ----
(()=>{const SEL='.inv,.card,.mapw',sig=new WeakMap(),bars=new Map();
 const AR={u:'<svg viewBox="0 0 5 5"><rect x="2" y="1" width="1" height="1" fill="#ffd34e"/><rect x="1" y="2" width="3" height="1" fill="#ffd34e"/><rect x="0" y="3" width="5" height="1" fill="#ffd34e"/></svg>'};
 const arrow=r=>`<svg viewBox="0 0 5 5" style="transform:rotate(${r}deg)">${AR.u.slice(AR.u.indexOf('>')+1,-6)}</svg>`;
 const vis=el=>el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
 function fit(el){const k=innerWidth+'|'+innerHeight;if(sig.get(el)===k)return;sig.set(el,k);el.style.zoom='';el.style.maxHeight='none';const par=el.parentElement,cs=getComputedStyle(par),avail=par.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),sh=el.offsetHeight;if(avail>0&&sh>avail+1){const z=Math.max(.72,avail/sh);el.style.zoom=z;el.style.maxHeight=(avail/z)+'px';}else el.style.maxHeight=avail>0?avail+'px':'';}
 function bar(el,x){let b=bars.get(el);if(b)return b;b=document.createElement('div');b.className='pxs'+(x?' x':'');b.innerHTML=`<button aria-label="Scroll ${x?'left':'up'}">${arrow(x?-90:0)}</button><div class="tr"><div class="th"></div></div><button aria-label="Scroll ${x?'right':'down'}">${arrow(x?90:180)}</button>`;document.body.appendChild(b);
  const [b1,tr,b2]=b.children,th=tr.firstChild,step=d=>el.scrollBy({[x?'left':'top']:d*(x?160:60),behavior:'smooth'});
  let hold=null;const press=d=>{step(d);hold=setInterval(()=>step(d),140);},rel=()=>{clearInterval(hold);hold=null;};
  b1.onpointerdown=()=>press(-1);b2.onpointerdown=()=>press(1);addEventListener('pointerup',rel);b.addEventListener('wheel',ev=>{x?el.scrollLeft+=ev.deltaY:el.scrollTop+=ev.deltaY;ev.preventDefault();},{passive:false});
  tr.onpointerdown=ev=>{if(ev.target===th)return;const r=th.getBoundingClientRect();step((x?ev.clientX<r.left:ev.clientY<r.top)?-3:3);};
  th.onpointerdown=ev=>{ev.preventDefault();th.setPointerCapture(ev.pointerId);const p0=x?ev.clientX:ev.clientY,s0=x?el.scrollLeft:el.scrollTop,tl=x?tr.clientWidth-th.offsetWidth:tr.clientHeight-th.offsetHeight,max=x?el.scrollWidth-el.clientWidth:el.scrollHeight-el.clientHeight;
   th.onpointermove=e2=>{const v=s0+((x?e2.clientX:e2.clientY)-p0)/Math.max(1,tl)*max;x?el.scrollLeft=v:el.scrollTop=v;};th.onpointerup=()=>{th.onpointermove=null;};};
  el.addEventListener('scroll',()=>place(el,b,x),{passive:true});bars.set(el,b);return b;}
 function place(el,b,x){const r=el.getBoundingClientRect(),[,tr]=b.children,th=tr.firstChild;
  if(x){Object.assign(b.style,{left:r.left+'px',top:(r.bottom-22)+'px',width:r.width+'px'});const L=tr.clientWidth,w=Math.max(16,Math.round(L*el.clientWidth/el.scrollWidth/3)*3),pos=(L-w)*el.scrollLeft/Math.max(1,el.scrollWidth-el.clientWidth);th.style.width=w+'px';th.style.left=Math.round(pos/3)*3+'px';}
  else{const ins=b.classList.contains('in');Object.assign(b.style,{left:(r.right-(ins?26:24))+'px',top:(r.top+(ins?6:4))+'px',height:(r.height-(ins?12:8))+'px'});const L=tr.clientHeight,h=Math.max(16,Math.round(L*el.clientHeight/el.scrollHeight/3)*3),pos=(L-h)*el.scrollTop/Math.max(1,el.scrollHeight-el.clientHeight);th.style.height=h+'px';th.style.top=Math.round(pos/3)*3+'px';}}
 function tick(){const live=new Set();
  for(const el of document.querySelectorAll(SEL)){if(!vis(el)){sig.delete(el);continue;}fit(el);if(el.scrollHeight>el.clientHeight+2){const b=bar(el,false);b.style.display='flex';place(el,b,false);live.add(el);}}
  for(const el of document.querySelectorAll('#litems,#ldet .dr')){if(!vis(el))continue;const need=el.scrollHeight>el.clientHeight+2;el.classList.toggle('sc',need);if(need){const b=bar(el,false);b.style.display='flex';b.classList.add('in');place(el,b,false);live.add(el);}}
  const ch=document.getElementById('chips');if(ch&&vis(ch)&&ch.scrollWidth>ch.clientWidth+2){const b=bar(ch,true);b.style.display='flex';place(ch,b,true);live.add(ch);}
  for(const [el,b] of bars){if(!el.isConnected){b.remove();bars.delete(el);}else if(!live.has(el))b.style.display='none';}}
 setInterval(tick,200);addEventListener('resize',tick);addEventListener('scroll',e=>{const el=e.target;const b=el&&el.nodeType===1&&bars.get(el);if(b&&b.style.display!=='none')place(el,b,!!b.classList.contains('x'));},true);
 // a mouse wheel over the model chips scrolls them sideways
 addEventListener('wheel',e=>{const ch=e.target.closest&&e.target.closest('#chips');if(ch&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){ch.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
})();
