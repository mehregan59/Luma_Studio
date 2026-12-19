import numpy as np,zipfile,sys,io,gc
from pathlib import Path
def run(s,b):
 n=int(np.frombuffer(b,dtype='<u4',offset=80,count=1)[0])
 assert len(b)==84+50*n
 f=np.frombuffer(b,offset=84,dtype=[('n','<f4',(3,)),('t','<f4',(3,3)),('attr','<u2')])
 a=f['t'].copy();a[a==0]=0
 assert np.isfinite(a).all()
 bbox=np.ptp(a.reshape(-1,3),axis=0)
 vol=0.
 for j in range(0,n,80000):
  t=a[j:j+80000].astype('f8')
  normals=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);assert np.all((normals*normals).sum(axis=1)>0)
  vol+=(normals*t[:,0]).sum()/6
 assert vol>0
 k,u=np.unique(a.view('V12').ravel(),return_inverse=True)
 V=len(k);del k,a
 u=u.reshape(n,3)
 e=(u*V+u[:,(1,2,0)]).ravel()
 r=(u[:,(1,2,0)]*V+u).ravel()
 del u
 e.sort();r.sort()
 assert np.array_equal(e,r) and (e[1:]!=e[:-1]).all()
 print(s,n,'triangles',V,'vertices','bad edges 0','Euler',V-n//2,'vol',round(vol,2),'extents',bbox.round(2),flush=True)
for path in sys.argv[1:]:
 if path.endswith('.zip'):
  with zipfile.ZipFile(path) as a:
   for s in a.namelist():
    if s.endswith('.stl'):
     run(s,a.read(s))
 else:run(path,Path(path).read_bytes())
