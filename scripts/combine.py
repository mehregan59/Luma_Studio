"""Assemble the offline app and GitHub Pages from the same sources."""
from pathlib import Path
import base64
import hashlib
import json
import re
root=Path(__file__).resolve().parents[1]
src=root/'gallery'
def encode(p):
    return base64.b64encode(p.read_bytes()).decode('ascii')
def script(m):
    return '<script>\n'+(src/m[1]).read_text().replace('</script','<\\/script')+'\n</script>'
html=(src/'index.html').read_text()
style=(src/'style.css').read_text()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+style+'</style>')
html=html.replace('<link rel="stylesheet" href="settings.css">','<style>'+(src/'settings.css').read_text()+'</style>')
html=html.replace('<link rel="stylesheet" href="refresh.css">','<style>'+(src/'refresh.css').read_text()+'</style>')
html=html.replace('<link rel="stylesheet" href="theme.css">','<style>'+(src/'theme.css').read_text()+'</style>')
# Share the print engine with Photo art. Mount only the DIY controls in an
# isolated DOM so its legacy control ids never mask the gallery controls.
diy=(root/'app/Luma_Studio.html').read_text()
css=diy.split('<style>',1)[1].split('</style>',1)[0]
body,rest=diy.split('<body>',1)[1].split('<dialog id="quote"',1)
quote='<dialog id="quote"'+rest.split('</dialog>',1)[0]+'</dialog>'
pricing=css.split('/* The estimate',1)[1].split('*/',1)[1].split('/* Each builder',1)[0]
engine='<script>'+diy.rsplit('<script>',1)[1].split('</script>',1)[0]+'</script>'
css=css.replace(':root',':host')+(src/'diy.css').read_text()+(src/'settings.css').read_text()
template='<template id="diy-source"><style>'+css+'</style>'+body+'</template>'
html=html.replace('</head>','<style>'+pricing+'</style></head>')
html=html.replace('<script src="switch.js">',quote+template+engine+'<script src="switch.js">')
html=re.sub(r'<script src="([^"]+\.js)"></script>',script,html)
html=html.replace("'scenes.webp'","'data:image/webp;base64,"+encode(src/'scenes.webp')+"'")
(root/'docs/studio').mkdir(exist_ok=True)
for path in ['docs/studio/index.html','Luma_Studio.html']:
    (root/path).write_text(html,encoding='utf-8')
print('Studio built,',len(html.encode('utf-8')),'bytes')
# The landing page is the front page of the website; the studio lives in docs/studio.
site=root/'site'
page=(site/'index.html').read_text().replace('<!--STYLE-->','<style>'+(site/'site.css').read_text()+'</style>').replace('<!--SCRIPT-->','<script>\n'+(site/'site.js').read_text()+'</script>')
# Give each rendered image a content-specific URL so an earlier service
# worker or a social preview cache cannot serve the prior lighting preset.
def asset_version(match):
    path = match[0]
    digest = hashlib.sha256((root/'docs'/path).read_bytes()).hexdigest()[:12]
    return f'{path}?v={digest}'
page = re.sub(r'assets/[a-z0-9-]+[.](?:webp|jpg)\b', asset_version, page)
previews = ['./'+src for src in re.findall(r'<img src="(assets/[^"]+)"',page)]
(root/'docs/index.html').write_text(page,encoding='utf-8')
version=hashlib.sha256(html.encode('utf-8')+page.encode('utf-8')).hexdigest()[:12]
(root/'docs/sw.js').write_text((site/'sw.js').read_text().replace('/*VERSION*/',version).replace('/*LANDING_IMAGES*/',','.join(map(json.dumps,previews))),encoding='utf-8')
print('Landing page built,',len(page.encode('utf-8')),'bytes')
# Privacy policy, order terms and imprint share one shell; seller details come from docs/settings.json.
import html as _html
_settings=json.loads((root/'docs/settings.json').read_text())
_mail=_html.escape(_settings.get('contactEmail',''))
_name=_html.escape(_settings.get('legalName','').strip())
_address=_html.escape(_settings.get('legalAddress','').strip())
_seller=(_name+'\n'+_address) if _name and _address else '[Seller name and postal address: to be added]'
_shell=(site/'legal-shell.html').read_text().replace('<!--STYLE-->','<style>'+(site/'site.css').read_text()+'</style>')
for _page,_title,_fr,_de in [('privacy','Privacy policy','Politique de confidentialité','Datenschutzerklärung'),('terms','Order terms','Conditions de commande','Bestellbedingungen'),('imprint','Imprint','Mentions légales','Impressum'),('licence','Licence','Licence','Lizenz')]:
    _body=(site/(_page+'.html')).read_text().replace('{{SELLER}}',_seller).replace('{{EMAIL}}',_mail)
    (root/'docs'/(_page+'.html')).write_text(_shell.replace('{{TITLE_FR}}',_fr).replace('{{TITLE_DE}}',_de).replace('{{TITLE}}',_title).replace('<!--BODY-->',_body),encoding='utf-8')
print('Legal pages built')
