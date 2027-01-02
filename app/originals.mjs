import {zipSync,strToU8} from 'fflate';

// Preserve the original bytes, including any embedded metadata. Never fetch
// external image URLs or use a reduced preview to supply a missing original.
export function orderOriginals(list){
 return list.map(({src,file,role},i)=>{
   const m=typeof src==='string'&&/^data:image\/(png|jpeg|webp);base64,/i.exec(src);
   const mime=m?'image/'+m[1].toLowerCase():'';
   const raw=m?src.slice(m[0].length):'';
   const size=Math.floor(raw.length*3/4)-(raw.endsWith('==')?2:raw.endsWith('=')?1:0);
   const name='Photo_'+(i+1)+'_'+role.replaceAll(' ','').replace('+','-')+'.'+(mime==='image/jpeg'?'jpg':mime.slice(6));
   return {role,name,size,label:file?.name||name,blob(){
     if(!m)throw Error('Missing original');
     if(file instanceof Blob&&file.size===size&&file.type===mime)return file;
     const a=atob(raw),bytes=new Uint8Array(a.length);
     for(let j=0;j<a.length;j++)bytes[j]=a.charCodeAt(j);
     return new Blob([bytes],{type:mime});
   }};
 })
}
export async function originalsZip(json,photos,selected){
 const files={},slots=photos.map(p=>p.name);
 for(const p of selected)files[p.name]=new Uint8Array(await p.blob().arrayBuffer());
 files['Luma_Design.json']=strToU8(JSON.stringify({...JSON.parse(json),originalSlots:slots},null,2));
 files['Photos.txt']=strToU8(photos.map(p=>p.name+' — '+(selected.includes(p)?'included':'not included')).join('\n'));
 return new Blob([zipSync(files,{level:0})],{type:'application/zip'});
}
