"""Makes the index.html of the private test page of Skyreef Isles: the game with world 9 open and a button that goes straight there. OUT = argument 1"""
import sys,os
r=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html');s=open(r,encoding='utf8').read()
i=s.index('<script');s=s[:i]+'<script>window.__sky=1</script>\n'+s[i:]
b="""<button id="gosky" hidden style="position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:9999;font:700 17px system-ui;padding:12px 22px;border:3px solid #17121a;background:#8ce8ff;color:#17121a;cursor:pointer">Go to Skyreef Isles</button>
<script>(()=>{const b=document.getElementById('gosky');b.onclick=()=>{b.blur();playFrom(9);};setInterval(()=>{const v=window.__vox,o=document.getElementById('boot');b.hidden=!(v&&v.ready&&v.G.state==='start'&&(!o||o.hidden||getComputedStyle(o).display==='none'||+getComputedStyle(o).opacity<.1));},400);})();</script>
"""
j=s.index('</body>') if '</body>' in s else len(s);s=s[:j]+b+s[j:]
open(sys.argv[1],'w',encoding='utf8').write(s)
