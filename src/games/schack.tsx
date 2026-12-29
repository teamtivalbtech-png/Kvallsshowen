import {Scen3D} from '../tre/scen';import React from 'react';import {Api,Inst,Player} from '../types';import {Av} from './base';import {useTick} from './hjalp';import {ropa} from '../host';import {ROP} from '../content/rop';import {level} from '../lite';import {Pjas} from '../ui/schack';
import {Drag,Lage,Sida,Tankare,andra,farg,gor,iSchack,kanMatta,kung,lagliga,nyckel,nyttLage,skriv,slutlage} from './schackmotor';
const VARDE:Record<string,number>={p:1,n:3,b:3,r:5,q:9,k:0};
/** Schack på ett enda bräde. Två lag, där de i laget turas om att dra och de andra kan föreslå drag. En sida utan människor spelas av datorn. */
export class Schack implements Inst{
  step:'lag'|'spel'|'slut'='lag';l:Lage=nyttLage();sida:Record<string,Sida>={};redo:Record<string,number>={};tid=10;niva=2;kvar={w:0,b:0};ply=0;logg:string[]=[];sett:Record<string,number>={};
  pj:{id:number;k:string;q:number}[]=[];slagna:string[]=[];senast:Drag|null=null;forslag:Record<string,Drag>={};vem='';drog:Record<string,string>={};turT=0;tom=0;tank:Tankare|null=null;rad:Tankare|null=null;radKlar=false;erbj:Sida|''='';erbjPly=-99;
  vinnare:Sida|''='';orsak='';tog:Record<string,number>={};pip=0;lagl:Drag[]=[];
  constructor(public api:Api){}
  start(){
    const m=this.api.players().filter(p=>!p.bot),tm=this.api.mode()==='team'?this.api.teams().filter(t=>t.members.some(x=>!x.bot)):[];
    if(tm.length===2)tm.forEach((t,i)=>t.members.forEach(p=>{if(!p.bot)this.sida[p.id]=i?'b':'w'}));else m.forEach((p,i)=>this.sida[p.id]=i%2?'b':'w');
    this.tid=[5,10,20][this.api.n(2)-1]??10;this.botar();this.api.music(null);this.api.countdown(60000,()=>this.borja());this.api.refresh()}
  /** Är alla människor på samma sida får robotarna den andra, annars fyller de på där det är färre. */
  botar(){const n={w:0,b:0};const P=this.api.players();for(const p of P)if(!p.bot&&this.sida[p.id])n[this.sida[p.id]]++;const en=!n.w!==!n.b;for(const p of P)if(p.bot){const s:Sida=en?(n.w?'b':'w'):n.w<=n.b?'w':'b';this.sida[p.id]=s;if(!en)n[s]++}}
  /** Den som kommer in mitt i partiet hamnar i det mindre laget. */
  min(p:string):Sida{if(!this.sida[p]){const n=(s:Sida)=>this.folk(s).filter(x=>!x.bot).length;this.sida[p]=this.step!=='lag'&&!n('w')?'b':this.step!=='lag'&&!n('b')?'w':n('w')<=n('b')?'w':'b'}return this.sida[p]}
  folk(s:Sida){return this.api.players().filter(p=>this.sida[p.id]===s)}
  dator(s:Sida){return!this.folk(s).some(p=>!p.bot)}
  /** De som kan dra just nu. Robotar drar bara när laget saknar människor. */
  aktiva(s:Sida):Player[]{const f=this.folk(s);return f.some(p=>!p.bot)?f.filter(p=>!p.bot&&p.connected):f.filter(p=>p.bot)}
  borja(){if(this.step!=='lag')return;this.api.stopCountdown();this.step='spel';this.kvar={w:this.tid*60000,b:this.tid*60000};this.l=nyttLage();this.pj=[];this.l.b.forEach((k,q)=>{if(k!=='.')this.pj.push({id:q,k,q})});this.sett={[nyckel(this.l)]:1};this.api.sfx('reveal');this.nyTur()}
  valj(s:Sida){const a=this.aktiva(s);if(!a.length)return'';return a[(a.findIndex(p=>p.id===this.drog[s])+1)%a.length].id}
  nyTur(){this.lagl=lagliga(this.l);this.forslag={};this.tank=this.rad=null;this.radKlar=false;this.turT=this.api.now();this.tom=0;this.vem=this.valj(this.l.s);this.api.refresh()}
  hitta(d:any){return this.lagl.find(x=>x.f===d.f&&x.t===d.t&&(!x.p||x.p===(d.p||'q')))}
  tick(dt:number){
    if(this.step!=='spel')return;const s=this.l.s,nu=this.api.now(),a=this.aktiva(s);if(this.avbr>0&&nu-this.avbr>=6000){this.avbr=-1e9;this.api.refresh()}
    if(this.vem?!a.some(p=>p.id===this.vem):a.length>0){this.vem=this.valj(s);this.tank=null;this.tom=0;this.api.refresh()}
    if(this.tid&&this.ply>0){this.kvar[s]-=dt*1000;const k=Math.ceil(this.kvar[s]/1000);if(k<=10&&k>0&&k!==this.pip){this.pip=k;this.api.sfx('tick')}if(this.kvar[s]<=0){this.kvar[s]=0;const m=andra(s);return kanMatta(this.l.b,m)?this.slut(m,'Tiden tog slut'):this.slut('','Tiden tog slut, men motståndaren har för få pjäser för att vinna')}}
    if(!this.vem&&!this.tom)this.tom=nu;
    // Datorn drar för sin egen sida, och hoppar in om ett helt lag har varit borta länge.
    const maskin=this.dator(s)||(!this.vem&&nu-this.tom>45000),ms=level>1?5:8;
    if(maskin){if(!this.tank)this.tank=new Tankare(this.l,this.dator(s)?this.niva:2,this.sett);const t=nu-this.turT;if(!this.tank.klar)this.tank.steg(ms);if(this.tank.basta&&((this.tank.klar&&t>1100)||t>4500))this.flytta(this.tank.basta,this.vem)}
    else if(!this.radKlar&&nu-this.turT>5000){const b=this.folk(s).filter(p=>p.bot);if(!b.length){this.radKlar=true;return}if(!this.rad)this.rad=new Tankare(this.l,2,this.sett);if(this.rad.steg(ms)){this.radKlar=true;if(this.rad.basta){this.forslag[b[0].id]=this.rad.basta;this.api.refresh()}}}
  }
  flytta(d:Drag,p:string){
    const l=this.l,s=l.s,c=l.b[d.f],bonde=c.toLowerCase()==='p';let tq=l.b[d.t]!=='.'?d.t:-1;if(bonde&&d.t===l.e&&tq<0)tq=d.t+(s==='w'?8:-8);
    this.logg.push(skriv(l,d));if(tq>=0){const x=this.pj.find(o=>o.q===tq);if(x){this.slagna.push(x.k);this.pj=this.pj.filter(o=>o!==x);if(p)this.tog[p]=(this.tog[p]||0)+VARDE[x.k.toLowerCase()]}}
    this.pj=this.pj.map(o=>o.q===d.f?{...o,q:d.t,k:d.p?(s==='w'?d.p.toUpperCase():d.p):o.k}:o);
    if(c.toLowerCase()==='k'&&Math.abs(d.t-d.f)===2){const h=d.t>d.f;this.pj=this.pj.map(o=>o.q===(h?d.f+3:d.f-4)?{...o,q:h?d.f+1:d.f-1}:o)}
    this.l=gor(l,d);this.senast=d;this.ply++;this.pip=0;if(p)this.drog[s]=p;if(this.erbj&&this.erbj!==s)this.erbj='';
    const n=nyckel(this.l);this.sett[n]=(this.sett[n]||0)+1;const e=slutlage(this.l,this.sett[n]);
    if(e==='matt'){if(p)this.api.hl('♚','Satte matt',p,this.logg[this.logg.length-1]);return this.slut(s,'Schackmatt')}
    if(e)return this.slut('',{patt:'Patt: inga drag kvar',upprepning:'Samma ställning tre gånger',femtio:'Femtio drag utan slag eller bondedrag',material:'För få pjäser för att vinna'}[e]);
    if(iSchack(this.l)){this.api.sfx('buzz');ropa(ROP.schack)}else this.api.sfx(tq>=0?'hit':'pop');
    this.nyTur()}
  slut(v:Sida|'',orsak:string){if(this.step==='slut')return;this.step='slut';this.vinnare=v;this.orsak=orsak;this.vem='';this.forslag={};this.erbj='';this.api.stopCountdown();
    for(const p of this.api.players()){const s=this.sida[p.id];if(s)this.api.award(p.id,!v?500:s===v?1000:300)}
    const t=Object.entries(this.tog).sort((a,b)=>b[1]-a[1])[0];if(t&&t[1]>2)this.api.hl('⚔️','Slog ut mest',t[0],`${t[1]} poäng i pjäser`);
    this.api.sfx(v?'fanfare':'reveal');ropa(v?(orsak==='Schackmatt'?ROP.matt:[]):ROP.remi);this.api.after(10000,()=>this.api.end());this.api.refresh()}
  /** Spelledaren hoppar vidare. Det krävs två tryck, så att ett parti inte försvinner av misstag. */
  avbr=-1e9;timeUp(){if(this.step!=='spel')return;const n=this.api.now();if(n-this.avbr<6000)return this.slut('','Partiet avbröts');this.avbr=n;this.api.refresh()}
  onLeave(p:string){if(this.step==='lag')this.allaKlara()}
  allaKlara(){const m=this.api.online().filter(p=>!p.bot);if(m.length&&m.every(p=>this.redo[p.id]))this.borja()}
  onInput(p:string,d:any){
    const me=this.api.players().find(x=>x.id===p);if(!me||me.bot||!d||typeof d.a!=='string')return;const s=this.min(p),R=()=>this.api.refresh();
    if(this.step==='lag'){
      if(d.a==='byt'){this.sida[p]=andra(s);this.redo={};this.botar();this.api.sfx('pop');R()}
      else if(d.a==='tid'&&[0,5,10,20].includes(d.v)&&p===this.api.host()){this.tid=d.v;R()}
      else if(d.a==='niva'&&[1,2,3].includes(d.v)){this.niva=d.v;R()}
      else if(d.a==='redo'){this.redo[p]=1;this.api.sfx('tick');this.allaKlara();R()}
      return}
    if(this.step!=='spel')return;
    if(d.a==='remija'&&this.erbj===andra(s))return this.slut('','Lagen kom överens om remi');
    if(d.a==='reminej'&&this.erbj===andra(s)){this.erbj='';return R()}
    if(s!==this.l.s)return;
    if(d.a==='foresla'&&p!==this.vem&&d.m===this.ply){const x=this.hitta(d);if(!x)return;const f=this.forslag[p];if(f&&f.f===x.f&&f.t===x.t)delete this.forslag[p];else this.forslag[p]=x;return R()}
    if(p!==this.vem)return;
    if(d.a==='drag'&&d.m===this.ply){const x=this.hitta(d);if(x){this.flytta(x,p);R()}}
    else if(d.a==='pass'&&this.aktiva(s).length>1){this.drog[s]=p;this.vem=this.valj(s);R()}
    else if(d.a==='ge')this.slut(andra(s),`${s==='w'?'Vit':'Svart'} gav upp`);
    else if(d.a==='remi'&&this.kanRemi(s)){this.erbj=s;this.erbjPly=this.ply;this.api.sfx('coin');R()}}
  kanRemi(s:Sida){return!this.erbj&&!this.dator(andra(s))&&this.ply-this.erbjPly>=10&&this.ply>9}
  namn(p:string){return this.api.players().find(x=>x.id===p)?.name||'Datorn'}
  phone(p:string){const me=this.api.players().find(x=>x.id===p);if(!me)return null;const s=me.bot?this.sida[p]||'w':this.min(p);
    if(this.step==='lag'){const f=(q:Sida)=>this.folk(q).map(x=>({n:x.name,a:x.avatar}));const m=this.api.online().filter(x=>!x.bot);return{k:'schack',v:'lag',key:'lag',sida:s,lag:{w:f('w'),b:f('b')},redo:!!this.redo[p],vart:p===this.api.host(),tid:this.tid,niva:this.niva,dator:this.dator('w')||this.dator('b'),antal:m.length,varvid:`${m.filter(x=>this.redo[x.id]).length} av ${m.length}`}}
    if(this.step==='slut')return{k:'wait',key:'slut',big:!this.vinnare?'🤝':this.vinnare===s?'🏆':'♟️',msg:!this.vinnare?'Oavgjort':this.vinnare===s?'Ni vann!':'Ni förlorade',sub:this.orsak};
    const min=this.l.s===s,jag=this.vem===p,sch=iSchack(this.l)?kung(this.l,this.l.s):-1;
    return{k:'schack',v:'spel',key:'spel',b:this.l.b.join(''),sida:s,min,jag,drag:min?this.unika():[],ply:this.ply,senast:this.senast?[this.senast.f,this.senast.t]:null,schack:sch,vem:this.vem?this.namn(this.vem):'Datorn',ensam:this.folk(s).length<2,
      forslag:min?Object.entries(this.forslag).map(([id,d])=>{const x=this.api.players().find(o=>o.id===id);return{id,n:x?.name||'',a:x?.avatar||'🤖',c:x?.color||'#ffc23d',f:d.f,t:d.t}}):[],kanPass:jag&&this.aktiva(s).length>1,erbj:this.erbj===andra(s),mittErbj:this.erbj===s,kanRemi:jag&&this.kanRemi(s)}}
  unika(){const u=new Set<number>(),r:number[][]=[];for(const d of this.lagl){const k=d.f*64+d.t;if(!u.has(k)){u.add(k);r.push([d.f,d.t])}}return r}
  /** Robotarna sköts av tick. */
  botTick(){return true}
}
const kl=(ms:number)=>{const s=Math.max(0,Math.ceil(ms/1000));return`${s/60|0}:${String(s%60).padStart(2,'0')}`};
const Klocka=({g,s}:any)=>{useTick(200);const k=g.kvar[s];return <div className={'scklo'+(g.step==='spel'&&g.l.s===s&&g.ply>0?' gar':'')+(k<30000?' ont':'')}>{kl(k)}</div>};
function Lagkort({g,s}:any){const f=g.folk(s),tur=g.step==='spel'&&g.l.s===s,mot=g.slagna.filter((k:string)=>farg(k)!==s).sort((a:string,b:string)=>VARDE[b.toLowerCase()]-VARDE[a.toLowerCase()]);const v=(t:Sida)=>g.pj.filter((x:any)=>farg(x.k)===t).reduce((n:number,x:any)=>n+VARDE[x.k.toLowerCase()],0),plus=v(s)-v(andra(s));
  return <div className={'sckort '+s+(tur?' tur':'')+(g.step==='slut'&&g.vinnare===s?' vann':'')}><div className="scrub"><Pjas k={s==='w'?'K':'k'}/><h2>{s==='w'?'Vit':'Svart'}</h2>{g.tid>0&&g.step!=='lag'&&<Klocka g={g} s={s}/>}</div>
    <div className="scfolk">{f.length?f.map((p:any)=><span key={p.id} className={(p.id===g.vem?'drar ':'')+(p.connected?'':'off')} style={{'--c':p.color} as any}><Av p={p}/><b>{p.name}</b></span>):<span className={tur?'drar':''}><i className="av em">🤖</i><b>Datorn</b></span>}</div>
    {g.step!=='lag'&&<div className="scslag">{mot.map((k:string,i:number)=><Pjas key={i} k={k}/>)}{plus>0&&<em>+{plus}</em>}</div>}</div>}
