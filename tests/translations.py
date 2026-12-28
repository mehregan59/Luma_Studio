"""Record every text the studio shows while clicking through each design, tab and option,
then check that each phrase has French and German wording (tests/translations.mjs).
With --live it repeats the click-through in French and German and fails when a phrase
that was recorded in English is still shown unchanged.
Usage: python3 tests/translations.py [studio URL] [--live]"""
import asyncio, json, os, subprocess, sys, tempfile
from playwright.async_api import async_playwright
ARGS=[a for a in sys.argv[1:] if not a.startswith('--')]
BASE=(ARGS[0] if ARGS else "http://localhost:8766/studio/")
LIVE='--live' in sys.argv
HERE=os.path.dirname(os.path.abspath(__file__))
REC=r"""
(()=>{
 const seen=window.__seen=new Set(),roots=new Set();
 const skip=n=>{const e=n.nodeType===3?n.parentElement:n;return !e||e.closest('#language,script,style,textarea,#quoteText')};
 const add=s=>{s=(s||'').replace(/\s+/g,' ').trim();if(s&&/[A-Za-z]{3,}/.test(s))seen.add(s)};
 function walk(n){if(!n)return;if(n.nodeType===3){if(!skip(n))add(n.data);return}
  if(n.nodeType===1){if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName))return;for(const a of ['title','aria-label','placeholder','alt'])if(n.hasAttribute(a)&&!skip(n))add(n.getAttribute(a));if(n.shadowRoot)watch(n.shadowRoot)}
  for(const c of n.childNodes)walk(c)}
 function watch(r){if(roots.has(r)){return}roots.add(r);new MutationObserver(ch=>{for(const c of ch){if(c.type==='childList')c.addedNodes.forEach(walk);else walk(c.target)}}).observe(r,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['title','aria-label','placeholder','alt']});walk(r)}
 window.__scan=()=>{walk(document.body);for(const e of document.querySelectorAll('*'))if(e.shadowRoot){watch(e.shadowRoot);walk(e.shadowRoot)}return seen.size};
 window.__all=sel=>{const out=[];const dig=r=>{for(const e of r.querySelectorAll(sel))out.push(e);for(const e of r.querySelectorAll('*'))if(e.shadowRoot)dig(e.shadowRoot)};dig(document);return out};
 window.__closeDialogs=()=>{for(const d of __all('dialog[open]'))try{d.close()}catch{}};
 document.addEventListener('DOMContentLoaded',()=>watch(document.body));
})();
"""
BAD=r"download|export|↓|\bzip\b|\bstl\b|3mf|csv|pdf|save|^open|send|email|share link|copy|delete|reset|tour|print file|test file"
async def record(lang):
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True)
        ctx=await b.new_context(viewport={"width":1280,"height":1800},accept_downloads=True)
        page=await ctx.new_page()
        await page.add_init_script("try{localStorage.setItem('lumaLang','%s')}catch(e){}"%lang)
        await page.add_init_script(REC)
        errs=[]
        page.on("pageerror",lambda e:errs.append(str(e)[:200]))
        await page.goto(BASE,wait_until="load")
        await page.wait_for_function("document.querySelectorAll('#options .tile').length>0")
        await page.wait_for_timeout(1500)
        ev=page.evaluate
        async def settle(ms=120):
            await page.wait_for_timeout(ms); await ev("__scan()")
        # tour: step through
        for _ in range(12):
            if not await ev("!!document.querySelector('#tour[open]')"):break
            await settle(80)
            await ev("(()=>{const b=[...document.querySelectorAll('#tour button')].filter(x=>x.offsetParent);(b[b.length-1]||{click(){}}).click()})()")
        await ev("__closeDialogs()")
        clickjs="""([scope,i,bad])=>{const re=new RegExp(bad,'i');const els=__all(scope).filter(e=>!e.disabled&&!e.closest('a')&&e.id!=='language');const e=els[i];if(!e)return -1;
          if(e.tagName==='SELECT'){for(let k=0;k<e.options.length;k++){e.selectedIndex=k;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}return els.length}
          const label=(e.textContent||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.id||'');if(bad&&re.test(label))return els.length;e.click();return els.length}"""
        async def sweep(scope,limit=140,bad=BAD):
            i=0
            while i<limit:
                n=await ev(clickjs,[scope,i,bad])
                if n<0:break
                await settle(90)
                await ev("__closeDialogs()")
                i+=1
        async def tabs():
            return await ev("[...document.querySelectorAll('[data-tab]')].filter(e=>e.offsetParent).map(e=>e.dataset.tab)")
        ctrl="#controls button:not([data-tab]),#controls select,#controls input[type=checkbox],#controls input[type=radio],#controls summary"
        for ws in ['lamps','art']:
            await ev(f"document.getElementById('{ws}').click()"); await settle(500)
            n=await ev("document.querySelectorAll('#options .tile, #options button').length")
            for d in range(n):
                await ev(f"document.querySelectorAll('#options .tile, #options button')[{d}].click()"); await settle(350)
                for t in await tabs():
                    await ev(f"document.querySelector('[data-tab=\"{t}\"]').click()"); await settle(200)
                    if d in (0,3,n-1) or ws=='art':
                        await sweep(ctrl,90)
                        await ev(f"document.querySelector('[data-tab=\"{t}\"]')?.click()"); await settle(100)
                print(ws,d,await ev("__seen.size"),flush=True)
            for extra in ['create','freeBedside','modes button','#viewerBar button','#stage button']:
                await sweep('#'+extra if not extra.startswith('#') and ' ' not in extra else ('#'+extra if not extra.startswith('#') else extra),20)
            for t in await tabs():
                await ev(f"document.querySelector('[data-tab=\"{t}\"]').click()"); await settle(200); await sweep(ctrl,90)
        # header dialogs
        for sel in ['header button','#guide button','#partsDialog button','#shareDialog button']:
            await sweep(sel,30)
        await ev("document.getElementById('priceButton')?.click()"); await settle(400)
        await sweep('dialog#quote button, dialog#quote input[type=checkbox], dialog#quote select',40)
        # Simple DIY
        await ev("document.getElementById('diyTab').click()"); await settle(2500)
        fam=await ev("document.querySelectorAll('#diyFamilies button').length")
        inner="#simpleWorkspace"
        for f in range(max(fam,1)):
            if fam: await ev(f"document.querySelectorAll('#diyFamilies button')[{f}].click()"); await settle(1200)
            for rnd in range(2):
                await sweep("button,select,input[type=checkbox],input[type=radio],summary",260)
            print('diy',f,await ev("__seen.size"),flush=True)
        await settle(500)
        seen=await ev("[...__seen]")
        await b.close()
        print('recorded',len(seen),'phrases in',lang,flush=True)
        return seen
async def main():
    en=await record('en')
    with tempfile.NamedTemporaryFile('w',suffix='.json',delete=False,encoding='utf-8') as f:
        json.dump(en,f,ensure_ascii=False)
    runner='node' if subprocess.run(['which','node'],capture_output=True).returncode==0 else 'bun'
    subprocess.run([runner,os.path.join(HERE,'translations.mjs'),f.name],check=True)
    if LIVE:
        out=subprocess.run([runner,os.path.join(HERE,'translations.mjs'),f.name,'--changed'],capture_output=True,text=True,check=True).stdout
        changed={k:set(v) for k,v in json.loads(out.split('CHANGED ',1)[1].split('\n',1)[0]).items()}
        for lang in ['fr','de']:
            shown=set(await record(lang))
            left=sorted(s for s in en if s in shown and s in changed[lang])
            for s in left:print('STILL ENGLISH in',lang+':',s[:160])
            assert not left,lang+': '+str(len(left))+' phrases stayed in English'
    print('PASS translations'+(' (English, French and German click-through)' if LIVE else ''))
asyncio.run(main())
