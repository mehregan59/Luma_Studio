from browser import *
from zipfile import ZipFile
def extract(src,folder):
 with ZipFile(src) as z:
  assert not z.testzip()
  for f in z.namelist():
   path=Path(folder)
   if 'Monochrome' in str(folder) and f.endswith('.stl'):path/='STL'
   z.extract(f,path)
for sub in ['Colour','Monochrome','Fit test']:
 (root/'examples'/sub).mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
 b,p=setup(pw)
 try:
  ready(p);tab(p,3);dl(p,'test','fit.zip');extract('fit.zip',root/'examples/Fit test')
  dl(p,'photo3mf',root/'examples/Monochrome/Halo_Mono.3mf')
  dl(p,'3mf',root/'examples/Monochrome/Halo_Lamp.3mf')
  dl(p,'frame',root/'examples/Monochrome/Halo_Frame.3mf')
  dl(p,'stl','mono.zip');extract('mono.zip',root/'examples/Monochrome')
  key(p,'compact','false');dl(p,'photo3mf','OriginalM.3mf')
  key(p,'compact','true')
  tab(p,1);key(p,'colour',1);ready(p)
  assert p.locator('[data-key="look"][data-val="0"]').get_attribute('aria-pressed')=='true'
  dl(p,'proof',root/'examples/Colour/Halo_Comparison.3mf')
  click(p,'#inspectBtn');p.wait_for_function("!document.getElementById('layerMode').disabled",timeout=30000)
  click(p,'#layerMode');assert 'Cyan' in p.inner_text('#inspectNote')
  p.locator('#layer').evaluate("e=>{e.value=10;e.dispatchEvent(new Event('input',{bubbles:true}))}")
  assert 'White 100.0%' in p.inner_text('#inspectNote')
  click(p,'#closeImage')
  tab(p,3)
  dl(p,'3mf',root/'examples/Colour/Halo_Frame.3mf')
  save(p,'#notes2',root/'examples/Colour/Assembly.txt')
  dl(p,'photo3mf',root/'examples/Colour/Halo_CMYW.3mf')
  click(p,'#cluster');dl(p,'photo3mf','Group.3mf')
  key(p,'compact','false');dl(p,'photo3mf','OriginalC.3mf')
 except Exception as e:
  print('FAIL',e,p.locator('#toast').inner_text())
  raise
 finally:b.close()
