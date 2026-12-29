import React,{useEffect,useRef,useState} from 'react';import {snd} from '../audio';
/** Visar ett 3D-spel. Spelet väntar tills scenen är klar, och går 3D inte att starta får man veta det i stället för en svart ruta. */
export function Scen3D({g,ladda,reserv}:{g:any,ladda:()=>Promise<any>,/** Visas när tv:n inte klarar 3D. */reserv?:any}){const c=useRef<HTMLCanvasElement>(null);const[läge,set]=useState<'laddar'|'klar'|'fel'>('laddar');const[om,sätt]=useState(0);
  useEffect(()=>{let liv=true,synlig=false,raf=0,s:any=null,fel=0;const C=c.current!;snd.laddaEff();
    const tapp=(e:any)=>{e.preventDefault();if(liv)setTimeout(()=>{if(liv)sätt(n=>n+1)},600)};
    ladda().then(M=>{if(!liv)return;try{s=new M.default(C,g)}catch(e){console.warn('3D',e);if(!g.redo)g.redo=true;g.utan3d=true;set('fel');return}C.addEventListener('webglcontextlost',tapp);g.scen=s;
      const go=()=>{if(!liv)return;raf=requestAnimationFrame(go);try{s.rita();fel=0}catch(e){if(++fel<3)console.error(e);if(fel>40){liv=false;set('fel')}}if(!synlig){synlig=true;if(!g.redo)g.redo=true;set('klar');g.api.refresh()}};go()}).catch(e=>{console.warn(e);if(!g.redo)g.redo=true;if(liv)set('fel')});
    return()=>{liv=false;cancelAnimationFrame(raf);C.removeEventListener('webglcontextlost',tapp);if(g.scen===s)g.scen=null;try{s?.stäng()}catch(e){console.warn(e)}}},[g,om]);
  return <><canvas key={om} ref={c} className="tre"/>{läge==='laddar'&&<div className="treladd"><i/><b>Bygger världen</b></div>}{läge==='fel'&&(reserv||<div className="treladd"><b>Den här tv:n kan inte visa 3D</b><span>Välj ett annat spel på telefonen.</span></div>)}</>}
