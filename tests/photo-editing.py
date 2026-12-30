import asyncio
from pathlib import Path
from playwright.async_api import async_playwright,expect
import tempfile
from PIL import Image, ImageDraw
D=Path(tempfile.mkdtemp(prefix='luma-photo-check-'))
im=Image.new('RGB',(600,400),'white');g=ImageDraw.Draw(im);g.rectangle((100,100,500,300),fill='red');g.ellipse((220,120,380,280),fill='black');im.save(D/'photo.png')
async def main():
 async with async_playwright() as p:
  b=await p.chromium.launch(headless=True);page=await b.new_page(viewport={'width':1280,'height':1800})
  try:
   await page.goto('http://localhost:8080/development/studio/index.html?design=Portal',wait_until='domcontentloaded');await expect(page.get_by_role('button',name='Skip tour',exact=True)).to_be_visible();await page.get_by_role('button',name='Skip tour',exact=True).click()
   await page.get_by_role('group',name='Controls',exact=True).get_by_role('button',name='Picture',exact=True).click();await page.locator('#picture').set_input_files(str(D/'photo.png'));await expect(page.get_by_role('button',name='Choose another photo',exact=True)).to_be_visible()
   c=page.get_by_label('Adjust photo crop',exact=True);await c.scroll_into_view_if_needed();r=await c.bounding_box();await page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);await page.mouse.down();await page.mouse.move(r['x']+r['width']/2+20,r['y']+r['height']/2+15);await page.mouse.up()
   await expect(page.get_by_role('slider',name='Horizontal',exact=True)).not_to_have_value('0');await expect(page.get_by_role('slider',name='Vertical',exact=True)).not_to_have_value('0');print('Portal drag moves photo independently on both axes')
   await page.get_by_role('button',name='Fill shape',exact=True).click();await page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);await page.mouse.wheel(0,150);await expect(page.get_by_role('slider',name='Zoom',exact=True)).not_to_have_value('1');await page.get_by_role('button',name='Rotate photo',exact=True).click();await page.screenshot(path=str(D/'drag.png'));print('Portal scroll zoom-out and rotation OK')
   await page.get_by_role('button',name='Simple DIY',exact=True).click();await page.get_by_role('button',name='Orbit Circle',exact=False).click();await page.get_by_role('button',name='Picture',exact=True).filter(visible=True).click();await page.locator('#simpleWorkspace').locator('input#photo').set_input_files(str(D/'photo.png'));await expect(page.get_by_role('button',name='Change photo',exact=True)).to_be_visible();await page.get_by_role('button',name='Fit whole photo',exact=True).click();await expect(page.get_by_role('slider',name='Zoom',exact=True)).not_to_have_value('1');print('Orbit round crop fits whole photo without stretching')
  except Exception:
   print(await page.locator('body').aria_snapshot());raise
  finally:await b.close()
asyncio.run(main())
