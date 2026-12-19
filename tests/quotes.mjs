import assert from 'node:assert/strict';
import {defaults,layout} from '../app/spec.mjs';
import {readSettings,estimate,euros,describe,summary,draftLink,designFile} from '../app/quotes.mjs';
import live from '../docs/settings.json' with {type:'json'};

assert.ok(live?.mode==='off'||readSettings(live),'Invalid docs/settings.json configuration');
const settings={mode:'quote',contactEmail:'test+quote@example.org',electronicsAtCost:20,
  tiers:[{upToMm:120,printAndAssembly:19.90,colourExtra:5},{upToMm:150,printAndAssembly:24.90,colourExtra:5},
  {upToMm:250,printAndAssembly:44.90,colourExtra:10}]};
const config=readSettings(settings);
function price(changes,failed=false){
  const p={...defaults,w:120,h:120,...changes};
  return estimate(config,p,layout(p),failed)
}
for(const [w,h,total] of [[80,80,3990],[120,120,3990],[120.1,100,4490],[100,120.1,4490],[150,80,4490],[250,250,6490]]){
  for(const stand of [0,1,2,3,4,5,6,7]){
    const q=price({w,h,stand});
    assert.equal(q.total,total);assert.equal(q.electronics,2000);
    assert.equal(price({w,h,stand,colour:1}).total,total+(Math.max(w,h)>150?1000:500))
  }
}
assert.equal(euros(price({}).total),'€39.90');
for(const change of [{shape:1},{shape:2},{quantity:2},{h:251},{w:350},{strip:1},{cut:350},
 {mount:2},{port:18},{tape:10},{capacity:4200},{watts:10,converter:.1}]){
  const q=price(change);assert.ok(q.reason);assert.equal(q.total,null)
}
assert.ok(price({},true).reason);
assert.equal(readSettings({...settings,mode:'off'}),null);
for(const contactEmail of ['test@a.com?bcc=x@y.com','bad\n@example.org','test@a.b%0d','a@b.c,a@b.c','person',false]){
  assert.equal(readSettings({...settings,contactEmail}),null)
}
for(const option of [{electronicsAtCost:-1},{tiers:[]},{tiers:[...settings.tiers].reverse()},
  {mode:'shop',shopUrl:'javascript:alert(1)'},{mode:'shop',shopUrl:'http://example.org'},
  {mode:'shop',shopUrl:'https://test:password@example.org/'}])assert.equal(readSettings({...settings,...option}),null);
const description=describe(defaults,layout(defaults),'134 × 170 × 42.88');
const body=summary(description,price({h:144})),url=new URL(draftLink(config,description,body));
assert.equal(url.protocol,'mailto:');assert.equal(url.pathname,config.contactEmail);
assert.ok(url.searchParams.get('body').includes('€44.90'));
assert.ok(body.includes('original photo')&&body.includes('design JSON'));
assert.equal(draftLink({...config,contactEmail:''},description,body),'');
assert.equal(draftLink(readSettings({...settings,mode:'shop',shopUrl:'https://example.org'}),description,body),'');
const json=designFile({...defaults,photo:'data:image/jpeg;base64,abc',filename:'private.jpg',email:'private@example.org'});
assert.deepEqual(JSON.parse(json),{luma:1,version:9,purpose:'quote',settings:defaults});
console.log('PASS price boundaries, eight stands, individual quotes, safe contact links and settings-only design files.');
