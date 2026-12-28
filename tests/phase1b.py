"""Phase 1 part B browser checks: opening screen, refreshed header, progress panel and stage notes.
Usage: python3 tests/phase1b.py [url]  (serve docs/ first, for example python3 -m http.server 8766 --directory docs)"""
import asyncio,sys
from pathlib import Path
from playwright.async_api import async_playwright,expect
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/studio/'
PHOTO=Path(__file__).parent/'fixtures'/'photo.png'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  async def fresh(w=1280,h=1800,**kw):
   ctx=await browser.new_context(viewport={'width':w,'height':h},locale='en-GB',accept_downloads=True,**kw);page=await ctx.new_page();errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)));await page.goto(URL,wait_until='domcontentloaded')
   await page.get_by_role('button',name='Skip tour',exact=True).click();return ctx,page,errors
  # 1 Opening screen and header
  ctx,page,errors=await fresh()
  await expect(page.locator('html')).to_have_class('ready');await expect(page.locator('#boot')).to_be_hidden()
  assert await page.evaluate("document.querySelector('#boot').textContent.includes('Loading the studio')")
  ids=await page.evaluate("[...document.querySelectorAll('header nav button')].map(b=>b.id||b.dataset.parts!==undefined&&'parts')")
  assert ids[-2:]==['save','themeToggle'] and ids.index('open')==len(ids)-3,ids
  box=lambda sel:page.locator(sel).bounding_box()
  brand,nav,lang=await box('header .brand'),await box('header nav'),await box('#language')
  assert brand['x']<nav['x'] and nav['x']+nav['width']<=lang['x']+1 and lang['x']+lang['width']<=1280,(brand,nav,lang)
  await expect(page.locator('#busy')).to_be_hidden();await expect(page.locator('#stageWait')).to_be_hidden()
  print('PASS opening screen leaves when the studio is ready; header keeps brand left and actions right')
  # 2 Photo read note and colour export progress
  await page.get_by_role('button',name='Photo art',exact=True).click();await page.locator('#options').get_by_role('button',name='Heart',exact=False).first.click()
  await page.locator('#picture').set_input_files(str(PHOTO));await page.wait_for_function("s.picture===7&&!!personal")
  await expect(page.locator('#stageWait')).to_be_hidden()
  await page.evaluate("LumaBusy.stage('Reading your photo…')");await expect(page.locator('#stageWait')).to_be_visible();await expect(page.locator('#stageWait')).to_have_text('Reading your photo…')
  await page.evaluate("LumaBusy.stage('')");await expect(page.locator('#stageWait')).to_be_hidden()
  tabs=page.get_by_role('group',name='Controls',exact=True)
  await tabs.get_by_role('button',name='Picture',exact=True).click();await page.locator('#controls').get_by_role('button',name='Full colour',exact=True).click()
  await page.wait_for_function("s.colour===true||s.colour===1")
  await tabs.get_by_role('button',name='Print',exact=True).click()
  export=page.locator('#controls [data-colour-export]').first;await expect(export).to_have_text('CMY + white picture 3MF')
  busy=page.locator('#busy');await export.click()
  await expect(busy).to_be_visible();await expect(export).to_have_attribute('aria-busy','true');await expect(export).to_be_disabled()
  await page.wait_for_function("document.querySelector('#busyPct').textContent.endsWith('%')&&document.querySelector('#busyBar').value>0",timeout=120000)
  dialog=page.locator('#colourDownload');await expect(dialog).to_be_visible(timeout=240000)
  await expect(busy).to_be_hidden();assert await export.get_attribute('aria-busy') is None;await expect(export).to_be_enabled()
  async with page.expect_download() as got:await page.locator('#colourReady').click()
  d=await got.value;assert d.suggested_filename.endswith('_CMYW.3mf'),d.suggested_filename
  assert not errors,errors;await ctx.close();print('PASS colour export shows a progress panel with a percentage, a busy button, then the real download',d.suggested_filename)
  # 3 Simple DIY preview note
  ctx,page,errors=await fresh()
  await page.get_by_role('button',name='Simple DIY',exact=True).click();ws=page.locator('#simpleWorkspace');wait=ws.locator('#sceneWait')
  await expect(wait).to_be_visible();await expect(wait).to_have_text('Building preview…')
  await expect(wait).to_be_hidden(timeout=120000);await expect(ws.locator('#status')).not_to_have_class('status wait')
  w=ws.get_by_label('Width',exact=False).first;await w.fill('121');await w.press('Tab')
  await expect(wait).to_be_visible();await expect(wait).to_be_hidden(timeout=120000)
  assert not errors,errors;await ctx.close();print('PASS Simple DIY shows a note on the stage while its preview is built and rebuilt')
  # 4 Phone header in French, dark
  ctx=await browser.new_context(viewport={'width':390,'height':844},locale='fr-FR',color_scheme='dark');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(URL,wait_until='domcontentloaded');await page.get_by_role('button',name='Passer la visite',exact=False).click()
  await expect(page.locator('#boot')).to_be_hidden()
  brand,nav,lang=await box('header .brand'),await box('header nav'),await box('#language')
  assert abs(brand['y']+brand['height']/2-lang['y']-lang['height']/2)<12 and nav['y']>=lang['y']+lang['height']-1,(brand,nav,lang)
  assert nav['x']>=0 and nav['x']+nav['width']<=390 and lang['x']+lang['width']<=390,(nav,lang)
  for b in await page.locator('header nav button').all():
   if await b.is_visible():
    r=await b.bounding_box();assert r['x']>=0 and r['x']+r['width']<=390.5,r
  assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth"),'page overflows on phone'
  await page.evaluate("LumaBusy.show('Preparing parts…',40)");await expect(page.locator('#busyText')).to_have_text('Préparation des pièces…')
  r=await box('#busy');assert r['x']>=0 and r['x']+r['width']<=390,r
  assert not errors,errors;await ctx.close();print('PASS phone header uses two tidy rows, fits the screen and the progress panel is translated')
  await browser.close()
asyncio.run(main())
