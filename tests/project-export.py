import asyncio,zipfile,re
from playwright.async_api import async_playwright,expect
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1280,'height':1800},accept_downloads=True)
  errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  await pg.goto('http://localhost:8080/development/studio/index.html?design=heart')
  await pg.evaluate("localStorage.setItem('lumaLang','en');localStorage.setItem('lumaTourSeen','1')")
  await pg.reload()
  d=pg.locator('dialog[open]')
  if await d.count():
   await pg.keyboard.press('Escape')
  await pg.locator('.tabrow [data-tab]').filter(has_text='Print').click()
  c=pg.locator('#controls')
  for key,label,tag,suffix in [('bambu','Complete 3MF project for Bambu Studio','BambuStudio-','.3mf'),('orca','Complete 3MF project for OrcaSlicer','OrcaSlicer-','_OrcaSlicer.3mf')]:
   await c.locator(f'[data-slicer="{key}"]').click()
   await expect(c.locator('.exportCentre ol')).to_contain_text('Download the complete 3MF project')
   await expect(c.locator('.exportCentre ol')).not_to_contain_text('STL')
   await expect(c.locator('#export')).to_contain_text('3MF')
   btn=c.get_by_role('button',name=label,exact=True)
   await expect(btn).to_be_visible()
   print(key,await c.locator('#projectParts').inner_text())
   async with pg.expect_download(timeout=90000) as dl: await btn.click()
   f=await dl.value;assert f.suggested_filename.endswith(suffix),f.suggested_filename
   path=f'/tmp/browser/proj/{key}.3mf';await f.save_as(path)
   z=zipfile.ZipFile(path);m=z.read('3D/3dmodel.model').decode()
   assert tag in m[:600],m[:300]
   plates=z.read('Metadata/model_settings.config').decode().count('<plate>')
   print('PASS',key,f.suggested_filename,'plates',plates,'triangles',m.count('<triangle '))
   # a single part download is a 3MF too
   await pg.locator('.tabrow [data-tab]').filter(has_text='Stand').click()
   sb=c.locator('[data-part="stand"]')
   if await sb.count():
    await expect(sb).to_contain_text('3MF');await sb.click()
    async with pg.expect_download(timeout=90000) as dl: await pg.locator('#build').click()
    g=await dl.value;assert g.suggested_filename.endswith(suffix),g.suggested_filename;print('PASS',key,'stand',g.suggested_filename)
   await pg.locator('.tabrow [data-tab]').filter(has_text='Print').click()
  await c.locator('[data-slicer="stl"]').click()
  await expect(c.locator('[data-project-export]')).to_have_count(0)
  await expect(c.locator('#export')).to_contain_text('STL')
  async with pg.expect_download(timeout=90000) as dl:
   await c.locator('#export').click();await pg.locator('#build').click()
  h=await dl.value;assert h.suggested_filename.endswith('.stl');print('PASS other slicer keeps STL',h.suggested_filename)
  # German labels
  await c.locator('[data-slicer="bambu"]').click()
  await pg.evaluate("localStorage.setItem('lumaLang','de')");await pg.reload()
  if await pg.locator('dialog[open]').count(): await pg.keyboard.press('Escape')
  await pg.locator('.tabrow [data-tab]').nth(5).click()
  await expect(pg.locator('#controls [data-project-export]')).to_contain_text('Vollständiges 3MF-Projekt für Bambu Studio')
  print('PASS German');print('errors',errs)
  await b.close()
asyncio.run(main())
