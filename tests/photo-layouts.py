import asyncio,json,os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
from PIL import Image
import tempfile
D=Path(tempfile.mkdtemp(prefix="luma-photo-layouts-"))
for i,c in enumerate(['red','blue','green','yellow','purple']):Image.new('RGB',(600,400),c).save(D/f'photo{i}.png')
expect.set_options(timeout=15000)
URL=os.environ.get('LUMA_TEST_URL','http://localhost:8080/development/studio/index.html')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True);ctx=await b.new_context(viewport={'width':1280,'height':1800});errors=[]
  def attach(page):
   page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR:',e)))
   page.on('console',lambda m:print('CONSOLE ERROR:',m.text) if m.type=='error' else None)
   page.on('response',lambda r:(errors.append(f'HTTP {r.status} {r.url}'),print('HTTP ERROR',r.status,r.url)) if r.status>=400 and urlsplit(r.url)[:2]==urlsplit(URL)[:2] else None)
   page.on('requestfailed',lambda r:errors.append(str(r.failure)) if urlsplit(r.url)[:2]==urlsplit(URL)[:2] and 'ERR_ABORTED' not in (r.failure or '') else None)
  ctx.on('page',attach);page=await ctx.new_page()
  async def pixels():
   return await page.get_by_label('Combined photos on shape',exact=True).filter(visible=True).evaluate('(c)=>{const g=c.getContext("2d");return [[.25,.25],[.75,.25],[.25,.75],[.75,.75]].map(([x,y])=>Array.from(g.getImageData(Math.floor(x*c.width),Math.floor(y*c.height),1,1).data).slice(0,3))}')
  async def common(upload,mono=False):
   await upload.set_input_files([str(D/'photo0.png'),str(D/'photo1.png')]);await expect(page.get_by_role('button',name='Photo 2',exact=True).filter(visible=True)).to_be_visible()
   await upload.set_input_files([str(D/'photo2.png'),str(D/'photo3.png')]);await expect(page.get_by_role('button',name='Photo 4',exact=True).filter(visible=True)).to_be_visible()
   await page.get_by_role('button',name='Grid',exact=True).filter(visible=True).click();await expect(page.get_by_role('button',name='Grid',exact=True).filter(visible=True)).to_have_attribute('aria-pressed','true')
   await expect(page.get_by_label('Combined photos on shape',exact=True).filter(visible=True)).to_be_visible()
   colors=await pixels();assert colors==([[54,54,54],[18,18,18],[92,92,92],[237,237,237]] if mono else [[255,0,0],[0,0,255],[0,128,0],[255,255,0]]),colors
   await upload.set_input_files(str(D/'photo4.png'));await expect(page.get_by_text('Choose up to four photos.',exact=True).filter(visible=True)).to_be_visible();await expect(page.get_by_role('button',name='Photo 4',exact=True).filter(visible=True)).to_be_visible();await expect(page.get_by_role('button',name='Photo 5',exact=True)).to_have_count(0)
   await page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True).click();z=page.get_by_role('slider',name='Zoom',exact=True).filter(visible=True);await z.fill('0.5')
   await page.get_by_role('button',name='Photo 2',exact=True).filter(visible=True).click();await expect(z).to_have_value('1');await z.fill('1.5')
   await page.get_by_role('button',name='Photo 1',exact=True).filter(visible=True).click();await expect(z).to_have_value('0.5')
   print('check: four distinct photos, append, grid pixels, fifth rejected and independent crops OK')
  try:
   await page.goto(URL+'?design=Portal',wait_until='domcontentloaded');await expect(page.get_by_role('button',name='Skip tour',exact=True)).to_be_visible();await page.get_by_role('button',name='Skip tour',exact=True).click()
   tabs=page.get_by_role('group',name='Controls',exact=True);await tabs.get_by_role('button',name='Picture',exact=True).click()
   await common(page.locator('body > input#picture'));await page.screenshot(path=str(D/'portal.png'))
   async with page.expect_download() as dl:await page.get_by_role('button',name='Save design',exact=True).click()
   await (await dl.value).save_as(D/'portal.json');saved=json.loads((D/'portal.json').read_text());assert len(saved['photoFiles'])==4;assert saved['shape']['photoLayout']==2;assert saved['shape']['photos'][0]['zoom']==.5;assert saved['shape']['photos'][1]['zoom']==1.5
   await page.locator('body > input#project').set_input_files(str(D/'portal.json'));await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(page.get_by_role('button',name='Photo 4',exact=True)).to_be_visible();await expect(page.get_by_role('button',name='Grid',exact=True)).to_have_attribute('aria-pressed','true');await page.get_by_role('button',name='Photo 1',exact=True).click();await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('0.5');print('check: Portal save/reopen contains all four photos and crops')
   await page.get_by_role('button',name='Move photo later',exact=True).click();await expect(page.get_by_role('button',name='Photo 2',exact=True)).to_have_attribute('aria-pressed','true');await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('0.5')
   await page.get_by_role('button',name='Remove selected photo',exact=True).click();await expect(page.get_by_role('button',name='Photo 4',exact=True)).to_have_count(0);await expect(page.get_by_role('button',name='Photo 3',exact=True)).to_be_visible();await page.locator('body > input#picture').set_input_files(str(D/'photo4.png'));await expect(page.get_by_role('button',name='Photo 4',exact=True)).to_be_visible();print('check: reorder keeps crop; removal frees a slot for another photo')
   for design in ['Folio Table','Tile Flat']:
    if design.startswith('Tile'):await page.get_by_role('button',name='Photo art',exact=True).click()
    await page.get_by_role('button',name=design,exact=False).click();await tabs.get_by_role('button',name='Picture',exact=True).click();await common(page.locator('body > input#picture'));await page.screenshot(path=str(D/(design.split()[0]+'.png')));print('check:',design,'combined four-photo shape')
   await page.get_by_role('button',name='Simple DIY',exact=True).click()
   for family in ['Halo Rectangle','Orbit Circle','Luna Cylinder']:
    await page.get_by_role('button',name=family,exact=False).click();await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click()
    upload=page.locator('#simpleWorkspace').locator('input#photo')
    # Each DIY shape shares the current photo set; remove it before checking a new set.
    while await page.get_by_role('button',name='Remove selected photo',exact=True).filter(visible=True).count():await page.get_by_role('button',name='Remove selected photo',exact=True).filter(visible=True).click()
    await common(upload,True);await page.screenshot(path=str(D/(family.split()[0]+'.png')));print('check:',family,'combined four-photo shape')
   async with page.expect_download() as dl:await page.get_by_role('button',name='Save design',exact=True).click()
   await (await dl.value).save_as(D/'luna.json');saved=json.loads((D/'luna.json').read_text());assert len(saved['photos'])==4;assert saved['settings']['photoLayout']==2
   await page.locator('body > input#project').set_input_files(str(D/'luna.json'));await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click();await expect(page.get_by_role('button',name='Photo 4',exact=True).filter(visible=True)).to_be_visible();await expect(page.get_by_role('button',name='Grid',exact=True).filter(visible=True)).to_have_attribute('aria-pressed','true');print('check: DIY project save/reopen preserves all photos and layout')
   await page.get_by_role('button',name='Top to bottom',exact=True).filter(visible=True).click();await expect(page.get_by_role('button',name='Top to bottom',exact=True).filter(visible=True)).to_have_attribute('aria-pressed','true');await page.get_by_role('button',name='Side by side',exact=True).filter(visible=True).click();await expect(page.get_by_role('button',name='Side by side',exact=True).filter(visible=True)).to_have_attribute('aria-pressed','true')
   if errors:raise AssertionError(errors)
  except Exception:
   print('FAILED at',page.url);print(await page.locator('body').aria_snapshot());await page.screenshot(path=str(D/'failure.png'));raise
  finally:await b.close()
asyncio.run(main())
