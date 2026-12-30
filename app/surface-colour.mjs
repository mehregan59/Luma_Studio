// Refine shared edges before bending any solid; eight-corner pigment boxes cannot follow a curve.
export function warpMesh(mesh,map,{span=4,seamWidth=0}={}){
 const v=Array.from(mesh.v,x=>Math.round(x*1e4)/1e4);let faces=[];
 for(let i=0;i<mesh.t.length;i+=3){const a=mesh.t[i],b=mesh.t[i+1],c=mesh.t[i+2];
  // Retain closed end faces; a 0.02 mm developed seam avoids mismatched welded rings.
  faces.push(a,b,c);
 }
 for(let pass=0;pass<12;pass++){
  const edges=new Map(),key=(a,b)=>a<b?a+':'+b:b+':'+a;
  const edge=(a,b)=>{const k=key(a,b);if(edges.has(k))return;const dx=v[3*a]-v[3*b],dy=v[3*a+1]-v[3*b+1];if(Math.hypot(dx,dy)>span){const n=v.length/3;v.push((v[3*a]+v[3*b])/2,(v[3*a+1]+v[3*b+1])/2,(v[3*a+2]+v[3*b+2])/2);edges.set(k,n)}};
  for(let i=0;i<faces.length;i+=3){edge(faces[i],faces[i+1]);edge(faces[i+1],faces[i+2]);edge(faces[i+2],faces[i])}
  if(!edges.size)break;if(v.length>9000000)throw Error('Colour mesh is too large. Choose coarser image spacing.');
  const next=[];
  for(let i=0;i<faces.length;i+=3){const a=faces[i],b=faces[i+1],c=faces[i+2],ab=edges.get(key(a,b)),bc=edges.get(key(b,c)),ca=edges.get(key(c,a)),A=ab!==undefined,B=bc!==undefined,C=ca!==undefined;
   if(A&&B&&C)next.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);
   else if(A&&B)next.push(a,ab,c,ab,bc,c,ab,b,bc);
   else if(B&&C)next.push(b,bc,a,bc,ca,a,bc,c,ca);
   else if(C&&A)next.push(c,ca,b,ca,ab,b,ca,a,ab);
   else if(A)next.push(a,ab,c,ab,b,c);else if(B)next.push(b,bc,a,bc,c,a);else if(C)next.push(c,ca,b,ca,a,b);else next.push(a,b,c);
  }faces=next;
 }
 const out=[],ids=new Uint32Array(v.length/3),seen=new Map();
 for(let i=0;i<v.length;i+=3){const q=map(v[i]*(seamWidth?1-.02/seamWidth:1),v[i+1],v[i+2]),key=q.map(x=>Math.round(x*1e5)).join('/');if(!q.every(Number.isFinite))throw Error('Invalid colour surface.');let id=seen.get(key);if(id===undefined){id=out.length/3;seen.set(key,id);out.push(...q)}ids[i/3]=id}
 const tris=[],used=new Map();
 for(let i=0;i<faces.length;i+=3){const a=ids[faces[i]],b=ids[faces[i+1]],c=ids[faces[i+2]];if(a===b||b===c||a===c)continue;const key=[a,b,c].sort((a,b)=>a-b).join('/');if(used.has(key)){tris[used.get(key)]=-1;continue}used.set(key,tris.length);tris.push(a,b,c)}
 const final=[];for(let i=0;i<tris.length;i+=3)if(tris[i]!==-1)final.push(tris[i],tris[i+1],tris[i+2]);
 return {...mesh,v:Float32Array.from(out),t:Uint32Array.from(final)};
}
export function combine(pieces){const v=new Float32Array(pieces.reduce((n,q)=>n+q.v.length,0)),t=new Uint32Array(pieces.reduce((n,q)=>n+q.t.length,0));let off=0,k=0;for(const q of pieces){v.set(q.v,off);for(const i of q.t)t[k++]=i+off/3;off+=q.v.length}return {v,t}}
