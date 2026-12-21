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
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+style+'</style>')
# Share the print engine with Photo art. Mount only the DIY controls in an
# isolated DOM so its legacy control ids never mask the gallery controls.
diy=(root/'app/Luma_Studio.html').read_text()
css=diy.split('<style>',1)[1].split('</style>',1)[0]
body,rest=diy.split('<body>',1)[1].split('<dialog id="quote"',1)
quote='<dialog id="quote"'+rest.split('</dialog>',1)[0]+'</dialog>'
pricing=css.split('/* The estimate',1)[1].split('*/',1)[1].split('/* Each builder',1)[0]
engine='<script>'+diy.rsplit('<script>',1)[1].split('</script>',1)[0]+'</script>'
css=css.replace(':root',':host')+(src/'diy.css').read_text()
template='<template id="diy-source"><style>'+css+'</style>'+body+'</template>'
html=html.replace('</head>','<style>'+pricing+'</style></head>')
html=html.replace('<script src="switch.js">',quote+template+engine+'<script src="switch.js">')
html=re.sub(r'<script src="([^"]+\.js)"></script>',script,html)
html=html.replace("'scenes.webp'","'data:image/webp;base64,"+encode(src/'scenes.webp')+"'")
for path in ['docs/index.html','Luma_Studio.html']:
    (root/path).write_text(html,encoding='utf-8')
print('Studio built,',len(html.encode('utf-8')),'bytes')
