import {Stage} from '../../src';
import {facialPose,easeFace,type FacePose} from '../../src/rig/FacePerformance';
import {armIK} from '../../src/rig/SeatedIK';
import {portrait,CAST,type Person,type C,rect,ellipse,gradient,text,line,path,ink} from './finale-art';
import {alley,apartment,rain,moon,mist,lily} from './world';
import {EPISODES,type Shot} from './finale-timeline';
const W=540,H=960, mix=(a:number,b:number,u:number)=>a+(b-a)*u;
const cl=(n:number)=>Math.max(0,Math.min(1,n));
const pulse=(t:number,a:number,b:number,c:number,d:number)=>easeFace((t-a)/(b-a))*(1-easeFace((t-c)/(d-c)));
function rr(c:C,x:number,y:number,w:number,h:number,r:number,f:string,s='',lw=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(s){c.strokeStyle=s;c.lineWidth=lw;c.stroke()}}
function dark(c:C){rect(c,0,0,W,H,gradient(c,0,0,540,960,[[0,'#181c30'],[.4,'#383044'],[1,'#0e1421']]))}
function pose(id:Person,t:number,d:number,start:Partial<FacePose>,end:Partial<FacePose>,speak=false){
 const v=facialPose(t,[{at:.001,pose:start},{at:d*.72,pose:end},{at:d,pose:end}],id==='ren'?[]:[d*.27,d*.83],id==='mira'?2:1);
 if(speak)v.jaw=.08+.40*Math.abs(Math.sin(t*8.4+Math.sin(t*4.2)))*Math.sin(Math.PI*cl(t/d))**.4;
 return v;
}
function person(c:C,id:Person,x:number,y:number,s:number,t:number,v:FacePose,wind=.6){portrait(c,id,x,y,s,t,v,wind)}
function fingers(c:C,x:number,y:number,s:number,angle:number,close:number,skin='#e3b6b2'){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
 path(c,'M-22 75L-26 30Q-38 11 -36 -10Q-32 -18 -27 -8L-18 7 -20 -29Q-20 -42 -13 -43Q-7 -44 -5 -31L-2 -8 -1 -43Q1 -54 7 -51Q13 -49 13 -39L13 -8 20 -36Q23 -46 29 -42Q34 -39 31 -29L26 -2 36 -20Q41 -26 45 -21Q49 -17 44 -8L34 17Q32 38 22 46L21 75Z',gradient(c,-26,0,36,45,[[0,'#f3d0c7'],[.45,skin],[1,'#a16d85']]),ink,1.8);
 line(c,'M-18 7Q-7 14 -6 30M-8 19Q12 5 29 20M-2 0l2 8M13 0l-1 8M25 2l-2 8','#b17c8a',1);
 for(let i=0;i<3;i++){let y0=-22+i*12;line(c,'M'+(5+i*8)+' '+y0+'l'+(6+close*2)+' '+(1+close*2),'#b77c8c',.9)}
 c.restore()
}
function limb(c:C,sx:number,sy:number,x:number,y:number,side:1|-1,color:string,upper:number,lower:number){
 const a=armIK({x:sx,y:sy},{x,y},upper,lower,side);const d='M'+sx+' '+sy+'Q'+a.elbow.x+' '+a.elbow.y+' '+a.hand.x+' '+a.hand.y;
 c.lineCap='round';line(c,d,ink,34);line(c,d,color,30);line(c,d,'rgba(190,136,155,.15)',4);return a.hand
}
function phone(c:C,x:number,y:number,s:number,mode:'message'|'calls'|'painting'|'call',t:number){
 c.save();c.translate(x,y);c.scale(s,s);
 fingers(c,111,90,1.4,-.48,.7);fingers(c,-111,94,1.35,.68,.4);
 rr(c,-120,-221,240,442,24,'#161923','#91869a',2.4);rr(c,-109,-207,218,415,15,'#222b40','#45445a');rr(c,-39,-203,78,10,6,'#11141f');
 text(c,mode==='message'?'23:47':'03:17',-91,-180,15,'#ded7e5','left');
 if(mode==='message'){
 text(c,'ЮНА',0,-128,20,'#e7d3e4');rr(c,-96,-96,192,130,9,'#424052');text(c,'Ты уже дома?',-83,-65,16,'#f3e5e6','left');text(c,'Сегодня опять',-83,-41,16,'#f3e5e6','left');text(c,'пропала девушка.',-83,-17,16,'#f3e5e6','left');rr(c,-96,143,192,41,8,'#353b50');text(c,'Ответить…',-83,168,15,'#b6abc2','left');ellipse(c,71,164,9,9,'#8e5772');
 }else if(mode==='calls'){
 text(c,'23',0,-50,68,'#e8a0b6');text(c,'ПРОПУЩЕННЫХ',0,-13,17);text(c,'ЮНА',0,25,25,'#f1d0dc');for(let i=0;i<3;i++){line(c,'M-87 '+(61+i*31)+'H87','#555066');text(c,'03:'+String(14+i),-73,81+i*31,13,'#afa7bc','left')}
 }else if(mode==='call'){
 ellipse(c,0,-70,45,45,'#73506b');text(c,'Ю',0,-55,38,'#e8c8df');text(c,'ЮНА',0,10,26);text(c,'00:0'+Math.min(9,Math.floor(t)),0,34,15,'#bab2c6');ellipse(c,0,139,26,26,'#923e57');line(c,'M-12 143Q0 132 12 143','#f2d8de',4);
 }else{
 text(c,'АРХИВ • 1899',0,-134,17);painting(c,-87,-111,174,230,t);text(c,'Последняя невеста',0,152,15);text(c,'Алой Луны',0,175,15,'#e6a8bb')
 }
 c.restore()
}
function painting(c:C,x:number,y:number,w:number,h:number,t:number){
 c.save();c.translate(x,y);c.scale(w/360,h/470);
 rect(c,0,0,360,470,'#8e705e');rect(c,8,8,344,454,'#3d2b3c');rect(c,16,16,328,438,gradient(c,0,0,360,470,[[0,'#6c5861'],[.4,'#352b3f'],[1,'#202b38']]));
 c.save();c.beginPath();c.rect(17,17,326,436);c.clip();
 moon(c,248,79,29);person(c,'evelina',180,177,.48,t,pose('evelina',0,1,{},{},false),.01);
 person(c,'ren',234,235,.83,t,pose('ren',0,1,{sadness:.3},{},false),.01);
 person(c,'mira',118,273,.79,t,pose('mira',0,1,{warmth:.25},{},false),.01);
 rect(c,17,17,326,436,'rgba(143,105,67,.19)');
 for(let i=0;i<35;i++){let px=(i*79)%328+16,py=(i*137)%436+16;line(c,'M'+px+' '+py+'l7 10 -5 8','rgba(214,170,132,.21)',.5)}c.restore();
 line(c,'M4 4H356V466H4Z','#c0a286',2);c.restore()
}
function door(c:C,t:number){
 dark(c);
 path(c,'M48 75H492V840H48Z','#443441',ink,5);path(c,'M68 95H472V824H68Z',gradient(c,68,95,472,824,[[0,'#6a4c55'],[.35,'#40313e'],[1,'#241f2e']]),'#88707a',2);
 for(let i=0;i<15;i++)line(c,'M'+(80+i*26)+' 100Q'+(69+i*26)+' 420 '+(84+i*26)+' 824','rgba(146,107,117,.16)',1.3);
 for(const y of [124,430]){path(c,'M99 '+y+'H441V'+(y+255)+'H99Z','#40323e','#7b5964',2);line(c,'M107 '+(y+8)+'H433V'+(y+247)+'H107Z','#211f2e',2)}
 ellipse(c,270,367,10,10,'#a38a75',ink,2);ellipse(c,270,367,5,5,'#121721');
 rect(c,420,490,28,120,'#796574');ellipse(c,434,512,12,12,'#bfa08f',ink,2);ellipse(c,434,560,5,8,'#1a1b28');
 line(c,'M434 512H385','#b5a496',12);line(c,'M434 509H385','#f0c3ad',2);
 rect(c,68,822,404,3,'#b77791');
}
function corridor(c:C,t:number,crack=false){
 dark(c);const z=1+.09*easeFace(t/4);c.save();c.translate(270,450);c.scale(z,z);c.translate(-270,-450);
 path(c,'M0 0L208 253V686L0 960Z','#302940');path(c,'M540 0L332 253V686L540 960Z','#362a40');
 path(c,'M0 0L208 253H332L540 0Z','#24243a');path(c,'M0 960L208 686H332L540 960Z','#292538');
 for(let i=0;i<7;i++){let a=(i+1)/8,xa=270-270*a,xb=270+270*a,y1=253*(1-a),y2=686+(960-686)*a;line(c,'M'+xa+' '+y1+'H'+xb+'V'+y2+'H'+xa+'Z','#68536d',1.5)}
 for(const side of [-1,1])for(let i=0;i<4;i++){let x=270+side*(52+i*62),y=270-i*43,w=36+i*23,h=335+i*30;c.save();c.translate(x,y);rr(c,-w/2,0,w,h,9,'#756071','#aa8590',2);rr(c,-w/2+5,6,w-10,h-12,5,'#31384e');line(c,'M'+(-w/2+9)+' 20L'+(w/2-12)+' '+(h-45),'#5a5670',1.1);if(crack){line(c,'M0 '+h*.4+'L'+(-w/2)+' '+h*.2+'M0 '+h*.4+'l'+w*.35+' 32 -10 40 8 43M0 '+h*.4+'l-6 26 -12 6 -3 75','#d7c1cf',1)}c.restore()}
 rr(c,240,347,60,335,4,'#512d43','#98677c',1.5);ellipse(c,290,523,3,3,'#c8b0a1');c.restore()
}
function fullWalk(c:C,t:number){
 alley(c,t);rain(c,t);
 const x=270+Math.sin(t*1.6)*2,y=367+Math.cos(t*5)*3,s=.93;
 // Draw legs under the portrait's coat, with a smooth alternating planted gait.
 c.save();c.translate(x,y);c.scale(s,s);
 ellipse(c,0,528,70,12,'rgba(10,13,22,.4)');
 for(const side of [-1,1]){
 const k=Math.sin(t*5+side*Math.PI/2),bend=Math.max(0,k)*19;
 path(c,'M'+(side*31-23)+' 275L'+(side*31+22)+' 275L'+(side*27+k*11+16)+' 397L'+(side*23-k*14+12)+' '+(511-bend)+'H'+(side*23-k*14-12)+'L'+(side*27+k*11-16)+' 397Z','#343347',ink,2);
 path(c,'M'+(side*23-k*14-12)+' '+(505-bend)+'h24l12 20q-10 9 -39 2Z','#252738',ink,1.8)
 }
 c.restore();person(c,'mira',x,y,s,t,pose('mira',t,4,{sadness:.2,gazeX:0},{gazeX:.45},false),1.3);
 for(const side of [-1,1]){const xx=x+side*109*s,yy=y+244*s+Math.sin(t*5+side*Math.PI/2)*12;const h=limb(c,x+side*111*s,y+145*s,xx,yy,side as 1|-1,'#70344e',64,59);fingers(c,h.x,h.y,.49,Math.PI,.3)}
 rain(c,t,true)
}
function closeEye(c:C,t:number){
 dark(c);const z=4.1+.25*easeFace(t/5);
 person(c,'mira',270+33*z,440+56*z,z,t,pose('mira',t,5,{fear:.25,sadness:.5,gazeX:0},{fear:.98,jaw:.2,gazeX:-.1}),.35);
 const cx=270,cy=440;
 // Tiny reflected silhouette within the pupil, clipped to the iris.
 c.save();c.beginPath();c.ellipse(cx,cy,16,28,0,0,Math.PI*2);c.clip();ellipse(c,cx,cy-7,5,8,'#d8bac6');path(c,'M'+(cx-5)+' '+(cy-1)+'L'+(cx-10)+' '+(cy+24)+'H'+(cx+10)+'L'+(cx+5)+' '+(cy-1)+'Z','#a88fa8');c.restore();
 const dy=cl((t-.5)/4)*125;path(c,'M222 '+(486+dy)+'q-9 18 0 22q9 -4 0 -22Z','#ced8ea','rgba(230,221,235,.7)',.8);
}
// New sets and blocking for episode 2. Original models shared with the premiere.
function hall(c:C,t:number){
 dark(c);
 path(c,'M0 0L175 240V700L0 960Z','#262938',ink,2);path(c,'M540 0L365 240V700L540 960Z','#362a39',ink,2);
 path(c,'M0 960L175 700H365L540 960Z',gradient(c,0,700,0,960,[[0,'#4e4453'],[1,'#222534']]));
 for(let i=0;i<8;i++){let x=i*82-20;line(c,'M'+(175+i*24)+' 700L'+x+' 960','#655363',1)}
 rr(c,177,243,186,455,3,'#403342','#77636b',2);
 for(let i=0;i<3;i++){rr(c,190,258+i*139,160,119,2,'#352b39','#614a56',1)}
 ellipse(c,331,483,7,7,'#b49a86');line(c,'M331 483h-24','#c8aaa0',4);
 const glow=c.createRadialGradient(270,165,5,270,165,240);glow.addColorStop(0,'rgba(226,159,153,.19)');glow.addColorStop(1,'rgba(226,159,153,0)');rect(c,30,0,480,480,glow);rr(c,209,154,122,8,2,'#e1b5b4');
}
function clock(c:C,x:number,y:number,value:string,s=1){
 c.save();c.translate(x,y);c.scale(s,s);rr(c,-93,-40,186,80,10,'#161b29','#77677d',2);rr(c,-82,-29,164,58,4,'#0e1520');text(c,value,0,16,43,'#e9a1b7');c.restore()
}
function handClose(c:C,t:number,u:number){
 dark(c);moon(c,420,176,69);
 c.save();c.translate(270,535);
 path(c,'M-270 -65L-112 -34 -80 50 -270 109Z','#70344e',ink,2);path(c,'M270 -89L105 -35 73 49 270 107Z','#252838',ink,2);
 fingers(c,-98+43*u,3,1.8,-Math.PI*.53,.65);fingers(c,100-48*u,-5,1.75,Math.PI*.49,.3,'#d7b6ac');
 c.restore();
 const glow=c.createRadialGradient(270,520,4,270,520,210);glow.addColorStop(0,'rgba(241,172,184,.08)');glow.addColorStop(1,'rgba(241,172,184,0)');rect(c,60,310,420,420,glow);
}
function antique(c:C,t:number){
 dark(c);rr(c,31,151,478,664,12,'#503a43','#856273',2);
 rr(c,48,172,444,620,5,'#c2af9e','#746065',1);
 c.save();c.translate(0,0);c.beginPath();c.rect(61,188,418,460);c.clip();rect(c,61,188,418,460,'#746a67');
 person(c,'ren',276,430,1.48,0,pose('ren',0,1,{sadness:.2},{},false),0);
 for(let i=0;i<50;i++){let x=63+(i*79)%415,y=190+(i*113)%458;line(c,'M'+x+' '+y+'l'+(3+i%11)+' 1','rgba(233,214,177,.28)',.6)}
 rect(c,61,188,418,460,'rgba(153,115,78,.28)');c.restore();
 text(c,'АРХИВНАЯ ФОТОГРАФИЯ',270,699,19,'#4b3944');text(c,'27 ЛЕТ НАЗАД',270,739,27,'#633c47');text(c,'ЛИЦО НЕ ИЗМЕНИЛОСЬ',270,770,15,'#65535a');
}
function mirrorFrame(c:C,t:number,mode:'normal'|'empty'|'double'|'dead'|'time',q:number){
 dark(c);rect(c,0,640,540,320,gradient(c,0,640,0,960,[[0,'#423649'],[1,'#242334']]));
 for(let i=0;i<6;i++)line(c,'M'+(i*100-20)+' 640L'+(i*156-170)+' 960','#665165',1.3);
 const shape='M65 220Q270 71 475 220V774H65Z';
 path(c,'M45 211Q270 43 495 211V795H45Z',gradient(c,45,120,495,795,[[0,'#b29a83'],[.25,'#6e5364'],[.65,'#8e6d79'],[1,'#4c3b4e']]),ink,3);
 path(c,shape,'#243047','#c2a295',2);
 c.save();c.clip(new Path2D(shape));
 rect(c,65,123,410,660,gradient(c,65,123,475,770,[[0,'#62637b'],[.45,'#313b52'],[1,'#242538']]));
 line(c,'M84 234L450 615M117 189L475 548','rgba(184,198,219,.13)',6);
 if(mode==='normal'||mode==='empty'){
 person(c,'yuna',170,477,.83,t,pose('yuna',t,5,{fear:.18},{fear:.35}),.13);
 person(c,'mira',331,521,1.0,t,pose('mira',t,5,{fear:.3,gazeX:-.3},{fear:.7,gazeX:-.5}),.14);
 }else if(mode==='double'){
 person(c,'mira',270,470,1.48,t,pose('mira',t,5,{warmth:.55,gazeX:0},{warmth:.92,gazeX:0},true),.02);
 }else if(mode==='dead'){
 rect(c,65,123,410,660,'#303142');path(c,'M70 650L470 641V780H70Z','#5d4b5c');
 c.save();c.translate(265,545);c.rotate(-Math.PI*.5);const v=pose('mira',0,1,{blink:1,sadness:.3},{blink:1});person(c,'mira',0,0,1.06,0,v,0);c.restore();
 // Closed eyes and stillness, no injury detail.
 text(c,'03:18',268,734,25,'#e2a4b9');
 }else{
 clock(c,270,460,'03:18',1.7);
 }
 c.restore();
 if(mode==='double'||mode==='dead'){const n=mode==='dead'?12:Math.floor(q*5);for(let i=0;i<n;i++){let a=i*2.39;line(c,'M270 486L'+(270+Math.cos(a)*188)+' '+(486+Math.sin(a)*255),'rgba(218,199,220,.53)',1.2)}}
}


