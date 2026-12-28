"""Offline and hosted quote paths. Run with the same Playwright setup as browser.py."""
import json
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from browser import setup, ready, num, key, tab, root, sync_playwright, snap

with sync_playwright() as pw:
    browser, page = setup(pw)
    try:
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.set_default_timeout(12000)
        raw = json.loads((root/'docs/settings.json').read_text())
        ready(page)
        if raw['mode'] == 'quote' and raw.get('contactEmail'):
            page.locator('#maker [data-estimate]').click()
            assert page.locator('#quote').is_visible()
            draft = urlparse(page.get_attribute('#makeContact','href'))
            assert draft.scheme == 'mailto' and draft.path == raw['contactEmail']
            assert '108 × 144' in parse_qs(draft.query)['body'][0]
            snap(page,'estimate')
            page.keyboard.press('Escape')
            assert page.locator('#quote').is_hidden()
            page.locator('#freeFiles').click()
            page.locator('#printChoice').click()
            page.locator('#requestDetails summary').click()
            with page.expect_download() as save:
                page.locator('#saveQuote').click()
            assert save.value.path().read_text() == page.locator('#quoteText').text_content()
            page.locator('#backPrint').click()
            assert page.locator('[data-dl="stl"]').is_visible()
            page.locator('#foldMaker').click()
            page.locator('#miniMaker').click()
            page.locator('#exitQuote').click()
            print('PASS offline estimate, email recipient, summary download and both DIY paths.')

        site='https://luma.test/Studio/'
        config={'mode':'quote','contactEmail':'hello@example.org','electronicsAtCost':20,
                'tiers':[{'upToMm':120,'printAndAssembly':19.90,'colourExtra':5},
                         {'upToMm':150,'printAndAssembly':24.90,'colourExtra':5}]}
        settings=[config]
        other=[]
        def serve(route):
            url=route.request.url
            if url == site:
                route.fulfill(path=root/'docs/studio/index.html',content_type='text/html')
            elif url==site+'settings.json':
                route.fulfill(body=json.dumps(settings[0]),content_type='application/json')
            elif url.startswith('https:'):
                other.append(url)
                route.abort()
            else:
                route.continue_()
        page.route('**/*',serve)
        page.goto(site)
        page.wait_for_selector('#maker')
        assert page.inner_text('#maker [data-price]') == '€44.90'
        num(page,'w',120)
        num(page,'h',120)
        ready(page)
        assert page.inner_text('#maker [data-price]') == '€39.90'
        page.set_viewport_size(dict(width=390,height=844))
        snap(page,'small')
        page.locator('#maker [data-estimate]').click()
        assert page.inner_text('#printingFee')=='€19.90' and page.inner_text('#partsFee')=='€20.00'
        assert page.inner_text('#grandTotal')=='€39.90'
        snap(page,'small_estimate')
        for width in [320,360,390,540,650,815,920,1280]:
            page.set_viewport_size(dict(width=width,height=800))
            assert page.evaluate('document.documentElement.scrollWidth')<=width,width
            assert page.locator('#quote').evaluate('e=>e.scrollWidth<=e.clientWidth'),width
        page.locator('#backEdit').click()
        page.locator('#photo').set_input_files(str(root/'assets/app.png'))
        page.wait_for_selector('[data-key="colour"]')
        key(page,'colour',1)
        ready(page)
        page.locator('#maker [data-estimate]').click()
        assert page.inner_text('#grandTotal')=='€44.90'
        draft=urlparse(page.get_attribute('#makeContact','href'))
        assert draft.path=='hello@example.org'
        body=parse_qs(draft.query)['body'][0]
        assert 'Full colour' in body and '120 × 120' in body and '€44.90' in body
        assert 'data:' not in body and 'app.png' not in body
        # Rebuild a custom design from the two separate files, with no reset of the photo edits.
        page.locator('#exitQuote').click()
        key(page,'rotation',90)
        page.locator('#zoom').evaluate("e=>{e.value='1.4';e.dispatchEvent(new Event('input',{bubbles:true}))}")
        page.locator('#brightness').evaluate("e=>{e.value='0.1';e.dispatchEvent(new Event('input',{bubbles:true}))}")
        page.locator('#maker [data-estimate]').click()
        assert 'two files' in page.inner_text('.attachments')
        with page.expect_download() as job:
            page.locator('#exportSettings').click()
        payload=job.value.path().read_bytes()
        doc=json.loads(payload)
        assert set(doc)=={'luma','purpose','version','settings'} and doc['purpose']=='quote'
        assert len(payload)<4096 and b'data:' not in payload and b'app.png' not in payload
        assert doc['settings']['rotation']==90 and doc['settings']['zoom']==1.4 and doc['settings']['brightness']==0.1
        settings_json=dict(name=job.value.suggested_filename,mimeType='application/json',buffer=payload)
        photo=dict(name='original.png',mimeType='image/png',buffer=(root/'assets/app.png').read_bytes())
        page.locator('#exitQuote').click()
        def verify_crop():
            page.wait_for_function("document.getElementById('pick')?.textContent==='Change photo'")
            assert page.input_value('#zoom')=='1.4' and page.input_value('#brightness')=='0.1'
            assert page.get_attribute('[data-key="rotation"][data-val="90"]','aria-pressed')=='true'
            assert page.get_attribute('[data-key="colour"][data-val="1"]','aria-pressed')=='true'
            return page.locator('#thumb').evaluate('e=>e.toDataURL()')
        cropped=verify_crop()
        page.locator('#reset').click()
        page.locator('#project').set_input_files(settings_json)
        page.wait_for_selector('text=Design settings loaded')
        tab(page,3)
        ready(page)
        assert page.locator('[data-dl="photo3mf"]').is_disabled()
        page.locator('#photo').set_input_files(photo)
        assert verify_crop()==cropped
        page.locator('#reset').click()
        page.locator('#project').set_input_files([photo,settings_json])
        assert verify_crop()==cropped
        print('PASS JSON excludes photo and filename. Both separate and simultaneous imports restore the same cropped pixels.')
        tab(page,0)
        key(page,'shape',1)
        page.locator('#maker [data-estimate]').click()
        assert page.locator('#breakdown').is_hidden() and 'Orbit' in page.inner_text('#quoteWhy')
        assert '€' not in page.inner_text('#quoteText')
        assert not other,other
        print('PASS hosted pricing, size and colour changes, responsive layout and photo-free drafts.')

        for cfg in [{'mode':'off'},{**config,'contactEmail':'test@a.com?bcc=x@y.com'},None]:
            settings[0]=cfg
            page.reload()
            ready(page)
            assert page.locator('#maker').is_hidden()
            page.locator('#printFiles').click()
            assert page.locator('#printChoice').is_hidden()
            assert page.locator('[data-dl="stl"]').is_enabled()
        settings[0]={**config,'mode':'shop','shopUrl':'https://example.org/store'}
        page.reload()
        page.locator('#maker [data-estimate]').click()
        assert page.get_attribute('#makeContact','href')=='https://example.org/store'
        assert not other,other
        assert not errors,errors
        print('PASS disabled or invalid settings preserve DIY. External shop does not receive design parameters.')
    finally:
        browser.close()
