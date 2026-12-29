import React,{useEffect,useMemo,useRef,useState} from 'react';import {Av,Canvas,RB,Stage,Answered,Opts,shuffle,pts,nameOf} from './base';import {label,emo,avgör} from './action';import {Scen3D} from '../tre/scen';import {useTick,rnd,clamp,burst,stepParts,drawParts,RANK} from './hjalp';import {FORMER,bedom,darr,Form} from './form';
import {PANN,EMOJIT,PALETT,BROTT,BEVIS,FORSVAR,STRAFF,FRIAD} from '../content/nya';import {EMOJI} from '../content/reel';import {SONGS} from '../content/more';import {FILMS} from '../content/films';import geo from '../content/geo.json';import credits from '../content/imageCredits.json';
import {playSong,cutSong,stopSong} from './songs';import {snd} from '../audio';import {Vis,FilmClip} from './media';
// Sju nya spel: musik, filmljud, bilder och sällskapsspel.
const take=(api:any,k:string,arr:any[],n:number)=>api.used(k,n,arr.length).map((i:number)=>arr[i]);
const human=(api:any)=>api.online().filter((p:any)=>!p.bot);
const nm=(api:any,id:string)=>api.players().find((p:any)=>p.id===id)?.name||'?';
const plural=(n:number,a:string,b:string)=>`${n} ${n===1?a:b}`;

// — Hela havet stormar —
export const SRUM=[{id:'vard',n:'Vardagsrummet'},{id:'disko',n:'Diskoteket'},{id:'strand',n:'Stranden'},{id:'rymd',n:'Månen'},{id:'slott',n:'Slottssalen'},{id:'is',n:'Isbanan'}];
const SREG:any={guld:['Guldstolen','Den som sätter sig först får 300 extra.'],hack:['Repig skiva','Skivan hackar ibland. Sitt inte förrän musiken tystnar på riktigt.'],morkt:['Strömavbrott','Lampan slocknar. Lyssna noga.'],snabb:['Turbo','Alla springer dubbelt så fort.']};
class Storm{rum=SRUM[0];rord:any[]=[];reg='';nr=0;guld=0;hackT=9;hackat=0;redo=false;vänta=0;fx3:any[]=[];mult=1;
  ps:any[]=[];r=0;set=0;st='load';left=9;t0=0;song:any=null;ph=0;tk=0;chairs=1;out:any[]=[];fx:any[]=[];msg='';spin=0;
  constructor(public api:any){}
  start(){this.api.music('');this.rord=shuffle(SRUM);this.deal()}
  deal(){this.ps=shuffle(this.api.online()).map((p:any,i:number)=>({id:p.id,p,alive:true,warn:0,rt:null,x:0,y:0,a:i,place:0}));this.api.refresh();this.go()}
  alive(){return this.ps.filter(s=>s.alive)}
  me(p:string){return this.ps.find(s=>s.id===p)}
  go(){const a=this.alive(),n=a.length;this.r++;this.nr++;this.rum=this.rord[(this.nr-1)%this.rord.length];const RG=['guld','hack','morkt','snabb'].filter(k=>k!==this.reg);this.reg=this.r>1&&n>1&&Math.random()<.7?RG[Math.random()*RG.length|0]:'';this.guld=0;this.hackT=2.5+Math.random()*2;this.mult=this.reg==='snabb'?2:1;const r=this.r;this.out=[];this.msg='';this.chairs=Math.max(1,n-(n>8?3:n>5?2:1));this.guld=Math.random()*this.chairs|0;a.forEach(s=>{s.rt=null;s.early=false;s.pen=0;s.seat=-1});this.st='load';this.left=rnd(5.5,14);
    this.song=take(this.api,'storm',SONGS,1)[0];const begin=(ok:boolean)=>{if(this.st!=='load'||this.r!==r)return;this.st='music';if(!ok){cutSong();this.song=null;this.api.music('action')}this.api.refresh()};playSong(this.song,{jämn:true}).then((ok:boolean)=>begin(!!ok));this.api.after(8000,()=>begin(false));this.api.refresh()}
  tick(dt:number){this.tk=performance.now();this.fx=stepParts(this.fx,dt);if(this.st==='music'){this.ph+=dt*.95*this.mult;if(this.reg==='hack'&&(this.hackT-=dt)<=0&&this.left>1.4){this.hackT=2.4+Math.random()*2.6;this.hackat=performance.now();snd.fx('sug',.9,1.6);this.fx3.push({k:'hack'})}this.spin+=dt;this.left-=dt;if(this.left<=0)this.hush()}
    const n=this.alive().length;let i=0;for(const s of this.ps){let tx=s.x,ty=s.y;if(s.alive||this.out.includes(s)){if(s.seat>=0){const a=s.seat/this.chairs*6.283-1.57;tx=Math.cos(a)*.2;ty=Math.sin(a)*.2-.02}else if(this.out.includes(s)){tx=s.x;ty=s.y}else{const a=i/Math.max(1,n)*6.283+this.ph;tx=Math.cos(a)*.335;ty=Math.sin(a)*.335}if(s.alive)i++}const k=1-Math.exp(-dt*(s.seat>=0?13:7));s.x+=(tx-s.x)*k;s.y+=(ty-s.y)*k;if(s.fall!=null)s.fall+=dt}}
  timeUp(){if(this.st==='load'){cutSong();this.song=null;this.api.music('action');this.st='music';this.api.refresh()}else if(this.st==='music')this.left=Math.min(this.left,.01);else if(this.st==='sit')this.settle()}
  hush(){cutSong();snd.cut();this.st='sit';this.t0=Date.now();const r=this.r;this.api.after(2600,()=>{if(this.r===r)this.settle()});this.api.refresh()}
  onInput(p:string,d:any){const s=this.me(p);if(!s?.alive||d?.a!=='sit')return;const now=Date.now(),t=Number.isFinite(d.t)?clamp(d.t,now-500,now):now;
    if(this.st==='music'||this.st==='sit'&&t<this.t0-40){if(s.early||now-(s.wt||0)<900)return;s.wt=now;s.warn++;this.api.sfx('wrong');if(s.warn>=2)s.early=true;else s.pen=600;this.api.refresh();return}
    if(this.st!=='sit'||s.rt!=null||s.early)return;s.rt=Math.max(0,t-this.t0)+s.pen;const k=this.alive().filter(x=>x.rt!=null).sort((a,b)=>a.rt-b.rt);k.forEach((x,i)=>x.seat=i<this.chairs?(this.guld+i)%this.chairs:-1);if(this.reg==='guld'&&k.length===1){this.api.award(s.id,300);this.fx3.push({k:'guld',id:s.id})}this.fx3.push({k:'satt',id:s.id});this.api.sfx('pop');this.api.refresh();if(this.alive().every(x=>x.rt!=null||x.early)){const r=this.r;this.api.after(500,()=>{if(this.r===r)this.settle()})}}
  settle(){if(this.st!=='sit')return;this.st='show';const a=this.alive(),k=[...a].sort((x,y)=>(x.early?2e9:x.rt??1e9)-(y.early?2e9:y.rt??1e9));k.forEach((s,i)=>s.seat=i<this.chairs?(this.guld+i)%this.chairs:-1);this.out=k.slice(this.chairs);this.out.forEach(s=>{s.alive=false;s.fall=0;s.place=k.indexOf(s)+1;this.api.award(s.id,RANK[s.place-1]||50);this.fx.push(...burst(s.x,s.y,18,['#fff',s.p.color],.5))});
    this.msg=this.out.length===1?`${this.out[0].p.name} åker ut!`:this.out.length?`${this.out.slice(0,-1).map((s:any)=>s.p.name).join(', ')} och ${this.out[this.out.length-1].p.name} åker ut!`:'';this.api.sfx('hit');const l=this.alive();
    if(l.length<=1){if(l[0]){this.api.award(l[0].id,RANK[0]+300);this.msg=`${l[0].p.name} vinner hela havet!`}this.api.after(900,()=>this.api.sfx('fanfare'));this.api.after(5500,()=>{this.set++;const sets=this.ps.length<=5?2:1;if(this.set>=sets){avgör(this.api,this.ps,l[0]?.id);return this.api.end()}this.deal()})}else this.api.after(4200,()=>this.go());this.api.refresh()}
  botTick(p:string,now:number){const s=this.me(p);if(!s?.alive)return true;if(this.st==='sit'&&s.rt==null){if(s.br!==this.r){s.br=this.r;s.ba=now+rnd(330,1050)}else if(now>=s.ba)this.onInput(p,{a:'sit',t:now})}return true}
  phone(p:string){const s=this.me(p);if(!s)return{k:'wait',msg:'Du är med i nästa omgång',big:'🪑',key:'x'};const k='s'+this.set+'-'+this.r;if(!s.alive)return{k:'wait',key:'u'+this.set,msg:s.place?`Plats ${s.place}`:'Du åkte ut',sub:'Heja på de andra',big:'🪑'};if(this.st==='show')return{k:'wait',key:k+'v',msg:this.alive().length<=1?'Du vann!':'Du fick en stol!',sub:s.rt!=null?`${(s.rt/1000).toFixed(2).replace('.',',')} sekunder`:'',big:this.alive().length<=1?'🏆':'🪑'};if(s.early)return{k:'wait',key:k+'e',msg:'Tjuvstart två gånger',sub:'Du får ingen stol',big:'🚫'};if(s.rt!=null)return{k:'wait',key:k+'k',msg:'Du satte dig!',sub:`${(s.rt/1000).toFixed(2).replace('.',',')} sekunder`,big:'🪑'};
    return{k:'flap',key:k,label:'SÄTT DIG',send:'sit',hint:s.warn?'Varning! Du satte dig för tidigt. En gång till så åker du ut.':'Lyssna på tv:n. Tryck så fort musiken tystnar.',warn:s.warn>0,col:s.p.color,av:s.p.avatar}}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);x.save();x.translate(w/2,h*.505);const R=h*.94;
    x.fillStyle='#00000055';x.beginPath();x.arc(0,0,R*.4,0,6.3);x.fill();x.lineWidth=R*.004;x.strokeStyle='#ffc23d66';x.stroke();
    // Skivan i mitten snurrar medan musiken spelar.
    x.save();x.rotate(this.spin*2.4);x.fillStyle='#120818';x.beginPath();x.arc(0,0,R*.105,0,6.3);x.fill();x.strokeStyle='#ffffff1c';x.lineWidth=R*.0018;for(let i=0;i<5;i++){x.beginPath();x.arc(0,0,R*(.05+i*.011),0,6.3);x.stroke()}x.fillStyle=this.st==='sit'?'#ff5d5d':'#ffc23d';x.beginPath();x.arc(0,0,R*.036,0,6.3);x.fill();x.fillStyle='#120818';x.beginPath();x.arc(0,0,R*.006,0,6.3);x.fill();x.fillStyle='#fff8';x.fillRect(R*.05,-R*.002,R*.05,R*.004);x.restore();
    const c=emo('🪑',Math.round(R*.085));for(let i=0;i<this.chairs;i++){const a=i/this.chairs*6.283-1.57;x.drawImage(c,Math.cos(a)*R*.2-c.width/2,Math.sin(a)*R*.2-c.height/2)}
    for(const s of this.ps){const o=this.out.includes(s);if(!s.alive&&!o)continue;if(o&&s.fall>1.6)continue;const X=s.x*R,Y=s.y*R+(this.st==='music'?-Math.abs(Math.sin(this.spin*6+s.a))*R*.012:0)+(o?s.fall*s.fall*R*.35:0),r=R*.04;x.save();if(o)x.globalAlpha=Math.max(0,1-s.fall/1.6);x.fillStyle=s.p.color;x.beginPath();x.arc(X,Y,r,0,6.3);x.fill();x.lineWidth=R*.004;x.strokeStyle=s.early?'#ff5d5d':'#fff';x.stroke();label(x,s.p,X,Y,r*.92);if(s.warn&&s.alive){x.font=`${r*.9}px serif`;x.textAlign='center';x.fillText('🟨',X+r,Y-r)}x.restore()}
    drawParts(x,this.fx,R);x.restore()}}
