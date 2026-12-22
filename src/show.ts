import {QUIPS} from './content/quips';import {rs} from './rand';import {openPipe,Pipe} from './net';import {Player,Inst,GameDef,Api} from './types';import {GAMES,byId} from './games';import {snd} from './audio';import {stopBuf} from './games/rev';import {say,hasVoice,LINES,hush} from './host';import {setPaused} from './bg';import {stopSong} from './games/songs';import {resefilm} from './games/media';import {botAct,botInfo,resetBots} from './games/bots';import {MISSIONS,ROASTS} from './games/extras';import {wake} from './net';import {keepAwake} from './devices';
const TEAM=[{name:'Lag Guld',color:'#ffc23d'},{name:'Lag Korall',color:'#ff5d5d'},{name:'Lag Is',color:'#4fd1ff'},{name:'Lag Lime',color:'#a6e84a'}];
const COL=['#ffc23d','#ff5d5d','#4fd1ff','#a6e84a','#ff8bd2','#b794ff','#ff9b42','#3ee6b8','#f2f2f2','#7da2ff','#e6e04d','#d07bff'];
/** Samma figurer som telefonen väljer bland (Phone.tsx). */
const FIG='🦊 🐸 🦉 🐙 🦄 🐯 🐼 🐵 🦁 🐧 🦖 🐢 🦩 🐝 👽 👻 🌶️ 🍕 🍷'.split(' ');
const KEY='ks-host-v1';const FAST=+(new URLSearchParams(location.search).get('fast')||1);const rnd=(s:string)=>Array.from({length:4},()=>s[Math.random()*s.length|0]).join('');
declare const __BUILD__:string;
/** Alla apparater går igenom samma blandade ordning, och startpunkten flyttas med klockan.
 *  Då får en annan tv eller en rensad webbläsare inte samma klipp som nyss spelades, trots att minnet bara finns lokalt. */
