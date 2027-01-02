"""Integration checks with Playwright, serving docs/ on localhost:8766."""
import asyncio, json, re, sys, zipfile
from pathlib import Path
from playwright.async_api import async_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
PHOTOS=[ROOT/'tests'/ 'fixtures'/n for n in ('photo.png','photo-b.png')]
URL=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')+'/studio/'
async def main():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch()
  page=await browser.new_page(viewport={'width':1280,'height':880},locale='en-GB')
  page.set_default_timeout(60000)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  # No orders are sent. The mocked service is never contacted.
  settings=json.loads((ROOT/'docs/settings.json').read_text())
  settings.update(orderEndpoint='https://orders.test/api/public/order-requests',photoDisc=4,extraPhoto=1.5)
  await page.route('**/settings.json',lambda r:r.fulfill(json=settings))
  await page.route('https://orders.test/**',lambda r:r.abort())
  await page.goto(URL+'?design=Dune')
  await page.locator('#tourSkip').click()
  await page.wait_for_function('cards.size>0')
  count=await page.evaluate('cards.size')
  assert count<await page.locator('.tile.lamp').count(),count
  last=page.locator('.tile.lamp').last
  await last.scroll_into_view_if_needed()
  await expect(last).to_have_attribute('style',re.compile('.*--thumb.*'))
  print('PASS deferred design cards and scrolling')
  await page.locator('#art').click()
  await page.locator('[data-design="8"]').click()
  await page.locator('body > #picture').set_input_files(PHOTOS)
  await page.wait_for_function('s.picture===7&&galleryPhotos().length===2')
  async def check_zip(roles):
   await page.locator('#priceButton').click()
   form=page.locator('#quote')
   for id in ['orderPhoto','orderPhoto2']:
    box=form.locator('#'+id);await expect(box).not_to_be_checked();await box.check()
   for id in ['agreeTerms','agreePrivacy']:await form.locator('#'+id).check()
   await expect(form.locator('#orderSend')).to_be_disabled()
   assert (await form.locator('#makeContact').get_attribute('href')).startswith('mailto:')
   async with page.expect_download() as save:await form.locator('#photoZip').click()
   z=zipfile.ZipFile(await (await save.value).path())
   names=json.loads(z.read('Luma_Design.json'))['originalSlots']
   for i,role in enumerate(roles):
    assert role in names[i],names
    assert z.read(names[i])==PHOTOS[i].read_bytes()
   await form.locator('#exitQuote').click()
   return z
  await check_zip(['Picture','Picture'])
  print('PASS opt-in ZIP preserves both photos byte for byte')
  await page.evaluate('()=>{tab=5;controls()}')
  await page.locator('#controls .referencePrint summary').click()
  for kind in ['mono','colour']:
   async with page.expect_download() as out:await page.locator('#controls [data-calibrate="'+kind+'"]').click()
   file=await out.value
   assert file.suggested_filename.endswith('.stl' if kind=='mono' else '.3mf')
   if kind=='colour':assert zipfile.ZipFile(await file.path()).testzip() is None
  print('PASS calibration downloads')
  await page.locator('#diyTab').click()
  await page.locator('[data-family="2"]').click()
  await page.wait_for_function('lumaDIY().state().p.shape===2&&!lumaDIY().state().busy')
  await page.evaluate("""async()=>{const a=JSON.parse(lumaDIY().saved());a.settings.kit=1;a.settings.lunaTop=1;a.settings.lunaPhoto=1;
   await lumaDIY().load(new File([JSON.stringify(a)],'Luna.json'))}""")
  await page.wait_for_function('lumaDIY().state().p.lunaTop===1&&lumaDIY().state().size!==null')
  z=await check_zip(['Side','Top'])
  names=json.loads(z.read('Luma_Design.json'))['originalSlots']
  await page.locator('body > #project').set_input_files([{'name':k,'mimeType':'image/png' if k.endswith('.png') else 'application/json','buffer':z.read(k)} for k in ['Luma_Design.json',*reversed(names)]])
  await page.wait_for_function('lumaDIY().state().p.lunaTop===1&&lumaDIY().photos().length===2')
  await page.wait_for_function('lumaDIY().originals().every(p=>!!p.file)')
  assert await page.evaluate('lumaDIY().photos().map(src=>atob(src.split(",")[1]).length)')==[p.stat().st_size for p in PHOTOS]
  assert not errors,errors
  print('PASS Luna side and top round trip')
  await browser.close()
asyncio.run(main())
