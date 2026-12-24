import React from 'react';import {Api,Inst,Player} from '../types';import {Av,nameOf} from './base';import {SONGS} from '../content/more';import {playSong,stopSong,varmLat} from './songs';import {close,lev,norm} from './lat';import {ropa} from '../host';import {ROP} from '../content/rop';import {KAT,Kat,SEGMENT,linjer,RADER} from '../ui/hbingo';
const fy=<T,>(a:T[])=>{const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}return o};
/** Fem rutor av varje färg på 5 x 5. Alla brickor är olika men lika svåra: två eller tre av de tolv raderna går att fylla utan exakt årtal, och ingen rad har mer än två av samma färg. */
export function bricka():Kat[]{for(let n=0;n<4000;n++){const b=fy([0,1,2,3,4].flatMap(k=>[k,k,k,k,k])) as Kat[];let fria=0,ok=true;for(const r of RADER){const c=[0,0,0,0,0];for(const i of r)c[b[i]]++;if(Math.max(...c)>2){ok=false;break}if(!c[1])fria++}if(ok&&fria>=2&&fria<=3)return b}return Array.from({length:25},(_,i)=>((i/5|0)*2+i%5)%5) as Kat[]}
/** Låtnamnet räknas även med små stavfel och utan det som står inom parentes. */
export function rattTitel(g:any,f:string){if(typeof g!=='string')return false;const u=(x:string)=>norm(x).replace(/ /g,''),a=u(g);if(!a)return false;const l=[f,...(f.match(/\((.*?)\)/g)||[]).map(x=>x.slice(1,-1)),...f.split(/\s[-–]\s|\//)].map(u).filter(x=>x.length>0);return l.some((b,i)=>(i===0||b.length>3)&&lev(a,b)<=(b.length<4?0:Math.max(1,Math.floor(b.length/5))))}
const rattAr=(g:any)=>{const y=parseInt(g,10);return y>1900&&y<2100?y:0};
export const ratt=(k:Kat,g:any,s:any)=>k===0?rattTitel(g,s.t):k===2?close(g,s.a):k===1?rattAr(g)===s.y:k===3?rattAr(g)===Math.floor(s.y/10)*10:!!rattAr(g)&&Math.abs(rattAr(g)-s.y)<=3;
interface Enhet{id:string;namn:string;farg:string;med:string[];b:Kat[];x:boolean[];svar:string;klar:boolean;ok:boolean;ny:number;kryss:boolean;prov:number;rost:Record<string,boolean>}
type Steg='snurr'|'lyssna'|'facit'|'slut';
/** Hitster Bingo med expertreglerna. Alla svarar på varje låt och kryssar själva en ruta i kategorins färg. */
export class HBingo implements Inst{
  step:Steg='snurr';e:Enhet[]=[];tur=-1;kat:Kat=0;vinkel=0;snurrar=false;lat:any=null;nasta:any=null;runda=0;pase:Kat[]=[];spelar=false;fel=0;utslag:string[]=[];vinnare:string[]=[];lag=false;visat=0;laddar=false;
  constructor(public api:Api){}
  start(){this.lag=this.api.mode()==='team';if(this.lag)for(const t of this.api.teams())if(t.members.length)this.ny('t'+t.id,t.name,t.color,t.members.map(m=>m.id));if(!this.e.length){this.lag=false;for(const p of this.api.players())this.ny(p.id,p.name,p.color,[p.id])}
    this.api.music(null);this.tur=Math.random()*this.e.length|0;this.nasta=this.dra();varmLat(this.nasta);this.snurr()}
  ny(id:string,namn:string,farg:string,med:string[]){const e:Enhet={id,namn,farg,med,b:bricka(),x:Array(25).fill(false),svar:'',klar:false,ok:false,ny:-1,kryss:false,prov:0,rost:{}};this.e.push(e);return e}
  /** Den som kommer in sent får en egen bricka, eller hamnar i sitt lag. */
  min(p:string){let e=this.e.find(x=>x.med.includes(p));if(e)return e;const me=this.sp(p);if(!me)return;if(this.lag){const t=this.api.teams().find(t=>t.members.some(m=>m.id===p));e=(t&&this.e.find(x=>x.id==='t'+t.id))||[...this.e].sort((a,b)=>a.med.length-b.med.length)[0];e.med.push(p);return e}return this.ny(p,me.name,me.color,[p])}
  sp(p:string):Player|undefined{return this.api.players().find(x=>x.id===p)}
  aktiv(e:Enhet){return e.med.some(m=>{const p=this.sp(m);return!!p&&p.connected})}
  bot(e:Enhet){return e.med.every(m=>{const p=this.sp(m);return!p||p.bot})}
  /** Låtarna kommer jämnt från olika årtionden, så att det inte alltid lönar sig att gissa på 2010-talet. */
  dra(){const v:[number,number][]=[[1960,.7],[1970,1.4],[1980,2],[1990,2],[2000,2.2],[2010,2.2],[2020,1]];let r=Math.random()*v.reduce((n,x)=>n+x[1],0),d=2000;for(const[a,b]of v){r-=b;if(r<=0){d=a;break}}
    const i=this.api.used('song',1,SONGS.length,i=>{const y=(SONGS as any)[i].y;return y>=d&&y<d+10})[0]??(Math.random()*SONGS.length|0);const s=(SONGS as any)[i];return{t:s.t,a:s.a,y:s.y}}
  med(){return this.utslag.length?this.e.filter(e=>this.utslag.includes(e.id)):this.e}
  snurr(){for(const e of this.e)Object.assign(e,{svar:'',klar:false,ok:false,ny:-1,kryss:false,prov:0,rost:{}});this.step='snurr';this.snurrar=false;this.lat=null;this.runda++;stopSong(1200);
    const m=this.med();for(let i=0;i<this.e.length;i++){this.tur=(this.tur+1)%this.e.length;const e=this.e[this.tur];if(m.includes(e)&&this.aktiv(e))break}
    const e=this.e[this.tur];this.api.countdown(this.bot(e)?2500:12000,()=>this.rulla());this.api.refresh()}
  rulla(){if(this.step!=='snurr'||this.snurrar)return;this.snurrar=true;if(!this.pase.length)this.pase=fy([0,1,2,3,4,0,1,2,3,4] as Kat[]);this.kat=this.pase.pop()!;
    const mal=360-SEGMENT[this.kat]-36+(Math.random()-.5)*44;this.vinkel=Math.ceil(this.vinkel/360+4)*360+mal;this.api.sfx('roll');this.api.countdown(4600,()=>this.lyssna());this.api.refresh()}
  /** Klockan på 25 sekunder startar först när låten hörs. */
  async lyssna(){if(this.step!=='snurr')return;this.api.stopCountdown();this.step='lyssna';this.laddar=true;const s=this.nasta||this.dra();this.nasta=null;this.lat=s;const r=this.runda;this.api.sfx('reveal');this.api.refresh();
    const igang=()=>{if(this.lat!==s||this.step!=='lyssna'||this.runda!==r||!this.laddar)return;this.laddar=false;this.api.countdown(25000,()=>this.stopp());for(const e of this.med())if(this.bot(e))this.api.after(4000+Math.random()*14000,()=>this.botsvar(e,s));this.nasta=this.dra();varmLat(this.nasta);this.api.refresh()};
    this.api.countdown(14000,()=>{if(this.laddar)this.byt(s,r)});
    const ok=await playSong(s).catch(()=>false);if(this.lat!==s||this.runda!==r||this.step!=='lyssna')return;if(ok){this.fel=0;igang()}else this.byt(s,r)}
  /** Låten gick inte att spela: ta en annan. */
  byt(s:any,r:number){if(this.lat!==s||this.runda!==r||this.step!=='lyssna'||!this.laddar)return;if(++this.fel>4){this.fel=0;return this.slut(this.framst())}this.step='snurr';this.nasta=this.dra();this.lyssna()}
  botsvar(e:Enhet,s:any){if(this.lat!==s||this.step!=='lyssna')return;const k=this.kat,tr=Math.random()<[.4,.16,.5,.6,.45][k],y=s.y;e.svar=tr?String([s.t,y,s.a,Math.floor(y/10)*10,y][k]):k===0||k===2?'':String(k===3?Math.min(2020,Math.max(1950,Math.floor(y/10)*10+(Math.random()<.5?-10:10))):y+(Math.random()<.5?-1:1)*(4+(Math.random()*7|0)));e.klar=true;this.kolla();this.api.refresh()}
  kolla(){if(this.step==='lyssna'&&!this.laddar&&this.med().every(e=>e.klar||!this.aktiv(e)))this.api.countdown(1200,()=>this.stopp())}
  /** Tiden är ute. En kort stund till, så att det som just skrevs hinner fram. */
  stopp(){if(this.step!=='lyssna'||this.laddar)return;const r=this.runda;this.api.countdown(500,()=>{if(this.runda===r)this.facit()})}
  facit(){if(this.step!=='lyssna')return;this.step='facit';this.visat=this.api.now();for(const e of this.med())e.ok=!!e.svar&&ratt(this.kat,e.svar,this.lat);const n=this.med().filter(e=>e.ok);this.api.sfx(n.length?'correct':'wrong');for(const e of n)this.efter(e);
    this.vidare();this.api.refresh()}
  fria(e:Enhet){return e.b.map((k,i)=>k===this.kat&&!e.x[i]?i:-1).filter(i=>i>=0)}
  efter(e:Enhet){if(!this.fria(e).length){e.kryss=true;return}if(this.bot(e))this.api.after(1500+Math.random()*2000,()=>{if(this.step==='facit'&&!e.kryss)this.kryssa(e,this.basta(e))})}
  /** Rutan som gör mest nytta, för robotar och för den som inte hinner välja. */
  basta(e:Enhet){let b=-1,v=-1;for(const i of this.fria(e)){let p=Math.random()*.5;for(const r of RADER)if(r.includes(i)){const n=r.filter(j=>e.x[j]).length;p+=n*n+(r.some(j=>e.b[j]===1&&!e.x[j]&&j!==i)?0:.6)}if(p>v){v=p;b=i}}return b}
  kryssa(e:Enhet,i:number){if(e.kryss||!e.ok||!this.fria(e).includes(i))return;e.x[i]=true;e.ny=i;e.kryss=true;this.api.sfx('pop');this.vidare();this.api.refresh()}
  /** Går vidare när alla rätta svar är kryssade och ingen omröstning pågår. Musiken fortsätter under tiden. */
  vidare(){if(this.step!=='facit')return;const kvar=this.med().some(e=>e.ok&&!e.kryss&&this.aktiv(e)),rost=this.med().some(e=>e.prov===1);const gatt=this.api.now()-this.visat;this.api.countdown(kvar||rost?Math.max(6000,22000-gatt):Math.max(4500,9000-gatt),()=>this.klart())}
  klart(){if(this.step!=='facit')return;for(const e of this.med()){if(e.prov===1)this.rakna(e,true);if(e.ok&&!e.kryss){const i=this.basta(e);if(i>=0){e.x[i]=true;e.ny=i}e.kryss=true}}
    if(this.utslag.length){const r=this.med().filter(e=>e.ok);if(r.length===1)return this.slut(r);if(r.length>1)this.utslag=r.map(e=>e.id);const k=this.med().filter(e=>this.aktiv(e));if(k.length===1)return this.slut(k)}
    else{const v=this.e.filter(e=>linjer(e.x).length);if(v.length===1)return this.slut(v);if(v.length>1){this.utslag=v.map(e=>e.id);ropa(ROP.utslag)}else if(this.runda>=70)return this.slut(this.framst())}
    this.snurr()}
  bast(e:Enhet){return Math.max(...RADER.map(r=>r.filter(i=>e.x[i]).length))}
  framst(){const p=(e:Enhet)=>this.bast(e)*100+e.x.filter(Boolean).length,m=Math.max(...this.e.map(p));return this.e.filter(e=>p(e)===m)}
  slut(v:Enhet[]){if(this.step==='slut')return;this.step='slut';this.vinnare=v.map(e=>e.id);stopSong(5000);this.api.sfx('fanfare');ropa(ROP.bingo);
    for(const e of this.e){const n=e.x.filter(Boolean).length;for(const m of e.med)if(this.sp(m))this.api.award(m,v.includes(e)?1000:Math.min(700,this.bast(e)*110+n*15))}
    const f=[...this.e].sort((a,b)=>b.x.filter(Boolean).length-a.x.filter(Boolean).length)[0];if(f&&this.sp(f.med[0]))this.api.hl('✖️','Flest kryss',f.med[0],`${f.x.filter(Boolean).length} rutor`);
    this.api.countdown(11000,()=>this.api.end());this.api.refresh()}
  /** De andra avgör om ett nästan rätt låtnamn ska räknas. */
  rakna(e:Enhet,sist=false){const r=this.e.filter(x=>x!==e).flatMap(x=>x.med).filter(m=>{const p=this.sp(m);return p&&!p.bot&&p.connected}),ja=r.filter(m=>e.rost[m]===true).length,nej=r.filter(m=>e.rost[m]===false).length;if(!sist&&ja<=r.length/2&&nej<r.length/2)return;e.prov=2;e.ok=ja>nej;this.api.sfx(e.ok?'correct':'wrong');if(e.ok&&!sist)this.efter(e);if(!sist)this.vidare()}
  onLeave(){if(this.step==='lyssna')this.kolla();else if(this.step==='facit'){for(const e of this.med())if(e.prov===1)this.rakna(e);this.vidare()}}
  onInput(p:string,d:any){const me=this.sp(p),e=me&&!me.bot&&d?this.min(p):null;if(!e)return;const R=()=>this.api.refresh(),deltar=this.med().includes(e);
    if(d.a==='snurra'&&this.step==='snurr'&&this.e[this.tur]===e)return this.rulla();
    if((d.a==='skriv'||d.a==='svar')&&this.step==='lyssna'&&!this.laddar&&deltar&&(typeof d.v==='string'||typeof d.v==='number')&&(!e.klar||d.a==='svar')){e.svar=String(d.v).slice(0,80).trim();if(d.a==='svar'){e.klar=!!e.svar;this.api.sfx('tick');this.kolla()}return R()}
    if(d.a==='andra'&&this.step==='lyssna'&&deltar&&e.klar){e.klar=false;if(this.api.deadline()-Date.now()<1300)return;return R()}
    if(this.step!=='facit')return;
    if(d.a==='ruta'&&Number.isInteger(d.i))return this.kryssa(e,d.i);
    if(d.a==='prova'&&this.kanProva(e)){e.prov=1;this.api.sfx('pop');this.vidare();return R()}
    if(d.a==='rost'&&typeof d.v==='boolean'){const x=this.e.find(x=>x.id===d.e);if(x&&x!==e&&x.prov===1){x.rost[p]=d.v;this.rakna(x);R()}return}
    if(d.a==='nasta'&&p===this.api.host()&&!this.vantar())return this.klart()}
  vantar(){return this.med().some(e=>(e.ok&&!e.kryss&&this.aktiv(e))||e.prov===1)}
  kanProva(e:Enhet){return this.kat===0&&!e.ok&&!e.prov&&e.svar.length>1&&this.med().includes(e)&&this.e.some(x=>x!==e&&x.med.some(m=>{const p=this.sp(m);return p&&!p.bot&&p.connected}))}
  phone(p:string){const me=this.sp(p);if(!me)return null;const e=this.min(p);if(!e)return null;const s=this.step,d=this.med().includes(e),bas={k:'hbingo',key:'hb',b:e.b,x:e.x,ny:e.ny,kat:this.kat,steg:s,lag:this.lag?e.namn:''};
    if(s==='slut')return{...bas,vann:this.vinnare.includes(e.id),vem:this.e.filter(x=>this.vinnare.includes(x.id)).map(x=>x.namn).join(' och ')};
    if(s==='snurr')return{...bas,min:this.e[this.tur]===e&&!this.snurrar,snurrar:this.snurrar,vem:this.e[this.tur]?.namn,ute:!d};
    if(s==='lyssna')return{...bas,r:this.runda,laddar:this.laddar,ute:!d,klar:e.klar,svar:e.klar||this.lag?e.svar:''};
    return{...bas,ute:!d,ok:e.ok,kryss:e.kryss,svar:e.svar,fria:e.ok&&!e.kryss?this.fria(e):[],lat:this.lat,prova:this.kanProva(e),prov:e.prov,nasta:p===this.api.host()&&!this.vantar(),rosta:this.e.filter(x=>x!==e&&x.prov===1&&e&&x.rost[p]===undefined).map(x=>({id:x.id,n:x.namn,s:x.svar}))}}
  botTick(){return true}
}
const Hjul=({g}:any)=><div className="hbhjul"><svg viewBox="-100 -100 200 200" style={{transform:`rotate(${g.vinkel}deg)`}}>{KAT.map((k,i)=>{const a=(SEGMENT[i]-90)*Math.PI/180,b=a+Math.PI*.4,m=SEGMENT[i]+36;return <g key={i}><path d={`M0 0L${98*Math.cos(a)} ${98*Math.sin(a)}A98 98 0 0 1 ${98*Math.cos(b)} ${98*Math.sin(b)}z`} fill={k.c} stroke="#16081f" strokeWidth="2.500"/><text transform={`rotate(${m}) translate(0 -72)`} textAnchor="middle" fontSize="20">{k.i}</text></g>})}</svg><div className="hbkula"><i/><i/><i/></div><b className="hbpil"/></div>;
export function HBingoTv({g,show}:any){const s=g.step,K=KAT[g.kat],n=g.e.length,kol=n<=1?1:n<=4?2:n<=9?3:4,rad=Math.ceil(n/kol),sida=Math.min(88/kol-3,90/rad-(n>6?8.5:11)),T=g.e[g.tur];
  const facit=s==='facit'||s==='slut';return <div className="hb" style={{'--k':s==='snurr'?'#ffc23d':K.c} as any}>
    <div className="hbv">{s==='snurr'?<><Hjul g={g}/><h1>{g.snurrar?'Vilken kategori?':`${T?.namn} snurrar`}</h1>{g.utslag.length>0?<p>Utslag mellan {g.e.filter((e:any)=>g.utslag.includes(e.id)).map((e:any)=>e.namn).join(' och ')}</p>:<p>Fem kryss i rad vinner</p>}</>
     :s==='lyssna'?<><div className="hbkat" key={g.runda}><i>{K.i}</i><b>{K.n}</b></div><h1>{K.f}</h1><div className="hbvag" aria-hidden>{[0,1,2,3,4,5,6].map(i=><i key={i} style={{animationDelay:-i*.23+'s'}}/>)}</div><p>{g.laddar?'Låten laddar':`${g.med().filter((e:any)=>e.klar).length} av ${g.med().length} har svarat`}</p></>
     :<><div className="hbkat hblit"><i>{K.i}</i><b>{K.n}</b></div>{s==='slut'?<h1 className="hbbingo">Bingo!</h1>:null}{s==='slut'?<h2>{g.e.filter((e:any)=>g.vinnare.includes(e.id)).map((e:any)=>e.namn).join(' och ')} vinner</h2>:<div className="hblat"><b>{g.lat?.y}</b><h1>{g.lat?.t}</h1><p>{g.lat?.a}</p></div>}{s==='facit'&&g.e.filter((e:any)=>e.prov===1).map((e:any)=><p key={e.id} className="hbprov">{e.namn} skrev ”{e.svar}”. Ska det räknas? Rösta på telefonen.</p>)}</>}</div>
    <div className="hbh" style={{gridTemplateColumns:`repeat(${kol},auto)`,'--s':sida+'vh'} as any}>{g.e.map((e:any)=>{const L=linjer(e.x),i=new Set(L.flat()),d=g.med().includes(e);return <div key={e.id} className={'hbb'+(facit&&d&&s!=='slut'?e.ok?' hbja':' hbnej':'')+(d?'':' hbute')+(s==='slut'&&g.vinnare.includes(e.id)?' hbvann':'')}><div className="hbn">{e.med.length===1?<Av p={nameOf(show,e.med[0])||{avatar:'👤'}}/>:<i style={{background:e.farg}}/>}<b>{e.namn}</b>{s==='lyssna'&&e.klar&&<em>✓</em>}</div><div className="hbr">{e.b.map((k:Kat,j:number)=><i key={j} className={(e.x[j]?'hbx':'')+(j===e.ny?' hbny':'')+(i.has(j)?' hbrad':'')} style={{background:KAT[k].c}}/>)}</div><small>{s==='facit'&&d?e.svar?visa(g.kat,e.svar):'Inget svar':''}</small></div>})}</div></div>}
const visa=(k:Kat,s:string)=>k===3?`${s}-talet`:s;
export const HBINGOG=[{id:'hbingo',title:'Hitster Bingo',tag:'Snurra, lyssna och kryssa',how:'Discokulan väljer kategori och alla svarar på samma låt. Rätt svar ger ett kryss på din bricka, och du väljer själv vilken ruta. Först med fem i rad vinner.',cat:'Musik',icon:'🎱',min:2,max:12,mins:25,ny:true,make:(a:any)=>new HBingo(a),Tv:HBingoTv}];
