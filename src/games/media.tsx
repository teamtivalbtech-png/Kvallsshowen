import React,{useEffect,useRef} from 'react';import {onBg,isBg} from '../bg';import {GeoReveal} from '../ui/map';import {RB,shuffle,Stage,Answered,Opts,pts,nameOf} from './base';import geo from '../content/geo.json';import {REELS,EMOJI} from '../content/reel';import {SONGS} from '../content/more';import credits from '../content/imageCredits.json';import {playSong,stopSong,resumeSong} from './songs';import {hostState} from '../host';import {snd} from '../audio';import {level} from '../lite';
const near=(s:any,o:any)=>Math.abs(o.y-s.y)<9;
export const fourTitles=(s:any,n=4)=>{const same=shuffle(SONGS.filter(x=>x.t!==s.t&&near(s,x))).map(x=>x.t);return shuffle([s.t,...[...new Set([...same,...shuffle(SONGS).map(x=>x.t)])].filter(t=>t!==s.t).slice(0,n-1)])};
export const fourArtists=(s:any,n=4)=>{const near2=shuffle(SONGS.filter(x=>x.a!==s.a&&near(s,x))).map(x=>x.a);return shuffle([s.a,...[...new Set([...near2,...shuffle(SONGS).map(x=>x.a)])].filter(a=>a!==s.a).slice(0,n-1)])};
export const Vis=({ok}:any)=><div className={'eq '+(ok===false?'mute':'')}>{Array.from({length:18},(_, i)=><i key={i} style={{animationDelay:-i*.17+'s'}}/>)}{ok===false&&<p>Ljudet nådde inte fram. Svara ändå eller hoppa vidare.</p>}</div>;
class Song extends RB{qms=22000;revealMs=6000;mood='';audio:any=null;part=0;p2=[]as any[];
 setup(){this.items=this.api.used('song',this.api.n(8),SONGS.length).map((i:number)=>({...SONGS[i],ts:null}));}
 begin(){const s=this.cur;s.ts=fourTitles(s,6);s.as=fourArtists(s,6);this.part=0;this.audio=null;playSong(s).then(ok=>{this.audio=ok;this.api.refresh()})}
 start(){this.setup();this.nextRound()}
 ask(p:string){const s=this.cur,a=this.ans[p];if(!a?.t2&&a?.title==null)return{k:'choice',key:'t'+this.idx,prompt:'Vilken låt?',grid:1,opts:s.ts.map((o:string)=>({id:o,label:o}))};return{k:'choice',key:'a'+this.idx,prompt:'Vilken artist?',grid:1,opts:s.as.map((o:string)=>({id:o,label:o})),sel:a.artist}}
 onInput(p:string,d:any){if(this.phase!=='q')return;const a=this.ans[p]||(this.ans[p]={t:this.api.now()-this.t0,v:null,title:null,artist:null});if(a.title==null)a.title=d.a;else if(a.artist==null)a.artist=d.a;a.done=a.title!=null&&a.artist!=null;this.api.sfx('tick');if(this.answerers().every(x=>this.ans[x.id]?.done))this.close();this.api.refresh()}
 sel(){return null}
 score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(!a)return;let s=0;if(a.title===this.cur.t)s+=pts(a.t,this.qms,700);if(a.artist===this.cur.a)s+=500;this.api.award(p.id,s);a.s=s})}
 close(){super.close()}
 result(p:string){return{k:'wait',msg:`+${this.ans[p]?.s||0}`,big:'🎵',sub:`${this.cur.t} · ${this.cur.a}`,key:'r'+this.idx}}
 nextRound(){stopSongLater(this);super.nextRound()}}
function stopSongLater(g:any){stopSong()}
export const Reveal=({s})=> <div className="songrev"><b>{s.t}</b><span>{s.a} · {s.y}</span></div>;
const SongTv=({g,show}:any)=>{const s=g.cur;return <Stage kicker={`Låtkampen ${g.idx+1}/${g.items.length}`} title={g.phase==='q'?'Vilken låt är det?':''}>{g.phase==='q'?<Vis ok={g.audio}/>:<Reveal s={s}/>}<Answered g={g} show={show}/></Stage>};
class Year extends RB{qms=22000;revealMs=6500;mood='';setup(){this.items=this.api.used('song',this.api.n(8),SONGS.length).map((i:number)=>SONGS[i])}
 audio:any=null;begin(){this.audio=null;playSong(this.cur).then(ok=>{this.audio=ok;this.api.refresh()})}start(){this.setup();this.nextRound()}
 ask(p:string){return{k:'slider',prompt:`${this.cur.t} · ${this.cur.a}`,min:1960,max:2026,step:1,unit:'',val:1995,sel:this.sel(p)}}
 score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(!a)return;const d=Math.abs(a.v-this.cur.y);const s=d===0?1000:d<=1?700:d<=3?450:d<=6?200:0;this.api.award(p.id,s);a.s=s;a.d=d})}
 result(p:string){return{k:'wait',msg:`+${this.ans[p]?.s||0}`,big:'📅',sub:`Rätt år: ${this.cur.y}`,key:'r'+this.idx}}
 nextRound(){stopSong();super.nextRound()}}
const YearTv=({g,show}:any)=><Stage kicker={`Årtalet ${g.idx+1}/${g.items.length}`} title={g.phase==='q'?'Vilket år kom låten?':g.cur.y}>{g.phase==='q'?<><Vis ok={g.audio}/><h2 className="sub">{g.cur.t}</h2><p className="lead">{g.cur.a}</p></>:<Reveal s={g.cur}/>}<Answered g={g} show={show}/></Stage>;
class Intro extends RB{qms=30000;revealMs=5500;mood='';locked:Record<string,1>={};by:string|null=null;opts:string[]=[];buzz:any[]=[];audio:any=null;
 setup(){this.items=this.api.used('song',this.api.n(8),SONGS.length).map((i:number)=>SONGS[i])}start(){this.setup();this.nextRound()}
 begin(){this.locked={};this.by=null;this.buzz=[];this.opts=fourTitles(this.cur,6);this.audio=null;playSong(this.cur).then(o=>{this.audio=o;this.api.refresh()})}
 onInput(p:string,d:any){if(this.phase!=='q')return;if(d.a==='buzz'){if(this.by||this.locked[p])return;this.buzz.push({p,t:d.t||Date.now()});if(this.buzz.length===1)this.api.after(180,()=>this.grant())}else if(p===this.by){if(d.a===this.cur.t){this.api.award(p,1000);this.api.sfx('correct');this.close()}else{this.api.award(p,-300);this.api.sfx('wrong');this.locked[p]=1;this.by=null;this.buzz=[];resumeSong();if(this.api.online().every(x=>this.locked[x.id]))this.close()}}this.api.refresh()}
 grant(){if(this.phase!=='q'||this.by||!this.buzz.length)return;this.by=this.buzz.sort((a,b)=>a.t-b.t)[0].p;stopSong();this.api.sfx('buzz')}
 score(){}ask(p:string){if(this.by===p)return{k:'choice',key:'c'+this.idx,prompt:'Du summade! Vilken låt?',grid:1,opts:this.opts.map(o=>({id:o,label:o}))};return{k:'buzzer',key:'z'+this.idx,off:!!this.by||!!this.locked[p],label:this.locked[p]?'Låst':this.by?'Väntar':'SUMMER'}}
 result(){return{k:'wait',msg:this.cur.t,sub:this.cur.a,big:'🔔',key:'r'+this.idx}}nextRound(){stopSong();super.nextRound()}}