function StormTv({g}:any){useTick(160);const mu=g.st==='music'||g.st==='load',R=SREG[g.reg],n=g.ps.filter((s:any)=>s.alive).length,nu=performance.now();return <div className={'t3 ny storm s3 '+g.st}><Scen3D g={g} ladda={()=>import('../tre/storm3d')} reserv={<Canvas draw={g.draw}/>}/><div className="hud">Hela havet stormar · {plural(g.chairs,'stol','stolar')} · {plural(n,'spelare','spelare')}</div>{g.st==='load'&&<div className="tbann kvar" key={'b'+g.nr}><h1>{R?R[0]:g.rum.n}</h1><p>{R?R[1]:'Tryck så fort musiken tystnar'}</p></div>}{g.st==='music'&&nu-g.hackat<900&&g.hackat>0&&<div className="tgrop v" key={'h'+g.hackat}>Bara en repa!</div>}{mu&&<div className="stnote">{g.st==='load'?'Musiken startar…':R?R[0]+'. Tryck när musiken tystnar':'Tryck när musiken tystnar'}</div>}{g.st==='sit'&&<div className="ljsign">TYST! SÄTT DIG!</div>}{g.st==='show'&&<div className="stend">{g.msg&&<h1 key={g.msg}>{g.msg}</h1>}{g.song&&<p>🎵 {g.song.t} · {g.song.a}</p>}</div>}{g.st==='music'&&<div className="steq"><Vis ok/></div>}</div>}

