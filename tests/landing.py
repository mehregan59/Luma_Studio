"""Landing page browser checks: three languages, phone width, design links, appearance and old bookmarks.
Usage: python3 tests/landing.py [url]  (serve docs/ first, for example python3 -m http.server 8766 --directory docs)"""
import asyncio,sys
from playwright.async_api import async_playwright,expect
URL=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')+'/'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  async def fresh(w=1280,h=1800,locale='en-GB',**kw):
   ctx=await browser.new_context(viewport={'width':w,'height':h},locale=locale,**kw);page=await ctx.new_page();errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)));return ctx,page,errors
  # 1 Languages and phone width
  for locale,title,cta in [('en-GB','Your photo, glowing in a lamp you designed.','Start designing'),('fr-FR','Votre photo, illuminée dans une lampe que vous avez conçue.','Commencer à créer'),('de-DE','Ihr Foto, leuchtend in einer Lampe, die Sie selbst gestaltet haben.','Jetzt gestalten')]:
   for w in (1280,390,360,320):
    ctx,page,errors=await fresh(w,844,locale);await page.goto(URL)
    await expect(page.get_by_role('heading',level=1)).to_have_text(title);await expect(page.get_by_role('link',name=cta,exact=True)).to_be_visible()
    assert await page.evaluate("document.documentElement.lang")==locale[:2]
    sw=await page.evaluate("document.documentElement.scrollWidth");assert sw<=w,(locale,w,sw)
    missing=await page.evaluate("[...document.querySelectorAll('[data-t]')].filter(e=>!e.textContent.trim()).length");assert missing==0
    assert not errors,errors;await ctx.close()
  print('PASS landing page in English, French and German fits 1280, 390, 360 and 320 px without sideways scrolling')
  # 2 Order facts come from the public settings; language switch is remembered
  ctx,page,errors=await fresh();await page.goto(URL)
  await expect(page.locator('#orderFacts')).to_contain_text('230 mm')
  await page.get_by_label('Language',exact=True).select_option('de');await expect(page.locator('#orderFacts')).to_contain_text('Mindestbestellwert')
  await page.reload();await expect(page.get_by_role('heading',level=1)).to_contain_text('Ihr Foto')
  await page.get_by_label('Sprache',exact=True).select_option('en')
  # 3 Appearance carries over to the studio; a design card opens that design
  await page.get_by_role('button',name='Dark mode',exact=True).click();assert await page.evaluate("document.documentElement.dataset.theme")=='dark'
  await page.get_by_role('link',name='Heart',exact=False).first.click();await page.wait_for_url('**/studio/?design=Heart')
  await page.get_by_role('button',name='Skip tour',exact=True).click();await expect(page.locator('#name')).to_have_text('Heart')
  assert await page.evaluate("document.documentElement.dataset.theme")=='dark'
  await expect(page.locator('#priceButton')).to_be_visible()
  # 4 The studio brand leads home
  await page.locator('#home').click();await page.wait_for_url(URL);await expect(page.get_by_role('heading',level=1)).to_be_visible()
  assert not errors,errors;await ctx.close();print('PASS order facts, remembered language, dark mode carried into the studio, Heart card opens Heart, brand returns home')
  # 5 Simple DIY card and old bookmarks
  ctx,page,errors=await fresh();await page.goto(URL+'studio/?design=luna');await page.get_by_role('button',name='Skip tour',exact=True).click()
  await expect(page.get_by_role('button',name='Simple DIY',exact=True)).to_have_attribute('aria-pressed','true')
  await expect(page.locator('#diyFamilies [data-family="2"]')).to_have_attribute('aria-pressed','true')
  for old in ('#simple-diy','simple-diy/'):
   await page.goto(URL+old);await page.wait_for_url('**/studio/#simple-diy')
  await page.goto(URL+'gallery/');await page.wait_for_url('**/studio/')
  assert not errors,errors;await ctx.close();print('PASS Luna link opens Simple DIY on Luna; old gallery and Simple DIY bookmarks reach the studio')
  await browser.close()
asyncio.run(main())