function walk(k:string,n:number){let h=5381;for(let i=0;i<k.length;i++)h=(h*33^k.charCodeAt(i))>>>0;const next=()=>{h=(h+0x6D2B79F5)>>>0;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};const p=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=next()*(i+1)|0;[p[i],p[j]]=[p[j],p[i]]}const off=Math.floor(n*((Date.now()%26280000)/26280000));const o=new Array(n);p.forEach((v,i)=>{o[v]=(i-off+n)%n});return o}
export class Show{
  code='';ver=0;subs=new Set<()=>void>();players:Player[]=[];stage:'lobby'|'intro'|'game'|'result'|'reveal'='lobby';mode:'solo'|'team'='solo';teamCount=2;langd:'kort'|'normal'|'lang'='normal';hls:any[]=[];
  total:Record<string,number>={};rawS:Record<string,number>={};def:GameDef|null=null;inst:Inst|null=null;queue:string[]=[];qi=0;match=false;history:any[]=[];
  dl=0;dlFn:any=null;timers:any[]=[];room:Pipe|null=null;pipes=new Map<string,{p:Pipe,last:string,seq:number,ids:Set<number>,lastSend:number}>();lastRes:any=null;loop:any=0;lastTick=0;dirty=false;usedPools:Record<string,number[]>={};revealStep=-1;error='';
  constructor(){
    let s:any=null;try{s=JSON.parse(localStorage.getItem(KEY)||'null')}catch{}
    if(s&&typeof s.code==='string'&&s.code.length===4&&Array.isArray(s.players)&&Date.now()-s.at<6*3600e3){this.code=s.code;this.players=s.players.filter((p:Player)=>p&&p.id&&!p.bot).map((p:Player)=>({...p,connected:false}));this.mode=s.mode==='team'?'team':'solo';this.langd=['kort','lang'].includes(s.langd)?s.langd:'normal';this.teamCount=[2,3,4].includes(s.teamCount)?s.teamCount:2;this.total=s.total&&typeof s.total==='object'?s.total:{};this.queue=(Array.isArray(s.queue)?s.queue:[]).filter((i:string)=>byId(i));this.qi=+s.qi||0;this.match=!!s.match&&this.queue.length>0;this.history=Array.isArray(s.history)?s.history:[]}
    else this.code=rnd('ABCDEFGHJKLMNPQRSTUVWXYZ');
    try{this.usedPools=JSON.parse(localStorage.getItem('ks-used-v1')||'{}')||{}}catch{}
    this.room=openPipe('r:'+this.code,m=>this.onRoom(m));
    this.players.forEach(p=>this.pipe(p.id));
    this.lastTick=performance.now();
    this.loop=setInterval(()=>this.frame(),33);
    keepAwake();const up=()=>{if(document.visibilityState==='visible'){wake();this.lastTick=performance.now();this.pushAll(true)}};document.addEventListener('visibilitychange',up);window.addEventListener('online',up);window.addEventListener('pagehide',()=>{if(this.saveAt)this.saveNow()});
    let maf:any=null;try{maf=JSON.parse(localStorage.getItem('ks-maf-v1')||'null')}catch{}
    if(maf&&maf.s&&maf.code===this.code&&Date.now()-maf.at<3*3600e3)setTimeout(()=>this.resumeMaf(maf),1200);
    else if(this.match&&this.queue.length&&this.qi<this.queue.length)setTimeout(()=>this.intro(this.queue[this.qi]),1200);
  }
  /** Sparar högst ett par gånger per sekund. Selfies gör rummet stort och spara blockerar bilden. */
  saveAt=0;save(){if(!this.saveAt)this.saveAt=Date.now()+400}
  saveNow(){this.saveAt=0;try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),code:this.code,players:this.players,mode:this.mode,langd:this.langd,teamCount:this.teamCount,total:this.total,queue:this.queue,qi:this.qi,match:this.match,history:this.history}));localStorage.setItem('ks-used-v1',JSON.stringify(this.usedPools))}catch{}}
  bump(){this.ver++;this.subs.forEach(f=>f());this.dirty=true}
  sub=(f:()=>void)=>{this.subs.add(f);return()=>{this.subs.delete(f)}};
  frame(){
    const n=performance.now(),dt=Math.min(.1,(n-this.lastTick)/1000)*FAST;this.lastTick=n;const w=Date.now();
    this.players.forEach(p=>{if(p.bot)p.seen=w;const c=w-p.seen<9000;if(c!==p.connected){p.connected=c;if(!c){try{this.inst?.onLeave?.(p.id)}catch(e){console.error(e)}try{this.rtcs.get(p.id)?.close()}catch{}this.rtcs.delete(p.id)}this.bump()}});
    if(this.dl&&w>=this.dl){const f=this.dlFn;this.dl=0;this.dlFn=null;try{f?.()}catch(e){this.fail(e)}this.bump()}
    if(this.stage==='game'&&this.inst?.tick&&!this.paused)try{this.inst.tick(dt)}catch(e){this.fail(e)}
    if(this.stage==='game'&&this.inst&&++this.botTick%2===0)for(const p of this.players)if(p.bot)try{botAct(this.inst,p.id,w,FAST)}catch(e){console.error(e)}
    if(this.dirty&&w-this.pushed>=80){this.dirty=false;this.pushed=w;this.pushAll(false)}
    this.pipes.forEach((x,id)=>{if(w-x.lastSend>2500)this.push(id,true)});
    if(this.saveAt&&w>=this.saveAt)this.saveNow();
    if(w-this.woke>5000){this.woke=w;wake()}
  }
  pushed=0;woke=0;fail(e:any){console.error(e);this.error=String(e);this.bump();if(this.stage==='game'||this.stage==='intro')try{this.endGame()}catch(x){console.error(x);this.toLobby()}}
  pipe(id:string){
    if(this.pipes.has(id))return this.pipes.get(id)!;
    const x={p:null as any,last:'',seq:0,ids:new Set<number>(),lastSend:0};
    x.p=openPipe(`p:${this.code}:${id}`,m=>this.onPlayer(id,m),ok=>{if(ok)this.push(id,true)});this.pipes.set(id,x);return x;
  }
  onRoom(m:any){
    if(m.t!=='hello'||typeof m.pid!=='string'||!m.pid||m.pid.length>40)return;
    let p=this.players.find(x=>x.id===m.pid);
    if(!p){
      // Rummet fullt: en dator får lämna plats åt en riktig person, annars får telefonen veta varför den inte kommer in.
      if(this.players.length>=12&&this.stage==='lobby')this.dropBot();
      if(this.players.length>=12){this.full.add(m.pid);this.pipe(m.pid);this.push(m.pid,true);return}
      this.full.delete(m.pid);
      const taken=new Set(this.players.map(x=>x.color));
      p={id:m.pid,name:String(m.name||'Spelare').slice(0,14),avatar:String(m.avatar||'🙂').slice(0,8),photo:typeof m.photo==='string'&&m.photo.length<30000?m.photo:undefined,color:COL.find(c=>!taken.has(c))||COL[0],team:this.smallest(),connected:true,seen:Date.now()};
      // Två spelare med samma figur går inte att skilja åt på tv:n, så den som kommer sist får en ledig.
      if(!p.photo&&this.players.some(x=>x.avatar===p!.avatar)){const f=FIG.filter(a=>!this.players.some(x=>x.avatar===a));if(f.length)p.avatar=f[Math.random()*f.length|0]}
      this.players.push(p);snd.sfx('join');if(this.players.length===1)say(LINES.welcome());else if(Math.random()<.5)say(LINES.join());
    }else if(m.name){p.name=String(m.name).slice(0,14);p.avatar=String(m.avatar||p.avatar).slice(0,8);if(typeof m.photo==='string'&&m.photo.length<30000)p.photo=m.photo}
    p.seen=Date.now();p.connected=true;this.pipe(p.id);this.save();this.bump();this.push(p.id,true);
  }
  full=new Set<string>();
  /** Nya spelare hamnar i minsta laget, så att bytta lag inte slumpas om när någon ansluter. */
  smallest(){const n=Array.from({length:this.teamCount},(_,t)=>this.players.filter(p=>p.team===t).length);return n.indexOf(Math.min(...n))}
  assignTeams(){this.players.forEach((p,i)=>p.team=i%this.teamCount)}
  onPlayer(id:string,m:any){
    const p=this.players.find(x=>x.id===id);if(!p)return;p.seen=Date.now();const x=this.pipes.get(id)!;
    if(m.t==='ping'){x.p.send({t:'pong',c:m.c,h:Date.now()});return}
    if(m.t==='rtc'){this.rtc(id,x,m);return}
    if(m.t==='s'){if(this.stage==='game')try{this.inst?.onStream?.(id,m.d)}catch(e){console.error(e)}return}
    if(m.t==='in'){
      x.p.send({t:'ack',id:m.id});if(x.ids.has(m.id))return;x.ids.add(m.id);if(x.ids.size>300)x.ids=new Set([...x.ids].slice(-100));
      const d=m.d;
      if(d?.ask){const a=d.ask;if(a.q&&a.a&&a.w?.length===3){this.customQ.push({cat:`Från ${p.name}`,q:String(a.q).slice(0,140),a:String(a.a).slice(0,50),w:a.w.map((x:any)=>String(x).slice(0,50))});this.bump()}return}
      if(d?.vip!==undefined){if(id===this.vip()?.id)this.vipCmd(d);return}
      if(d?.joker){if(this.stage==='game'&&!this.paused)try{this.inst?.joker?.(id)}catch(e){console.error(e)}this.dirty=true;return}
      if(this.stage==='game'&&!this.paused&&d&&typeof d==='object')try{this.inst?.onInput?.(id,d)}catch(e){console.error(e)}
      this.dirty=true;
    }
  }
  boot=Math.random().toString(36).slice(2,8);botTick=0;
  stats:Record<string,any>={};album:any[]=[];customQ:any[]=[];sips=false;missions:Record<string,string>={};lastSip='';
  rtcs=new Map<string,RTCPeerConnection>();
  async rtc(id:string,x:any,m:any){try{if(m.sdp){this.rtcs.get(id)?.close();const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]});this.rtcs.set(id,pc);pc.onicecandidate=e=>{if(e.candidate)x.p.send({t:'rtc',ice:e.candidate})};pc.ondatachannel=e=>{e.channel.onmessage=v=>{const p=this.players.find(q=>q.id===id);if(p)p.seen=Date.now();if(this.stage==='game')try{this.inst?.onStream?.(id,JSON.parse(v.data))}catch{}}};await pc.setRemoteDescription(m.sdp);await pc.setLocalDescription(await pc.createAnswer());x.p.send({t:'rtc',sdp:pc.localDescription})}else if(m.ice)await this.rtcs.get(id)?.addIceCandidate(m.ice)}catch(e){console.warn('rtc',e)}}
  vip(){return this.players.find(p=>p.connected&&!p.bot)}
  stat(p:string,k:string,n:number){const x=this.stats[p]||(this.stats[p]={});x[k]=(x[k]||0)+n}
  addBot(auto=false){if(this.players.length>=12)return;const used=new Set(this.players.map(p=>p.name));let n=0;while(n<10&&used.has(botInfo(n).name))n++;const taken=new Set(this.players.map(x=>x.color)),i={...botInfo(n)};if(this.players.some(x=>x.avatar===i.avatar)){const f=FIG.filter(a=>!this.players.some(x=>x.avatar===a));if(f.length)i.avatar=f[Math.random()*f.length|0]}const sizes=Array.from({length:this.teamCount},(_,t)=>this.players.filter(p=>p.team===t).length);this.players.push({id:'bot'+n+Math.random().toString(36).slice(2,6),...i,color:COL.find(x=>!taken.has(x))||COL[0],team:sizes.indexOf(Math.min(...sizes)),connected:true,seen:Date.now(),bot:true,auto} as any);this.total[this.players[this.players.length-1].id]=this.total[this.players[this.players.length-1].id]||0;}
  dropBot(){const i=this.players.map(p=>!!p.bot).lastIndexOf(true);if(i>=0)this.players.splice(i,1)}
  fit(d:GameDef){let guard=12;while(this.players.length<(d.min||2)&&guard--)this.addBot(true);/* Ojämna antal och ojämna lag går bra: lagpoängen räknas som snitt per person. */}
  skipped=0;vipCmd(d:any){
    if(d.vip==='pause')return this.pause();if(d.vip==='resume')return this.resume();if(this.paused)this.resume();
    const lobby=this.stage==='lobby',n=Date.now();
    if(lobby){
      if(d.vip==='mode'&&(d.v==='solo'||d.v==='team')){this.mode=d.v;this.assignTeams()}
      if(d.vip==='teams'&&[2,3,4].includes(d.v)){this.teamCount=d.v;this.assignTeams()}
      if(d.vip==='bot+')this.addBot();if(d.vip==='bot-')this.dropBot();
      if(d.vip==='sips')this.sips=!this.sips;if(d.vip==='langd'&&['kort','normal','lang'].includes(d.v))this.langd=d.v;
      if(d.vip==='swap'){const p=this.players.find(x=>x.id===d.p);if(p)p.team=(p.team+1)%this.teamCount}
      if(d.vip==='single'&&byId(d.v))this.startSingle(d.v);
      if(d.vip==='match'&&Array.isArray(d.v)){const l=d.v.filter((i:any)=>typeof i==='string'&&byId(i));if(l.length)this.startMatch(l)}
    }
    // Ett dubbeltryck ska bara hoppa ett steg
    if(d.vip==='skip'&&!lobby&&n-this.skipped>700){this.skipped=n;this.next()}
    if(d.vip==='step'&&!lobby&&n-this.skipped>700){this.skipped=n;this.skipStep()}
    if(d.vip==='again'&&this.stage==='result'&&!this.match&&this.def){this.save();this.startSingle(this.def.id);return this.bump()}
    if(d.vip==='lobby'&&!lobby)this.toLobby();
    this.save();this.bump();
  }
  /** Programledaren hoppar över det som pågår: samma sak som att tiden tar slut, så att alla regler i spelet följs. */
  pend:any[]=[];skipStep(){if(this.stage!=='game')return this.next();const f=this.dlFn;try{if(this.dl&&f){this.dl=0;this.dlFn=null;f()}else if(this.pend.length){const p=this.pend.sort((a,b)=>a.at-b.at).shift();clearTimeout(p.h);p.f()}else (this.inst as any)?.timeUp?.()}catch(e){this.fail(e)}this.bump()}
  next(){
    if(this.stage==='intro')this.beginGame();else if(this.stage==='game')this.endGame();else if(this.stage==='result')this.afterResult();else if(this.stage==='reveal')this.toLobby()
  }
  resumeMaf(m:any){const d=byId(m.id||'maffia');if(!d)return;for(const p of m.pl||[])if(!this.players.some(x=>x.id===p.id))this.players.push(p);this.def=d;this.clear();resetBots();this.rawS=Object.fromEntries(m.raw||[]);this.stage='game';try{this.inst=d.make(this.api());(this.inst as any).restore(m)}catch(e){this.fail(e)}this.bump()}
  startSingle(id:string){this.match=false;this.queue=[id];this.qi=0;this.intro(id)}
  startMatch(ids:string[]){
    this.match=true;this.total={};this.history=[];this.stats={};this.album=[];this.players.forEach(p=>this.total[p.id]=0);const ms=[...MISSIONS].sort(rs());this.missions={};this.players.filter(p=>!p.bot).forEach((p,i)=>this.missions[p.id]=ms[i]);
    const q:string[]=[];ids.filter(i=>i!=='allin').forEach((g,i)=>{q.push(g);if((i+1)%3===0)q.push('duel')});if(q[q.length-1]==='duel')q.pop();this.queue=[...q,'missions','allin'];this.qi=0;this.save();this.intro(this.queue[0]);
  }
  intro(id:string){
    const d=byId(id);if(!d){if(this.match&&++this.qi<this.queue.length)return this.intro(this.queue[this.qi]);return this.match?this.reveal():this.toLobby()}this.clear();if(id==='duck')setTimeout(()=>import('./games/duck3d').catch(()=>{}),1500);this.def=d;this.stage='intro';this.inst=null;snd.music(null);snd.sfx('stinger');
    const n=this.players.filter(p=>p.connected&&!p.bot).length;
    if(this.match&&n===0&&this.players.some(p=>!p.bot)){this.timers.push(setTimeout(()=>{if(this.stage==='intro'&&this.match)this.intro(id)},2500));this.bump();return}
    if(n<(d.humans||1)){const m=`${d.title} kräver minst ${d.humans} riktiga personer.`;if(this.match){this.qi++;if(this.qi<this.queue.length)return this.intro(this.queue[this.qi]);return this.reveal()}this.toLobby();say(m);return}
    const before=this.players.length;this.fit(d);resefilm.stopp();try{d.förbered?.(this.api())}catch(e){console.warn('förbered',e)}
    {const t=d.title.replace(/[!?]+$/,'')+'!',full=`${t} ${d.how}`;say(LINES.intro(d.title,d.how),hasVoice(full)?full:t)}if(this.players.length>before)setTimeout(()=>{},0);this.setCd(this.match?15000:20000,()=>this.beginGame());this.bump();
  }
  beginGame(){if(this.stage==='intro')hush();
    if(!this.def)return;this.clear();resetBots();this.hls=[];this.rawS={};this.players.forEach(p=>this.rawS[p.id]=0);this.stage='game';
    try{this.inst=this.def.make(this.api());this.inst.start()}catch(e){this.fail(e)}this.bump();
  }
  /** Sixtens egen kommentar till spelet, om den är inspelad. */
  gameLine(id:string,ok:boolean){const a=(QUIPS[id]||[]).slice(ok?0:3,ok?3:6).filter(hasVoice);return a.length&&Math.random()<.7?a[Math.random()*a.length|0]:''}
  endGame(){
    if(this.stage!=='game'&&this.stage!=='intro')return;let hj:any[]=[];try{hj=[...this.hls,...(this.inst?.hojd?.()||[])]}catch(e){console.error(e)}this.clear();stopSong();stopBuf();snd.music(null);const d=this.def!;if(d.long)try{localStorage.removeItem('ks-maf-v1')}catch{}const final=(d.id==='allin'||!!d.direct)&&this.match;
    const mx=Math.max(1,...Object.values(this.rawS));const rows=this.players.map(p=>{const pts=final?(this.rawS[p.id]||0):Math.round(Math.max(0,this.rawS[p.id]||0)/mx*1000);return{p,pts}}).sort((a,b)=>b.pts-a.pts);
    rows.forEach(r=>this.total[r.p.id]=Math.max(0,(this.total[r.p.id]||0)+r.pts));
    if(this.match&&!final)this.history.push({game:d.title,winner:rows[0]?.p.name,avatar:rows[0]?.p.avatar,pts:rows[0]?.pts});
    this.lastRes={hj:hj.map(h=>({...h,p:this.players.find(p=>p.id===h.id)})).filter(h=>h.p).slice(0,3),rows:rows.map(r=>({id:r.p.id,name:r.p.name,avatar:r.p.avatar,photo:r.p.photo,color:r.p.color,pts:r.pts}))};this.stage='result';if(rows[0]&&!d.direct){this.stat(rows[0].p.id,'wins',1);const low=rows[rows.length-1].p,r=ROASTS[Math.random()*ROASTS.length|0],w=LINES.winSp();this.lastSip=this.sips&&rows.length>1?`${low.name} tar två klunkar. Vatten går också bra.`:'';say(`${rows[0].p.name} vann ${d.title}! ${low.name}: ${r}`,this.gameLine(d.id,true)||(Math.random()<.5?w:r))}this.inst=null;snd.sfx('fanfare');this.qi++;this.save();
    this.setCd(this.match?10000:600000,()=>this.afterResult());this.bump();
  }
  afterResult(){if(this.match&&this.qi<this.queue.length)this.intro(this.queue[this.qi]);else if(this.match)this.reveal();else this.toLobby()}
  reveal(){this.clear();this.stage='reveal';this.revealStep=-1;this.match=false;this.queue=[];this.save();this.bump()}
  toLobby(){resefilm.stopp();try{localStorage.removeItem('ks-maf-v1')}catch{}this.clear();stopSong();stopBuf();this.stage='lobby';this.players=this.players.filter(p=>!(p as any).auto);this.inst=null;this.def=null;this.match=false;this.queue=[];snd.music('lobby');this.save();this.bump()}
  clear(){this.timers.forEach(t=>{clearTimeout(t);clearInterval(t)});this.timers=[];this.pend=[];this.dl=0;this.dlFn=null;this.hålls=0;this.hFn=null;if(this.paused){this.paused=0;this.pFn=null;setPaused(false)}}
  paused=0;pDl=0;pFn:any=null;pAcc=0;
  /** Spelledaren pausar: nedräkning och väntande steg fryses, ljudet tystnar, inmatning ignoreras. */
  /** Fryser klockan medan ljud eller film laddar, utan att pausa det som spelar. */
  hålls=0;hDl=0;hFn:any=null;
  håll(på:boolean){const n=Date.now();if(på){if(this.hålls||this.paused||this.stage!=='game')return;this.hålls=n;if(this.dl){this.hDl=Math.max(0,this.dl-n);this.hFn=this.dlFn;this.dl=0;this.dlFn=null}this.pend.forEach(p=>{clearTimeout(p.h);p.left=Math.max(0,p.at-n)})}
    else{if(!this.hålls)return;this.pAcc+=n-this.hålls;this.hålls=0;if(this.hFn){if(!this.dl){this.dl=n+this.hDl;this.dlFn=this.hFn}this.hFn=null}this.pend.forEach(p=>{const l=p.left;if(l==null)return;p.left=undefined;p.at=n+l;p.h=setTimeout(()=>{this.pend=this.pend.filter(x=>x!==p);p.f()},l);this.timers.push(p.h)})}this.bump()}
  pause(){this.håll(false);if(this.paused||(this.stage!=='game'&&this.stage!=='intro'))return;const n=Date.now();this.paused=n;if(this.dl){this.pDl=Math.max(0,this.dl-n);this.pFn=this.dlFn;this.dl=0;this.dlFn=null}this.pend.forEach(p=>{clearTimeout(p.h);p.left=Math.max(0,p.at-n)});setPaused(true);this.bump()}
  resume(){if(!this.paused)return;const n=Date.now();this.pAcc+=n-this.paused;this.paused=0;if(this.pFn){this.dl=n+this.pDl;this.dlFn=this.pFn;this.pFn=null}this.pend.forEach(p=>{p.at=n+(p.left||0);p.h=setTimeout(()=>{this.pend=this.pend.filter(x=>x!==p);p.f()},p.left||0);this.timers.push(p.h)});setPaused(false);this.bump()}
  setCd(ms:number,f:()=>void){this.dl=Date.now()+ms/FAST;this.dlFn=f}
  safe(f:()=>void){return()=>{try{f();this.bump()}catch(e){this.fail(e)}}}
  api():Api{const s=this;return{
    players:()=>s.players,host:()=>s.vip()?.id,push:(p,m)=>{s.pipes.get(p)?.p.send(m)},online:()=>s.players.filter(p=>p.connected),refresh:()=>s.bump(),award:(p,n)=>{if(Number.isFinite(n))s.rawS[p]=(s.rawS[p]||0)+n},raw:p=>s.rawS[p]||0,
    after:(ms,f)=>{const p:any={at:Date.now()+ms/FAST,f:s.safe(f)};p.h=setTimeout(()=>{s.pend=s.pend.filter(x=>x!==p);p.f()},ms/FAST);s.pend.push(p);s.timers.push(p.h)},every:(ms,f)=>{const g=s.safe(f);s.timers.push(setInterval(()=>{if(!s.paused)g()},ms/FAST))},clearTimers:()=>s.clear(),
    countdown:(ms,f)=>s.setCd(ms,f),deadline:()=>s.dl,stopCountdown:()=>{s.dl=0;s.dlFn=null},håll:(på)=>s.håll(på),now:()=>(s.paused||s.hålls||Date.now())-s.pAcc,stat:(p,k,n)=>s.stat(p,k,n),keep:(src,cap)=>{if(s.album.length<24)s.album.push({src,cap})},custom:()=>s.customQ.splice(0,3),mission:p=>s.missions[p],say:(t,x)=>say(t,x),quip:ok=>{if(Math.random()<.45){const l=s.gameLine(s.def?.id||'',ok);say(l||(ok?LINES.right():LINES.wrong()))}},sfx:n=>snd.sfx(n),music:n=>snd.music(n),end:()=>s.endGame(),
    code:()=>s.code,mode:()=>s.mode,teams:()=>s.teamList(),isFinal:()=>s.match,total:p=>s.total[p]||0,
    n:(b,steg=1,min=1)=>Math.max(min,steg*Math.max(1,Math.round(b*({kort:.6,normal:1,lang:1.6}[s.langd])/steg))),hl:(e,t,id,v)=>{if(s.hls.length<6)s.hls.push({e,t,id,v})},
    used(k,n,pool,only){n=Math.min(n,pool);const all=[...Array(pool).keys()].filter(i=>!only||only(i));let u=s.usedPools[k]||[];const seen=new Set(u),ord=walk(k,pool);let free=all.filter(i=>!seen.has(i)).sort((a,b)=>ord[a]-ord[b]);let list=free.slice(0,n);if(list.length<n){const inAll=new Set(all),got=new Set(list);u=u.filter(i=>!inAll.has(i));free=all.filter(i=>!got.has(i)).sort((a,b)=>ord[a]-ord[b]);list=[...list,...free.slice(0,n-list.length)]}s.usedPools[k]=[...u,...list];s.save();return list},
  }}
  teamList(){return Array.from({length:this.teamCount},(_,i)=>({id:i,...TEAM[i],members:this.players.filter(p=>p.team===i)})).filter(t=>t.members.length)}
  finalRows(){
    if(this.mode==='team')return this.teamList().map(t=>({id:'t'+t.id,name:t.name,avatar:t.members.map(m=>m.avatar).join(''),color:t.color,pts:Math.round(t.members.reduce((a,m)=>a+(this.total[m.id]||0),0)/t.members.length)})).sort((a,b)=>b.pts-a.pts);
    return this.players.map(p=>({id:p.id,name:p.name,avatar:p.avatar,photo:p.photo,color:p.color,pts:this.total[p.id]||0})).sort((a,b)=>b.pts-a.pts);
  }
  view(id:string){
    if(this.full.has(id)&&!this.players.some(x=>x.id===id))return{stage:'lobby',me:{name:'',avatar:'📺',color:'#ffc23d'},vip:false,dl:0,pv:{k:'wait',msg:'Rummet är fullt',sub:'Max 12 spelare. Vänta tills någon lämnar.',big:'🚪'},rate:1,canSkip:false,long:false};
    const p=this.players.find(x=>x.id===id);if(!p)return null;const v=this.vip();const isV=v?.id===id;
    let pv:any;
    if(this.stage==='lobby')pv=isV?{k:'vipLobby',mode:this.mode,teams:this.teamCount,langd:this.langd,n:this.players.length,bots:this.players.filter(x=>x.bot).length,sips:this.sips,list:this.players.map(x=>({id:x.id,name:x.name,avatar:x.avatar,team:x.team}))}:{k:'seeGames',leader:v?.name||'Första spelaren'};
    else if(this.stage==='intro')pv={k:'intro',title:this.def?.title,how:this.def?.how,needs:this.def?.needs};
    else if(this.stage==='game'&&this.inst)try{pv=this.inst.phone(id)}catch(e){console.error(e);pv={k:'wait',msg:'Ett ögonblick'}}
    else if(this.stage==='result'&&isV&&!this.match)pv={k:'igen',key:'igen',title:this.def?.title,pts:this.lastRes?.rows?.find((x:any)=>x.id===id)?.pts};
    else if(this.stage==='result')pv={k:'wait',msg:this.match?'Delresultat':'Resultat',sub:(()=>{const r=this.lastRes?.rows?.find((x:any)=>x.id===id);return r?`${r.pts} poäng i ${this.def?.title}`:''})()};
    else pv=isV?{k:'vipEnd'}:{k:'wait',msg:'Titta på tv:n',sub:'Sanningens ögonblick'};
    const team=this.mode==='team'?TEAM[p.team]:null;
    return{paused:!!this.paused,stage:this.stage,mission:this.match?this.missions[id]:undefined,me:{name:p.name,avatar:p.avatar,color:team?.color||p.color,team:team?.name},vip:isV,dl:this.dl,pv,rate:Math.min(12,Math.floor(70/Math.max(1,this.players.filter(x=>!x.bot).length))),canSkip:isV&&this.stage!=='lobby',long:!!this.def?.long,jk:this.stage==='game'?(()=>{try{return this.inst?.jokerLage?.(id)}catch{return}})():undefined,how:this.stage==='game'&&this.def?[this.def.title,this.def.how]:undefined,b:__BUILD__};
  }
  push(id:string,force:boolean){
    const x=this.pipes.get(id);if(!x)return;const v=this.view(id);if(!v)return;const s=JSON.stringify(v);
    if(!force&&s===x.last)return;x.lastSend=Date.now();x.seq++;if(x.p.send({t:'v',seq:x.seq,boot:this.boot,v}))x.last=s;else x.last=''
  }
  pushAll(f:boolean){this.pipes.forEach((_,id)=>this.push(id,f))}
  resetShow(){this.saveAt=0;try{localStorage.removeItem(KEY)}catch{};location.reload()}
}
export const allGames=GAMES;
