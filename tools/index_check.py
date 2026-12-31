"""The index of the model viewer: every model with a category has exactly one place in INDEX, nothing in INDEX is missing,
no two names in the list are the same; pictures of the Models list and the Lineup go to shots/."""
import asyncio, os
from playwright.async_api import async_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); OUT = os.path.join(ROOT, 'shots'); os.makedirs(OUT, exist_ok=True)
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    errs = []; pg = await b.new_page(viewport={'width': 1500, 'height': 900}); pg.on('pageerror', lambda e: errs.append(e.stack[:300]))
    await pg.goto('file://' + ROOT + '/models.html'); await pg.wait_for_function('window.__vox&&window.__vox.ready', timeout=240000)
    await pg.evaluate("__vox.setMode('lineup')"); await pg.wait_for_timeout(9000); await pg.screenshot(path=OUT + '/index_lineup.png', timeout=170000)
    await pg.evaluate("__vox.setMode('model')"); await pg.wait_for_timeout(5000); await pg.screenshot(path=OUT + '/index_models.png')
    r = await pg.evaluate("""()=>{const I=__vox.index(),M=__vox.M(),all=I.flatMap(q=>q.ids),ct={};for(const id of all)ct[id]=(ct[id]||0)+1;
      const chips=ixGroups().flatMap(g=>g.s).flatMap(q=>q.ids).map(id=>M[id].name),n={};for(const c of chips)n[c]=(n[c]||0)+1;
      return {twice:all.filter(id=>ct[id]>1),missing:all.filter(id=>!M[id]),unsorted:Object.keys(M).filter(id=>M[id].cat&&!ct[id]),sameName:Object.keys(n).filter(k=>n[k]>1),models:all.length,chips:chips.length,
       list:ixGroups().map(g=>'\\n# '+g.n+g.s.map(q=>'\\n  '+q.n+': '+q.ids.map(id=>M[id].name).join(', ')).join('')).join('')};}""")
    # use it like a person: every model is one tap away while the dock stays open
    for w, h in ((1500, 900), (720, 860), (390, 760)):
      await pg.set_viewport_size({'width': w, 'height': h}); await pg.wait_for_timeout(700)
      await pg.click('#ixg button:has-text("Enemies")')
      for n in ('Slime', 'Idol burr', 'Frost warlock'):
        await pg.click(f'#ixl button:text-is("{n}")'); t = await pg.inner_text('#mn'); assert t == n, (t, n)
      await pg.wait_for_timeout(700); await pg.screenshot(path=OUT + f'/index_open_{w}.png')
      await pg.fill('#ixq', 'mossjaw'); print('search', await pg.locator('#ixl button').all_inner_texts()); await pg.fill('#ixq', 'momo'); await pg.click('#ixl button:text-is("Momo")')
      await pg.fill('#ixq', ''); await pg.click('#ixk [data-k=w]'); await pg.click('#ixl button:has-text("Comet Bow")'); await pg.click('#ixl button:has-text("Molten Scythe")'); await pg.wait_for_timeout(700); await pg.screenshot(path=OUT + f'/index_wep_{w}.png')
      await pg.click('#ixx'); await pg.wait_for_timeout(700); await pg.screenshot(path=OUT + f'/index_hidden_{w}.png'); await pg.click('#ixo'); await pg.click('#ixk [data-k=m]')
    print(r.pop('list')); print(r, 'errors', errs)
    print('PASS' if not (r['twice'] or r['missing'] or r['unsorted'] or r['sameName'] or errs) else 'FAIL'); await b.close()
asyncio.run(main())