// — Blundbion —
const BIO=(FILMS as any[]).filter(f=>f.v?.length);
class Blund extends RB{
  qms=60000;revealMs=9500;mood='';live=false;tip=false;o:string[]=[];
  start(){this.setup();this.api.music('');this.nextRound()}
  reserv:any[]=[];setup(){const n=this.api.n(7),l=take(this.api,'blund',BIO,n+3);this.items=l.slice(0,n);this.reserv=l.slice(n)}
  /** Gick ingen av filmens trailers att spela tas en annan film. Tog den slut mitt i låter vi frågan gå vidare. */
  borta(){if(this.phase!=='q'||this.live)return;const r=this.reserv.shift();if(!r)return this.go(true);this.items[this.idx]=r;this.begin();this.api.refresh()}
  begin(){const f=this.cur,i=this.idx;this.live=false;this.laddar=false;this.tip=false;const near=shuffle(BIO.filter(x=>x.t!==f.t&&Math.abs(x.y-f.y)<13));this.o=shuffle([f.t,...[...near,...shuffle(BIO)].map((x:any)=>x.t).filter((t:string,k:number,a:string[])=>t!==f.t&&a.indexOf(t)===k).slice(0,5)]);this.api.after(45000,()=>{if(this.idx===i&&this.cur===f&&this.phase==='q'&&!this.live)this.go(true)})}
  /** Tystnar ljudet mitt i står klockan still tills det hörs igen. */
  laddar=false;vänta(v:boolean){if(this.phase!=='q'&&v||v===this.laddar)return;this.laddar=v;this.api.håll(v);this.api.refresh()}
  /** Klockan börjar först när ljudet hörs på tv:n. */
  go(mute=false){if(this.live||this.phase!=='q')return;this.live=true;this.t0=this.api.now();const i=this.idx;if(mute)this.tip=true;this.api.countdown(30000,()=>this.close());this.api.after(16000,()=>{if(this.idx===i&&this.phase==='q'&&!this.tip){this.tip=true;this.api.sfx('pop');this.api.refresh()}});this.api.refresh()}
  timeUp(){this.close()}
  ok(a:any){return this.live&&!this.laddar&&this.o.includes(a)}
  ask(p:string){return this.laddar?{k:'wait',msg:'Ljudet laddar',sub:'Klockan står still så länge',big:'⏳',key:'l'+this.idx}:this.live?{k:'choice',prompt:'Vilken film hör du?',grid:1,opts:this.o.map(o=>({id:o,label:o})),sel:this.sel(p)}:{k:'wait',msg:'Blunda och lyssna',sub:'Trailern startar på tv:n',big:'🙈'}}
  score(){this.api.players().forEach(p=>{const a=this.ans[p.id];if(a?.v===this.cur.t){a.s=pts(a.t,30000);this.api.award(p.id,a.s)}})}
  result(p:string){const a=this.ans[p];return{k:'wait',msg:a?.s?`Rätt! +${a.s}`:a?'Fel':'Inget svar',sub:`${this.cur.t} (${this.cur.y})`,big:a?.s?'🍿':'🙈',key:'r'+this.idx}}
}
const BlundTv=({g,show}:any)=>{const f=g.cur;if(!f)return null;const rev=g.phase==='reveal';return <div className={'ny blund'+(rev?' open':'')}><div className="nybar"><b>Blundbion {g.idx+1}/{g.items.length}</b></div><div className="blscreen"><FilmClip key={f.t} ids={f.v} big cls="blind" from={9} loop dold={!rev} onWait={(v:boolean)=>g.vänta(v)} onPlay={()=>g.go()} onGone={()=>g.borta()}/><div className="blkort"><u>{f.e}</u><b>{rev?f.t:''}</b></div><div className="blcur"><i/><i/><div>{g.live&&!g.laddar?<Vis ok/>:<div className="spin"/>}<p>{g.laddar?'Ljudet laddar. Klockan står still.':g.live?'Lyssna. Vilken film är det?':'Trailern laddas…'}</p>{g.tip&&!rev&&<em>{f.e}</em>}</div></div></div><div className="blside">{rev?<><h1 className="qt">{f.t}</h1><p className="lead">Hade premiär {f.y}</p></>:<h2 className="blq">Vilken film hör du?</h2>}<Opts g={g} list={g.o} right={rev?f.t:null}/><Answered g={g} show={show}/></div></div>};

