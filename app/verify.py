import os,sys,lib3mf as l, numpy as np,zipfile,io,xml.etree.ElementTree as ET,json
from pathlib import Path
w=l.get_wrapper()
def mf(file):
 m=w.CreateModel()
 r=m.QueryReader('3mf')
 r.ReadFromFile(str(file))
 it=m.GetMeshObjects()
 print(file,'warnings',r.GetWarningCount(),'plates',m.GetBuildItems().Count(),'bodies',it.Count())
 for i in range(r.GetWarningCount()):print(r.GetWarning(i))
 while it.MoveNext():
    o=it.GetCurrentMeshObject()
    if not o.IsValid() or not o.IsManifoldAndOriented():print('BAD',o.GetName(),o.GetTriangleCount())
 with zipfile.ZipFile(file) as z:
    g=ET.fromstring(z.read('Metadata/model_settings.config'));c=json.loads(z.read('Metadata/project_settings.config'))['filament_colour']
    assert len(g.findall('plate'))==m.GetBuildItems().Count()
    assert all(1<=int(e.attrib['value'])<=len(c)<=4 for e in g.findall('.//metadata[@key="extruder"]'))
def stls(file):
 import trimesh as tr
 with zipfile.ZipFile(file) as z:
    for s in z.namelist():
     if not s.endswith('.stl'):continue
     m=tr.load(io.BytesIO(z.read(s)),file_type='stl',process=True)
     if not m.is_volume or m.body_count!=1 or np.any(m.area_faces==0) or 'checks' not in str(file):
      print(file,s,len(m.faces),m.is_volume,m.body_count,np.sum(m.area_faces==0),m.extents.round(3),m.bounds[0][2],np.round(m.volume,3))
for f in sys.argv[1:]:
 if f.endswith('.zip'):stls(f)
 if f.endswith('.3mf'):mf(f)
