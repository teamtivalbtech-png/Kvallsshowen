import {ropa,hasVoice,hostState} from '../host';import {ROP} from '../content/rop';import React from 'react';import {Av,Canvas,Stage,shuffle,nameOf,norm} from './base';import {ahead} from './action';import {useTick,rnd,clamp,lev} from './hjalp';
import {QUIZ,HARD} from '../content/quiz';import {RESOR,Resa} from '../content/resor';import {ResaVid,resefilm} from './media';import {level} from '../lite';import {FRASER,Mal} from '../content/show';
// Sex tv-program: Jeopardy, Lyckohjulet, Deal or No Deal, På spåret, The Chase och The Floor.
const kr=(n:number)=>Math.round(n).toLocaleString('sv-SE');
const who=(api:any,id:string)=>api.players().find((p:any)=>p.id===id);
const namn=(api:any,id:string)=>who(api,id)?.name||'?';
const inne=(api:any,id:string)=>api.online().some((p:any)=>p.id===id);
const ett=<T,>(a:T[])=>a[Math.random()*a.length|0];
const lista=(l:string[])=>l.length<2?l.join(''):`${l.slice(0,-1).join(', ')} och ${l[l.length-1]}`;
const vänta=(msg:string,big:string,sub?:string,key?:string)=>({k:'wait',msg,big,sub,key:key||msg});
/** Några kategorier i frågebanken heter nästan samma sak. Här får de ett gemensamt namn. */
const KAT:Record<string,string>={'Film & tv':'Film & serier','Film & TV':'Film & serier','Film & serier 2.0':'Film & serier','00-talsbarn':'00-talet','Musikhistoria':'Musik','Spel':'Gaming','Vuxenliv':'Fest & vuxenliv'};
const kat=(q:any)=>KAT[q.cat]||q.cat;
const KATS=(()=>{const m:Record<string,number>={};for(const q of QUIZ as any[])m[kat(q)]=(m[kat(q)]||0)+1;return m})();
const ämnen=(n:number)=>shuffle(Object.keys(KATS).filter(k=>KATS[k]>=12&&k!=='Blandat')).slice(0,n);
const frågor=(api:any,k:string,n:number)=>api.used('quiz',n,QUIZ.length,(i:number)=>kat((QUIZ as any)[i])===k).map((i:number)=>{const q=(QUIZ as any)[i];return{q:q.q,a:q.a,o:shuffle([q.a,...q.w])}});
const Rad=({show,cls,sub}:any)=><div className={'srad'+(show.players.length>7?' trångt':'')}>{show.players.map((p:any)=><span key={p.id} className={cls(p)||''} style={{'--c':p.color} as any}><Av p={p}/><b>{p.name}</b>{sub&&<em>{sub(p)}</em>}</span>)}</div>;
const poäng=(api:any)=>(p:any)=>kr(api.raw(p.id)||0);

// — Jeopardy: välj ruta, tryck först, svara rätt —
const VAL=[200,400,600,800];
class Jeop{
  step='val';kats:string[]=[];b:any[]=[];i=-1;vem='';svar='';fel:string[]=[];bort:string[]=[];tryck:{p:string,t:number}[]=[];rätt='';n=0;öppet=0;delta=0;ba:any={};max=16;fq:any=null;ins:any={};fsv:any={};
  constructor(public api:any){}
  start(){this.api.music('tense');this.max=this.api.n(16,1,8);this.kats=ämnen(4);const f=this.kats.map(k=>frågor(this.api,k,4));for(let r=0;r<4;r++)for(let c=0;c<4;c++)this.b.push({...f[c][r],v:VAL[r],c,klar:false,dd:false});this.b[4+(Math.random()*12|0)].dd=true;const on=this.api.online(),h=on.filter((p:any)=>!p.bot);this.vem=ett<any>(h.length?h:on).id;this.välj()}
  get c(){return this.b[this.i]}
  get ans(){return this.step==='insats'?this.ins:this.fsv}
 /** Final: alla satsar i hemlighet och får samma svåra fråga. */
 final(){if(this.fq)return;const i=this.api.used('hard',1,HARD.length)[0],q=(HARD as any)[i];this.fq={q:q.q,a:q.a,o:shuffle([q.a,...q.w])};this.step='insats';this.api.sfx('fanfare');ropa(ROP.final);this.api.countdown(20000,()=>this.ffråga());this.api.refresh()}
 tak(p:string){return Math.max(500,this.api.raw(p)||0)}
 ffråga(){if(this.step!=='insats')return;this.step='final';this.api.sfx('swoosh');this.api.countdown(22000,()=>this.fslut());this.api.refresh()}
 fslut(){if(this.step!=='final')return;this.api.stopCountdown();this.step='fslut';for(const p of this.api.players()){const s=this.ins[p.id]?.v||0,ok=this.fsv[p.id]?.v===this.fq.a;if(ok)this.api.award(p.id,s);else{const f=Math.min(s,Math.max(0,this.api.raw(p.id)||0));if(this.ins[p.id])this.ins[p.id].v=f;if(f)this.api.award(p.id,-f)}if(this.fsv[p.id])this.fsv[p.id].ok=ok}this.api.sfx('reveal');this.api.after(7500,()=>this.api.end());this.api.refresh()}
 välj(){const l=this.b.filter(x=>!x.klar);if(!l.length||this.n>=this.max)return this.final();if(!inne(this.api,this.vem)){const o=this.api.online();if(o.length)this.vem=ett<any>(o).id}this.step='val';this.api.countdown(15000,()=>this.ta(this.b.indexOf(ett(this.b.filter(x=>!x.klar)))));this.api.refresh()}
  ta(i:number){if(this.step!=='val'||!this.b[i]||this.b[i].klar)return;this.api.stopCountdown();this.i=i;this.n++;this.c.klar=true;this.fel=[];this.bort=[];this.rätt='';this.delta=0;this.api.sfx('swoosh');
    if(this.c.dd){this.step='dubbel';this.api.sfx('fanfare');this.api.after(3200,()=>{this.svar=this.vem;this.fråga(true)})}else this.fråga(false);this.api.refresh()}
  fråga(dd:boolean){this.tryck=[];if(dd){this.step='svar';this.api.countdown(20000,()=>this.miss());return this.api.refresh()}this.step='fraga';this.svar='';this.öppet=this.api.now()+(this.fel.length?0:900);this.api.countdown(this.fel.length?8000:15000,()=>this.facit());this.api.refresh()}
  onInput(p:string,d:any){
    if(this.step==='insats'){if(!(p in this.ins)&&Number.isFinite(d?.a)&&d.a>=0&&d.a<=100){this.ins[p]={v:Math.round(this.tak(p)*d.a/100)};this.api.sfx('tick');this.api.refresh();if(this.api.online().every((x:any)=>this.ins[x.id]))this.api.after(600,()=>this.ffråga())}return}
    if(this.step==='final'){if(!(p in this.fsv)&&this.fq.o.includes(d?.a)){this.fsv[p]={v:d.a};this.api.sfx('tick');this.api.refresh();if(this.api.online().every((x:any)=>this.fsv[x.id]))this.api.after(600,()=>this.fslut())}return}
    if(this.step==='val'&&p===this.vem&&Number.isInteger(d?.a))return this.ta(d.a);
    if(this.step==='fraga'&&d?.a==='buzz'&&!this.fel.includes(p)&&this.api.now()>=this.öppet&&!this.tryck.some(x=>x.p===p)){const n=Date.now(),t=Number.isFinite(d.t)?clamp(d.t,n-500,n):n;this.tryck.push({p,t});if(this.tryck.length===1)this.api.after(180,()=>this.grip());return}
    if(this.step==='svar'&&p===this.svar&&typeof d?.a==='string'&&this.c.o.includes(d.a)&&!this.bort.includes(d.a))this.döm(d.a)}
  /** Den som tryckte tidigast får svara, även om någon annans tryck hann fram först. */
  grip(){if(this.step!=='fraga'||!this.tryck.length)return;this.api.stopCountdown();this.svar=[...this.tryck].sort((a,b)=>a.t-b.t)[0].p;this.step='svar';this.api.sfx('buzz');this.api.countdown(9000,()=>this.miss());this.api.refresh()}
  get värde(){return this.c.v*(this.c.dd?2:1)}
  döm(a:string){if(a!==this.c.a){this.bort.push(a);return this.miss()}this.api.stopCountdown();this.rätt=this.svar;this.vem=this.svar;this.delta=this.värde;this.api.award(this.svar,this.värde);this.facit()}
  miss(){if(this.step!=='svar')return;this.api.stopCountdown();const p=this.svar,f=Math.min(this.värde,Math.max(0,this.api.raw(p)||0));if(f)this.api.award(p,-f);this.fel.push(p);this.api.sfx('wrong');
    if(!this.c.dd&&this.fel.length<3&&this.api.online().some((x:any)=>!this.fel.includes(x.id)))return this.fråga(false);this.facit()}
  facit(){this.api.stopCountdown();this.step='facit';this.svar='';this.api.sfx(this.rätt?'correct':'reveal');this.api.after(4200,()=>this.välj());this.api.refresh()}
  timeUp(){if(this.step==='facit')this.välj()}
  onLeave(p?:string){if(this.step==='val'&&p===this.vem)this.api.after(4000,()=>{if(this.step==='val'&&!inne(this.api,this.vem))this.välj()})}
  botTick(p:string,now:number){if(this.step==='insats'||this.step==='final'){const k=this.step,b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+rnd(2500,9000)});if(now>b.at)this.onInput(p,{a:k==='insats'?Math.random()*20*5|0:Math.random()<.5?this.fq.a:ett(this.fq.o)});return true}const k=this.step+this.n+'-'+this.fel.length;const b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+(this.step==='fraga'?rnd(3500,this.fel.length?9000:13000):rnd(1600,3600)),go:Math.random()<.5});if(now<b.at||b.klar)return true;b.klar=true;
    if(this.step==='val'&&p===this.vem)this.ta(this.b.indexOf(ett(this.b.filter(x=>!x.klar))));else if(this.step==='fraga'&&b.go)this.onInput(p,{a:'buzz'});else if(this.step==='svar'&&p===this.svar)this.onInput(p,{a:Math.random()<.62?this.c.a:ett(this.c.o.filter((o:string)=>!this.bort.includes(o)))});return true}
  phone(p:string){if(this.step==='insats')return this.ins[p]?vänta(`Du satsar ${kr(this.ins[p].v)}`,'🤫','Väntar på de andra','fi'):{k:'slider',key:'fs',prompt:`Final! Du kan satsa upp till ${kr(this.tak(p))} poäng. Hur stor del vågar du?`,min:0,max:100,step:5,unit:'%',val:50,btn:'Satsa'};if(this.step==='final')return{k:'choice',key:'ff',prompt:this.fq.q,opts:this.fq.o.map((o:string)=>({id:o,label:o})),sel:this.fsv[p]?.v};if(this.step==='fslut'){const s=this.ins[p]?.v||0,ok=this.fsv[p]?.ok;return vänta(ok?`Rätt! +${kr(s)}`:s?`Fel, −${kr(s)}`:'Fel',ok?'🎉':'❌',this.fq.a,'fe')}const k=this.step+this.n+'-'+this.fel.length;
    if(this.step==='val')return p===this.vem?{k:'jbord',key:k,kats:this.kats,b:this.b.map(x=>x.klar?0:x.v)}:vänta(`${namn(this.api,this.vem)} väljer ruta`,'👆',undefined,k);
    if(this.step==='dubbel')return vänta(p===this.vem?'Dubbla poäng för dig!':'Dagens dubbel!','✨',p===this.vem?'Bara du får svara':`Bara ${namn(this.api,this.vem)} får svara`,k);
    if(this.step==='fraga')return this.fel.includes(p)?vänta('Du har redan svarat fel','🙈',undefined,k):{k:'buzzer',key:k,label:'TRYCK'};
    if(this.step==='svar')return p===this.svar?{k:'choice',key:k+'s',prompt:this.c.q,opts:this.c.o.map((o:string)=>({id:o,label:o,off:this.bort.includes(o)}))}:vänta(`${namn(this.api,this.svar)} svarar`,'🤫',this.fel.includes(p)?undefined:'Blir det fel får du chansen',k);
    return vänta(p===this.rätt?`+${this.delta}`:this.fel.includes(p)?'Fel':'Rätt svar',p===this.rätt?'🎉':this.fel.includes(p)?'❌':'💡',this.c.a,k)}
}
function JeopTv({g,show}:any){if(g.fq){const rev=g.step==='fslut';return <div className="sh jeop"><div className="shk"><b>Final Jeopardy</b><span>{g.step==='insats'?'Alla satsar i hemlighet':g.step==='final'?'En fråga avgör':'Facit'}</span></div><div className="jfin"><div className={'jc'+(g.step==='insats'?' dd':'')} key={g.step==='insats'?'i':'f'}>{g.step==='insats'?<><i>Final Jeopardy</i><h1>Hur mycket vågar ni satsa?</h1></>:<><h1 className={g.fq.q.length>60?'lång':''}>{g.fq.q}</h1><div className="jo">{g.fq.o.map((o:string,i:number)=><div key={o} className={'c'+i+(rev?o===g.fq.a?' r':' x':'')}><b>{'ABCD'[i]}</b><span>{o}</span></div>)}</div></>}</div></div><Rad show={show} cls={(p:any)=>rev?g.fsv[p.id]?.ok?'bra':'fel':g.ans[p.id]?'on':''} sub={(p:any)=>rev&&g.ins[p.id]?.v?`${g.fsv[p.id]?.ok?'+':'−'}${kr(g.ins[p.id].v)}`:poäng(g.api)(p)}/></div>}const c=g.c,öppen=g.step!=='val';return <div className="sh jeop"><div className="shk"><b>Jeopardy</b><span>{g.step==='val'?`${namn(g.api,g.vem)} väljer`:`${g.kats[c.c]} för ${c.v}`}</span></div>
  <div className="jb">{g.kats.map((k:string)=><h3 key={k}>{k}</h3>)}{g.b.map((x:any,i:number)=><div key={i} className={x.klar?'klar':''} style={{animationDelay:(i%4+(i/4|0))*.06+'s'}}><b>{x.klar?'':x.v}</b></div>)}</div>
  {öppen&&<div className={'jc s'+(c.c)+(g.step==='dubbel'?' dd':'')} key={g.n+(g.step==='dubbel'?'d':'')}>{g.step==='dubbel'?<><i>Dagens dubbel</i><h1>{namn(g.api,g.vem)} spelar om {c.v*2}</h1></>:<><i>{g.kats[c.c]} · {g.värde}</i><h1 className={c.q.length>60?'lång':''}>{c.q}</h1>{g.step==='facit'?<h2 key="f" className="jrätt">{c.a}</h2>:g.step==='svar'?<div className="jsvar" key={g.svar}><Av p={nameOf(show,g.svar)}/><b>{namn(g.api,g.svar)} svarar!</b></div>:<p>{g.fel.length?'Någon annan? Tryck!':'Tryck när du kan svaret!'}</p>}</>}</div>}
  <Rad show={show} cls={(p:any)=>(p.id===g.svar||g.step==='val'&&p.id===g.vem?'on ':'')+(öppen&&g.fel.includes(p.id)?'fel ':'')+(g.step==='facit'&&g.rätt===p.id?'bra':'')} sub={poäng(g.api)}/></div>}

