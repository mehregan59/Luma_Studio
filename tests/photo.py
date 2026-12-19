"""Use a bundled screenshot as a non-personal, full-colour input."""
from browser import *
with sync_playwright() as pw:
 b,p=setup(pw,True)
 try:
  ready(p)
  p.locator('#photo').set_input_files(root/'assets/pcb.png')
  p.wait_for_selector('[data-key="colour"][data-val="1"]')
  key(p,'colour',1);ready(p)
  assert p.locator('[data-key="look"][data-val="0"]').get_attribute('aria-pressed')=='true'
  p.locator('#ink').evaluate('e=>e.scrollIntoView({block:"center"})')
  snap(p,'colour')
  key(p,'look',1)
  p.locator('#magenta').evaluate("e=>{e.value=1.1;e.dispatchEvent(new Event('input',{bubbles:true}))}")
  save(p,'#save','test_Design.json')
  state=json.loads(Path('test_Design.json').read_text())
  assert state['photo'].startswith('data:image/png') and state['settings']['magenta']==1.1
  assert state['settings']['look']==1
  click(p,'#reset');ready(p)
  p.locator('#project').set_input_files('test_Design.json');p.wait_for_timeout(500);ready(p);tab(p,1)
  assert p.locator('[data-key="look"][data-val="1"]').get_attribute('aria-pressed')=='true'
  assert p.locator('#magenta').input_value()=='1.1'
  click(p,'#resetColour')
  click(p,'#inspectBtn')
  p.wait_for_function("!document.getElementById('layerMode').disabled",timeout=60000)
  click(p,'#fitImage');snap(p,'backlit')
  click(p,'#layerMode')
  for i in [1,2,3,7,9,10]:
   p.locator('#layer').evaluate("(e,i)=>{e.value=i;e.dispatchEvent(new Event('input',{bubbles:true}))}",i)
   note=p.inner_text('#inspectNote')
   print(i,note)
   if i in [1,2,10]:assert 'White 100.0%' in note
   if i==3:assert 'White 100.0%' not in note
  click(p,'#closeImage')
  p.set_viewport_size(dict(width=390,height=844))
  assert p.evaluate('document.documentElement.scrollWidth')<=390
  dl(p,'proof','Upload_Comparison.3mf')
  print('PASS photo upload, colour adjustments, project restore, material inspector, proof export')
 finally:b.close()
