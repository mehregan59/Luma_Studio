import '../gallery/settings.js';
// Navigation reflects the parts that exist in the selected model; ids stay compatible with saved views.
export const settingTabs=[[0,'Shape'],[1,'Picture'],[2,'Frame'],[6,'Stand'],[4,'Lighting'],[3,'Print']];
export function previewViews(tea,tube,fan=false){
 // The folding fan has no housing, light route or cable: it shows the open fan, its front, its parts and the relief.
 const names=fan?['Fan','Front',null,null,null,null,'Parts','Relief',null,null]:tea?['Lamp','Front',null,null,'Lighting',null,'Exploded','Relief','Print view','Stand']:
 ['Lamp','Front',tube?'Base':'Back','Inside','Lighting','Cable exit','Exploded','Relief','Print view','Stand'];
 return names.flatMap((name,id)=>name?[[id,name]]:[]);
}
export function validPreview(mode,tea,tube,fan=false){return previewViews(tea,tube,fan).some(([id])=>id===mode)?mode:0}
