import {isBg,onBg} from './bg';import LJUD from './content/ljud.json';
// All musik och alla ljudeffekter syntetiseras i webbläsaren, så inga rättigheter behövs.
class Snd{
  ctx:AudioContext|null=null;master:GainNode|null=null;cur:string|null=null;timer:any=0;step=0;next=0;on=false;want:string|null=null;
  mg:GainNode|null=null;ducked=false;level=1;token=0;
  ramp(v:number,s:number){if(!this.mg||!this.ctx)return;this.fading=Date.now()+s*1000+200;const g=this.mg.gain,t=this.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+s)}
  /** Tvärt slut utan toning, för spel där tystnaden är signalen. */
  cut(){this.want=null;this.token++;clearInterval(this.timer);this.timer=0;this.cur=null;{const gl=this.src;this.src=null;if(gl)try{gl.stop((this.ctx?.currentTime||0)+.05)}catch{}}if(this.mg&&this.ctx){const g=this.mg.gain,t=this.ctx.currentTime;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+.03)}}
  duck(on:boolean){this.ducked=on;if(this.cur)this.ramp(on?.25:.9,.35)}
  unlock(){if(!this.ctx){this.ctx=new (window.AudioContext||(window as any).webkitAudioContext)();this.master=this.ctx.createGain();this.master.gain.value=.5;const c=this.ctx.createDynamicsCompressor();this.master.connect(c);c.connect(this.ctx.destination);this.mg=this.ctx.createGain();this.mg.gain.value=0;this.mg.connect(this.master)}if(!isBg())this.ctx.resume();this.on=true;if(this.want)this.music(this.want);if(!this.redo){this.redo=true;setTimeout(()=>this.förbered(),600)}if(!this.guard)this.guard=setInterval(()=>this.heal(),1500)}
  guard:any=0;fading=0;redo=false;
  /** Tv-apparater kan pausa ljudmotorn när en video spelar. Väck den och fortsätt musiken. */
  beat=0;
  heal(){const c=this.ctx;if(!c)return;if(isBg()){if(c.state==='running')c.suspend().catch(()=>{});return}if(c.state!=='running'){c.resume().catch(()=>{});this.beat=Date.now();return}
    // Skyddsnät: har musikslingan stannat eller försvunnit startas den om med mjuk upptoning.
    if(this.want&&this.bar[this.want]&&Date.now()>this.fading+1500&&((this.cur&&!this.src&&(!this.timer||Date.now()-this.beat>2500))||(!this.cur&&Date.now()-this.beat>4000))){console.warn('musik startas om');const n=this.want;this.stopp();this.cur=null;this.music(n);return}if(this.cur&&this.bar[this.cur]){const want=this.ducked?.25:.9;if(this.mg&&Math.abs(this.mg.gain.value-want)>.05&&Date.now()>this.fading)this.ramp(want,1.2)}}
  tone(f:number,t:number,d:number,type:OscillatorType='sine',v=.2,dest?:AudioNode){const c=dest?.context||this.ctx;if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dest||this.master!);o.start(t);o.stop(t+d+.02)}
  nb:AudioBuffer|null=null;
  /** Samma brusbuffert återanvänds. En ny för varje hi-hat gav mycket skräp för minnet på en svag tv. */
  noise(t:number,d:number,v=.15,hp=2000,dest?:AudioNode){const c=dest?.context||this.ctx;if(!c)return;if(!this.nb){const n=c.sampleRate*3|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;this.nb=b}const s=c.createBufferSource();s.buffer=this.nb;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.linearRampToValueAtTime(0,t+d);s.connect(f);f.connect(g);g.connect(dest||this.master!);s.start(t,Math.random()*(3-Math.min(2.9,d)),d+.01)}
  sfx(n:string){if(!this.ctx)return;const t=this.ctx.currentTime;const seq=(a:number[],s=.09,ty:OscillatorType='triangle',v=.22)=>a.forEach((f,i)=>this.tone(f,t+i*s,s*2.2,ty,v));
    const M:any={join:()=>seq([523,784],.07),tick:()=>this.tone(1100,t,.05,'square',.06),correct:()=>seq([523,659,784,1047]),wrong:()=>seq([233,175],.16,'sawtooth',.16),buzz:()=>this.tone(140,t,.35,'sawtooth',.3),
      stinger:()=>{seq([392,523,659,880],.11,'sawtooth',.14);this.noise(t+.4,.5,.1)},fanfare:()=>{seq([523,523,523,698,880,1047],.13,'sawtooth',.14);this.noise(t+.7,.8,.1)},reveal:()=>seq([659,880,1319],.08),
      roll:()=>{for(let i=0;i<46;i++)this.noise(t+i*.06,.05,.05+i*.003,900)},boom:()=>{this.tone(70,t,1,'sine',.5);this.noise(t,.7,.25,300)},megaboom:()=>{[48,62,36].forEach((f,i)=>this.tone(f,t+i*.05,2.4,i?'sawtooth':'sine',.5));this.noise(t,1.8,.5,120);this.noise(t+.04,.45,.5,900);this.noise(t+.5,2.2,.14,2400);for(let i=0;i<7;i++)this.noise(t+.9+i*.28,.2,.08,3000)},fuse:()=>this.noise(t,.05,.05,6000),shot:()=>{this.noise(t,.18,.35,700);this.tone(90,t,.14,'square',.2)},quack:()=>seq([430,330],.07,'sawtooth',.13),splash:()=>this.noise(t,.3,.14,1500),hit:()=>this.tone(180,t,.1,'square',.2),drop:()=>this.tone(120,t,.18,'triangle',.3),
      flap:()=>{this.noise(t,.07,.09,1200);this.tone(420,t,.07,'triangle',.05)},pop:()=>seq([620,930],.04,'sine',.14),coin:()=>seq([988,1319],.07,'square',.07),thud:()=>{this.tone(95,t,.16,'sine',.32);this.noise(t,.06,.12,500)},gavel:()=>{[0,.34].forEach(o=>{this.tone(210,t+o,.09,'square',.22);this.tone(120,t+o,.16,'triangle',.4);this.noise(t+o,.05,.3,900)})},whistle:()=>{for(let i=0;i<9;i++)this.tone(i%2?2350:2120,t+i*.045,.06,'square',.06)},
      goal:()=>{this.noise(t,2.2,.12,500);this.noise(t+.1,1.6,.09,1400);seq([523,659,784,1047,1319],.11,'sawtooth',.13)},siren:()=>{for(let i=0;i<4;i++)this.tone(i%2?620:880,t+i*.16,.17,'sawtooth',.13)},ring:()=>{for(let k=0;k<2;k++)for(let i=0;i<16;i++)this.tone(i%2?1480:1180,t+k*1.25+i*.05,.055,'square',.07)},drum:()=>{for(let i=0;i<40;i++)this.noise(t+i*.06,.05,.05+i*.004,700)},train:()=>{[[311,392,466],[311,392,466]].forEach((c,k)=>c.forEach(f=>this.tone(f,t+k*.42,k?.9:.28,'sawtooth',.07)))},brake:()=>{for(let i=0;i<7;i++)this.tone(2100-i*70,t+i*.09,.12,'sawtooth',.05);this.noise(t,.8,.16,2200)},swoosh:()=>{this.noise(t,.22,.12,900);this.noise(t+.05,.18,.09,2600)}};
    M[n]?.()}
  // — Riktiga effekter till 3D-spelen. Alla ligger i en enda fil som laddas när ett sådant spel börjar.
  eff:AudioBuffer|null=null;effL:Promise<void>|null=null;senast:Record<string,number>={};antal=0;
  laddaEff(){return this.effL||=(async()=>{for(let i=0;i<30&&!this.ctx;i++)await new Promise(r=>setTimeout(r,500));if(!this.ctx)throw 0;const b=await(await fetch('/ljud/effekter.mp3')).arrayBuffer();this.eff=await new Promise<AudioBuffer>((ok,nej)=>{const p:any=this.ctx!.decodeAudioData(b,ok,nej);p?.catch?.(nej)})})().catch(e=>{console.warn('ljud',e);this.effL=null})}
  /** Spelar en effekt. v är volym, r är hastighet (tonhöjd), p är vänster till höger (-1 till 1). */
  fx(n:string,v=1,r=1,p=0){const c=this.ctx,L=(LJUD as any)[n];if(!c||!L||!this.eff||c.state!=='running')return;const t=c.currentTime;if(t-(this.senast[n]||-1)<.045||this.antal>18)return;this.senast[n]=t;const s=c.createBufferSource(),g=c.createGain();s.buffer=this.eff;s.playbackRate.value=r;g.gain.value=v;s.connect(g);
    if(p&&(c as any).createStereoPanner){const q=c.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,p));g.connect(q);q.connect(this.master!)}else g.connect(this.master!);this.antal++;s.onended=()=>{this.antal--;try{g.disconnect()}catch{}};s.start(t,Math.max(0,L[0]-.004),L[1]+.05)}
  klippb:Record<string,AudioBuffer>={};rsrc:AudioBufferSourceNode|null=null;
  /** Läser upp en inspelad röst. Hastigheten kan ändras, och musiken sänks så länge. Lämnar tillbaka hur lång tid det tar. */
  async röst(u:string,r=1,v=1.5){const c=this.ctx;if(!c||c.state!=='running')return 0;try{let b=this.klippb[u];if(!b){const d=await(await fetch(u)).arrayBuffer();b=await new Promise<AudioBuffer>((ok,nej)=>{const p:any=c.decodeAudioData(d,ok,nej);p?.catch?.(nej)});const k=Object.keys(this.klippb);if(k.length>6)delete this.klippb[k[0]];this.klippb[u]=b}try{this.rsrc?.stop()}catch{}const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);g.connect(this.master!);this.rsrc=s;this.duck(true);s.onended=()=>{if(this.rsrc===s){this.rsrc=null;this.duck(false)}};s.start();return b.duration/r}catch(e){console.warn('röst',e);return 0}}
  tystRöst(){try{this.rsrc?.stop()}catch{}}
  bar:Record<string,any>={lobby:{bpm:112,ch:[[220,261,329],[174,220,261],[130,164,196],[196,246,293]],bass:[55,43.6,32.7,49]},tense:{bpm:92,ch:[[220,261,311],[207,261,311]],bass:[55,51.9]},action:{bpm:138,ch:[[196,233,293],[174,207,261],[155,196,233],[174,220,261]],bass:[49,43.6,38.9,43.6]},riddare:{bpm:120,ch:[[293,349,440],[261,329,392],[233,293,349],[220,277,329]],bass:[73.4,65.4,58.3,55]},bomb:{bpm:150,ch:[[220,277,329],[196,247,294],[174,220,261],[196,247,311]],bass:[55,49,43.6,49]},golf:{bpm:104,ch:[[261,329,392],[293,349,440],[220,261,329],[246,293,392]],bass:[65.4,73.4,55,49]},reveal:{bpm:76,ch:[[261,329,392],[220,261,329],[174,220,261],[196,246,293]],bass:[65.4,55,43.6,49]}};
  /** Hela slingan räknas ut i förväg och loopas av ljudmotorn. Då hackar musiken inte ens när tv:n har fullt upp med annat. */
  loops:Record<string,Promise<AudioBuffer>|undefined>={};src:AudioBufferSourceNode|null=null;
  slinga(n:string){return this.loops[n]||=(async()=>{const b=this.bar[n],sr=this.ctx!.sampleRate,s=60/b.bpm/4,steg=b.ch.length*16,L=Math.round(s*steg*sr);const O=(window as any).OfflineAudioContext||(window as any).webkitOfflineAudioContext;const o:OfflineAudioContext=new O(1,L*2,sr);
    for(let k=0;k<steg*2;k++){this.steget(b,k%steg,k*L/sr/steg,o.destination);if(k%16===15)await new Promise(r=>setTimeout(r,0))}
    const hel=await new Promise<AudioBuffer>((ok,nej)=>{o.oncomplete=e=>ok(e.renderedBuffer);const p:any=o.startRendering();p?.catch?.(nej)});
    // Andra varvet används, så att efterklangen från slutet ligger kvar i början och skarven inte hörs.
    const ut=this.ctx!.createBuffer(1,L,sr);ut.getChannelData(0).set(hel.getChannelData(0).subarray(L,L*2));return ut})()}
  steget(b:any,step:number,t:number,dest:AudioNode){const i=step%16,bi=(step>>4)%b.ch.length;
    if(i%4===0)this.tone(i%8?b.bass[bi]*1.5:b.bass[bi],t,.3,'triangle',.3,dest);if(i%8===0)b.ch[bi].forEach((f:number)=>this.tone(f,t,.5,'sine',.045,dest));if([3,6,11,14].includes(i))this.tone(b.ch[bi][(i>>1)%3]*2,t,.12,'triangle',.05,dest);if(i%2===0)this.noise(t,.03,.025,7000,dest);if(i%8===4)this.noise(t,.1,.05,1200,dest)}
  /** Räknar ut alla slingor en i taget i lugn och ro. */
  async förbered(){for(const n of ['lobby','tense','action','reveal'])try{await this.slinga(n);await new Promise(r=>setTimeout(r,300))}catch{this.loops[n]=undefined;this.gammal=true;return}}
  gammal=false;
  stopp(){try{this.src?.stop()}catch{}try{this.src?.disconnect()}catch{}this.src=null;clearInterval(this.timer);this.timer=0}
  music(n:string|null){this.want=n;if(n===this.cur)return;const was=this.cur,tk=++this.token;this.cur=null;
    const start=()=>{if(tk!==this.token)return;this.stopp();if(!n||!this.ctx||!this.bar[n]){this.cur=n;return}
      const c=this.ctx,upp=()=>{this.cur=n;this.beat=Date.now();this.ramp(this.ducked?.25:.9,1.4)};
      if(this.gammal){upp();this.takt(n);return}
      this.beat=Date.now()+8000;this.slinga(n).then(buf=>{if(tk!==this.token)return;const s=c.createBufferSource();s.buffer=buf;s.loop=true;s.connect(this.mg!);s.start(c.currentTime+.03);this.src=s;upp()}).catch(()=>{this.loops[n]=undefined;this.gammal=true;if(tk===this.token){upp();this.takt(n)}})};
    if(was&&(this.src||this.timer)){this.ramp(0,1);setTimeout(start,1050)}else start()}
  /** Reserv för tv-apparater som inte kan räkna ut slingan i förväg. */
  takt(n:string){this.step=0;this.next=this.ctx!.currentTime+.05;const dest=this.mg!,b=this.bar[n],s=60/b.bpm/4;const gå=()=>{this.beat=Date.now();const c=this.ctx!;try{if(this.next<c.currentTime)this.next=c.currentTime+.05;while(this.next<c.currentTime+.9){this.steget(b,this.step%(b.ch.length*16),this.next,dest);this.next+=s;this.step++}}catch(e){console.warn(e);this.next=c.currentTime+.1}};gå();this.timer=setInterval(gå,120)}
}
export const snd=new Snd();
onBg(h=>{const c=snd.ctx;if(!c)return;if(h)c.suspend().catch(()=>{});else{snd.beat=Date.now();snd.fading=Date.now();c.resume().catch(()=>{})}});