// — Lyckohjulet: snurra, gissa bokstav, lös frasen —
const HJUL:(number|'B'|'S')[]=[500,300,'B',700,400,1000,300,600,'S',400,800,300,'B',900,500,2000],HF=['#ff5d5d','#ffc23d','#16081f','#4fd1ff','#a6e84a','#ff8bd2','#b794ff','#ff9b42','#f2f2f2','#3ee6b8','#ff5d5d','#4fd1ff','#16081f','#ffc23d','#b794ff','#ffe9a8'];
const VOK='AEIOUYÅÄÖ',ALFA='ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ',VPRIS=250,VARV=3.5;
const rader=(t:string)=>{const R:string[]=[];let r='';for(const w of t.toUpperCase().split(' ')){if((r+' '+w).trim().length>14){R.push(r);r=w}else r=(r+' '+w).trim()}R.push(r);return R};
let hjulBild:HTMLCanvasElement|null=null;
/** Hjulet ritas en gång och vrids sedan, så att även svaga tv-apparater klarar det. */
const hjulet=()=>{if(hjulBild)return hjulBild;const c=document.createElement('canvas');c.width=c.height=760;const x=c.getContext('2d')!,R=376,s=6.2832/HJUL.length;x.translate(380,380);HJUL.forEach((v,i)=>{x.save();x.rotate(i*s-Math.PI/2);x.beginPath();x.moveTo(0,0);x.arc(0,0,R,-s/2,s/2);x.closePath();x.fillStyle=HF[i];x.fill();x.lineWidth=4;x.strokeStyle='#16081f';x.stroke();x.fillStyle=v==='B'?'#ff5d5d':'#16081f';x.textAlign='right';x.textBaseline='middle';x.font=`400 ${typeof v==='number'?50:34}px "Bowlby One",sans-serif`;x.fillText(typeof v==='number'?String(v):v==='B'?'BANKRUTT':'STÅ ÖVER',R-20,2);x.restore()});x.beginPath();x.arc(0,0,70,0,7);x.fillStyle='#ffc23d';x.fill();x.lineWidth=8;x.strokeStyle='#fff7e8';x.stroke();return hjulBild=c};
class Hjul{
  step='snurra';r=-1;fr:any[]=[];f:any=null;hit=new Set<string>();cash:any={};ord:string[]=[];ti=0;tur=0;snurr=0;seg=0;från=0;till=0;t=0;tk=0;klick=0;fb:any={};fel:any={};senast='';antal=0;vinst='';msg='';ba:any={};bon='';
  constructor(public api:any){}
  start(){this.api.music('game');const n=this.api.online().length;this.ord=shuffle(this.api.online().map((p:any)=>p.id));const i=this.api.used('fras',this.api.n(n>5?2:3),FRASER.length);this.fr=i.map((k:number)=>FRASER[k]);this.ti=-1;this.nästa()}
  get p(){return this.ord[this.ti]}
  /** Den som leder får en egen fras med de vanligaste bokstäverna givna. */
 bonusrunda(){const l=this.api.online().filter((p:any)=>(this.api.raw(p.id)||0)>0).sort((a:any,b:any)=>this.api.raw(b.id)-this.api.raw(a.id))[0];if(!l)return this.api.end();this.bon=l.id;this.r=this.fr.length;const i=this.api.used('fras',1,FRASER.length)[0];this.fr.push(FRASER[i]);this.f=this.fr[this.r];this.hit=new Set('RSTLNEAO');this.cash={};this.fb={};this.fel={};this.vinst='';this.senast='';this.step='sista';this.api.sfx('fanfare');ropa(ROP.bonus);this.api.countdown(30000,()=>this.klar(''));this.api.refresh()}
 nästa(){this.r++;if(this.bon)return this.api.end();if(this.r>=this.fr.length)return this.bonusrunda();this.f=this.fr[this.r];this.hit=new Set();this.cash={};this.fb={};this.fel={};this.vinst='';this.tur=0;this.senast='';this.api.sfx('swoosh');this.byt()}
  get dolda(){return new Set([...this.f.t.toUpperCase().replace(/ /g,'')].filter((c:string)=>!this.hit.has(c)))}
  visad(c:string){return c===' '||this.hit.has(c)||this.step==='klar'}
  byt(){for(const q of this.api.online())if(!this.ord.includes(q.id))this.ord.push(q.id);let k=0;do{this.ti=(this.ti+1)%this.ord.length;k++}while(k<=this.ord.length&&!inne(this.api,this.p));this.snurr=0;this.tur++;if(this.tur>Math.max(8,Math.min(12,this.ord.length*2)))return this.sista();this.redo()}
  redo(){if(!this.dolda.size)return this.sista();this.step='snurra';this.msg='';this.api.countdown(12000,()=>this.snurra());this.api.refresh()}
  /** Efter många turer visas allt utom några få bokstäver, och alla får gissa fritt. */
  sista(){this.step='sista';const d=shuffle([...this.dolda]);d.slice(0,Math.max(0,d.length-3)).forEach(c=>this.hit.add(c as string));this.api.sfx('siren');this.api.countdown(20000,()=>this.klar(''));this.api.refresh()}
  snurra(){if(this.step!=='snurra')return;this.api.stopCountdown();this.step='hjul';this.seg=Math.random()*HJUL.length|0;const s=6.2832/HJUL.length,mål=-(this.seg+rnd(-.38,.38))*s;this.från=this.till%6.2832;let m=mål;while(m<this.från+6.2832*4)m+=6.2832;this.till=m;this.t=0;this.klick=Math.floor(this.från/s);this.snurr++;this.api.refresh()}
  vinkel(e=0){const q=this.step==='hjul'?clamp((this.t+e)/VARV,0,1):1;return this.från+(this.till-this.från)*(1-Math.pow(1-q,3.2))}
  tick(dt:number){this.tk=performance.now();if(this.step!=='hjul')return;this.t+=dt;const k=Math.floor(this.vinkel()/(6.2832/HJUL.length)+.5);if(k!==this.klick){this.klick=k;this.api.sfx('tick')}if(this.t>=VARV+.35)this.stanna()}
  stanna(){const v=HJUL[this.seg];if(v==='B'||v==='S'){if(v==='B')this.cash[this.p]=0;this.msg=v==='B'?`Bankrutt! ${namn(this.api,this.p)} förlorar rundans pengar`:`${namn(this.api,this.p)} står över`;this.step='aj';this.api.sfx('wrong');this.api.after(2400,()=>this.byt())}else{this.step='bokstav';this.api.sfx('coin');this.api.countdown(20000,()=>{this.msg='Tiden gick ut';this.byt()})}this.api.refresh()}
  bokstav(p:string,c:string){if(this.step!=='bokstav'||p!==this.p||!ALFA.includes(c)||c.length!==1||this.hit.has(c)||this.fel[c])return;const vok=VOK.includes(c),har=this.cash[p]||0;if(vok&&har<VPRIS)return;this.api.stopCountdown();if(vok)this.cash[p]=har-VPRIS;const n=[...this.f.t.toUpperCase()].filter(x=>x===c).length;this.senast=c;this.antal=n;this.step='visa';
    if(n){this.hit.add(c);if(!vok)this.cash[p]=(this.cash[p]||0)+n*(HJUL[this.seg] as number);this.msg=`${n} ${c}${vok?'':`: +${kr(n*(HJUL[this.seg] as number))}`}`;this.api.sfx('correct')}else{this.fel[c]=1;this.msg=`Inget ${c}`;this.api.sfx('wrong')}
    this.api.after(2300,()=>{if(!this.dolda.size)return this.klar(p);if(n&&this.snurr<3)this.redo();else this.byt()});this.api.refresh()}
  lös(p:string,t:string){if(this.bon&&p!==this.bon)return;if(this.step==='klar'||this.step==='hjul'&&this.t<0)return;const f=this.fb[p]||{n:0};if(f.n>=5)return;if(norm(t)===norm(this.f.t))return this.klar(p);this.fb[p]={n:f.n+1,t:`"${String(t).slice(0,30)}" är fel. ${4-f.n>0?`${4-f.n} försök kvar`:'Inga försök kvar'}`};this.api.sfx('wrong');this.api.refresh()}
  klar(p:string){if(this.step==='klar')return;this.api.clearTimers();this.api.stopCountdown();const kvar=[...this.f.t.toUpperCase()].filter((c:string)=>c!==' '&&!this.hit.has(c)).length;this.step='klar';this.vinst=p;this.msg='';for(const[id,v] of Object.entries(this.cash) as any)if(v>0)this.api.award(id,id===p?v:Math.round(v/2));if(p&&this.bon){this.api.award(p,2000);this.api.hl('🎡','Klarade bonusrundan',p,'+2 000')}if(p){if(!this.bon)this.api.award(p,800+kvar*40);this.api.sfx('fanfare')}else this.api.sfx('reveal');this.api.after(6500,()=>this.nästa());this.api.refresh()}
  timeUp(){if(this.step==='hjul'){this.t=VARV;this.stanna()}else if(this.step==='klar')this.nästa()}
  onLeave(p?:string){if(p===this.p&&(this.step==='snurra'||this.step==='bokstav')){const t=this.tur;this.api.after(5000,()=>{if(this.tur===t&&p===this.p&&!inne(this.api,p!)&&(this.step==='snurra'||this.step==='bokstav')){this.api.stopCountdown();this.byt()}})}}
  onInput(p:string,d:any){if(d?.a==='snurra'&&this.step==='snurra'&&p===this.p)return this.snurra();if(typeof d?.b==='string')return this.bokstav(p,d.b);if(typeof d?.a==='string'&&d.a!=='snurra')this.lös(p,d.a.slice(0,80))}
  botTick(p:string,now:number){const k=this.step+this.r+'-'+this.tur+'-'+this.snurr;const b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+rnd(1500,3200)});if(b.klar||now<b.at)return true;b.klar=true;const L=[...this.f.t.toUpperCase().replace(/ /g,'')],q=1-L.filter(c=>!this.hit.has(c)).length/L.length;
    if(p===this.p&&this.step==='snurra'){if(q>.75&&Math.random()<.45)return this.klar(p),true;this.snurra()}else if(p===this.p&&this.step==='bokstav'){const l='RSTNLDKMGFVBHPÄAEIÅOÖUJYCXZWQ'.split('').filter(c=>!this.hit.has(c)&&!this.fel[c]&&(!VOK.includes(c)||(this.cash[p]||0)>=VPRIS));if(l.length)this.bokstav(p,l[Math.min(l.length-1,Math.random()*4|0)])}else if(this.step==='sista'&&(!this.bon||this.bon===p)&&Math.random()<(this.bon?.5:.12))this.klar(p);return true}
  phone(p:string){if(this.bon&&p!==this.bon&&this.step!=='klar')return vänta(`${namn(this.api,this.bon)} spelar bonusrundan`,'🎡','2 000 poäng på spel. Säg inget!','bo');const me=p===this.p&&!this.bon,c=this.cash[p]||0,f=this.fb[p];if(this.step==='klar')return vänta(this.vinst===p?'Du löste den!':this.vinst?`${namn(this.api,this.vinst)} löste den`:'Ingen löste den',this.vinst===p?'🎉':'🎡',this.f.t,'k'+this.r);
    if(me&&this.step==='snurra')return{k:'snurr',key:'s'+this.tur+'-'+this.snurr,cash:c,n:this.snurr,lös:!f||f.n<5,fb:f?.t};
    if(me&&this.step==='bokstav')return{k:'boks',key:'b'+this.tur+'-'+this.snurr,v:HJUL[this.seg],cash:c,pris:VPRIS,bort:[...this.hit,...Object.keys(this.fel)].join('')};
    if(f?.n>=5)return vänta('Inga försök kvar','🤐','Du får fortfarande snurra när det är din tur','n'+this.r);
    return{k:'guess',key:'g'+this.r,prompt:this.bon?'Bonusrundan! Vad står det? 2 000 poäng.':this.step==='sista'?'Sista chansen! Vad står det?':'Vet du vad det står? Skriv hela frasen.',fb:f?.t||(c?`Du har ${kr(c)} den här rundan`:'')}}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);const D=Math.min(w,h)*.96;x.save();x.translate(w/2,h/2);x.rotate(this.vinkel(ahead(this)));x.drawImage(hjulet(),-D/2,-D/2,D,D);x.restore();const u=D*.045;x.fillStyle='#fff7e8';x.strokeStyle='#16081f';x.lineWidth=u*.25;x.beginPath();x.moveTo(w/2-u,h/2-D/2-u*.1);x.lineTo(w/2+u,h/2-D/2-u*.1);x.lineTo(w/2,h/2-D/2+u*1.9);x.closePath();x.fill();x.stroke()}
}
function HjulTv({g,show}:any){const R=rader(g.f.t),n=nameOf(show,g.p);return <div className="sh hjul"><div className="shk"><b>{g.bon?'Bonusrundan':`Lyckohjulet ${g.r+1}/${g.fr.length}`}</b><span>{g.f.c}</span></div>
  <div className="hbo" key={g.r}>{R.map((r:string,i:number)=><div key={i}>{[...r].map((c,k)=>c===' '?<u key={k}/>:<i key={k} className={(g.visad(c)?'vis ':'')+(g.senast===c&&g.step==='visa'?'nyss':'')} style={{animationDelay:(g.step==='klar'?(i*8+k)*.03:0)+'s'}}>{g.visad(c)?c:''}</i>)}</div>)}</div>
  <div className="hw"><Canvas draw={g.draw} stilla={()=>g.step==='hjul'?'':'s'+g.vinkel(0).toFixed(3)}/></div>
  <div className="hinfo" key={g.step+g.tur+g.snurr}>{g.step==='klar'?<h2>{g.vinst?`${namn(g.api,g.vinst)} löste frasen!`:'Ingen löste frasen'}</h2>:g.step==='sista'?<h2>{g.bon?`${namn(g.api,g.bon)} spelar om 2 000 poäng!`:'Sista chansen! Alla får gissa på telefonen.'}</h2>:g.step==='aj'||g.step==='visa'?<h2 className={g.step==='visa'&&g.antal?'bra':'aj'}>{g.msg}</h2>:<><h2><Av p={n}/> {n?.name}</h2><p>{g.step==='snurra'?'snurrar på hjulet':g.step==='hjul'?'håller tummarna':`väljer en bokstav för ${HJUL[g.seg]} styck`}</p></>}{Object.keys(g.fel).length>0&&g.step!=='klar'&&<small>Finns inte: {Object.keys(g.fel).join(' ')}</small>}</div>
  <Rad show={show} cls={(p:any)=>g.step!=='klar'&&g.step!=='sista'&&p.id===g.p?'on':g.vinst===p.id?'bra':''} sub={(p:any)=>kr(g.cash[p.id]||0)}/></div>}

