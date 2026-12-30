import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright,expect
from PIL import Image, ImageDraw
import tempfile
D=Path(tempfile.mkdtemp(prefix='luma-photo-projects-'))
for n,color in enumerate(['red','blue','green']):
 im=Image.new('RGB',(600,400),'white');g=ImageDraw.Draw(im);g.rectangle((100,100,500,300),fill=color);g.ellipse((220,120,380,280),fill='black');im.save(D/f'photo{n}.png')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True);page=await b.new_page(viewport={'width':1280,'height':1800});errors=[]
  page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR',e)))
  page.on('response',lambda r:errors.append(f'HTTP {r.status} {r.url}') if r.status>=400 and r.url.startswith('http://localhost:8080') else None)
  try:
   await page.goto('http://localhost:8080/development/studio/index.html?design=Portal',wait_until='domcontentloaded')
   await expect(page.get_by_role('button',name='Skip tour',exact=True)).to_be_visible();await page.get_by_role('button',name='Skip tour',exact=True).click()
   tabs=page.get_by_role('group',name='Controls',exact=True)
   await tabs.get_by_role('button',name='Picture',exact=True).click()
   await page.locator('#picture').set_input_files(str(D/'photo0.png'))
   await expect(page.get_by_role('button',name='Choose another photo',exact=True)).to_be_visible()
   zoom=page.get_by_role('slider',name='Zoom',exact=True);await expect(zoom).to_have_attribute('min','0.05')
   await page.get_by_role('button',name='Fit whole photo',exact=True).click();await expect(zoom).not_to_have_value('1')
   await zoom.fill('0.5');await page.get_by_role('slider',name='Vertical',exact=True).fill('30')
   await page.screenshot(path=str(D/'portal.png'));print('Portal zoom out and movement OK')
   await page.get_by_role('button',name='Photo art',exact=True).click()
   await tabs.get_by_role('button',name='Picture',exact=True).click()
   await expect(page.get_by_role('button',name='Full colour',exact=True)).to_be_enabled()
   await page.screenshot(path=str(D/'bend.png'));print('Photo art colour enabled OK')
   await page.get_by_role('button',name='Lamps',exact=True).click()
   await page.get_by_role('button',name='Folio Table',exact=False).click()
   await tabs.get_by_role('button',name='Picture',exact=True).click()
   await page.locator('#picture').set_input_files([str(D/'photo0.png'),str(D/'photo1.png')])
   await expect(page.get_by_role('button',name='Photo 2',exact=True)).to_be_visible()
   await page.get_by_role('slider',name='Zoom',exact=True).fill('0.5')
   await page.get_by_role('button',name='Photo 2',exact=True).click();await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('1')
   await page.get_by_role('slider',name='Zoom',exact=True).fill('1.5');await page.get_by_role('button',name='Photo 1',exact=True).click();await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('0.5')
   await page.get_by_role('button',name='Full colour',exact=True).click();await expect(page.get_by_text('Non-flat colour prints stand vertically',exact=False)).to_be_visible();await page.screenshot(path=str(D/'folio.png'));print('Folio independent crops and colour warning OK')
   async with page.expect_download() as dl:await page.get_by_role('button',name='Save design',exact=True).click()
   await (await dl.value).save_as(D/'folio.json');saved=json.loads((D/'folio.json').read_text());assert len(saved['shape']['photos'])==2;assert saved['shape']['photos'][0]['zoom']==0.5;assert saved['shape']['photos'][1]['zoom']==1.5
   await page.locator('body > input#project').set_input_files([str(D/'folio.json'),str(D/'photo0.png'),str(D/'photo1.png')])
   await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(page.get_by_role('button',name='Photo 2',exact=True)).to_be_visible();await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('0.5')
   await page.get_by_role('button',name='Photo 2',exact=True).click();await expect(page.get_by_role('slider',name='Zoom',exact=True)).to_have_value('1.5');print('Folio save and reopen all photo crops OK')
   await tabs.get_by_role('button',name='Shape',exact=True).click();await page.get_by_role('slider',name='Width',exact=True).fill('80');await page.get_by_role('slider',name='Height',exact=True).fill('80')
   await tabs.get_by_role('button',name='Picture',exact=True).click();await page.get_by_role('combobox',name='Image spacing',exact=True).select_option('0.42')
   await page.get_by_role('button',name='CMY + white picture 3MF',exact=True).click();await expect(page.get_by_role('button',name='Download colour 3MF',exact=True)).to_be_visible()
   async with page.expect_download() as dl:await page.get_by_role('button',name='Download colour 3MF',exact=True).click()
   await (await dl.value).save_as(D/'folio.3mf');print('Folio multi-photo colour export OK')
   await page.get_by_role('button',name='Simple DIY',exact=True).click()
   await page.get_by_role('button',name='Luna Cylinder',exact=False).click()
   await expect(page.get_by_role('button',name='Picture',exact=True).filter(visible=True)).to_be_visible()
   await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click()
   await expect(page.get_by_role('button',name='Upload a photo',exact=True)).to_be_visible()
   await page.locator('#simpleWorkspace').locator('input#photo').set_input_files([str(D/'photo0.png'),str(D/'photo1.png')])
   await expect(page.get_by_role('button',name='Photo 2',exact=True)).to_be_visible()
   z=page.get_by_role('slider',name='Zoom',exact=True);await z.fill('0.5');await page.get_by_role('button',name='Photo 2',exact=True).click();await expect(z).to_have_value('1')
   await z.fill('1.5');await page.get_by_role('button',name='Photo 1',exact=True).click();await expect(z).to_have_value('0.5')
   await page.get_by_role('button',name='Full colour',exact=True).click();await expect(page.locator('#simpleWorkspace').get_by_text('Non-flat colour prints stand vertically',exact=False).filter(visible=True).first).to_be_visible()
   await page.screenshot(path=str(D/'luna.png'));print('Luna independent crops and colour warning OK')
   async with page.expect_download() as dl:await page.get_by_role('button',name='Save design',exact=True).click()
   await (await dl.value).save_as(D/'luna.json');saved=json.loads((D/'luna.json').read_text());assert len(saved['photos'])==2
   await page.locator('body > input#project').set_input_files(str(D/'luna.json'));await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click();await expect(page.get_by_role('button',name='Photo 2',exact=True)).to_be_visible();await expect(z).to_have_value('0.5');print('Luna save and reopen all photos OK')
   await page.get_by_role('button',name='Shape',exact=True).filter(visible=True).click();await page.get_by_role('spinbutton').filter(visible=True).first.fill('80');await page.get_by_role('spinbutton').filter(visible=True).first.press('Tab')
   await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click();await page.get_by_role('combobox',name='Image spacing',exact=True).select_option('0.42')
   await page.get_by_role('button',name='Print',exact=True).filter(visible=True).click()
   await expect(page.locator('#simpleWorkspace').get_by_text('28 fit checks · No overlaps found',exact=True)).to_be_visible()
   print(await page.evaluate('(()=>{const q=lumaDIY().state();return {busy:q.busy,problem:q.problem,photos:lumaDIY().photos().length,colour:q.p.colour}})()'))
   await expect(page.get_by_role('button',name='CMY + white picture 3MF ↓',exact=True)).to_be_enabled()
   async with page.expect_download(timeout=120000) as dl:await page.get_by_role('button',name='CMY + white picture 3MF ↓',exact=True).click()
   await (await dl.value).save_as(D/'luna.3mf');print('Luna multi-photo colour export OK')
   if errors:raise AssertionError(errors)
  except Exception:
   print('FAILED',page.url);print(await page.locator('body').aria_snapshot());await page.screenshot(path=str(D/'failure.png'));raise
  finally:await b.close()
asyncio.run(main())
