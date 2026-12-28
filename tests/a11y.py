"""Automated accessibility audit (axe-core, WCAG 2.1 A and AA) of the landing page and the studio, light and dark.
Usage: python3 tests/a11y.py [site url] [path to axe.min.js]   (serve docs/ first; npm i axe-core provides the file)"""
import asyncio,json,sys
from playwright.async_api import async_playwright,expect
B=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')+'/'
AXE=open(sys.argv[2] if len(sys.argv)>2 else 'node_modules/axe-core/axe.min.js').read()
async def audit(page,name,ctx=None):
    await page.add_script_tag(content=AXE)
    r=await page.evaluate("async(c)=>{const r=await axe.run(c||document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(n=>n.target.join(' ')+' :: '+(n.any[0]?.message||n.all[0]?.message||n.none[0]?.message||'').slice(0,110))}))}",ctx)
    print('==',name,len(r),'violations')
    for v in r:print('  ',v['impact'],v['id'],v['n']);[print('      ',e) for e in v['ex']]
    return r
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();total=0
  for scheme in ['light','dark']:
   ctx=await b.new_context(viewport={'width':1280,'height':1800},locale='en-GB',color_scheme=scheme);page=await ctx.new_page()
   await page.goto(B);await expect(page.get_by_role('heading',level=1)).to_be_visible();total+=len(await audit(page,'landing '+scheme))
   await page.goto(B+'studio/?design=Heart',wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click();await expect(page.locator('#boot')).to_be_hidden()
   total+=len(await audit(page,'studio photo art '+scheme))
   await page.locator('.tabrow [data-tab="5"]').click();total+=len(await audit(page,'studio print tab '+scheme,'.settings'))
   await page.locator('#priceButton').click();await expect(page.locator('#quote')).to_be_visible();total+=len(await audit(page,'estimate dialog '+scheme,'#quote'))
   await page.locator('#exitQuote').click()
   await page.get_by_role('button',name='Lamps',exact=True).click();total+=len(await audit(page,'studio lamps '+scheme))
   await page.get_by_role('button',name='Simple DIY',exact=True).click();await expect(page.locator('#simpleWorkspace #sceneWait')).to_be_hidden(timeout=120000);total+=len(await audit(page,'studio Simple DIY '+scheme))
   await ctx.close()
  await b.close();print('TOTAL',total);assert total==0,'accessibility violations found'
  print('PASS no WCAG 2.1 A/AA violations found by axe-core on the landing page and studio, light and dark')
asyncio.run(main())
