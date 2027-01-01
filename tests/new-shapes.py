"""Browser check for the January 2027 update: new lamps and Photo art shapes, the Simple DIY Globe,
one Clear photos button, samples hidden while own photos are in use, settings that follow the visitor
to the next shape with a warning when they cannot, the edge-to-edge layout and French and German wording.
Usage: python3 tests/new-shapes.py [studio URL]"""
import asyncio,os,sys,tempfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
from PIL import Image
ROOT=Path(tempfile.mkdtemp(prefix='luma-new-shapes-'));IMAGE=ROOT/'landscape.png'
Image.new('RGB',(600,400),(42,126,184)).save(IMAGE)
BASE=(sys.argv[1] if len(sys.argv)>1 else os.environ.get('LUMA_STUDIO_URL','http://localhost:8080/development/studio/')).rstrip('/')+'/'
URL=BASE+'index.html';ORIGIN=urlsplit(URL)[:2]
NOTICE='Some of your settings do not fit this shape. Its own settings are shown instead.'
expect.set_options(timeout=20000)
async def start(browser,w,h,lang=None):
 context=await browser.new_context(viewport={'width':w,'height':h});errors=[]
 if lang:await context.add_init_script("if(location.origin==="+repr('://'.join(ORIGIN))+")localStorage.setItem('lumaLang',"+repr(lang)+")")
 def attach(page):
  page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR:',e)))
  page.on('response',lambda r:(errors.append(f'HTTP {r.status} {r.url}'),print('HTTP ERROR',r.status,r.url)) if r.status>=400 and urlsplit(r.url)[:2]==ORIGIN and not r.url.endswith('/favicon.ico') else None)
 context.on('page',attach);page=await context.new_page();await page.goto(URL,wait_until='domcontentloaded')
 return context,page,errors
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  context,page,errors=await start(browser,1280,1800)
  try:
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   box=await page.locator('main').bounding_box();assert box['x']<=1 and box['width']>=1279,box
   tabs=page.get_by_role('group',name='Controls',exact=True);tile=lambda i:page.locator(f'#options button[data-design="{i}"]')
   for i in range(18,26):
    await tile(i).click();await expect(tile(i)).to_have_attribute('aria-pressed','true')
   await page.get_by_role('button',name='Photo art',exact=True).click()
   # The flat Photo art fan is retired: the folding fan lives in Simple DIY.
   await expect(tile(26)).to_have_count(0)
   for i in range(27,33):
    await tile(i).click();await expect(tile(i)).to_have_attribute('aria-pressed','true')
   print('check: studio fills the window; 8 new lamps and 6 new Photo art shapes open; no flat fan in Photo art')
   # One Clear button; samples only while no own photo is in use; the photo follows every shape.
   await tile(8).click();await tabs.get_by_role('button',name='Picture',exact=True).click()
   await expect(page.locator('#controls .samples')).to_have_count(1)
   await page.locator('body > input#picture').set_input_files(str(IMAGE))
   clear=page.get_by_role('button',name='Clear photos and start again',exact=True).filter(visible=True)
   await expect(clear).to_be_visible();await expect(page.locator('#controls .samples')).to_have_count(0)
   for old in ['Remove selected photo','Move photo earlier','Move photo later']:await expect(page.get_by_role('button',name=old,exact=True)).to_have_count(0)
   await expect(page.locator('#options.ownPhoto')).to_have_count(1)
   for i in [30,31,32,27]:
    await tile(i).click();await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(clear).to_be_visible();await expect(page.locator('#controls .samples')).to_have_count(0)
   await page.get_by_role('button',name='Lamps',exact=True).click();await tile(20).click();await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(clear).to_be_visible()
   await clear.click();await expect(page.locator('#controls .samples')).to_have_count(1);await expect(page.locator('#options.ownPhoto')).to_have_count(0);await expect(page.get_by_role('button',name='Photo 1',exact=True)).to_have_count(0)
   await page.get_by_role('button',name='Photo art',exact=True).click();await tile(12).click();await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(page.locator('#controls .samples')).to_have_count(1);await expect(page.get_by_role('button',name='Restore original photo',exact=True)).to_have_count(0)
   print('check: own photo follows new shapes, samples stay hidden, one button clears everything everywhere')
   # A changed choice follows to the next shape; one the shape cannot use falls back with a warning.
   panel=page.locator('#controls')
   await tile(8).click();await tabs.get_by_role('button',name='Frame',exact=True).click();await panel.get_by_role('button',name='Bare',exact=True).click()
   await tile(27).click();await tabs.get_by_role('button',name='Frame',exact=True).click()
   await expect(panel.get_by_role('button',name='Bare',exact=True)).to_have_attribute('aria-pressed','true');await expect(page.locator('#toast')).to_be_hidden()
   await tile(8).click();await tabs.get_by_role('button',name='Frame',exact=True).click();await panel.get_by_role('button',name='Fit my frame',exact=True).click()
   await tile(11).click();await expect(page.locator('#toast')).to_have_text(NOTICE)
   await tabs.get_by_role('button',name='Frame',exact=True).click();await expect(panel.get_by_role('button',name='Design',exact=True)).to_have_attribute('aria-pressed','true')
   print('check: frame choice carried to Diamond; measured frame refused by Heart with a warning and its default')
   # Simple DIY Globe builds a preview and keeps the photo tools.
   await page.get_by_role('button',name='Simple DIY',exact=True).click()
   await page.locator('#diyFamilies button[data-family="3"]').click()
   diy=page.locator('#simpleWorkspace')
   await expect(diy.locator('#family')).to_contain_text('Globe');await expect(diy.locator('#eyebrow')).to_contain_text('SPHERE')
   await expect(diy.locator('#sceneWait')).to_be_hidden(timeout=120000);await expect(diy.locator('#alert')).to_be_hidden()
   await diy.locator('.stage').first.screenshot(path=str(ROOT/'globe.png'));print('check: Simple DIY Globe preview built',ROOT/'globe.png')
   assert not errors,errors
  except Exception:
   print('FAILED at',page.url);print(await page.locator('body').aria_snapshot());await page.screenshot(path=str(ROOT/'failure.png'));raise
  await context.close()
  # Phone and tablet: nothing wider than the screen, before and after adding a photo.
  for name,w,h in [('tablet',820,1180),('phone',390,844)]:
   context,page,errors=await start(browser,w,h)
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   await page.get_by_role('button',name='Photo art',exact=True).click();await page.locator('#options button[data-design="30"]').click()
   await page.get_by_role('group',name='Controls',exact=True).get_by_role('button',name='Picture',exact=True).click()
   await page.locator('body > input#picture').set_input_files(str(IMAGE))
   await expect(page.get_by_role('button',name='Clear photos and start again',exact=True).filter(visible=True)).to_be_visible()
   over=await page.evaluate('document.scrollingElement.scrollWidth-innerWidth');assert over<=0,(name,over)
   await page.get_by_role('button',name='Simple DIY',exact=True).click();await page.locator('#diyFamilies button[data-family="3"]').click()
   await expect(page.locator('#simpleWorkspace #family')).to_contain_text('Globe')
   over=await page.evaluate('document.scrollingElement.scrollWidth-innerWidth');assert over<=0,(name,'diy',over);assert not errors,errors
   await page.screenshot(path=str(ROOT/(name+'.png')));await context.close();print('check:',name,'has no sideways overflow with the new shapes and photo tools')
  # French and German: new names, the Clear button and the warning are translated.
  for lang,words in [('fr',['Étoile','Éventail','Lampe globe','Effacer les photos et recommencer','Certains de vos réglages ne conviennent pas à cette forme. Ses propres réglages sont affichés à la place.']),('de',['Stern','Fächer','Kugellampe','Fotos löschen und neu beginnen','Einige Ihrer Einstellungen passen nicht zu dieser Form. Stattdessen werden ihre eigenen Einstellungen angezeigt.'])]:
   context,page,errors=await start(browser,1280,1800,lang)
   await page.locator('#tourSkip').click()
   await expect(page.locator('#options button[data-design="20"]')).to_contain_text(words[2])
   await page.locator('#art').click();await expect(page.locator('#options button[data-design="30"]')).to_contain_text(words[0]);await expect(page.locator('#options button[data-design="26"]')).to_have_count(0)
   for i in range(27,33):
    await page.locator(f'#options button[data-design="{i}"]').click();text=await page.locator('#controls').inner_text()
    for english in ['A photo window','An open fan','A five-point star','Two panels meet','A square turned','A soft drop','A rounded cloud','Fold angle']:assert english not in text,(lang,i,english)
   await page.locator('#options button[data-design="8"]').click();await page.locator('.tabrow [data-tab="1"]').click()
   await page.locator('body > input#picture').set_input_files(str(IMAGE));await expect(page.get_by_role('button',name=words[3],exact=True).filter(visible=True)).to_be_visible()
   await page.locator('.tabrow [data-tab="3"]').click();await page.locator('#controls [data-choice="frame"][data-val="2"]').click()
   await page.locator('#options button[data-design="11"]').click();await expect(page.locator('#toast')).to_have_text(words[4])
   assert not errors,errors;await context.close();print('check:',lang,'wording for new shapes, Clear button and warning')
  await browser.close()
 print('PASS new shapes, photo controls, carried settings, layout and translations')
asyncio.run(main())
