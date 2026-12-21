// Optional native slicing regression. Bambu Studio runs locally and is not
// bundled with Luma Studio. Each export uses a fresh geometry engine, like
// the browser worker. Temporary 3MF and G-code files are removed on success.
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync,writeFileSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import {resolve,join} from 'node:path';
import {execFileSync} from 'node:child_process';
import M from '../app/node_modules/manifold-3d/manifold.js';
import {unzipSync,strFromU8} from '../app/node_modules/fflate/esm/index.mjs';
import {defaults,families,styles,grains} from '../app/spec.mjs';
import {construct} from '../app/geometry.mjs';
import {project} from '../app/print.mjs';

const [id,path]=process.argv.slice(2);
if(id){
  const [shape,style,grain]=[...id].map(Number);
  const orbit=shape===1;
  const p={...defaults,shape,style,grain,kit:+orbit,fastener:+orbit,nozzle:.4,tide:4,pin:4};
  const mod=await M();mod.setup();
  const {parts,issues}=construct(mod,p);
  assert.deepEqual(issues,[]);
  assert.equal(parts.length,5);
  const file=new Uint8Array(await project(parts,p,()=>{}).arrayBuffer());
  const zip=unzipSync(file,{filter:e=>e.name.startsWith('Metadata/')});
  const settings=strFromU8(zip['Metadata/model_settings.config']);
  const config=JSON.parse(strFromU8(zip['Metadata/project_settings.config']));
  const slots=config.filament_colour.length;
  assert.equal(slots,style===1||style===2?4:2);
  if(slots>1)assert.equal(config.filament_start_gcode.length,slots);
  assert.equal((settings.match(/key="bridge_angle" value="45"/g)||[]).length,style>=3?2:0);
  assert.equal((settings.match(/key="enable_support" value="1"/g)||[]).length,Number(orbit||shape===2||id==='052')+Number(id==='251'||id==='252'));
  assert.equal(settings.includes('key="support_type" value="normal(auto)"'),shape===2);
  writeFileSync(path,file);
}else{
  const slicer=process.env.BAMBU_STUDIO;
  const here=fileURLToPath(import.meta.url);
  const folder=mkdtempSync(join(tmpdir(),'luma-patterns-'));
  console.log('Temporary directory',folder);
  let count=0;
  for(const [shape,family] of families.entries()){
    for(const [style,label] of styles.entries()){
      for(const [grain,texture] of (grains[style-3]||['']).entries()){
        const code=''+shape+style+grain;
        if(process.env.PATTERN_FILTER&&!code.startsWith(process.env.PATTERN_FILTER))continue;
        const dir=join(folder,code),file=join(dir,code+'.3mf');
        mkdirSync(dir);
        execFileSync(process.execPath,[here,code,file],{stdio:'inherit'});
        if(slicer){
          execFileSync(resolve(slicer),['--slice','0','--outputdir',dir,file],
            {cwd:dir,timeout:600000,stdio:'inherit'});
          const result=JSON.parse(readFileSync(join(dir,'result.json'),'utf8'));
          assert.equal(result.return_code,0,result.error_string);
          assert.equal(result.sliced_plates.length,5);
          for(const plate of result.sliced_plates)if(plate.warning_message)console.warn(plate.warning_message);
        }
        console.log('PASS',family,label,texture,slicer?'sliced':'exported');
        rmSync(dir,{recursive:true});count++;
      }
    }
  }
  assert.ok(count,'No matching pattern');
  console.log('Checked',count,'projects');
  rmSync(folder,{recursive:true});
}