// — Pusselracet —
const BILD=[...(credits as any[]).map(x=>({...x,src:'/img/'+x.file})),...(geo as any[]).map(x=>({...x,src:'/geo/'+x.file}))];
const perm=(n:number)=>{const a=[...Array(n*n).keys()];for(let t=0;t<200;t++){const p=shuffle(a);if(p.filter((v,i)=>v===i).length<=(n>3?1:0))return p}return [...a.slice(1),a[0]]};
const right=(p:number[])=>p.filter((v,i)=>v===i).length;
class Pussel{
  step='val';own=false;imgs:any[]=[];i=-1;n=3;bo:any={};fin:string[]=[];cur:any=null;up:any={};votes:any={};t0=0;pt:any={};
  constructor(public api:any){}
  get ans(){return this.step==='ladda'?this.up:this.votes}
  start(){this.api.music('lobby');const h=this.api.host();if(!h)return this.choose(false);this.api.countdown(30000,()=>this.choose(false));this.api.refresh()}
  choose(own:boolean){if(this.step!=='val')return;this.own=own;if(!own)return this.ready();this.step='ladda';this.api.countdown(90000,()=>this.ready());this.api.refresh()}
  check(){if(this.step==='ladda'&&human(this.api).every((p:any)=>this.up[p.id]))this.ready();if(this.step==='vem'&&this.voters().every((p:any)=>this.votes[p.id]))this.show()}
  ready(){this.api.stopCountdown();const mine=Object.entries(this.up).filter(([,v]:any)=>v.src).map(([id,v]:any)=>({id:v.iid,by:id,src:v.src}));if(this.own&&!mine.length)this.own=false;this.imgs=this.own?shuffle(mine).slice(0,6):take(this.api,'pussel',BILD,3);this.step='lek';this.api.music('action');this.next()}
  next(){this.i++;if(this.i>=this.imgs.length)return this.api.end();this.cur=this.imgs[this.i];this.n=this.own?3:this.i?4:3;this.fin=[];this.votes={};this.pt={};const p=perm(this.n);this.bo={};for(const q of this.api.online())this.bo[q.id]=[...p];this.step='lek';this.t0=this.api.now();this.api.countdown(this.n>3?100000:75000,()=>this.stop());this.api.refresh()}
  put(p:string,a:number[]){this.bo[p]=a;if(right(a)===a.length&&!this.fin.includes(p)){this.fin.push(p);const s=RANK[this.fin.length-1]||60;this.pt[p]=s;this.api.award(p,s);this.api.sfx(this.fin.length===1?'fanfare':'correct');if(this.api.online().every((q:any)=>this.fin.includes(q.id)||!this.bo[q.id]))return this.api.after(900,()=>this.stop());if(this.fin.length===1&&this.api.deadline()-Date.now()>25000)this.api.countdown(25000,()=>this.stop())}this.api.refresh()}
  stop(){if(this.step!=='lek')return;this.api.stopCountdown();for(const[p,a] of Object.entries(this.bo) as any)if(!this.fin.includes(p)){this.pt[p]=Math.round(right(a)/a.length*250);this.api.award(p,this.pt[p])}if(this.own&&this.voters().length&&Object.values(this.up).filter((u:any)=>u.src).length>1){this.step='vem';this.api.sfx('reveal');this.api.countdown(15000,()=>this.show())}else return this.show();this.api.refresh()}
  voters(){return this.api.online().filter((p:any)=>p.id!==this.cur?.by)}
  show(){if(this.step==='visa')return;this.api.stopCountdown();this.step='visa';for(const[p,v] of Object.entries(this.votes))if(v===this.cur.by)this.api.award(p,200);this.api.sfx('reveal');this.api.after(6500,()=>this.next());this.api.refresh()}
  timeUp(){if(this.step==='visa')this.next()}
  onLeave(){this.check()}
  onInput(p:string,d:any){
    if(d?.want){const u=this.imgs.find(x=>x.id===d.want);if(u?.src?.startsWith('data:'))this.api.push(p,{t:'img',id:u.id,src:u.src});return}
    if(this.step==='val'){if(p===this.api.host()&&(d.a==='egna'||d.a==='klara'))this.choose(d.a==='egna');return}
    if(this.step==='ladda'){if(this.up[p])return;if(d.a==='nej')this.up[p]={src:null};else if(typeof d.a==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(d.a)&&d.a.length<180000)this.up[p]={src:d.a,iid:'b'+Math.random().toString(36).slice(2,9)};else return;this.api.sfx('pop');this.api.refresh();return this.check()}
    if(this.step==='lek'){const a=d.a,b=this.bo[p];if(!b||this.fin.includes(p)||!Array.isArray(a)||a.length!==b.length||new Set(a).size!==a.length||a.some((v:any)=>!Number.isInteger(v)||v<0||v>=a.length))return;return this.put(p,a)}
    if(this.step==='vem'&&p!==this.cur.by&&!this.votes[p]&&this.up[d.a]?.src){this.votes[p]=d.a;this.api.sfx('tick');this.api.refresh();this.check()}}
  botAt:any={};botTick(p:string,now:number){if(this.step==='lek'){const b=this.bo[p];if(!b||this.fin.includes(p))return true;if(!this.botAt[p]||this.botAt[p]<now-20000)this.botAt[p]=now+rnd(3000,6000);if(now>this.botAt[p]){this.botAt[p]=now+rnd(2600,6200)*(this.n>3?.8:1);const a=[...b],w=a.map((v,i)=>v===i?-1:i).filter(i=>i>=0);if(w.length){const i=w[Math.random()*w.length|0],j=a.indexOf(i);[a[i],a[j]]=[a[j],a[i]];this.put(p,a)}}return true}
    if(this.step==='vem'&&p!==this.cur.by&&!this.votes[p]){if(this.botAt['v'+p]!==this.i){this.botAt['v'+p]=this.i;this.botAt['w'+p]=now+rnd(1500,6000)}else if(now>this.botAt['w'+p]){const o=Object.keys(this.up).filter(k=>this.up[k].src);this.onInput(p,{a:o[Math.random()*o.length|0]})}}return true}
  phone(p:string){
    if(this.step==='val')return p===this.api.host()?{k:'actions',key:'val',title:'Vilka bilder ska ni pussla?',body:'Med egna bilder väljer alla en bild ur telefonens galleri. Efter varje pussel gissar ni vems den var.',btns:[{id:'egna',label:'📱 Våra egna bilder'},{id:'klara',label:'🌍 Färdiga bilder'}]}:{k:'wait',key:'val',msg:'Spelledaren väljer bilder',big:'🧩'};
    if(this.step==='ladda')return this.up[p]?{k:'wait',key:'lk',msg:this.up[p].src?'Bilden är inlagd ✓':'Du hoppade över',sub:'Väntar på de andra. Håll din bild hemlig!',big:'🤫'}:{k:'upload',key:'ladda'};
    const c=this.cur;if(this.step==='lek'){const b=this.bo[p];if(!b)return{k:'wait',msg:'Du är med på nästa bild',big:'🧩',key:'x'};if(this.fin.includes(p))return{k:'wait',key:'f'+this.i,msg:`Klar på plats ${this.fin.indexOf(p)+1}!`,sub:`+${this.pt[p]}`,big:'🧩'};return{k:'pussel',key:'p'+this.i,n:this.n,src:this.own?null:c.src,iid:c.id,p:b}}
    if(this.step==='vem')return p===c.by?{k:'wait',key:'m'+this.i,msg:'Det är din bild!',sub:'Håll masken',big:'😶'}:{k:'choice',key:'v'+this.i,prompt:'Vems bild är det?',grid:1,opts:Object.keys(this.up).filter(k=>this.up[k].src).map(k=>({id:k,label:nm(this.api,k)})).filter(o=>o.id!==p),sel:this.votes[p]||null};
    return{k:'wait',key:'r'+this.i,msg:`+${(this.pt[p]||0)+(this.own&&this.votes[p]===c.by?200:0)}`,sub:this.own?`Bilden var från ${nm(this.api,c.by)}`:c.name,big:'🧩'}}
}
const Mini=React.memo(function Mini({im,p,n,k}:any){const r=useRef<HTMLCanvasElement>(null);useEffect(()=>{const c=r.current;if(!c||!im)return;const x=c.getContext('2d')!,S=c.width/n,Q=im.width/n;x.clearRect(0,0,c.width,c.height);p.forEach((v:number,i:number)=>x.drawImage(im,v%n*Q,(v/n|0)*Q,Q,Q,i%n*S+1,(i/n|0)*S+1,S-2,S-2))},[im,k]);return <canvas ref={r} width={240} height={240}/>});
/** Beskär bilden till en kvadrat en gång, så att alla små bräden kan ritas snabbt. */
function useSquare(src:string){const[c,set]=useState<any>(null);useEffect(()=>{set(null);if(!src)return;const i=new Image();let live=true;i.onload=()=>{if(!live)return;const q=document.createElement('canvas');q.width=q.height=480;const m=Math.min(i.naturalWidth,i.naturalHeight);q.getContext('2d')!.drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)*.4,m,m,0,0,480,480);set(q)};i.src=src;return()=>{live=false}},[src]);return c}
function PusselTv({g,show}:any){const c=g.cur,im=useSquare(c?.src||'');
  if(g.step==='val')return <Stage kicker="Pusselracet" title="Vilka bilder ska ni pussla?"><p className="lead">Spelledaren väljer mellan färdiga bilder och bilder från era telefoner.</p><div className="emoji">🧩</div></Stage>;
  if(g.step==='ladda')return <Stage kicker="Pusselracet · egna bilder" title="Välj en bild ur galleriet"><p className="lead">Ju konstigare desto bättre. Bilderna försvinner när spelet är slut.</p><div className="ansrow big2">{show.players.filter((p:any)=>!p.bot).map((p:any)=><span key={p.id} className={g.up[p.id]?'in':''} style={{borderColor:p.color}}><Av p={p}/></span>)}</div></Stage>;
  const ids=Object.keys(g.bo),lek=g.step==='lek',by=nameOf(show,c.by);
  return <div className={'ny puss '+g.step}><div className="nybar"><b>Pusselracet {g.i+1}/{g.imgs.length}</b></div><div className="pmain" key={g.i}><div className="pbig">{lek||!im?<img src={c.src} alt=""/>:<img src={c.src} alt="" className="full"/>}</div>{lek?<p>Så ska det bli</p>:g.step==='vem'?<h2>Vems bild är det?</h2>:<h2>{g.own?<><Av p={by}/> {by?.name}s bild!</>:c.name}</h2>}{!g.own&&g.step==='visa'&&<small>{c.author} · {c.license}</small>}{g.step==='vem'&&<Answered g={g} show={show}/>}</div>
    <div className={'pgrid n'+ids.length}>{ids.map((id:string)=>{const p=nameOf(show,id);if(!p)return null;const k=g.fin.indexOf(id),ok=right(g.bo[id]);return <div key={id} className={k>=0?'done':''} style={{'--c':p.color} as any}><Mini im={im} p={g.bo[id]} n={g.n} k={g.bo[id].join()}/><span><Av p={p}/>{p.name}<b>{lek?(k>=0?`${k+1}:a`.replace('3:a','3:e').replace(/([4-9]|1\d):a/,'$1:e'):`${ok}/${g.n*g.n}`):`+${(g.pt[id]||0)+(g.step==='visa'&&g.own&&g.votes[id]===c.by?200:0)}`}</b></span></div>})}</div></div>}

