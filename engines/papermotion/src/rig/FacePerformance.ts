/** Continuous facial controls for drawn 2D actors. All amplitudes normalized.
 * Stateless evaluation supports deterministic seeking and offline rendering. */
export type FacePose = { fear:number; sadness:number; warmth:number; anger:number; gazeX:number; gazeY:number; blink:number; jaw:number; breath:number; turn:number };
export type FaceKey = { at:number; pose:Partial<FacePose> };
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
export const easeFace=(x:number)=>{const u=clamp(x);return u*u*u*(10+u*(-15+6*u));};
const neutral:FacePose={fear:0,sadness:0,warmth:0,anger:0,gazeX:0,gazeY:0,blink:0,jaw:0,breath:0,turn:0};
export function facialPose(t:number,keys:readonly FaceKey[],blinks:readonly number[],seed=0):FacePose{
 const out={...neutral};let prev=0;let a={...neutral};
 for(const k of keys){const b={...a,...k.pose};if(t<=k.at){const u=easeFace((t-prev)/Math.max(.0001,k.at-prev));for(const n of Object.keys(out) as (keyof FacePose)[])out[n]=a[n]+(b[n]-a[n])*u;break;}a=b;prev=k.at;Object.assign(out,a);}
 for(const bt of blinks){const q=(t-bt)/.095;if(Math.abs(q)<1)out.blink=Math.max(out.blink,.5+.5*Math.cos(q*Math.PI));}
 out.breath=.55*Math.sin(t*2.15+seed)+.12*Math.sin(t*4.3+seed);
 out.gazeX+=.035*Math.sin(t*3.1+seed);out.gazeY+=.02*Math.sin(t*2.6+seed);
 return out;
}
/** Analytic delayed wave along an anchored flexible strand, smooth in both time and length. */
export function strandOffset(t:number,u:number,seed:number,wind=1):number{
 const q=clamp(u);return wind*q*q*(Math.sin(t*2.25-q*2.6+seed)*7+Math.sin(t*3.7-q*4.2+seed*.7)*2.1);
}
/** Hand-authored mouth poses can be used with a later timed phoneme track. */
export const MOUTH_POSES={rest:0,closed:0,A:.95,E:.48,I:.35,O:.7,U:.45} as const;
