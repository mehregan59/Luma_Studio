// Relative CMY doses for a backlit print. These are adjustable estimates,
// not measured transmission data for any specific filament batch.
export const looks=['Classic','Balanced','Rich'];
export function colourPlan(p){
 return looks[p.look??0]+' | dose '+p.ink+' | C × '+p.cyan+' · M × '+p.magenta+' · Y × '+p.yellow+' | patch '+(p.strongDots?'wide':'fine')
}
export function mixer(p) {
 const k=p.look??0,cGain=p.cyan??1,mGain=p.magenta??1,yGain=p.yellow??1;
 // Increasing the neutral component alone darkens a print. Keep neutral
 // shadows separate from the colour differences, and reserve space for hue.
 const lC=[5.16,6.65,8.35][k],lM=[2.98,3.8,4.7][k],lY=[1.78,2.13,2.65][k];
 const bias=[12,10,8][k];
 return function encode(r,g,b,t){
  const h=Math.max(r,g,b),s=p.ink;
  const neutral=Math.pow(Math.max(0,1-h/207),1.48);
  let c=lC*Math.log((h+bias)/(r+bias)),m=lM*Math.log((h+bias)/(g+bias)),y=lY*Math.log((h+bias)/(b+bias));
  if(!k){
   c=Math.min(5,(neutral*4+c)*s*cGain);
   m=(neutral*2+m)*s*mGain;
   y=(neutral+y)*s*yGain;
  }else{
   // The colour stack is only seven layers deep. Give chroma first call
   // on that budget. Avoid flooding a strong tint with equal grey density.
   c=Math.min(5,c*s*cGain);m=Math.min(7,m*s*mGain);y=Math.min(7,y*s*yGain);
   const free=Math.max(0,7-c-m-y);
   const n=Math.min(neutral*s,free/(4*cGain+2*mGain+yGain));
   c=Math.min(5,c+4*n*cGain);m+=2*n*mGain;y+=n*yGain;
  }
  const scale=7/Math.max(7,c+m+y);
  const a=Math.min(5,Math.floor(c*scale+t)),ab=Math.max(a,Math.floor((c+m)*scale+t));
  const abc=Math.min(7,Math.floor((c+m+y)*scale+t));
  return a+8*(ab-a)+64*(abc-ab);
 }
}
