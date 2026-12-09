import {Stage} from '../../src';
import {smooth01} from '../../src/rig/SeatedIK';
import {p,l,e,r,g,palm,landscape,head,arm,hand,cockpit,ink} from './art';
import {TIMELINE} from './timeline';
type C=CanvasRenderingContext2D;
type Role='lena'|'rico'|'vince'|'sheriff';
const W=540,H=960, mix=(a:number,b:number,u:number)=>a+(b-a)*u;
const step=(u:number,a:number,b:number)=>smooth01((u-a)/(b-a));
function txt(c:C,s:string,x:number,y:number,size=20,color='#f3dfb9',align:CanvasTextAlign='center',weight=700){c.font=weight+' '+size+'px Arial, sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)}
function rect(c:C,x:number,y:number,w:number,h:number,rad:number,f:string,s='',sw=1.5){c.beginPath();c.roundRect(x,y,w,h,rad);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=sw;c.stroke()}}
function ellipseShadow(c:C,x:number,y:number,rx:number,ry:number){e(c,x,y,rx,ry,'rgba(16,22,32,.33)')}
function car(c:C,x:number,y:number,s:number,t:number,kind='orange',moving=false,open=0){
 c.save();c.translate(x,y);c.scale(s,s);
 const base=kind==='orange'?'#bc5937':kind==='purple'?'#605278':kind==='police'?'#576d80':'#48777c',lit=kind==='orange'?'#f6ac6c':kind==='purple'?'#a699c2':'#a0b7bc';
 ellipseShadow(c,0,53,169,17);
 // far tyres, body and articulated near wheels
 for(const X of [-112,106]){e(c,X,39,26,30,'#171c27',ink,2.4);e(c,X,39,21,24,'#333844','#100f16',1.8)}
 p(c,'M-165 -2L-137 -22 -74 -31 -39 -70Q13 -84 65 -70L113 -29 156 -18 174 5 168 39Q155 48 137 48H-143L-174 33Z',g(c,0,-80,0,53,[[0,lit],[.4,base],[.74,base],[1,'#48333b']]),ink,2.6);
 p(c,'M-74 -31L-34 -66Q11 -77 61 -65L103 -30Z','#283b4b',ink,2.2);
 p(c,'M-67 -35L-30 -62Q-12 -67 4 -67L2 -35Z',g(c,-60,-66,10,-32,[[0,'#c7c5b7'],[1,'#4e6775']]),ink,1);
 p(c,'M9 -67Q35 -68 57 -62L93 -34H8Z',g(c,12,-65,86,-32,[[0,'#9bacae'],[1,'#354759']]),ink,1);
 l(c,'M6 -66L3 25M105 -29L95 24M-71 -30L-65 25','#432c38',1.5);
 p(c,'M-160 -7Q-84 -23 -40 -22H113L157 -10 161 3Q10 -7 -160 4Z',lit);
 l(c,'M-151 14Q2 3 154 14','#ebad81',1.5);
 p(c,'M-174 21L-141 28 -134 38H135L153 24 170 20 168 39 139 48H-143L-170 36Z','#30333e',ink,1.3);
 p(c,'M-166 -3L-142 -13 -131 -6 -144 7 -166 9Z','#fff2c7',ink,1.2);p(c,'M150 -9L166 -2 170 10 151 7Z','#e55456',ink,1.2);
 l(c,'M-58 -11H-39M25 -12H44','#f1b69b',2.2);
 for(const X of [-112,106]){c.save();c.translate(X,40);e(c,0,0,30,30,'#151c27',ink,2);e(c,0,0,20,20,'#626974','#242a34',1.7);c.rotate(moving?t*7:0);for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);p(c,'M-3 -5L-6 -18H4L5 -5Z','#b6b9b6','#434951',.8)}e(c,0,0,6,6,'#333d47');c.restore()}
 if(kind==='police'){rect(c,-38,-87,74,13,3,'#222936',ink);rect(c,-34,-85,31,9,2,Math.sin(t*7)>0?'#e26f69':'#61323d');rect(c,3,-85,29,9,2,Math.sin(t*7)<0?'#8fdbef':'#3e5a80');txt(c,'POLICE',6,11,13,'#dbe1dc');}
 if(open>0){c.save();c.translate(113,-29);c.rotate(-open*1.05);p(c,'M0 -3L59 -3 63 7 0 9Z',base,ink,2);c.restore()}
 c.restore()
}
function place(c:C,t:number,kind:'coast'|'garage'|'casino'|'bar'|'finish'){
 if(kind==='coast'||kind==='bar'||kind==='finish'){
  r(c,0,0,W,H,g(c,0,0,0,850,[[0,'#365875'],[.32,'#d19995'],[.55,'#f3bf89'],[1,'#676b76']]));
  e(c,435,270,77,77,'#ffe0a2');p(c,'M0 380L65 348 116 370 176 329 255 376 310 352 401 380V430H0Z','#717383');
  r(c,0,380,W,197,g(c,0,380,0,577,[[0,'#85b9bb'],[1,'#307b89']]));
  for(let i=0;i<27;i++){let x=(i*77+Math.sin(t*.3+i)*8)%580-20,y=391+(i*29)%169;l(c,'M'+x+' '+y+'q25 -3 54 0','#aecac3',1.3)}
  p(c,'M0 545L540 536V960H0Z',g(c,0,540,0,960,[[0,'#b09a85'],[.42,'#696777'],[1,'#383c4c']]));
  l(c,'M0 558L540 548M0 574L540 565','#d2b798',3);
  for(let i=0;i<7;i++){let x=i*99-28;palm(c,x,557,1.1+(i%3)*.26,.025*Math.sin(t*.65+i))}
  p(c,'M0 657L540 627V645L0 683Z','#b8a88c');
  for(let i=0;i<8;i++){const x=i*111-48;l(c,'M'+x+' 800l68 -3','#d5bd98',4)}
  if(kind==='bar'){
    p(c,'M0 334H313V650H0Z','#d4b28e',ink,2);p(c,'M0 331L321 332 299 375H0Z','#bc5d52',ink,2);r(c,18,390,257,159,'#314450');r(c,30,401,232,133,'#6e8d90');for(let i=0;i<5;i++)l(c,'M'+(30+i*46)+' 401V533','#3a4c55',2);txt(c,'BEACH BAR',151,362,26,'#ffe1ab');r(c,18,557,257,15,'#86695e');
  }
  if(kind==='finish'){for(let i=0;i<7;i++){let x=i*81;l(c,'M'+x+' 656V585','#2f4655',4)}l(c,'M0 585H540','#d5b39a',3);}
 }else{
  const casino=kind==='casino';
  r(c,0,0,W,H,g(c,0,0,540,960,[[0,casino?'#221f39':'#34424e'],[.45,casino?'#34334b':'#56565c'],[1,'#222b36']]));
  p(c,'M0 0H540L460 247H80Z','#353641',ink,2);
  for(let i=0;i<6;i++){let y=24+i*40;l(c,'M0 '+y+'L540 '+(y+10),'#4d4d55',4)}
  p(c,'M0 246L166 310V650L0 796Z','#333c46',ink,2);
  p(c,'M540 246L374 310V650L540 796Z','#41424f',ink,2);
  p(c,'M166 310H374V650H166Z',casino?'#283346':'#77828a',ink,2);
  for(let i=0;i<7;i++)l(c,'M167 '+(327+i*44)+'H374','#3c4952',1.1);
  p(c,'M166 650H374L540 796V960H0V796Z',g(c,0,650,0,960,[[0,'#69636a'],[1,'#303846']]),ink,1.5);
  for(let i=0;i<8;i++)l(c,'M'+(180+i*25)+' 650L'+(-280+i*160)+' 960','#53535d',1.4);
  for(let i=0;i<4;i++){let y=710+i*i*18;l(c,'M0 '+y+'H540','#4d515b',1.2)}
  for(const x of [37,432]){p(c,'M'+x+' 210l58 18v485l-58 34Z','#4a4b55',ink,2);p(c,'M'+(x+3)+' 540l53 0v75l-53 20Z',casino?'#774d73':'#a88a5f');}
  if(casino){rect(c,164,258,212,37,4,'#352640','#b56e9b',2);txt(c,'LAGUNA CASINO',270,284,21,'#efadd1');r(c,90,330,6,204,'#b46e96');r(c,443,330,5,205,'#b46e96')}
  else{rect(c,166,260,207,36,3,'#3b4548','#a7aa98');txt(c,'RICO / GARAGE',270,285,22,'#d8c49c');for(let i=0;i<4;i++){r(c,103,480+i*44,55,18,'#55525a');e(c,111,489+i*44,3,3,'#d5a77d')}l(c,'M404 360V615M394 440H425','#c6a678',3)}
  for(let i=0;i<3;i++){let y=128+i*64;rect(c,200-i*30,y,140+i*60,7,3,casino?'#dca2c8':'#e0cbaa');const q=c.createRadialGradient(270,y,4,270,y,115);q.addColorStop(0,casino?'rgba(199,109,170,.10)':'rgba(250,220,172,.11)');q.addColorStop(1,'rgba(0,0,0,0)');r(c,100,y-110,340,220,q)}
 }
}
function actor(c:C,role:Role,x:number,y:number,s:number,t:number,gesture=0,turn=0,walk=0){
 const lena=role==='lena',skin=lena?'#dca47f':'#bd896c',shirt=lena?'#227a79':role==='rico'?'#606d67':role==='vince'?'#5c5268':'#ad9875',pants=role==='sheriff'?'#51483c':'#3e4655';
 const bob=Math.sin(t*2.7)*1.5+Math.abs(Math.sin(t*5))*walk*3;
 c.save();c.translate(x,y+bob);c.scale(s,s);
 ellipseShadow(c,0,352,78,10);
 for(const side of [-1,1]){
 const swing=Math.sin(t*5)*walk*side*15;
 p(c,'M'+(side*9-19)+' 163L'+(side*42+19)+' 163L'+(side*34+swing+18)+' 258L'+(side*26-swing+15)+' 335H'+(side*26-swing-16)+'L'+(side*34+swing-16)+' 258Z',pants,ink,2);
 l(c,'M'+(side*31)+' 180L'+(side*34+swing)+' 254L'+(side*26-swing)+' 329','#71737a',1.6);
 p(c,'M'+(side*26-swing-16)+' 328q-4 12 -16 17v9h55q5 -10 -10 -16l-2 -10Z','#343139',ink,2);
 }
 c.rotate(.018*Math.sin(t*1.4)+gesture*.035);
 p(c,'M-25 -37L-28 4Q0 24 28 4L25 -37Z',skin,ink,1.7);
 const d='M-26 -2Q-53 4 -75 20Q-86 41 -78 68L-62 80 -55 65 -60 166Q0 181 60 166L55 65 62 80 78 68Q86 41 75 20Q53 4 26 -2L0 29Z';
 const gl=g(c,-76,0,72,178,[[0,lena?'#77a99a':'#b2a08c'],[.36,shirt],[1,lena?'#164b57':'#363d4a']]);
 p(c,d,gl,ink,2);
 if(lena){c.save();c.clip(new Path2D(d));for(let i=0;i<24;i++){let xx=-67+(i%5)*31,yy=15+Math.floor(i/5)*33;c.save();c.translate(xx,yy);c.rotate((i%3-1)*.52);l(c,'M0 13Q-1 0 9 -14','#bed3a2',1);for(let k=0;k<4;k++)p(c,'M'+k+' '+(-k*5)+'q-12 -4 -14 -12q11 2 14 12M'+k+' '+(-k*5)+'q13 3 15 -7q-10 -1 -15 7','#8cb79a');c.restore()}c.restore();}
 p(c,'M-26 -2L0 29 -15 47 -41 12Z',lena?'#74a99b':'#a29a8c',ink,1.1);p(c,'M26 -2L0 29 15 47 41 12Z',shirt,ink,1.1);
 l(c,'M0 30V166M-53 77Q-44 97 -49 138M52 80Q43 107 49 145','#3c4b50',1.3);for(let i=0;i<5;i++)e(c,0,51+i*22,2,2,'#d4c09c');
 if(!lena){p(c,'M-47 57H-9V93H-47Z',shirt,ink,1);l(c,'M-47 64H-9M19 58H50V91H19Z','#343d43',1);if(role==='rico')p(c,'M-45 102l19 -6 15 11 -4 17 -31 5Z','rgba(32,38,43,.34)');if(role==='sheriff'){e(c,32,72,10,10,'#d5bd7b',ink);txt(c,'★',32,77,15,'#68523c');}}
 // two-bone arms with continuous target motion
 const lift=gesture;const h1={x:-79+lift*17,y:185-lift*75},h2={x:83+lift*25,y:180-lift*108};
 hand(c,arm(c,{x:-67,y:52},h1,skin,1,70,69),-.2+lift*.2,skin);
 hand(c,arm(c,{x:67,y:52},h2,skin,-1,76,76),lift*.5,skin);
 c.save();c.translate(0,-10);head(c,t,lena,turn,role);c.restore();
 c.restore();
}
function caseProp(c:C,x:number,y:number,s:number,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);p(c,'M-29 -48V-61Q-29 -70 -19 -70H19Q29 -70 29 -61V-48','',ink,8);p(c,'M-89 -47H89Q97 -47 97 -36V49Q97 59 87 59H-87Q-97 59 -97 49V-36Q-97 -47 -89 -47Z',g(c,-95,-47,95,59,[[0,'#d0d5cd'],[.35,'#89969c'],[1,'#414d60']]),ink,3);rect(c,-84,-35,168,82,3,'#727f8a','#c4c8bd',2);for(let x of [-62,-32,32,62])l(c,'M'+x+' -33V45','#a6b0af',2);rect(c,-15,-41,30,21,2,'#c2514e','#392934',2);c.restore()}
function notes(c:C,x:number,y:number,s:number,rot=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(rot);for(let i=0;i<7;i++)rect(c,-58+i*1.4,-25-i*1.3,116,53,2,'#a0ad91','#364b47',1.1);rect(c,-46,-26,95,43,2,'#c4c5a1','#718570');e(c,0,-4,19,15,'#91a18a','#607664');txt(c,'$',0,4,22,'#486a59');rect(c,-12,-36,25,67,0,'#d0c4a4');c.restore()}
function shaker(c:C,x:number,y:number,s:number,t:number){c.save();c.translate(x,y);c.scale(s,s);p(c,'M-55 -95H55L47 76Q0 101 -47 76Z',g(c,-55,0,55,0,[[0,'#455e6c'],[.25,'#d6e0d9'],[.5,'#8eacb5'],[.76,'#e1e3cc'],[1,'#435765']]),ink,2.8);p(c,'M-58 -95L-48 -132H48L58 -95Z','#cad1c9',ink,2);c.save();c.clip(new Path2D('M-51 -90H51L43 72Q0 92 -43 72Z'));c.globalAlpha=.72;c.translate(0,-3);c.scale(.37,.37);car(c,0,13,.83,t,'orange',false,.8*(1-step(t,1.1,2.9)));actor(c,'vince',72,18,.26,t,.3,0);c.restore();l(c,'M-36 -85L-32 58','rgba(255,255,255,.62)',4);c.restore()}
function exterior(c:C,t:number,u:number,chase=false,impact=0){
 place(c,t,'coast');
 // scrolling markings and rail posts outside shot edges, no abrupt camera shake
 c.save();c.translate(impact*Math.sin(t*12)*2,impact*Math.sin(t*10)*1.8);
 for(let i=0;i<8;i++){const x=((i*106-t*180)%848+848)%848-155;p(c,'M'+x+' 755l69 -2 14 7 -70 3Z','#d6c6a3')}
 car(c,390-mix(0,40,u),606,.64,t,'purple',true);
 car(c,235+Math.sin(t*1.4)*12,682+Math.sin(t*5)*1.5,1.37,t,'orange',true);
 if(chase)car(c,105+u*95,803,.93,t,'police',true);
 c.restore();
}
function bridge(c:C,t:number,u:number,raising:boolean){
 r(c,0,0,W,H,g(c,0,0,0,900,[[0,'#4d6481'],[.42,'#e9ad93'],[.72,'#deb88d'],[1,'#456c80']]));
 e(c,430,270,73,73,'#ffe2a8');
 r(c,0,412,W,548,g(c,0,410,0,960,[[0,'#6a9da7'],[1,'#274f66']]));
 for(let i=0;i<23;i++){const x=((i*69+t*5)%600+600)%600-30,y=430+(i*41)%490;l(c,'M'+x+' '+y+'q20 -4 48 0','#83b2b4',1.8)}
 for(let i=0;i<4;i++){const x=i*120-20;p(c,'M'+x+' 601h29v234h-29Z','#536471',ink,1.5)}
 p(c,'M0 594H108V626H0ZM432 594H540V626H432Z','#4f505e',ink,2);
 const a=raising?mix(0,.29,smooth01(u)):.02;
 function leaf(x:number,side:number){c.save();c.translate(x,609);c.rotate(-a*side);c.scale(side,1);p(c,'M0 -16H165V17H0Z','#555661',ink,2);l(c,'M0 -25H165','#d8c29a',3);for(let i=0;i<7;i++)l(c,'M'+(i*26)+' -16V-42','#a2a19a',2.4);l(c,'M0 -42H165','#b2b5ae',2.5);c.restore()}
 leaf(108,1);leaf(432,-1);
 // vehicle follows the actual deck height and rotation before the bridge opens
 const x=raising?mix(70,462,smooth01(Math.min(1,u*2.35))):mix(75,470,smooth01(u));
 const y= x<270?609-Math.max(0,x-108)*Math.sin(a):609-Math.max(0,432-x)*Math.sin(a);
 c.save();c.translate(x,y-30);c.rotate(x<270?-a:a);car(c,0,0,.49,t,'orange',true);c.restore();
}
function plate(c:C,label:string,sub='',color='#e5c28b'){rect(c,35,142,470,sub?88:52,9,'rgba(24,28,40,.88)',color,1.2);txt(c,label,270,176,25,color);if(sub)txt(c,sub,270,207,17,'#eedfc6')}
function shot(c:C,q:number,t:number,u:number){
 const rise=step(u,.04,.65),react=step(u,.17,.42)*(1-step(u,.72,.98));
 switch(q){
 case 0:exterior(c,t,u);plate(c,'САН-ЛАГУНА','00:12');break;
 case 1:place(c,t,'coast');actor(c,'lena',270,494,1.38,t,.15*react,-.3);plate(c,'МИССИЯ ПРОВАЛЕНА','', '#f3a5a0');break;
 case 2:place(c,t,'bar');actor(c,'lena',340,520,1.23,t,.25*react,.22);break;
 case 3:place(c,t,'coast');car(c,300,686,1.12,t);actor(c,'lena',145,510,1.04,t,.35*rise);plate(c,'ПЯТНИЦА / 18:40');break;
 case 4:place(c,t,'garage');car(c,385,677,.75,t);actor(c,'rico',341,515,.95,t,.25*react,-.3);actor(c,'lena',mix(-80,142,rise),507,1.03,t,.23*react,.35,1-rise);break;
 case 5:place(c,t,'garage');car(c,mix(780,325,rise),684,1.04,t,'purple',u<.65);actor(c,'rico',100,524,.78,t,.3*react,.4);actor(c,'lena',199,521,.76,t,.18*react,.35);break;
 case 6:place(c,t,'garage');car(c,262,683,1.1,t);actor(c,'vince',370,500,1.05,t,.72*react,-.3);actor(c,'lena',136,506,1.02,t,.22*react,.35);break;
 case 7:place(c,t,'garage');actor(c,'rico',155,500,1.23,t,.6*react,.42);actor(c,'lena',389,504,1.21,t,.43*react,-.4);plate(c,'НОВОЕ ЗАДАНИЕ','ПОСЛЕДНИЙ ЗАЕЗД');break;
 case 8:place(c,t,'casino');car(c,274,681,1.0,t);actor(c,'vince',380,510,1.08,t,.55*react,-.4);actor(c,'lena',140,514,1.05,t,.2*react,.3);plate(c,'ВЗНОС ЗА УЧАСТИЕ');break;
 case 9:place(c,t,'casino');actor(c,'lena',145,501,1.12,t,.65*rise,.35);actor(c,'vince',397,505,1.12,t,.5*rise,-.3);notes(c,mix(230,320,rise),mix(656,617,rise),.84,-.12+u*.14);break;
 case 10:place(c,t,'casino');car(c,350,659,.88,t,'orange',false,.8*(1-rise));actor(c,'vince',430,522,.8,t,.24*react);shaker(c,216,487,2.12,t);break;
 case 11:place(c,t,'casino');car(c,264,670,1.18,t);actor(c,'lena',125,502,.84,t,.3*react);actor(c,'rico',405,502,.84,t,.18*react);txt(c,String(Math.max(1,3-Math.floor(u*3))),270,332,96,'#ffdea4');break;
 case 12:exterior(c,t,u);if(u<.36)plate(c,'СТАРТ!','', '#9cdec0');break;
 case 13:place(c,t,'casino');actor(c,'vince',270,500,1.43,t,.85*react,-.2);notes(c,269,665,1.15,.12*Math.sin(t*2));plate(c,'ПЛАТЁЖ ОТКЛОНЁН','', '#f2aaa1');break;
 case 14:cockpit(c,t);plate(c,'ФИНИШ ПЕРЕНЕСЁН','РАЗВОДНОЙ МОСТ');break;
 case 15:cockpit(c,t+3);plate(c,'МОСТ / 19:00');break;
 case 16:exterior(c,t,u,false,react);if(u<.45)plate(c,'БАХ!','', '#f5cc94');break;
 case 17:place(c,t,'coast');car(c,273,682,1.25,t,'orange',false,rise);actor(c,'rico',414,505,.95,t,.7*rise,-.35);actor(c,'lena',124,509,.94,t,.14*react,.35);break;
 case 18:r(c,0,0,W,H,g(c,0,0,540,960,[[0,'#40353d'],[.5,'#2f3947'],[1,'#191e2a']]));p(c,'M0 217H540L489 312H51Z','#b76042',ink,4);p(c,'M60 312H480L540 795H0Z','#3b434e',ink,3);for(let i=0;i<9;i++)l(c,'M'+(65+i*48)+' 324L'+(-50+i*78)+' 795','#555e68',2);caseProp(c,270,518,1.89+.12*rise,-.05);break;
 case 19:place(c,t,'coast');actor(c,'lena',270,537,1.78,t,.08*react,-.25);plate(c,'ЭТО БЫЛА ЛОВУШКА','', '#f1a49b');break;
 case 20:place(c,t,'coast');car(c,270,683,1.17,t);actor(c,'lena',136,508,1.05,t,.57*react,.2);actor(c,'rico',394,508,1.0,t,.24*react,-.4);break;
 case 21:cockpit(c,t+3.1);rect(c,31,144,478,54,6,'rgba(24,31,44,.91)','#9cc9b9');txt(c,'МАРШРУТ К МОСТУ',270,178,22,'#aedfc6');break;
 case 22:exterior(c,t,u,true);plate(c,'ПОЛИЦИЯ САН-ЛАГУНЫ','', '#e7a3a2');break;
 case 23:bridge(c,t,u,true);plate(c,'МОСТ ПОДНИМАЕТСЯ','', '#ffcc9c');break;
 case 24:bridge(c,t,u,false);plate(c,'ФИНИШ!','', '#9fe0c0');break;
 case 25:place(c,t,'finish');car(c,316,684,1.18,t);actor(c,'lena',170,513,1.15,t,.67*react,.12);plate(c,'ЗАДАНИЕ ВЫПОЛНЕНО','', '#9cdeba');break;
 case 26:place(c,t,'finish');car(c,270,682,1.14,t,'police');actor(c,'sheriff',270,506,1.25,t,.19*react,-.2);plate(c,'ШЕРИФ БРУКС');break;
 case 27:place(c,t,'finish');car(c,270,680,1.02,t,'police');actor(c,'lena',135,503,1.12,t,.06*react,.35);actor(c,'sheriff',398,504,1.14,t,.4*react,-.4);caseProp(c,270,720,.44);if(u>.58)plate(c,'НОВОЕ ЗАДАНИЕ','ВТОРОЙ ЧЕМОДАН?', '#f0a3a1');break;
 }
}
const keyword=/машин|секунд|ловушк|фальшив|багажник|мост|чемодан|шериф|финиш|поли|побед|взнос|деньг|руль/i;
function subtitle(c:C,item:typeof TIMELINE[number],time:number){
 const words=item.words;let idx=words.findIndex(w=>time<w.end);if(idx<0)idx=words.length-1;
 const groups:number[][]=[];let group:number[]=[];
 for(let i=0;i<words.length;i++){if(group.length&&(group.length>=4||group.map(k=>words[k].word).join(' ').length+words[i].word.length>30)){groups.push(group);group=[]}group.push(i)}if(group.length)groups.push(group);
 const active=groups.find(a=>a.includes(idx))||groups[0];
 rect(c,14,799,512,117,10,'rgba(17,24,36,.94)','#566773',1.2);
 txt(c,'ЛЕНА / РАССКАЗ',29,822,12,'#b6c8c9','left');
 let size=32;const str=active.map(i=>words[i].word).join(' ');
 do{c.font='800 '+size+'px Arial,sans-serif';if(c.measureText(str).width<=480)break;size--}while(size>18);
 let x=270-c.measureText(str).width/2;c.textAlign='left';
 for(const i of active){const word=words[i].word;c.fillStyle=i===idx?'#ffe09e':keyword.test(word)?'#a6ded0':'#fff4e2';c.fillText(word,x,865);x+=c.measureText(word+' ').width}
 txt(c,'СЦЕНА '+item.scene+' / 7',25,896,11,'#9db3bd','left');
}
export class SanLagunaEpisode01 extends Stage{
 constructor(canvas:HTMLCanvasElement){super(canvas,{duration:120,width:1080,height:1920,fps:30,substeps:2,preroll:0});}
 protected update(_t:number,_dt:number){}
 protected draw(t:number,_frame:number){
 const c=this.ctx,item=TIMELINE.find(v=>t<v.end)||TIMELINE[27],u=(t-item.start)/(item.end-item.start);
 c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';r(c,0,0,W,H,'#192333');
 // Slow shot-specific movement, continuous within the shot; editorial cuts only at narrative boundaries.
 c.save();const z=1+.045*smooth01(u);c.translate(270,480);c.scale(z,z);c.translate(-270,-480);shot(c,item.shot,t-item.start,u);c.restore();
 const v=c.createRadialGradient(270,465,270,270,465,565);v.addColorStop(0,'rgba(17,21,31,0)');v.addColorStop(1,'rgba(15,18,28,.32)');r(c,0,0,W,H,v);
 r(c,0,0,540,112,g(c,0,0,0,112,[[0,'rgba(17,24,36,.91)'],[1,'rgba(17,24,36,0)']]));
 txt(c,'САН-ЛАГУНА',23,34,22,'#fff0c9','left',900);txt(c,'01 / ПОСЛЕДНИЙ ЗАЕЗД',23,56,12,'#d1d9d4','left');
 let stars=item.shot>=27?5:item.shot>=22?4:item.shot>=13?2:0;txt(c,'★'.repeat(stars)+'☆'.repeat(5-stars),516,36,24,stars?'#ffcf83':'#ccd5d2','right');
 subtitle(c,item,t);
 if(t>119.12){c.save();c.globalAlpha=smooth01((t-119.12)/.77);r(c,0,0,W,H,'#151d2b');txt(c,'ПРОДОЛЖЕНИЕ',270,444,42,'#e8c590');txt(c,'СЛЕДУЕТ…',270,496,42,'#e8c590');c.restore()}
 c.restore();
 }
}
