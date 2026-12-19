"""Generate offline assets without network calls."""
import json,base64,zipfile,io
from pathlib import Path as P
def b64(buf):return base64.b64encode(buf).decode()
pack=io.BytesIO()
with zipfile.ZipFile(pack,'w',zipfile.ZIP_DEFLATED,compresslevel=8) as z:
 for folder in ['hardware','firmware']:
  for f in sorted(P('..',folder).rglob('*')):
   if not f.is_file() or f.name.startswith('.') or f.suffix not in {'.kicad_pcb','.kicad_sch','.kicad_pro','.md','.rpt','.pdf','.ino','.gtl','.gbl','.gbo','.gto','.gts','.gbs','.gm1','.gbrjob','.drl'}:continue
   z.writestr(str(f.relative_to('..')),f.read_bytes())
assets={'kit':b64(pack.getvalue()),'ino':b64(P('../firmware/led_simple/led_simple.ino').read_bytes()),'bench':P('../hardware/BUILD.md').read_text()+'\n\n'+P('../hardware/SAFETY.md').read_text()}
P('embedded.json').write_text(json.dumps(assets))
