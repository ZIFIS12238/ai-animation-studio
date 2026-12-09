import { Stage, Mixer, voice, type Stereo } from '../../src';

const ink='#25242e', skin='#e6b28a', skin2='#c99270', teal='#357d87', gold='#d9a441';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(a:number,b:number,t:number)=>{const u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
const pulse=(a:number,b:number,c:number,d:number,t:number)=>ease(a,b,t)*(1-ease(c,d,t));
const talk=(t:number,a:number,b:number)=>t>=a&&t<b;
type C=CanvasRenderingContext2D;
function path(c:C,d:string,f:string,s=ink,w=2.5){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function box(c:C,x:number,y:number,w:number,h:number,r:number,f:string,s=ink,l=2.5){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=l;c.stroke()}}
function oval(c:C,x:number,y:number,rx:number,ry:number,f:string,s=ink,w=2){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function line(c:C,pts:number[],color=ink,w=2){c.beginPath();c.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.strokeStyle=color;c.lineWidth=w;c.stroke()}
function limb(c:C,pts:number[],color:string,w:number){line(c,pts,ink,w+5);line(c,pts,color,w)}
function shadow(c:C,x:number,y:number,rx:number,ry:number){oval(c,x,y,rx,ry,'rgba(39,30,39,.2)','')}
function room(c:C,t:number){
 const g=c.createLinearGradient(0,0,960,470);g.addColorStop(0,'#d4c6ad');g.addColorStop(1,'#aa9c91');c.fillStyle=g;c.fillRect(0,0,960,540);
 box(c,0,388,960,152,0,'#77665d','');
 for(let i=0;i<8;i++)line(c,[i*170-120,388,i*235-300,540],'#665951',1.5);
 for(let y=414;y<540;y+=31)line(c,[0,y,960,y],'#665951',1.2);
 box(c,0,376,960,13,0,'#958071','#69594e',1.5);
 // wallpaper stripes and damage
 for(let x=14;x<960;x+=44){line(c,[x,0,x,376],'rgba(116,92,80,.11)',1); }
 path(c,'M 30 180 L 50 177 43 199 55 215 27 224 Z','#a89a89','#a89a89',1);
 line(c,[830,36,820,49,830,62,816,77],'#9c8c7d',1.5);
 // window and night skyline
 box(c,75,35,285,195,5,'#615653',ink,3);box(c,85,45,265,172,1,'#344c70',ink,2);
 c.save();c.beginPath();c.rect(87,47,261,168);c.clip();
 const sky=c.createLinearGradient(0,45,0,217);sky.addColorStop(0,'#293b60');sky.addColorStop(1,'#88728a');c.fillStyle=sky;c.fillRect(86,45,264,172);
 oval(c,302,78,19,19,'#e1d6b7','');
 for(let i=0;i<11;i++){let x=88+i*25,h=33+(i*37%83);box(c,x,216-h,23,h,0,i%2?'#39425b':'#41465a','');for(let j=0;j<4;j++)for(let k=0;k<2;k++)if((i+j+k)%3!==0&&j*14+12<h)box(c,x+5+k*10,224-h+j*14,4,6,0,'#c7ab79','');}
 c.restore();line(c,[217,46,217,217],'#615653',9);line(c,[85,133,350,133],'#615653',8);box(c,65,215,305,15,3,'#9b8771',ink,2);
 // curtains
 path(c,'M65 22 H108 Q120 104 102 173 L120 235 H63 Q78 160 60 101 Z','#a3776e','#6d5351',2);
 path(c,'M327 22 H370 L379 229 H325 L341 169 Q323 105 327 22 Z','#a3776e','#6d5351',2);
 line(c,[54,25,383,25],'#4f4548',6);
 // framed picture, clock, shelf
 box(c,411,58,98,78,3,'#8a6e58','#54483d',3);box(c,420,67,80,60,1,'#e0cba7','');
 path(c,'M422 121 L446 83 462 108 480 91 498 121 Z','#78877d','');oval(c,480,81,8,8,'#d7a56c','');
 oval(c,730,76,33,33,'#88756b',ink,3);oval(c,730,76,27,27,'#e4d6be','');line(c,[730,59,730,76,744,81],ink,3);
 box(c,809,117,127,11,2,'#796253','#55463f',2);
 for(let i=0;i<5;i++)box(c,820+i*15,80+(i%3)*8,13,37-(i%3)*8,1,['#67767b','#9b6b5b','#b8a47a'][i%3], '#594e47',1);
 oval(c,913,105,14,12,'#b49a79',ink,1.5);path(c,'M913 97 Q887 70 908 72 Q925 75 913 97 M914 98 Q939 70 940 89 Q931 98 914 98','#788c72','#536653',1);
 // rug and couch
 oval(c,425,473,332,51,'#a08b82','');oval(c,425,473,305,43,'#8d7872','');shadow(c,257,452,213,19);
 box(c,56,296,393,147,24,'#415b59');box(c,69,273,367,110,24,'#58716c');
 box(c,83,287,171,91,16,'#65837b','#425a56',2);box(c,260,287,162,91,16,'#65837b','#425a56',2);
 box(c,73,365,358,47,15,'#68867e','#3d5551',2);
 box(c,48,344,52,94,15,'#58716c');box(c,415,344,48,94,15,'#58716c');
 box(c,78,432,28,21,3,'#544740');box(c,403,432,28,21,3,'#544740');
 path(c,'M104 310 Q135 289 158 306 L174 344 Q141 364 107 344 Z','#a36e65','#6e5553',2);
 // side table and lamp
 shadow(c,483,431,48,9);box(c,442,338,94,89,6,'#8d7059');box(c,436,330,105,12,3,'#b08c6b');box(c,452,350,73,26,3,'#a18265','#665246',2);oval(c,488,363,5,4,'#c8af85');
 const on=ease(11.1,11.23,t);
 if(on>0){const light=c.createRadialGradient(487,276,12,487,276,175);light.addColorStop(0,'rgba(255,215,135,'+(on*.32)+')');light.addColorStop(1,'rgba(255,215,135,0)');c.fillStyle=light;c.fillRect(300,85,370,370)}
 oval(c,488,327,26,6,'#6c5750');box(c,484,274,8,53,2,'#987b55',ink,1.7);
 path(c,'M464 239 H510 L526 282 H448 Z',on>.5?'#ffd98c':'#b9a17c','#554a46',2.5);line(c,[459,273,515,273],on>.5?'#f7b964':'#9a866a',2);
 // TV console and television
 shadow(c,800,442,128,14);box(c,724,348,193,85,8,'#705a4d');box(c,715,339,208,15,3,'#9b795d');box(c,737,364,82,48,3,'#816754','#4d403b',2);box(c,825,364,79,48,3,'#816754','#4d403b',2);oval(c,811,389,3,7,'#c1aa82');oval(c,833,389,3,7,'#c1aa82');
 box(c,726,205,185,132,13,'#343746',ink,3.5);box(c,736,215,148,105,10,'#191e2a','#171923',2);oval(c,897,246,7,7,'#77757b');oval(c,897,272,5,5,'#77757b');
 const flicker=t<1.3?(t<.6?.7:(Math.floor(t*22)%3===0?1:.12)):0;
 if(flicker){c.save();c.beginPath();c.roundRect(738,217,144,101,8);c.clip();c.fillStyle='rgba(146,192,209,'+flicker*.55+')';c.fillRect(738,217,144,101);for(let i=0;i<13;i++){let x=(i*89+Math.floor(t*30)*37)%144;line(c,[738+x,219+i*8,882,219+i*8],'rgba(234,238,226,.5)',1.5)}c.restore()}
 path(c,'M741 225 L780 218 745 253 Z','rgba(255,255,255,.07)','');
 line(c,[906,432,918,456,886,473,932,488],'#332f36',3);
 // boxes, stray sock
 box(c,18,444,62,43,2,'#aa9069','#5a4d43',2);line(c,[18,454,80,454,48,442,48,487],'#7a664e',1.5);
 path(c,'M595 466 Q610 455 621 461 L634 474 Q628 484 609 482 L594 477 Z','#a9a1a0','#665d60',1.5);
}
function face(c:C,t:number,max:boolean,speaking:boolean,angry:number,gaze:number){
 const sk=max?skin:skin2;
 // distinctive head silhouette, ear and hair
 path(c,max?'M-41 -53 Q-49 -12 -36 28 Q-22 49 9 44 Q36 40 41 12 L42 -43 Q15 -72 -41 -53Z':'M-34 -58 Q-43 -27 -36 17 L-22 43 Q4 49 26 30 L36 -40 Q18 -65 -34 -58Z',sk);
 oval(c,max?-40:34,0,8,13,sk);line(c,max?[-43,-3,-38,3]:[36,-4,32,3],'#a46b55',1.5);
 path(c,max?'M-42 -19 L-47 -40 -56 -47 -43 -50 -46 -63 -24 -60 -15 -73 3 -63 19 -72 29 -60 49 -52 39 -26 30 -43 8 -40 -8 -47 -28 -34 Z':'M-36 -23 L-40 -48 Q-28 -73 7 -70 Q37 -66 41 -46 L36 -26 25 -45 -19 -44 -30 -24 Z',max?'#33313a':'#493932');
 // cel shade, eyebrows, eyes
 path(c,max?'M-35 14 Q-20 33 8 35 Q28 32 39 15 Q32 42 9 44 Q-22 49 -35 29Z':'M-32 19 Q-3 40 25 25 L18 37 Q2 49 -21 42Z',max?'#c79372':'#ae765d','');
 const blink=Math.abs(t-(max?4.8:1.75))<.075||Math.abs(t-(max?12.2:13.6))<.075;
 const eyeH=blink?1:(max?6+angry*3:10);
 for(const x of [-16,15]){oval(c,x,-16,11,eyeH,'#faf2df',ink,1.7);if(!blink)oval(c,x+gaze*4,-16,3.4,4.2,ink,'');}
 line(c,[-27,-29+angry*5,-8,-31-angry*2],ink,3.8);line(c,[4,-31-angry*2,24,-29+angry*5],ink,3.8);
 path(c,max?'M0 -12 Q9 0 15 3 Q12 9 4 7':'M-4 -12 L-16 5 Q-11 12 -2 8','',ink,2);
 if(max){for(let i=0;i<11;i++){const x=-23+i*4.4;line(c,[x,29+Math.sin(i*.8)*3,x+1,32+Math.sin(i*.8)*3],'#80645c',1)}}
 const m=speaking?Math.max(2,Math.abs(Math.sin(t*23+Math.sin(t*8)))*8):0;
 if(m>0){oval(c,0,23,13,m,'#542f36',ink,1.6);if(m>5)box(c,-8,17,16,3,1,'#f6eadb','')}
 else path(c,max&&t>12.5?'M-14 23 Q2 33 17 18':'M-13 23 Q0 20 13 23','',ink,2.4);
}
function maxActor(c:C,t:number){
 const speaking=talk(t,5.3,7.5)||talk(t,13,14.5), lift=pulse(5.15,5.6,7.7,8.2,t)+pulse(10.55,11.0,12.5,13,t), click=pulse(10.99,11.1,11.15,11.26,t);
 c.save();c.translate(260,386);
 // seated legs
 limb(c,[-33,-7,-2,10,65,38,77,66],'#414052',32);limb(c,[4,-6,39,8,102,25,115,53],'#51505f',31);
 box(c,61,59,47,17,8,'#c3b9ab');box(c,101,46,45,17,8,'#c3b9ab');
 c.save();c.rotate(-.16+Math.sin(t*2.2)*.012);
 limb(c,[-30,-73,-55,-28,-28,-11],skin,17);
 path(c,'M-41 -92 Q-18 -109 22 -95 L48 -68 35 -43 26 -49 39 -4 Q2 11 -41 -5 L-45 -48 -59 -55 -55 -79 Z',gold);
 path(c,'M-42 -48 Q-18 -7 33 -13 L39 -4 Q0 11 -41 -5 Z','#bb8936','');line(c,[-26,-7,11,-4], '#9b732f',1.5);
 box(c,-10,-112,24,29,6,skin);
 c.save();c.translate(0,-143);c.rotate(.06+ease(12.5,13,t)*.06);face(c,t,true,speaking,speaking?.35:0,t>11.2&&t<12.5?1:.8);c.restore();
 const hx=78+lift*16, hy=-18-lift*56;
 limb(c,[28,-65,48,-34,hx,hy],skin,17);oval(c,hx,hy,12,10,skin);
 c.save();c.translate(hx+12,hy-3);c.rotate(-.18-lift*.25);box(c,-4,-7,38,16,4,'#373840');box(c,18,-4,7,7,2,click>.3?'#e57c6c':'#ab655d','');for(let i=0;i<3;i++)oval(c,2+i*5,0,1.5,1.5,'#b1afb4','');c.restore();
 oval(c,hx+7+click*7,hy-7,7,5,skin,ink,1.4);c.restore();c.restore();
}
function igorActor(c:C,t:number){
 const speaking=talk(t,2.2,4.5)||talk(t,8.3,10), gesture=pulse(2.0,2.35,4.7,5.1,t)+pulse(8.05,8.5,12.5,13,t);
 const startled=pulse(.57,.72,.83,1.0,t), lean=gesture*.08;
 c.save();c.translate(645,442);
 shadow(c,0,0,57,9);
 limb(c,[-17,-119,-25,-62,-27,-12],'#61616c',25);limb(c,[15,-119,26,-65,31,-12],'#555561',25);
 box(c,-49,-15,43,17,7,'#a29689');box(c,11,-15,45,17,7,'#a29689');line(c,[-45,-2,-10,-2],ink,2);line(c,[15,-2,52,-2],ink,2);
 c.translate(0,-119);c.rotate(-lean);
 // rear arm
 limb(c,[32,-96,55,-60,46,-24],teal,23);oval(c,46,-23,10,12,skin2);
 path(c,'M-29 -121 Q-8 -134 26 -121 L42 -100 32 -78 32 1 Q0 10 -36 0 L-33 -83 -46 -95 Z',teal);
 path(c,'M20 -100 L32 -78 32 1 11 5 Q24 -40 20 -100Z','#28616d','');
 path(c,'M-25 -117 Q-45 -147 -8 -145 Q30 -151 36 -119 L13 -101 -10 -111 Z','#28616d');
 line(c,[1,-104,-5,-80], '#c3c0ab',2);line(c,[12,-104,17,-83], '#c3c0ab',2);
 path(c,'M-16 -32 H18 L24 -13 H-23 Z','#408995','#28616d',1.8);
 box(c,-9,-145,23,30,5,skin2);
 c.save();c.translate(-1,-172-startled*6);c.rotate(-.05-gesture*.09);face(c,t,false,speaking,gesture,-.9);c.restore();
 const hx=-49-gesture*49,hy=-29-gesture*52-startled*24;
 limb(c,[-31,-97,-54,-64,hx,hy],teal,23);
 oval(c,hx,hy,12,11,skin2);if(gesture>.25){limb(c,[hx-4,hy-4,hx-19,hy-13],skin2,7);line(c,[hx-2,hy+3,hx+4,hy+7], '#9e6552',1.5)}
 c.restore();
}
function foreground(c:C){shadow(c,386,488,146,17);path(c,'M278 434 L503 434 533 454 263 454 Z','#a38263',ink,2.5);box(c,263,453,270,12,3,'#735d4e');limb(c,[290,465,284,499],'#735d4e',9);limb(c,[506,465,513,499],'#735d4e',9);
 path(c,'M294 421 L386 414 410 434 313 444 Z','#c3a778', '#6c5746',2);path(c,'M313 444 L410 434 409 440 314 450 Z','#a68a62','#6c5746',1.5);oval(c,351,430,16,6,'#a56b53','');
 box(c,449,416,24,25,4,'#ded1b6');oval(c,461,416,12,4,'#5b4038');path(c,'M473 420 Q489 420 482 432 Q479 437 473 434','',ink,2.5);
}
const dialogue=[{a:2.2,b:4.5,who:'ИГОРЬ',text:'Ты опять сломал телевизор?'},{a:5.3,b:7.5,who:'МАКС',text:'Не сломал. Он просто устал работать.'},{a:8.3,b:10,who:'ИГОРЬ',text:'Так включи его обратно!'},{a:13,b:14.5,who:'МАКС',text:'Ну вот. Уже светлее.'}];
export class AdultSitcomScene extends Stage{
 constructor(canvas:HTMLCanvasElement){super(canvas,{duration:15,width:1920,height:1080,fps:30,preroll:0});}
 protected start():void{}
 protected update():void{}
 protected draw(_t:number,frame:number):void{
 const t=frame/30,c=this.ctx;c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';
 const igor=(t>=2&&t<5)||(t>=8&&t<10.5),max=t>=5&&t<8;
 if(igor||max){const z=1.62,x=igor?625:300,y=igor?260:300;c.translate(480,270);c.scale(z,z);c.translate(-x,-y);}
 room(c,t);maxActor(c,t);igorActor(c,t);foreground(c);c.restore();
 c.save();c.scale(2,2);
 const d=dialogue.find(v=>talk(t,v.a,v.b));if(d){c.font='600 25px Arial, sans-serif';c.textAlign='center';const w=c.measureText(d.text).width+44;box(c,480-w/2,478,w,47,8,'rgba(22,22,32,.87)','');c.fillStyle='#fff7e7';c.fillText(d.text,480,509);}
 c.restore();
 }
 soundtrack(sr:number):Stereo{
 const m=new Mixer(this.videoLength,sr).bus('air',{gain:.25,reverb:0}).bus('fx',{gain:.85,reverb:.04});
 m.add('air',0,voice.noise({duration:15,seed:42,filter:'lowpass',freq:160,q:.7,level:.12},sr),{gain:.25});
 m.add('fx',.62,voice.noise({duration:.58,seed:12,filter:'bandpass',freq:1800,q:.8,attack:.01,decay:.15},sr),{gain:.48,pan:.55});
 m.add('fx',1.25,voice.thump({duration:.18,seed:3,from:170,to:48,sweep:.04,decay:.07,click:.25},sr),{gain:.5,pan:.55});
 m.add('fx',11.1,voice.thump({duration:.09,seed:19,from:420,to:120,sweep:.025,decay:.025,click:.8},sr),{gain:.48,pan:-.15});
 m.add('fx',11.15,voice.noise({duration:.19,seed:32,filter:'bandpass',freq:2100,q:2,attack:.01,decay:.07},sr),{gain:.18});
 return m.render({reverb:{room:.35,damp:.7,width:.8},ceiling:-1.5,master:.9,fadeIn:.05,fadeOut:.2});
 }
}
