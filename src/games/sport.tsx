// Kvällssport: sex grenar där telefonen är klot, racket, pil och båge. Placeringarna ger poäng och bäst i alla grenar vinner.
import React from 'react';import {Av,shuffle} from './base';import {snd} from '../audio';import {Scen3D} from '../tre/scen';import {avgör} from './action';import {Gren} from './sport/gren';import {Bowling} from './sport/bowling';import {Racket} from './sport/racket';import {Dart,Bage,Korg,DROND} from './sport/kast';
export const GRENAR=[
 {id:'bowling',n:'Bowling',e:'🎳',s:'Svinga armen och släpp',h:['Sikta med fingret på telefonen','Håll in knappen, svinga armen och släpp','Strike ger 30, spärr ger 10 extra'],g:(a:any,p:any[])=>new Bowling(a,p)},
 {id:'tennis',n:'Tennis',e:'🎾',s:'Lag mot lag',h:['Figuren springer själv','Svinga telefonen när bollen kommer','Tidigt slag går åt vänster, sent åt höger'],g:(a:any,p:any[])=>new Racket(a,p,'tennis')},
 {id:'pingis',n:'Pingis',e:'🏓',s:'Snabbare än tennis',h:['Svinga lätt med handleden','Slå precis när bollen är framme','Perfekta slag brinner'],g:(a:any,p:any[])=>new Racket(a,p,'pingis')},
 {id:'dart',n:'Dart',e:'🎯',s:'Ballonger och snurrtavla',h:['Peka telefonen mot tv:n','Håll in och sikta','Kasta med en knyck, eller släpp knappen'],g:(a:any,p:any[])=>new Dart(a,p)},
 {id:'bage',n:'Bågskytte',e:'🏹',s:'Skjut allt som rör sig',h:['Håll in för att spänna bågen','Sikta en bit framför målet','Släpp för att skjuta. Akta katten!'],g:(a:any,p:any[])=>new Bage(a,p)},
 {id:'korg',n:'Basket',e:'🏀',s:'Korgen flyttar på sig',h:['Kasta telefonen uppåt i luften, men håll fast den','Fältet på telefonen visar hur hårt','Tre i rad och du brinner'],g:(a:any,p:any[])=>new Korg(a,p)}];
