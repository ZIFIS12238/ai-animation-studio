import {Stage} from '../../src';
import {facialPose,easeFace,type FacePose} from '../../src/rig/FacePerformance';
import {armIK} from '../../src/rig/SeatedIK';
import {portrait,CAST,type Person,type C,rect,ellipse,gradient,text,line,path,ink} from './art';
import {alley,apartment,rain,moon,mist,lily} from './world';
import {SHOTS,type Shot} from './episode-timeline';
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
function scene(c:C,s:Shot,t:number){
 const d=s.b-s.a,u=cl(t/d),q=easeFace(u);const a=(id:Person,start:Partial<FacePose>,end:Partial<FacePose>,talk=false)=>pose(id,t,d,start,end,talk);
 switch(s.id){
 case 'eye':closeEye(c,t);break;
 case 'walk':fullWalk(c,t);break;
 case 'message':alley(c,t);rain(c,t);phone(c,270,473,1.55,'message',t);rain(c,t,true);break;
 case 'flowers':
 alley(c,t);c.save();c.translate(270,700);c.scale(1.3+q*.18,1.3+q*.18);for(let i=0;i<5;i++)lily(c,-170+i*85,90,1.35+(i%3)*.25,t,i);c.restore();fingers(c,390-q*109,370+q*95,1.4,-2.2,.3);break;
 case 'renReveal':alley(c,t);rain(c,t);person(c,'ren',270,488,1.65,t,a('ren',{warmth:.02},{warmth:.45,gazeX:-.3},true),.15);break;
 case 'miraTurn':alley(c,t);rain(c,t);person(c,'mira',270,471,1.85,t,a('mira',{turn:-.9,gazeX:-.5,fear:.25},{turn:.2,gazeX:.55,fear:.55},true),1.5);rain(c,t,true);break;
 case 'two':
 alley(c,t);rain(c,t);person(c,'ren',389,438,1.09,t,a('ren',{warmth:.1,gazeX:-.6},{sadness:.5,gazeX:-.4},true),.1);person(c,'mira',156,520,1.28,t,a('mira',{fear:.3,gazeX:.7},{warmth:.24,fear:.22,gazeX:.6}),.9);break;
 case 'miraAsk':alley(c,t);person(c,'mira',270,483,1.7,t,a('mira',{gazeX:.3,fear:.28},{gazeX:.55,sadness:.25},true),.9);rain(c,t,true);break;
 case 'pendant':
 dark(c);person(c,'mira',270,135,2.95,t,a('mira',{},{gazeY:.4}),.45);fingers(c,270+38*(1-q),640-109*q,1.24,Math.PI*.80,.5);break;
 case 'offer':
 alley(c,t);rain(c,t);person(c,'ren',270,420,1.37,t,a('ren',{warmth:.25},{warmth:.5}),.12);
 {const h=limb(c,385,618,340-60*q,720-102*q,-1,'#252838',89,86);fingers(c,h.x,h.y,.94,-.43,.15)}break;
 case 'memory':
 dark(c);moon(c,270,260,114);c.save();c.globalAlpha=.88;fingers(c,194+38*q,520,1.8,-1.2,.3);fingers(c,355-38*q,520,1.8,1.9,.3,'#d4b4ae');c.restore();for(let i=0;i<8;i++)lily(c,i*75,910,.7,t,i);break;
 case 'reflection':
 alley(c,t);rain(c,t);
 c.save();c.clip(new Path2D('M23 410L91 425V531L23 555Z'));person(c,'ren',57,478,.36,t,a('ren',{warmth:.7},{warmth:.7}),.05);fingers(c,65,514,.32,-.6,.3);c.restore();
 person(c,'ren',305,486,1.30,t,a('ren',{warmth:.30},{sadness:.25,gazeY:.25},true),.1);
 {const h=limb(c,400,666,411,721+66*q,-1,'#252838',85,85);fingers(c,h.x,h.y,.75,Math.PI,.3)}break;
 case 'warning':alley(c,t);mist(c,t);person(c,'evelina',270,495,1.48,t,a('evelina',{sadness:.35},{anger:.34,gazeX:.25},true),.65);rain(c,t,true);break;
 case 'passing':
 alley(c,t);rain(c,t);if(u<.50)person(c,'evelina',270,490,1.05,t,a('evelina',{},{sadness:.2}),.35);
 {const x=mix(-580,1120,q);path(c,'M'+x+' 630l75 -70 235 -22 115 73 105 19 20 90h-550Z','#222937',ink,3);ellipse(c,x+105,720,40,40,'#101522');ellipse(c,x+432,720,40,40,'#101522');path(c,'M'+(x+96)+' 565l212 -13 97 60h-357Z','#596173',ink,2);rect(c,x+512,644,38,18,'#e5c7b1')}rain(c,t,true);break;
 case 'lock':
 door(c,t);fingers(c,420,570-39*q,1.3,-.85,.8);ellipse(c,411,548,11,15,'#beb1aa',ink,1.2);line(c,'M411 557l-8 27','#b7abb1',5);break;
 case 'home':
 apartment(c,t);person(c,'mira',223,491,1.58,t,a('mira',{fear:.48,sadness:.3},{warmth:.32,fear:.2,gazeX:.5}),.38);lily(c,304,558,.6,t);break;
 case 'corridor':corridor(c,t);person(c,'mira',270,568,.74,t,a('mira',{fear:.35},{fear:.7,gazeY:-.5}),.35);break;
 case 'memories':
 corridor(c,t);if(u<.35){painting(c,68,175,404,528,t);text(c,'',270,750,18)}else if(u<.68){person(c,'mira',270,492,1.72,t,a('mira',{sadness:.8,fear:.2},{sadness:1}),.2)}else{path(c,'M177 652V437Q270 346 363 437V652Z','#595063','#9a7d89',2);text(c,'РЭН',270,472,30,'#d3bdc2');for(let i=0;i<5;i++)lily(c,135+i*65,803,.8,t,i)}break;
 case 'dream':
 corridor(c,t,u>.66);person(c,'ren',270,435,1.55,t,a('ren',{sadness:.32},{sadness:.8,gazeX:-.2},true),.1);if(u>.66){for(let i=0;i<13;i++){const ang=i*Math.PI*2/13;line(c,'M270 436L'+(270+Math.cos(ang)*350)+' '+(436+Math.sin(ang)*400),'rgba(228,206,227,.66)',1.2)}}break;
 case 'wake':
 apartment(c,t);person(c,'mira',270,470+22*(1-q),1.8,t,a('mira',{blink:1,fear:.15},{blink:0,fear:.88,jaw:.4}),.72);text(c,'03:17',92,687,27,'#eea4ba');break;
 case 'mark':
 dark(c);person(c,'mira',270,180,2.7,t,a('mira',{fear:.8},{fear:.55,gazeY:.6}),.15);
 c.save();c.translate(310,381);c.rotate(.3);for(let i=0;i<6;i++){c.rotate(Math.PI/3);ellipse(c,0,-8,2.6,9,'#a03d5c')}c.restore();fingers(c,340,517-70*q,1.1,-.85,.4);break;
 case 'calls':apartment(c,t);phone(c,270+Math.sin(t*30)*1.4,485,1.48,'calls',t);break;
 case 'painting':
 dark(c);if(u<.30)phone(c,270,483,1.45,'painting',t);else{const zoom=1+.30*easeFace((u-.3)/.7);c.save();c.translate(270,460);c.scale(zoom,zoom);c.translate(-270,-460);painting(c,55,154,430,590,t);c.restore();text(c,'1899',270,112,27,'#d7c5c6');text(c,'ПОСЛЕДНЯЯ НЕВЕСТА',270,797,20,'#d8b8c4');text(c,'АЛОЙ ЛУНЫ',270,825,20,'#d8b8c4')}break;
 case 'door':door(c,t);for(const k of [.25,1.15,2.05]){const f=pulse(t,k,k+.045,k+.12,k+.3);if(f>0)rect(c,68,95,404,729,'rgba(236,155,172,'+(f*.055)+')')}break;
 case 'peephole':
 dark(c);c.save();c.beginPath();c.arc(270,455,202,0,Math.PI*2);c.clip();alley(c,t);person(c,'ren',270,480,1.13,t,a('ren',{warmth:.16},{warmth:.28,gazeX:0}),.06);c.restore();ellipse(c,270,455,205,205,'rgba(0,0,0,0)','#6c5866',6);break;
 case 'call':apartment(c,t);person(c,'mira',180,470,1.39,t,a('mira',{fear:.3},{fear:.83,gazeX:.5}),.38);phone(c,417,669,.64,'call',t);break;
 case 'question':door(c,t);person(c,'mira',270,488,1.60,t,a('mira',{fear:.55},{fear:.8,gazeX:.5},true),.4);break;
 case 'truth':
 dark(c);person(c,'ren',396,430,1.04,t,a('ren',{sadness:.32},{fear:.1,gazeX:-.5}),.12);person(c,'yuna',167,518,1.43,t,a('yuna',{fear:.6},{fear:.95,gazeX:.5},true),.35);break;
 case 'handle':
 door(c,t);c.save();c.translate(434,512);c.rotate(q*.56);line(c,'M0 0H-49','#1d202d',15);line(c,'M0 0H-49','#b5a496',11);line(c,'M0 -3H-49','#ebc6b9',2);c.restore();
 if(u>.62){c.save();c.globalAlpha=.3*easeFace((u-.62)/.38);person(c,'mira',270,410,.9,t,a('mira',{warmth:.8},{warmth:.9,fear:0},true),.05);c.restore()}break;
 case 'end':rect(c,0,0,W,H,'#080a13');text(c,'А Л А Я  Л У Н А',270,465,33,'#e5a8b8');text(c,'ПРОДОЛЖЕНИЕ СЛЕДУЕТ',270,510,15,'#c5aebf');break;
 }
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
export class ScarletMoonEpisode01 extends Stage{
 constructor(canvas:HTMLCanvasElement){super(canvas,{duration:120,width:1080,height:1920,fps:30,substeps:2,preroll:0})}
 protected update(_t:number,_dt:number){}
 protected draw(t:number,_frame:number){
 const c=this.ctx,s=SHOTS.find(v=>t<v.b)||SHOTS[SHOTS.length-1],local=t-s.a,u=cl(local/(s.b-s.a));
 c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';dark(c);
 c.save();const z=s.id==='end'?1:1+.025*easeFace(u);c.translate(270,480);c.scale(z,z);c.translate(-270,-480);scene(c,s,local);c.restore();
 if(s.id!=='end'){const v=c.createRadialGradient(270,470,190,270,470,590);v.addColorStop(0,'rgba(7,10,21,0)');v.addColorStop(1,'rgba(7,10,21,.48)');rect(c,0,0,W,H,v);rect(c,0,0,W,88,gradient(c,0,0,0,88,[[0,'rgba(10,12,22,.88)'],[1,'rgba(10,12,22,0)']]));text(c,'АЛАЯ ЛУНА',23,31,17,'#e7afbd','left');text(c,'01 / ЗАПАХ НОЧНЫХ ЦВЕТОВ',23,54,11,'#c1b4c6','left');caption(c,s,local)}
 c.restore();
 }
}