const IntroTv=({g,show}:any)=>{const b=g.by&&nameOf(show,g.by);return <Stage kicker={`Introduellen ${g.idx+1}/${g.items.length}`} title={g.phase==='reveal'?'':b?`${b.avatar} ${b.name} summade!`:'Tryck först när du känner igen låten'}>{g.phase==='q'&&(b?<p className="lead">Svarar på telefonen…</p>:<Vis ok={g.audio}/>)}{g.phase==='reveal'&&<><Reveal s={g.cur}/><Answered g={g} show={show}/></>}</Stage>};
class MK extends RB{qms=18000;revealMs=5000;mood='';part=0;audio:any=null;
 setup(){this.items=this.api.used('song',this.api.n(6),SONGS.length).flatMap((i:number)=>[0,1,2].map(k=>({...SONGS[i],k})))}start(){this.setup();this.nextRound()}
 begin(){const s=this.cur;this.audio=this.audio;s.o=s.k===0?fourArtists(s):s.k===1?fourTitles(s):shuffle([s.y,s.y-4+(Math.random()*3|0),s.y+3,s.y-9]).map(String);if(s.k===0){this.audio=null;playSong(s).then(o=>{this.audio=o;this.api.refresh()})}}
 get right(){const s=this.cur;return s.k===0?s.a:s.k===1?s.t:String(s.y)}
 ask(p:string){return{k:'choice',prompt:['Artist?','Låt?','År?'][this.cur.k],opts:this.cur.o.map((o:string)=>({id:o,label:o})),sel:this.sel(p)}}
 score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(a?.v===this.right)this.api.award(p.id,pts(a.t,this.qms,600))});if(this.cur.k===2)stopSong()}
 result(p:string){const ok=this.ans[p]?.v===this.right;return{k:'wait',msg:ok?'Rätt!':this.ans[p]?'Fel':'Inget svar',big:ok?'✅':'❌',sub:this.right,key:'r'+this.idx}}}
const MKTv=({g,show}:any)=>{const s=g.cur;return <Stage kicker={`Musikkampen · låt ${Math.floor(g.idx/3)+1}/${g.items.length/3}`} title={['Vem är artisten?','Vad heter låten?','Vilket år?'][s.k]}>{g.phase==='q'&&<Vis ok={g.audio}/>}<Opts g={g} list={s.o} right={g.phase==='reveal'?g.right:null}/><Answered g={g} show={show}/></Stage>};
class Zoom extends RB{qms=24000;revealMs=5000;setup(){const c=credits as any[];this.items=this.api.used('img',this.api.n(8),c.length).map((i:number)=>c[i]);}
 o:string[]=[];begin(){const c=credits as any[];this.o=shuffle([this.cur.name,...shuffle(c.filter(x=>x.name!==this.cur.name)).slice(0,3).map(x=>x.name)])}
 ask(p:string){return{k:'choice',prompt:'Vad är det?',opts:this.o.map(o=>({id:o,label:o})),sel:this.sel(p)}}
 score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(a?.v===this.cur.name)this.api.award(p.id,pts(a.t,this.qms))})}
 result(p:string){const ok=this.ans[p]?.v===this.cur.name;return{k:'wait',msg:ok?'Rätt!':this.ans[p]?'Fel':'Inget svar',sub:this.cur.name,big:ok?'🔍':'😵',key:'r'+this.idx}}}
const ZoomTv=({g,show}:any)=>{const im=g.cur;const ox=im?((im.file.charCodeAt(1)*37)%60+20):50;return <div className="zoom"><div className="zw"><img key={im.file} src={'/img/'+im.file} alt="" className={g.phase==='q'?'zin':'zout'} style={{transformOrigin:`${ox}% ${100-ox}%`,animationDuration:g.qms+'ms'}}/>{g.phase==='reveal'&&<div className="cap">{im.name}<small>{im.author} · {im.license}</small></div>}</div><div className="zs"><div className="kick">Zooma ut {g.idx+1}/{g.items.length}</div><Opts g={g} list={g.o} right={g.phase==='reveal'?im.name:null}/><Answered g={g} show={show}/></div></div>};
// Kända klipp spelas från YouTube, fryser vid "stop" och fortsätter efter svaren. Finjustera tiderna här.
const CLIPS=[
 {id:'93hq0YU3Gqk',t:'Pandaungen',start:0,stop:8,after:8,a:'Ungen nyser så högt att mamman hoppar till',w:['Mamman knuffar ner ungen','Ungen ramlar av stenen','Mamman ger ungen bambu']},
 {id:'0Bmhjf0rKe8',t:'Kattungen som kittlas',start:0,stop:3,after:8,a:'Den sträcker upp tassarna som vid ett rån',w:['Den biter i fingret','Den springer iväg','Den somnar direkt']},
 {id:'4hpEnLtqUDg',t:'Soldaten som dansar ensam',start:4,stop:13,after:10,a:'Plötsligt dansar alla helt vilt',w:['Befälet kommer in och stoppar allt','Alla går och lägger sig','Han ramlar och slår sig']},
 {id:'NbdNP0TYlbg',t:'Hunden i parken',start:0,stop:3,after:10,a:'Hunden jagar en hel hjorthjord och ägaren skriker förtvivlat',w:['Hunden lägger sig snällt','Hjortarna jagar hunden','Hunden hoppar i en damm']},
 {id:'Cqd1Gvq-RBY',t:'Killen framför webbkameran',start:0,stop:2,after:8,a:'Han mimar och dansar vilt på stolen',w:['Han somnar','Hans mamma kommer in','Datorn kraschar']},
 {id:'_OBlgSz8sSM',t:'Charlie bit my finger',start:2,stop:11,after:9,a:'Charlie biter brodern hårt i fingret',w:['Bebisen börjar sjunga','Pappan tar över kameran','Brodern tappar bebisen']},
 {id:'txqiwrbYGrs',t:'David efter tandläkaren',start:9,stop:18,after:10,a:'David undrar om det här är på riktigt',w:['Han somnar direkt','Han hoppar ur bilen','Han börjar gråta av skratt']},
 {id:'OQSNhk5ICTI',t:'Double Rainbow',start:7,stop:16,after:9,a:'Han blir helt överväldigad av lycka',w:['Han börjar bygga ett tält','En björn dyker upp','Han lägger av att filma']},
 {id:'dQw4w9WgXcQ',t:'Klippet alla blivit lurade av',start:6,stop:14,after:8,a:'Rick sjunger att han aldrig ska ge dig upp',w:['Han tar av sig rocken','Han ramlar','Polisen kommer']},
 {id:'jxzD_XU6N74',t:'Ola vid stugan i Hälsingland',start:0,stop:6,after:9,a:'En björn rusar fram ur buskarna',w:['Han hittar en älg','Grannen kommer och skäller','Han ramlar i bäcken']},
 {id:'gRrqzIYS-44',t:'Kaj badar',start:0,stop:6,after:9,a:'Kaj simmar ur bild och Eva ropar efter honom',w:['Kaj dyker och kommer aldrig upp','Eva ramlar i sjön','En båt kör förbi']},
 {id:'ZIbLMBodWfw',t:'Peter Forsberg, OS-finalen 1994',start:0,stop:4,after:9,a:'Han fintar med ena handen och sätter pucken',w:['Han skjuter över målet','Målvakten räddar','Han tappar pucken']},
 {id:'RM_5tJncHww',t:'Zlatan mot England 2012',start:0,stop:5,after:9,a:'Han cykelsparkar in bollen från 30 meter',w:['Han nickar i ledstången','Målvakten plockar enkelt bollen','Domaren blåser av']},
 {id:'J---aiyznGQ',t:'Keyboard Cat',start:0,stop:3,after:7,a:'Katten börjar spela keyboard',w:['Katten somnar','Katten hoppar ner','Ägaren tar katten']},
];
let ytLoad:Promise<void>|null=null;
/** Hämtar YouTubes spelare. Gick det inte, eller tar det för lång tid, görs ett nytt försök, för annars väntar alla videospel i onödan. */
const yt=()=>ytLoad||=new Promise(ok=>{let n=0;(window as any).onYouTubeIframeAPIReady=()=>{n=-1;ok()};const hämta=()=>{if(n<0)return;n++;const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api'+(n>1?'?f='+n:'');let gjort=false;const igen=()=>{if(gjort||n<0)return;gjort=true;s.remove();if((window as any).YT?.Player)return ok();if(n<8)setTimeout(hämta,Math.min(8000,1000*n));else{ytLoad=null}};s.onerror=igen;setTimeout(igen,7000);document.head.appendChild(s)};hämta()});
export class Next extends RB{qms=120000;get pr(){return 'Vad händer sen?'}kick='Vad händer sen?';revealMs=9000;o:string[]=[];ready=false;fallback=false;
 setup(){this.items=this.api.used('clip',this.api.n(4),CLIPS.length).map((i:number)=>CLIPS[i])}
 begin(){const c=this.cur;if(c.id&&!c.adj){c.adj=1;let o=0;try{o=Math.max(-9,Math.min(9,+(localStorage.getItem('ks-clip-'+c.id)||0)||0))}catch{};c.stop=Math.max(2,c.stop+o);c.start=Math.max(0,c.stop-10)}this.ready=false;this.fallback=false;this.revealMs=(c.after+1)*1000+(c.id&&!c.bak?5000:0);this.o=shuffle([c.a,...c.w]);const i=this.idx;this.api.after(Math.max(9000,(c.stop-c.start)*1000+7000)+(c.id?17000:0),()=>{if(this.idx===i&&!this.ready){this.fallback=true;this.open()}})}
 open(){if(this.ready)return;this.ready=true;this.t0=this.api.now();this.api.countdown(12000,()=>this.close());this.api.refresh()}
 onInput(p:string,d:any){if(this.phase==='reveal'&&(d.a==='tidigare'||d.a==='senare')&&this.cur.id){if(p!==this.api.host()||this.cur.tuned)return;this.cur.tuned=1;const k='ks-clip-'+this.cur.id;try{const o=Math.max(-9,Math.min(9,(+(localStorage.getItem(k)||0)||0)+(d.a==='tidigare'?-3:3)));localStorage.setItem(k,String(o))}catch{};this.api.sfx('tick');this.api.refresh();return}if(this.ready)super.onInput(p,d)}
 ask(p:string){return this.ready?{k:'choice',prompt:this.pr,opts:this.o.map(o=>({id:o,label:o})),sel:this.sel(p)}:{k:'wait',msg:'Titta på tv:n',sub:'Klippet stannar snart',big:'📺',key:'v'+this.idx}}
 score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(a?.v===this.cur.a)this.api.award(p.id,pts(a.t,12000))})}
 result(p:string){const m=this.ans[p]?.v===this.cur.a?'Rätt!':this.ans[p]?'Fel':'Inget svar';return this.cur.id&&!this.cur.emoji&&p===this.api.host()&&!this.cur.tuned?{k:'actions',key:'r'+this.idx,title:m,body:`${this.cur.a}. Pausade klippet för sent eller tidigt?`,btns:[{id:'tidigare',label:'Pausa 3 s tidigare'},{id:'senare',label:'Pausa 3 s senare'}]}:{k:'wait',msg:m,sub:this.cur.a,key:'r'+this.idx}}}
