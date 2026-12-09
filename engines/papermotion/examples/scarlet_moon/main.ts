import {Stage} from '../../src';
import {facialPose,easeFace,type FaceKey} from '../../src/rig/FacePerformance';
import {portrait,CAST,type Person,type C,rect,ellipse,gradient,text,line,path} from './art';
import {alley,apartment,rain,moon,mist,lily} from './world';
const keys:Record<Person,FaceKey[]>={
 mira:[{at:0,pose:{sadness:.25,gazeX:-.3}},{at:.9,pose:{warmth:.55,sadness:.15,gazeX:.3,turn:.3}},{at:1.55,pose:{fear:.9,warmth:0,gazeX:.6,jaw:.47}},{at:2.5,pose:{fear:.55,gazeX:-.4,jaw:.12}}],
 ren:[{at:0,pose:{warmth:.14,gazeX:-.3}},{at:1.1,pose:{warmth:.75,gazeX:.2,turn:-.2}},{at:2.0,pose:{warmth:.08,sadness:.56,gazeY:.25}},{at:2.5,pose:{sadness:.32,gazeX:-.25}}],
 yuna:[{at:0,pose:{anger:.24,gazeY:.2}},{at:.9,pose:{anger:.58,gazeX:.4}},{at:1.7,pose:{fear:.85,anger:.1,jaw:.4,gazeX:-.4}},{at:2.5,pose:{fear:.35,anger:.45,jaw:0}}],
 evelina:[{at:0,pose:{sadness:.4,gazeX:.1}},{at:1.4,pose:{warmth:.28,sadness:.13,gazeY:-.1}},{at:2.5,pose:{warmth:0,anger:.3,turn:.2}}]
};
const cast:Person[]=['mira','ren','yuna','evelina'];
function title(c:C,s:string,sub:string){
 rect(c,0,0,540,121,gradient(c,0,0,0,121,[[0,'rgba(12,13,25,.89)'],[1,'rgba(12,13,25,0)']]));
 text(c,'А Л А Я   Л У Н А',26,37,18,'#efb1bc','left');text(c,s,26,65,13,'#c5b7cd','left');
 rect(c,0,824,540,136,gradient(c,0,824,0,960,[[0,'rgba(12,13,25,0)'],[.6,'rgba(12,13,25,.88)'],[1,'#0e1220']]));
 text(c,sub,270,905,17,'#e3cfdb');
}
function vignette(c:C){const v=c.createRadialGradient(270,460,160,270,460,580);v.addColorStop(0,'rgba(10,12,23,0)');v.addColorStop(1,'rgba(9,11,22,.55)');rect(c,0,0,540,960,v)}
function model(c:C,id:Person,t:number){
 rect(c,0,0,540,960,gradient(c,0,0,540,960,[[0,'#1b243e'],[.4,'#42324a'],[1,'#111a2b']]));
 moon(c,399,216,74);for(let i=0;i<5;i++)lily(c,38+i*116,879,.5+(i%2)*.3,t,i);
 const a=facialPose(t,keys[id],id==='ren'?[]:[.6,2.2],cast.indexOf(id));
 const z=1.65+.08*easeFace(t/2.5);
 portrait(c,id,270,438,z,t,a,id==='evelina'?.55:.75);
 mist(c,t);vignette(c);title(c,'МОДЕЛЬ / '+CAST[id].name,CAST[id].age+'  •  '+CAST[id].tag);
}
function encounter(c:C,t:number){
 alley(c,t);rain(c,t);
 const u=easeFace(t/3.3);
 c.save();c.translate(270,480);c.scale(1+.045*u,1+.045*u);c.translate(-270,-480);
 // Two layers of actors, with a separation of depth and a clear line of sight.
 const ren=facialPose(t,[{at:0,pose:{warmth:.26,gazeX:-.5}},{at:1.8,pose:{warmth:.55,gazeX:-.55,turn:-.5}},{at:3.3,pose:{warmth:0,sadness:.3,gazeY:.2}}],[]);
 portrait(c,'ren',386,476,1.04,t,ren,.22);
 const mira=facialPose(t,[{at:0,pose:{gazeX:.4,sadness:.18}},{at:1.4,pose:{warmth:.4,gazeX:.65,turn:.6}},{at:3.3,pose:{fear:.74,warmth:0,jaw:.28,gazeX:-.6,turn:-.4}}],[.65,2.75],2);
 portrait(c,'mira',177,480,1.21,t,mira,1.15);
 for(let i=0;i<4;i++)lily(c,38+i*145,893,.69+(i%2)*.25,t,i);
 c.restore();mist(c,t);rain(c,t,true);vignette(c);title(c,'ТЕСТ / НОЧНОЙ ПЕРЕУЛОК',t<1.6?'Ты всё ещё любишь эти цветы?':'Мы знакомы?');
}
function mirror(c:C,t:number){
 apartment(c,t);
 const a=facialPose(t,[{at:0,pose:{gazeX:.25,sadness:.25}},{at:1,pose:{fear:.95,jaw:.4,gazeX:.7}},{at:2.7,pose:{fear:.68,jaw:.1,gazeX:.4}}],[.5],3);
 c.save();c.clip(new Path2D('M402 230Q463 183 514 230V640H402Z'));
 const ref={...a,warmth:.75,fear:0,jaw:0,gazeX:-.35,blink:0};
 portrait(c,'mira',458,360,.60,t,ref,.2);c.restore();
 portrait(c,'mira',225,510,1.55,t,a,.36);
 vignette(c);title(c,'ТЕСТ / ОТРАЖЕНИЕ','Почему оно улыбается?');
 if(t>2.25){c.save();c.globalAlpha=easeFace((t-2.25)/.45);rect(c,0,0,540,960,'#100f1b');text(c,'АЛАЯ ЛУНА',270,465,37,'#e9b3bf');text(c,'ПРОДОЛЖЕНИЕ СЛЕДУЕТ',270,511,14,'#b3a5bf');c.restore()}
}
export class ScarletMoonArtTest extends Stage{
 constructor(canvas:HTMLCanvasElement){super(canvas,{duration:16,width:1080,height:1920,fps:30,substeps:2,preroll:0});}
 protected update(_t:number,_dt:number){}
 protected draw(t:number,_frame:number){const c=this.ctx;c.save();c.scale(2,2);c.lineJoin='round';c.lineCap='round';if(t<10){const i=Math.min(3,Math.floor(t/2.5));model(c,cast[i],t-i*2.5)}else if(t<13.3)encounter(c,t-10);else mirror(c,t-13.3);c.restore();}
}