// — Deal or No Deal: öppna boxar tillsammans, men var och en bestämmer själv när det är dags att sälja —
const BEL=[1,5,10,25,50,75,100,200,300,400,500,750,1000,1500,2500,5000],OPP=[5,4,3,1,1],BUD=[.5,.62,.78,.92,1];
class Deal{
  step='egen';box:number[]=[];öppen:number[]=[];egen=-1;ord:string[]=[];ti=0;r=0;kvar=0;nu=-1;bud=0;val:any={};såld:any={};ba:any={};n=0;nya:string[]=[];
  constructor(public api:any){}
  start(){this.api.music('tense');this.box=shuffle(BEL);const on=this.api.online(),h=on.filter((p:any)=>!p.bot),b=on.filter((p:any)=>p.bot);this.ord=[...shuffle(h),...shuffle(b)].map((p:any)=>p.id);this.api.countdown(14000,()=>this.tag(Math.random()*16|0));this.api.refresh()}
  get p(){return this.ord[this.ti%this.ord.length]}
  spelar(){return this.api.online().filter((p:any)=>this.ord.includes(p.id)&&this.såld[p.id]==null)}
  /** Den som väljer box: de som är kvar i spelet turas om. */
  vidare(){let k=0;do{this.ti++;k++}while(k<=this.ord.length*2&&(!inne(this.api,this.p)||this.såld[this.p]!=null))}
  tag(i:number){if(this.step!=='egen')return;this.api.stopCountdown();this.egen=i;this.step='tog';this.api.sfx('fanfare');this.api.after(2600,()=>{this.vidare();this.runda()});this.api.refresh()}
  runda(){this.kvar=OPP[this.r];this.välj()}
  stängda(){return this.box.map((_,i)=>i).filter(i=>i!==this.egen&&!this.öppen.includes(i))}
  välj(){this.step='valj';this.nu=-1;this.n++;this.api.countdown(10000,()=>this.öppna(ett(this.stängda())));this.api.refresh()}
  öppna(i:number){if(this.step!=='valj'||!this.stängda().includes(i))return;this.api.stopCountdown();this.step='lyfter';this.nu=i;this.api.sfx('swoosh');this.api.refresh();this.api.after(1100,()=>{this.step='oppnad';this.öppen.push(i);this.kvar--;this.api.sfx(this.box[i]>=1000?'wrong':'coin');this.api.refresh();this.api.after(this.box[i]>=1000?2300:1500,()=>{this.vidare();if(this.kvar>0)this.välj();else this.ring()})})}
  värden(){return[...this.stängda(),this.egen].map(i=>this.box[i])}
  ring(){this.step='ring';ropa(ROP.bank);this.api.sfx('ring');this.api.refresh();this.api.after(2600,()=>{const v=this.värden(),e=v.reduce((a,b)=>a+b,0)/v.length*BUD[this.r];this.bud=Math.max(1,e>=1000?Math.round(e/50)*50:e>=100?Math.round(e/10)*10:Math.round(e));this.step='bud';this.val={};this.nya=[];this.api.countdown(17000,()=>this.räkna());this.api.refresh()})}
  räkna(){if(this.step!=='bud')return;this.api.stopCountdown();this.step='svar';for(const p of this.ord)if(this.såld[p]==null&&this.val[p]==='deal'){this.såld[p]=this.bud;this.nya.push(p);this.api.award(p,this.bud)}this.api.sfx(this.nya.length?'fanfare':'boom');this.api.refresh();this.api.after(4200,()=>{this.r++;if(!this.spelar().length||this.r>=OPP.length)this.slut();else{if(this.såld[this.p]!=null||!inne(this.api,this.p))this.vidare();this.runda()}})}
  slut(){this.step='trumma';this.api.sfx('drum');this.api.refresh();this.api.after(2600,()=>{const v=this.box[this.egen];this.step='slut';for(const p of this.ord)if(this.såld[p]==null)this.api.award(p,v);this.api.sfx(v>=500?'fanfare':'wrong');this.api.refresh();this.api.after(7500,()=>this.api.end())})}
  timeUp(){if(this.step==='slut')this.api.end()}
  onLeave(){if(this.step==='bud'&&this.spelar().every((p:any)=>this.val[p.id]))this.räkna()}
  onInput(p:string,d:any){const i=d?.a;if(this.step==='egen'&&p===this.p&&Number.isInteger(i)&&i>=0&&i<16)return this.tag(i);if(this.step==='valj'&&p===this.p&&Number.isInteger(i))return this.öppna(i);if(this.step==='bud'&&(i==='deal'||i==='nej')&&this.ord.includes(p)&&this.såld[p]==null&&!this.val[p]){this.val[p]=i;this.api.sfx('tick');this.api.refresh();if(this.spelar().every((q:any)=>this.val[q.id]))this.api.after(700,()=>this.räkna())}}
  botTick(p:string,now:number){const k=this.step+this.n+this.r;const b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+rnd(1500,this.step==='bud'?7000:3000)});if(b.klar||now<b.at)return true;b.klar=true;if(this.step==='bud')this.onInput(p,{a:Math.random()<[.08,.2,.35,.5,.5][this.r]?'deal':'nej'});else if(p===this.p&&(this.step==='egen'||this.step==='valj'))this.onInput(p,{a:this.step==='egen'?Math.random()*16|0:ett(this.stängda())});return true}
  phone(p:string){const k=this.step+this.n+'-'+this.r,s=this.såld[p];if(!this.ord.includes(p))return vänta('Du kom in för sent','💼','Titta på tv:n','x');
    if(this.step==='egen')return p===this.p?{k:'lador',key:k,title:'Välj er box',sub:'Den öppnas allra sist',bort:[]}:vänta(`${namn(this.api,this.p)} väljer er box`,'💼',undefined,k);
    if(this.step==='valj'&&p===this.p)return{k:'lador',key:k,title:'Öppna en box',sub:'Hoppas på en låg summa!',bort:[...this.öppen,this.egen],egen:this.egen};
    if(this.step==='bud'&&s==null)return this.val[p]?vänta(this.val[p]==='deal'?'Du säger deal':'Du säger no deal','🤫','Väntar på de andra',k+'v'):{k:'budet',key:k,bud:kr(this.bud),kvar:this.värden().sort((a,b)=>b-a).map(kr)};
    if(this.step==='slut'){const v=this.box[this.egen];return vänta(s!=null?s>=v?'Bra affär!':'Du sålde för tidigt':`Du vann ${kr(v)}`,s!=null?s>=v?'🤝':'😬':v>=500?'🤑':'🪙',s!=null?`Du sålde för ${kr(s)}. I boxen låg ${kr(v)}.`:undefined,k)}
    if(s!=null)return vänta(`Såld för ${kr(s)}`,'🤝','Nu får du bara titta på','sald');
    return vänta(this.step==='ring'?'Banken ringer':this.step==='valj'?`${namn(this.api,this.p)} öppnar en box`:'Titta på tv:n',this.step==='ring'?'☎️':'💼',undefined,k)}
}
function DealTv({g,show}:any){const v=g.nu>=0?g.box[g.nu]:0,Sum=({l}:any)=><div className="dsum">{l.map((b:number)=>{const i=g.box.indexOf(b);return <span key={b} className={(g.öppen.includes(i)?'ute ':'')+(b>=1000?'hög':'')}>{kr(b)}</span>})}</div>;
  const big=g.step==='ring'||g.step==='bud'||g.step==='svar'||g.step==='trumma'||g.step==='slut'||g.step==='tog';
  return <div className="sh deal"><div className="shk"><b>Deal or No Deal</b><span>{g.step==='egen'?`${namn(g.api,g.p)} väljer er box`:g.step==='valj'?`${namn(g.api,g.p)} öppnar. ${g.kvar} kvar till budet`:g.egen>=0?`Er box är nummer ${g.egen+1}`:''}</span></div>
  <div className="dmitt"><Sum l={BEL.slice(0,8)}/><div className="dbox">{g.box.map((b:number,i:number)=><div key={i} className={(g.öppen.includes(i)?'ute ':'')+(i===g.egen?'egen ':'')+(i===g.nu&&(g.step==='lyfter'||g.step==='oppnad')?'nu':'')} style={{animationDelay:i*.03+'s'}}>{g.öppen.includes(i)?<em>{kr(b)}</em>:<b>{i+1}</b>}</div>)}</div><Sum l={BEL.slice(8)}/></div>
  {(g.step==='lyfter'||g.step==='oppnad')&&<div className={'dlyft '+(g.step==='oppnad'?'upp ':'')+(v>=1000?'aj':'bra')} key={g.nu}><div className="dlock">{g.nu+1}</div><b>{g.step==='oppnad'?kr(v):''}</b></div>}
  {big&&<div className={'dbank st-'+g.step} key={g.step+g.r}>{g.step==='tog'?<><i>💼</i><h1>Box {g.egen+1} är er</h1><p>Den öppnas allra sist.</p></>:g.step==='ring'?<><i className="dtel">☎️</i><h1>Banken ringer</h1></>:g.step==='bud'?<><p>Banken bjuder</p><h1 className="dbud">{kr(g.bud)}</h1><p>Svara i hemlighet på telefonen. Deal or no deal?</p><div className="ansrow">{g.spelar().map((p:any)=><span key={p.id} className={g.val[p.id]?'in':''} style={{borderColor:p.color}}><Av p={p}/></span>)}</div></>:g.step==='svar'?<><h1>{g.nya.length?'DEAL!':'NO DEAL!'}</h1><p>{g.nya.length?`${lista(g.nya.map((p:string)=>namn(g.api,p)))} tar ${kr(g.bud)}`:'Ingen säljer. Spelet fortsätter!'}</p></>:g.step==='trumma'?<><i className="dtel">💼</i><h1>Vad ligger i box {g.egen+1}?</h1></>:<><p>I box {g.egen+1} låg</p><h1 className="dbud">{kr(g.box[g.egen])}</h1><p>{g.ord.some((p:string)=>g.såld[p]==null)?`${lista(g.ord.filter((p:string)=>g.såld[p]==null).map((p:string)=>namn(g.api,p)))} höll ut hela vägen.`:'Alla hade redan sålt.'}{g.stängda().length===1?` I den andra boxen låg ${kr(g.box[g.stängda()[0]])}.`:''}</p></>}</div>}
  <Rad show={show} cls={(p:any)=>g.såld[p.id]!=null?'bra':(g.step==='valj'||g.step==='egen')&&p.id===g.p?'on':''} sub={(p:any)=>g.såld[p.id]!=null?`Såld ${kr(g.såld[p.id])}`:g.step==='slut'&&g.ord.includes(p.id)?kr(g.box[g.egen]):'Med'}/></div>}

