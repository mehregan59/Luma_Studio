"""Browser check for the folding fan and the shared download flow.
Simple DIY has the only fan: frameless, 10 to 15 blades, four blade tips, its own pin, cap, clip and stand.
The same export centre, file list and "Download everything" serve the fan, Simple DIY lamps, Lamps and Photo art;
the complete download reopens to exactly the same design with its photos. Reset keeps the photos.
Usage: python3 tests/fan.py [studio URL]"""
import asyncio,io,json,os,sys,tempfile,zipfile
from pathlib import Path
from urllib.parse import urlsplit
from playwright.async_api import async_playwright,expect
from PIL import Image
ROOT=Path(tempfile.mkdtemp(prefix='luma-fan-'));WIDE=ROOT/'wide.png';TALL=ROOT/'tall.png';TINY=ROOT/'tiny.png'
Image.linear_gradient('L').resize((1600,900)).convert('RGB').save(WIDE)
Image.new('RGB',(900,1200),(180,120,60)).save(TALL);Image.new('RGB',(90,60),(90,90,90)).save(TINY)
BASE=(sys.argv[1] if len(sys.argv)>1 else os.environ.get('LUMA_STUDIO_URL','http://localhost:8080/development/studio/')).rstrip('/')+'/'
URL=BASE+'index.html';ORIGIN=urlsplit(URL)[:2]
expect.set_options(timeout=20000)
async def start(browser,w,h,lang=None,query=''):
 context=await browser.new_context(viewport={'width':w,'height':h},accept_downloads=True);errors=[]
 if lang:await context.add_init_script("if(location.origin==="+repr('://'.join(ORIGIN))+")localStorage.setItem('lumaLang',"+repr(lang)+")")
 def attach(page):
  page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR:',e)))
  page.on('response',lambda r:(errors.append(f'HTTP {r.status} {r.url}'),print('HTTP ERROR',r.status,r.url)) if r.status>=400 and urlsplit(r.url)[:2]==ORIGIN and not r.url.endswith('/favicon.ico') else None)
 context.on('page',attach);page=await context.new_page();await page.goto(URL+query,wait_until='domcontentloaded')
 return context,page,errors
