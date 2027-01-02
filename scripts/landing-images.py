"""Capture the actual Studio previews. Run after building Studio, before combine.py.

Requires Python Playwright, Chromium and ImageMagick. No external photos or
persistent browser profile are used. Set CHROMIUM to override the executable.
"""
import os
import re
import shutil
import sys
import subprocess
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread

from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
docs = root / 'docs'
cards = re.findall(r'class="card" href="studio/\?design=(\w+)"><img src="assets/(\w+.webp)"',
                   (root / 'site/index.html').read_text())
assert len(cards) >= 8
cards.append(('Twist', 'twist.webp'))  # Also keep the older thumbnail current.
if sys.argv[1:]:
    names = {name.lower() for name in sys.argv[1:]}
    cards = [(d, f) for d, f in cards if d.lower() in names]
    if len(cards) != len(names):
        raise SystemExit('Specify landing card names, or omit them to refresh all images.')


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def render(browser, url, work):
    for design, filename in cards:
        page = browser.new_page(viewport={'width': 1600, 'height': 1000},
                                color_scheme='light', locale='en-GB', service_workers='block')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(url + '?design=' + design)
        page.locator('#tourSkip').click()
        expect(page.locator('#boot')).to_be_hidden()
        page.evaluate('document.fonts.ready')
        if design.lower() == 'luna':
            pane = page.locator('#simpleWorkspace')
            expect(pane.locator('#family')).to_contain_text('Luna')
            expect(pane.locator('#sceneWait')).to_be_hidden(timeout=120000)
            expect(pane.locator('#alert')).to_be_hidden()
            stage = pane.locator('#scene')
            stage.evaluate("""el => {
              el.style.cssText='position:fixed;left:0;top:0;width:640px;height:640px;z-index:500';
              el.querySelectorAll(':scope > :not(canvas)').forEach(n=>n.style.display='none');
              window.dispatchEvent(new Event('resize'));
            }""")
        else:
            expect(page.locator('#name')).to_have_text(design)
            page.wait_for_function("sheet.naturalWidth && image && !s.glow && lit && !fitIssue(s)")
            if design == 'Dune':
                # Capture a real session including the current design thumbnails.
                page.wait_for_function("""[...document.querySelectorAll('.tile.lamp')]
                  .every(el=>{
                    const r=el.getBoundingClientRect(),box=document.getElementById('options').getBoundingClientRect();
                    return r.bottom<=Math.max(0,box.top)||r.top>=Math.min(innerHeight,box.bottom)||
                      r.right<=Math.max(0,box.left)||r.left>=Math.min(innerWidth,box.right)||el.style.getPropertyValue('--thumb')
                  })""")
                page.screenshot(path=work / 'studio.png', animations='disabled')
                page.set_viewport_size({'width': 1200, 'height': 630})
                page.screenshot(path=work / 'share.jpg', quality=91, animations='disabled')
            stage = page.locator('#stage')
            page.add_style_tag(content="""
                #stage{position:fixed!important;inset:0 auto auto 0!important;
                   width:640px!important;height:640px!important;z-index:500}
                #viewerBar,#viewerFoot{display:none!important}
            """)
            page.evaluate("cam.zoom=1.16;fit()")
        page.evaluate('new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(true))))')
        shot = stage.screenshot(animations='disabled')
        box = stage.bounding_box()
        assert box['width'] == box['height'] == 640, (design, box)
        subprocess.run([shutil.which('magick') or 'convert', 'png:-', '-quality', '90',
                        str(work / filename)], input=shot, check=True)
        assert not errors, errors
        print(design, stage.bounding_box(), flush=True)
        page.close()
    files = [file for _, file in cards]
    if (work/'studio.png').exists():
        subprocess.run([shutil.which('magick') or 'convert', str(work/'studio.png'),
                        '-quality', '92', str(work/'studio.webp')], check=True)
        files.extend(['studio.webp', 'share.jpg'])
    for name in files:
        shutil.copyfile(work / name, docs / 'assets' / name)


if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=docs)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with TemporaryDirectory() as tmp, sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),
                                         args=['--enable-unsafe-swiftshader'])
            render(browser, f'http://127.0.0.1:{server.server_port}/studio/', Path(tmp))
            browser.close()
        server.shutdown()
