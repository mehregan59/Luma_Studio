// Write real Simple DIY 3MF projects to a folder so that a slicer can open them.
// Usage: node tests/orca.mjs <folder>   then see tests/orca.sh
import fs from 'node:fs';
import path from 'node:path';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {defaults,ledFrameSettings} from '../app/spec.mjs';
import {construct} from '../app/geometry.mjs';
import {project} from '../app/print.mjs';
const out=process.argv[2];
if(!out)throw Error('Folder missing');
fs.mkdirSync(out,{recursive:true});
for(const [name,extra] of [['Halo',{shape:0}],['Orbit',{shape:1}],['Luna',{shape:2}]]){
 const mod=await M();mod.setup();
 const p=ledFrameSettings({...defaults,...extra}),data=construct(mod,p);
 if(data.issues.length)throw Error(name+': '+data.issues.join(', '));
 const file=path.join(out,'Luma_'+name+'.3mf');
 fs.writeFileSync(file,new Uint8Array(await project(data.parts,p,()=>{}).arrayBuffer()));
 console.log('wrote',file,fs.statSync(file).size,'bytes',data.parts.length,'parts');
}