function citySet(c:C,t:number,dawn=false){
 rect(c,0,0,W,H,gradient(c,0,0,0,H,[[0,dawn?'#5c6e8d':'#121b32'],[.46,dawn?'#e4ad99':'#49364e'],[1,'#27313e']]));
 if(dawn)ellipse(c,398,311,86,86,'#f8d3ad');else moon(c,399,188,65);
 for(let i=0;i<14;i++){const x=i*46-35,h=140+(i*137)%260,y=645-h;rect(c,x,y,43,h+110,i%2?'#253045':'#303647');for(let r=0;r<Math.floor(h/31);r++)for(let k=0;k<2;k++)rect(c,x+8+k*17,y+15+r*30,8,13,(i+r+k)%4===0?'#d7ad93':'#4c4d64');}
 path(c,'M0 960L187 650H353L540 960Z',gradient(c,0,650,0,960,[[0,'#73717d'],[1,'#2d3344']]));
 for(let i=0;i<8;i++){let z=i/8,y=660+300*z*z;line(c,'M'+(187-187*z)+' '+y+'H'+(353+187*z),'#786a75',1)}
 for(let i=0;i<8;i++){let x=35+(i*83)%490,y=655+(i%3)*51;ellipse(c,x,y-50,10,13,'#242a3b');path(c,'M'+(x-10)+' '+(y-35)+'L'+(x+10)+' '+(y-35)+'L'+(x+18)+' '+(y+28)+'H'+(x-18)+'Z','#303345')}
 
}
function studioSet(c:C,t:number,episode:number){
 rect(c,0,0,W,H,gradient(c,0,0,540,960,[[0,'#48566a'],[.5,'#625065'],[1,'#242b3a']]));
 rr(c,25,103,158,310,4,'#2b374b','#bd9c91',3);rect(c,34,112,140,292,gradient(c,34,112,174,404,[[0,'#b3c3cf'],[1,'#66596b']]));line(c,'M104 112V404M34 257H174','#8d7882',3);
 for(let i=0;i<5;i++){rr(c,205+i*55,127+(i%2)*18,48,107,2,'#876d6a','#b79a83',2)}
 path(c,'M0 735H540V960H0Z','#3e3745');line(c,'M0 738H540','#ac827b',4);
 line(c,'M365 400L296 787M365 400L439 787M365 400V745','#b08975',8);
 rr(c,265,280,198,325,4,'#ac8c77','#dbc0a3',4);rect(c,277,292,174,301,'#d7c3ad');
 if(episode===21||episode===23){c.save();c.beginPath();c.rect(278,293,172,298);c.clip();person(c,'lia',364,432,.64,t,pose('lia',t,10,{warmth:.25},{warmth:.6}),.07);c.restore()}
 else if(episode===24)painting(c,277,292,174,301,t);
 else{ellipse(c,364,420,53,81,'#7c7280');line(c,'M303 536Q366 479 428 536','#968292',4)}
 for(let i=0;i<7;i++){const x=28+i*24;line(c,'M'+x+' 718l'+(i%2?7:-7)+' -58','#b79a83',3)}
}
function voidSet(c:C,t:number,episode:number,index:number){
 rect(c,0,0,W,H,gradient(c,0,0,540,960,[[0,'#101427'],[.44,'#42334e'],[1,'#111728']]));
 for(let i=0;i<25;i++){const x=(i*127+Math.sin(t*.35+i)*32+540)%540,y=(i*173-t*(4+i%4)+1920)%960;const a=.08+(i%4)*.06;c.save();c.translate(x,y);c.rotate(i*.7+t*.09);path(c,'M-24 -44L34 -18 13 61 -37 22Z','rgba(180,173,207,'+a+')','rgba(228,209,221,.4)',1);c.restore()}
 const g=c.createRadialGradient(270,460,20,270,460,430);g.addColorStop(0,'rgba(215,106,144,.18)');g.addColorStop(1,'rgba(25,19,36,0)');rect(c,0,0,W,H,g);
 if(episode===22&&index>=6){rect(c,0,0,W,H,'rgba(248,225,222,'+(.15+.45*easeFace(t/10))+')')}
}
function graveSet(c:C,t:number){
 citySet(c,t,true);rect(c,0,630,540,330,gradient(c,0,630,0,960,[[0,'#63746d'],[1,'#304548']]));
 path(c,'M303 731V447Q390 350 477 447V731Z','#919b9c','#4f5c69',3);text(c,'ЭВЕЛИНА',390,530,21,'#303a43');text(c,'ПАМЯТЬ',390,568,15,'#46525b');for(let i=0;i<7;i++)lily(c,300+i*28,770,.48,t,i);
}

