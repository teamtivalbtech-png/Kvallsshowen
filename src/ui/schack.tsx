import React,{useEffect,useRef,useState} from 'react';import {buzz} from '../devices';
// Schackpjäser, brädet på telefonen och lagvalet.
const BAS='M10.500 40h24v-2.600c0-2-1.800-3.400-4-3.400h-16c-2.200 0-4 1.400-4 3.400z';
const P:Record<string,any>={
p:<><path d="M18.300 21h8.400c.300 5 3 8 4.800 13h-18c1.800-5 4.500-8 4.800-13z"/><path d="M16 19.300h13v2.900H16z"/><circle cx="22.5" cy="13.600" r="5.800"/></>,
r:<><path d="M15.500 18.500h14l1.600 15.500H13.900z"/><path d="M11.500 8h5v3.600h3.800V8h4.400v3.600h3.800V8h5v8.200l-3 3.300h-16l-3-3.300z"/></>,
n:<><path d="M14 34c-.300-6.500 7.200-9 8.200-15.200-2 2.200-4.600 2.900-6.500 4.300-1.600 1.200-2.200 3.500-4.200 3.200-2.200-.300-3.900-2.500-3.500-4.500.500-2.300 3.200-4 4.200-6.500.800-2.100 1.500-4.200 3.900-5.700L16.800 5l4.700 3.200C30 8.500 34.700 15.500 34.700 25c0 3.400-.700 6.300-1.300 9z"/><circle className="oga" cx="16.8" cy="14.600" r="1.300"/></>,
b:<><path d="M17.500 28h10l2.300 6H15.200z"/><path d="M22.500 9c5.300 4 8 8.200 8 12.500 0 3.400-2.200 6-4.600 7.500h-6.800c-2.400-1.500-4.600-4.100-4.600-7.500 0-4.300 2.700-8.500 8-12.500z"/><path className="str" d="M25.500 13.500l-4.500 7"/><circle cx="22.5" cy="7" r="2.600"/></>,
q:<><path d="M8.300 14.500l6 9 1-13 4.700 12 2.500-14 2.500 14 4.700-12 1 13 6-9-3.700 15.500 .700 4H11.300l.700-4z"/>{[[8,13],[15.200,9],[22.500,7],[29.800,9],[37,13]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.200"/>)}<path className="str" d="M12.600 29.700h19.800"/></>,
k:<><path className="kors" d="M22.500 3v9M18.800 6.400h7.400"/><path d="M22.500 11.500c3 0 4.300 2.600 3.200 6.300 3.200-4 11.300-3.300 11.300 3 0 5-4.200 7.700-5.300 13.200H13.300C12.200 28.500 8 25.800 8 20.800c0-6.300 8.100-7 11.300-3-1.100-3.700.200-6.300 3.200-6.300z"/><path className="str" d="M22.500 18.500v10.500M13.300 29.700h18.400"/></>};
export const Pjas=React.memo(function Pjas({k}:{k:string}){const w=k<'a';return <svg className={'pjas '+(w?'pjv':'pjs')} viewBox="0 0 45 45" aria-hidden>{P[k.toLowerCase()]}<path d={BAS}/></svg>});
export const NAMN:Record<string,string>={p:'Bonde',n:'Springare',b:'Löpare',r:'Torn',q:'Dam',k:'Kung'};
const fil=(q:number)=>'abcdefgh'[q&7]+(8-(q>>3));
const Folk=({l,tom}:any)=>l.length?<>{l.map((p:any,i:number)=><span key={i}>{p.photo?<img src={p.photo} alt=""/>:<i>{p.a}</i>}{p.n}</span>)}</>:<em>{tom}</em>;
function Lag({sida,lag,redo,vart,tid,niva,dator,varvid,antal,send}:any){
  return <div className="sclag"><h2>Välj sida</h2>
    {(['w','b'] as const).map(s=><button key={s} className={'scsida '+s+(sida===s?' min':'')} onClick={()=>sida!==s&&send({a:'byt'})}><Pjas k={s==='w'?'K':'k'}/><div><b>{s==='w'?'Vit':'Svart'}{sida===s&&<u>Din sida</u>}</b><p><Folk l={lag[s]} tom="🤖 Datorn"/></p></div></button>)}
    <p className="note">{antal>1?'Står alla på samma sida spelar ni tillsammans mot datorn.':'Du spelar mot datorn.'}</p>
    {dator&&<><small>Datorn är</small><div className="seg">{['Lätt','Lagom','Svår'].map((t,i)=><button key={t} className={niva===i+1?'on':''} onClick={()=>send({a:'niva',v:i+1})}>{t}</button>)}</div></>}
    {vart&&<><small>Tid per lag</small><div className="seg">{[[5,'5 min'],[10,'10 min'],[20,'20 min'],[0,'Ingen']].map(([v,t])=><button key={v} className={tid===v?'on':''} onClick={()=>send({a:'tid',v})}>{t}</button>)}</div></>}
    <button className="big" disabled={redo} onClick={()=>send({a:'redo'})}>{redo?`Väntar på de andra (${varvid})`:'Klar'}</button></div>}
export function SchackP(p:any){return p.v==='lag'?<Lag {...p}/>:<Brade {...p}/>}
function Brade({b,sida,jag,min,drag,ply,senast,schack,vem,forslag,kanPass,ensam,erbj,mittErbj,kanRemi,send}:any){
  const[sel,setSel]=useState(-1);const[pro,setPro]=useState<any>(null);const[lok,setLok]=useState<any>(null);const[meny,setMeny]=useState(0);const[dr,setDr]=useState<any>(null);const box=useRef<HTMLDivElement>(null);const ny=useRef(false);
  useEffect(()=>{setSel(-1);setPro(null);setLok(null);setDr(null);setMeny(0);if(jag&&ply)buzz([30,50,30])},[ply,jag]);
  useEffect(()=>{if(!lok)return;const t=setTimeout(()=>setLok(null),3000);return()=>clearTimeout(t)},[lok]);
  const vand=sida==='b',B:string[]=[...(lok?lok.b:b)];const bas=min&&!lok;const mal=sel>=0&&bas?drag.filter((d:any)=>d[0]===sel).map((d:any)=>d[1]):[];
  const egen=(q:number)=>q>=0&&B[q]!=='.'&&(B[q]<'a')===(sida==='w');
  const kor=(f:number,t:number,pp?:string)=>{if(B[f].toLowerCase()==='p'&&(t<8||t>55)&&!pp&&jag){setPro({f,t});return}setSel(-1);setPro(null);
    if(jag){const n=[...B];n[t]=pp?(sida==='w'?pp.toUpperCase():pp):n[f];n[f]='.';setLok({b:n});send({a:'drag',f,t,p:pp,m:ply})}else send({a:'foresla',f,t,m:ply})};
  const ruta=(e:any)=>{const r=box.current!.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)/r.width*8),y=Math.floor((e.clientY-r.top)/r.height*8);if(x<0||y<0||x>7||y>7)return-1;const q=y*8+x;return vand?63-q:q};
  const ner=(e:any)=>{if(!bas||pro)return;const q=ruta(e);if(q<0)return;if(mal.includes(q)){kor(sel,q);return}if(egen(q)){ny.current=q!==sel;setSel(q);setDr({q,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,m:false});try{box.current!.setPointerCapture(e.pointerId)}catch{}}else setSel(-1)};
  const flytta=(e:any)=>{if(!dr)return;const m=dr.m||Math.hypot(e.clientX-dr.x0,e.clientY-dr.y0)>9;setDr({...dr,x:e.clientX,y:e.clientY,m})};
  const upp=(e:any)=>{if(!dr)return;const d=dr,q=ruta(e);setDr(null);if(d.m){if(mal.includes(q))kor(d.q,q)}else if(!ny.current)setSel(-1)};
  const xy=(q:number)=>{const i=vand?63-q:q;return[(i&7)+.5,(i>>3)+.5]};const over=dr?.m&&box.current?box.current.getBoundingClientRect():null;
  return <div className={'scp'+(jag?' tur':'')}>
    <div className="scst"><b>{jag?'Din tur att dra':min?`${vem} drar`:`${vem} tänker`}</b><span>{jag?(schack>=0?'Du står i schack':ensam?'':'Laget kan föreslå drag'):min?'Tryck på en pjäs och föreslå ett drag':sida==='w'?'Du spelar vit':'Du spelar svart'}</span></div>
    <div className="scb" ref={box} onPointerDown={ner} onPointerMove={flytta} onPointerUp={upp} onPointerCancel={()=>setDr(null)}>
      {Array.from({length:64},(_,i)=>{const q=vand?63-i:i,c=B[q];return <i key={q} className={(((q>>3)+q)&1?'m':'l')+(q===sel?' sel':'')+(senast&&!lok&&(q===senast[0]||q===senast[1])?' sen':'')+(q===schack&&!lok?' sch':'')+(mal.includes(q)?c==='.'?' mal':' slag':'')}>{c!=='.'&&<span style={dr?.m&&dr.q===q&&over?{transform:`translate(${(dr.x-over.left)-(((i&7)+.5)*over.width/8)}px,${(dr.y-over.top)-(((i>>3)+.5)*over.width/8)-22}px) scale(1.5)`,position:'relative',zIndex:9}:undefined}><Pjas k={c}/></span>}{i%8===0&&<s>{8-(q>>3)}</s>}{i>55&&<u>{'abcdefgh'[q&7]}</u>}</i>})}
      {forslag?.length>0&&!lok&&<svg className="scpil" viewBox="0 0 8 8">{forslag.map((f:any)=>{const[x1,y1]=xy(f.f),[x2,y2]=xy(f.t),l=Math.hypot(x2-x1,y2-y1)||1,ux=(x2-x1)/l,uy=(y2-y1)/l,ex=x2-ux*.32,ey=y2-uy*.32;return <g key={f.id} style={{color:f.c}}><line x1={x1} y1={y1} x2={ex} y2={ey}/><path d={`M${x2-ux*.08} ${y2-uy*.08}L${ex-uy*.24} ${ey+ux*.24}L${ex+uy*.24} ${ey-ux*.24}z`}/></g>})}</svg>}
      {pro&&<div className="scpro" onPointerDown={e=>{e.stopPropagation();if(!(e.target as HTMLElement).closest("button")){setPro(null);setSel(-1)}}}><h3>Byt bonden mot</h3><div>{'qrbn'.split('').map(k=><button key={k} onClick={()=>kor(pro.f,pro.t,k)}><Pjas k={sida==='w'?k.toUpperCase():k}/>{NAMN[k]}</button>)}</div></div>}
    </div>
    {forslag?.length>0&&<div className="scfo">{forslag.map((f:any)=><button key={f.id} disabled={!jag||!!lok} style={{'--c':f.c} as any} onClick={()=>kor(f.f,f.t)}><i>{f.a}</i>{f.n}: {fil(f.f)} till {fil(f.t)}{jag&&<b>Spela</b>}</button>)}</div>}
    {erbj&&<div className="scer"><b>Motståndarna erbjuder remi</b><div><button className="big" onClick={()=>send({a:'remija'})}>Ja, oavgjort</button><button className="big ghost" onClick={()=>send({a:'reminej'})}>Nej</button></div></div>}
    {!erbj&&(jag?<div className="scme">{meny===1?<><span>Vill du ge upp partiet?</span><button onClick={()=>send({a:'ge'})}>Ja, ge upp</button><button onClick={()=>setMeny(0)}>Nej</button></>:<>{kanPass&&<button onClick={()=>send({a:'pass'})}>Låt nästa dra</button>}{kanRemi&&<button onClick={()=>send({a:'remi'})}>Erbjud remi</button>}<button onClick={()=>setMeny(1)}>Ge upp</button></>}</div>:mittErbj?<p className="klg">Ni har erbjudit remi.</p>:null)}
  </div>}
