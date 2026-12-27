set -eu
build=node_modules/.bin/esbuild
$build worker.mjs --bundle --platform=browser --external:node:module --format=iife --minify --outfile=worker.js --log-level=error
$build main.mjs --bundle --platform=browser --format=iife --minify --outfile=main.js --log-level=error
python3 - <<'PY'
from pathlib import Path as P
import json,base64
license='\n'.join(P('node_modules/'+s+'/LICENSE').read_text() for s in ['three','manifold-3d','fflate'])
worker=P('worker.js').read_text().replace('WASMSTRING',base64.b64encode(P('node_modules/manifold-3d/manifold.wasm').read_bytes()).decode())
js='/*\n'+license+'\n*/\nconst workerSource='+json.dumps(worker)+';\n'+P('main.js').read_text().replace('LUMA_ART_WEBP',base64.b64encode(P('../gallery/scenes.webp').read_bytes()).decode())
P('Luma_Studio.html').write_text(P('ui.html').read_text().replace('</style>',P('../gallery/settings.css').read_text()+'</style>',1).replace('/*CODE*/',js.replace('</script','<\\/script')))
PY
