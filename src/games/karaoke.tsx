import React from 'react';import {Api,Inst} from '../types';import {Av,nameOf} from './base';import {ropa} from '../host';import {ROP} from '../content/rop';import {stopSong} from './songs';import {KARAOKE} from '../content/karaoke';import {KaraokeFilm,gammalApp,tvApp} from './media';
export interface Val{n:number;id:string;t:string;a:string;av:string[]}
const ID=/^[A-Za-z0-9_-]{11}$/;
/** Karaoke med hela låtar. Alla väljer på telefonen när som helst, låtarna köas, och publiken sätter betyg medan någon sjunger. */
export class Karaoke implements Inst{
  step:'val'|'redo'|'sjung'|'betyg'|'youtube'|'stopp'='val';ko:Val[]=[];nu:Val|null=null;nr=0;forsok=0;stj:Record<string,number>={};klapp=0;kl:Record<string,number>={};hist:{t:string;a:string;av:string[];s:number;k:number}[]=[];bast:Record<string,number>={};snitt=0;fel='';felT=0;live=false;sek=0;
  constructor(public api:Api){}
  start(){this.api.music(null);stopSong(1500);this.api.refresh()}
  namn(p:string){return this.api.players().find(x=>x.id===p)?.name||''}
  namnen(v:Val|null){return(v?.av||[]).map(p=>this.namn(p)).filter(Boolean).join(' och ')||'Alla'}
  nasta(){this.stj={};this.klapp=0;this.kl={};this.live=false;this.forsok=0;const v=this.ko.shift()||null;this.nu=v;this.nr++;if(!v){this.step='val';this.api.stopCountdown();return this.api.refresh()}
    this.step='redo';this.api.sfx('reveal');ropa(ROP.scen);this.api.countdown(60000,()=>this.sjung());this.api.refresh()}
  sjung(){if(this.step!=='redo'||!this.nu)return;this.api.stopCountdown();this.step='sjung';this.nr++;this.api.refresh()}
  /** Videon var spärrad eller borta. Låten hoppas över och telefonerna får veta varför. */
  gickInte(){if(this.step!=='sjung')return;this.fel=`${this.nu?.t||'Låten'} gick inte att spela. Välj en annan version.`;this.felT=this.api.now();this.api.sfx('wrong');this.nasta()}
  /** YouTube slutade lämna ut låten. Då fortsätter den i tv:ns YouTube-app, om det går. */
  stopp(sek:number){if(this.step!=='sjung')return;this.sek=Math.max(0,Math.floor(sek)-3);const a=tvApp();this.step=a?'youtube':'stopp';if(a)this.oppna();this.api.refresh()}
  oppna(){try{if(this.nu&&tvApp()?.youtube?.(this.nu.id,this.sek))return}catch{}this.step='stopp';this.api.refresh()}
  klar(){if(!['sjung','youtube','stopp'].includes(this.step)||!this.nu)return;const v=this.nu,av=v.av.filter(p=>this.namn(p));
    for(const p of this.api.players())if(p.bot&&!av.includes(p.id)){this.stj[p.id]=3+(Math.random()*3|0);this.klapp+=4+(Math.random()*12|0)}
    const b=Object.entries(this.stj).filter(([p])=>!av.includes(p)).map(x=>x[1]);this.snitt=b.length?b.reduce((x,y)=>x+y,0)/b.length:0;
    for(const p of av){const poang=Math.round(this.snitt*180)+100,g=this.bast[p]||0;if(poang>g){this.api.award(p,poang-g);this.bast[p]=poang}}
    if(this.live)this.hist.push({t:v.t,a:v.a,av,s:this.snitt,k:this.klapp});this.step='betyg';this.api.sfx('fanfare');if(this.snitt>=4)ropa(ROP.roste);this.api.countdown(9000,()=>this.nasta());this.api.refresh()}
  avsluta(){this.api.stopCountdown();const h=[...this.hist].filter(x=>x.s>0).sort((a,b)=>b.s-a.s)[0];if(h&&h.av[0])this.api.hl('🎤','Kvällens framträdande',h.av[0],h.t);const k=[...this.hist].sort((a,b)=>b.k-a.k)[0];if(k&&k.k>9&&k.av[0])this.api.hl('👏','Mest applåder',k.av[0],`${k.k} applåder`);this.nu=null;this.api.end()}
  /** Spelledaren hoppar vidare. */
  timeUp(){if(this.step==='val')this.avsluta();else this.klar()}
  onInput(p:string,d:any){const me=this.api.players().find(x=>x.id===p);if(!me||me.bot||!d||typeof d.a!=='string')return;const host=p===this.api.host(),R=()=>this.api.refresh();
    if(d.a==='valj'&&ID.test(d.id||'')&&typeof d.t==='string'){if(this.ko.filter(x=>x.av.includes(p)).length>=3||this.ko.some(x=>x.id===d.id)||this.ko.length>=30)return;this.ko.push({n:Math.random()*1e9|0,id:d.id,t:d.t.slice(0,60)||'Egen låt',a:String(d.b||'').slice(0,40),av:[p]});this.api.sfx('pop');if(this.step==='val')return this.nasta();return R()}
    const v=this.ko.find(x=>x.n===d.n)||(this.step==='redo'&&this.nu?.n===d.n?this.nu:null);
    if(d.a==='med'&&v){if(v.av.includes(p)){if(v.av.length>1)v.av=v.av.filter(x=>x!==p)}else if(v.av.length<6)v.av=[...v.av,p];this.api.sfx('tick');return R()}
    if(d.a==='bort'&&v&&v!==this.nu&&(v.av[0]===p||host)){this.ko=this.ko.filter(x=>x!==v);return R()}
    if(d.a==='forst'&&v&&host&&v!==this.nu){this.ko=[v,...this.ko.filter(x=>x!==v)];return R()}
    const sjunger=!!this.nu?.av.includes(p),styr=sjunger||host;
    if(d.a==='redo'&&this.step==='redo'&&styr)return this.sjung();
    if(d.a==='hoppa'&&this.step==='redo'&&styr)return this.nasta();
    if(this.step==='sjung'){
      if(d.a==='stj'&&!sjunger&&[1,2,3,4,5].includes(d.v)){this.stj[p]=d.v;return R()}
      if(d.a==='klapp'&&!sjunger){const n=Math.min(20,Math.max(1,Math.round(+d.v)||1));if((this.kl[p]||0)<400){this.kl[p]=(this.kl[p]||0)+n;this.klapp+=n}return}
      if(d.a==='igen'&&styr){this.nr++;this.live=false;return R()}
      if(d.a==='klar'&&styr)return this.klar()}
    if(this.step==='stopp'||this.step==='youtube'){if(d.a==='klar'&&styr)return this.klar();if(d.a==='igen'&&styr){this.step='sjung';this.nr++;this.live=false;return R()}if(d.a==='oppna'&&styr&&this.step==='youtube')return this.oppna()}
    if(d.a==='nasta'&&this.step==='betyg'&&host)return this.nasta();
    if(d.a==='avsluta'&&host&&(this.step==='val'||this.step==='betyg'))return this.avsluta()}
  phone(p:string){const me=this.api.players().find(x=>x.id===p);if(!me)return null;const v=this.nu,host=p===this.api.host();
    return{k:'karaoke',key:'kar',v:this.step,host,nu:v?{n:v.n,t:v.t,a:v.a,av:this.namnen(v),jag:v.av.includes(p),antal:v.av.length}:null,ko:this.ko.map(x=>({n:x.n,id:x.id,t:x.t,a:x.a,av:this.namnen(x),jag:x.av.includes(p),min:x.av[0]===p})),stj:this.stj[p]||0,snitt:this.step==='betyg'?Math.round(this.snitt*10)/10:0,klapp:this.step==='betyg'?this.klapp:0,live:this.live,fel:this.fel&&this.api.now()-this.felT<12000?this.fel:'',sjungna:this.hist.length}}
  botTick(){return true}
}
const Stj=({v}:any)=><div className="kastj">{[1,2,3,4,5].map(i=><i key={i} className={v>=i-.25?'p':v>=i-.75?'h':''} style={{animationDelay:i*.12+'s'}}>★</i>)}</div>;
const Ko=({g,show,max=5}:any)=>g.ko.length>0&&<div className="kako"><h3>Sedan sjunger</h3>{g.ko.slice(0,max).map((v:Val,i:number)=><div key={v.n}><b>{i+1}</b><span>{v.av.slice(0,3).map(p=><Av key={p} p={nameOf(show,p)||{avatar:'🎤'}}/>)}</span><p><strong>{v.t}</strong><small>{g.namnen(v)}</small></p></div>)}{g.ko.length>max&&<em>och {g.ko.length-max} till</em>}</div>;
export function KaraokeTv({g,show}:any){const v=g.nu;
  if(g.step==='sjung')return <KaraokeFilm key="film" id={v.id} nr={g.nr} hog={!!KARAOKE.find(x=>x[0]===v.id)?.[4]} paus={!!show.paused} onLive={()=>{g.live=true;g.api.refresh()}} onTitel={(t:string)=>{if(v.t==='Egen låt'){v.t=t.slice(0,60);g.api.refresh()}}} onSlut={()=>g.klar()} onStopp={(s:number)=>g.stopp(s)} onFel={()=>g.gickInte()}/>;
  return <div className="kar"><div className="kaljus" aria-hidden><i/><i/><i/></div><div className="kav">
    {g.step==='val'&&<><div className="kamic">🎤</div><h1>Välj en låt på telefonen</h1><p>Hela låtar med text på tv:n. Alla kan lägga till låtar i kön.</p>{gammalApp()&&<p className="kavarn">Den här tv-appen är gammal, och då kan YouTube stoppa låten efter en minut. Ladda ner den nya appen från kvallen.vercel.app.</p>}{g.hist.length>0&&<div className="kahist">{g.hist.slice(-4).reverse().map((h:any,i:number)=><p key={i}><b>{h.s?h.s.toFixed(1).replace('.',',')+' ★':'👏'}</b>{h.t}<small>{h.av.map((p:string)=>g.namn(p)).join(' och ')}</small></p>)}</div>}</>}
    {g.step==='redo'&&<><h2>På scenen</h2><div className="kaav">{v.av.map((p:string)=><Av key={p} p={nameOf(show,p)||{avatar:'🎤'}}/>)}</div><h1>{g.namnen(v)}</h1><div className="kalat"><b>{v.t}</b><span>{v.a}</span></div><p>Ta mikrofonen och tryck på Starta på telefonen</p></>}
    {g.step==='betyg'&&<><h2>{g.namnen(v)}</h2><h1>{v?.t}</h1>{g.snitt>0?<><Stj v={g.snitt}/><b className="kasn">{g.snitt.toFixed(1).replace('.',',')}</b></>:<div className="kamic">👏</div>}{g.klapp>0&&<p>{g.klapp} applåder från publiken</p>}</>}
    {g.step==='youtube'&&<><div className="kamic">📺</div><h1>Låten fortsätter i YouTube-appen</h1><p>Tryck på bakåtknappen när ni är klara, och sedan på Klar på telefonen.</p></>}
    {g.step==='stopp'&&<><div className="kamic">⏸</div><h1>YouTube stoppade låten</h1>{gammalApp()?<p>Det händer i den gamla tv-appen. Ladda ner den nya från kvallen.vercel.app, så spelas hela låten.</p>:<p>Försök igen eller välj en annan låt på telefonen.</p>}</>}
  </div>{g.step!=='sjung'&&<Ko g={g} show={show}/>}</div>}
export const KARAOKEG=[{id:'karaoke',title:'Karaoke',tag:'Hela låtar med text',how:'Välj en låt på telefonen och sjung. Texten visas på tv:n. De andra applåderar och sätter betyg.',cat:'Musik',icon:'🎤',min:1,max:12,mins:30,long:true,ny:true,make:(a:any)=>new Karaoke(a),Tv:KaraokeTv}];
