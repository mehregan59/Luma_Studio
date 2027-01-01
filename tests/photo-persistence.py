import asyncio,os,sys,tempfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
from PIL import Image

ROOT=Path(tempfile.mkdtemp(prefix='luma-photo-persistence-'))
IMAGE=ROOT/'landscape.png'
Image.new('RGB',(600,400),(42,126,184)).save(IMAGE)
BASE=(sys.argv[1] if len(sys.argv)>1 else os.environ.get('LUMA_STUDIO_URL','http://localhost:8080/development/studio/')).rstrip('/')+'/'
URL=BASE+'index.html'
ORIGIN=urlsplit(URL)[:2]
expect.set_options(timeout=15000)

async def main():
 errors=[]
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  context=await browser.new_context(viewport={'width':1280,'height':1800})
  def attach(page):
   page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR:',e)))
   page.on('response',lambda r:(errors.append(f'HTTP {r.status} {r.url}'),print('HTTP ERROR',r.status,r.url)) if r.status>=400 and urlsplit(r.url)[:2]==ORIGIN and not r.url.endswith('/favicon.ico') else None)
  context.on('page',attach)
  page=await context.new_page()
  try:
   await page.goto(URL+'?design=Portal',wait_until='domcontentloaded')
   await expect(page.get_by_role('button',name='Skip tour',exact=True)).to_be_visible()
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   controls=page.get_by_role('group',name='Controls',exact=True)
   await controls.get_by_role('button',name='Picture',exact=True).click()
   await page.locator('body > input#picture').set_input_files(str(IMAGE))
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   zoom=page.get_by_role('slider',name='Zoom',exact=True).filter(visible=True)
   await expect(zoom).not_to_have_value('1')
   print('check: new photo gets an automatic whole-photo fit')

   await page.get_by_role('button',name='Photo art',exact=True).click()
   await controls.get_by_role('button',name='Picture',exact=True).click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   await expect(page.get_by_role('button',name='Add photos',exact=True).filter(visible=True)).to_be_visible()
   print('check: Lamps to Photo art keeps the uploaded photo')

   await page.get_by_role('button',name='Tile Flat',exact=False).click()
   await controls.get_by_role('button',name='Frame',exact=True).click()
   await page.get_by_role('button',name='Fit my frame',exact=True).click()
   await controls.get_by_role('button',name='Picture',exact=True).click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   print('check: changing frame type keeps the uploaded photo')

   await zoom.fill('0.75')
   horizontal=page.get_by_role('slider',name='Horizontal',exact=True).filter(visible=True)
   await horizontal.fill('20')
   await page.get_by_role('button',name='Arch',exact=False).click()
   await controls.get_by_role('button',name='Picture',exact=True).click()
   await expect(zoom).to_have_value('0.75')
   await expect(horizontal).to_have_value('20')
   print('check: manual crop survives trying another shape')

   await page.get_by_role('button',name='Simple DIY',exact=True).click()
   diy_picture=page.get_by_role('button',name='Picture',exact=True).filter(visible=True)
   await diy_picture.click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   await expect(page.get_by_role('button',name='Add photos',exact=True).filter(visible=True)).to_be_visible()
   print('check: gallery to Simple DIY keeps the uploaded photo')

   await page.get_by_role('button',name='Orbit Circle',exact=False).click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   await page.get_by_role('button',name='Luna Cylinder',exact=False).click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   print('check: Simple DIY shape changes keep the uploaded photo')

   await page.get_by_role('button',name='Lamps',exact=True).click()
   await controls.get_by_role('button',name='Picture',exact=True).click()
   await expect(page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True)).to_be_visible()
   await expect(zoom).to_have_value('0.75')
   await expect(horizontal).to_have_value('20')
   print('check: returning to Lamps keeps the photo and manual crop')
   if errors:raise AssertionError(errors)
  except Exception:
   print('FAILED at',page.url)
   print(await page.locator('body').aria_snapshot())
   await page.screenshot(path=str(ROOT/'failure.png'))
   raise
  finally:await browser.close()

asyncio.run(main())