const Y:any={p:null,box:null,sound:false,cb:null};
class Reel extends Next{spare:any[]=[];kick='Klippkampen';get pr(){return this.cur.t}
 item(r:any){const s=r.s??22;return{id:r.id,start:s,stop:s+10,after:3,bak:1,t:'Vilken film eller serie?',a:r.a,w:shuffle(r.w).slice(0,5)}}
 // Går ett klipp inte att spela tas ett reservklipp i stället.
 badClip(){const r=this.spare.shift();if(!r)return false;this.items[this.idx]=this.item(r);this.items[this.idx+1]={text:1,t:r.fq,a:r.fa,w:r.fw};this.begin();this.api.refresh();return true}
 setup(){const seen=new Set();const m=this.api.n(3);const all=this.api.used('reel',m+4,REELS.length).map((i:number)=>REELS[i]).filter((r:any)=>!seen.has(r.a)&&seen.add(r.a));const rs=all.slice(0,m);this.spare=all.slice(m);const es=this.api.used('emoji',m+1,EMOJI.length).map((i:number)=>EMOJI[i]);const it:any[]=[];rs.forEach((r:any,i:number)=>{it.push(this.item(r));it.push({text:1,t:r.fq,a:r.fa,w:r.fw});if(es[i])it.push({emoji:es[i].emoji,t:'Gissa från emojis',a:es[i].a,w:es[i].w})});this.items=it}
 begin(){const c=this.cur;this.qms=c.id?120000:20000;if(c.id)return super.begin();this.fallback=false;this.ready=false;this.revealMs=4500;this.o=shuffle([c.a,...c.w]);this.open()}}
// Bara en spelare får finnas. Skapades två samtidigt kunde filmen gå i den ena medan tv:n visade den andra, med YouTubes play-knapp.
let ytP:Promise<any>|null=null;function ytPlayer(){return ytP||=new Promise<any>(ok=>{Y.box=document.createElement('div');Y.box.className='ytbox';const d=document.createElement('div');Y.box.appendChild(d);const cv=document.createElement('div');cv.className='ytcover';cv.innerHTML='<i></i>';Y.box.appendChild(cv);const pr=document.createElement('div');pr.className='ytprick';pr.innerHTML='<i></i>';Y.box.appendChild(pr);(document.querySelector('.tv')||document.body).appendChild(Y.box);const P=new ((window as any).YT.Player)(d,{width:'100%',height:'100%',host:'https://www.youtube-nocookie.com',playerVars:{autoplay:0,controls:0,rel:0,modestbranding:1,playsinline:1,iv_load_policy:3,disablekb:1,fs:0,origin:location.origin},events:{onReady:(e:any)=>{Y.p=e.target;ok(Y.p)},onStateChange:(e:any)=>{hände(e.data);if(e.data===1&&isBg()){try{e.target.pauseVideo()}catch{}bgY=true}Y.cb?.(e.data)},onError:(e:any)=>Y.err?.(e?.data)}});try{P.getIframe?.().setAttribute('allow','autoplay; encrypted-media; picture-in-picture')}catch{}})}
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
const V:any={el:null,on:false};
// Körs i tv:ns startklick. Då får spelaren rätt att spela med ljud resten av kvällen.
/** Lägger YouTube-rutan osynligt över startknappen, så att klicket landar inne i spelaren och ger den rätt att spela ljud. */
export function armGate(el:HTMLElement,pass:()=>void){let done=false,live=true;const off=()=>{window.removeEventListener('blur',blur)};const fin=()=>{if(done||!live)return;done=true;off();pass()};const blur=()=>{setTimeout(()=>{if(document.activeElement?.tagName==='IFRAME')fin()},0)};window.addEventListener('blur',blur);
 yt().then(ytPlayer).then((p:any)=>{if(!live||done)return;const r=el.getBoundingClientRect();Object.assign(Y.box.style,{display:'block',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});Y.box.classList.add('gatehit');p.setVolume(1);p.cueVideoById({videoId:CLIPS[0].id});Y.cb=(s:number)=>{if(s===1||s===3)fin()}}).catch(()=>{});
 return()=>{live=false;off();Y.cb=null;try{Y.p?.stopVideo?.();Y.p?.setVolume?.(70);if(Y.box){Y.box.classList.remove('gatehit');Y.box.style.display='none'}window.focus()}catch{}}}