function seasonScene(c:C,s:Shot,t:number,episode:number,index:number){
 const d=s.b-s.a,u=cl(t/d),q=easeFace(u),actor:Person=s.who==='double'?(episode>=21?'lia':'mira'):s.who as Person;
 const fear=/scared|terrified|urgent|shocked|gasps|nervous|uneas|anxious/.test(s.emotion)? .8:.19;
 const sad=/sad|emotional|weak/.test(s.emotion)?.75:.12;
 const warm=/soft|warm|relieved|cheerful|dream/.test(s.emotion)?.65:.14;
 const a=pose(actor,t,d,{fear:fear*.55,sadness:sad*.5,warmth:warm*.45,gazeX:-.25},{fear,sadness:sad,warmth:warm,gazeX:.1},true);
 if(s.who==='double'&&episode<17){a.warmth=.8;a.fear=0;a.gazeX=0}
 const cut=t>=d*.55;
 switch(s.set){
 case 'city':citySet(c,t);person(c,actor,cut?270:172,cut?478:537,cut?1.52:1.04,t,a,.5);break;
 case 'studio':studioSet(c,t,episode);person(c,actor,cut?270:157,cut?476:540,cut?1.48:1.02,t,a,.16);break;
 case 'void':voidSet(c,t,episode,index);c.save();c.globalAlpha=.78+.22*q;person(c,actor,270,cut?470:530+Math.sin(t*.7)*8,cut?1.55:1.08,t,a,.65);c.restore();break;
 case 'dawn':citySet(c,t,true);if(!cut&&actor==='mira'){person(c,'ren',390,465,.94,t,pose('ren',t,d,{warmth:.6},{warmth:.8}),.3)}person(c,actor,cut?270:165,cut?477:520,cut?1.55:1.12,t,a,.35);break;
 case 'grave':graveSet(c,t);person(c,actor,cut?218:143,cut?487:532,cut?1.3:.96,t,a,.23);break;
 case 'mirror':if(episode>=21&&s.who==='double'){mirrorFrame(c,t,'normal',0);c.save();c.beginPath();c.rect(66,196,408,576);c.clip();person(c,'lia',270,470,1.42,t,a,.08);c.restore();break}mirrorFrame(c,t,s.who==='double'?'double':episode===24&&index===9?'normal':actor==='ren'?'empty':'double',episode>=19&&episode<=22?q*.6:0);
 if(s.who!=='double'){if(actor==='ren'){c.save();c.globalAlpha=.72;person(c,actor,270,484,1.08,t,a,.1);c.restore()}else person(c,actor,cut?200:144,cut?534:566,cut?1.12:.84,t,a,.17)}break;
 case 'hands':handClose(c,t,q);if(cut){c.save();c.globalAlpha=.9;person(c,actor,270,225,.84,t,a,.13);c.restore()}break;
 case 'moon':dark(c);moon(c,episode===24?395:270,episode===24?165:210,episode===24?69:105);
 for(let i=0;i<8;i++)lily(c,22+i*73,924,.67,t,i);
 if(cut)person(c,actor,270,465,1.5,t,a,.35);else{person(c,actor,170,515,1.12,t,a,.38);person(c,actor==='ren'?'mira':'ren',380,472,1.01,t,pose(actor==='ren'?'mira':'ren',t,d,{sadness:.3},{warmth:.2}),.25)}break;
 case 'archive':dark(c);if(cut){antique(c,t);rr(c,55,671,430,105,4,'#c2af9e');text(c,index%2===0?'АРХИВ • АЛАЯ ЛУНА':'ЦИКЛ • 27 ЛЕТ',270,710,23,'#4b3944');text(c,episode>=19?'ПЕРВОЕ ЗЕРКАЛО':'ДЕЛО О НЕВЕСТАХ',270,749,17,'#633c47')}else{painting(c,294,195,223,295,t);person(c,actor,181,525,1.24,t,a,.15)}break;
 case 'door':door(c,t);if(cut){person(c,actor,270,484,1.49,t,a,.23)}else{person(c,actor,143,538,.98,t,a,.24);c.save();c.translate(434,512);c.rotate(q*.45);line(c,'M0 0H-49','#b5a496',11);c.restore()}break;
 case 'corridor':corridor(c,t,episode>=19&&episode<=22&&q>.3);person(c,actor,cut?270:192,cut?480:547,cut?1.53:.99,t,a,.45);break;
 case 'hall':hall(c,t);person(c,actor,cut?270:162,cut?480:530,cut?1.55:1.04,t,a,.18);if(!cut)person(c,actor==='evelina'?'mira':'evelina',389,471,.86,t,pose(actor==='evelina'?'mira':'evelina',t,d,{fear:.18},{sadness:.4}),.17);break;
 case 'alley':alley(c,t);rain(c,t);person(c,actor,270,cut?480:530,cut?1.55:1.14,t,a,.5);rain(c,t,true);break;
 default:apartment(c,t);if(cut){person(c,actor,270,476,1.64,t,a,.28)}else{const other:Person=actor==='mira'?'yuna':'mira';person(c,other,380,475,.9,t,pose(other,t,d,{fear:.18},{sadness:.3}),.18);person(c,actor,166,518,1.16,t,a,.2)}break;
 }
 if(episode>=23){const g=c.createLinearGradient(0,0,540,960);g.addColorStop(0,'rgba(249,202,154,.23)');g.addColorStop(1,'rgba(249,202,154,0)');rect(c,0,0,W,H,g)}
 else if(s.set==='mirror'||s.set==='moon'){rect(c,0,0,W,H,'rgba(143,25,53,'+(.055+.035*Math.sin(t*1.6))+')')}
}
function caption(c:C,s:Shot,t:number){
 if(!s.text)return;
 const words=s.text.split(' '),idx=Math.min(words.length-1,Math.floor(cl(t/(s.b-s.a))*words.length));let groups:string[][]=[],a:string[]=[];
 for(const w of words){if(a.length&&(a.join(' ').length+w.length>32)){groups.push(a);a=[]}a.push(w)}if(a.length)groups.push(a);
 let at=0,active=groups[0];for(const g of groups){if(idx<at+g.length){active=g;break}at+=g.length}
 rr(c,16,805,508,114,9,'rgba(13,15,28,.90)','#776078',1);
 text(c,s.speaker,30,832,13,'#d5a1b5','left');
 const str=active.join(' ');let size=28;c.font='600 '+size+'px Arial,sans-serif';while(c.measureText(str).width>470&&size>17)c.font='600 '+(--size)+'px Arial,sans-serif';let x=270-c.measureText(str).width/2;c.textAlign='left';
 for(let i=0;i<active.length;i++){c.fillStyle=i+at===idx?'#f2acbe':'#f0e4e8';c.fillText(active[i],x,876);x+=c.measureText(active[i]+' ').width}
}
export class ScarletMoonFinaleEpisode extends Stage{
 private readonly episode:(typeof EPISODES)[number];
 constructor(canvas:HTMLCanvasElement,num:string){super(canvas,{duration:120,width:1080,height:1920,fps:30,substeps:2,preroll:0});this.episode=EPISODES.find(x=>x.num===num)!;if(!this.episode)throw new Error('Episode '+num)}
 protected update(_t:number,_dt:number){}
 protected draw(t:number,_frame:number){
 const c=this.ctx,e=this.episode,s=e.shots.find(x=>t<x.b),local=s?t-s.a:0;
 c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';dark(c);
 if(!s){rect(c,0,0,W,H,'#080a13');text(c,'А Л А Я  Л У Н А',270,465,33,'#e5a8b8');text(c,e.num==='24'?'КОНЕЦ ИСТОРИИ':'ПРОДОЛЖЕНИЕ СЛЕДУЕТ',270,510,15,'#c5aebf');c.restore();return}
 c.save();const z=1+.026*easeFace((local%(s.b-s.a)*2)/(s.b-s.a));c.translate(270,480);c.scale(z,z);c.translate(-270,-480);seasonScene(c,s,local,Number(e.num),e.shots.indexOf(s));c.restore();
 const v=c.createRadialGradient(270,470,190,270,470,590);v.addColorStop(0,'rgba(7,10,21,0)');v.addColorStop(1,'rgba(7,10,21,.44)');rect(c,0,0,W,H,v);
 rect(c,0,0,W,88,gradient(c,0,0,0,88,[[0,'rgba(10,12,22,.88)'],[1,'rgba(10,12,22,0)']]));text(c,'АЛАЯ ЛУНА',23,31,17,'#e7afbd','left');text(c,'S02E'+String(Number(e.num)-12).padStart(2,'0')+' / '+e.title.toUpperCase(),23,54,11,'#c1b4c6','left');caption(c,s,local);c.restore();
 }
}
