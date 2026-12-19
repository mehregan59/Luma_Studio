from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,json,os,tempfile,zipfile
root=Path(__file__).resolve().parents[1]
def setup(pw,gl=False):
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),headless=True,args=['--disable-dev-shm-usage']+(['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'] if gl else ['--disable-webgl']))
 p=b.new_page(viewport={'width':1450,'height':1000},accept_downloads=True)
 p.set_default_timeout(12000)
 p.on('pageerror',lambda e: print('ERROR',e,flush=True))
 p.goto((root/'Luma_Studio.html').as_uri())
 return b,p
def ready(p):
 p.wait_for_function("!document.getElementById('status').classList.contains('wait')",timeout=120000)
 assert not p.locator('#status.error').count(),p.locator('#status').inner_text()
def click(p,sel):p.locator(sel).first.evaluate('e=>e.click()')
def key(p,k,v):click(p,f'[data-key="{k}"][data-val="{v}"]')
def tab(p,i):click(p,f'[data-tab="{i}"]')
def dl(p,k,out):
 with p.expect_download(timeout=120000) as r:click(p,'[data-dl="'+k+'"]')
 d=r.value;d.save_as(out);print('Saved',out,os.path.getsize(out),flush=True)
def num(p,k,v):p.locator('#'+k).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('change',{bubbles:true}))}",v)
def save(p,sel,f):
 with p.expect_download(timeout=15000) as ev:p.locator(sel).first.click()
 ev.value.save_as(f);print('saved',f,os.path.getsize(f))
def snap(p,name):
 p.wait_for_timeout(330);p.screenshot(path=name+'.png')
if __name__=='__main__':
 with sync_playwright() as pw:
  b,p=setup(pw,True)
  try:
   ready(p);snap(p,'app')
   p.locator('[data-tab="4"]').click();snap(p,'pcb')
   p.locator('[data-part="10"]').click();assert 'BT1.2' in p.inner_text('#component')
   p.locator('[data-layer="1"]').click()
   save(p,'#getKit','Luma_Controller.zip');save(p,'#getIno','led_simple.ino')
   assert Path('led_simple.ino').read_bytes()==(root/'firmware/led_simple/led_simple.ino').read_bytes()
   with zipfile.ZipFile('Luma_Controller.zip') as f:
    assert not f.testzip()
    for path in f.namelist(): assert f.read(path)==(root/path).read_bytes()
   p.locator('[data-hw="1"]').click()
   num(p,'watts',4);num(p,'converter',.5);num(p,'cellLimit',2);num(p,'ceiling',2)
   assert 'Over limit' in p.inner_text('#powerResults')
   snap(p,'power')
   p.locator('[data-hw="2"]').click();ready(p);snap(p,'inside')
   p.locator('#mount').select_option('1');ready(p)
   p.locator('#mount').select_option('0');ready(p)
   p.locator('[data-tab="5"]').click()
   p.locator('[data-step="8"]').click();p.locator('[data-check="8"]').click()
   snap(p,'guide')
   save(p,'#getManual','test.html');save(p,'#getParts','BOM.csv')
   save(p,'#save','saved.json')
   p.locator('#reset').click();ready(p)
   p.locator('#project').set_input_files('saved.json');p.wait_for_timeout(250);ready(p)
   tab(p,5);assert p.locator('[data-check="8"]').is_checked()
   click(p,'#reset');ready(p)
   tab(p,5);save(p,'#getManual','Luma_Build_Guide.html');save(p,'#getParts','Halo_Parts.csv')
   tab(p,3);p.select_option('#pitch','0.06');assert 'Slow' in p.inner_text('#advice')
   click(p,'[data-dl="photo3mf"]');p.wait_for_function('document.getElementById("bar").value>=13');snap(p,'progress');click(p,'#cancel');assert p.locator('#task').is_hidden()
   click(p,'#recommend');assert p.locator('#pitch').input_value()=='0.12'
   p.set_viewport_size(dict(width=390,height=844))
   for i in [0,1,2,3,4,5]:
    tab(p,i);p.wait_for_timeout(220)
    assert p.evaluate('document.documentElement.scrollWidth')<=390,i
    if i==4:snap(p,'mobile')
   p.goto(Path('Luma_Build_Guide.html').resolve().as_uri())
   assert p.locator('svg').count()==2 and p.locator('input').count()==10
   assert 'BT1.2' in p.inner_text('body')
   print('All checks passed')
  except Exception:
   print(p.locator('#toast').all_text_contents())
   raise
  finally:b.close()