// — På spåret: ledtrådar från tio poäng till två. Dra i nödbromsen när du vet vart vi är på väg —
const SP=[1000,800,600,400,200],LTID=15000;
const rättMål=(m:Mal,t:string)=>{const a=norm(t);if(a.length<2)return false;return[m.n,...(m.alt||[])].map(norm).some(b=>a===b||b.length>3&&lev(a,b)<=Math.floor(b.length/5)||b.length>4&&a.split(' ').includes(b))};
// Klipp som inte gick att visa hoppas över på den här tv:n i två veckor.
const DK='ks-doda-klipp2';const döda=():Set<string>=>{try{const o=JSON.parse(localStorage.getItem(DK)||'{}');return new Set(Object.keys(o).filter(k=>Date.now()-o[k]<12096e5))}catch{return new Set()}};const döm=(id:string)=>{if(!id)return;try{const o=JSON.parse(localStorage.getItem(DK)||'{}');o[id]=Date.now();localStorage.setItem(DK,JSON.stringify(o))}catch{}};
type Seg={id:string;a:number;b:number};
/** Filmbitarna till en resa: 'id@från-till' i sekunder. */
const bitar=(m:Resa,död=döda()):Seg[]=>m.v.map(x=>{const[id,t='']=x.split('@'),[a,b]=t.split('-');return{id,a:+a||5,b:+b||52}}).filter(x=>!död.has(x.id));
/** Resans filmbitar i slumpad ordning. Tv-apparater får en av stadens längsta bitar först, så att filmen slipper börja om mitt i resan. */
const ordna=(m:Resa)=>{const egna=shuffle(bitar(m));if(!level||!egna.length)return egna;const alla=[...egna,...RESOR.filter(x=>x!==m&&x.n===m.n).flatMap(x=>bitar(x))],vikt=new Map(alla.map((x:Seg)=>[x,x.b-x.a+Math.random()*7]));return alla.sort((x:Seg,y:Seg)=>vikt.get(y)!-vikt.get(x)!)};
/** Väljer kvällens resor: en per stad, helst sådana som har film som går att visa. */
function väljResor(api:any){const n=api.n(5),sedd=new Set<string>(),död=döda(),mål:Resa[]=[],reserv:Resa[]=[];const L=api.used('resor',n+4,RESOR.length).map((i:number)=>RESOR[i]).sort((a:Resa,b:Resa)=>+!bitar(a,död).length-+!bitar(b,död).length);for(const m of L)(mål.length<n&&!sedd.has(m.n)?(sedd.add(m.n),mål):reserv).push(m);while(mål.length<n&&reserv.length)mål.push(reserv.shift()!);return{mål,reserv}}
let förval:any=null,filmNr=0;
/** Körs när introt börjar: första filmen laddas medan Sixten pratar. */
const förberedSpar=(api:any)=>{const v=väljResor(api),segs=ordna(v.mål[0]);förval={...v,segs,nr:++filmNr,t:Date.now()};if(segs.length)resefilm.starta(segs,filmNr)};
class Spar{
  nr=0;segR=-1;avgick=0;step='vanta';r=-1;mål:Resa[]=[];reserv:Resa[]=[];segs:Seg[]=[];live=false;byten=0;utan=false;l=0;br:any={};ba:any={};fart=1;fq:any=null;fsv:any={};
  constructor(public api:any){}
  start(){this.api.music('tense');const f=förval;förval=null;if(f&&Date.now()-f.t<3e5)Object.assign(this,{mål:f.mål,reserv:f.reserv,segs:f.segs,nr:f.nr,segR:0});else Object.assign(this,väljResor(this.api));this.resa()}
  get m(){return this.mål[this.r]}
  /** Framme vid målet: en snabb fråga om platsen till alla. */
 följd(){const f=this.m.f;if(this.step!=='facit'||!f)return this.resa();this.step='fraga';this.laddaNästa();this.fsv={};this.fq={q:f[0],a:f[1],o:shuffle(f.slice(1))};this.api.sfx('swoosh');this.api.countdown(15000,()=>this.fklar());this.api.refresh()}
 fklar(){if(this.step!=='fraga')return;this.api.stopCountdown();this.step='fsvar';for(const p in this.fsv)if(this.fsv[p].v===this.fq.a){this.fsv[p].s=300;this.api.award(p,300);this.rättf[p]=(this.rättf[p]||0)+1}this.api.sfx('reveal');this.api.after(4500,()=>this.resa());this.api.refresh()}
 rättf:any={};
 resa(){this.r++;if(this.r>=this.mål.length)return this.api.end();this.br={};this.l=0;this.byten=0;this.api.sfx('train');this.avgång();ropa(ROP.avgang)}
 /** Nästa resas film börjar laddas redan under frågan, så att den är klar när tåget går. */
 laddaNästa(){const m=this.mål[this.r+1];if(!m||this.utan||this.segR===this.r+1)return;const g=ordna(m);if(!g.length)return;this.live=false;this.segs=g;this.segR=this.r+1;this.nr=++filmNr}
 /** Tåget står i tunneln tills filmen rullar. Går den inte att visa tas ett annat resmål. */
 avgång(){this.live=false;this.avgick=Date.now();if(this.segR!==this.r||this.utan){this.segs=this.utan?[]:ordna(this.m);this.segR=this.r;this.nr=++filmNr}this.step='vanta';this.api.refresh();if(!this.segs.length)return this.kör();const r=this.r,b=this.byten;this.api.after(24000,()=>{if(this.r===r&&this.byten===b&&this.step==='vanta')this.kör()})}
 kör(){if(this.step!=='vanta')return;this.step='led';this.led()}
 rullar(){this.live=true;if(this.step!=='vanta')return this.api.refresh();const r=this.r;this.api.after(Math.max(0,2400-(Date.now()-this.avgick)),()=>{if(this.r===r)this.kör()});this.api.refresh()}
 sprucket(ingenSpelare:boolean){if(ingenSpelare)this.utan=true;this.segs=[];if(this.step!=='vanta'){if(this.segR!==this.r)this.segR=-1;return this.api.refresh()}if(!ingenSpelare&&this.byten<2){const k=this.reserv.findIndex(m=>!this.mål.some(x=>x.n===m.n)&&bitar(m).length);if(k>=0){this.byten++;this.mål[this.r]=this.reserv.splice(k,1)[0];this.segR=-1;return this.avgång()}}this.kör()}
  /** Läser upp ledtråden. Den första väntar tills Sixten har ropat ut avgången. */
  läs(t:string,n=0){if(this.step!=='led'||this.m?.l[this.l]!==t||!hasVoice(t))return;if(!this.l&&hostState.talking&&n<16)return this.api.after(200,()=>this.läs(t,n+1));this.api.say('',t)}
  led(){this.läs(this.m.l[this.l]);this.api.countdown(this.l===4?17000:LTID,()=>this.fram());this.api.refresh()}
  fram(){if(this.step!=='led')return;if(this.l<4){this.l++;this.api.sfx('pop');resefilm.nyLed(this.l===4?17000:LTID);return this.led()}
    // De som bromsat i sista stund hinner skriva klart.
    if(Object.values(this.br).some((b:any)=>b.t==null)){this.step='skriv';this.api.countdown(12000,()=>this.facit());return this.api.refresh()}this.facit()}
  onInput(p:string,d:any){if(typeof d?.a!=='string'||this.step==='vanta')return;if(this.step==='fraga'){if(!(p in this.fsv)&&this.fq.o.includes(d.a)){this.fsv[p]={v:d.a};this.api.sfx('tick');this.api.refresh();if(this.api.online().every((x:any)=>this.fsv[x.id]))this.api.after(500,()=>this.fklar())}return}if(this.step==='fsvar')return;const b=this.br[p];if(d.a==='broms'){if(this.step==='led'&&!b){this.br[p]={l:this.l,at:this.api.now(),t:null};this.api.sfx('brake');this.fart=0;this.api.after(900,()=>{this.fart=1;this.api.refresh()});this.api.refresh()}return}
    if(!b||b.t!=null||this.step==='facit')return;b.t=d.a.slice(0,40);this.api.sfx('tick');this.api.refresh();this.koll()}
  koll(){if(this.step!=='led'&&this.step!=='skriv')return;const o=this.api.online();if(o.length&&o.every((p:any)=>this.br[p.id]?.t!=null))this.api.after(900,()=>{if(this.step!=='facit'&&this.api.online().every((p:any)=>this.br[p.id]?.t!=null))this.facit()});else if(this.step==='skriv'&&Object.values(this.br).every((b:any)=>b.t!=null))this.facit()}
  tick(){if(this.step!=='led')return;const n=this.api.now();let k=false;for(const b of Object.values(this.br) as any[])if(b.t==null&&n-b.at>25000){b.t='';k=true}if(k){this.api.refresh();this.koll()}}
  facit(){if(this.step!=='led'&&this.step!=='skriv')return;this.api.stopCountdown();this.step='facit';ropa(ROP.framme);let ok=false;for(const[p,b] of Object.entries(this.br) as any){b.ok=rättMål(this.m,b.t||'');if(b.ok){ok=true;b.s=SP[b.l];this.api.award(p,b.s)}}this.api.sfx(ok?'fanfare':'reveal');this.api.after(6500,()=>this.följd());this.api.refresh()}
  timeUp(){if(this.step==='facit')this.följd();else if(this.step==='fsvar')this.resa()}
  onLeave(){if(this.step==='led'||this.step==='skriv')this.koll()}
  botTick(p:string,now:number){if(this.step==='fraga'){const b=this.ba['f'+p]?.k===this.r?this.ba['f'+p]:(this.ba['f'+p]={k:this.r,at:now+rnd(2000,8000)});if(now>b.at)this.onInput(p,{a:Math.random()<.6?this.fq.a:ett(this.fq.o)});return true}if(this.step==='facit'||this.step==='fsvar'||this.step==='vanta')return true;const b=this.ba[p]?.k===this.r?this.ba[p]:(this.ba[p]={k:this.r,l:ett([1,2,2,3,3,4]),at:0});if(!this.br[p]){if(this.l>=b.l){if(!b.at)b.at=now+rnd(2000,9000);else if(now>b.at){b.at=now+rnd(2500,5000);this.onInput(p,{a:'broms'})}}}else if(this.br[p].t==null&&now>b.at)this.onInput(p,{a:Math.random()<.6?this.m.n:ett(RESOR).n});return true}
  phone(p:string){const b=this.br[p],k=this.r+'';if(this.step==='vanta')return vänta('Tåget lämnar stationen','🚂','Titta på tv:n','av'+k);if(this.step==='fraga')return{k:'choice',key:'fq'+k,prompt:this.fq.q,opts:this.fq.o.map((o:string)=>({id:o,label:o})),sel:this.fsv[p]?.v};if(this.step==='fsvar')return vänta(this.fsv[p]?.s?'Rätt! +300':this.fsv[p]?'Fel':'Inget svar',this.fsv[p]?.s?'✅':'❌',this.fq.a,'fs'+k);if(this.step==='facit')return vänta(b?.ok?`Rätt! +${b.s}`:b?.t?'Fel resmål':'Inget svar',b?.ok?this.m.e:'🚂',`Vi var på väg till ${this.m.n}`,'f'+k);
    if(b&&b.t==null)return{k:'resmal',key:'s'+k,poäng:SP[b.l]/100};if(b)return vänta(b.t?`Du svarade ${b.t}`:'Tiden gick ut','🤐',`Du bromsade på ${SP[b.l]/100} poäng. Säg inget!`,'w'+k);
    if(this.step==='skriv')return vänta('Du bromsade aldrig','🚂',undefined,'n'+k);return{k:'broms',key:'b'+k,poäng:SP[this.l]/100,led:this.m.l[this.l]}}
}
function SparTv({g,show}:any){const fr=g.step==='fraga'||g.step==='fsvar',f=g.step==='facit'||fr,fs=g.step==='fsvar';const v=!!g.segs.length,visa=g.segR===g.r;return <div className={'sh spar'+(level>0?' litet':'')+(f||!g.fart?' stopp':'')+(f?' fram':'')+(v?' film':'')+(g.live&&visa?' rull':'')+(visa?'':' kupe')+(!g.fart?' broms':'')}><div className="sky"/><div className="berg"/><div className="skog"/><div className="stolpar"/><div className="ral"/>{v&&<ResaVid nr={g.nr} segs={g.segs} visa={visa} fart={g.fart||level>0?1:.5} onLive={()=>g.rullar()} onFail={(x:boolean)=>g.sprucket(x)} onBad={döm}/>}{g.step==='vanta'&&<div className="tunnel" key={'t'+g.r}>{[0,1,2,3,4].map(i=><i key={i} style={{animationDelay:-i*.5+'s'}}/>)}<h1>Resa {g.r+1}</h1><p>Tåget lämnar stationen</p></div>}{!g.fart&&<div className="brfx"/>}<div className="fon"/>
  <div className="shk"><b>På spåret {g.r+1}/{g.mål.length}</b><span>{g.step==='vanta'?'Alla ombord!':fr?`Fråga om ${g.m.n}`:f?'Framme!':'Vart är vi på väg?'}</span></div>
  <div className="spmitt">{g.step!=='vanta'&&<>{!f&&<div className="sppo">{SP.map((s,i)=><i key={s} className={i===g.l?'on':i<g.l?'av':''}>{s/100}</i>)}</div>}{fr?<div className="spled spfr" key="q"><p>{g.fq.q}</p><div className="jo">{g.fq.o.map((o:string,i:number)=><div key={o} className={'c'+i+(fs?o===g.fq.a?' r':' x':'')}><b>{'ABCD'[i]}</b><span>{o}</span></div>)}</div></div>:f?<div className="spfram" key="f"><u>{g.m.e}</u><h1>{g.m.n}</h1></div>:<div className="spled" key={g.r+'-'+g.l}><p>{g.m.l[g.l]}</p></div>}</>}</div>
  <Rad show={show} cls={(p:any)=>{const b=g.br[p.id];return fr?fs?g.fsv[p.id]?.s?'bra':'fel':g.fsv[p.id]?'on':'':f?b?.ok?'bra':'fel':b?'on':''}} sub={(p:any)=>{const b=g.br[p.id];return fr?fs&&g.fsv[p.id]?.s?'+300':kr(g.api.raw(p.id)||0):f?b?.ok?`+${b.s}`:b?.t||'–':b?b.t==null?'Skriver…':`${SP[b.l]/100} poäng`:kr(g.api.raw(p.id)||0)}}/></div>}

