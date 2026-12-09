import {type C,path,line,ellipse,rect,gradient,text,ink} from './art';
const W=540,H=960;
const rand=(i:number)=>{const a=Math.sin(i*127.1+311.7)*43758.5453;return a-Math.floor(a)};
export function moon(c:C,x:number,y:number,r:number){const glow=c.createRadialGradient(x,y,r*.2,x,y,r*2.7);glow.addColorStop(0,'rgba(212,57,90,.32)');glow.addColorStop(1,'rgba(212,57,90,0)');rect(c,x-r*3,y-r*3,r*6,r*6,glow);ellipse(c,x,y,r,r,gradient(c,x-r,y-r,x+r,y+r,[[0,'#eea1a0'],[.48,'#d75a70'],[1,'#96364f']]));c.save();c.clip(new Path2D('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0'));for(let i=0;i<32;i++)ellipse(c,x+(rand(i)*2-1)*r,y+(rand(i+77)*2-1)*r,3+rand(i+92)*r*.16,3+rand(i+31)*r*.11,'rgba(112,35,67,.12)');c.restore();}
export function alley(c:C,t:number){
 rect(c,0,0,W,H,gradient(c,0,0,0,H,[[0,'#151c35'],[.42,'#42405d'],[.7,'#242b3e'],[1,'#141a2b']]));
 moon(c,345,126,56);
 for(let i=0;i<12;i++){const x=i*47-10,h=90+rand(i+7)*190;rect(c,x,410-h,44,h,'#252b40');for(let j=0;j<5;j++)if(rand(i*10+j)>.6)rect(c,x+8,416-h+j*23,8,12,'#665b6b')}
 path(c,'M0 0L175 231 210 574 0 792Z','#1b2032',ink,2);path(c,'M540 0L365 231 330 574 540 792Z','#23243a',ink,2);
 for(const side of [-1,1]){
 c.save();if(side===1){c.translate(W,0);c.scale(-1,1)}
 for(let i=0;i<11;i++){const x=i*17;line(c,'M'+x+' 0L'+(175+x*.12)+' 241L'+(208+x*.025)+' 574','#34374b',1.25)}
 for(let i=0;i<8;i++){const y=66+i*69;line(c,'M0 '+y+'L'+(176+(y>300?24:0))+' '+(235+(y-240)*.35),'#3b3c50',1.4)}
 for(let i=0;i<4;i++){const x=17+i*32,y=160+i*42;path(c,'M'+x+' '+y+'l23 16v'+(98-i*12)+'l-23 -4Z','#111c2c','#525060',1.2);line(c,'M'+(x+10)+' '+(y+8)+'v'+(83-i*12),'#53505d',1);if(i%2===0)path(c,'M'+(x+2)+' '+(y+4)+'l8 6v'+(55-i*6)+'l-8 -3Z','#66505e')}
 path(c,'M15 394L100 412V615L15 677Z','#111a2a','#51515e',2.2);path(c,'M23 410L91 425V531L23 555Z',gradient(c,23,410,91,550,[[0,'#263f52'],[.55,'#534457'],[1,'#202838']]),'#63616a',1.4);line(c,'M57 417V541M23 480L91 473','#747183',1);
 line(c,'M114 96L132 173 132 553','#555664',3);line(c,'M119 96L137 173 137 553','#21273a',2);
 c.restore();
 }
 path(c,'M210 574H330L540 792V960H0V792Z',gradient(c,0,575,0,960,[[0,'#6a5a70'],[.35,'#343448'],[1,'#151d2d']]));
 for(let i=0;i<12;i++){let x=i*50-10;line(c,'M'+(221+i*9)+' 575L'+x+' 960','#575264',.8)}
 for(let i=0;i<10;i++){let y=580+i*i*4.5;line(c,'M'+Math.max(0,210-(y-574))+' '+y+'H'+Math.min(540,330+y-574),'#77707e',.7)}
 // neon, wet street light pools, windows and puddle streaks
 rect(c,21,295,75,8,'#be6c91');rect(c,443,258,8,91,'#879dc3');text(c,'月',58,289,31,'#eca9ba');
 for(const [x,y,color] of [[48,750,'rgba(202,82,125,.18)'],[468,810,'rgba(98,155,202,.18)'],[270,620,'rgba(213,146,156,.12)']] as [number,number,string][]){const q=c.createRadialGradient(x,y,0,x,y,145);q.addColorStop(0,color);q.addColorStop(1,'rgba(0,0,0,0)');rect(c,x-150,y-150,300,300,q)}
 for(let i=0;i<95;i++){let y=590+rand(i+8)*370,x=rand(i)*540,w=5+(y-570)*.13*rand(i+17);line(c,'M'+x+' '+y+'q'+w*.5+' '+Math.sin(t*1.1+i)*1.5+' '+w+' 0',i%3===0?'rgba(207,106,141,.30)':'rgba(124,155,184,.25)',.5+rand(i+13)*1.8)}
}
export function rain(c:C,t:number,front=false){const N=front?70:150;for(let i=0;i<N;i++){const k=i+(front?500:0),speed=front?650:340;const y=((rand(k+12)*1100+t*(speed+rand(k)*220))%1100)-70,x=((rand(k+31)*650-t*(45+rand(k+4)*20))%650+650)%650-45,len=front?22+rand(k+3)*35:8+rand(k+3)*19;line(c,'M'+x+' '+y+'l'+(-len*.18)+' '+len,front?'rgba(194,204,229,.19)':'rgba(166,181,207,.23)',front?1.2:.65)}}
export function lily(c:C,x:number,y:number,s:number,t:number,phase=0){
 c.save();c.translate(x,y);c.scale(s,s);c.rotate(.06*Math.sin(t*1.7+phase));line(c,'M0 0Q-5 -43 0 -88','#4b655b',2.4);path(c,'M-2 -18Q-30 -46 -44 -36Q-25 -14 -2 -18Z','#44645c','#243c43',.8);
 c.translate(0,-88);
 for(let j=0;j<6;j++){c.save();c.rotate(j*Math.PI/3+.15*Math.sin(t*.8+phase));path(c,'M0 0Q-13 -21 -7 -34Q10 -38 16 -22Q3 -20 4 -8Z',gradient(c,0,0,0,-37,[[0,'#76293f'],[.5,'#c64962'],[1,'#f1a4a4']]),'#7b344b',.8);line(c,'M0 0Q-10 -25 -5 -43','#ed8e99',.95);ellipse(c,-5,-43,1.9,1.9,'#efc1a8');c.restore()}
 ellipse(c,0,0,4,4,'#e18a91');c.restore()
}
export function apartment(c:C,t:number){
 rect(c,0,0,W,H,gradient(c,0,0,540,960,[[0,'#343246'],[.45,'#222739'],[1,'#151d2a']]));
 path(c,'M0 680L540 650V960H0Z','#373141');
 for(let i=0;i<10;i++)line(c,'M'+i*60+' 680L'+(i*100-180)+' 960','#4f4450',2);
 rect(c,65,112,290,465,'#171c2b');rect(c,78,125,264,438,'#283b54');moon(c,249,230,54);
 for(let i=0;i<45;i++){let x=82+rand(i)*254,y=126+((rand(i+80)*420+t*(15+rand(i)*25))%420);line(c,'M'+x+' '+y+'v'+(7+rand(i+9)*19),'rgba(167,189,218,.35)',.9)}
 rect(c,201,125,8,438,'#232a3b');rect(c,78,341,264,9,'#232a3b');rect(c,60,559,301,17,'#5e4d59');
 path(c,'M40 89H113Q77 282 126 606L32 637Z','#574155',ink,2);path(c,'M340 89H378L399 637 311 608Q354 300 340 89Z','#47374d',ink,2);
 for(let i=0;i<7;i++)line(c,'M'+(44+i*9)+' 99Q'+(27+i*8)+' 374 '+(46+i*10)+' 611','#786075',1.3);
 path(c,'M393 222Q463 159 523 222V650H393Z','#6e545d',ink,3);path(c,'M402 230Q463 183 514 230V640H402Z',gradient(c,402,230,514,640,[[0,'#586279'],[.45,'#252d45'],[1,'#423247']]),'#a4837f',1.3);
 path(c,'M0 722H281L355 960H0Z','#6c526a',ink,2);path(c,'M0 708Q150 686 281 722L304 793H0Z','#958092',ink,2);for(let i=0;i<6;i++)line(c,'M'+i*48+' 728l15 53','#786176',1.5);
 lily(c,303,558,.57,t,1);
}
export function mist(c:C,t:number){for(let i=0;i<5;i++){let x=270+Math.sin(t*.23+i)*140,y=590+i*71;const q=c.createRadialGradient(x,y,15,x,y,220);q.addColorStop(0,'rgba(121,118,153,.058)');q.addColorStop(1,'rgba(121,118,153,0)');rect(c,x-220,y-220,440,440,q)}}