async def saved(page,got,name):
 d=await got.value;path=ROOT/name;await d.save_as(path);return d.suggested_filename,path
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  context,page,errors=await start(browser,1280,1800)
  try:
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   # 1. Only one fan: not in Photo art, a tile in Simple DIY.
   await page.get_by_role('button',name='Photo art',exact=True).click()
   await expect(page.locator('#options button[data-design="26"]')).to_have_count(0)
   await page.get_by_role('button',name='Simple DIY',exact=True).click()
   ws=page.locator('#simpleWorkspace');panel=ws.locator('#panel');tabs=ws.locator('#tabs')
   await page.locator('#diyFamilies button[data-family="4"]').click()
   await expect(ws.locator('#family')).to_have_text('Fan  ·  Rounded');await expect(ws.locator('#eyebrow')).to_contain_text('FOLDING FAN')
   await expect(ws.locator('#status')).to_contain_text('Fan parts ready')
   await expect(panel).to_contain_text('None · frameless')
   print('check: one fan, in Simple DIY, frameless')
   # 2. 10 to 15 blades, 120 to 160 degrees, four tips.
   blades=panel.locator('#fanBlades');await blades.fill('15');await blades.press('Tab');await expect(ws.locator('#metric')).to_contain_text('15 blades')
   blades=panel.locator('#fanBlades');await blades.fill('30');await blades.press('Tab');await expect(panel.locator('#fanBlades')).to_have_value('15')
   blades=panel.locator('#fanBlades');await blades.fill('4');await blades.press('Tab');await expect(panel.locator('#fanBlades')).to_have_value('10');await expect(ws.locator('#metric')).to_contain_text('10 blades')
   angle=panel.locator('#fanAngle');await angle.fill('200');await angle.press('Tab');await expect(panel.locator('#fanAngle')).to_have_value('160')
   angle=panel.locator('#fanAngle');await angle.fill('90');await angle.press('Tab');await expect(panel.locator('#fanAngle')).to_have_value('120')
   for tip in ['Flat','Lotus','Pointed','Rounded']:
    await panel.get_by_role('button',name=tip,exact=True).click();await expect(ws.locator('#family')).to_have_text('Fan  ·  '+tip)
   blades=panel.locator('#fanBlades');await blades.fill('12');await blades.press('Tab')
   print('check: blade count clamps to 10–15, opening to 120–160°, four blade tips')
   # 3. Frame tab has no frame; stand can be removed; lighting has no USB settings.
   await tabs.get_by_role('button',name='Frame',exact=True).click();await expect(panel).to_contain_text('The fan has no frame.');await expect(panel.get_by_role('button',name='Frameless',exact=True)).to_have_count(0)
   await tabs.get_by_role('button',name='Stand',exact=True).click();await expect(panel).to_contain_text('two slotted arms')
   await panel.get_by_role('button',name='No stand',exact=True).click();await expect(panel).to_contain_text('No stand: lean the open fan safely')
   await panel.get_by_role('button',name='Fan stand',exact=True).click()
   await tabs.get_by_role('button',name='Lighting',exact=True).click();await expect(panel).to_contain_text('no built-in light')
   glow=panel.get_by_role('group',name='Light preview',exact=True);await glow.get_by_role('button',name='Warm white',exact=True).click()
   await expect(panel.get_by_role('group',name='Light preview',exact=True).get_by_role('button',name='Warm white',exact=True)).to_have_attribute('aria-pressed','true')
   await panel.get_by_role('group',name='Light preview',exact=True).get_by_role('button',name='Off',exact=True).click();await expect(ws.locator('#light')).to_have_attribute('aria-pressed','false')
   await panel.get_by_role('group',name='Light preview',exact=True).get_by_role('button',name='Daylight',exact=True).click();await expect(ws.locator('#light')).to_have_attribute('aria-pressed','true')
   print('check: no frame, stand or no stand, light preview daylight / warm white / off')
   # 4. Photos: two photos, low-resolution warning, per-photo reset, reset keeps photos.
   await tabs.get_by_role('button',name='Picture',exact=True).click()
   await ws.locator('#photo').set_input_files([str(WIDE),str(TINY)])
   await expect(panel.get_by_role('button',name='Photo 2',exact=True)).to_be_visible()
   await expect(panel.locator('[data-low-resolution]')).to_contain_text('Photo 2 has too few pixels for this size and may print soft.')
   await panel.get_by_role('button',name='Photo 1',exact=True).click()
   await page.evaluate("()=>{const r=document.querySelector('#simpleWorkspace').shadowRoot,i=r.getElementById('brightness');i.value='0.2';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}")
   assert await page.evaluate("lumaDIY().state().p.photoEdits[0].brightness")==.2
   await panel.get_by_role('button',name='Photo 2',exact=True).click()
   await page.evaluate("()=>{const r=document.querySelector('#simpleWorkspace').shadowRoot,i=r.getElementById('gamma');i.value='1.6';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))}")
   await panel.get_by_role('button',name='Reset this photo',exact=True).click()
   edits=await page.evaluate("lumaDIY().state().p.photoEdits");assert edits[1]['gamma']==1 and edits[0]['brightness']==.2,edits
   assert len(await page.evaluate("lumaDIY().photos()"))==2
   print('check: low-resolution warning names the small photo; Reset this photo leaves the other photo alone')
   await tabs.get_by_role('button',name='Shape',exact=True).click()
   blades=panel.locator('#fanBlades');await blades.fill('14');await blades.press('Tab');await expect(ws.locator('#metric')).to_contain_text('14 blades')
   await page.get_by_role('button',name='Reset design',exact=True).click()
   await expect(ws.locator('#metric')).to_contain_text('12 blades');await expect(ws.locator('#family')).to_contain_text('Fan')
   assert len(await page.evaluate("lumaDIY().photos()"))==2
   print('check: Reset design puts the settings back and keeps both photos')
   # The photos also stay when trying another shape and coming back.
   await page.locator('#diyFamilies button[data-family="0"]').click();await expect(ws.locator('#family')).to_contain_text('Halo')
   assert len(await page.evaluate("lumaDIY().photos()"))==2
   await page.locator('#diyFamilies button[data-family="4"]').click();await expect(ws.locator('#family')).to_contain_text('Fan')
   # Keep only the wide photo for the downloads.
   await tabs.get_by_role('button',name='Picture',exact=True).click();await panel.get_by_role('button',name='Clear photos and start again',exact=True).click()
   await ws.locator('#photo').set_input_files(str(WIDE));await expect(panel.get_by_role('button',name='Photo 1',exact=True)).to_be_visible();await expect(panel.locator('[data-low-resolution]')).to_have_count(0)
   await panel.get_by_role('button',name='Lotus',exact=True).click() if False else None
   # 5. One export flow: the slicer choice decides the file; the list shows what is inside.
   await tabs.get_by_role('button',name='Print',exact=True).click()
   centre=panel.locator('.exportCentre');await centre.get_by_role('button',name='Bambu Studio',exact=True).click()
   files=panel.locator('[data-file-list]');await expect(files).to_contain_text('Blades');await expect(files).to_contain_text('12 · numbered');await expect(files).to_contain_text('Pin, cap and clip');await expect(files).to_contain_text('One ready 3MF project')
   await expect(panel.get_by_role('button',name='Download everything',exact=True)).to_be_visible()
   for label in await panel.locator('button[data-dl]').all_inner_texts():assert 'STL' not in label,label
   async with page.expect_download(timeout=240000) as got:await panel.get_by_role('button',name='Fan kit 3MF ↓',exact=True).click()
   name,path=await saved(page,got,'kit.3mf');assert name=='Fan_Kit.3mf',name
   with zipfile.ZipFile(path) as z:
    config=z.read('Metadata/model_settings.config').decode();model=z.read('3D/3dmodel.model').decode()
   for plate in ['Fan blades 1 to ','Fan pin, cap and clip','Fan stand']:assert plate in config,plate
   assert 'BambuStudio' in model
   await expect(ws.locator('#task')).to_contain_text('Download ready')
   async with page.expect_download(timeout=240000) as got:await panel.get_by_role('button',name='Fit test 3MF ↓',exact=True).click()
   name,path=await saved(page,got,'test.3mf');assert name=='Fan_Fit_Test.3mf',name
   with zipfile.ZipFile(path) as z:config=z.read('Metadata/model_settings.config').decode()
   assert 'Fan test blades 1 and 2' in config and 'Fan test pin and cap' in config
   await panel.locator('.exportCentre').get_by_role('button',name='OrcaSlicer',exact=True).click()
   async with page.expect_download(timeout=240000) as got:await panel.get_by_role('button',name='Fan kit 3MF ↓',exact=True).click()
   name,path=await saved(page,got,'orca.3mf');assert name=='Fan_Kit_OrcaSlicer.3mf',name
   await panel.locator('.exportCentre').get_by_role('button',name='Other slicer',exact=True).click()
   await expect(panel.locator('[data-file-list]')).to_contain_text('ZIP with one STL per plate and the build notes')
   for label in await panel.locator('button[data-dl]').all_inner_texts():assert '3MF' not in label,label
   async with page.expect_download(timeout=240000) as got:await panel.get_by_role('button',name='Fan STL kit + notes (ZIP) ↓',exact=True).click()
   name,path=await saved(page,got,'stl.zip');assert name=='Fan_STLs.zip',name
   with zipfile.ZipFile(path) as z:names=z.namelist();notes=z.read('Build_notes.txt').decode()
   assert 'Fan_stand.stl' in names and 'Fan_pin_cap_and_clip.stl' in names and any(n.startswith('Fan_blades_1_to_') for n in names),names
   assert '12 separate blades' in notes and 'Press the cap onto the split end of the pin until it snaps.' in notes
   print('check: fan downloads follow the slicer (Bambu 3MF, OrcaSlicer 3MF, STL ZIP with notes) and the fit test is a project too')
   # 6. Download everything holds print files, the design with every setting, and the photos; it reopens identically.
   await panel.locator('.exportCentre').get_by_role('button',name='Bambu Studio',exact=True).click()
   await tabs.get_by_role('button',name='Shape',exact=True).click();await panel.get_by_role('button',name='Lotus',exact=True).click()
   blades=panel.locator('#fanBlades');await blades.fill('11');await blades.press('Tab');await expect(ws.locator('#metric')).to_contain_text('11 blades')
   await tabs.get_by_role('button',name='Print',exact=True).click()
   before=json.loads(await page.evaluate("lumaDIY().saved()"))
   async with page.expect_download(timeout=300000) as got:await panel.get_by_role('button',name='Download everything',exact=True).click()
   name,path=await saved(page,got,'everything.zip');assert name=='Luma_Fan_Everything.zip',name
   with zipfile.ZipFile(path) as z:
    names=z.namelist();design=z.read('Design/Luma_Fan_Design.json');photo=z.read('Photos/Photo_1.png');readme=z.read('Read_me.txt').decode()
   assert 'Print files/Fan_Kit.3mf' in names and 'Read_me.txt' in names,names
   assert photo==WIDE.read_bytes(),'the original photo must be in the ZIP unchanged'
   assert 'Personal, non-commercial use only.' in readme and 'Mehregan Ebrahimi' in readme
   (ROOT/'design.json').write_bytes(design)
   print('check: complete fan download has the project, the design file, the original photo and the read-me')
  except Exception:
   print('FAILED at',page.url);print((await page.locator('body').aria_snapshot())[:6000]);await page.screenshot(path=str(ROOT/'failure.png'));raise
  assert not errors,errors
  await context.close()
  # Reopen the design file from the ZIP in a fresh browser: same settings, same photo.
  context,page,errors=await start(browser,1280,1800)
  try:
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   await page.locator('body > input#project').set_input_files(str(ROOT/'design.json'))
   ws=page.locator('#simpleWorkspace');await expect(ws.locator('#family')).to_have_text('Fan  ·  Lotus');await expect(ws.locator('#metric')).to_contain_text('11 blades')
   after=json.loads(await page.evaluate("lumaDIY().saved()"))
   assert after['settings']==before['settings'],[(k,before['settings'][k],after['settings'].get(k)) for k in before['settings'] if before['settings'][k]!=after['settings'].get(k)]
   assert after['photos']==before['photos'] and len(after['photos'])==1
   print('check: the design file from the ZIP reopens with exactly the same settings and photo')
   # 7. Lamps and Photo art use the same flow: file list, Download everything, and a reopenable design.
   await page.get_by_role('button',name='Photo art',exact=True).click();await page.locator('#options button[data-design="11"]').click()
   await page.locator('body > input#picture').set_input_files(str(TALL));await page.wait_for_function("s.picture===7&&!!personal")
   tabs=page.get_by_role('group',name='Controls',exact=True);panel=page.locator('#controls')
   await tabs.get_by_role('button',name='Picture',exact=True).click()
   await expect(panel).to_contain_text('Image tones');await expect(panel.get_by_role('button',name='Invert tones',exact=True)).to_be_visible();await expect(panel.get_by_role('button',name='Reset this photo',exact=True)).to_be_visible()
   await page.evaluate("()=>{for(const [k,v] of [['tone','0.15'],['gamma','1.4']]){const i=document.querySelector('#controls [data-param=\"'+k+'\"]');i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}))}}")
   await panel.get_by_role('button',name='Invert tones',exact=True).click()
   state=await page.evaluate("({tone:s.tone,gamma:s.gamma,invert:s.invert})");assert state=={'tone':.15,'gamma':1.4,'invert':True},state
   await tabs.get_by_role('button',name='Print',exact=True).click()
   await panel.locator('.exportCentre').get_by_role('button',name='Bambu Studio',exact=True).click()
   await expect(panel.locator('[data-file-list]')).to_contain_text('Picture');await expect(panel.locator('[data-file-list]')).to_contain_text('Stand');await expect(panel.locator('[data-file-list]')).to_contain_text('One ready 3MF project, one plate per part')
   shape=json.loads(await page.evaluate("galleryJSON(true)"))
   async with page.expect_download(timeout=300000) as got:await panel.get_by_role('button',name='Download everything',exact=True).click()
   name,path=await saved(page,got,'heart.zip');assert name=='Luma_Heart_Everything.zip',name
   with zipfile.ZipFile(path) as z:
    names=z.namelist();design=z.read('Design/Luma_Heart_Design.json');first=z.read('Photos/Photo_1.png');second=z.read('Photos/Photo_2.png')
   assert 'Print files/Luma_Heart.3mf' in names and 'Read_me.txt' in names,names
   # The fan's photo came along from Simple DIY; the new one was added to it. Both originals are in the ZIP.
   assert first==WIDE.read_bytes() and second==TALL.read_bytes();(ROOT/'heart.json').write_bytes(design)
   await panel.locator('.exportCentre').get_by_role('button',name='Other slicer',exact=True).click()
   async with page.expect_download(timeout=300000) as got:await panel.get_by_role('button',name='Download everything',exact=True).click()
   name,path=await saved(page,got,'heart-stl.zip')
   with zipfile.ZipFile(path) as z:names=z.namelist()
   assert 'Print files/Luma_Heart_Picture.stl' in names and 'Print files/Luma_Heart_Stand.stl' in names and not any(n.endswith('.3mf') for n in names),names
   print('check: Photo art complete download follows the slicer and holds design and photo')
   await page.reload(wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click()
   await page.locator('body > input#project').set_input_files(str(ROOT/'heart.json'));await page.wait_for_function("s.i===11&&s.picture===7&&!!personal")
   again=json.loads(await page.evaluate("galleryJSON(true)"))
   assert again['shape']==shape['shape'],[(k,shape['shape'][k],again['shape'].get(k)) for k in shape['shape'] if shape['shape'][k]!=again['shape'].get(k)]
   assert again['photoFiles']==shape['photoFiles'] and len(again['photoFiles'])==2
   print('check: the Photo art design from the ZIP reopens with the same settings, tones and photo')
   # 8. Old links and saved designs of the flat fan open the folding fan.
   await page.evaluate("()=>{const f=new File([JSON.stringify({lumaGallery:8,shape:start(26)})],'old.json',{type:'application/json'}),d=new DataTransfer();d.items.add(f);const i=document.querySelector('body > input#project');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))}")
   await expect(page.locator('#simpleWorkspace #family')).to_contain_text('Fan');await expect(page.get_by_text('The fan now lives in Simple DIY as a folding fan with separate blades.',exact=True)).to_be_visible()
  except Exception:
   print('FAILED at',page.url);print((await page.locator('body').aria_snapshot())[:6000]);await page.screenshot(path=str(ROOT/'failure.png'));raise
  assert not errors,errors
  await context.close()
  context,page,errors=await start(browser,1280,1800,query='?design=fan')
  await expect(page.locator('#simpleWorkspace #family')).to_contain_text('Fan');assert not errors,errors;await context.close()
  print('check: a saved flat-fan design and the ?design=fan link open the folding fan')
  # 9. Phone and tablet: the fan and its panels fit the screen.
  for name,w,h in [('tablet',820,1180),('phone',390,844)]:
   context,page,errors=await start(browser,w,h)
   await page.get_by_role('button',name='Skip tour',exact=True).click()
   await page.get_by_role('button',name='Simple DIY',exact=True).click();await page.locator('#diyFamilies button[data-family="4"]').click()
   ws=page.locator('#simpleWorkspace');await expect(ws.locator('#family')).to_contain_text('Fan')
   for tab in ['Shape','Picture','Frame','Stand','Lighting','Print']:
    await ws.locator('#tabs').get_by_role('button',name=tab,exact=True).click()
    over=await page.evaluate('document.scrollingElement.scrollWidth-innerWidth');assert over<=0,(name,tab,over)
    wide=await page.evaluate("()=>{const r=document.querySelector('#simpleWorkspace').shadowRoot,p=r.getElementById('panel');return [...p.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>e.tagName+'.'+e.className).slice(0,5)}");assert not wide,(name,tab,wide)
   await ws.locator('#scene').screenshot(path=str(ROOT/(name+'.png')));assert not errors,errors;await context.close();print('check:',name,'shows the fan and all six panels without sideways overflow',ROOT/(name+'.png'))
  await browser.close()
 print('PASS folding fan, shared export flow, complete download and reopening')
asyncio.run(main())