export function unlockClips(){Y.sound=true;if(!V.el){const e=document.createElement('video');e.playsInline=true;e.setAttribute('playsinline','');e.preload='auto';e.className='clipv';V.el=e}try{V.el.muted=false;V.el.src=SILENT;const r=V.el.play();r?.then?.(()=>{V.on=true;V.el.pause()}).catch(()=>{})}catch{}yt().then(ytPlayer).catch(()=>{})}
function Vf({g}:any){const box=useRef<HTMLDivElement>(null),c=g.cur;const[on,setOn]=React.useState(false);const[muted,setM]=React.useState(false);
 useEffect(()=>{if(!V.el)unlockClips();const e:HTMLVideoElement=V.el;let t:any,live=true;box.current?.appendChild(e);document.documentElement.classList.add('vidon');e.src=c.file;e.currentTime=c.start||0;e.muted=false;e.volume=.7;
  const go=()=>{const r=e.play();r?.catch?.(()=>{if(!live)return;e.muted=true;setM(true);e.play().catch(()=>{g.fallback=true;g.open()})})};
  e.onerror=()=>{if(live){g.fallback=true;g.open()}};e.onplaying=()=>{setOn(true);if(isBg()){e.pause();bgV=true}};e.oncanplay=()=>{e.oncanplay=null;go()};e.load();e.currentTime=c.start||0;
  t=setInterval(()=>{e.volume=hostState.talking?.21:.7;if(!g.ready&&e.currentTime>=c.stop){e.pause();g.open()}},60);
  return()=>{live=false;clearInterval(t);e.oncanplay=e.onplaying=e.onerror=null;e.pause();e.remove();document.documentElement.classList.remove('vidon')}},[c.file]);
 useEffect(()=>{snd.music('lobby');snd.duck(true);return()=>snd.duck(false)},[]);
 useEffect(()=>{if(g.phase==='reveal')V.el?.play().catch(()=>{})},[g.phase]);
 useEffect(()=>{if(!muted)return;const f=()=>{V.el.muted=false;setM(false);V.el.play().catch(()=>{})};window.addEventListener('pointerdown',f);window.addEventListener('keydown',f);return()=>{window.removeEventListener('pointerdown',f);window.removeEventListener('keydown',f)}},[muted]);
 return <><div className="yt" ref={box}/>{muted&&<div className="big vsound">🔊 Tryck för ljud</div>}{!on&&!g.ready&&<div className="vload">Laddar klippet…</div>}</>}
// YouTube lämnar ibland bara ut filmens första minut. Allt som visas måste därför ligga före SLUT.
const SLUT=53;
// Titel och pausknapp syns i drygt fyra sekunder efter varje start och hopp. Så länge hålls rutan täckt.
const KNAPP=4500,FÖRE=4.6;
/** Kort buffring får inte täcka hela bilden: det blir ett blinkande. Bilden ligger kvar med en rund bricka över mitten, där YouTubes pausknapp annars syns. Titeln ligger utanför rutan. Tar det längre än så täcks bilden. */
const HACK=3500;
function hände(n:number){const nu=Date.now();if(n===1){if(Y.hackT){Y.hackMs=(Y.hackMs||0)+nu-Y.hackT;Y.hackT=0;Y.prickTill=nu+KNAPP+200}}else if(n===3&&Y.box?.classList.contains('live')){if(!Y.hackT){Y.hackT=nu;Y.hackN=(Y.hackN||0)+1}}else{Y.hackT=0;Y.brott=(Y.brott||0)+1;Y.box?.classList.remove('live')}prick()}
const prick=()=>{const c=Y.box?.classList,på=!!Y.hackT||Date.now()<(Y.prickTill||0);if(c&&c.contains('buff')!==på)c.toggle('buff',på)};
/** Hur länge filmen har rullat, i ms. Tiden måste gå framåt på riktigt: spelaren kan säga att den spelar fast bilden står still. Kort buffring räknas inte som avbrott. */
const rullmätare=()=>{let s=0,c=-1,sist=0,brott=Y.brott;return()=>{const p=Y.p,n=Date.now(),ps=p?.getPlayerState?.(),ct=p?.getCurrentTime?.()||0;prick();if(brott!==Y.brott){brott=Y.brott;s=0}if(Y.hackT){if(n-Y.hackT>HACK){Y.hackT=0;s=0;return 0}sist=n;return s?n-s:0}if(ps===1){if(ct!==c){c=ct;sist=n}if(!s)s=n}else s=0;if(s&&n-sist>2600)s=0;return s?n-s:0}};
/** Undertexter slås på av sig själva när ljudet är av, och de kan avslöja svaret. */
const utanText=()=>{try{Y.p?.unloadModule?.('captions')}catch{}};
// Spelaren görs större än rutan så att YouTubes titel och logga hamnar utanför bild. Inga transforms: videon syns annars inte i tv-appen.
/** liten: bara ljudet behövs just nu. Spelaren görs liten så att tv:n slipper hämta och räkna fram en stor bild. */
// YouTube väljer upplösning efter hur stor spelaren är. På en tv med dubbla bildpunkter blev det 1440p, och det orkar tv:n inte med. Spelaren görs därför mindre och förstoras: då blir det 720p.
const MAXB=1560;
const skala=(f:HTMLIFrameElement,r:any)=>{const W=MAXB/devicePixelRatio,H=W*9/16,z=Math.max(r.width/W,r.height/(H-2*56));Object.assign(f.style,{width:W+'px',height:H+'px',transformOrigin:'0 0',transform:`scale(${z})`,left:(r.width-W*z)/2+'px',top:(r.height-H*z)/2+'px'});Y.box.style.setProperty('--z',String(z))};
const placera=(el:HTMLElement|null,vid=true,liten=false)=>{if(!Y.box||!el)return;let r=el.getBoundingClientRect();if(liten)r={left:r.left+r.width/2-178,top:r.top+r.height/2-100,width:356,height:200} as DOMRect;const n=[r.left,r.top,r.width,r.height,vid,Y.box.className.includes('gatehit')].join();if(Y.box.style.display==='block'&&Y.plats===n)return;Y.plats=n;if(vid)document.documentElement.classList.add('vidon');Object.assign(Y.box.style,{display:'block',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});const f=Y.box.querySelector('iframe') as HTMLIFrameElement|null;if(f&&!Y.box.classList.contains('gatehit')){let H=r.height+2*Math.min(95,Math.max(54,r.height*.165)),W=Math.max(r.width,H*16/9);if(Y.box.classList.contains('resa')&&W*devicePixelRatio>MAXB+20){skala(f,r);return}Object.assign(f.style,{transform:'none',width:W+'px',height:H+'px',left:(r.width-W)/2+'px',top:(r.height-H)/2+'px'})}};
const packaIhop=()=>{try{Y.p?.pauseVideo?.();Y.p?.setPlaybackRate?.(1)}catch{}if(Y.box){Y.box.style.zIndex='';Y.box.style.display='none';Y.box.classList.remove('tap','live','resa','blind','still','buff')}Y.plats='';Y.hackT=0;Y.prickTill=0;document.documentElement.classList.remove('vidon')};
/** Visar klippet till stoppet. c.bak: filmen rullar vidare bakom skyddet under frågan och visas direkt igen vid svaret. Annars pausas den och fortsätter efter svaret. */
function Yt({g}:any){const box=useRef<HTMLDivElement>(null),c=g.cur;const[on,setOn]=React.useState(false);const[muted,setM]=React.useState(false);const[ut,setUt]=React.useState(false);const R=useRef<any>({});
 useEffect(()=>{resefilm.stopp();let t:any,live=true,tried=1,t0=Date.now();const L=R.current={läge:'in',mät:rullmätare()} as any;Y.err=()=>{if(!live||g.ready)return;if(g.badClip?.())return;g.fallback=true;g.open()};
  // Börjar klippet för tidigt för att hinna gömma titeln spelas de första sekunderna långsamt bakom skyddet.
  const F=c.start,från=F>=FÖRE?F-FÖRE:0,r0=F>=FÖRE?1:F>=3.4?.75:F>=2.3?.5:.25;const fart=(r:number)=>{L.fart=r;try{Y.p?.setPlaybackRate?.(r)}catch{}};L.sätt=fart;
  yt().then(ytPlayer).then((p:any)=>{if(!live)return;placera(box.current);const silent=(on:boolean)=>{setM(on);Y.box?.classList.toggle('tap',on)};let checking=false;
   let gave=false;const check=()=>{if(checking||gave||!live)return;if(!p.isMuted?.())return silent(false);checking=true;p.unMute();setTimeout(()=>{checking=false;if(!live)return;if(p.isMuted?.()||p.getPlayerState?.()===2){gave=true;p.mute();if(!g.ready)p.playVideo();silent(true)}else silent(false)},700)};
   Y.cb=(s:number)=>{if(s===1){utanText();if(p.getPlaybackRate?.()!==L.fart)fart(L.fart)}if(s===0&&!g.ready){L.läge='slut';g.open();return}if(s===1)check();else if(s===2&&!g.ready&&tried===1&&!checking){if(Y.box?.classList.contains('tap')){gave=false;p.unMute();p.playVideo();silent(false)}else{tried=2;p.mute();silent(true);p.playVideo()}}};Y.v=0;p.unMute();p.setVolume(0);p.loadVideoById({videoId:c.id,startSeconds:från});fart(r0);
   let clipT0=0,nudged=false;t=setInterval(()=>{placera(box.current);const ps=p.getPlayerState?.(),ct=p.getCurrentTime?.()||0,rull=L.mät();
    const syns=(L.läge==='visa'||L.läge==='ut')&&rull>=KNAPP;Y.box?.classList.toggle('live',syns);Y.box?.classList.toggle('still',!!g.ready);
    {const want=!syns||L.läge==='visa'&&c.stop-ct<.7?0:hostState.talking?21:70;Y.v+=Math.max(-14,Math.min(7,want-Y.v));p.setVolume?.(Math.round(Y.v))}
    if(isBg()){t0+=120;if(clipT0)clipT0+=120;return}
    {const d=p.getDuration?.()||0;if(d>F+3&&c.stop>d-1.2)c.stop=d-1.2}if(ct>=SLUT&&ps===1){p.pauseVideo();L.läge='slut';if(!g.ready)g.open();return}
    if(L.läge==='in'){if(rull>=KNAPP&&ct>=F-.1){L.läge='visa';fart(1);clipT0=Date.now();setOn(true);return}
     const w=Date.now()-t0;if(w>20000){clearInterval(t);Y.err?.();return}
     if(tried===1&&ps!==1&&ps!==3){if(w>3500&&!nudged){nudged=true;p.playVideo()}if(w>9000){tried=2;p.mute();silent(true);p.playVideo()}}return}
    if(L.läge==='visa'&&(ct>=c.stop||Date.now()-clipT0>(c.stop-F)*1000+7000)){L.läge='väntar';tried=3;if(!c.bak)p.pauseVideo();g.open();return}
    if(L.läge==='åter'&&rull>=KNAPP){L.läge='ut';fart(1)}
    if(L.läge==='ut')setUt(true)},120)}).catch(()=>{});
  return()=>{live=false;clearInterval(t);Y.cb=null;Y.err=null;packaIhop()}},[c.id]);
 useEffect(()=>{snd.music('lobby');if(!muted)snd.duck(true);return()=>snd.duck(false)},[muted]);
 useEffect(()=>{const L=R.current;if(g.phase!=='reveal'||L.läge!=='väntar')return;if(c.bak&&Y.p?.getPlayerState?.()===1){L.läge='ut';return}L.läge='åter';L.mät=rullmätare();try{L.sätt(c.bak?1:.25);Y.p?.playVideo()}catch{}},[g.phase]);
 const sound=()=>{try{Y.sound=true;Y.p.unMute();Y.p.setVolume(70);Y.p.playVideo();setM(false)}catch{}};
 useEffect(()=>{if(!muted)return;window.addEventListener('pointerdown',sound);window.addEventListener('keydown',sound);return()=>{window.removeEventListener('pointerdown',sound);window.removeEventListener('keydown',sound)}},[muted]);
 return <><div className="yt" ref={box}/>{muted&&<div className="big vsound">🔊 Tryck på videon för ljud</div>}{!on&&!g.ready&&<div className="vload">Laddar klippet…</div>}{g.phase==='reveal'&&!ut&&<div className="frz on">{c.bak?c.a:'Så här gick det'}</div>}</>}
