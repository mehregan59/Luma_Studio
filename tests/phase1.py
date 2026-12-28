"""Phase 1 browser checks: appearance switch, step buttons and the design kept on this device.
Usage: python3 tests/phase1.py [url]  (serve docs/ first, for example python3 -m http.server 8766 --directory docs)"""
import asyncio,json,sys
from pathlib import Path
from playwright.async_api import async_playwright,expect
URL=sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766/studio/'
PHOTO=Path(__file__).parent/'fixtures'/'photo.png'
PHOTO_B=Path(__file__).parent/'fixtures'/'photo-b.png'
async def start(page,skip=True):
 await page.goto(URL,wait_until='domcontentloaded')
 if skip:await page.get_by_role('button',name='Skip tour',exact=True).click()
async def draft(page):
 return await page.evaluate("JSON.parse(localStorage.getItem('lumaDraft')||'null')")
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch()
  async def fresh(**kw):
   ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB',**kw);page=await ctx.new_page();errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)));return ctx,page,errors
  # 1 Appearance
  ctx,page,errors=await fresh(color_scheme='dark');await start(page)
  html=page.locator('html');resume=page.get_by_role('region',name='Saved design',exact=True)
  await expect(html).to_have_attribute('data-theme','dark');await expect(resume).to_be_hidden()
  await page.get_by_role('button',name='Light mode',exact=True).click();await expect(html).to_have_attribute('data-theme','light')
  await start(page);await expect(html).to_have_attribute('data-theme','light')
  await page.get_by_role('button',name='Dark mode',exact=True).click();await expect(html).to_have_attribute('data-theme','dark')
  bg=await page.evaluate("getComputedStyle(document.body).backgroundColor");assert bg not in('rgb(244, 246, 243)','rgba(0, 0, 0, 0)'),bg
  card=await page.evaluate("getComputedStyle(document.querySelector('aside')).backgroundColor");r,g,b=[int(v) for v in card[4:-1].split(',')[:3]];assert max(r,g,b)<70,card
  assert not errors,errors;await ctx.close();print('PASS dark and light appearance follow the device, switch on demand and are remembered')
  # 2 Steps in Lamps and Photo art
  ctx,page,errors=await fresh(color_scheme='light');await start(page)
  await expect(html:=page.locator('html')).to_have_attribute('data-theme','light')
  tabs=page.get_by_role('group',name='Controls',exact=True);steps=page.get_by_role('navigation',name='Steps',exact=True)
  await expect(steps.get_by_text('Step 1 of 6',exact=True)).to_be_visible();await expect(steps.get_by_role('button')).to_have_count(1)
  for i,name in enumerate(['Picture','Frame','Stand','Lighting','Print']):
   await steps.get_by_role('button',name='Next: '+name,exact=True).click()
   await expect(tabs.get_by_role('button',name=name,exact=True)).to_have_attribute('aria-pressed','true')
   await expect(steps.get_by_text(f'Step {i+2} of 6',exact=True)).to_be_visible()
  await expect(steps.get_by_role('button',name='Next',exact=False)).to_have_count(0)
  await steps.get_by_role('button',name='Previous: Lighting',exact=True).click()
  await expect(tabs.get_by_role('button',name='Lighting',exact=True)).to_have_attribute('aria-pressed','true')
  print('PASS Lamps step buttons walk Shape to Print and back')
  # 3 Autosave of a lamp
  await page.locator('footer').click();await page.wait_for_function("new Promise(r=>setTimeout(()=>r(true),1300))")
  assert await draft(page) is None,'browsing sections alone must not create a kept design'
  await page.get_by_role('button',name='Lamps',exact=True).click();await page.get_by_role('button',name='Shape',exact=True).click()
  await page.locator('#options').get_by_role('button',name='Aura',exact=False).first.click()
  width=page.get_by_role('slider',name='Width',exact=False).first;await width.focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight')
  saved=await page.evaluate("s.w");name=await page.evaluate("gallery[s.i][0]")
  await page.wait_for_function("(w)=>{const d=JSON.parse(localStorage.getItem('lumaDraft')||'null');return d&&JSON.parse(d.json).shape.w===w}",arg=saved)
  await start(page);resume=page.get_by_role('region',name='Saved design',exact=True)
  await expect(resume).to_be_visible();await expect(resume).to_contain_text(name)
  assert await page.evaluate("s.w")!=saved or await page.evaluate("gallery[s.i][0]")!=name
  await resume.get_by_role('button',name='Continue',exact=True).click();await expect(resume).to_be_hidden()
  await page.wait_for_function("([w,n])=>s.w===w&&gallery[s.i][0]===n",arg=[saved,name])
  print('PASS a changed lamp is kept on the device and Continue restores',name,saved,'mm')
  # 4 Start new forgets it
  await start(page);await expect(resume).to_be_visible();await resume.get_by_role('button',name='Start new',exact=True).click()
  await expect(resume).to_be_hidden();assert await draft(page) is None
  await start(page);await expect(resume).to_be_hidden();print('PASS Start new forgets the kept design')
  # 5 Photo art with an uploaded photo
  await page.get_by_role('button',name='Photo art',exact=True).click();await page.locator('#options').get_by_role('button',name='Heart',exact=False).first.click()
  await page.locator('#picture').set_input_files(str(PHOTO));await page.wait_for_function("s.picture===7&&!!personal")
  await page.get_by_role('button',name='Stand',exact=True).click()
  await page.wait_for_function("()=>{const d=JSON.parse(localStorage.getItem('lumaDraft')||'null');return d&&d.photo&&JSON.parse(d.json).shape.picture===7}")
  await start(page);await resume.get_by_role('button',name='Continue',exact=True).click()
  await page.wait_for_function("s.picture===7&&!!personal&&!needsPhoto&&gallery[s.i][0]==='Heart'")
  print('PASS an uploaded Photo art picture returns with the design')
  # 5b Two designs with different photos: the kept photo belongs to the design shown last
  options=page.locator('#options')
  await options.get_by_role('button',name='Oval',exact=False).first.click();await page.wait_for_function("gallery[s.i][0]==='Oval'")
  await page.locator('#picture').set_input_files(str(PHOTO_B));await page.wait_for_function("s.picture===7&&!!personal&&personal.width===280")
  await options.get_by_role('button',name='Heart',exact=False).first.click();await page.wait_for_function("gallery[s.i][0]==='Heart'&&!!personal&&personal.width===320")
  await page.get_by_role('button',name='Frame',exact=True).click()
  await page.wait_for_function("()=>{const d=JSON.parse(localStorage.getItem('lumaDraft')||'null');return d&&d.photo&&d.title.startsWith('Heart')}")
  await page.wait_for_function("new Promise(r=>setTimeout(()=>r(true),400))")
  await start(page);await resume.get_by_role('button',name='Continue',exact=True).click()
  await page.wait_for_function("s.picture===7&&!!personal&&!needsPhoto&&gallery[s.i][0]==='Heart'")
  size=await page.evaluate("[personal.width,personal.height]");assert size==[320,240],size
  print('PASS with photos on two designs, Continue restores the photo of the design shown last')
  assert not errors,errors;await ctx.close()
  # 6 Simple DIY: steps, autosave with photo
  ctx,page,errors=await fresh(color_scheme='light');await start(page)
  await page.get_by_role('button',name='Simple DIY',exact=True).click();ws=page.locator('#simpleWorkspace')
  steps=ws.get_by_role('navigation',name='Steps',exact=True);await expect(steps.get_by_text('Step 1 of 6',exact=True)).to_be_visible()
  await steps.get_by_role('button',name='Next: Picture',exact=True).click()
  await expect(ws.locator('#tabs').get_by_role('button',name='Picture',exact=True)).to_have_attribute('aria-pressed','true')
  await ws.locator('#photo').set_input_files(str(PHOTO))
  await steps.get_by_role('button',name='Previous: Shape',exact=True).click()
  w=ws.get_by_label('Width',exact=False).first;await w.fill('121');await w.press('Tab')
  await page.wait_for_function("()=>{const d=JSON.parse(localStorage.getItem('lumaDraft')||'null');return d&&d.kind==='diy'&&d.photo&&JSON.parse(d.json).settings.w===121}",timeout=30000)
  await start(page);resume=page.get_by_role('region',name='Saved design',exact=True);await expect(resume).to_contain_text('Simple DIY')
  await resume.get_by_role('button',name='Continue',exact=True).click()
  await page.wait_for_function("document.documentElement.classList.contains('simple')&&lumaDIY().state().p.w===121&&lumaDIY().photo().startsWith('data:image')",timeout=30000)
  assert not errors,errors;await ctx.close();print('PASS Simple DIY steps work and its size and uploaded photo return after reopening')
  # 7 Phone and translation
  ctx=await browser.new_context(viewport={'width':390,'height':844},locale='fr-FR',color_scheme='dark');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.add_init_script("if(!localStorage.getItem('lumaDraft'))localStorage.setItem('lumaDraft',JSON.stringify({v:1,kind:'gallery',title:'Dune · 244 × 132 mm',photo:false,json:'{}',at:1}))")
  await page.goto(URL,wait_until='domcontentloaded');await page.get_by_role('button',name='Passer la visite',exact=False).click()
  resume=page.locator('#resume');await expect(resume).to_be_visible();await expect(resume.get_by_role('button',name='Continuer',exact=True)).to_be_visible()
  box=await resume.bounding_box();assert box['x']>=0 and box['x']+box['width']<=390,box
  await expect(page.get_by_role('button',name='Suivant : Image',exact=True)).to_be_visible()
  assert await page.evaluate("document.documentElement.scrollWidth<=innerWidth"),'page overflows on phone'
  assert not errors,errors;await ctx.close();print('PASS phone layout: prompt and step buttons fit and are translated')
  await browser.close()
asyncio.run(main())