// — Rita perfekt —
class Rita extends RB{
  mood='lobby';revealMs=9000;draft:any={};rows:any[]=[];
  setup(){const L=(a:Form[],k:string,n:number)=>take(this.api,k,a,n);const f=FORMER;this.items=[f[0],...L(f.slice(1,3),'rita1',1),...L(f.slice(3,8),'rita2',this.api.n(2)),...L(f.slice(8),'rita3',this.api.n(2,1,1))]}
  begin(){this.draft={};this.rows=[];this.qms=this.cur.secs*1000}
  pts(a:any){return Array.isArray(a)&&a.length>=8&&a.length<=240&&a.every((q:any)=>Array.isArray(q)&&q.length===2&&Number.isFinite(q[0])&&Number.isFinite(q[1])&&Math.abs(q[0])<3&&Math.abs(q[1])<3)}
  ok(a:any){return this.pts(a)}
  onInput(p:string,d:any){if(this.phase==='q'&&d?.dr!==undefined){if(this.pts(d.dr))this.draft[p]=d.dr;return}super.onInput(p,d)}
  score(){for(const[p,a] of Object.entries(this.draft))if(!(p in this.ans))this.ans[p]={v:a,t:this.qms};this.rows=Object.entries(this.ans).map(([id,a]:any)=>({id,v:a.v,...bedom(a.v,this.cur)})).sort((a,b)=>b.pct-a.pct);this.rows.forEach((r,i)=>{r.s=r.pct*8+(i===0&&r.pct>20?200:0);this.api.award(r.id,r.s)})}
  ba:any={};botTick(p:string,now:number){if(this.phase!=='q'||p in this.ans)return true;const k=p+this.idx;if(!this.ba[k])this.ba[k]=now+rnd(3500,8000);else if(now>this.ba[k])this.onInput(p,{a:darr(this.cur,rnd(.1,.55))});return true}
  ask(p:string){return p in this.ans?{k:'wait',msg:'Inskickat ✓',sub:'Väntar på de andra',big:'✍️'}:{k:'forma',namn:this.cur.namn}}
  result(p:string){const r=this.rows.find(x=>x.id===p),i=this.rows.indexOf(r);return{k:'wait',key:'r'+this.idx,msg:r?`${r.pct} procent`:'Ingen teckning',sub:r?`Plats ${i+1} · +${r.s}`:'',big:i===0?'👑':'✍️'}}
}
const sv=(p:any[],z=false)=>p.length?'M'+p.map(q=>`${(q[0]*100).toFixed(1)} ${(q[1]*100).toFixed(1)}`).join('L')+(z?'Z':''):'';
function Pct({to,delay}:any){const[n,set]=useState(0);useEffect(()=>{let r=0,t0=0;const go=(t:number)=>{t0=t0||t;const k=clamp((t-t0-delay)/1400,0,1);set(Math.round(to*(1-(1-k)**3)));if(k<1)r=requestAnimationFrame(go)};r=requestAnimationFrame(go);return()=>cancelAnimationFrame(r)},[]);return <>{n}</>}
const box=(r:any)=>{const a=[...r.v,...r.mall],xs=a.map((q:any)=>q[0]*100),ys=a.map((q:any)=>q[1]*100);if(!xs.length)return '0 0 100 100';const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),s=Math.max(x1-x0,y1-y0,10)*1.14;return `${((x0+x1)/2-s/2).toFixed(1)} ${((y0+y1)/2-s/2).toFixed(1)} ${s.toFixed(1)} ${s.toFixed(1)}`};
const RitaTv=({g,show}:any)=>{const f=g.cur;if(!f)return null;if(g.phase==='q')return <Stage kicker={`Rita perfekt ${g.idx+1}/${g.items.length}`} title={`Rita ${f.namn}`}><p className="lead">I ett enda drag, med fingret. Datorn mäter hur likt det blev.</p><div className="rpen" key={f.id}>✍️</div><Answered g={g} show={show}/></Stage>;
  const n=g.rows.length;return <div className="ny rita"><div className="nybar"><b>Rita perfekt {g.idx+1}/{g.items.length}</b><p><span>{f.namn}</span></p></div>{n?<div className={'rgrid n'+n}>{g.rows.map((r:any,i:number)=>{const p=nameOf(show,r.id),d=(n-1-i)*180;return <div key={r.id} className={i===0?'win':''} style={{animationDelay:i*.07+'s'}}><svg viewBox={box(r)}><path className="mall" d={sv(r.mall,true)} style={{animationDelay:1.5+d/1000+'s'}}/><path className="strek" pathLength={1} d={sv(r.v)} style={{stroke:p?.color}}/></svg><b><Pct to={r.pct} delay={d}/>%</b><span>{i===0&&<i>👑</i>}<Av p={p}/>{p?.name}</span></div>})}</div>:<h1 className="qt" style={{margin:'auto'}}>Ingen ritade något</h1>}</div>};