const PLATS=[1000,750,600,500,400,350,300];
export class Sport{
  steg:'meny'|'intro'|'spel'|'res'='meny';lista:string[]=[];i=-1;gr:Gren|null=null;ps:any[]=[];tk=0;vila=0;nr=0;redo=false;vänta=0;tavla:any[]=[];vann='';etta:Record<string,number>={};constructor(public api:any){}
  start(){this.api.music('lobby');this.ps=this.api.online().slice(0,12);const h=this.api.host();this.vila=30;if(!h||!this.ps.some(p=>p.id===h&&!p.bot))return this.kör([]);this.api.refresh()}
  get def(){return GRENAR.find(g=>g.id===this.lista[this.i])}
  kör(l:any){const ok=(Array.isArray(l)?l:[]).filter((x:any,i:number,a:any[])=>GRENAR.some(g=>g.id===x)&&a.indexOf(x)===i);const n=this.api.n(3,1,2);this.lista=ok.length?ok:shuffle(GRENAR.map(g=>g.id)).slice(0,Math.min(6,n));this.api.music('action');this.nästa()}
  nästa(){this.i++;this.nr++;this.gr=null;if(this.i>=this.lista.length)return this.slut();for(const p of this.api.online())if(!this.ps.some(q=>q.id===p.id)&&this.ps.length<12)this.ps.push(p);this.steg='intro';this.vila=this.i?7.5:9;this.gr=this.def!.g(this.api,this.ps);this.gr.id=this.def!.id;this.api.sfx('stinger');this.api.refresh()}
  slut(){avgör(this.api,this.ps,this.vann);const b=Object.entries(this.etta).sort((a,c)=>c[1]-a[1])[0];if(b)this.api.hl('🏅','Flest vunna grenar',b[0],`${b[1]} ${b[1]===1?'gren':'grenar'}`);this.api.end()}
  färdig(){const g=this.gr!,R=g.res().sort((a,b)=>b.v-a.v);let pl=0;this.tavla=R.map((r,i)=>{if(i&&r.v<R[i-1].v)pl=i;const p=r.v>0?PLATS[Math.min(pl,PLATS.length-1)]:Math.min(200,PLATS[Math.min(pl,PLATS.length-1)]);this.api.award(r.id,p);return{...r,pl,p}});for(const r of this.tavla)if(!r.pl&&r.v>0)this.etta[r.id]=(this.etta[r.id]||0)+1;this.vann=R[0]?.id||'';const st=Object.entries(g.stats as Record<string,number>).sort((a,b)=>b[1]-a[1])[0];if(st&&st[1]>1){const t:any={bowling:['🎳','Flest strikes','strikes'],tennis:['🎾','Bäst tajming','perfekta slag'],pingis:['🏓','Bäst tajming','perfekta slag'],bage:['🏹','Kvällens prickskytt','träffar'],korg:['🏀','Flest korgar','korgar']}[this.def!.id];if(t)this.api.hl(t[0],t[1],st[0],`${st[1]} ${t[2]}`)}
    this.steg='res';this.vila=7.5;this.api.sfx('fanfare');snd.fx('jubel',.6);this.api.refresh()}
  onInput(p:string,d:any){if(this.steg==='meny'){if(p===this.api.host()&&d?.a==='start')this.kör(d.l);return}if(this.steg==='spel')this.gr?.onInput(p,d)}
  onStream(p:string,d:any){if(this.steg==='spel'&&d&&typeof d==='object')this.gr?.onStream(p,d)}
  onLeave(p:string){if(this.steg==='meny'&&p===this.api.host())this.vila=Math.min(this.vila,6);if(this.steg==='spel')this.gr?.onLeave(p)}
  timeUp(){if(this.steg==='meny')this.kör([]);else if(this.steg==='spel')this.gr?.timeUp();else this.vila=0}
  tick(dt:number){if(!this.redo){this.vänta+=dt;if(this.vänta<12)return;this.redo=true}this.tk=performance.now();this.vila-=dt;
    if(this.steg==='meny'){if(this.vila<=0)this.kör([]);return}
    if(this.steg==='intro'){if(this.vila<=0){this.steg='spel';this.gr!.start();this.api.refresh()}return}
    if(this.steg==='spel'){const g=this.gr!;g.tick(dt);if(g.klar)this.färdig();return}
    if(this.vila<=0)this.nästa()}
  botTick(p:string,n:number){if(this.steg==='spel')this.gr?.botTick(p,n);return true}
  phone(p:string){const h=this.api.host();if(this.steg==='meny')return p===h?{k:'sport',key:'meny',v:'meny',antal:Math.min(6,this.api.n(3,1,2)),grenar:GRENAR.map(({id,n,e,s})=>({id,n,e,s}))}:{k:'wait',key:'m',msg:'Spelledaren väljer grenar',sub:'Håll ordentligt i telefonen när vi börjar',big:'🏟️'};
    const inne=this.ps.some(q=>q.id===p);if(!inne)return{k:'wait',key:'x',msg:'Du kommer med i nästa gren',big:'🏟️'};
    if(this.steg==='intro')return{k:'wait',key:'i'+this.nr,msg:this.def!.n,sub:this.def!.h[1]+'. Håll hårt i telefonen!',big:this.def!.e};
    if(this.steg==='res'){const r=this.tavla.find(x=>x.id===p);return{k:'wait',key:'r'+this.nr,msg:r?`${r.pl+1}:a plats`.replace(/^([3-9]|1[0-2]):a/,'$1:e'):'Bra kämpat',sub:r?`${r.t}. +${r.p}`:'',big:r?['🥇','🥈','🥉'][r.pl]||'👏':'👏'}}
    return{k:'sport',key:'g'+this.nr,...this.gr!.phone(p)}}
}
const nf=(n:number)=>n.toLocaleString('sv-SE');
function SportTv({g}:any){const[,f]=React.useState(0);React.useEffect(()=>{const i=setInterval(()=>f(n=>n+1),150);return()=>clearInterval(i)},[]);const q=g.gr,d=g.def,P=(id:string)=>g.ps.find((p:any)=>p.id===id);const topp=q&&g.steg==='spel'?[...g.ps].sort((a:any,b:any)=>(q.P[b.id]||0)-(q.P[a.id]||0)).slice(0,g.ps.length>6?6:g.ps.length):[];const rak=q&&(d.id==='tennis'||d.id==='pingis'),tid=q&&g.steg==='spel'&&q.fas==='på'?Math.max(0,Math.ceil(q.tid)):0;const R=d?.id==='dart'&&g.steg==='spel'&&q.r>=0?DROND[q.typ]:null;
 const text=q&&g.steg==='spel'?(d.id==='bowling'?`Bowling · ruta ${Math.min(q.ruta+1,q.max)}/${q.max}`:d.id==='dart'?`Dart · omgång ${q.r+1}/${q.ronder.length}`:d.id==='bage'?`Bågskytte · ${q.r+1}/${q.max}`:d.id==='korg'?`Basket · period ${q.halv}/${q.max}`:`${d.n} · först till ${q.till}`):`Kvällssport${g.lista.length?` · gren ${Math.min(g.i+1,g.lista.length)}/${g.lista.length}`:''}`;
 return <div className={'t3 sptv '+(d?.id||'')}><Scen3D g={g} ladda={()=>import('../tre/sport3d')} reserv={<div className="spres"/>}/><div className="hud">{text}</div>
  {g.steg==='meny'&&g.redo&&<div className="tbann kvar" key="bm"><h1>Kvällssport</h1><p>Spelledaren väljer grenar på telefonen</p></div>}
  {g.steg==='intro'&&g.redo&&<div className="spint" key={'n'+g.nr}><i>{d.e}</i><h1>{d.n}</h1>{d.h.map((s:string,i:number)=><p key={i} style={{animationDelay:.35+i*.5+'s'}}><b>{i+1}</b>{s}</p>)}</div>}
  {g.steg==='spel'&&!rak&&<div className="ptopp">{topp.map((p:any)=><span key={p.id} style={{'--c':p.color} as any}><Av p={p}/>{q.P[p.id]||0}</span>)}</div>}
  {rak&&g.steg==='spel'&&<div className="spstl">{[1,0].map(s=><div key={s} className={'l'+s+(q.par[s].some((p:any)=>p.id===q.mott)?' akt':'')}><p>{q.par[s].map((p:any)=><Av key={p.id} p={P(p.id)||p}/>)}</p><b key={'s'+q.st[s]}>{q.st[s]}</b><small>{q.sidor[s].length>2?(s?'Bortre laget':'Hitre laget'):q.sidor[s].map((p:any)=>p.name).join(' och ')}</small></div>)}</div>}
  {rak&&g.steg==='spel'&&q.fas==='serve'&&<div className="spserv" key={'v'+q.nr}>{P(q.mott)?.name} servar. Svinga!</div>}
  {tid>0&&<div className={'btid'+(tid<8?' snart':'')}>{tid}</div>}
  {g.steg==='spel'&&q.fas==='in'&&(R||d.id==='bage'||d.id==='korg')&&<div className="tbann kvar" key={'b'+q.nr}><h1>{R?R.n:d.id==='bage'?q.bana.n:`Period ${q.halv}`}</h1><p>{R?R.s:d.id==='bage'?q.bana.s:q.halv>1?'Nu finns det en målvakt. Skjut när handen är nere!':'Kasta med lagom kraft. Korgen flyttar på sig!'}</p></div>}
  {g.steg==='spel'&&q.rop&&<div className="tgrop kort sprop" key={'g'+q.rop.n+g.nr}>{q.rop.s}{q.rop.u&&<small>{q.rop.u}</small>}</div>}
  {g.steg==='res'&&<div className="sptav" key={'t'+g.nr}><h1>{d.e} {d.n}</h1>{g.tavla.slice(0,8).map((r:any,i:number)=>{const p=P(r.id);return <div key={r.id} style={{'--c':p?.color,animationDelay:i*.14+'s'} as any}><b>{['🥇','🥈','🥉'][r.pl]||r.pl+1}</b><Av p={p}/><span>{p?.name}</span><small>{r.t}</small><em>+{nf(r.p)}</em></div>})}</div>}</div>}
export const SPORTG=[{id:'sport',title:'Kvällssport',tag:'Telefonen är racketen',how:'Bowling, tennis, pingis, dart, bågskytte och basket. Svinga telefonen på riktigt, men håll hårt i den!',cat:'Action',icon:'🎳',mins:10,min:2,ny:true,needs:'shake',förbered:()=>{import('../tre/sport3d').catch(()=>{});snd.laddaEff()},make:(a:any)=>new Sport(a),Tv:SportTv}];
