// Relative CMY doses for a backlit print. These are adjustable estimates,
// not measured transmission data for any specific filament batch.
export const looks=['Classic','Balanced','Rich'];
// Bambu's CMYK lithophane bundle uses white, not a black spool.
export const bambuFilaments=['#FFFFFF','#0086D6','#EC008C','#F4EE2A'];
// Shared, uncalibrated subtractive transmission approximation in linear light.
// Neutral white has equal channels; thickness, not extra CMY, makes grey shadows.
export function pigmentTransmission(C,M,Y,light=1){
 return [light*Math.exp(-.30*C-.052*M-.028*Y),light*Math.exp(-.045*C-.55*M-.045*Y),light*Math.exp(-.035*C-.053*M-1.045*Y)];
}
export const displayChannel=x=>x>=1?255:255*(x<=.0031308?12.92*Math.max(0,x):1.055*Math.max(0,x)**(1/2.4)-.055);
export function colourPlan(p){
 return looks[p.look??0]+' | dose '+p.ink+' | C × '+p.cyan+' · M × '+p.magenta+' · Y × '+p.yellow+' | patch '+(p.strongDots?'wide':'fine')
}
export function mixer(p) {
 const k=p.look??0,cGain=p.cyan??1,mGain=p.magenta??1,yGain=p.yellow??1;
 // White relief handles neutral density. CMY represents only colour differences.
 const lC=[5.16,6.65,8.35][k],lM=[2.98,3.8,4.7][k],lY=[1.78,2.13,2.65][k];
 const bias=[12,10,8][k];
 return function encode(r,g,b,t){
  const h=Math.max(r,g,b),s=p.ink;
  let c=lC*Math.log((h+bias)/(r+bias)),m=lM*Math.log((h+bias)/(g+bias)),y=lY*Math.log((h+bias)/(b+bias));
  c=Math.min(5,c*s*cGain);m=Math.min(7,m*s*mGain);y=Math.min(7,y*s*yGain);
  const scale=7/Math.max(7,c+m+y);
  const a=Math.min(5,Math.floor(c*scale+t)),ab=Math.max(a,Math.floor((c+m)*scale+t));
  const abc=Math.min(7,Math.floor((c+m+y)*scale+t));
  return a+8*(ab-a)+64*(abc-ab);
 }
}