// — Emojitolken —
const ALLA=Object.entries(EMOJIT).flatMap(([k,l])=>l.map(t=>({k,t})));const PSET=new Set(PALETT.flatMap(p=>p.e));
class Tolk{
  step='skriv';au:any[]=[];i=-1;votes:any={};cur:any=null;t0=0;hit:string[]=[];
  constructor(public api:any){}
  get ans(){return this.step==='skriv'?Object.fromEntries(this.au.filter(a=>a.ok).map(a=>[a.id,1])):this.votes}
  start(){this.api.music('lobby');const on=this.api.online(),l=[...shuffle(on.filter((p:any)=>!p.bot)),...shuffle(on.filter((p:any)=>p.bot))].slice(0,8);const T=take(this.api,'tolk',ALLA,l.length),B=take(this.api,'emoji',EMOJI,l.length);this.au=l.map((p:any,i:number)=>p.bot?{id:p.id,k:'Film, serie eller låt',t:B[i].a,o:shuffle([B[i].a,...B[i].w.slice(0,3)]),e:[B[i].emoji],ok:true}:{id:p.id,...T[i],o:shuffle([T[i].t,...shuffle(EMOJIT[T[i].k].filter(x=>x!==T[i].t)).slice(0,3)]),e:[],ok:false});this.api.countdown(80000,()=>this.begin());this.api.refresh();this.check()}
  me(p:string){return this.au.find(a=>a.id===p)}
  check(){if(this.step==='skriv'){const on=new Set(this.api.online().map((p:any)=>p.id));if(this.au.every(a=>a.ok||!on.has(a.id)))this.api.after(700,()=>this.begin())}else if(this.step==='gissa'&&this.voters().every((p:any)=>p.id in this.votes))this.show()}
  begin(){if(this.step!=='skriv')return;this.api.stopCountdown();this.au=shuffle(this.au.filter(a=>a.e.length));if(!this.au.length)return this.api.end();this.next()}
  next(){this.i++;if(this.i>=this.au.length)return this.api.end();this.cur=this.au[this.i];this.votes={};this.hit=[];this.step='gissa';this.t0=this.api.now();this.api.sfx('swoosh');this.api.countdown(18000,()=>this.show());this.api.refresh()}
  voters(){return this.api.online().filter((p:any)=>p.id!==this.cur?.id)}
  show(){if(this.step!=='gissa')return;this.api.stopCountdown();this.step='visa';this.hit=[];for(const[p,v] of Object.entries(this.votes) as any)if(v.v===this.cur.t){this.hit.push(p);v.s=pts(v.t,18000,700);this.api.award(p,v.s)}this.api.award(this.cur.id,this.hit.length*200);this.api.sfx(this.hit.length?'correct':'wrong');this.api.after(6000,()=>this.next());this.api.refresh()}
  onLeave(){this.check()}
  onInput(p:string,d:any){if(this.step==='skriv'){const a=this.me(p);if(!a||a.ok||!Array.isArray(d.a||d.dr))return;const e=(d.a||d.dr).filter((x:any)=>PSET.has(x)).slice(0,7);if(d.dr){a.e=e;return}if(!e.length)return;a.e=e;a.ok=true;this.api.sfx('pop');this.api.refresh();return this.check()}
    if(this.step==='gissa'&&p!==this.cur.id&&!(p in this.votes)&&this.cur.o.includes(d.a)){this.votes[p]={v:d.a,t:this.api.now()-this.t0};this.api.sfx('tick');this.api.refresh();this.check()}}
  phone(p:string){const a=this.me(p),c=this.cur;if(this.step==='skriv')return !a?{k:'wait',msg:'De andra skriver med emojis',big:'🤔',key:'v'}:a.ok?{k:'wait',key:'ok',msg:'Inskickat ✓',sub:a.e.join(' '),big:'🤐'}:{k:'emojis',key:'skriv',title:a.t,cat:a.k};if(p===c.id)return{k:'wait',key:'m'+this.i+this.step,msg:this.step==='visa'?`${this.hit.length} gissade rätt`:'Det här är din!',sub:this.step==='visa'?`+${this.hit.length*200}`:'Säg ingenting',big:this.step==='visa'?'🎉':'🤐'};const v=this.votes[p];if(this.step==='gissa')return{k:'choice',key:'g'+this.i,prompt:c.k,opts:c.o.map((o:string)=>({id:o,label:o})),sel:v?.v};return{k:'wait',key:'r'+this.i,msg:v?.s?`Rätt! +${v.s}`:v?'Fel':'Inget svar',sub:c.t,big:v?.s?'✅':'❌'}}
}
const seg=(s:string)=>{try{return Array.from(new (Intl as any).Segmenter('sv',{granularity:'grapheme'}).segment(s),(x:any)=>x.segment).filter((x:any)=>x.trim())}catch{return Array.from(s).filter(x=>x.trim()&&x!=='\ufe0f')}};
const TolkTv=({g,show}:any)=>{if(g.step==='skriv')return <Stage kicker="Emojitolken" title="Översätt till emojis"><p className="lead">Alla har fått något hemligt på telefonen. Förklara det med högst sju emojis.</p><div className="emoji">🤔➡️😎</div><Answered g={g} show={show}/></Stage>;const c=g.cur,p=nameOf(show,c.id),rev=g.step==='visa',l=c.e.flatMap((x:string)=>PSET.has(x)?[x]:seg(x));return <Stage kicker={`Emojitolken ${g.i+1}/${g.au.length} · ${c.k}`} title=""><div className="tolkw"><Av p={p}/> {p?.name} menar</div><div className="tolk" key={g.i}>{l.map((x:string,i:number)=><span key={i} style={{animationDelay:.15+i*.22+'s'}}>{x}</span>)}</div><Opts list={c.o} right={rev?c.t:null} g={{ans:g.votes,api:g.api}}/>{!rev&&<Answered g={g} show={show}/>}{rev&&<p className="lead">{g.hit.length?`${plural(g.hit.length,'person','personer')} förstod`:'Ingen förstod ett dugg'}</p>}</Stage>};

