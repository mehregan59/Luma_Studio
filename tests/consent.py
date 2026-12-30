import asyncio,json,re
from playwright.async_api import async_playwright,expect
BASE='http://localhost:8080/development/'
PHOTO='/dev-server/luma-studio/tests/fixtures/photo.png'
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch();posted=[]
  ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  async def answer(route):
   if route.request.method!='POST':return await route.continue_()
   posted.append(route.request.post_data_buffer or b'')
   await route.fulfill(status=201,body=json.dumps({'ok':True,'reference':'LUMA-TEST0001'}),content_type='application/json')
  await page.route('**/api/public/order-requests',answer)
  await page.goto(BASE+'studio/index.html?design=Heart',wait_until='domcontentloaded')
  await page.get_by_role('button',name='Skip tour').first.click()
  await page.locator('#picture').set_input_files(PHOTO);await page.wait_for_function("s.picture===7&&!!personal")
  await page.locator('#priceButton').click()
  dialog=page.locator('#quote');form=dialog.locator('#orderForm');await expect(form).to_be_visible()
  try:
   await expect(dialog.get_by_text('Best: your final design as a Bambu Studio project (.3mf). A print-ready file speeds up production.')).to_be_visible()
   await expect(dialog.get_by_text('Not sure? Send us your original photo and we prepare the design for you.')).to_be_visible()
   await expect(dialog.get_by_text('We always send you the final design to approve before we print.')).to_be_visible()
   await expect(form.get_by_text('Attached to this request')).to_be_visible()
   await expect(form.get_by_text('Your design settings')).to_be_visible()
   photo=form.locator('#orderPhoto');await expect(photo).to_be_visible();await expect(photo).to_be_checked()
   send=form.locator('#orderSend');await expect(send).to_be_disabled()
   link=dialog.locator('#makeContact');await expect(link).to_have_attribute('aria-disabled','true');assert await link.get_attribute('href') is None
   await expect(dialog.locator('#consentHint')).to_be_visible()
   await dialog.locator('#agreePrivacy').check();await expect(send).to_be_disabled()
   await dialog.locator('#agreeTerms').check();await expect(send).to_be_enabled();await expect(dialog.locator('#consentHint')).to_be_hidden()
   assert (await link.get_attribute('href')).startswith('mailto:')
   await dialog.locator('#agreeTerms').uncheck();await expect(send).to_be_disabled();assert await link.get_attribute('href') is None
   await dialog.locator('#agreeTerms').check()
   print('PASS guidance shown; send button and email draft stay inactive until both boxes are ticked')
   # wrong file refused, real 3mf listed as attached
   await form.locator('#orderProject').set_input_files('/tmp/browser/consent/check.py')
   await expect(form.locator('#orderStatus')).to_have_text('Please choose a .3mf project file.')
   await form.locator('#orderProject').set_input_files('/tmp/browser/consent/Test_Lamp.3mf')
   await expect(form.locator('#orderProjectName')).to_contain_text('Test_Lamp.3mf');await expect(form.locator('#orderProjectRemove')).to_be_visible()
   await form.get_by_label('Your name',exact=True).fill('Automated check');await form.get_by_label('Email address',exact=True).fill('check@example.org')
   await send.click();await expect(dialog.locator('#orderDone')).to_be_visible()
   body=posted[-1]
   for part in [b'name="privacy"\r\n\r\nyes',b'name="terms"\r\n\r\nyes',b'name="policyVersion"\r\n\r\n2026-12-28',b'name="photo"; filename=',b'name="project"; filename="Test_Lamp.3mf"',b'name="design"']:assert part in body,part
   print('PASS request carries consent, design, photo and the 3MF project')
   href=await dialog.locator('[data-legal="privacy.html"]').get_attribute('href');assert href=='../privacy.html',href
   assert not errors,errors
   # German + phone
   ctx2=await browser.new_context(viewport={'width':390,'height':844},locale='de-DE');pg=await ctx2.new_page()
   await pg.goto(BASE+'studio/index.html?design=Heart',wait_until='domcontentloaded');await pg.locator('#tourSkip').click()
   await pg.locator('#priceButton').click();await expect(pg.locator('#orderForm')).to_be_visible()
   await expect(pg.get_by_text('Bitte beide Kästchen ankreuzen, um fortzufahren.')).to_be_visible()
   await expect(pg.get_by_text('Dieser Anfrage beigefügt')).to_be_visible();await expect(pg.locator('#orderPhotoRow')).to_be_hidden()
   assert await pg.evaluate("Math.max(...[...document.querySelectorAll('#quote *')].map(e=>e.getBoundingClientRect().right))")<=390
   await pg.locator('#consentBox').scroll_into_view_if_needed();await pg.screenshot(path='phone-de.png')
   print('PASS German phone layout')
   for name,h in [('privacy','Privacy policy'),('terms','Order terms'),('imprint','Imprint')]:
    await page.goto(BASE+name+'.html');await expect(page.get_by_role('heading',name=h,exact=True,level=1)).to_be_visible()
   await expect(page.get_by_text('kontakt@revo3dprint.com').first).to_be_visible()
   await page.locator('#lang').select_option('de');await expect(page.get_by_role('heading',name='Impressum',level=1)).to_be_visible()
   await page.goto(BASE+'index.html');await expect(page.get_by_role('link',name='Datenschutzerklärung',exact=True)).to_be_visible()
   print('PASS legal pages and footer links')
  except Exception:
   print(await page.locator('body').aria_snapshot());raise
  await page.goto(BASE+'studio/index.html?design=Heart',wait_until='domcontentloaded');await page.evaluate("localStorage.setItem('lumaLang','en')");await page.reload()
  await page.get_by_role('button',name='Skip tour').first.click()
  await page.locator('#picture').set_input_files(PHOTO);await page.wait_for_function("s.picture===7&&!!personal");await page.locator('#priceButton').click()
  await page.locator('#agreePrivacy').check();await page.locator('#orderForm').scroll_into_view_if_needed();await page.screenshot(path='desktop.png')
  await browser.close()
asyncio.run(main())
