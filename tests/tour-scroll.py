"""Manual regression: Python Playwright + Chromium; optional app URL argument."""
import asyncio,sys
from pathlib import Path
from playwright.async_api import async_playwright, expect
async def main():
 async with async_playwright() as p:
  browser=await p.chromium.launch(headless=True)
  for w,h in [(1280,1800),(1024,320),(820,280),(390,844)]:
   page=await browser.new_page(viewport={'width':w,'height':h});errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   try:
    await page.goto(sys.argv[1] if len(sys.argv)>1 else (Path(__file__).resolve().parents[1]/'Luma_Studio.html').as_uri(),wait_until='domcontentloaded')
    for i,title in enumerate(['Welcome to Luma Studio','Choose your workspace','Pick a design, then make room','Explore the preview','Make it yours','Save and check before printing']):
     d=page.get_by_role('dialog',name=title,exact=True);await expect(d).to_be_visible()
     assert await d.evaluate("e=>getComputedStyle(e,'::backdrop').backdropFilter")=='none'
     assert await d.evaluate("e=>getComputedStyle(e,'::backdrop').backgroundColor")=='rgba(0, 0, 0, 0)'
     btn=d.get_by_role('button',name='Next' if i<5 else 'Start designing',exact=True)
     await btn.scroll_into_view_if_needed()
     q=await btn.bounding_box();assert q['y']>=0 and q['y']+q['height']<=h,(w,h,title,q)
     content=d.locator('.tourContent');assert await content.evaluate("e=>e.scrollHeight<=e.clientHeight || getComputedStyle(e).overflowY==='auto'")
     await btn.click()
    await expect(page.get_by_role('button',name='Tour',exact=True)).to_be_focused()
    await page.get_by_role('button',name='Tour',exact=True).click()
    await page.get_by_role('button',name='Skip tour',exact=True).click()
    assert not errors,errors
    print('PASS six tour steps, reachable actions, replay, clear backdrop',w,h)
   except Exception:
    print(await page.locator('body').aria_snapshot());raise
   finally:await page.close()
  await browser.close()
asyncio.run(main())