type Bit={id:string;a:number;b:number};
/** Resefilmerna till På spåret, utan ljud. Filmbitarna spelas i tur och ordning, om och om igen. Nästa resa börjar laddas dolt långt innan den ska visas, och väntar i kryptempo tills den behövs. */
export const resefilm={segs:[] as Bit[],nr:-1,på:false,i:-1,syns:false,redo:false,vill:false,klar:false,T:0,T0:0,knuff:0,text:0,laddad:'',fart:1,mät:rullmätare(),bort:new Set<string>(),miss:{} as any,k:{} as any,tid:0 as any,buf:0,logg:[] as any[],
 starta(segs:Bit[],nr:number){if(this.på&&this.nr===nr)return;this.stopp(false);if(!segs.length)return;Object.assign(this,{segs,nr,på:true,i:-1,syns:false,redo:false,klar:false,laddad:'',bort:new Set(),miss:{},T:Date.now(),T0:Date.now()});Y.hackN=0;Y.hackMs=0;clearInterval(this.tid);this.tid=setInterval(()=>this.tick(),200);
  yt().then(ytPlayer).then((p:any)=>{if(!this.på||this.nr!==nr)return;Y.err=(kod:any)=>this.fel(kod);Y.cb=(n:number)=>{if(!this.på)return;if(n===1)utanText();else if(n===0)this.nästa(true);else if(n===2&&!isBg())p.playVideo()};Y.box.classList.remove('live','tap');Y.box.classList.add('resa');this.plats();try{p.mute?.()}catch{}this.redo=true;this.nästa()}).catch(()=>{})},
 /** Rutan i spelet, eller hela skärmen medan filmen laddas dolt under introt. */
 plats(){placera(this.k.el?.()||document.querySelector('.tv')||document.body,!!this.k.el)},
 stopp(städa=true){if(!this.på)return;this.rapport('slut');this.på=false;clearInterval(this.tid);Y.cb=null;Y.err=null;if(städa)packaIhop();else Y.box?.classList.remove('live');this.k.tun?.(false)},
 slut(){this.stopp();this.k.onFail?.(!Y.p)},
 rate(r:number){if(this.fart===r)return;this.fart=r;try{Y.p?.setPlaybackRate?.(r)}catch{}},
 /** Så många sekunder av filmen som redan är hämtade framför det som visas. */
 förråd(ct:number){return(Y.p?.getVideoLoadedFraction?.()||0)*(Y.p?.getDuration?.()||0)-ct},
 /** Ny ledtråd. Räcker filmen inte till nästa börjar den om redan nu, medan tåget kör genom en tunnel, i stället för mitt i. */
 nyLed(ms:number){const s=this.segs[this.i];if(!this.på||!this.syns||!s)return;if(this.ände(s)-(Y.p?.getCurrentTime?.()||0)<ms/1000-1)this.nästa(true)},
 /** Var filmbiten slutar. En del filmer är kortare än biten vi bett om. */
 ände(s:Bit){const d=Y.p?.getDuration?.()||0;return Math.min(s.b,SLUT,d>s.a+4?d-1:SLUT)},
 täck(){this.syns=false;Y.box?.classList.remove('live');if(this.klar&&this.vill)this.k.tun?.(true)},
 /** samma: börja om på samma bit. Svaga tv-apparater byter inte film mitt i en resa, för ett hopp går mycket fortare än att ladda en ny. */
 nästa(samma=false){if(!this.på)return;const S=this.segs;if(S.every(s=>this.bort.has(s.id)))return this.slut();this.täck();if(!(samma&&level>0&&this.i>=0&&!this.bort.has(S[this.i].id)))do this.i=(this.i+1)%S.length;while(this.bort.has(S[this.i].id));const s=S[this.i],p=Y.p,från=Math.max(0,s.a-FÖRE);Y.hackT=0;this.mät=rullmätare();this.T=this.knuff=Date.now();try{if(this.laddad===s.id&&p.getPlayerState()===1)p.seekTo(från,true);else p.loadVideoById({videoId:s.id,startSeconds:från});this.laddad=s.id;this.fart=0;this.rate(1)}catch{}},
 fel(kod?:any){if(!this.på||!this.redo)return;const id=this.segs[this.i]?.id;this.miss[id]=(this.miss[id]||0)+1;const död=[2,100,101,150,153].includes(kod);if(död||this.miss[id]>1)this.bort.add(id);if(död)this.k.onBad?.(id);this.laddad='';this.logg.push('fel '+id+' '+(kod??'tid'));this.nästa()},
 tick(){if(isBg()){this.T+=200;return}const n=Date.now();if(!this.redo){if(n-this.T>12000)this.slut();return}const p=Y.p,s=this.segs[this.i],ps=p.getPlayerState?.(),ct=p.getCurrentTime?.()||0,rull=this.mät();this.plats();this.buf=Math.max(this.buf,(p.getVideoLoadedFraction?.()||0)*(p.getDuration?.()||0));
  if(ps===1&&n-this.text>4000){this.text=n;utanText()}
  if(ps!==1&&ps!==3&&n-this.knuff>2500){this.knuff=n;try{p.mute?.();p.playVideo()}catch{}}
  // Svaga apparater väntar tills en bra bit av filmen är hämtad, så att den inte stannar så fort den börjat visas.
  const mogen=rull>=KNAPP&&ct>=s.a-.2&&(!level||n-this.T>15000||this.förråd(ct)>=Math.min(16,this.ände(s)-ct-1));
  if(!this.vill){if(this.syns)this.täck();if(mogen){this.miss[s.id]=0;if(ct>s.a+12||ct>s.b-9)return this.nästa(true);this.rate(.25)}else if(n-this.T>(ps===3||rull||!this.klar?26000:12000))this.fel();return}
  if(this.syns){if(ct>=this.ände(s))return this.nästa(true);if(!rull){this.täck();this.T=n}return}
  if(mogen){this.rate(this.k.fart??1);this.syns=true;this.miss[s.id]=0;Y.box.classList.add('live');this.k.tun?.(false);if(!this.klar){this.klar=true;this.logg.push('klar '+(n-this.T0));this.k.onLive?.()}return}
  if(n-this.T>(ps===3||rull||!this.klar?26000:12000))this.fel()},
 /** Kort mätning av hur filmen gick på just den här tv:n. Inga namn eller personuppgifter. */
 rapport(vad:string){try{if(!this.redo)return;const r=Y.p?.getIframe?.()?.getBoundingClientRect?.();const d={vad,nr:this.nr,id:this.laddad,visad:this.klar,logg:this.logg.splice(0),buf:Math.round(this.buf),hack:Y.hackN||0,hackMs:Y.hackMs||0,kval:Y.p?.getPlaybackQuality?.(),sek:Math.round((Date.now()-this.T0)/1000),skärm:innerWidth+'x'+innerHeight+'@'+devicePixelRatio,ruta:r&&Math.round(r.width)+'x'+Math.round(r.height),lite:level,ua:navigator.userAgent.slice(0,180)};navigator.sendBeacon?.('/api/logg',JSON.stringify(d))}catch{}}};
