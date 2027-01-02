import asyncio,json,sys
from playwright.async_api import async_playwright,expect
from pathlib import Path
BASE=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')+'/'
PHOTO=str(Path(__file__).parent/'fixtures/photo.png')
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  # Inspect the exact FormData without sending any request to the quote service.
  await page.add_init_script("""const realFetch=window.fetch;
    window.fetch=async (url,options)=>{
     if(!String(url).startsWith('https://orders.test/'))return realFetch(url,options);
     const data=options.body;
     window.submission=Object.fromEntries([...data].map(([key,v])=>[key,v instanceof Blob?{name:v.name,size:v.size}:v]));
     return Response.json({ok:true,reference:'LUMA-TEST0001'})
    }""")
  settings=json.loads((Path(__file__).parents[1]/"docs/settings.json").read_text());settings["orderEndpoint"]="https://orders.test/api/public/order-requests"
  await page.route("**/settings.json",lambda r:r.fulfill(json=settings))
  await page.goto(BASE+'studio/index.html?design=Heart',wait_until='domcontentloaded')
  await page.get_by_role('button',name='Skip tour').first.click()
  await page.locator('#picture').set_input_files(PHOTO);await page.wait_for_function("s.picture===7&&!!personal")
  await page.locator('#priceButton').click()
  dialog=page.locator('#quote');form=dialog.locator('#orderForm');await expect(form).to_be_visible()
  await expect(dialog.get_by_text('Best: your final design as a Bambu Studio project (.3mf). A print-ready file speeds up production.')).to_be_visible()
  await expect(dialog.get_by_text('Not sure? Send us your original photo and we prepare the design for you.')).to_be_visible()
  await expect(dialog.get_by_text('We always send you the final design to approve before we print.')).to_be_visible()
  await expect(form.get_by_text('Attached to this request')).to_be_visible()
  await expect(form.get_by_text('Your design settings')).to_be_visible()
  photo=form.locator('#orderPhoto');await expect(photo).to_be_visible();await expect(photo).not_to_be_checked();await photo.check()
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
  await form.locator('#orderProject').set_input_files({'name':'test.py','mimeType':'text/plain','buffer':b'fixture'})
  await expect(form.locator('#orderStatus')).to_have_text('Please choose a .3mf project file.')
  await form.locator('#orderProject').set_input_files({'name':'Test_Lamp.3mf','mimeType':'model/3mf','buffer':b'fixture'})
  await expect(form.locator('#orderProjectName')).to_contain_text('Test_Lamp.3mf');await expect(form.locator('#orderProjectRemove')).to_be_visible()
  await form.get_by_label('Your name',exact=True).fill('Automated check');await form.get_by_label('Email address',exact=True).fill('check@example.org')
  await send.click();await expect(dialog.locator('#orderDone')).to_be_visible(timeout=30000)
  body=await page.evaluate('window.submission')
  assert body['privacy']==body['terms']=='yes' and body['policyVersion']=='2026-12-28'
  assert body['photo']['size']==Path(PHOTO).stat().st_size
  assert body['project']['name']=='Test_Lamp.3mf' and 'data:image' not in body['design']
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
  await pg.locator('#consentBox').scroll_into_view_if_needed()
  print('PASS German phone layout')
  for name,h in [('privacy','Privacy policy'),('terms','Order terms'),('imprint','Imprint')]:
   await page.goto(BASE+name+'.html');await expect(page.get_by_role('heading',name=h,exact=True,level=1)).to_be_visible()
  await expect(page.get_by_text('kontakt@revo3dprint.com').first).to_be_visible()
  await page.locator('#lang').select_option('de');await expect(page.get_by_role('heading',name='Impressum',level=1)).to_be_visible()
  await page.goto(BASE+'index.html');await expect(page.get_by_role('link',name='Datenschutzerklärung',exact=True)).to_be_visible()
  print('PASS legal pages and footer links')
  await browser.close()
asyncio.run(main())
