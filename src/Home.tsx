import React,{useEffect,useState} from 'react';import {castKlar,casta} from './cast';
const STEG:[string,string[]][]=[
['Android TV, Google TV och Chromecast med fjärr',['Bäst är vår tv-app. Ladda ner den med knappen längst ner på den här sidan.','Skicka filen till tv:n med appen Send files to TV och öppna den där.','Går det inte: öppna en webbläsare på tv:n och skriv adressen här ovanför.']],
['Samsung',['Tryck på hemknappen och öppna Internet.','Skriv adressen här ovanför. Tv:n visar spelet direkt.']],
['LG',['Tryck på hemknappen och öppna Webbläsare.','Skriv adressen här ovanför. Tv:n visar spelet direkt.']],
['Fire TV',['Öppna Silk Browser. Den finns gratis i appbutiken.','Skriv adressen här ovanför.']],
['Xbox',['Öppna Microsoft Edge.','Skriv adressen här ovanför.']],
['Dator med HDMI-kabel',['Koppla datorn till tv:n.','Öppna adressen med /tv på slutet och tryck på F11 för helskärm.']],
['Äldre Chromecast eller Apple TV',['Öppna adressen med /tv på slutet på en dator.','Chromecast: välj Casta i menyn i Chrome.','Apple TV: använd skärmdubblering på en Mac.']]];
export function Home(){const[c,s]=useState('');const[hj,setHj]=useState(false);const[kan,setKan]=useState(false);const[fel,setFel]=useState('');useEffect(()=>castKlar(()=>setKan(true)),[]);const go=()=>{if(c.length===4)location.href='/?r='+c.toUpperCase()};const adr=/vercel\.app$/.test(location.host)?'kvallen.vercel.app':location.host;
 const dela=()=>{const u=(adr===location.host?location.origin:'https://'+adr)+'/tv';const n=navigator as any;if(n.share)n.share({title:'Kvällsshowen',url:u}).catch(()=>{});else n.clipboard?.writeText(u).then(()=>setFel('Länken är kopierad')).catch(()=>{})};
 return <div className={'home'+(hj?' lång':'')}><div className="bulbs"/><h1 className="logo">Kvälls<br/>showen</h1><p className="tag">Partyspelen där telefonen är kontrollen och tv:n är scenen.</p><div className="hbtns"><div className="joinrow"><input className="tx" maxLength={4} placeholder="Rumskod" value={c} onChange={e=>s(e.target.value.toUpperCase())} onKeyDown={e=>e.key==='Enter'&&go()}/><button className="big" onClick={go}>Gå med</button></div>
 {kan&&<button className="castb" onClick={()=>{setFel('');casta().then(k=>location.href='/?r='+k).catch(()=>setFel('Tv:n svarade inte. Prova igen.'))}}>📺 Casta till tv:n</button>}{fel&&<p className="note">{fel}</p>}</div>
 <div className="tvh"><button onClick={()=>setHj(!hj)}>{hj?'Stäng':'📺 Få upp spelet på tv:n'}</button>{hj&&<><div className="adr"><small>Skriv det här i tv:ns webbläsare</small><b>{adr}</b><small>Sedan skannar alla koden på tv:n</small></div>{STEG.map(([n,l])=><details key={n}><summary>{n}</summary><ol>{l.map(x=><li key={x}>{x}</li>)}</ol></details>)}<button onClick={dela}>Skicka länken till en annan skärm</button></>}</div>
 <div className="hbtns"><a className="big ghost" href="/tv">Den här skärmen är tv:n</a><a className="apkbtn" href="/app.apk" download="Kvallsshowen.apk">📲 Ladda ner appen till Android TV</a></div></div>}
