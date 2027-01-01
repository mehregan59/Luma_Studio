"""Export centre browser checks: slicer choice shared by every workspace, checklist and a real project download.
Usage: python3 tests/export.py [url]  (serve docs/ first; url of the studio, for example http://localhost:8766/studio/)"""
import asyncio,sys,zipfile
from pathlib import Path
from playwright.async_api import async_playwright,expect
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/studio/'
PHOTO=Path(__file__).parent/'fixtures'/'photo.png'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB',accept_downloads=True);page=await ctx.new_page();errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)));await page.goto(URL+'?design=Heart',wait_until='domcontentloaded')
  await page.get_by_role('button',name='Skip tour',exact=True).click()
  tabs=page.get_by_role('group',name='Controls',exact=True);await tabs.get_by_role('button',name='Print',exact=True).click()
  centre=page.locator('#controls .exportCentre');pick=centre.get_by_role('group',name='Slicer',exact=True)
  await expect(pick.get_by_role('button',name='Bambu Studio',exact=True)).to_have_attribute('aria-pressed','true')
  await expect(centre.locator('ol li')).to_have_count(3)
  ready=page.locator('#controls .readyList');await expect(ready.locator('li.todo')).to_contain_text('A sample picture is in use')
  await page.locator('#picture').set_input_files(str(PHOTO));await page.wait_for_function("s.picture===7&&!!personal")
  await tabs.get_by_role('button',name='Print',exact=True).click();await expect(ready.locator('li').first).to_have_class('ok');await expect(ready.locator('li').first).to_have_text('✓Your photo is in place.')
  print('PASS Photo art Print shows the export centre and a checklist that follows the photo')
  await pick.get_by_role('button',name='OrcaSlicer',exact=True).click()
  await expect(centre.locator('ol li').first).to_contain_text('prepared for OrcaSlicer')
  await page.reload(wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click()
  await page.get_by_role('button',name='Simple DIY',exact=True).click();ws=page.locator('#simpleWorkspace')
  await expect(ws.locator('#sceneWait')).to_be_hidden(timeout=120000)
  await ws.get_by_role('button',name='Print',exact=True).click();dc=ws.locator('.exportCentre')
  await expect(dc.get_by_role('button',name='OrcaSlicer',exact=True)).to_have_attribute('aria-pressed','true')
  await expect(dc).to_contain_text('Checked with OrcaSlicer 2.4.2')
  main3=ws.locator('[data-dl="3mf"]');kit=ws.locator('[data-dl="stl"]')
  await expect(main3).to_have_class('full primary')
  # With Bambu Studio or OrcaSlicer chosen no download is an STL, in Simple DIY as in Lamps and Photo art.
  for k in ['stl','stand','picture']:await expect(ws.locator('[data-dl="%s"]'%k)).to_have_count(0)
  await expect(ws.get_by_role('button',name='Fit test 3MF ↓',exact=True)).to_be_visible();await expect(ws.locator('[data-file-list]')).to_contain_text('In this download');await expect(ws.get_by_role('button',name='Download everything',exact=True)).to_be_visible()
  await dc.get_by_role('button',name='Other slicer',exact=True).click()
  await expect(ws.locator('[data-dl="stl"]')).to_have_class('full primary');await expect(ws.locator('[data-dl="3mf"]')).to_have_count(0);await expect(ws.locator('[data-dl="standmf"]')).to_have_count(0)
  await expect(ws.locator('.exportCentre ol li').first).to_contain_text('Download the STL parts')
  print('PASS slicer choice is remembered, shared with Simple DIY, and moves the main download')
  await ws.locator('.exportCentre').get_by_role('button',name='OrcaSlicer',exact=True).click()
  await expect(ws.locator('[data-dl="3mf"]')).to_be_enabled(timeout=120000)
  async with page.expect_download(timeout=240000) as got:await ws.locator('[data-dl="3mf"]').click()
  d=await got.value;path=await d.path();names=zipfile.ZipFile(path).namelist();size=Path(path).stat().st_size
  assert d.suggested_filename.endswith('_OrcaSlicer.3mf') and '3D/3dmodel.model' in names and 'Metadata/project_settings.config' in names,(d.suggested_filename,names)
  assert not errors,errors;await ctx.close();print('PASS real Simple DIY project download',d.suggested_filename,size,'bytes')
  ctx=await browser.new_context(viewport={'width':390,'height':844},locale='fr-FR');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(URL+'?design=Oval',wait_until='domcontentloaded');await page.get_by_role('button',name='Passer la visite',exact=False).click()
  await page.locator('.tabrow [data-tab="5"]').click();c=page.locator('#controls .exportCentre')
  await expect(c.get_by_role('heading',name='Centre d’export')).to_be_visible();await expect(c.get_by_role('button',name='Autre trancheur',exact=True)).to_be_visible()
  await expect(c.locator('ol li').first).to_contain_text('Téléchargez')
  box=await c.bounding_box();assert box['x']>=0 and box['x']+box['width']<=390,box
  assert await page.evaluate("document.documentElement.scrollWidth")<=390
  assert not errors,errors;await ctx.close();print('PASS export centre in French on a phone fits the screen')
  await browser.close()
asyncio.run(main())
