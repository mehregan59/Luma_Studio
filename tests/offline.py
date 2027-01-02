"""Installable and offline checks: manifest, icons and the studio opening without a connection after one visit.
Usage: python3 tests/offline.py [site url]  (serve docs/ first)"""
import asyncio,json,sys
from pathlib import Path
from playwright.async_api import async_playwright,expect
URL=(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')+'/'
ROOT=Path(__file__).resolve().parents[1]
async def main():
 manifest=json.loads((ROOT/'docs/manifest.webmanifest').read_text())
 assert manifest['start_url']=='./studio/' and manifest['display']=='standalone'
 for icon in manifest['icons']:assert (ROOT/'docs'/icon['src']).stat().st_size>500,icon
 assert {i['sizes'] for i in manifest['icons']}>={'192x192','512x512'} and any(i.get('purpose')=='maskable' for i in manifest['icons'])
 print('PASS manifest names the studio as start page with 192 px, 512 px and maskable icons')
 async with async_playwright() as p:
  browser=await p.chromium.launch();ctx=await browser.new_context(viewport={'width':1280,'height':1800},locale='en-GB');page=await ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  await page.goto(URL);await expect(page.get_by_role('heading',level=1)).to_be_visible()
  assert await page.evaluate("document.querySelector('link[rel=manifest]').href.endsWith('manifest.webmanifest')")
  await page.evaluate("navigator.serviceWorker.ready.then(()=>new Promise(ok=>{const t=()=>navigator.serviceWorker.controller?ok():setTimeout(t,50);t()}))")
  await page.wait_for_function("caches.keys().then(async k=>{for(const n of k){const c=await caches.open(n);if(await c.match(new URL('studio/',location.href).href))return true}return false})",timeout=60000)
  await ctx.set_offline(True)
  await page.goto(URL+'studio/?design=Heart',wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click()
  await expect(page.locator('#name')).to_have_text('Heart');await expect(page.locator('#boot')).to_be_hidden()
  await page.goto(URL);await expect(page.get_by_role('heading',level=1)).to_have_text('Your photo, glowing in a lamp you designed.')
  images=await page.evaluate('''async () => Promise.all(Array.from(document.images,async img=>{
    img.loading='eager'
    await img.decode()
    return [new URL(img.src).searchParams.has('v'),img.naturalWidth,img.naturalHeight]
  }))''')
  assert len(images)>=9 and images[0]==[True,1600,1000] and all(i==[True,640,640] for i in images[1:]),images
  print('PASS versioned Studio image and all design cards load offline')
  await ctx.set_offline(False);assert not errors,errors
  print('PASS after one visit the landing page and the studio open without a connection')
  await browser.close()
asyncio.run(main())