export function SchackTv({g}:any){
  const sch=g.step!=='lag'&&iSchack(g.l)?kung(g.l,g.l.s):-1;const pj=g.step==='lag'?nyttLage().b.map((k,q)=>({id:q,k,q})).filter(x=>x.k!=='.'):[...g.pj].sort((a:any,b:any)=>a.id-b.id);
  g.sch3=sch;const rader:string[][]=[];for(let i=0;i<g.logg.length;i+=2)rader.push(g.logg.slice(i,i+2));const n=rader.length;
  return <div className="sctv"><div className="t3 sc3"><Scen3D g={g} ladda={()=>import('../tre/schack3d')} reserv={<div className="scplatt"><div className="scram"><div className="sctb">{Array.from({length:64},(_,q)=><i key={q} className={(((q>>3)+q)&1?'m':'l')+(g.senast&&(q===g.senast.f||q===g.senast.t)?' sen':'')+(q===sch?' sch':'')}>{q%8===0&&<s>{8-(q>>3)}</s>}{q>55&&<u>{'abcdefgh'[q&7]}</u>}</i>)}
    {pj.map((x:any)=><div key={x.id} className={'scpj'+(g.senast?.t===x.q?' ny':'')} style={{left:(x.q&7)*12.5+'%',top:(x.q>>3)*12.5+'%'}}><Pjas k={x.k}/></div>)}</div></div></div>}/></div><div className="scplats"/>
    <div className="scsid"><Lagkort g={g} s="b"/>
      <div className="scmitt">{g.step==='lag'?<><h1>Välj sida</h1><p>Välj vit eller svart på telefonen. Är ni flera på samma sida turas ni om att dra.</p></>:g.step==='slut'?<div className="scslut"><h1>{g.vinnare?`${g.vinnare==='w'?'Vit':'Svart'} vinner!`:'Oavgjort'}</h1><p>{g.orsak}</p></div>:<><h1 key={g.ply} className={sch>=0?'schack':''}>{sch>=0?'Schack!':g.vem?`${g.namn(g.vem)} drar`:g.dator(g.l.s)?'Datorn tänker':'Väntar på laget'}</h1>{g.api.now()-g.avbr<6000&&<p className="scavb">Tryck på Nästa steg en gång till för att avbryta partiet.</p>}{g.erbj&&<p>{g.erbj==='w'?'Vit':'Svart'} erbjuder remi</p>}<ol>{rader.slice(-4).map((r,i)=>{const nr=Math.max(0,n-4)+i+1;return <li key={nr}><small>{nr}</small><b>{r[0]}</b><b>{r[1]||''}</b></li>})}</ol></>}</div>
      <Lagkort g={g} s="w"/></div></div>}
export const SCHACKG=[{id:'schack',title:'Schack',tag:'Ett bräde, två lag',how:'Alla spelar på samma bräde. Flytta pjäserna på telefonen. Är ni flera i laget turas ni om att dra, och de andra kan föreslå drag.',cat:'Strategi',icon:'♟️',min:2,mins:20,förbered:()=>{import('../tre/schack3d').catch(()=>{})},make:(a:any)=>new Schack(a),Tv:SchackTv}];