export function ResaVid({segs,nr,visa,fart=1,onLive,onFail,onBad}:any){const box=useRef<HTMLDivElement>(null);const[tun,setTun]=React.useState(false);Object.assign(resefilm.k,{onLive,onFail,onBad,fart});
 useEffect(()=>{resefilm.k.el=()=>box.current;resefilm.k.tun=setTun;return()=>{resefilm.stopp();resefilm.k={};resefilm.vill=false}},[]);
 useEffect(()=>{resefilm.vill=visa},[visa]);
 useEffect(()=>{resefilm.starta(segs,nr)},[nr]);
 useEffect(()=>{if(resefilm.syns)resefilm.rate(fart)},[fart]);
 return <><div className="spvid" ref={box}/>{tun&&visa&&<div className="tunnel tyst">{[0,1,2,3,4].map(i=><i key={i} style={{animationDelay:-i*.5+'s'}}/>)}</div>}</>}
export const NextTv=({g,show}:any)=>{const c=g.cur;if(c.text||c.emoji)return <Stage kicker={`Klippkampen ${g.idx+1}/${g.items.length}`} title={c.t}>{c.emoji&&<div className="emoji e3">{c.emoji}</div>}<Opts g={g} list={g.o} right={g.phase==='reveal'?c.a:null}/><Answered g={g} show={show}/></Stage>;return <div className="nx"><div className="vid" key={g.idx}>{g.fallback?<div className="vfb">Videon kunde inte spelas</div>:c.file?<Vf g={g}/>:<Yt g={g}/>}{g.ready&&g.phase==='q'&&<div className="frz on">{g.pr}</div>}{c.by&&<small className="vby">Klipp: {c.by}</small>}</div><Stage kicker={`${g.kick} ${g.idx+1}/${g.items.length}`} title={c.t}>{g.ready?<Opts g={g} list={g.o} right={g.phase==='reveal'?c.a:null}/>:<p className="lead">Titta noga. Klippet stannar snart.</p>}<Answered g={g} show={show}/></Stage></div>};
const km=(a:number,b:number,c:number,d:number)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const mx=(lng:number)=>(lng+180)/360*100,my=(lat:number)=>(85-lat)/145*100;
const LM:any={'Neuschwanstein':[47.557,10.75],'Empire State Building':[40.748,-73.986],'Niagarafallen':[43.08,-79.07],'Tower Bridge':[51.505,-0.075],'Basilkatedralen':[55.753,37.623],'Petra':[30.32,35.45],'Angkor Wat':[13.41,103.87],'Chichén Itzá':[20.68,-88.57],'Eiffeltornet':[48.858,2.294],'Colosseum':[41.89,12.49],'Taj Mahal':[27.175,78.042],'Big Ben':[51.5,-0.12],'Öresundsbron':[55.57,12.85],'Globen':[59.29,18.08],'Sagrada Família':[41.4,2.17],'Pyramiderna i Giza':[29.98,31.13],'Kinesiska muren':[40.43,116.57],'Operahuset i Sydney':[-33.86,151.21],'Machu Picchu':[-13.16,-72.55],'Stonehenge':[51.18,-1.83],'Akropolis':[37.97,23.73],'Burj Khalifa':[25.2,55.27],'Frihetsgudinnan':[40.69,-74.04],'Golden Gate-bron':[37.82,-122.48],'Brandenburger Tor':[52.52,13.38]};
const PLACES=[...(geo as any[]).map(x=>({...x,src:'/geo/'+x.file})),...(credits as any[]).filter(c=>LM[c.name]).map(c=>({...c,src:'/img/'+c.file,lat:LM[c.name][0],lng:LM[c.name][1]}))];
class Geo extends RB{qms=30000;revealMs=9000;rows:any[]=[];ok(a:any){return Array.isArray(a)&&isFinite(a[0])&&isFinite(a[1])&&a[0]!==null&&a[1]!==null}setup(){this.items=this.api.used('geo',this.api.n(6),PLACES.length).map((i:number)=>PLACES[i])}
 ask(p:string){const bot=this.api.players().find((x:any)=>x.id===p)?.bot;return{k:'geo',prompt:'Var är bilden tagen?',sel:bot?this.sel(p):null}}
 // Ingen låsning: nålen kan flyttas tills tiden tar slut.
 onInput(p:string,d:any){if(this.phase!=='q'||!Array.isArray(d?.a)||!this.ok(d.a))return;const first=!(p in this.ans);this.ans[p]={v:d.a,t:this.api.now()-this.t0};if(first){this.api.stat(p,'ans',1);this.api.sfx('tick')}this.api.refresh()}
 score(){const c=this.cur;this.rows=Object.entries(this.ans).map(([id,a]:any)=>({id,lat:a.v[0],lng:a.v[1],d:Math.round(km(a.v[0],a.v[1],c.lat,c.lng))})).sort((x,y)=>x.d-y.d);this.rows.forEach(r=>{r.p=Math.round(1000*Math.exp(-r.d/1800));this.api.award(r.id,r.p)})}
 result(p:string){const r=this.rows.find(x=>x.id===p);return{k:'wait',msg:this.cur.name,sub:r?`${r.d.toLocaleString('sv-SE')} km fel · +${r.p}`:'Ingen gissning',big:'📍',key:'r'+this.idx}}}