// — Rättegången —
class Ratt{
  step='in';i=-1;n=3;ord:any[]=[];br:string[]=[];ank:any=null;akl:any=null;bev:string[]=[];fors:string[]=[];shown:string[]=[];votes:any={};guilty=false;c=[0,0];straff='';pro:any=null;pc:any={};pt=0;
  constructor(public api:any){}
  get ans(){return this.votes}
  start(){this.api.music('tense');this.ord=shuffle(human(this.api));if(this.ord.length<2)this.ord=shuffle(this.api.online());this.n=Math.min(5,Math.max(2,this.ord.length));this.br=take(this.api,'brott',BROTT,this.n);this.next()}
  next(){this.i++;if(this.i>=this.n)return this.api.end();const L=this.ord.length;this.ank=this.ord[this.i%L];this.akl=this.ord[(this.i+1)%L];this.bev=take(this.api,'bevis',BEVIS,3);this.fors=take(this.api,'forsvar',FORSVAR,3);this.shown=[];this.votes={};this.pro=null;this.pc={};this.step='in';this.api.sfx('gavel');this.api.countdown(14000,()=>this.talk('akl'));this.api.refresh()}
  talk(s:string){this.step=s;this.shown=[];this.api.sfx('gavel');this.api.countdown(40000,()=>s==='akl'?this.talk('for'):this.vote());this.api.refresh()}
  jury(){return this.api.online().filter((p:any)=>p.id!==this.ank.id&&p.id!==this.akl.id)}
  vote(){this.step='rost';this.api.countdown(20000,()=>this.dom());this.api.refresh();if(!this.jury().length)this.dom()}
  dom(){if(this.step!=='rost')return;this.api.stopCountdown();this.step='trum';this.api.sfx('roll');const v=Object.values(this.votes);this.c=[v.filter(x=>x==='s').length,v.filter(x=>x==='o').length];this.guilty=this.c[0]>this.c[1];this.straff=take(this.api,this.guilty?'straff':'friad',this.guilty?STRAFF:FRIAD,1)[0];this.api.after(2800,()=>{this.step='dom';this.api.sfx('gavel');this.api.award(this.guilty?this.akl.id:this.ank.id,700);const w=this.guilty?'s':'o';for(const[p,x] of Object.entries(this.votes))if(x===w)this.api.award(p,250);this.api.after(700,()=>this.api.sfx(this.guilty?'wrong':'fanfare'));this.api.after(8500,()=>this.next())});this.api.refresh()}
  onLeave(p:string){if(this.step==='akl'&&p===this.akl?.id)this.talk('for');else if(this.step==='for'&&p===this.ank?.id)this.vote();else this.check()}
  check(){if(this.step==='rost'&&this.jury().every((p:any)=>this.votes[p.id]))this.dom()}
  speaker(){return this.step==='akl'?this.akl:this.step==='for'?this.ank:null}
  onInput(p:string,d:any){const a=d?.a;const sp=this.speaker();
    if(sp&&p===sp.id){const L=this.step==='akl'?this.bev:this.fors;if(a==='klar')return this.step==='akl'?this.talk('for'):this.vote();if(Number.isInteger(a)&&L[a]&&!this.shown.includes(L[a])){this.shown.push(L[a]);this.api.sfx('stinger');this.api.refresh()}return}
    if(sp&&a==='protest'){const n=Date.now();if((this.pc[p]||0)>=2||n-this.pt<5000)return;this.pc[p]=(this.pc[p]||0)+1;this.pt=n;const q=this.pro={id:p,n};this.api.sfx('gavel');this.api.after(2600,()=>{if(this.pro===q)this.pro=null});this.api.refresh();return}
    if(this.step==='in'&&a==='klar'&&(p===this.akl.id))return this.talk('akl');
    if(this.step==='rost'&&(a==='s'||a==='o')&&!this.votes[p]&&this.jury().some((x:any)=>x.id===p)){this.votes[p]=a;this.api.sfx('tick');this.api.refresh();this.check()}}
  phone(p:string){const A=p===this.ank?.id,K=p===this.akl?.id,k=this.step+this.i,brott=this.br[this.i];
    if(this.step==='in')return A?{k:'wait',key:k,msg:'Du är åtalad!',sub:`Du ska ha ${brott}. Dina ursäkter: ${this.fors.join(' · ')}`,big:'😰'}:K?{k:'actions',key:k,title:`Du är åklagare mot ${this.ank.name}`,body:`Dina bevis: ${this.bev.join(' · ')}. Väv in dem i ditt tal.`,btns:[{id:'klar',label:'Jag är redo'}]}:{k:'wait',key:k,msg:'Du sitter i juryn',sub:'Lyssna noga. Du får protestera högt två gånger.',big:'🧑‍⚖️'};
    const sp=this.speaker();if(sp){if(p===sp.id){const L=this.step==='akl'?this.bev:this.fors;return{k:'tal',key:k,title:K?'Övertyga juryn!':'Försvara dig!',list:L.map((t,i)=>({i,t,on:this.shown.includes(t)}))}}const left=2-(this.pc[p]||0);return left>0?{k:'actions',key:k+left,title:`${sp.name} talar`,body:A||K?'Störningar är tillåtna.':'Tycker du att det är struntprat?',btns:[{id:'protest',label:`✋ PROTEST! (${left} kvar)`}]}:{k:'wait',key:k+'0',msg:`${sp.name} talar`,sub:'Du har använt dina protester',big:'🤐'}}
    if(this.step==='rost'){if(A||K)return{k:'wait',key:k,msg:'Juryn överlägger',big:'🤞'};return{k:'choice',key:k,prompt:`Är ${this.ank.name} skyldig?`,opts:[{id:'s',label:'👎 Skyldig'},{id:'o',label:'👍 Oskyldig'}],sel:this.votes[p]}}
    if(this.step==='trum')return{k:'wait',key:k,msg:'Domen faller…',big:'🥁'};const win=A?!this.guilty:K?this.guilty:this.votes[p]===(this.guilty?'s':'o');return{k:'wait',key:k,msg:this.guilty?'Skyldig!':'Oskyldig!',sub:win?`+${A||K?700:250}`:'Inga poäng den här gången',big:this.guilty?'🔨':'🕊️'}}
}
function RattTv({g,show}:any){const A=nameOf(show,g.ank?.id)||g.ank,K=nameOf(show,g.akl?.id)||g.akl;if(!A)return null;const sp=g.speaker(),dom=g.step==='dom',pr=g.pro&&nameOf(show,g.pro.id);return <div className={'ny ratt '+g.step}><div className="nybar"><b>Rättegången {g.i+1}/{g.n}</b></div>
  <div className="rcase"><div className={'rper'+(g.step==='akl'?' on':'')}><Av p={K}/><b>{K.name}</b><small>Åklagare</small></div><div className="rmid"><p>{A.name} är åtalad för att ha</p><h1 key={g.i}>{g.br[g.i]}</h1></div><div className={'rper'+(g.step==='for'?' on':'')+(dom?(g.guilty?' dirty':' clean'):'')}><Av p={A}/><b>{A.name}</b><small>Åtalad</small>{dom&&<em>{g.guilty?'SKYLDIG':'FRIAD'}</em>}</div></div>
  {sp&&<div className="rtal" key={g.step}><h2>{g.step==='akl'?'Åklagaren har ordet':'Försvaret har ordet'}</h2><div>{g.shown.map((t:string,i:number)=><article key={t}><small>{g.step==='akl'?`Bevis ${'ABC'[i]}`:'Till sitt försvar'}</small><p>{t}</p></article>)}{!g.shown.length&&<p className="lead">{g.step==='akl'?'Bevisen läggs fram ett i taget.':'Nu ska vi höra en riktigt bra förklaring.'}</p>}</div></div>}
  {g.step==='in'&&<p className="lead rlead">{K.name} gör sig redo att lägga fram bevisen. Resten av er är jury.</p>}
  {g.step==='rost'&&<div className="rtal"><h2>Juryn röstar</h2><div className="ansrow big2">{g.jury().map((p:any)=><span key={p.id} className={g.votes[p.id]?'in':''} style={{borderColor:p.color}}><Av p={p}/></span>)}</div></div>}
  {g.step==='trum'&&<div className="rtal"><div className="rhammer">🥁</div><h2>Domen faller…</h2></div>}
  {dom&&<div className="rtal"><h2 className="rdom">{g.c[0]} röstade skyldig, {g.c[1]} röstade oskyldig</h2><p className="lead">{g.guilty?`${A.name} döms till att ${g.straff}.`:`${A.name} ${g.straff}.`}</p></div>}
  {pr&&<div className="rprot" key={g.pro.n}><b>PROTEST!</b><span><Av p={pr}/> {pr.name}</span></div>}</div>}

