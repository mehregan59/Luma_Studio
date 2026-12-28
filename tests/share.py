"""Share link and My designs browser checks.
Usage: python3 tests/share.py [studio url]  (serve docs/ first)"""
import asyncio,sys
from playwright.async_api import async_playwright,expect
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/studio/'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  async def fresh(url,locale='en-GB',w=1280,h=1800):
   ctx=await browser.new_context(viewport={'width':w,'height':h},locale=locale,permissions=['clipboard-read','clipboard-write']);page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   await page.goto(url,wait_until='domcontentloaded');await page.locator('#tourSkip').click();return ctx,page,errors
  # 1 Photo art: change a size, copy the link, open it in a fresh browser
  ctx,page,errors=await fresh(URL+'?design=Heart')
  await page.evaluate("()=>{const i=document.querySelector('#controls input[data-param=w]');i.value=150;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}")
  await page.wait_for_function("s.w===150")
  await page.locator('#shareBtn').click();dialog=page.locator('#shareDialog');await expect(dialog.get_by_role('heading',name='Share and keep')).to_be_visible()
  await expect(dialog.locator('#noDesigns')).to_be_visible()
  await dialog.get_by_role('button',name='Copy share link',exact=True).click();await expect(dialog.locator('#shareStatus')).to_have_text('Link copied. Your photo is not included.')
  link=await page.evaluate("navigator.clipboard.readText()");assert link.startswith(URL+'#d=') and len(link)<4000,link[:80]
  assert link==await dialog.locator('#shareLink').input_value()
  await dialog.get_by_role('button',name='Keep this design',exact=True).click();await expect(dialog.locator('#myDesigns li')).to_have_count(1)
  await expect(dialog.locator('#myDesigns li b')).to_have_text('Heart · 150 × 164 mm');await expect(dialog.locator('#noDesigns')).to_be_hidden()
  await dialog.get_by_role('button',name='Keep this design',exact=True).click();await expect(dialog.locator('#myDesigns li')).to_have_count(1)
  await dialog.get_by_role('button',name='Close share',exact=True).click()
  # change to another design, then reopen the kept one
  await page.get_by_role('button',name='Lamps',exact=True).click();await page.wait_for_function("!isArt(s)")
  await page.locator('#shareBtn').click();await dialog.locator('#myDesigns li').get_by_role('button',name='Open',exact=True).click()
  await page.wait_for_function("gallery[s.i][0]==='Heart'&&s.w===150");await expect(page.locator('#name')).to_have_text('Heart')
  await page.reload(wait_until='domcontentloaded');await page.locator('#tourSkip').click();await page.locator('#shareBtn').click();await expect(dialog.locator('#myDesigns li')).to_have_count(1)
  await dialog.locator('#myDesigns li').get_by_role('button',name='Delete',exact=True).click();await expect(dialog.locator('#myDesigns li')).to_have_count(0)
  assert not errors,errors;await ctx.close();print('PASS share link copied; My designs keeps, reopens, survives a reload and deletes')
  ctx,page,errors=await fresh(link)
  await page.wait_for_function("gallery[s.i][0]==='Heart'&&s.w===150");await expect(page.locator('#toast')).to_contain_text('Shared design opened')
  assert await page.evaluate("location.hash")=='' ;assert not errors,errors;await ctx.close();print('PASS the link opens Heart at 150 mm in a fresh browser and leaves a clean address')
  # 2 Simple DIY link
  ctx,page,errors=await fresh(URL+'?design=luna');ws=page.locator('#simpleWorkspace');await expect(ws.locator('#sceneWait')).to_be_hidden(timeout=120000)
  await page.locator('#shareBtn').click();await page.locator('#copyLink').click();await expect(page.locator('#shareStatus')).to_contain_text('Link copied')
  link2=await page.evaluate("navigator.clipboard.readText()");await ctx.close()
  ctx,page,errors=await fresh(link2);await expect(page.get_by_role('button',name='Simple DIY',exact=True)).to_have_attribute('aria-pressed','true',timeout=60000)
  await expect(page.locator('#diyFamilies [data-family="2"]')).to_have_attribute('aria-pressed','true');assert not errors,errors;await ctx.close();print('PASS a Simple DIY link opens Luna')
  # 3 Broken link and phone header in French
  ctx,page,errors=await fresh(URL+'#d=zNOT-A-DESIGN','fr-FR',390,844);await expect(page.locator('#toast')).to_contain_text('Ce lien de partage')
  nav=await page.locator('header nav').bounding_box();assert nav['x']>=0 and nav['x']+nav['width']<=390,nav
  assert await page.evaluate("document.documentElement.scrollWidth")<=390
  await page.locator('#shareBtn').click();await expect(page.locator('#shareDialog').get_by_role('heading',name='Partager et conserver')).to_be_visible()
  assert not errors,errors;await ctx.close();print('PASS a broken link is explained; the phone header still fits in French')
  await browser.close()
asyncio.run(main())