const GeoTv=({g,show}:any)=>{const c=g.cur;if(g.phase==='q')return <div className="geo"><img key={c.src} src={c.src} alt=""/><div className="geoh"><span>GeoGuessr {g.idx+1}/{g.items.length}</span><Answered g={g} show={show}/></div></div>;return <div className="geomap"><GeoReveal c={c} rows={g.rows} show={show}/><div className="geor"><h2>{c.name}</h2><small>Foto: {c.author} · {c.license}</small><div className="rows">{g.rows.slice(0,6).map((r:any,i:number)=>{const p=nameOf(show,r.id);return <div key={r.id} style={{animationDelay:i*.15+'s'}}><b>{i+1}</b>{p?.name}<em>{r.d.toLocaleString('sv-SE')} km</em><i>+{r.p}</i></div>})}</div></div></div>};
export const MEDIAG=[
{id:'song',title:'Låtkampen',tag:'Låt och artist',how:'Lyssna på tv:n. Välj låt och sedan artist.',cat:'Musik',icon:'🎵',mins:5,make:(a:any)=>new Song(a),Tv:SongTv},
{id:'year',title:'Årtalet',tag:'Vilket år kom låten?',how:'Du får låten. Gissa året med reglaget.',cat:'Musik',icon:'📅',mins:5,make:(a:any)=>new Year(a),Tv:YearTv},
{id:'intro',title:'Introduellen',tag:'Tryck först',how:'Tryck på summern när du känner igen låten. Fel svar låser dig och kostar poäng.',cat:'Musik',icon:'🔔',mins:5,make:(a:any)=>new Intro(a),Tv:IntroTv},
{id:'mk',title:'Musikkampen',tag:'Artist, låt och år',how:'Tre snabba frågor på varje låt.',cat:'Klassiker',icon:'🎶',mins:6,make:(a:any)=>new MK(a),Tv:MKTv},
{id:'reel',title:'Klippkampen',tag:'Film och serier',how:'Se ett kort klipp eller gissa filmen från emojis. Sedan kommer följdfrågor.',cat:'Bild',icon:'🎬',mins:6,make:(a:any)=>new Reel(a),Tv:NextTv},
{id:'geo',title:'GeoGuessr',tag:'Var i världen?',how:'Du ser en bild på tv:n. Sätt en nål på kartan i telefonen. Närmast får flest poäng.',cat:'Bild',icon:'🌍',mins:5,make:(a:any)=>new Geo(a),Tv:GeoTv},
{id:'zoom',title:'Zooma ut',tag:'Från närbild till helhet',how:'Bilden zoomas ut. Svara tidigt för mest poäng.',cat:'Bild',icon:'🔍',mins:4,make:(a:any)=>new Zoom(a),Tv:ZoomTv},
{id:'next',title:'Vad händer sen?',tag:'Klippet fryser',how:'Ett kort klipp stannar. Gissa vad som händer sen.',cat:'Bild',icon:'⏸️',mins:4,make:(a:any)=>new Next(a),Tv:NextTv},
];
/** Tv-appens egna funktioner. Finns från version 1.5. */
export const tvApp=():any=>(window as any).KvTV||null;
/** Den gamla tv-appen utger sig för att vara en dator, och då stoppar YouTube hela filmer efter ungefär en minut. */
export const gammalApp=()=>!tvApp()&&/KvallsshowenTV/.test(navigator.userAgent);
/** Karaoke: hela videon med ljud, utan något ovanpå. onStopp kommer när YouTube slutar lämna ut filmen, onFel när den inte går att visa alls. */
export function KaraokeFilm({id,nr,hog,paus,onLive,onSlut,onStopp,onFel,onTitel}:any){const F=useRef<any>({});F.current={paus,onLive,onSlut,onStopp,onFel,onTitel};const[muted,setM]=React.useState(false);const[on,setOn]=React.useState(false);
 useEffect(()=>{resefilm.stopp();let live=true,t:any=0;const T0=Date.now();let T=T0,knuff=T0,ct=0,om=0,visad=false,pausad=false,laddat=0,stopp=0,lagg=0,läge=-1;setOn(false);setM(false);
  const rapport=(vad:string,kod?:any)=>{try{navigator.sendBeacon?.('/api/logg',JSON.stringify({vad:'karaoke '+vad,id,kod,ct:Math.round(ct),buf:Math.round(laddat),längd:Math.round(Y.p?.getDuration?.()||0),start:lagg,om,kval:Y.p?.getPlaybackQuality?.(),skärm:innerWidth+'x'+innerHeight+'@'+devicePixelRatio,lite:level,app:tvApp()?.version?.()||'',ua:navigator.userAgent.slice(0,180)}))}catch{}};
  const klar=(vad:string,f:any,kod?:any)=>{if(!live)return;live=false;clearInterval(t);rapport(vad,kod);f?.(ct,kod)};
  const plats=()=>{const r=(document.querySelector('.tv')||document.body).getBoundingClientRect(),n='kar'+r.width+'x'+r.height;if(Y.box.style.display==='block'&&Y.plats===n)return;Y.plats=n;document.documentElement.classList.add('vidon');Object.assign(Y.box.style,{display:'block',left:'0px',top:'0px',width:r.width+'px',height:r.height+'px',zIndex:'8'});const f=Y.box.querySelector('iframe') as HTMLIFrameElement|null;if(!f)return;const B=Math.min(r.width,r.height*16/9),W=Math.min(B,MAXB/devicePixelRatio),H=B*9/16,
   // Stående filmer har texten i en smal ruta en bit ner. Den förstoras så att den fyller skärmen.
   s=hog?2.25:1,z=B/W*s;Object.assign(f.style,{width:W+'px',height:W*9/16+'px',transformOrigin:'0 0',transform:z>1.01?`scale(${z})`:'none',left:(r.width-B*s)/2+'px',top:(hog?r.height*.47-H*s*.39:(r.height-H)/2)+'px'})};
  const vakt=setTimeout(()=>{if(!t)klar('fel',F.current.onFel,'ingen spelare')},35000);
  yt().then(ytPlayer).then((p:any)=>{if(!live)return;clearTimeout(vakt);Y.box.classList.add('sang','live');plats();
   Y.err=(kod:any)=>{if(!live)return;if([2,100,101,150,153].includes(kod))return klar('spärrad',F.current.onFel,kod);if(ct>30)return klar('stopp',F.current.onStopp,kod);if(om++<2){T=Date.now();p.loadVideoById({videoId:id,startSeconds:Math.max(0,ct-1)})}else klar('fel',F.current.onFel,kod)};
   Y.cb=(s:number)=>{if(!live)return;läge=s;if(s===1){utanText();if(!visad){visad=true;lagg=Date.now()-T0;setOn(true);F.current.onLive?.();const v=p.getVideoData?.();if(v?.title)F.current.onTitel?.(v.title)}if(p.isMuted?.()){p.unMute();setTimeout(()=>{if(live)setM(!!p.isMuted?.())},700)}else setM(false)}if(s===0&&visad)klar('hela',F.current.onSlut)};
   try{p.setPlaybackRate?.(1);p.unMute();p.setVolume(100);p.loadVideoById({videoId:id,startSeconds:0})}catch{}
   t=setInterval(()=>{if(!live)return;plats();const n=Date.now(),ps=p.getPlayerState?.(),d=p.getDuration?.()||0,c=p.getCurrentTime?.()||0;laddat=(p.getVideoLoadedFraction?.()||0)*d||laddat;
    if(isBg()){T=n;return}
    if(F.current.paus){if(!pausad){pausad=true;p.pauseVideo()}T=n;return}if(pausad){pausad=false;p.playVideo();T=n}
    if(ps===1&&c!==ct){ct=c;T=n;stopp=0}
    if(visad&&d>5&&c>=d-.6)return klar('hela',F.current.onSlut);
    // Bara den första minuten kom: ge upp direkt i stället för att vänta på YouTubes felruta.
    if(visad&&ps!==1&&d>75&&laddat>48&&laddat<63&&ct>laddat-6){if(!stopp)stopp=n;else if(n-stopp>3500)return klar('stopp',F.current.onStopp,'minut')}
    if((ps===2||ps===5||ps===-1)&&n-knuff>2500){knuff=n;p.playVideo()}
    if(n-T>(visad?14000:22000)){T=n;if(om++<2)p.loadVideoById({videoId:id,startSeconds:Math.max(0,ct-1)});else if(ct>30)klar('stopp',F.current.onStopp,'tyst');else klar('fel',F.current.onFel,'tid')}},250)}).catch(()=>klar('fel',F.current.onFel,'spelare'));
  return()=>{live=false;clearTimeout(vakt);clearInterval(t);Y.cb=null;Y.err=null;Y.box?.classList.remove('sang');packaIhop()}},[id,nr]);
 useEffect(()=>{snd.duck(true);return()=>snd.duck(false)},[]);
 useEffect(()=>{if(!muted)return;const f=()=>{try{Y.p.unMute();Y.p.setVolume(100);Y.p.playVideo();setM(false)}catch{}};window.addEventListener('pointerdown',f);window.addEventListener('keydown',f);return()=>{window.removeEventListener('pointerdown',f);window.removeEventListener('keydown',f)}},[muted]);
 return <>{!on&&<div className="karladd"><i/><p>Låten laddar</p></div>}{muted&&<div className="big vsound">🔊 Tryck på fjärrkontrollen för ljud</div>}</>}
