import React,{useEffect,useRef,useState} from 'react';import {buzz} from '../devices';
// Kategorierna i Hitster Bingos expertläge, och telefonens bricka.
export type Kat=0|1|2|3|4;
export const KAT=[{n:'Låtnamn',i:'🎵',c:'#ff6b6b',f:'Vad heter låten?',p:'Skriv låtens namn'},{n:'Exakt årtal',i:'🎯',c:'#ffc23d',f:'Exakt vilket år kom låten?',p:'Skriv året'},{n:'Artist',i:'🎤',c:'#4fc8f5',f:'Vem är artisten?',p:'Skriv artist eller grupp'},{n:'Årtionde',i:'📻',c:'#9bdc45',f:'Vilket årtionde kom låten?',p:''},{n:'Årtal ±3',i:'📅',c:'#c58bff',f:'Vilket år? Högst tre års fel',p:'Skriv året'}];
/** Var varje kategori börjar på hjulet, i grader. */
export const SEGMENT=[0,72,144,216,288];
export const RADER:number[][]=[...[0,1,2,3,4].map(r=>[0,1,2,3,4].map(c=>r*5+c)),...[0,1,2,3,4].map(c=>[0,1,2,3,4].map(r=>r*5+c)),[0,6,12,18,24],[4,8,12,16,20]];
export const linjer=(x:boolean[])=>RADER.filter(r=>r.every(i=>x[i]));
export function HBingoP(p:any){const{b,x,ny,kat,steg,send}=p,K=KAT[kat],val=useRef<any>(null);const fria:number[]=p.fria||[];const rad=new Set(linjer(x).flat());
  useEffect(()=>{if(steg==='facit'){(document.activeElement as HTMLElement)?.blur?.();if(p.ok)buzz([40,40,40])}},[steg,p.ok]);
  const skriver=steg==='lyssna'&&!p.laddar&&!p.ute&&!p.klar;
  return <div className={'hbp'+(skriver?' hbskr':'')} style={{'--k':steg==='snurr'?'#ffc23d':K.c} as any}>
    <div className="hbtop" ref={val}>{steg==='slut'?<><h2>{p.vann?'Bingo! Du vann':`${p.vem} fick bingo`}</h2></>
      :steg==='snurr'?p.min?<button className="big hbsnurr" onClick={()=>send({a:'snurra'})}>Snurra discokulan</button>:<><h2>{p.snurrar?'Kulan snurrar':`${p.vem} ska snurra`}</h2><p>{p.ute?'Utslag pågår. Du är med och lyssnar.':'Titta på tv:n'}</p></>
      :steg==='lyssna'?p.laddar?<><Kategori K={K}/><p>Låten startar strax</p></>:p.ute?<><Kategori K={K}/><p>Utslag pågår mellan andra spelare</p></>:p.klar?<><Kategori K={K}/><p className="hbsv">Ditt svar: <b>{kat===3?`${p.svar}-talet`:p.svar}</b></p><button className="mini" onClick={()=>send({a:'andra'})}>Ändra svaret</button></>:<Svar key={p.r} kat={kat} K={K} start={p.svar} lag={p.lag} send={send}/>
      :<Facit p={p} K={K} kat={kat} send={send}/>}</div>
    <div className={'hbkort'+(fria.length?' hbvalj':'')}>{b.map((k:Kat,i:number)=>{const f=fria.includes(i);return <button key={i} disabled={!f} aria-label={`${KAT[k].n}${x[i]?', kryssad':''}`} className={(x[i]?'hbx':'')+(f?' hbfri':'')+(i===ny?' hbny':'')+(rad.has(i)?' hbrad':'')} style={{background:KAT[k].c}} onClick={()=>send({a:'ruta',i})}><span>{KAT[k].i}</span></button>})}</div>
    <div className="hbforkl">{KAT.map(k=><span key={k.n}><i style={{background:k.c}}/>{k.n}</span>)}</div></div>}
const Kategori=({K}:any)=><div className="hbkatp"><i>{K.i}</i><b>{K.n}</b></div>;
function Svar({kat,K,start,lag,send}:any){const[v,set]=useState(start||'');const egen=useRef(false),t=useRef<any>(0);
  // I lag ser alla samma svar tills man själv börjar skriva.
  useEffect(()=>{if(lag&&!egen.current)set(start||'')},[start]);useEffect(()=>()=>clearTimeout(t.current),[]);
  const andra=(s:string)=>{egen.current=true;set(s);clearTimeout(t.current);t.current=setTimeout(()=>send({a:'skriv',v:s},true),250)};const klar=(s=v)=>{clearTimeout(t.current);if(String(s).trim())send({a:'svar',v:s})};
  if(kat===3)return <><Kategori K={K}/><div className="hbdec">{[1950,1960,1970,1980,1990,2000,2010,2020].map(d=><button key={d} onClick={()=>klar(String(d))}>{d}</button>)}</div></>;
  const ar=kat===1||kat===4;return <form className="hbform" onSubmit={e=>{e.preventDefault();klar()}}><Kategori K={K}/><p>{K.f}</p><div><input className="tx" autoFocus value={v} placeholder={K.p} inputMode={ar?'numeric':'text'} maxLength={ar?4:80} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} enterKeyHint="done" onChange={e=>andra(ar?e.target.value.replace(/\D/g,''):e.target.value)}/><button className="big" disabled={ar?!/^(19|20)\d\d$/.test(v):!v.trim()}>Klar</button></div></form>}
function Facit({p,K,kat,send}:any){return <><p className="hblatp"><b>{p.lat?.t}</b> med {p.lat?.a}, {p.lat?.y}</p>
  {p.rosta?.length?<div className="hbrost"><p>{p.rosta[0].n} skrev ”{p.rosta[0].s}”. Räknas det?</p><div><button className="big" onClick={()=>send({a:'rost',e:p.rosta[0].id,v:true})}>Ja</button><button className="big ghost" onClick={()=>send({a:'rost',e:p.rosta[0].id,v:false})}>Nej</button></div></div>
  :p.fria.length?<h2 className="good">Rätt! Kryssa en ruta: {K.n.toLowerCase()}</h2>
  :p.ute?<h2>Utslaget fortsätter</h2>
  :p.ok?<h2 className="good">{p.ny>=0?'Rätt och kryssat!':'Rätt, men du har inga sådana rutor kvar'}</h2>
  :p.prov===1?<h2>De andra röstar om ditt svar</h2>
  :<><h2 className="bad">{p.svar?p.prov===2?'De andra sa nej':'Fel svar':'Du svarade inte'}</h2>{p.svar&&!p.prova&&p.prov!==2&&<p>Du svarade {kat===3?`${p.svar}-talet`:p.svar}</p>}{p.prova&&<button className="mini" onClick={()=>send({a:'prova'})}>Nästan rätt? Låt de andra avgöra</button>}</>}
  {p.nasta&&!p.rosta?.length&&!p.fria.length&&<button className="big hbnasta" onClick={()=>send({a:'nasta'})}>Nästa låt</button>}</>}