// — The Chase: ta dig hem innan Jägaren hinner ikapp —
const HEM=8,FÖR=[{i:0,pos:4,v:500,n:'Låg'},{i:1,pos:3,v:1000,n:'Mellan'},{i:2,pos:2,v:1800,n:'Hög'}];
class Jakt{
  step='bud';om=0;j=0;ps:any[]=[];q:any=null;n=0;ans:any={};js='';jr=false;ba:any={};nyj=false;
  constructor(public api:any){}
  start(){this.api.music('tense');this.bud()}
  bud(){this.step='bud';this.j=0;this.ps=this.api.online().map((p:any)=>({id:p.id,p,pos:0,v:0,st:'',ok:0}));this.api.countdown(16000,()=>this.kör());this.api.refresh()}
  me(p:string){return this.ps.find(s=>s.id===p)}
  jagade(){return this.ps.filter(s=>s.st==='')}
  aktiva(){return this.jagade().filter(s=>inne(this.api,s.id))}
  kör(){if(this.step!=='bud')return;this.api.stopCountdown();for(const s of this.ps)if(!s.pos){s.pos=3;s.v=1000}this.api.sfx('siren');this.step='start';ropa(ROP.jakt);this.api.refresh();this.api.after(2600,()=>this.fråga())}
  fråga(){if(!this.aktiva().length)return this.klart();const i=this.api.used('quiz',1,QUIZ.length)[0],q=(QUIZ as any)[i];this.q={q:q.q,a:q.a,o:shuffle([q.a,...q.w])};this.ans={};this.n++;this.step='q';this.jr=Math.random()<.7;this.js=this.jr?q.a:ett(q.w);this.api.countdown(14000,()=>this.rätta());this.api.refresh()}
  rätta(){if(this.step!=='q')return;this.api.stopCountdown();this.step='svar';for(const s of this.jagade())if(this.ans[s.id]===this.q.a){s.pos++;s.ok++;s.hopp=this.n;if(s.pos>=HEM){s.st='hem';this.api.award(s.id,s.v)}}this.api.sfx('reveal');this.api.refresh();
    this.api.after(2300,()=>{this.step='jagar';if(this.jr){this.j++;let tog=false;for(const s of this.jagade())if(this.j>=s.pos){s.st='fast';tog=true;this.api.award(s.id,s.ok*50)}this.api.sfx(tog?'boom':'thud')}else this.api.sfx('correct');this.api.refresh();this.api.after(2200,()=>this.jagade().length?this.fråga():this.klart())})}
  klart(){if(this.step==='klart')return;for(const s of this.jagade())s.st='fast';this.step='klart';const h=this.ps.filter(s=>s.st==='hem').length;this.api.sfx(h?'fanfare':'wrong');this.api.after(5500,()=>{this.om++;this.om>=this.api.n(2,1,1)?this.api.end():this.bud()});this.api.refresh()}
  timeUp(){if(this.step==='klart'){this.om++;this.om>=this.api.n(2,1,1)?this.api.end():this.bud()}}
  onLeave(){if(this.step==='q'&&this.aktiva().length&&this.aktiva().every(s=>s.id in this.ans))this.rätta()}
  onInput(p:string,d:any){const s=this.me(p);if(!s)return;if(this.step==='bud'&&!s.pos&&FÖR[d?.a]){s.pos=FÖR[d.a].pos;s.v=FÖR[d.a].v;this.api.sfx('pop');this.api.refresh();if(this.ps.filter(x=>inne(this.api,x.id)).every(x=>x.pos))this.api.after(800,()=>this.kör());return}
    if(this.step==='q'&&s.st===''&&!(p in this.ans)&&this.q.o.includes(d?.a)){this.ans[p]=d.a;this.api.sfx('tick');this.api.refresh();if(this.aktiva().every(x=>x.id in this.ans))this.rätta()}}
  botTick(p:string,now:number){const k=this.step+this.n+this.om;const b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+rnd(1800,8000)});if(b.klar||now<b.at)return true;b.klar=true;if(this.step==='bud')this.onInput(p,{a:Math.random()*3|0});else if(this.step==='q')this.onInput(p,{a:Math.random()<.62?this.q.a:ett(this.q.o)});return true}
  phone(p:string){const s=this.me(p),k=this.step+this.om+'-'+this.n;if(!s)return vänta('Du är med i nästa jakt','🏃',undefined,'x'+this.om);
    if(this.step==='bud')return s.pos?vänta(`Du spelar om ${kr(s.v)}`,'🏃','Väntar på de andra',k):{k:'choice',key:k,prompt:'Hur nära Jägaren vågar du börja?',opts:FÖR.map(o=>({id:o.i,label:`${kr(o.v)} poäng · ${HEM-o.pos} steg hem, ${o.pos} före Jägaren`}))};
    if(s.st==='hem')return vänta('Du kom hem!','🏠',`+${kr(s.v)}`,'hem'+this.om);if(s.st==='fast')return vänta('Jägaren tog dig','🫣',s.ok?`+${s.ok*50} för tappert försök`:undefined,'fast'+this.om);
    if(this.step==='q')return{k:'choice',key:k,prompt:this.q.q,opts:this.q.o.map((o:string)=>({id:o,label:o})),sel:this.ans[p]??null};
    if(this.step==='svar')return vänta(this.ans[p]===this.q.a?'Rätt! Ett steg fram':this.ans[p]?'Fel':'Inget svar',this.ans[p]===this.q.a?'✅':'❌',this.q.a,k);
    if(this.step==='jagar')return vänta(this.jr?'Jägaren kommer närmare':'Jägaren svarade fel!',this.jr?'😰':'😮‍💨',`${s.pos-this.j} steg försprång`,k);return vänta('Spring!','🏃',`${HEM-s.pos} steg hem`,k)}
}
function JaktTv({g,show}:any){const f=g.step==='svar'||g.step==='jagar',kol=(k:number)=>(k+.5)/(HEM+1)*100;return <div className="sh jakt"><div className="shk"><b>The Chase {Math.min(g.om+1,g.api.n(2,1,1))}/{g.api.n(2,1,1)}</b><span>{g.step==='bud'?'Hur mycket vågar ni spela om?':g.step==='klart'?`${g.ps.filter((s:any)=>s.st==='hem').length} av ${g.ps.length} kom undan`:'Kom hem före Jägaren'}</span></div>
  <div className="jq">{g.step==='bud'?<><h1>Välj försprång</h1><p>Rätt svar är ett steg hem. När Jägaren svarar rätt tar han ett steg mot er.</p></>:g.step==='start'?<h1 className="jstart">Jakten börjar!</h1>:g.step==='klart'?<h1>{g.ps.some((s:any)=>s.st==='hem')?`${lista(g.ps.filter((s:any)=>s.st==='hem').map((s:any)=>s.p.name))} klarade sig!`:'Jägaren tog er allihop!'}</h1>:g.q&&<><h1 key={g.n} className={g.q.q.length>60?'lång':''}>{g.q.q}</h1><div className="jo">{g.q.o.map((o:string,i:number)=><div key={o} className={'c'+i+(f?o===g.q.a?' r':' x':'')}><b>{'ABCD'[i]}</b><span>{o}</span>{f&&g.js===o&&<img src="/art/sixten-closed.webp" alt="Jägaren"/>}</div>)}</div></>}</div>
  <div className={'jban n'+g.ps.length}><div className="jhem"><b>HEM</b></div><div className="jfara" style={{width:g.step==='bud'?'0%':`${kol(g.j)+3}%`}}/>{g.step!=='bud'&&<div className={'jman'+(g.step==='jagar'&&g.jr?' steg':'')} key={'j'+(g.step==='jagar'?g.n:'')} style={{left:`${kol(g.j)}%`}}><img src={g.step==='jagar'&&g.jr?'/art/sixten-open.webp':'/art/sixten-closed.webp'} alt="Jägaren"/></div>}
    {g.ps.map((s:any)=>{const p=nameOf(show,s.id)||s.p;return <div className={'jl '+s.st+(g.step==='q'&&g.ans[s.id]!=null?' klar':'')} key={s.id} style={{'--c':p.color} as any}>{Array.from({length:HEM},(_,i)=><u key={i} style={{left:`${kol(i)}%`}}/>)}{<div className={'jp'+(s.pos?'':' väntar')} style={{left:`${kol(s.pos)}%`}}><Av p={p}/><b>{p.name}</b>{s.v>0&&<em>{kr(s.v)}</em>}</div>}</div>})}</div></div>}

