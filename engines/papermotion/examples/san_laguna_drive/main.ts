import { Stage } from '../../src';
import { armIK, smooth01, softBlink, type Joint2 } from '../../src/rig/SeatedIK';
type C=CanvasRenderingContext2D;
const ink='#26212a', shade='#664b50';
function p(c:C,d:string,f:string|CanvasGradient='',s='',w=1.4){const a=new Path2D(d);if(f){c.fillStyle=f;c.fill(a)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(a)}}
function l(c:C,d:string,s:string,w=1.5){p(c,d,'',s,w)}
function e(c:C,x:number,y:number,rx:number,ry:number,f:string|CanvasGradient,s='',w=1.3,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function r(c:C,x:number,y:number,w:number,h:number,f:string|CanvasGradient){c.fillStyle=f;c.fillRect(x,y,w,h)}
function g(c:C,x:number,y:number,X:number,Y:number,st:[number,string][]){const a=c.createLinearGradient(x,y,X,Y);for(const [v,col] of st)a.addColorStop(v,col);return a}
function stroke(c:C,pts:Joint2[],color:string,width:number){c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(const pt of pts.slice(1))c.lineTo(pt.x,pt.y);c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()}
function palm(c:C,x:number,y:number,s:number,lean:number){c.save();c.translate(x,y);c.scale(s,s);c.rotate(lean);p(c,'M-5 0 Q-8 -63 6 -133 L11 -134 Q1 -67 6 0Z','#735452','#493e40',1.2);for(let i=0;i<13;i++)l(c,'M-4 '+(-i*10)+' l9 -3','#a78768',.9);
 for(let i=0;i<9;i++){c.save();c.translate(8,-132);c.rotate((i-4)*.43);p(c,'M0 0 Q-14 -36 -55 -36 Q-31 -26 -24 -15 Q-16 -8 0 0','#284c49','#365c52',.8);l(c,'M0 0Q-25 -26 -55 -36','#789273',.8);for(let j=1;j<6;j++)l(c,'M'+(-j*8)+' '+(-j*5)+' l-8 9','#567960',.7);c.restore()}c.restore()}
function landscape(c:C,t:number){
 r(c,0,0,540,960,g(c,0,0,0,520,[[0,'#426b94'],[.47,'#d7a1a1'],[.8,'#ffc68c'],[1,'#e3bea3']]));
 e(c,435,222,62,62,'#ffe7ac');e(c,435,222,74,74,'rgba(255,215,142,.17)');
 for(let i=0;i<7;i++){const x=i*102-80- t*.9,y=100+i%3*37;p(c,'M'+x+' '+y+' q46 -15 105 -5 q-48 12 -105 5','#e7b9b0')}
 p(c,'M0 272 L39 244 60 252 96 233 149 258 201 247 244 271 304 252 352 270V295H0Z','#756f86');
 r(c,0,277,540,180,g(c,0,277,0,457,[[0,'#6ca8b1'],[1,'#287b8a']]));
 for(let i=0;i<22;i++){let x=(i*67+11)%560,y=282+(i*29)%130;l(c,'M'+x+' '+y+' q18 -3 42 0','rgba(242,232,189,.43)',1)}
 p(c,'M0 419 L170 301 317 301 540 440V780H0Z','#b69a83');
 p(c,'M-60 670 L207 307H308L604 670Z',g(c,0,300,0,670,[[0,'#636377'],[1,'#383d51']]));
 l(c,'M-20 669L211 308M560 669L305 308','#d9c6a9',3);
 for(let i=0;i<11;i++){let z=((i/11+t*.22)%1+1)%1;let y=310+z*z*350,dy=2+z*28;let x=257+z*8;p(c,'M'+(x-1-z*2)+' '+y+' h'+(2+z*4)+' l2 '+dy+' h-'+(4+z*4)+'Z','#e7c89b')}
 // moving palms are reset only beyond the visible window, at the vanishing point
 for(let side of [-1,1])for(let i=0;i<9;i++){let z=((i/9+t*.12)%1+1)%1;let x=258+side*(52+z*z*350),y=313+z*z*286;palm(c,x,y,.13+z*z*1.65,side*.08)}
 // rail and distant architecture
 l(c,'M0 363L185 305M355 305L540 356','#efcfac',3);l(c,'M0 374L185 308M355 308L540 367','#8e7c7b',3);
}
function seat(c:C,x:number){
 c.save();c.translate(x,0);
 p(c,'M-99 448 Q-94 408 -70 396 H70Q94 412 98 450 L112 721 Q91 763 0 765 Q-91 763 -112 721Z',g(c,-95,420,95,760,[[0,'#59454b'],[.4,'#352f3d'],[1,'#171f30']]),ink,3);
 p(c,'M-77 421Q-87 393 -73 338 Q-65 316 -38 315H38Q68 317 74 343L77 421Z','#2e2e3c',ink,3);
 p(c,'M-60 413V355Q-60 337 -39 336H39Q58 336 60 355V413Z','#45404a','#83706c',1.1);
 l(c,'M-82 448Q-65 499 -69 690M82 448Q65 499 69 690','#98766c',1.4);
 for(let i=0;i<11;i++){let y=468+i*19;l(c,'M-55 '+y+'H55','#4d4149',.8)}
 p(c,'M-106 696Q0 664 106 696L119 775H-119Z','#312e3a',ink,2.4);c.restore()
}
function neck(c:C,skin:string){p(c,'M-25 -42L-27 4 Q-23 23 0 27 Q20 23 28 4 L24 -42Z',skin,ink,1.8);p(c,'M-25 -40L24 -42 25 -11 Q0 -3 -25 -21Z','#9a655e')}
function head(c:C,t:number,lena:boolean,turn:number){
 c.save();c.translate(turn*7,0);c.rotate(turn*.055);c.scale(1-Math.abs(turn)*.045,1);
 const skin=lena?'#dca47f':'#bd896c',light=lena?'#f4c59d':'#dfaa83',dark=lena?'#a56b60':'#8c5a50';
 if(lena){p(c,'M-49 -60Q-64 -116 -17 -133Q29 -148 56 -110Q78 -80 62 -13L81 35Q51 56 33 37L24 -13 -25 -9 -44 51Q-68 43 -68 18Z','#35272e',ink,2);l(c,'M-50 -54Q-61 -98 -27 -118M-45 19Q-54 -7 -46 -38','#a2695b',2)}
 else p(c,'M-49 -77Q-58 -119 -21 -131Q21 -142 47 -110L55 -57L42 -38 -39 -37Z','#342b2c',ink,2);
 // ears and human face silhouette
 e(c,-48,-55,9,15,skin,ink);e(c,48,-55,9,15,skin,ink);l(c,'M-50 -60q7 -5 5 7M50 -60q-7 -5 -5 7',dark,1.4);
 p(c,lena?'M-48 -91Q-38 -119 0 -120Q39 -119 48 -91L47 -45Q43 -17 22 -2Q3 13 -15 3Q-41 -11 -47 -43Z':'M-47 -96Q-36 -122 0 -121Q36 -121 48 -93L47 -45Q44 -18 25 -4Q0 10 -24 -4Q-43 -17 -47 -45Z',g(c,-50,-100,55,0,[[0,light],[.52,skin],[1,dark]]),ink,1.8);
 p(c,'M29 -110Q47 -93 47 -66L44 -36Q37 -12 19 -3Q32 -26 30 -47L23 -57 30 -71Z',dark);
 p(c,'M-42 -52Q-33 -42 -20 -42L-9 -34Q-26 -34 -35 -25Q-41 -34 -42 -52Z',lena?'#e4ad8b':'#c99875');
 p(c,'M-6 -76Q4 -76 7 -70L12 -48Q4 -45 -3 -48L-8 -52Z',light);
 // eyebrows/eye lids: continuous blink, iris and upper lash
 const b=softBlink(t,lena?[1.24,4.1,7.56,9.3]:[2.05,5.25,8.6]);
 for(const side of [-1,1]){
  const x=side*20,ey=-69;const gaze=turn*3+(lena?Math.sin(t*.8):2.5);
  p(c,'M'+(x-12)+' '+(ey-8)+' Q'+x+' '+(ey-14-side*turn*2)+' '+(x+12)+' '+(ey-8)+' L'+(x+11)+' '+(ey-5)+' Q'+x+' '+(ey-10)+' '+(x-11)+' '+(ey-5)+'Z',lena?'#483036':'#493631');
  const h=4.8*(1-b);
  p(c,'M'+(x-12)+' '+ey+' Q'+x+' '+(ey-h*2)+' '+(x+12)+' '+ey+' Q'+x+' '+(ey+h*1.4)+' '+(x-12)+' '+ey+'Z','#f1e4ce',ink,.85);
  if(h>.7){c.save();c.clip(new Path2D('M'+(x-12)+' '+ey+' Q'+x+' '+(ey-h*2)+' '+(x+12)+' '+ey+' Q'+x+' '+(ey+h*1.4)+' '+(x-12)+' '+ey+'Z'));e(c,x+gaze,ey,4.7,5.4,lena?'#64746b':'#785a42');e(c,x+gaze,ey,2.25,3.8,ink);e(c,x+gaze-1.6,ey-2,1.25,1.15,'#fef4d4');c.restore()}
  l(c,'M'+(x-12)+' '+ey+'Q'+x+' '+(ey-h*2)+' '+(x+12)+' '+ey,ink,lena?1.8:1.35);
  l(c,'M'+(x-10)+' '+(ey+7)+'q10 3 19 0',dark,.8)
 }
 l(c,'M-4 -64Q-5 -54 -10 -46Q-5 -42 0 -44M4 -44Q11 -42 12 -47',shade,1.1);
 p(c,lena?'M-15 -28Q-7 -32 0 -30Q7 -32 15 -28Q6 -21 0 -22Q-7 -21 -15 -28Z':'M-15 -29Q0 -32 14 -28Q0 -25 -15 -29Z',lena?'#aa5659':'#8d5d55',ink,.75);
 l(c,'M-13 -28Q0 -26 13 -28','#69454a',1.1);l(c,'M-7 -17Q0 -15 7 -17',dark,.8);
 if(lena){
  p(c,'M-50 -80Q-63 -118 -20 -135Q23 -145 48 -113Q62 -95 52 -67L42 -90Q18 -99 8 -117Q-13 -93 -45 -90Z','#392a31',ink,1.8);
  l(c,'M-43 -93Q-25 -106 -16 -123M-34 -99Q-6 -113 0 -128M16 -126Q45 -114 49 -89','#9f6b5b',1.7);
  l(c,'M-51 -77Q-58 -46 -57 -14M52 -65Q61 -34 55 -9','#4f3339',2.2);
  e(c,-48,-42,2.3,4.4,'#e4b46c');c.save();c.translate(45,-104);c.rotate(.12*Math.sin(t*2));for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);e(c,0,-8,4.6,10.5,'#e7a5a4','#823e55',.7)}e(c,0,0,4.2,4.2,'#f5cb6b');c.restore();
 }else{
  p(c,'M-48 -100Q-23 -123 16 -123L48 -106L48 -86Q0 -100 -49 -82Z','#823d43',ink,1.7);l(c,'M-44 -95Q0 -112 43 -96','#d38a75',2);
  for(let i=0;i<6;i++)e(c,-36+i*14,-98+(i%3)*3,1.7,1.8,'#dfb19a');
  for(let i=0;i<21;i++){let x=-34+i*3.4,y=-17+12*(1-(x/35)**2);l(c,'M'+x+' '+(y-3)+' l1 -3','#72504a',.8)}
  l(c,'M-15 -34Q-8 -37 -1 -34M2 -34Q9 -37 15 -34','#634943',1.5);
  l(c,'M-34 -41L-30 -35M34 -41L30 -35',dark,1.1);
 }
 c.restore()
}
function belt(c:C,x:number,driver:boolean){
 const s=driver?-1:1;
 p(c,'M'+(x+s*76)+' 415L'+(x+s*90)+' 421L'+(x-s*37)+' 691L'+(x-s*52)+' 682Z','#232936','#191e29',1.5);
 l(c,'M'+(x+s*81)+' 421L'+(x-s*45)+' 683','#61606a',1.2)
}
function torso(c:C,x:number,y:number,t:number,lena:boolean,lean:number){
 c.save();c.translate(x,y);c.rotate(lean);
 const skin=lena?'#dca47f':'#bd896c',shirt=lena?'#227a79':'#5f6967';
 // pelvis and thighs in a seated bend, not standing legs
 p(c,'M-68 157Q0 143 65 157L86 212Q74 242 35 237L6 210 -7 210 -42 237Q-82 235 -87 213Z',lena?'#484954':'#4a5056',ink,2.2);
 l(c,'M0 164L-7 210M-61 177Q-41 177 -29 191M62 177Q41 177 29 191','#77767b',1.1);
 neck(c,skin);
 const d='M-26 -2Q-53 4 -75 20Q-86 41 -78 68L-62 80 -55 65 -59 157Q0 175 59 157L55 65 62 80 78 68Q86 41 75 20Q53 4 26 -2L0 29Z';
 p(c,d,g(c,-72,0,70,160,[[0,lena?'#559d92':'#8b8c7c'],[.5,shirt],[1,lena?'#154f5a':'#3b454d']]),ink,2);
 if(lena){
 c.save();c.clip(new Path2D(d));for(let i=0;i<21;i++){let x=-72+(i%5)*34,y=13+Math.floor(i/5)*35;c.save();c.translate(x,y);c.rotate((i%3-1)*.52);l(c,'M0 13Q-1 0 9 -14','#bed3a2',1);for(let k=0;k<4;k++){p(c,'M'+k+' '+(-k*5)+' q-12 -4 -14 -12 q11 2 14 12M'+k+' '+(-k*5)+' q13 3 15 -7 q-10 -1 -15 7','#8cb79a')}c.restore()}c.restore();
 p(c,'M-26 -3L0 29 -15 47 -41 12Z','#74a99b',ink,1.2);p(c,'M26 -3L0 29 14 47 41 12Z','#488e83',ink,1.2)
 }else{
 p(c,'M-27 0L0 27 -21 45 -44 12Z','#a0a18b',ink,1.2);p(c,'M27 0L0 27 21 45 44 12Z','#737c71',ink,1.2);
 p(c,'M-47 57H-9V93H-47Z','#69766d','#343d43',1.1);l(c,'M-47 64H-9M19 58H50V91H19Z','#343d43',1.1);p(c,'M-45 102l19 -6 15 11 -4 17 -31 5Z','rgba(38,42,45,.26)');
 }
 l(c,'M0 30V154','#374d51',1.3);for(let i=0;i<5;i++)e(c,0,50+i*21,2.2,2.2,'#c7b28e');
 l(c,'M-53 76Q-44 97 -48 125M51 79Q42 105 48 140','#31555a',1.2);
 c.restore();
}
function arm(c:C,s:Joint2,target:Joint2,skin:string,bend:1|-1,upper=82,lower=80){
 const a=armIK(s,target,upper,lower,bend),pts=[a.shoulder,a.elbow,a.hand];
 stroke(c,pts,ink,27);stroke(c,pts,skin,23);
 stroke(c,[{x:a.elbow.x-4,y:a.elbow.y-3},{x:a.hand.x-3,y:a.hand.y-3}],'rgba(255,220,181,.24)',5);
 return a.hand;
}
function hand(c:C,h:Joint2,angle:number,skin:string){c.save();c.translate(h.x,h.y);c.rotate(angle);
 p(c,'M-10 -4Q-9 -15 -3 -16Q2 -17 4 -11L11 -11Q15 -5 12 4L6 13Q-4 16 -11 8Z',skin,ink,1.5);
 l(c,'M-3 -10L5 -5M-4 -4L6 1M-5 2L5 7','#93665b',.85);c.restore()}
