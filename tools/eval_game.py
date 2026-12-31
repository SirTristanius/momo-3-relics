import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=__import__('os').environ.get('CHROME') or None,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport={'width':500,'height':360});g.on('pageerror',lambda e:print('ERR',(e.stack or str(e))[:700]))
    g.goto('file://'+__import__('os').path.abspath(__file__+'/../../index.html')+'');g.wait_for_function('window.__vox&&__vox.ready',timeout=170000)
    print(g.evaluate("async()=>{window.requestAnimationFrame=f=>1;try{return await (async()=>{"+open(sys.argv[1]).read()+"})();}catch(e){return 'EXC '+e.stack+' '+JSON.stringify(window.__log||0);}}"));b.close()