// — Heads Up —
const PSEC=60;
class Pann{
  step='val';i=-1;ord:any[]=[];val:string[]=[];kat='';word='';n=0;log:any[]=[];lastT=0;sc:any={};domare='';
  constructor(public api:any){}
  start(){this.api.music('lobby');this.ord=shuffle(human(this.api)).slice(0,8);if(!this.ord.length)return this.api.end();this.next()}
  get h(){return this.ord[this.i]}
  next(){this.i++;if(this.i>=this.ord.length)return this.api.end();if(!this.api.online().some((p:any)=>p.id===this.h.id))return this.next();const K=Object.keys(PANN).filter(k=>k!=='🎲 Blandat');this.val=[...take(this.api,'pann',K,3),'🎲 Blandat'];this.log=[];this.n=0;this.step='val';this.välj();this.api.countdown(20000,()=>this.pick(this.val[3]));this.api.refresh()}
  /** En av de andra trycker rätt eller pass. Den med telefonen i pannan trycker aldrig. */
  välj(){const l=human(this.api).filter((p:any)=>p.id!==this.h?.id);if(!l.some((p:any)=>p.id===this.domare)||this.step==='val')this.domare=l.length?l[this.i%l.length].id:''}
  /** Ett ord i taget, så att inga ord räknas som använda i onödan. */
  ord1(){this.word=take(this.api,'pann2-'+this.kat,PANN[this.kat],1)[0]}
  pick(k:string){if(this.step!=='val'||!this.val.includes(k))return;this.kat=k;this.ord1();this.step='redo';this.api.countdown(8000,()=>{this.step='go';this.lastT=Date.now();this.api.sfx('whistle');this.api.countdown(PSEC*1000,()=>this.stop());this.api.refresh()});this.api.refresh()}
  rätt(){return this.log.filter(x=>x.ok).length}
  stop(){if(this.step!=='go')return;this.step='visa';this.api.stopCountdown();this.api.sfx('siren');const r=this.rätt();this.sc[this.h.id]=r;this.api.award(this.h.id,r*150);for(const p of this.api.online())if(p.id!==this.h.id)this.api.award(p.id,r*30);this.api.after(8500,()=>this.next());this.api.refresh()}
  onLeave(p:string){if(p===this.h?.id&&this.step!=='visa'){this.api.stopCountdown();if(this.step==='go')this.stop();else this.next()}else if(p===this.domare){this.välj();this.api.refresh()}}
  onInput(p:string,d:any){const a=d?.a;if(this.step==='val'&&p===this.h.id)return this.pick(a);if(this.step!=='go'||typeof a!=='string'||p!==this.domare)return;if(a==='undo'){const l=this.log.pop();if(!l)return;this.n++;this.word=l.w;this.lastT=Date.now();this.api.sfx('tick');return this.api.refresh()}const m=/^(ok|pass)(\d+)$/.exec(a);if(!m||+m[2]!==this.n||Date.now()-this.lastT<600)return;this.lastT=Date.now();const ok=m[1]==='ok';this.log.push({w:this.word,ok});this.api.sfx(ok?'correct':'swoosh');this.n++;this.ord1();this.api.refresh()}
  namn(id:string){return this.api.players().find((x:any)=>x.id===id)?.name||'Någon'}
  phone(p:string){const me=p===this.h?.id,k=this.i;if(this.step==='val')return me?{k:'choice',key:'v'+k,prompt:'Din tur! Välj kategori',opts:this.val.map(o=>({id:o,label:o}))}:{k:'wait',key:'v'+k,msg:`${this.h?.name} väljer kategori`,sub:p===this.domare?'Du trycker rätt eller pass den här gången':undefined,big:'🤔'};
    if(this.step==='visa')return{k:'wait',key:'s'+k,msg:`${plural(this.rätt(),'rätt','rätt')}!`,sub:me?'Snart är det nästa persons tur':`+${this.rätt()*30} till dig`,big:'🎉'};
    if(me)return{k:'panna',key:'p'+k,st:this.step,word:this.word,n:this.n,r:this.rätt(),sist:this.log.length?(this.log[this.log.length-1].ok?'ok':'pass'):''};
    if(this.step==='redo')return{k:'wait',key:'r'+k,msg:p===this.domare?'Du är domare':'Gör er redo att förklara',sub:p===this.domare?`Du trycker när ${this.h.name} säger rätt ord.`:`${this.kat}. Säg aldrig själva ordet!`,big:p===this.domare?'🧑‍⚖️':'🗣️'};
    const bot=this.api.players().find((x:any)=>x.id===p)?.bot;if(bot)return{k:'wait',key:'b',msg:'Hejar',big:'🤖'};
    if(p===this.domare)return{k:'dom',key:'d'+k,n:this.n,word:this.word,sub:`Tryck när ${this.h.name} säger rätt ord. Förklara gärna du med!`,r:this.rätt(),kan:this.log.length>0};
    return{k:'dom',key:'e'+k,n:this.n,word:this.word,sub:`Förklara för ${this.h.name} utan att säga ordet. ${this.namn(this.domare)} trycker.`,r:this.rätt(),bara:1}}
}
const PannTv=({g,show}:any)=>{const p=nameOf(show,g.h?.id)||g.h;if(!p)return null;const r=g.log.filter((x:any)=>x.ok).length;return <Stage kicker={`Heads Up ${g.i+1}/${g.ord.length}${g.kat&&g.step!=='val'?' · '+g.kat:''}`} title={g.step==='val'?`${p.name} väljer kategori`:g.step==='redo'?`${p.name}, sätt telefonen i pannan!`:g.step==='go'?`Hjälp ${p.name}!`:`${p.name} klarade ${r}!`}>
  <div className={'pann '+g.step}><div className="phead"><Av p={p}/>{g.step!=='val'&&<i>{g.step==='go'?'?':g.step==='redo'?'📱':'🎉'}</i>}</div>{g.step==='val'&&<div className="pval">{g.val.map((v:string)=><span key={v}>{v}</span>)}</div>}{g.step==='go'&&<div className="bignum" key={r}>{r}</div>}{(g.step==='go'||g.step==='visa')&&<div className="plog">{(g.step==='go'?g.log.slice(-6):g.log).map((x:any,i:number)=><span key={x.w} className={x.ok?'ok':'no'} style={g.step==='visa'?{animationDelay:i*.09+'s'}:undefined}>{x.ok?'✓':'✗'} {x.w}</span>)}</div>}</div>{g.step==='go'&&<p className="lead">Förklara ordet som står i {p.name}s panna. Säg det inte!</p>}{g.step==='redo'&&<p className="lead">Alla andra ser ordet på sin telefon. {nameOf(show,g.domare)?.name||'En kompis'} trycker rätt eller pass.</p>}</Stage>};

export const NYA2G=[
{id:'storm',title:'Hela havet stormar',tag:'Musiken tystnar, sätt dig!',how:'Lyssna på musiken. När den tystnar trycker du så fort du kan för att få en stol. Den som är sist åker ut.',cat:'Musik',icon:'🪑',mins:4,min:3,ny:true,förbered:()=>{import('../tre/storm3d').catch(()=>{});snd.laddaEff()},make:(a:any)=>new Storm(a),Tv:StormTv},
{id:'blund',title:'Blundbion',tag:'Hör trailern, se ingenting',how:'Du hör en filmtrailer, men ridån är stängd. Gissa filmen så snabbt du kan.',cat:'Bild',icon:'🙈',mins:6,ny:true,make:(a:any)=>new Blund(a),Tv:BlundTv},
{id:'pussel',title:'Pusselracet',tag:'Med era egna bilder',how:'Alla lägger samma pussel på sin telefon. Snabbast vinner. Spelledaren väljer färdiga bilder eller bilder från era gallerier.',cat:'Bild',icon:'🧩',mins:5,ny:true,make:(a:any)=>new Pussel(a),Tv:PusselTv},
{id:'rita',title:'Rita perfekt',tag:'Ett drag, hundra procent',how:'Rita formen i ett enda drag. Datorn mäter hur likt det blev. Kan du rita Sverige?',cat:'Party',icon:'✍️',mins:4,ny:true,make:(a:any)=>new Rita(a),Tv:RitaTv},
{id:'tolk',title:'Emojitolken',tag:'Säg det med emojis',how:'Du får något hemligt och ska förklara det med emojis. De andra gissar vad du menar.',cat:'Party',icon:'🤔',mins:5,min:3,ny:true,make:(a:any)=>new Tolk(a),Tv:TolkTv},
{id:'ratt',title:'Rättegången',tag:'Skyldig eller oskyldig?',how:'En spelare är åtalad för ett löjligt brott. Åklagaren och den åtalade håller varsitt tal. Juryn dömer.',cat:'Party',icon:'⚖️',mins:9,min:3,humans:2,ny:true,make:(a:any)=>new Ratt(a),Tv:RattTv},
{id:'pann',title:'Heads Up',tag:'Telefonen i pannan',how:'Sätt telefonen i pannan. De andra förklarar ordet som står på den, och du gissar så många du hinner.',cat:'Party',icon:'📱',mins:7,min:2,humans:2,ny:true,make:(a:any)=>new Pann(a),Tv:PannTv},
];
