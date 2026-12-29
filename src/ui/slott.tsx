import React,{useEffect,useRef,useState} from 'react';import {buzz} from '../devices';import {KOL,RAD,MTRL,VAPEN,ruta} from '../games/slottdata';
/** Rita slottet med fingret. Det man ritar syns direkt och bekräftas av tv:n strax efter. */
function Bygg({p,send}:any){const paus=p.läge==='paus';const[v,setV]=useState('t');const box=useRef<HTMLDivElement>(null);const nytt=useRef(new Map<number,{v:string,t:number}>());const[,ri]=useState(0);const drag=useRef<Set<number>|null>(null),kö=useRef<number[]>([]),tim=useRef<any>(0);
  const töm=()=>{clearTimeout(tim.current);tim.current=0;if(kö.current.length){send({a:'sätt',v,c:kö.current},true);kö.current=[]}};useEffect(()=>()=>töm(),[]);
  const cell=(e:any)=>{const b=box.current!.getBoundingClientRect();const x=Math.floor((e.clientX-b.left)/b.width*KOL),y=RAD-1-Math.floor((e.clientY-b.top)/b.height*RAD);return x<0||y<0||x>=KOL||y>=RAD?-1:ruta(x,y)};
  const måla=(c:number)=>{if(c<0||drag.current!.has(c))return;drag.current!.add(c);if('KRQb'.includes(v)&&drag.current!.size>1&&v!=='b'){}nytt.current.set(c,{v,t:Date.now()});buzz(6);kö.current.push(c);if(!tim.current)tim.current=setTimeout(töm,70);ri(n=>n+1)};
  useEffect(()=>{const t=setTimeout(()=>ri(n=>n+1),1300);return()=>clearTimeout(t)});
  const nu=Date.now(),fig:Record<number,string>={};for(const k in p.f||{})fig[p.f[k]]=k;
  const vis=(c:number)=>{const n=nytt.current.get(c);if(n){if(nu-n.t<1200&&!'KRQb'.includes(n.v))return n.v;if(nu-n.t>=1200)nytt.current.delete(c)}return fig[c]||p.r[c]};
  const celler=[];for(let y=RAD-1;y>=0;y--)for(let x=0;x<KOL;x++){const c=ruta(x,y),k=vis(c);celler.push(<i key={c} className={'bc b-'+(k==='='?'b':k==='.'?'0':k)+(k==='b'?' b1':k==='='?(p.r[c-1]==='b'?' b2':' b3'):'')}>{k==='K'?'👑':k==='R'||k==='Q'?'🛡️':k==='x'?'🧨':''}</i>)}
  const V=paus?['t','s','i','g','b','a','h','l','m']:['t','s','i','g','b','a','h','l','m','x'];
  return <div className="sbygg" style={{'--c':p.färg} as any}>
    <div className="sbh"><b>{p.lag}</b><span className={p.peng<5?'låg':''}>🪙 {p.peng}<small> av {p.max}</small></span></div><div className="sbar"><i style={{width:`${Math.max(0,p.peng/p.max*100)}%`}}/></div>
    <div className={'srut s'+p.sida} ref={box} onPointerDown={e=>{e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}drag.current=new Set();måla(cell(e))}} onPointerMove={e=>{if(drag.current&&!'KRQ'.includes(v))måla(cell(e))}} onPointerUp={()=>{drag.current=null;töm()}} onPointerCancel={()=>{drag.current=null;töm()}}>{celler}</div>
    <div className="sbmk"><span>{p.sida?'🎯 Motståndaren':'Ert slott'}</span><span>{p.sida?'Ert slott':'Motståndaren 🎯'}</span></div>
    <div className="spal">{V.map(k=><button key={k} className={v===k?'on':''} onClick={()=>{töm();setV(k);buzz(8)}}><i className={'bc b-'+k}>{k==='x'?'🧨':''}</i><b>{MTRL[k].n}</b><small>{MTRL[k].pris} 🪙</small></button>)}
      {!paus&&<><button className={v==='K'?'on':''} onClick={()=>{töm();setV('K')}}><i>👑</i><b>Kungen</b><small>flytta</small></button><button className={v==='R'?'on':''} onClick={()=>{töm();setV('R')}}><i>🛡️</i><b>Riddare 1</b><small>flytta</small></button><button className={v==='Q'?'on':''} onClick={()=>{töm();setV('Q')}}><i>🛡️</i><b>Riddare 2</b><small>flytta</small></button><button className={v==='.'?'on':''} onClick={()=>{töm();setV('.')}}><i>🧽</i><b>Sudda</b><small>gratis</small></button></>}</div>
    {!paus&&<div className="sbkn"><button onClick={()=>{nytt.current.clear();send({a:'slump'})}}>🎲 Nytt slott</button><button onClick={()=>{nytt.current.clear();send({a:'rensa'})}}>Rensa</button></div>}
    <button className={'big'+(p.klar?' ghost':'')} onClick={()=>{töm();send({a:'klar'})}}>{p.klar?(paus?'Väntar på de andra':'Klart! Tryck för att ändra'):'Klart'}</button>
  </div>}
