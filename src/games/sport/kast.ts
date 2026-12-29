// Dart, bågskytte och basket. Alla spelar samtidigt.
import {Gren,kl,mix,sl,gauss,tal} from './gren';
const NUM=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];export const DNUM=NUM;export const DR={bull:.075,ring:.16,t0:.52,t1:.63,d0:.88,d1:1};
/** Vad en pil är värd. x och y mäts från tavlans mitt, där kanten ligger på 1. */
export function värde(x:number,y:number,vrid=0,guld=-1){const r=Math.hypot(x,y);if(r>DR.d1)return{v:0,t:'Bom',i:-1};if(r<DR.bull)return{v:50,t:'MITT I PRICK!',i:-1,b:1};if(r<DR.ring)return{v:25,t:'25',i:-1};let a=Math.atan2(x,y)-vrid;a=((a+Math.PI/20)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);const i=Math.min(19,Math.floor(a/(Math.PI/10))),m=r>DR.t0&&r<DR.t1?3:r>DR.d0?2:1,g=i===guld?3:1,v=NUM[i]*m*g;return{v,t:(m===3?'Trippel ':m===2?'Dubbel ':'')+NUM[i]+(g>1?' × 3':''),i,b:m===3||g>1?1:0}}
export const DROND:any={vanlig:{n:'Klassisk tavla',s:'Mitten ger 50. Den smala innerringen ger tre gånger så mycket.'},ballong:{n:'Ballonger',s:'Bara ballongerna ger poäng. Små är värda mest.'},snurr:{n:'Snurrtavlan',s:'Tavlan snurrar. Vänta på rätt läge!'},guld:{n:'Guldbiten',s:'Den gyllene biten ger tre gånger så mycket, men den flyttar sig.'},kaos:{n:'Kaos',s:'Tavlan snurrar och har en guldbit. Dubbla poäng!'}};
export class Dart extends Gren{
  id='dart';ronder:string[]=[];r=-1;fas:'in'|'på'|'ut'='in';vila=0;tid=0;sik:Record<string,any>={};pilar:any[]=[];kvar:Record<string,number>={};vrid=0;vf=0;guld=-1;gt=0;ball:any[]=[];nid=0;nr=0;top:Record<string,number>={};
  start(){const o=['ballong','snurr','guld'].sort(()=>Math.random()-.5);this.ronder=['vanlig',...o,'kaos'].slice(0,this.api.n(4,1,3));if(this.ronder.length<5&&this.ronder.length>3)this.ronder[3]=Math.random()<.5?'kaos':this.ronder[3];for(const p of this.ps)this.sik[p.id]={x:0,y:0,h:0,d:0};this.rond()}
  get typ(){return this.ronder[this.r]}
  rond(){this.r++;this.nr++;this.fas='in';this.vila=3.2;this.tid=30;this.pilar=[];this.guld=-1;this.vf=0;this.ball=[];for(const p of this.ps)this.kvar[p.id]=3;if(this.typ==='ballong')for(let i=0;i<9;i++)this.nyBall();this.api.refresh()}
  nyBall(){for(let f=0;f<20;f++){const x=sl(-.95,.95),y=sl(-.9,.9);if(this.ball.some(b=>Math.hypot(b.x-x,b.y-y)<b.r+.2))continue;const l=Math.random(),q=l<.12?{r:.1,v:100}:l<.45?{r:.14,v:50}:{r:.19,v:30};this.ball.push({id:++this.nid,x,y,...q,c:this.nid%6,t:0});return}}
  onStream(p:string,d:any){const s=this.sik[p];if(!s)return;s.x=kl(tal(d.x,s.x),-1.3,1.3);s.y=kl(tal(d.y,s.y),-1.3,1.3);s.h=d.h?1:0;s.d=kl(tal(d.d))}
  kasta(p:string,x:number,y:number){if(this.fas!=='på'||!(this.kvar[p]>0)||this.pilar.some(q=>q.by===p&&q.t<.26))return;this.kvar[p]--;this.pilar.push({id:++this.nid,by:p,x:x+gauss()*.012,y:y+gauss()*.012,t:0,l:0,v0:0});this.sik[p].h=0;this.ljud('kast',.4,1.4);this.api.refresh()}
  onInput(p:string,d:any){if(d?.a==='kast'&&this.sik[p])this.kasta(p,kl(tal(d.x),-1.3,1.3),kl(tal(d.y),-1.3,1.3))}
  landa(q:any){q.l=1;const T=this.typ;let r:any;if(T==='ballong'){const b=this.ball.filter(b=>Math.hypot(b.x-q.x,b.y-q.y)<b.r+.03).sort((a,c)=>c.v-a.v)[0];if(b){this.ball=this.ball.filter(x=>x!==b);r={v:b.v,t:String(b.v),b:b.v>=100?1:0};this.fx.push({k:'pop',x:b.x,y:b.y,c:b.c});this.ljud('pang',.35,1.7);this.api.after(900,()=>{if(this.typ==='ballong'&&this.fas==='på')this.nyBall()})}else r={v:0,t:'Bom'}}else{r=värde(q.x,q.y,this.vrid,this.guld);if(T==='kaos')r.v*=2;q.v0=this.vrid}
    q.v=r.v;this.P[q.by]+=r.v;this.top[q.by]=Math.max(this.top[q.by]||0,r.v);this.ljud(r.v?'hammare':'oj',r.v?.5:.35,1.5);if(r.b){this.ljud('applad',.45);if(r.v>=50)this.ljud('kling',.5)}this.fx.push({k:'träff',x:q.x,y:q.y,s:r.v?`+${r.v}`:r.t,by:q.by,b:r.b});this.sist={...this.sist,[q.by]:r.v?`${r.t}: ${r.v} poäng`:'Bom!'};if(r.t==='MITT I PRICK!')this.ropa('Mitt i prick!',this.namn(q.by));this.api.refresh()}
  sist:Record<string,string>={};
  tick(dt:number){this.T+=dt;this.tk=performance.now();const T=this.typ;if(T==='snurr'||T==='kaos'){const m=T==='kaos'?1.1:.85+.5*Math.sin(this.T*.5);this.vf+=(m-this.vf)*Math.min(1,dt);this.vrid+=this.vf*dt}else this.vrid=0;
    for(const b of this.ball)b.t+=dt;if((T==='guld'||T==='kaos')&&(this.gt-=dt)<=0){this.gt=T==='kaos'?5:4;let n;do n=Math.random()*20|0;while(n===this.guld);this.guld=n;if(this.fas==='på')this.ljud('klick',.35)}
    if(this.fas==='in'){if((this.vila-=dt)<=0){this.fas='på';this.ljud('gong',.5);this.api.refresh()}return}
    for(const q of this.pilar)if(!q.l&&(q.t+=dt)>=.26)this.landa(q);
    if(this.fas==='på'){this.tid-=dt;const kvar=this.ps.some(p=>this.på(p.id)&&this.kvar[p.id]>0);if((this.tid<=0||!kvar)&&this.pilar.every(q=>q.l)){this.fas='ut';this.vila=2.4;this.api.refresh()}return}
    if((this.vila-=dt)<=0){if(this.r+1>=this.ronder.length)this.klar=true;else this.rond()}}
  timeUp(){if(this.fas==='in')this.vila=0;else this.tid=0}
  botAt:any={};botTick(p:string,_:number){const s=this.sik[p];if(!s||this.fas!=='på'||!(this.kvar[p]>0))return;const q=this.botAt[p]||={t:0};if(!q.a){q.a=1;q.t=this.T+sl(1.4,3.6);let m=[0,0];if(this.typ==='ballong'){const b=this.ball[Math.random()*this.ball.length|0];if(b)m=[b.x,b.y]}else if(this.guld>=0){const a=this.guld*Math.PI/10+this.vrid;m=[Math.sin(a)*.57,Math.cos(a)*.57]}else if(Math.random()<.5)m=[0,.57];q.x=m[0]+gauss()*.13;q.y=m[1]+gauss()*.13}s.h=1;s.x+=(q.x-s.x)*.14;s.y+=(q.y-s.y)*.14;if(this.T>q.t){q.a=0;this.kasta(p,q.x,q.y)}}
  phone(p:string){const n=this.kvar[p]||0,k=this.fas==='på'&&n>0,R=DROND[this.typ]||DROND.vanlig;return{v:'dart',kan:k,vidd:1,big:'🎯',col:this.ps.find(x=>x.id===p)?.color,msg:k?`${n} ${n===1?'pil':'pilar'} kvar`:this.fas==='in'?R.n:n?'Vänta…':this.sist[p]||'Vänta på de andra',sub:k?this.sist[p]||R.n:this.fas==='in'?R.s:`${this.P[p]||0} poäng totalt`}}
  res(){return this.ps.map(p=>({id:p.id,v:this.P[p.id],t:`${this.P[p.id]} poäng`}))}
}
export const BX=1.8,BAGR:any=[{id:'ang',n:'Blomsterängen',s:'Mitten av tavlorna ger mest'},{id:'vind',n:'Stormkullen',s:'Vinden tar pilen. Titta på flaggan!'},{id:'natt',n:'Midnattsskogen',s:'Dubbla poäng i mörkret'},{id:'sno',n:'Fjälltoppen',s:'Allt går fortare här uppe'}];
export const BSORT:any={tavla:{r:.27},ballong:{r:.15,v:50},apple:{r:.12,v:150},guld:{r:.15,v:300},katt:{r:.2,v:-100}};
export class Bage extends Gren{
  id='bage';r=-1;max=3;ord:any[]=[];fas:'in'|'på'|'ut'='in';vila=0;tid=0;nr=0;sik:Record<string,any>={};pilar:any[]=[];mål:any[]=[];nid=0;sp=0;vind=0;vt=0;ladd:Record<string,number>={};antal:Record<string,number>={};sist:Record<string,string>={};svit:Record<string,number>={};
  start(){this.max=this.api.n(3,1,2);const m=BAGR.slice(1).sort(()=>Math.random()-.5);this.ord=[BAGR[0],...m].slice(0,this.max);for(const p of this.ps)this.sik[p.id]={x:0,y:0,h:0,d:0};this.rond()}
  get bana(){return this.ord[Math.max(0,this.r)]||BAGR[0]}
  rond(){this.r++;this.nr++;this.fas='in';this.vila=3.6;this.tid=28;this.mål=[];this.pilar=[];this.vind=0;this.vt=0;this.api.refresh()}
  nytt(){const l=Math.random(),k=l<.5?'tavla':l<.72?'ballong':l<.84?'apple':l<.92?'katt':'guld',d=Math.random()<.5?1:-1,f=(this.bana.id==='sno'?1.5:1)*(1+.1*this.r);const o:any={id:++this.nid,k,r:BSORT[k].r,t:0,z:0};if(k==='ballong'){o.x=sl(-1.5,1.5);o.y=-1.25;o.vx=sl(-.12,.12);o.vy=sl(.28,.42)*f;o.z=2}else{const rad=k==='guld'?2:Math.random()*3|0;o.z=rad;o.x=d*-2.15;o.y=[-.62,-.05,.55][rad]+(k==='guld'?.25:0);o.vx=d*(k==='guld'?.95:sl(.32,.6))*f;o.vy=0;if(k==='tavla')o.r=[.3,.25,.2][rad]}if(k!=='ballong'&&this.mål.some(m=>m.z===o.z&&Math.abs(m.x-o.x)<.62))return;this.mål.push(o)}
  onStream=Dart.prototype.onStream;
  onInput(p:string,d:any){if(d?.a==='kast'&&this.sik[p])this.skjut(p,kl(tal(d.x),-2.1,2.1),kl(tal(d.y),-1.3,1.3),kl(tal(d.d,1)))}
  skjut(p:string,x:number,y:number,d:number){if(this.fas!=='på'||this.T<(this.ladd[p]||0))return;this.ladd[p]=this.T+.42;this.sik[p].h=0;this.pilar.push({id:++this.nid,by:p,x:x+this.vind*.34,y:y-Math.max(0,.75-d)*.6,x0:x,t:0,l:0,d});this.ljud('svisch',.4,1.3);this.antal[p]=(this.antal[p]||0)+1}
  landa(q:any){q.l=1;const m=this.mål.filter(m=>!m.död&&Math.hypot(m.x-q.x,m.y-q.y)<m.r+.02).sort((a,b)=>a.z-b.z)[0];if(!m){this.svit[q.by]=0;this.fx.push({k:'miss',x:q.x,y:q.y,by:q.by});return}const e=Math.hypot(m.x-q.x,m.y-q.y)/m.r,D=this.bana.id==='natt'?2:1;let v=m.k==='tavla'?(e<.3?100:e<.65?60:30):BSORT[m.k].v;v*=v>0?D:1;if(v>0){const n=this.svit[q.by]=(this.svit[q.by]||0)+1;if(n>=3)v+=Math.min(50,(n-2)*10)}else this.svit[q.by]=0;m.död=1;m.dt=0;m.av=q.by;this.P[q.by]=Math.max(0,this.P[q.by]+v);this.stats[q.by]=(this.stats[q.by]||0)+(v>0?1:0);this.fx.push({k:'träff',x:m.x,y:m.y,z:m.z,m:m.id,s:(v>0?'+':'')+v,by:q.by,b:m.k==='guld'||m.k==='tavla'&&e<.3,sort:m.k});this.ljud(m.k==='ballong'?'pang':m.k==='katt'?'aj':m.k==='guld'?'mynt':'hammare',.5,m.k==='ballong'?1.7:1.2);if(m.k==='guld'){this.ljud('fanfar',.4);this.ropa('Guldfågeln!',this.namn(q.by))}this.sist[q.by]=v>0?`+${v}`:`Aj, inte katten! ${v}`;this.api.refresh()}
  tick(dt:number){this.T+=dt;this.tk=performance.now();if(this.fas==='in'){if((this.vila-=dt)<=0){this.fas='på';this.ljud('gong',.5);this.api.refresh()}return}
    for(const q of this.pilar)if(!q.l&&(q.t+=dt)>=.3)this.landa(q);this.pilar=this.pilar.filter(q=>!q.l);for(const m of this.mål){if(m.död){m.dt+=dt;continue}m.t+=dt;m.x+=m.vx*dt;m.y+=m.vy*dt+(m.k==='guld'?Math.sin(m.t*5)*.35*dt:0)}this.mål=this.mål.filter(m=>m.död?m.dt<.6:Math.abs(m.x)<2.2&&m.y<1.45);
    if(this.bana.id==='vind'){if((this.vt-=dt)<=0){this.vt=sl(4,6.5);this.vm=(Math.random()<.5?-1:1)*sl(.35,1)}this.vind+=((this.vm||0)-this.vind)*Math.min(1,dt*1.5)}
    if(this.fas==='på'){this.tid-=dt;if((this.sp-=dt)<=0&&this.mål.length<5+Math.min(5,this.ps.length)){this.sp=sl(.25,.6)*(this.ps.length>5?.75:1);this.nytt()}if(this.tid<=0){this.fas='ut';this.vila=2.2;this.ljud('visslap',.6);this.api.refresh()}return}
    if((this.vila-=dt)<=0){if(this.r+1>=this.max)this.klar=true;else this.rond()}}
  vm=0;timeUp(){if(this.fas==='in')this.vila=0;else this.tid=0}
  botAt:any={};botTick(p:string,_:number){const s=this.sik[p];if(!s||this.fas!=='på')return;const q=this.botAt[p]||={t:0};const m=this.mål.find(m=>m.id===q.m&&!m.död);if(!m){if(this.T<q.t)return;const L=this.mål.filter(m=>!m.död&&m.k!=='katt'&&Math.abs(m.x)<1.7);const v=L[Math.random()*L.length|0];if(!v)return;q.m=v.id;q.t=this.T+sl(1,2.2);q.ox=gauss()*.12;q.oy=gauss()*.12;s.d=0;return}s.h=1;s.d=Math.min(1,s.d+.07);const tx=m.x+m.vx*.3+q.ox-this.vind*.3,ty=m.y+m.vy*.3+q.oy;s.x+=(tx-s.x)*.22;s.y+=(ty-s.y)*.22;if(this.T>q.t){q.m=0;q.t=this.T+sl(.5,1.4);this.skjut(p,s.x,s.y,1)}}
  phone(p:string){const k=this.fas==='på';return{v:'bage',kan:k,vidd:1.7,big:'🏹',col:this.ps.find(x=>x.id===p)?.color,msg:k?`${this.P[p]||0} poäng`:this.fas==='in'?this.bana.n:'Bra skjutet!',sub:k?this.sist[p]||'Håll in, sikta och släpp':this.fas==='in'?this.bana.s:`${this.P[p]||0} poäng`}}
  res(){return this.ps.map(p=>({id:p.id,v:this.P[p.id],t:`${this.P[p.id]} poäng`}))}
}
export const KFLYG=1.05;
export class Korg extends Gren{
  id='korg';halv=0;max=2;fas:'in'|'på'|'ut'='in';vila=0;tid=0;nr=0;c=.6;w=.3;mitt=.6;byt=0;bollar:any[]=[];nid=0;senast:Record<string,number>={};tips:Record<string,string>={};svit:Record<string,number>={};skott:Record<string,number>={};i:Record<string,number>={};vakt=0;vm=0;
  start(){this.max=this.api.n(2,1,2);this.period()}
  period(){this.halv++;this.nr++;this.fas='in';this.vila=3.4;this.tid=36;this.bollar=[];this.c=this.mitt=.6;this.byt=6;this.vakt=0;for(const p of this.ps)this.svit[p.id]=0;this.api.refresh()}
  get zon(){return[this.mitt-this.w/2,this.mitt+this.w/2]}
  onInput(p:string,d:any){if(d?.a==='kast'&&p in this.P)this.kasta(p,kl(tal(d.k,.6),.05,1.4))}
  kasta(p:string,k:number){if(this.fas!=='på'||this.bollar.some(b=>b.by===p&&b.t<.55))return;const e=Math.abs(k-this.mitt),h=this.w/2,g=e<h*.45?3:e<h?2:e<h+.05&&Math.random()<.35?2:0;this.senast[p]=k;this.skott[p]=(this.skott[p]||0)+1;this.bollar.push({id:++this.nid,by:p,k,t:0,l:0,g,d:k-this.mitt,eld:this.svit[p]>=3,sn:sl(-1,1)});this.tips[p]=g?'':k<this.mitt?'För löst! Ta i mer':'För hårt! Ta det lugnare';this.ljud('kast',.4);this.fx.push({k:'kast',by:p});this.api.refresh()}
  /** Målvakten står i vägen när armen är uppe. */
  get uppe(){return this.halv>1&&this.vakt>.55}
  landa(b:any){b.l=1;b.lt=0;if(b.g&&this.uppe){b.g=0;b.block=1;this.tips[b.by]='Blockad! Vänta tills handen är nere';this.ljud('studs',.7,.7);this.fx.push({k:'block',by:b.by})}
    if(b.g){const n=this.svit[b.by]=(this.svit[b.by]||0)+1,v=(b.g+(n>3?1:0))*(this.tid<10?2:1);b.v=v;this.P[b.by]+=v;this.stats[b.by]=(this.stats[b.by]||0)+1;this.tips[b.by]=b.g===3?'Rakt i nätet!':n>=3?`${n} i rad! Du brinner`:'Där satt den!';this.fx.push({k:'mål',by:b.by,s:`+${v}`,ren:b.g===3,n});this.ljud(b.g===3?'svisch':'gummi',.5);this.ljud('mynt',.3);if(n===3){this.ljud('eld',.5);this.ropa(`${this.namn(b.by)} brinner!`,'Varje korg ger en poäng extra')}}
    else{this.svit[b.by]=0;if(!b.block)this.ljud('studs',.45)}this.api.refresh()}
  tick(dt:number){this.T+=dt;this.tk=performance.now();if(this.fas==='in'){if((this.vila-=dt)<=0){this.fas='på';this.ljud('visslap',.6);this.api.refresh()}return}
    if(this.halv>1){const q=(this.T%3.4)/3.4;this.vakt+=((q>.45&&q<.85?1:0)-this.vakt)*Math.min(1,dt*9)}
    for(const b of this.bollar){b.t+=dt;if(!b.l&&b.t>=KFLYG)this.landa(b);else if(b.l)b.lt+=dt}this.bollar=this.bollar.filter(b=>!b.l||b.lt<1.1);
    if(this.fas==='på'){const f=this.tid;this.tid-=dt;if(f>=10&&this.tid<10){this.ropa('Dubbla poäng!','De sista tio sekunderna');this.ljud('fanfar',.5)}this.c+=(this.mitt-this.c)*Math.min(1,dt*3);if((this.byt-=dt)<=0){this.byt=sl(5,7);let n;do n=sl(.4,1);while(Math.abs(n-this.mitt)<.16);this.mitt=n;this.ljud('knarr',.4);this.fx.push({k:'flytt'});this.api.refresh()}if(this.tid<=0){this.fas='ut';this.vila=2.6;this.ljud('tuta',.5);this.api.refresh()}return}
    if((this.vila-=dt)<=0){if(this.halv>=this.max)this.klar=true;else this.period()}}
  timeUp(){if(this.fas==='in')this.vila=0;else this.tid=0}
  botAt:any={};botTick(p:string,_:number){if(this.fas!=='på')return;const n=this.botAt[p]||(this.botAt[p]=this.T+sl(.5,2));if(this.T<n)return;if(this.halv>1&&Math.random()<.7){const q=((this.T+KFLYG)%3.4)/3.4;if(q>.45&&q<.9)return}this.botAt[p]=this.T+sl(1.3,2.9);this.kasta(p,this.mitt+gauss()*.15)}
  phone(p:string){return{v:'korg',kan:this.fas==='på',zon:this.zon,senast:this.senast[p]||0,tips:this.tips[p]||'',col:this.ps.find(x=>x.id===p)?.color,msg:this.fas==='in'?'Gör dig redo':`${this.P[p]||0} poäng`,sub:this.fas==='in'?(this.halv>1?'Nu finns det en målvakt':'Kasta med lagom kraft'):this.svit[p]>=3?`🔥 ${this.svit[p]} i rad`:this.halv>1?'Skjut när handen är nere':'Fältet visar hur hårt du ska kasta'}}
  res(){return this.ps.map(p=>({id:p.id,v:this.P[p.id],t:`${this.P[p.id]} poäng`}))}
}