// — The Floor: utmana en granne i hans ämne och ta över golvet —
const KLOCKA=30,NED=3,BR=4;
const grann=(i:number)=>{const x=i%BR,y=i/BR|0,r:number[]=[];if(x>0)r.push(i-1);if(x<BR-1)r.push(i+1);if(y>0)r.push(i-BR);if(y<NED-1)r.push(i+BR);return r};
class Golv{
  step='ljus';om=0;omg=1;äg:string[]=[];ämne:any={};ps:any[]=[];a='';b='';ti='';kl:any={};q:any=null;lås=0;fel='';rätt='';n=0;d=0;tips:any={};kat='';vann='';lju=0;tk=0;max=6;ba:any={};res:any={};
  constructor(public api:any){}
  start(){this.api.music('tense');const n=this.api.online().length;this.omg=n<=2?3:n===3?2:1;this.max=this.api.n(n<=6?5:7,1,2);this.bygg()}
  bygg(){this.ps=shuffle(this.api.online()).slice(0,12);const n=this.ps.length,k=ämnen(n);this.d=0;this.res={};this.ämne={};this.ps.forEach((p,i)=>this.ämne[p.id]=k[i%k.length]);const N=BR*NED;let bäst:string[]=[];
    // Varje spelare får en sammanhängande bit av golvet, så jämnt som möjligt.
    for(let t=0;t<60;t++){const g:string[]=Array(N).fill('');shuffle([...Array(N).keys()]).slice(0,n).forEach((c,i)=>g[c]=this.ps[i].id);let l=N-n;while(l>0){const ant=(id:string)=>g.filter(x=>x===id).length,m=shuffle(this.ps).map(p=>p.id).filter(id=>g.some((x,i)=>x===id&&grann(i).some(j=>!g[j]))).sort((x,y)=>ant(x)-ant(y))[0];const c=ett(shuffle([...Array(N).keys()]).filter(i=>!g[i]&&grann(i).some(j=>g[j]===m)));g[c]=m;l--}const s=(x:string[])=>{const a=this.ps.map(p=>x.filter(y=>y===p.id).length);return Math.max(...a)-Math.min(...a)};if(!bäst.length||s(g)<s(bäst))bäst=g;if(s(bäst)<=1)break}
    this.äg=bäst;this.lotta()}
  lever(){return this.ps.filter(p=>this.äg.includes(p.id))}
  grannar(id:string){const s=new Set<string>();this.äg.forEach((o,i)=>{if(o===id)grann(i).forEach(j=>{if(this.äg[j]!==id)s.add(this.äg[j])})});return[...s]}
  rutor(id:string){return this.äg.filter(x=>x===id).length}
  lotta(){const l=this.lever();if(l.length<=1||this.d>=this.max)return this.slut();this.step='ljus';this.lju=0;const on=l.filter(p=>inne(this.api,p.id)),pool=on.length?on:l;const v=pool.flatMap(p=>Array(p.bot?1:3).fill(p.id));this.a=ett(v);this.b='';this.api.after(2800,()=>{this.step='valj';this.api.sfx('swoosh');this.api.countdown(14000,()=>this.mot(ett(this.grannar(this.a))));this.api.refresh()});this.api.refresh()}
  mot(id:string){if(this.step!=='valj'||!this.grannar(this.a).includes(id))return;this.api.stopCountdown();this.b=id;this.kat=this.ämne[id];this.tips={};this.kl={[this.a]:KLOCKA,[this.b]:KLOCKA};this.step='mot';this.api.sfx('fanfare');this.api.countdown(9000,()=>this.duell());this.api.refresh()}
  tippar(){return this.api.online().filter((p:any)=>p.id!==this.a&&p.id!==this.b)}
  duell(){if(this.step!=='mot')return;this.api.stopCountdown();this.step='duell';ropa(ROP.duell);this.ti=this.a;this.lås=0;this.ny()}
  ny(){this.q=frågor(this.api,this.kat,1)[0];this.n++;this.fel='';this.rätt='';this.api.refresh()}
  tick(dt:number){this.tk=performance.now();if(this.step==='ljus'){const f=Math.floor(this.lju*9);this.lju+=dt;if(Math.floor(this.lju*9)!==f&&this.lju<2.2)this.api.sfx('tick');return}if(this.step!=='duell')return;
    if(this.rätt){this.lås-=dt;if(this.lås<=0){this.ti=this.ti===this.a?this.b:this.a;this.ny()}return}
    const f=Math.ceil(this.kl[this.ti]);this.kl[this.ti]-=dt;if(this.kl[this.ti]<=10&&Math.ceil(this.kl[this.ti])!==f)this.api.sfx('tick');if(this.kl[this.ti]<=0){this.kl[this.ti]=0;return this.avgör()}
    if(this.fel){this.lås-=dt;if(this.lås<=0)this.ny()}}
  avgör(){this.vann=this.ti===this.a?this.b:this.a;const f=this.ti;this.step='vann';this.d++;const v=this.vann,ny=v===this.b?this.ämne[this.a]:this.ämne[v];this.äg=this.äg.map(x=>x===f?v:x);this.ämne[v]=ny;this.api.award(v,300+this.rutor(v)*50);for(const[p,t] of Object.entries(this.tips))if(t===v)this.api.award(p,150);this.api.sfx('gavel');this.api.after(700,()=>this.api.sfx('fanfare'));this.api.after(5200,()=>this.lotta());this.api.refresh()}
  slut(){this.step='slut';const l=this.lever().sort((a,b)=>this.rutor(b.id)-this.rutor(a.id));l.forEach(p=>this.api.award(p.id,this.rutor(p.id)*60));this.api.sfx('fanfare');this.api.after(5500,()=>{this.om++;this.om>=this.omg?this.api.end():this.bygg()});this.api.refresh()}
  timeUp(){if(this.step==='duell'&&!this.rätt)this.avgör();else if(this.step==='vann')this.lotta();else if(this.step==='slut'){this.om++;this.om>=this.omg?this.api.end():this.bygg()}}
  onInput(p:string,d:any){const a=d?.a;if(this.step==='valj'&&p===this.a&&typeof a==='string')return this.mot(a);
    if(this.step==='mot'&&p!==this.a&&p!==this.b&&(a===this.a||a===this.b)&&!this.tips[p]){this.tips[p]=a;this.api.sfx('tick');this.api.refresh();if(this.tippar().every((x:any)=>this.tips[x.id]))this.api.after(700,()=>this.duell());return}
    if(this.step==='duell'&&p===this.ti&&!this.fel&&!this.rätt&&d?.q===this.n&&this.q.o.includes(a)){if(a===this.q.a){this.rätt=a;this.lås=.7;this.api.sfx('correct')}else{this.fel=a;this.lås=2.2;this.api.sfx('wrong')}this.api.refresh()}}
  botTick(p:string,now:number){const k=this.step+this.n+'-'+this.d+this.om;const b=this.ba[p]?.k===k?this.ba[p]:(this.ba[p]={k,at:now+(this.step==='duell'?rnd(1700,5200):rnd(1500,4500))});if(b.klar||now<b.at)return true;if(this.step==='duell'&&p!==this.ti){b.at=now+rnd(1700,4500);return true}b.klar=true;if(this.step==='valj'&&p===this.a)this.mot(ett(this.grannar(p)));else if(this.step==='mot')this.onInput(p,{a:Math.random()<.5?this.a:this.b});else if(this.step==='duell')this.onInput(p,{a:Math.random()<.66?this.q.a:ett(this.q.o),q:this.n});return true}
  phone(p:string){const k=this.step+this.om+'-'+this.d,A=namn(this.api,this.a),B=namn(this.api,this.b),med=p===this.a||p===this.b;
    if(this.step==='valj')return p===this.a?{k:'choice',key:k,prompt:'Vem utmanar du? Du får frågor i deras ämne.',opts:this.grannar(p).map(i=>({id:i,label:`${namn(this.api,i)}: ${this.ämne[i]}`}))}:vänta(`${A} väljer motståndare`,'👀',undefined,k);
    if(this.step==='mot')return med?vänta(`Du möter ${p===this.a?B:A}`,'⚔️',`Ämne: ${this.kat}. Rätt svar skickar över klockan.`,k):this.tips[p]?vänta(`Du tror på ${namn(this.api,this.tips[p])}`,'🤞',undefined,k):{k:'choice',key:k,prompt:'Vem vinner duellen? Rätt tips ger 150.',opts:[{id:this.a,label:A},{id:this.b,label:B}]};
    if(this.step==='duell'){if(p===this.ti)return{k:'golvq',key:'q'+this.n,q:this.q.q,opts:this.q.o,n:this.n,fel:this.fel,ok:this.rätt,a:this.fel?this.q.a:''};return med?vänta('Motståndaren svarar','⏳','Var beredd!',k):vänta(`${A} mot ${B}`,'⚔️',this.tips[p]?`Du hejar på ${namn(this.api,this.tips[p])}`:undefined,k)}
    if(this.step==='vann')return vänta(p===this.vann?'Du vann duellen!':med?'Du är ute':this.tips[p]===this.vann?'Rätt tippat! +150':`${namn(this.api,this.vann)} vann`,p===this.vann?'🏆':med?'🫠':'⚔️',p===this.vann?`Du äger ${this.rutor(p)} rutor`:undefined,k);
    const r=this.rutor(p);return vänta(r?`Du äger ${r} ${r===1?'ruta':'rutor'}`:'Du är ute ur golvet',r?'🟨':'🍿',r?`Ditt ämne: ${this.ämne[p]}`:'Du kan fortfarande tippa',k)}
}
function GolvTv({g,show}:any){useTick(g.step==='duell'||g.step==='ljus'?100:400);const P=(id:string)=>nameOf(show,id)||g.ps.find((p:any)=>p.id===id),l=g.lever().map((p:any)=>p.id),lys=g.step==='ljus'?g.lju<2.2?l[Math.floor(g.lju*9)%l.length]:g.a:g.a;const du=g.step==='mot'||g.step==='duell';
  const Kl=({id}:any)=>{const t=Math.max(0,g.kl[id]),p=P(id);return <div className={'gk'+(g.step==='duell'&&g.ti===id?' on':'')+(t<=10?' snart':'')} style={{'--c':p?.color} as any}><Av p={p}/><b>{p?.name}</b><em>{t.toFixed(g.step==='duell'?1:0).replace('.',',')}</em><i><u style={{width:t/KLOCKA*100+'%'}}/></i></div>};
  return <div className="sh golv"><div className="shk"><b>The Floor{g.omg>1?` ${Math.min(g.om+1,g.omg)}/${g.omg}`:''}</b><span>{g.step==='valj'?`${namn(g.api,g.a)} väljer motståndare`:g.step==='ljus'?'Vem får utmana?':du?`Ämne: ${g.kat}`:g.step==='vann'?`${namn(g.api,g.vann)} tar över!`:'Slut på golvet'}</span></div>
  {du?<div className={'gd'+(g.step==='mot'?' vs':'')}><Kl id={g.a}/><div className="gq">{g.step==='mot'?<div className="gvs"><h1>VS</h1><p>De andra tippar vem som vinner</p><div className="ansrow">{g.tippar().map((p:any)=><span key={p.id} className={g.tips[p.id]?'in':''} style={{borderColor:p.color}}><Av p={p}/></span>)}</div></div>:<><h1 key={g.n} className={g.q.q.length>60?'lång':''}>{g.q.q}</h1><div className="jo">{g.q.o.map((o:string,i:number)=><div key={o} className={'c'+i+(g.rätt||g.fel?o===g.q.a?' r':' x':'')}><b>{'ABCD'[i]}</b><span>{o}</span></div>)}</div></>}</div><Kl id={g.b}/></div>
  :<div className="gg">{g.äg.map((id:string,i:number)=>{const p=P(id);return <div key={i} className={(lys===id&&g.step!=='slut'&&g.step!=='vann'?'lys ':'')+(g.step==='valj'&&g.grannar(g.a).includes(id)?'kan ':'')+(g.step==='vann'&&id===g.vann?'tog':'')} style={{'--c':p?.color,animationDelay:i*.04+'s'} as any}><Av p={p}/><b>{p?.name}</b><small>{g.ämne[id]}</small></div>})}</div>}
  {g.step==='slut'&&<div className="nymsg">{namn(g.api,[...g.lever()].sort((a:any,b:any)=>g.rutor(b.id)-g.rutor(a.id))[0]?.id)} äger mest golv!</div>}</div>}