/** Slangbellan: dra bakåt, sikta och släpp. */
function Sikta({p,send,stream}:any){const r=useRef<HTMLDivElement>(null);const[s,set]=useState<any>(null);const st=useRef<any>(null);const start=p.sida?Math.PI-.75:.75;
  useEffect(()=>{const i=setInterval(()=>{if(st.current?.ny){st.current.ny=0;stream({v:+st.current.v.toFixed(3),k:+st.current.k.toFixed(3)})}},55);return()=>clearInterval(i)},[]);
  const räkna=(e:any)=>{const b=r.current!.getBoundingClientRect(),c=st.current;const dx=(e.clientX-c.x)/(b.width*.42),dy=(e.clientY-c.y)/(b.width*.42);const k=Math.min(1,Math.hypot(dx,dy));if(k>.04){c.v=Math.atan2(dy,-dx);c.k=k;const f=Math.min(1,1/Math.max(.001,Math.hypot(dx,dy)));c.px=dx*f;c.py=dy*f}else{c.k=0;c.px=c.py=0}c.ny=1;const steg=Math.floor(k*10);if(steg!==c.steg){c.steg=steg;buzz(5)}set({...c})};
  const v=s?.k?s.v:start,k=s?.k||0;
  return <div className="ssikt" style={{'--c':p.färg} as any}>
    <div className="svap">{p.v.map(([id,n]:any)=><button key={id} className={p.val===id?'on':''} onClick={()=>send({a:'vapen',v:id})}><span>{VAPEN[id].e}</span><b>{VAPEN[id].n}</b><small>{n>50?'∞':n+' kvar'}</small></button>)}</div>
    <p className="sbesk">{VAPEN[p.val]?.d}</p>
    <div className={'spad'+(s?' drar':'')} ref={r} onPointerDown={e=>{e.preventDefault();try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}st.current={x:e.clientX,y:e.clientY,v:start,k:0,px:0,py:0,steg:0,id:e.pointerId};set({...st.current})}} onPointerMove={e=>{if(st.current&&st.current.id===e.pointerId)räkna(e)}} onPointerUp={e=>{const c=st.current;if(!c||c.id!==e.pointerId)return;st.current=null;set(null);if(c.k>.12){buzz([20,30,60]);send({a:'skjut',v:c.v,k:c.k})}else stream({v:start,k:0})}} onPointerCancel={()=>{st.current=null;set(null)}}>
      <div className="sring"/><div className="pil" style={{transform:`rotate(${-v}rad) scaleX(${.35+k*.65})`,opacity:s?1:.35}}/>{s?<div className="gummi" style={{left:`${50+(s.px||0)*42}%`,top:`${50+(s.py||0)*42}%`}}><span>{VAPEN[p.val]?.e}</span></div>:<div className="gummi vila"><span>{VAPEN[p.val]?.e}</span></div>}
      <em>{s?(k>.12?`${Math.round(k*100)} % kraft`:'Dra längre bak'):'Dra bakåt och släpp'}</em></div>
    <div className="svind"><i style={{transform:`scaleX(${p.vind<0?-1:1})`}}>➤</i> Vind {Math.abs(p.vind).toFixed(1).replace('.',',')} {p.vind<0?'åt vänster':'åt höger'}{p.hän==='måne'?' · 🌙 Skjut svagare':''}</div></div>}
function Flyg({p,send,stream}:any){const n=useRef(0);const[t,set]=useState(0);useEffect(()=>{const i=setInterval(()=>{if(n.current){stream({n:n.current});n.current=0}},130);return()=>clearInterval(i)},[]);
  if(p.knapp)return <button className="sextra" onPointerDown={()=>{buzz([30,20,50]);send({a:'extra'})}}>{p.knapp}<small>Tryck i rätt ögonblick</small></button>;
  return <button className={'sblas '+p.hos} style={{'--c':p.färg} as any} onPointerDown={()=>{n.current++;buzz(6);set(x=>x+1)}}><span key={t}>{p.hos==='med'?'📣':'🌬️'}</span><b>{p.hos==='med'?'HEJA!':'BLÅS!'}</b><small>{p.hos==='med'?'Hamra så att skottet flyger längre':'Hamra så att skottet blåser bort'}</small></button>}
export function SlottP(p:any){const{läge}=p;useEffect(()=>{if(läge==='sikta')buzz([60,60,60,60,120])},[läge]);
  if(läge==='bygg'||läge==='paus')return <Bygg p={p} send={p.send}/>;if(läge==='sikta')return <Sikta p={p} send={p.send} stream={p.stream}/>;if(läge==='flyg')return <Flyg p={p} send={p.send} stream={p.stream}/>;
  return <div className="center wt"><div className="waitmark">{p.big||'🏰'}</div><h2>{p.msg}</h2>{p.sub&&<p>{p.sub}</p>}</div>}
