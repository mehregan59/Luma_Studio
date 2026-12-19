import sys,hashlib,zipfile,numpy as np,re,xml.etree.ElementTree as ET,json
from pathlib import Path
src=Path(sys.argv[1] if len(sys.argv)>1 else 'Halo_CMYW.3mf')
fields=hashlib.sha256()
z=zipfile.ZipFile(src)
cfg=json.loads(z.read('Metadata/project_settings.config'))
slot=ET.fromstring(z.read('Metadata/model_settings.config'))
assert [t.get('value') for t in slot.findall('.//part/metadata[@key="extruder"]')]==list('11234')
assert cfg['filament_colour']==['#FFFFFF','#0086D6','#EC008C','#F4EE2A'] and cfg['initial_layer_print_height']=='0.1' and cfg['layer_height']=='0.1' and cfg['sparse_infill_density']=='100%'
layers=ET.fromstring(z.read('Metadata/layer_config_ranges.xml'))
ran=layers.find('.//range')
assert float(ran.get('min_z'))==1 and float(ran.get('max_z'))==2.5 and ran.find('option[@opt_key="layer_height"]').text=='0.04'
model=z.read('3D/3dmodel.model')
tr=np.fromstring(re.search(b'<item .*?transform="([^"]+)"',model)[1],sep=' ')
assert list(tr[:9])==[1,0,0,0,1,0,0,0,1]
obj=model.split(b'<object ')[1:6];del model
def pts(t):
 v=t.split(b'<vertices>')[1].split(b'</vertices>')[0]
 return np.fromstring(re.sub(b'[^0-9eE+.-]+',b' ',v.replace(b'vertex',b'')).decode(),sep=' ').reshape(-1,3)+tr[9:]
w=pts(obj[0]);margin=pts(obj[1])
m,n=1040,1400
assert np.allclose(np.ptp(w,axis=0)[:2],[104,140]);assert np.allclose(np.ptp(margin,axis=0),[108,144,2.5])
assert np.allclose(margin[:,2].min(),0)
assert len(np.unique(w[:,1]))==n+1
assert np.max(np.abs((w[:,0]-128+52)*(m/104)-np.rint((w[:,0]-128+52)*(m/104))))<.001
assert np.max(np.abs((w[:,1]-128+70)*(n/140)-np.rint((w[:,1]-128+70)*(n/140))))<.001
print('White body',len(w),'vertices after scanline simplification. All',n+1,'grid rows retained.')
print('108 x 144 plate. 1040 x 1400 active cells. Extruder IDs 1 1 2 3 4. Flat. Correct global and upper layer range.')
prev=np.full((n,m),2,dtype=np.int16)
for j in range(3):
 t=pts(obj[j+2]).reshape(-1,8,3)
 x=(t[:,:,0]-128+52)*m/104;y=(t[:,:,1]-128+70)*n/140;z=t[:,:,2]*10
 for s in [x,y,z]:assert np.max(np.abs(s-np.rint(s)))<.001
 a,b,c=np.rint(x).astype('i'),np.rint(y).astype('i'),np.rint(z).astype('i')
 assert a.min()>=0 and a.max()<=m and b.min()>=0 and b.max()<=n and c.min()>=2 and c.max()<=9
 lo=np.zeros((n,m),dtype='i');hi=lo.copy()
 for x0,x1,y0,y1,z0,z1 in zip(a.min(1),a.max(1),b.min(1),b.max(1),c.min(1),c.max(1)):
  assert not hi[y0:y1,x0:x1].any() and z1>z0 and x1>x0 and y1>y0
  lo[y0:y1,x0:x1]=z0;hi[y0:y1,x0:x1]=z1
 assert np.all((lo==0)|(lo==prev));prev+=hi-lo
 fields.update(lo.astype('<i2').tobytes());fields.update(hi.astype('<i2').tobytes())
 print(['Cyan','Magenta','Yellow'][j],len(t),'closed spans',int(np.count_nonzero(lo)),'active cells')
print('No gaps between stacked pigments. No pigment overlap. Maximum dose',np.max(prev)-2,'layers, max Z',prev.max()/10)

print('Pigment-field SHA256',fields.hexdigest())