export const SHOWG=[
{id:'jeop',title:'Jeopardy',tag:'Välj ruta, tryck först',how:'Välj ett ämne och en summa. Tryck först när du kan svaret. Rätt ger poäng, fel kostar.',cat:'Tv-program',icon:'🟦',mins:7,min:2,ny:true,make:(a:any)=>new Jeop(a),Tv:JeopTv},
{id:'hjul',title:'Lyckohjulet',tag:'Snurra och lös frasen',how:'Snurra på hjulet och gissa en bokstav. Vet du vad som står på tavlan får du lösa frasen när som helst.',cat:'Tv-program',icon:'🎡',mins:9,min:2,ny:true,make:(a:any)=>new Hjul(a),Tv:HjulTv},
{id:'deal',title:'Deal or No Deal',tag:'Sälja nu eller våga lite till?',how:'Ni öppnar boxar tillsammans. Banken ringer med ett bud, och var och en väljer i hemlighet om man tar pengarna eller spelar vidare.',cat:'Tv-program',icon:'💼',mins:6,min:2,ny:true,make:(a:any)=>new Deal(a),Tv:DealTv},
{id:'spar',title:'På spåret',tag:'Vart är vi på väg?',how:'Fem ledtrådar leder till ett resmål. Dra i nödbromsen när du vet svaret. Ju tidigare du bromsar, desto fler poäng.',cat:'Tv-program',icon:'🚂',mins:7,ny:true,förbered:förberedSpar,make:(a:any)=>new Spar(a),Tv:SparTv},
{id:'jakt',title:'The Chase',tag:'Fly från Jägaren',how:'Svara rätt för att ta dig hem. Varje gång Jägaren svarar rätt kommer han ett steg närmare.',cat:'Tv-program',icon:'🏃',mins:7,ny:true,make:(a:any)=>new Jakt(a),Tv:JaktTv},
{id:'golv',title:'The Floor',tag:'Ta över hela golvet',how:'Utmana en granne i hans ämne. Klockan tickar bara för den som svarar. Den som får slut på tid förlorar sin del av golvet.',cat:'Tv-program',icon:'🟨',mins:8,min:2,ny:true,make:(a:any)=>new Golv(a),Tv:GolvTv},
];
