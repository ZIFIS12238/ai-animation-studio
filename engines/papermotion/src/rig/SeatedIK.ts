/** Two-link analytic IK, for a seated actor's hands to remain attached to props.
 * Coordinates are in the actor's current drawing space. Target is clamped only
 * when outside the reach of the two links; no frame quantisation. */
export type Joint2 = { x: number; y: number };
export function armIK(shoulder: Joint2, target: Joint2, upper: number, lower: number, bend: 1|-1) {
  const dx=target.x-shoulder.x,dy=target.y-shoulder.y;
  const raw=Math.hypot(dx,dy), d=Math.max(Math.abs(upper-lower)+.001,Math.min(upper+lower-.001,raw));
  const ux=raw>1e-8?dx/raw:1,uy=raw>1e-8?dy/raw:0;
  const a=(upper*upper-lower*lower+d*d)/(2*d),h=Math.sqrt(Math.max(0,upper*upper-a*a));
  return {shoulder, elbow:{x:shoulder.x+ux*a-bend*uy*h,y:shoulder.y+uy*a+bend*ux*h},hand:{x:shoulder.x+ux*d,y:shoulder.y+uy*d},error:Math.abs(raw-d)};
}
export function smooth01(x:number){const u=Math.max(0,Math.min(1,x));return u*u*u*(10+u*(-15+6*u));}
export function softBlink(t:number, beats:readonly number[],duration=.17){
  let closure=0;
  for(const beat of beats){const x=Math.abs(t-beat)/(duration/2);if(x<1)closure=Math.max(closure,(1+Math.cos(Math.PI*x))/2);}
  return closure;
}
