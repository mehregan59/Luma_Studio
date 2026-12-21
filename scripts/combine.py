"""Assemble the offline app and GitHub Pages from the same sources."""
from pathlib import Path
import base64
import re
root=Path(__file__).resolve().parents[1]
src=root/'gallery'
def encode(p):
    return base64.b64encode(p.read_bytes()).decode('ascii')
def script(m):
    if m[1]=='earcut.js':
        lib=root/'app/node_modules/three'
        code=(lib/'src/extras/Earcut.js').read_text().replace('export { Earcut };','globalThis.Earcut=Earcut;')
        return '<script>/*'+(lib/'LICENSE').read_text()+'*/\n(()=>{'+code+'})();</script>'
    return '<script>\n'+(src/m[1]).read_text().replace('</script','<\\/script')+'\n</script>'
html=(src/'index.html').read_text()
style=(src/'style.css').read_text()
for asset in ('lamps','dune'):
    style=style.replace('url('+asset+'.png)','var(--'+asset+'-sheet)')
    js="""(()=>{const b=Uint8Array.from(atob('%s'),c=>c.charCodeAt(0));
    const u=URL.createObjectURL(new Blob([b],{type:'image/png'}));
    document.documentElement.style.setProperty('--%s-sheet','url("'+u+'")')})();"""%(encode(src/(asset+'.png')),asset)
    html=html.replace('</head>','<script>'+js+'</script></head>')
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+style+'</style>')
html=html.replace('<script src="switch.js">','<script id="diy-source" type="application/octet-stream">'+encode(root/'app/Luma_Studio.html')+'</script><script src="switch.js">')
html=re.sub(r'<script src="([^"]+\.js)"></script>',script,html)
for path in ['docs/index.html','Luma_Studio.html']:
    (root/path).write_text(html,encoding='utf-8')
print('Studio built,',len(html.encode('utf-8')),'bytes')