function cockpit(c:C,t:number){
 landscape(c,t);
 // window frame and upholstery; camera points back from dashboard, not through the windshield
 p(c,'M0 0H540V184Q470 171 430 177H110Q52 171 0 199Z',g(c,0,0,0,200,[[0,'#232a3c'],[.65,'#53484e'],[1,'#262632']]),ink,3);
 p(c,'M0 145Q66 120 135 136H405Q474 120 540 145V185Q467 161 407 169H133Q65 161 0 185Z','#373240',ink,2);
 p(c,'M0 187L47 182 88 474 55 741H0ZM540 187L493 182 452 474 485 741H540Z','#33313e',ink,3);
 l(c,'M41 188L73 459M499 188L467 459','#a68a7a',2);
 p(c,'M0 476Q270 429 540 476V760H0Z','#282b38');
 p(c,'M51 472Q270 443 489 472L476 510H64Z','#55505a',ink,2);
 seat(c,145);seat(c,395);
 const sway=2.2*Math.sin(t*1.8)+.75*Math.sin(t*6.4),bob=.9*Math.sin(t*5.2);
 const turn=.32*Math.sin(t*.93)+.18*Math.sin(t*1.64);
 const look=smooth01((t-2.8)/.8)*(1-smooth01((t-5.3)/.85));
 c.save();c.translate(sway,bob);
 torso(c,145,482,t,false,-.025*look);torso(c,395,482,t,true,.018*turn);
 c.save();c.translate(145+look*4,468);head(c,t,false,look*.85);c.restore();
 c.save();c.translate(395+turn*3,468);head(c,t,true,turn*.7);c.restore();
 belt(c,145,false);belt(c,395,true);
 // passenger hands stay on his lap, then right hand gestures toward the road
 const px=145+28*look,py=675-60*look;
 hand(c,arm(c,{x:82,y:533},{x:112,y:674},'#bd896c',1,77,76),.2,'#bd896c');
 hand(c,arm(c,{x:210,y:533},{x:px,y:py},'#bd896c',-1,86,86),-.4*look,'#bd896c');
 c.restore();
 // steering column and dashboard in foreground conceal lower limbs
 const wx=393,wy=660,wr=67,angle=.32*Math.sin(t*1.15)+.09*Math.sin(t*2.7);
 p(c,'M0 734Q105 713 211 725Q369 689 540 729V960H0Z',g(c,0,715,0,960,[[0,'#45414d'],[.3,'#222a38'],[1,'#141d2b']]),ink,3);
 l(c,'M0 751Q110 731 211 745Q374 706 540 746','#b08b75',2);
 p(c,'M332 725L349 660H438L457 725Z','#222631',ink,2);
 c.save();c.translate(wx,wy);c.rotate(angle);
 e(c,0,0,wr,wr,'rgba(30,34,43,.12)',ink,15);e(c,0,0,wr,wr,'rgba(0,0,0,0)','#665c5d',9);
 l(c,'M-63 -6H63M0 10V63','#252934',16);l(c,'M-60 -7H60M0 10V59','#80746a',3);e(c,0,0,22,18,'#383b45',ink,2);e(c,0,0,7,5,'#cc9e65');
 c.restore();
 const grip=(a:number)=>({x:wx+wr*Math.cos(a+angle),y:wy+wr*Math.sin(a+angle)});
 const L=grip(Math.PI*1.08),R=grip(-.08*Math.PI);
 // fixed wheel-relative targets; no floating or detached hands
 hand(c,arm(c,{x:329+sway,y:535+bob},L,'#dca47f',1,72,72),angle+.2,'#dca47f');
 hand(c,arm(c,{x:461+sway,y:535+bob},R,'#dca47f',-1,72,72),angle-.2,'#dca47f');
 // instrument cluster, air vents and physical details
 p(c,'M276 779Q277 746 315 741H469Q506 747 506 779V838H276Z','#151d2b','#66606a',2);
 for(let j=0;j<2;j++){let cx=342+j*99,cy=787;e(c,cx,cy,34,34,'#1b2b39','#928d85',2);for(let i=0;i<=10;i++){let a=2.4+i*.44;l(c,'M'+(cx+26*Math.cos(a))+' '+(cy+26*Math.sin(a))+'L'+(cx+31*Math.cos(a))+' '+(cy+31*Math.sin(a)),'#d2d7ca',1.4)}let a=3.9+.3*Math.sin(t*.8+j);l(c,'M'+cx+' '+cy+'L'+(cx+25*Math.cos(a))+' '+(cy+25*Math.sin(a)),'#e69b63',2.2);e(c,cx,cy,3,3,'#d9b48d')}
 p(c,'M32 772H240V846H32Z','#151f2c','#6c686c',2);
 for(let i=0;i<6;i++)l(c,'M42 '+(782+i*10)+'H229','#4c5d66',3);
 p(c,'M32 865H240V925H32Z','#17222f','#7d6861',2);c.font='15px monospace';c.fillStyle='#9fc8b9';c.fillText('FM   98.6',48,890);l(c,'M48 905H224','#436169',1);e(c,218,881,5,5,'#c99562');
 // reflected passing sunlight; soft continuous gradients, no strobing
 const light=.065+.025*Math.sin(t*1.15);c.save();c.globalAlpha=light;
 p(c,'M-20 190L130 190 535 730H380Z',g(c,40,220,420,720,[[0,'rgba(255,223,157,0)'],[.5,'#ffe2a1'],[1,'rgba(255,223,157,0)']]));c.restore();
}
export class SanLagunaDrive extends Stage{
 constructor(canvas:HTMLCanvasElement){super(canvas,{duration:10,width:1080,height:1920,fps:30,substeps:2,preroll:0});}
 protected update(_t:number,_dt:number){}
 protected draw(t:number,_frame:number){const c=this.ctx;c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';
 r(c,0,0,540,960,'#182133');
 // One deliberate continuous push-in, avoids discontinuities between unapproved shots.
 const u=smooth01(t/10),z=1+.09*u;c.translate(270,480);c.scale(z,z);c.translate(-270-13*u,-480+13*u);cockpit(c,t);c.restore();
 c.save();c.scale(2,2);const v=c.createRadialGradient(270,475,245,270,475,550);v.addColorStop(0,'rgba(17,21,31,0)');v.addColorStop(1,'rgba(15,18,28,.32)');r(c,0,0,540,960,v);c.restore();}
}
