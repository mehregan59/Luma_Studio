// Every phrase the site shows must have a French and a German row in gallery/lang.js.
// Checks the downloadable guides, parts lists, build guides and the order email offline.
// With a JSON file of phrases recorded in the browser (tests/translations.py) it checks those too.
// Usage: bun tests/translations.mjs [recorded.json]
import fs from 'node:fs';
import assert from 'node:assert/strict';
const R=new URL('..',import.meta.url).pathname;
const src=fs.readFileSync(R+'gallery/lang.js','utf8');
const rows=src.slice(src.indexOf('`')+1,src.lastIndexOf('`')).split('\n').filter(l=>l.trim());
const exact=new Set(),patterns=[];
for(const [i,line] of rows.entries()){
  const cells=line.split('|');
  assert.equal(cells.length,3,'Row '+(i+1)+' needs English|French|German: '+line.slice(0,80));
  assert.ok(cells.every(c=>c.trim()),'Row '+(i+1)+' has an empty cell: '+line.slice(0,80));
  const [en,fr,de]=cells,holes=s=>s.split('{}').length;
  assert.ok(holes(en)===holes(fr)&&holes(en)===holes(de),'Row '+(i+1)+' must keep every {} in each language: '+line.slice(0,80));
  assert.ok(!exact.has(en),'Duplicate row: '+en);
  if(en.includes('{}'))patterns.push(new RegExp('^'+en.split('{}').map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.+?)')+'$'));
  exact.add(en);
}
patterns.sort((a,b)=>b.source.length-a.source.length);
// Names, brands and codes that stay the same in every language.
const same=new Set(`Luma|Studio|Luma Studio|English|Français|Deutsch|Bambu Studio|OrcaSlicer|Halo|Orbit|Luna|Kite|Twist|Dune|Aura|Pebble|Reed|Bloom|Tide|Folio|Portal|Tile|Bend|Arch|Heart|Hex|Oval|Simple DIY|Amazon.de|USB|DIY|ChiliTec|Behogan|XSTRON N5V-02|KISUFU Neon Flex|Segoe UI|X1 Carbon|Bambu Lab X1 Carbon|Generic PLA|LUMA|HALO|ORBIT|LUNA|Carrara|Nero|Verde`.split('|'));
const missing=new Map();
// Mirrors the lookup order of gallery/i18n.js: whole phrase, pattern, " · " parts, sentences.
function check(text,from){
  const key=text.replace(/\s+/g,' ').trim();
  if(!key||!/[A-Za-z]{3,}/.test(key)||/^https?:\/\/\S+$/.test(key)||exact.has(key)||same.has(key))return;
  for(const re of patterns){const m=re.exec(key);if(m){m.slice(1).forEach(g=>check(g,from+' < '+key.slice(0,90)));return}}
  const parts=key.split(/( · | – )/);if(parts.length>1){parts.forEach((p,i)=>i%2||check(p,from));return}
  const sentences=key.split(/(?<=[.!?…])(?<!approx\.) +/);if(sentences.length>1){sentences.forEach(s=>check(s,from));return}
  if(!missing.has(key))missing.set(key,from);
}
// Downloads are translated piece by piece, as I18n.doc, I18n.table and I18n.page do.
const pieces=text=>text.split('\n').flatMap(line=>line.split(/ {3,}| \| | · | – |(?<=[.!?])(?<!approx\.) +/));
const doc=(t,from)=>pieces(t).forEach(x=>check(x,from));
const table=(t,from)=>{for(const m of t.matchAll(/"((?:[^"]|"")*)"/g))doc(m[1].replaceAll('""','"'),from)};
const page=(h,from)=>{for(const piece of h.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').split(/<[^>]*>/)){
  const t=piece.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/^\s*·\s*/,'');if(t.trim())doc(t,from)}};
const {defaults,layout}=await import(R+'app/spec.mjs');
const {guide}=await import(R+'app/print.mjs');
const {csv}=await import(R+'app/electrical.mjs');
const {manual}=await import(R+'app/manual.mjs');
const {readSettings,estimate,describe,summary}=await import(R+'app/quotes.mjs');
const live=JSON.parse(fs.readFileSync(R+'docs/settings.json','utf8'));
const config=readSettings({...live,mode:live.mode==='off'?'quote':live.mode});
assert.ok(config,'docs/settings.json was rejected');
const variants=[{},{colour:1},{fastener:0},{frame:false,kit:2,teaCount:2},{frame:false,kit:2,teaCount:1,w:300,h:300,d:300,diam:300,tall:300},{manualCut:true},{smoothBack:true,smoothCap:true},{matchBase:false,standInk:2},{w:340,h:340,d:340,diam:340,tall:340},{kit:1},{kit:2},{style:3},{style:4},{style:5},{mounts:0},{mounts:2},{mounts:3},{vertical:false},{compact:false},{cluster:true,colour:1}];
let designs=0;
for(const shape of [0,1,2])for(const stand of [0,1,2,3,4,5,6,7,8,9,10,11])for(const v of stand===11?variants:[{}]){
  const p={...defaults,shape,stand,...v},g=guide(p),d=layout(p),design=describe(p,d,'100 × 100 × 40');
  doc(g,'assembly notes');table(csv(p),'parts list');page(manual(p,g,Array(10).fill(false)),'build guide');
  for(const price of [estimate(config,p,d),estimate(config,p,d,true)])for(const line of summary(design,price,'25').split('\n'))check(line,'order email');
  designs++;
}
// The folding fan has its own build notes, order summary and complete-download read-me.
{
  const {fanNotes}=await import(R+'app/fan.mjs');
  globalThis.LumaSettings=undefined;(0,eval)(fs.readFileSync(R+'gallery/settings.js','utf8'));
  for(const v of [{},{fanStand:false,fanTip:1},{fanTip:2,fanBlades:15},{fanTip:3,fanBlades:10}]){
    const p={...defaults,shape:4,lo:.6,hi:2.2,...v},d=layout(p),design=describe(p,d,'300 × 170 × 70');
    doc(fanNotes(p),'fan build notes');
    for(const line of summary(design,estimate(config,p,d,false,[300,170,70]),'25').split('\n'))check(line,'fan order email');
    designs++;
  }
  for(const [hasPrint,photos] of [[true,2],[false,0]])doc(globalThis.LumaSettings.everythingNotes('Fan · Simple DIY',hasPrint,photos),'complete download read-me');
}
let recorded=0;
if(process.argv[2]){const list=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));recorded=list.length;for(const s of list)check(s,'screen')}
if(missing.size){for(const [k,from] of missing)console.error('MISSING ['+from+'] '+k);process.exit(1)}
if(process.argv[3]==='--changed'){
  // For the live check: the recorded phrases that the real translator (gallery/i18n.js) rewrites in each language.
  (0,eval)(src);(0,eval)(fs.readFileSync(R+'gallery/i18n.js','utf8'));
  const list=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),changed={};
  for(const lang of ['fr','de']){globalThis.I18n.lang=lang;changed[lang]=list.filter(s=>globalThis.I18n.t(s)!==s)}
  console.log('CHANGED '+JSON.stringify(changed));
}
console.log('Translations: '+rows.length+' rows valid; guides, parts lists, build guides and order emails of '+designs+' designs'+(recorded?' and '+recorded+' recorded screen phrases':'')+' have French and German wording');
