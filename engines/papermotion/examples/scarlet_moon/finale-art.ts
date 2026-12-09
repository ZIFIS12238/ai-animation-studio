import {strandOffset,type FacePose} from '../../src/rig/FacePerformance';
export type C=CanvasRenderingContext2D;
export type Person='mira'|'ren'|'yuna'|'evelina'|'lia';
export const CAST={
 lia:{name:'ЛИЯ',age:'взрослая',hair:'#503749',shine:'#a57991',skin:'#e3c2b9',shadow:'#a07b88',iris:'#6db5b2',coat:'#356166',length:.65,tag:'СВОЁ ИМЯ'},
 mira:{name:'МИРА',age:'26',hair:'#27243a',shine:'#655172',skin:'#e6b7b2',shadow:'#a16983',iris:'#9c8fbf',coat:'#70344e',length:1.0,tag:'СЕРЕБРЯНЫЙ КУЛОН'},
 ren:{name:'РЭН',age:'29 / внешне',hair:'#181e2e',shine:'#454b66',skin:'#e0bdad',shadow:'#916a79',iris:'#dda35d',coat:'#252838',length:.25,tag:'ЯНТАРНЫЕ ГЛАЗА'},
 yuna:{name:'ЮНА',age:'27',hair:'#673b3d',shine:'#b66e60',skin:'#d7aa98',shadow:'#94626d',iris:'#76a99b',coat:'#313d4d',length:.30,tag:'ЖУРНАЛИСТКА'},
 evelina:{name:'ЭВЕЛИНА',age:'неизвестен',hair:'#a6aabf',shine:'#e0d9eb',skin:'#e0d3d5',shadow:'#9690ae',iris:'#be4059',coat:'#292332',length:1.0,tag:'ЧЁРНАЯ ВУАЛЬ'}
} as const;
export const ink='#1a1827';
export function path(c:C,d:string,f:string|CanvasGradient='',s='',w=1){const a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}}
export function line(c:C,d:string,s:string,w=1){path(c,d,'',s,w)}
export function ellipse(c:C,x:number,y:number,rx:number,ry:number,f:string|CanvasGradient,s='',w=1){c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
export function rect(c:C,x:number,y:number,w:number,h:number,f:string|CanvasGradient){c.fillStyle=f;c.fillRect(x,y,w,h)}
export function gradient(c:C,x:number,y:number,X:number,Y:number,st:[number,string][]){const a=c.createLinearGradient(x,y,X,Y);for(const [v,col] of st)a.addColorStop(v,col);return a}
export function text(c:C,s:string,x:number,y:number,size:number,color='#e8d9dc',align:CanvasTextAlign='center'){c.fillStyle=color;c.font='500 '+size+'px Arial,sans-serif';c.textAlign=align;c.fillText(s,x,y)}
function hairBack(c:C,id:Person,t:number,wind:number){const a=CAST[id];const L=a.length;
 path(c,'M-77 -65Q-91 -158 -17 -185Q76 -193 88 -85L'+(71+strandOffset(t,1,1,wind))+' '+(43+L*222)+'Q29 '+(82+L*180)+' -2 79Q-37 '+(99+L*178)+' '+(-77+strandOffset(t,1,3,wind))+' '+(40+L*221)+'Z',gradient(c,-90,-130,90,200,[[0,a.shine],[.45,a.hair],[1,'#151826']]),ink,2.1);
 for(let i=0;i<18;i++){let x=-75+i*8.6,y=40+L*210-(i%4)*9,w=strandOffset(t,1,i*.48,wind);line(c,'M'+(x*.72)+' -120Q'+(x-12)+' 15 '+(x+w)+' '+y,a.shine,i%3===0?1.4:.55)}
}
function eye(c:C,x:number,y:number,side:number,id:Person,v:FacePose){
 const a=CAST[id],h=(id==='ren'?10:15)*(1-.98*v.blink)*(1+.36*v.fear-.13*v.warmth);
 const sl=side*(id==='ren'?3:1.5),b=side*v.anger*4;
 const d='M'+(x-22)+' '+(y+sl)+' Q'+(x-5)+' '+(y-h*1.65)+' '+(x+22)+' '+(y-sl+b)+' Q'+(x+4)+' '+(y+h*.95)+' '+(x-22)+' '+(y+sl)+'Z';
 path(c,d,'#eee0dc',ink,1.3);
 c.save();c.clip(new Path2D(d));
 const ix=x+v.gazeX*8,iy=y+v.gazeY*5;
 ellipse(c,ix,iy,10.3,13,gradient(c,ix,iy-13,ix,iy+13,[[0,'#262437'],[.46,a.iris],[1,'#f1c2ba']]),'#40304a',1.3);
 for(let k=0;k<15;k++){const a0=k*Math.PI*2/15;line(c,'M'+(ix+6*Math.cos(a0))+' '+(iy+7*Math.sin(a0))+'L'+(ix+9*Math.cos(a0))+' '+(iy+11*Math.sin(a0)),'rgba(40,25,48,.48)',.6)}
 ellipse(c,ix,iy,3.8+v.fear*2.7,8.2,'#191a28');ellipse(c,ix-4,iy-5,3.5,2.7,'#fff2dc');ellipse(c,ix+5,iy+6,1.5,1.2,'#e6d9ec');c.restore();
 line(c,'M'+(x-23)+' '+(y+sl)+'Q'+(x-5)+' '+(y-h*1.65)+' '+(x+23)+' '+(y-sl+b),ink,id==='ren'?2.4:3);
 if(id!=='ren')for(let j=0;j<3;j++){const xx=x+side*(17+j*2);line(c,'M'+xx+' '+(y-3-j)+'l'+side*(4+j)+' '+(-5-j),ink,1.25)}
 line(c,'M'+(x-15)+' '+(y+9)+'Q'+x+' '+(y+13)+' '+(x+13)+' '+(y+7),'rgba(112,67,103,.42)',.8);
 const inner=side===-1?1:-1;const raise=5*v.fear+3*v.sadness;
 path(c,'M'+(x-23)+' '+(y-25+inner*4*v.anger-raise)+' Q'+x+' '+(y-34-raise)+' '+(x+23)+' '+(y-24-inner*6*v.anger-raise)+' L'+(x+21)+' '+(y-21-inner*6*v.anger-raise)+' Q'+x+' '+(y-29-raise)+' '+(x-23)+' '+(y-22+inner*4*v.anger-raise)+'Z',a.hair);
}
function fringe(c:C,id:Person,t:number,wind:number){
 const a=CAST[id];const w=strandOffset(t,.8,2,wind);
 const d=id==='ren'?'M-82 -73Q-98 -153 -31 -180Q32 -201 77 -147L91 -85 73 -47 63 -107 30 -149 5 -86 9 -125 -20 -84 -17 -143 -48 -102 -60 -65Z':id==='yuna'?'M-83 -68Q-91 -159 -28 -184Q45 -192 78 -144L86 -63 58 -41 62 -106 33 -137 4 -90 15 -145 -28 -103 -58 -74Z':'M-83 -62Q-102 -159 -34 -184Q41 -200 78 -150Q93 -113 83 -54L65 -81 46 -132Q20 -108 -4 -103L13 -146Q-20 -119 -54 -91L-71 -55Z';
 path(c,d,gradient(c,-75,-174,70,-53,[[0,a.shine],[.38,a.hair],[1,a.hair]]),ink,1.8);
 for(let i=0;i<12;i++){let x=-69+i*11.8;line(c,'M'+(x*.68)+' '+(-173+Math.abs(x)*.27)+'Q'+(x-9)+' -137 '+(x+w*.15)+' '+(-93+Math.abs(x)*.25),a.shine,i%3===0?1.3:.6)}
 for(const side of [-1,1]){const k=strandOffset(t,1,side+4,wind);path(c,'M'+side*68+' -95Q'+side*89+' -38 '+side*78+' 34Q'+(side*89+k)+' '+(45+a.length*99)+' '+(side*67+k)+' '+(80+a.length*85)+'Q'+side*57+' 40 '+side*61+' -38Z',a.hair,ink,1.2);line(c,'M'+side*75+' -66Q'+side*78+' 20 '+(side*71+k)+' '+(65+a.length*70),a.shine,1.1)}
}
export function portrait(c:C,id:Person,x:number,y:number,s:number,t:number,v:FacePose,wind=1){
 const a=CAST[id];c.save();c.translate(x,y+v.breath*1.2);c.scale(s,s);c.rotate(v.turn*.038);
 hairBack(c,id,t,wind);
 path(c,'M-38 39L-40 96Q-109 109 -142 146L-175 320H175L142 146Q109 109 40 96L38 39Z',gradient(c,-120,100,130,320,[[0,'#656071'],[.3,a.coat],[1,'#1c1c2b']]),ink,2.5);
 path(c,'M-36 37L-37 90 -59 106 0 157 59 106 37 90 36 37Z',gradient(c,-38,30,45,150,[[0,a.shadow],[.5,a.skin],[1,a.shadow]]),ink,1.4);
 path(c,'M-36 45Q0 77 36 45L37 70Q0 89 -36 66Z',a.shadow);
 path(c,'M-57 96L-87 119 -53 167 -67 185 0 260 -27 135Z',a.coat,ink,1.6);path(c,'M57 96L87 119 53 167 67 185 0 260 27 135Z',a.coat,ink,1.6);
 line(c,'M-120 155Q-104 230 -108 302M120 155Q104 230 108 302','#777183',1.3);
 if(id==='mira'){line(c,'M-36 100Q0 164 36 100','#c5c6cf',1.5);path(c,'M0 148L8 161 0 174 -8 161Z','#b6c4ce','#f7dce0',1.2);ellipse(c,0,161,3,4,'#743d61');}
 if(id==='ren'){path(c,'M-21 99L0 127 21 99 10 151 0 190 -10 151Z','#272435',ink,1.3)}
 if(id==='yuna'){for(let i=0;i<8;i++)line(c,'M-68 '+(139+i*10)+'l8 3','#ac9b9b',1.5);rect(c,57,191,25,3,'#99919a')}
 for(const side of [-1,1]){ellipse(c,side*76,-22,13,23,a.skin,ink,1.5);line(c,'M'+side*80+' -35q'+side*-10+' 7 '+side*-4+' 16',a.shadow,1.8)}
 c.save();c.translate(v.turn*6,0);c.scale(1-Math.abs(v.turn)*.05,1);
 const outline=id==='ren'?'M-76 -92Q-68 -162 0 -163Q69 -162 76 -92L72 -15Q67 27 36 48L0 67 -36 48Q-67 27 -72 -15Z':'M-76 -91Q-67 -163 0 -164Q68 -162 76 -91L71 -19Q65 26 35 48Q14 62 0 64Q-14 62 -35 48Q-65 26 -71 -19Z';
 path(c,outline,gradient(c,-72,-100,75,35,[[0,'#f2d5ce'],[.35,a.skin],[.77,a.skin],[1,a.shadow]]),ink,1.9);
 path(c,'M42 -138Q76 -112 76 -72L71 -19Q65 26 35 48L7 63Q44 32 48 9L40 -14 46 -51Z',a.shadow);
 path(c,'M-65 -43Q-53 -22 -33 -14Q-39 -2 -57 -5L-67 -22Z','rgba(201,112,135,.19)');
 eye(c,-33,-56,-1,id,v);eye(c,33,-56,1,id,v);
 path(c,'M-5 -54Q-7 -32 -16 -18L-6 -11 9 -16 2 -23Z','rgba(255,230,221,.4)');
 line(c,'M-5 -47Q-9 -28 -15 -19Q-8 -14 -3 -17M3 -15Q10 -15 12 -20',a.shadow,1.2);
 const my=16,open=v.jaw*9+v.fear*2,sm=v.warmth*5-v.sadness*3;
 path(c,'M-19 '+(my-sm)+'Q-7 '+(my-4)+' 0 '+(my-2)+'Q7 '+(my-4)+' 19 '+(my-sm)+'Q0 '+(my+7+open)+' -19 '+(my-sm)+'Z',id==='mira'||id==='evelina'?'#a55570':'#986570');
 if(open>1.3)path(c,'M-17 '+my+'Q0 '+(my-1)+' 17 '+my+'Q0 '+(my+open)+' -17 '+my+'Z','#342334');
 line(c,'M-18 '+(my-sm)+'Q0 '+(my+3)+' 18 '+(my-sm),'#6b3b56',1.15);
 line(c,'M-7 32Q0 35 7 32','rgba(126,65,91,.58)',1.0);
 fringe(c,id,t,wind);
 if(id==='evelina'){path(c,'M-97 -152Q0 -205 97 -152L108 155Q0 114 -108 155Z','rgba(28,20,40,.34)','#3d3049',1.2);for(let i=0;i<9;i++)line(c,'M'+(-80+i*20)+' -145L'+(-100+i*25)+' 143','rgba(140,113,151,.21)',.7)}
 if(id==='mira'&&v.fear>.45){const f=(v.fear-.45)/.55;ellipse(c,-47,-32+12*f,1.8,5.2,'rgba(237,221,238,.64)')}
 c.restore();c.restore();
}
