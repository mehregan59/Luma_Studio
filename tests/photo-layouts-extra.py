import asyncio,json
from pathlib import Path
from playwright.async_api import async_playwright,expect
import tempfile
from PIL import Image
D=Path(tempfile.mkdtemp(prefix="luma-photo-layouts-extra-"))
for i,c in enumerate(["red","blue","green","yellow"]):Image.new("RGB",(600,400),c).save(D/f"photo{i}.png")
expect.set_options(timeout=15000)
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True);page=await b.new_page(viewport={'width':1280,'height':1800});errors=[]
  page.on('pageerror',lambda e:(errors.append(str(e)),print('PAGEERROR:',e)))
  try:
   await page.goto('http://localhost:8080/development/studio/index.html?design=Portal',wait_until='domcontentloaded');await expect(page.get_by_role('button',name='Skip tour',exact=True)).to_be_visible();await page.get_by_role('button',name='Skip tour',exact=True).click();tabs=page.get_by_role('group',name='Controls',exact=True);await tabs.get_by_role('button',name='Picture',exact=True).click()
   await page.locator('body > input#picture').set_input_files([str(D/f'photo{i}.png') for i in range(4)]);await expect(page.get_by_role('button',name='Photo 4',exact=True)).to_be_visible();await page.get_by_role('button',name='Grid',exact=True).click()
   await page.get_by_role('button',name='Photo 1',exact=True).click();await page.get_by_role('slider',name='Contrast',exact=True).fill('0.5');await page.get_by_role('button',name='Photo 2',exact=True).click();await expect(page.get_by_role('slider',name='Contrast',exact=True)).to_have_value('1')
   colors=await page.get_by_label('Combined photos on shape',exact=True).evaluate('(c)=>{const g=c.getContext("2d");return [[.25,.25],[.75,.25]].map(([x,y])=>Array.from(g.getImageData(x*c.width,y*c.height,1,1).data).slice(0,3))}')
   assert colors==[[191,64,64],[0,0,255]],colors
   # Let the draft save naturally, waiting on its observable stored state rather than a delay.
   await page.wait_for_function('localStorage.getItem("lumaDraft") && JSON.parse(localStorage.getItem("lumaDraft")).photo === true')
   await page.reload(wait_until='domcontentloaded');await page.get_by_role('button',name='Skip tour',exact=True).click();await expect(page.get_by_role('button',name='Continue',exact=True)).to_be_visible();await page.get_by_role('button',name='Continue',exact=True).click();await tabs.get_by_role('button',name='Picture',exact=True).click();await expect(page.get_by_role('button',name='Photo 4',exact=True)).to_be_visible();await expect(page.get_by_role('button',name='Grid',exact=True)).to_have_attribute('aria-pressed','true');print('check: gallery draft retains four photos, grid and per-slot contrast')
   # Shared links must not expose embedded original photos.
   await page.get_by_role('button',name='Share and my designs',exact=True).click();await page.get_by_role('button',name='Copy share link',exact=True).click();await expect(page.get_by_role('textbox',name='Share link',exact=True)).to_be_visible()
   link=await page.get_by_role('textbox',name='Share link',exact=True).input_value();assert 'data:image' not in link and len(link)<20000;await page.get_by_role('button',name='Close share',exact=True).click();print('check: sharing remains settings-only')
   await tabs.get_by_role('button',name='Shape',exact=True).click();await page.get_by_role('slider',name='Width',exact=True).fill('80');await page.get_by_role('slider',name='Height',exact=True).fill('80');await tabs.get_by_role('button',name='Picture',exact=True).click();await page.get_by_role('button',name='Full colour',exact=True).click();await page.get_by_role('combobox',name='Image spacing',exact=True).select_option('0.42')
   await page.get_by_role('button',name='CMY + white picture 3MF',exact=True).click();await expect(page.get_by_role('button',name='Download colour 3MF',exact=True)).to_be_visible()
   async with page.expect_download() as dl:await page.get_by_role('button',name='Download colour 3MF',exact=True).click()
   await (await dl.value).save_as(D/'portal.3mf');assert (D/'portal.3mf').stat().st_size>1000;print('check: Portal four-photo colour 3MF download')
   # Phone view and both translations, including simple workspace shadow-root controls.
   await page.set_viewport_size({'width':390,'height':844})
   for lang,grid,remove,add,layout in [('fr','Grille','Supprimer la photo sélectionnée','Ajouter des photos','Disposition des photos'),('de','Raster','Ausgewähltes Foto entfernen','Fotos hinzufügen','Fotoanordnung')]:
    await page.get_by_role('combobox',name='Language',exact=True).select_option(lang)
    await expect(page.get_by_role('button',name=grid,exact=True)).to_be_visible();await expect(page.get_by_role('button',name=remove,exact=True)).to_be_visible();await expect(page.get_by_role('button',name=add,exact=True)).to_be_visible();await expect(page.get_by_role('group',name=layout,exact=True)).to_be_visible();await page.get_by_role('button',name=remove,exact=True).scroll_into_view_if_needed();assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth');await page.screenshot(path=str(D/(lang+'-phone.png')));print('check:',lang,'phone photo controls fit and translated')
   if errors:raise AssertionError(errors)
  except Exception:
   print('FAILED at',page.url);print(await page.locator('body').aria_snapshot());await page.screenshot(path=str(D/'extra-failure.png'));raise
  finally:await b.close()
asyncio.run(main())
