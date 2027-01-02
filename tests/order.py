"""Order request browser checks: online form in the estimate dialog, failure fallback and the offline file.
Usage: python3 tests/order.py [studio url] [real endpoint]
Serve docs/ first (studio url defaults to http://localhost:8766/studio/). Without a real endpoint the request is
answered by the test; with one, the hidden field is filled so that the service stores the entry without emailing."""
import asyncio,json,sys
from pathlib import Path
from playwright.async_api import async_playwright,expect
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/studio/'
REAL=sys.argv[2] if len(sys.argv)>2 else ''
ROOT=Path(__file__).resolve().parents[1];PHOTO=ROOT/'tests'/'fixtures'/'photo.png'
ENDPOINT=REAL or 'https://orders.test/api/public/order-requests'
async def main():
 settings=json.loads((ROOT/'docs'/'settings.json').read_text());settings['orderEndpoint']=ENDPOINT
 async with async_playwright() as p:
  browser=await p.chromium.launch();posted=[];refs=[]
  async def fresh(query='',fail=False,locale='en-GB',w=1280,h=1800):
   ctx=await browser.new_context(viewport={'width':w,'height':h},locale=locale);page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   await page.route('**/settings.json',lambda r:r.fulfill(body=json.dumps(settings),content_type='application/json'))
   async def answer(route):
    if fail:return await route.abort()
    posted.append(route.request.post_data_buffer or b'')
    await route.fulfill(status=201,body=json.dumps({'ok':True,'reference':'LUMA-TEST0001'}),content_type='application/json',headers={'Access-Control-Allow-Origin':'*'})
   if fail or not REAL:await page.route(ENDPOINT,answer)
   await page.goto(URL+query,wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=False).first.click() if locale=='en-GB' else await page.locator('#tourSkip').click()
   return ctx,page,errors
  # 1 Photo art: validation, photo consent, sent with a reference
  ctx,page,errors=await fresh('?design=Heart')
  await page.locator('#picture').set_input_files(str(PHOTO));await page.wait_for_function("s.picture===7&&!!personal")
  await expect(page.locator('#priceButton')).to_be_visible();await page.locator('#priceButton').click()
  dialog=page.locator('#quote');form=dialog.locator('#orderForm');await expect(form).to_be_visible()
  await expect(dialog.locator('.attachments')).to_be_hidden();await expect(dialog.locator('#makeContact')).to_have_text('Or use an email draft ↗')
  send=form.get_by_role('button',name='Send order request',exact=True);await expect(send).to_be_disabled()
  await page.locator('#agreePrivacy').check();await page.locator('#agreeTerms').check();await send.click()
  await expect(form.locator('#orderStatus')).to_have_text('Please enter your name.')
  await form.get_by_label('Your name',exact=True).fill('Automated check');await form.get_by_label('Email address',exact=True).fill('nobody');await send.click()
  await expect(form.locator('#orderStatus')).to_have_text('Please enter a valid email address.')
  await form.get_by_label('Email address',exact=True).fill('check@example.org');await form.get_by_label('Message (optional)',exact=True).fill('Browser check')
  box=form.locator('#orderPhoto');await expect(box).to_be_visible();await expect(box).not_to_be_checked();await box.check()
  await page.evaluate("document.querySelector('#orderTrap').value='browser-check'")
  await send.click();done=dialog.locator('#orderDone');await expect(done).to_be_visible(timeout=60000);await expect(form).to_be_hidden()
  ref=await dialog.locator('#orderRef').inner_text();assert ref.startswith('LUMA-') and len(ref)==13,ref;refs.append(ref)
  if not REAL:
   body=posted[-1]  # the browser does not expose file bytes to the test, only the part
   assert b'name="designTitle"' in body and b'Heart' in body and b'name="design"' in body and b'lumaGallery' in body and b'name="photo"; filename=' in body,len(body)
   shown=(await dialog.locator('#grandTotal').inner_text()).replace('€','').strip()
   assert b'check@example.org' in body and ('name="estimateTotal"\r\n\r\n'+shown+'\r\n').encode() in body,shown
  assert not errors,errors;await ctx.close();print('PASS Photo art request: consent, name and email are required, the photo is attached, reference',ref)
  # 2 After unticking, no photo is sent (answered by the test)
  if not REAL:
   ctx,page,errors=await fresh('?design=Oval')
   await page.locator('#picture').set_input_files(str(PHOTO));await page.wait_for_function("s.picture===7&&!!personal")
   await page.locator('#priceButton').click();form=page.locator('#orderForm')
   await form.get_by_label('Your name',exact=True).fill('A');await form.get_by_label('Email address',exact=True).fill('a@example.org')
   await form.locator('#orderPhoto').uncheck();await page.locator('#agreePrivacy').check();await page.locator('#agreeTerms').check()
   await form.get_by_role('button',name='Send order request',exact=True).click();await expect(page.locator('#orderDone')).to_be_visible()
   assert b'name="photo"' not in posted[-1] and b'Oval' in posted[-1];assert not errors,errors;await ctx.close();print('PASS an unticked photo stays on the device')
  # 3 Simple DIY
  ctx,page,errors=await fresh('?design=orbit');ws=page.locator('#simpleWorkspace');await expect(ws.locator('#sceneWait')).to_be_hidden(timeout=120000)
  await expect(page.locator('#priceButton')).to_be_enabled();await page.locator('#priceButton').click();form=page.locator('#orderForm');await expect(form).to_be_visible()
  await expect(form.locator('#orderPhotoRow')).to_be_hidden()
  await form.get_by_label('Your name',exact=True).fill('Automated check');await form.get_by_label('Email address',exact=True).fill('check@example.org')
  await page.evaluate("document.querySelector('#orderTrap').value='browser-check'");await page.locator('#agreePrivacy').check();await page.locator('#agreeTerms').check()
  await form.get_by_role('button',name='Send order request',exact=True).click();await expect(page.locator('#orderDone')).to_be_visible(timeout=60000)
  ref=await page.locator('#orderRef').inner_text();refs.append(ref)
  if not REAL:assert b'Orbit' in posted[-1] and b'"luma"' in posted[-1]
  assert not errors,errors;await ctx.close();print('PASS Simple DIY request sent, reference',ref)
  # 4 Failure keeps the form and points to the email draft; French on a phone
  ctx,page,errors=await fresh('?design=Heart',fail=True,locale='fr-FR',w=390,h=844)
  await page.locator('#priceButton').click();form=page.locator('#orderForm');await expect(form.get_by_role('heading',name='Envoyez votre demande de commande')).to_be_visible()
  await form.get_by_label('Votre nom',exact=True).fill('A');await form.get_by_label('Adresse e-mail',exact=True).fill('a@example.org')
  await page.locator('#agreePrivacy').check();await page.locator('#agreeTerms').check()
  await form.get_by_role('button',name='Envoyer la demande de commande',exact=True).click()
  await expect(form.locator('#orderStatus')).to_contain_text('Nous n’avons pas pu envoyer la demande');await expect(form).to_be_visible()
  link=page.locator('#makeContact');await expect(link).to_be_visible();assert (await link.get_attribute('href')).startswith('mailto:')
  assert await page.evaluate("document.documentElement.scrollWidth")<=390
  await ctx.close();print('PASS a failed send keeps the form, explains it in French and leaves the email draft')
  # 5 Offline file: email draft only
  ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB');page=await ctx.new_page()
  await page.goto((ROOT/'Luma_Studio.html').as_uri()+'?design=Heart',wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click()
  await page.locator('#priceButton').click();await expect(page.locator('#quote')).to_be_visible()
  await expect(page.locator('#orderForm')).to_be_hidden();await expect(page.locator('#makeContact')).to_have_text('Request a quote by email ↗');await expect(page.locator('#quote .attachments')).to_be_visible()
  link=page.locator('#makeContact');assert await link.get_attribute('href') is None
  await page.locator('#agreePrivacy').check();await page.locator('#agreeTerms').check();assert (await link.get_attribute('href')).startswith('mailto:')
  await ctx.close();print('PASS the offline file keeps the email draft and shows no online form')
  await browser.close();print('REFERENCES',' '.join(refs))
asyncio.run(main())
