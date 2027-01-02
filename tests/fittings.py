"""Check the first live render, including its printed fittings, without opening assembly notes."""
import asyncio
import sys
from playwright.async_api import async_playwright, expect

site = (sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8766').rstrip('/')

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch()
        page = await browser.new_page(viewport={'width':1340,'height':920},locale='en-GB', service_workers='block')
        errors = []
        page.on('pageerror',lambda e: errors.append(str(e)))
        await page.goto(site+'/studio/?design=Heart',wait_until='domcontentloaded')
        await page.locator('#tourSkip').click()
        for i,view,marked,extra in [(11,'Rear','Rear plate','Snap bezel'),(17,'Bottom','Stand','LED seat'),(5,'Rear','Rear plate','Snap bezel')]:
            if i!=11:
                await page.evaluate('i=>select(i,true,false)',i)
            await page.wait_for_function('i=>s.i===i && !!cam.joint',arg=i,timeout=60000)
            # Check the marked triangles come from the bottom of the real recess.
            pieces=await page.evaluate('''() => Object.fromEntries(cam.joint.parts.map(p=>[p.name,
                [p.screwCount,p.tris.some(t=>t[3]===2),p.tris.some(t=>t[3]===3)]]))''')
            assert pieces[marked]==[4,True,True] and extra in pieces, pieces
            await expect(page.locator('#jointView')).to_have_text(view)
            for button in ['jointView','jointOpen','live']:
                await page.locator('#'+button).click()
                await expect(page.locator('#'+button)).to_have_attribute('aria-pressed','true')
                assert await page.locator('#modes [aria-pressed=true]').count()==1
            if i==11:
                await page.set_viewport_size({'width':375,'height':812})
                assert await page.evaluate('document.documentElement.scrollWidth<=375')
            print('PASS',view,marked,extra,'and live view')
        assert not errors,errors
        await browser.close()

asyncio.run(main())