/** Visar filmens trailer i en ruta på tv:n. Börjar en bit in och slutar före eftertexten, där premiärdatumet brukar stå. loop: börjar om i stället för att försvinna. */
export function FilmClip({ids,big,bw=56,small,tiny,top,from=6,cls,loop,dold,onPlay,onGone,onWait}:{ids:string[],big?:boolean,bw?:number,small?:boolean,tiny?:boolean,top?:boolean,from?:number,cls?:string,loop?:boolean,dold?:boolean,onWait?:(v:boolean)=>void,onPlay?:()=>void,onGone?:()=>void}){const box=useRef<HTMLDivElement>(null);const[n,setN]=React.useState(0);const[on,setOn]=React.useState(false);const[muted,setM]=React.useState(false);const[gone,setGone]=React.useState(false);const id=ids[n];const bigR=useRef(big);bigR.current=big;const vR=useRef<any>({});vR.current={dold,onWait};
 useEffect(()=>{resefilm.stopp();if(!id){setGone(true);return}let live=true,t:any,T=Date.now(),knuff=T,started=false,om=0,mät=rullmätare();setOn(false);const S=Math.max(1.2,from),från0=S>=FÖRE?S-FÖRE:0;const bad=()=>{if(!live)return;live=false;clearInterval(t);setN(x=>x+1)};
  const slut=()=>{if(!live)return;live=false;clearInterval(t);setGone(true)};
  yt().then(ytPlayer).then((p:any)=>{if(!live)return;placera(box.current);if(cls)Y.box.classList.add(cls);let vol=0,syns=false,senast=0;
   // Hackade ljudet fortsätter det där det var, i stället för att börja om. Medan det är tyst står spelets klocka still.
   let väntar=false;const vänta=(v:boolean)=>{if(v===väntar)return;väntar=v;vR.current.onWait?.(v)};
   const omstart=(ladda:boolean,vid=0)=>{const från=Math.max(från0,Math.min(vid-1.5,SLUT-14));syns=false;setOn(false);Y.box?.classList.remove('live');mät=rullmätare();T=knuff=Date.now();vol=0;p.setVolume(0);if(ladda)p.loadVideoById({videoId:id,startSeconds:från});else{p.seekTo(från,true);p.playVideo()}};
   Y.err=()=>{if(!live)return;if(started&&om++<3)omstart(true,senast);else if(started)slut();else bad()};
   Y.cb=(s:number)=>{if(!live)return;if(s===1){utanText();if(p.isMuted?.()){p.unMute();setTimeout(()=>{if(live&&p.isMuted?.())setM(true)},700)}}if(s===0&&started){if(loop)omstart(true);else slut()}};
   p.unMute();p.setVolume(0);p.loadVideoById({videoId:id,startSeconds:från0});
   t=setInterval(()=>{if(!live)return;placera(box.current,true,!!vR.current.dold);Y.box.style.zIndex=bigR.current?'8':'';const ps=p.getPlayerState?.(),ct=p.getCurrentTime?.()||0,d=p.getDuration?.()||0,rull=mät(),n=Date.now();if(ps===1&&ct>1)senast=ct;if(rull>0)T=n;
    const hörs=rull>0&&ct>=S-.8,want=!hörs?0:hostState.talking?18:65;vol+=Math.max(-12,Math.min(6,want-vol));p.setVolume?.(Math.round(vol));if(isBg()){T=n;return}if(started&&vR.current.dold)vänta(!hörs||!!Y.hackT&&n-Y.hackT>500);else vänta(false);
    if(!started&&rull>0&&ct>=S-.2){started=true;onPlay?.()}
    if(!syns&&rull>=KNAPP&&ct>=S-.2){syns=true;setOn(true);Y.box?.classList.add('live')}else if(syns&&!rull){syns=false;Y.box?.classList.remove('live');T=n}
    const E=Math.min(SLUT,d>S+36?d-22:d>0?d-1.5:SLUT);if(started&&ps===1&&ct>=E){if(!loop){p.pauseVideo();return slut()}return omstart(false)}
    if(ps!==1&&ps!==3&&n-knuff>3000){knuff=n;p.playVideo()}
    if(!syns&&n-T>(started?9000:26000)){if(started&&om++<3)omstart(true,senast);else if(started)slut();else bad()}},150)}).catch(()=>setGone(true));
  return()=>{live=false;clearInterval(t);vR.current.onWait?.(false);Y.cb=null;Y.err=null;packaIhop()}},[id]);
 useEffect(()=>{if(gone){onGone?.();Y.cb=null;Y.err=null;packaIhop();return}snd.duck(true);return()=>snd.duck(false)},[gone]);
 useEffect(()=>{if(!muted)return;const f=()=>{try{Y.p.unMute();Y.p.setVolume(65);Y.p.playVideo();setM(false)}catch{}};window.addEventListener('pointerdown',f);window.addEventListener('keydown',f);return()=>{window.removeEventListener('pointerdown',f);window.removeEventListener('keydown',f)}},[muted]);
 if(gone)return null;
 return <div className={cls?'lvid '+cls:'lvid'+(big?' huge':(tiny?' tiny':small?' small':'')+(top?' top':''))} style={big&&!cls?{width:bw+'vw',height:bw*9/16+'vw'}:undefined}><div className="yt" ref={box}/>{!on&&<div className="vload">Trailern laddas…</div>}{muted&&<div className="big vsound">🔊 Tryck för ljud</div>}</div>}

// Videor pausas när tv-sidan läggs i bakgrunden och fortsätter när den kommer tillbaka.
let bgV=false,bgY=false;onBg(h=>{try{if(h){bgV=!!V.el&&!V.el.paused;V.el?.pause();bgY=Y.p?.getPlayerState?.()===1;Y.p?.pauseVideo?.()}else{if(bgV)V.el?.play().catch(()=>{});if(bgY)Y.p?.playVideo?.();bgV=bgY=false}}catch{}});
