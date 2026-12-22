import {snd} from '../audio';import {level} from '../lite';
import {onBg,isBg} from '../bg';
// Låtarna kommer som klipp på 30 sekunder via /api/song. De avkodas till minnet och spelas utan skarv, så att musiken fortsätter så länge laget lyssnar.
const cache=new Map<string,{u:string|null;t:number}>();
/** Adressen till klippet. Den går ut efter en kvart och sparas därför bara några minuter. alt: samma låt från en annan källa, ofta en annan del av låten. */
export async function previewUrl(s:{t:string,a:string},alt=false):Promise<string|null>{
  const k=s.a+s.t+alt,c=cache.get(k);if(c&&Date.now()-c.t<48e4)return c.u;
  try{const r=await fetch(`/api/song?t=${encodeURIComponent(s.t)}&a=${encodeURIComponent(s.a)}${alt?'&alt=1':''}`);const j=await r.json();cache.set(k,{u:j.url||null,t:Date.now()});return j.url||null}catch{return null}}
const binUrl=(s:any)=>`/api/song?bin=1&t=${encodeURIComponent(s.t)}&a=${encodeURIComponent(s.a)}`;
type Ljud={b:AudioBuffer;e:Float32Array[];m:Float32Array;h:number;rms:number};
const avkoda=(d:ArrayBuffer)=>new Promise<AudioBuffer>((ok,nej)=>{const p:any=snd.ctx!.decodeAudioData(d,ok,nej);p?.then?.(ok,nej)});
const ljud=new Map<string,Promise<Ljud|null>>();
function hämta(s:any,alt=false):Promise<Ljud|null>{const k=s.a+s.t+alt;let p=ljud.get(k);if(p)return p;p=(async()=>{if(!snd.ctx)return null;const ta=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw r.status;return avkoda(await r.arrayBuffer())};let b:AudioBuffer|null=null;const u=await previewUrl(s,alt);if(!u)return null;try{b=await ta(u)}catch{if(!alt)try{b=await ta(binUrl(s))}catch{}}return b&&b.duration>8?{b,e:[],m:null as any,h:0,rms:0}:null})();ljud.set(k,p);p.then(x=>{if(!x)ljud.delete(k)});while(ljud.size>4)ljud.delete(ljud.keys().next().value!);return p}
/** Räknar fram slagen i musiken: ljudstyrkans ökning i bas och diskant var hundradels sekund. */
function lyssna(l:Ljud){if(l.h)return l;const c=l.b.getChannelData(0),sr=l.b.sampleRate,d=Math.max(1,Math.round(sr/11025)),n=c.length/d|0,m=new Float32Array(n);for(let i=0,k=0;i<n;i++){let x=0;for(let j=0;j<d;j++)x+=c[k++];m[i]=x/d}const h=sr/d/100,N=n/h|0,A=new Float32Array(N),B=new Float32Array(N);let lp=0,pa=0,pb=0,sum=0;for(let i=0;i<N;i++){let a=0,b=0;const s0=i*h|0,s1=(i+1)*h|0;for(let k=s0;k<s1;k++){lp+=(m[k]-lp)*.1;a+=lp*lp;const y=m[k]-lp;b+=y*y;sum+=m[k]*m[k]}const la=Math.log(a+1e-5),lb=Math.log(b+1e-5);A[i]=Math.max(0,la-pa);B[i]=Math.max(0,lb-pb);pa=la;pb=lb}l.m=m;l.e=[A,B];l.h=h;l.rms=Math.sqrt(sum/n);return l}
const lika=(a:Float32Array,i:number,b:Float32Array,j:number,n:number)=>{let x=0,y=0,z=0;for(let k=0;k<n;k++){const p=a[i+k],q=b[j+k];x+=p*q;y+=p*p;z+=q*q}return x/(Math.sqrt(y*z)+1e-9)};
/** Letar upp var i y det låter mest som slutet av x, så att övergången hamnar i takt. Ger tiden då x lämnas och tiden där y tar vid. */
export function skarv(x:Ljud,y:Ljud){lyssna(x);lyssna(y);const E=Math.floor(x.b.duration*100)-45,W=240;let bäst=-9,S=300;const max=Math.min(1500,Math.floor(y.b.duration*100)-1300);for(let s=W+10;s<max;s++){const v=lika(x.e[0],E-W,y.e[0],s-W,W)+lika(x.e[1],E-W,y.e[1],s-W,W);if(v>bäst){bäst=v;S=s}}
 const L=x.h*30|0,xe=E*x.h|0;let fin=0,b2=-9;const r=Math.round(x.h*1.5);for(let o=-r;o<=r;o++){const v=lika(x.m,xe-L,y.m,(S*y.h|0)-L+o,L);if(v>b2){b2=v;fin=o}}return{ut:E/100,in:S/100+fin/(y.h*100),lik:bäst/2}}
/** Spelar en låt utan slut ur minnet. */
const W={g:null as GainNode|null,s:null as any,delar:[] as Ljud[],i:0,src:[] as any[],pos:0,sedan:0,på:false,t:0 as any,skarvar:new Map<string,any>(),
 vol(v:number){if(this.g&&snd.ctx)this.g.gain.setTargetAtTime(v,snd.ctx.currentTime,.02)},
 bit(l:Ljud,när:number,från:number,mjuk:number){const c=snd.ctx!,s=c.createBufferSource(),g=c.createGain();s.buffer=l.b;const v=Math.min(1.5,Math.max(.65,lyssna(this.delar[0]).rms/(lyssna(l).rms||1)));if(mjuk){g.gain.setValueAtTime(0,när);g.gain.linearRampToValueAtTime(v,när+mjuk)}else g.gain.value=v;s.connect(g);g.connect(this.g!);s.start(när,från);s.onended=()=>{try{s.disconnect();g.disconnect()}catch{}this.src=this.src.filter((x:any)=>x.s!==s)};this.src.push({s,g,v});this.pos=från;this.sedan=när},
 planera(){clearTimeout(this.t);if(!this.på)return;const c=snd.ctx!,x=this.delar[this.i],kvar=()=>x.b.duration-.45-(this.pos+c.currentTime-this.sedan);
  this.t=setTimeout(()=>{if(!this.på)return;const j=(this.i+1)%this.delar.length,y=this.delar[j],k=this.i+'-'+j;const sk=this.skarvar.get(k)||skarv(x,y);this.skarvar.set(k,sk);const f=.12,när=Math.max(c.currentTime+.05,this.sedan+sk.ut-this.pos),old=this.src[this.src.length-1];if(old)try{old.g.gain.setValueAtTime(old.v,när-f/2);old.g.gain.linearRampToValueAtTime(0,när+f/2);old.s.stop(när+f)}catch{}
   this.i=j;this.bit(y,när-f/2,Math.max(0,sk.in-f/2),f);this.planera()},Math.max(0,(kvar()-3)*1000))},
 spela(){if(this.på||!this.delar.length||!snd.ctx)return;const c=snd.ctx;if(!this.g){this.g=c.createGain();this.g.gain.value=0;this.g.connect(c.destination)}this.på=true;const från=this.pos;this.bit(this.delar[this.i],c.currentTime+.03,från,.03);this.planera()},
 paus(){if(!this.på)return;this.på=false;clearTimeout(this.t);const c=snd.ctx!;this.pos=Math.max(0,this.pos+c.currentTime-this.sedan);const d=this.delar[this.i].b.duration;if(this.pos>d-1)this.pos=2;for(const x of this.src)try{x.s.stop()}catch{}this.src=[]},
 ladda(l:Ljud){this.paus();this.delar=[l];this.i=0;this.pos=0;this.skarvar.clear()}};
/** Hämtar nästa låt i bakgrunden, så att den startar direkt. */
export async function varmLat(s:any){try{await hämta(s)}catch{}}
const laddad=(a:HTMLAudioElement,ms:number)=>new Promise<void>(ok=>{if(a.readyState>=4)return ok();const f=()=>{clearTimeout(t);a.removeEventListener('canplaythrough',f);a.removeEventListener('error',f);ok()};const t=setTimeout(f,ms);a.addEventListener('canplaythrough',f);a.addEventListener('error',f)});
const au=typeof Audio!=='undefined'?new Audio():null as any;if(au)au.preload='auto';
// Allt nedan styr P: minnesspelaren när den har en låt, annars den vanliga ljudspelaren.
let minne=false,vol=0;const P={get paused(){return minne?!W.på:au.paused},pause(){minne?W.paus():au.pause()},play():Promise<void>{if(minne){W.spela();return Promise.resolve()}return au.play()},get volume(){return minne?vol:au.volume},set volume(v:number){if(minne){vol=v;W.vol(v)}else au.volume=v}};
export const audioState={blocked:false,sub:new Set<()=>void>()};const flag=(b:boolean)=>{audioState.blocked=b;audioState.sub.forEach(f=>f())};
export function unlockSong(){try{au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().then(()=>flag(false)).catch(()=>{})}catch{}}
const vaken=async()=>{const c=snd.ctx;if(!c)return false;if(c.state!=='running'){try{await Promise.race([c.resume(),new Promise(r=>setTimeout(r,500))])}catch{}}return (c.state as string)==='running'};
let fadeT:any=0,tok=0,ducked=false,wanted=-1;
function fade(to:number,ms:number,done?:()=>void){clearInterval(fadeT);const from=P.volume,t0=performance.now();fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);P.volume=Math.max(0,Math.min(1,from+(to-from)*k));if(k>=1){clearInterval(fadeT);done?.()}},40)}
const lvl=()=>ducked?.3:1;
let leaving=false;
export function songDuck(on:boolean){ducked=on;if(!P.paused&&!leaving)fade(lvl(),700)}
const stale=()=>new Promise<any>(()=>{});let on=0;
export async function playSong(s:any){const t=++tok;const l=await hämta(s).catch(()=>null);if(t!==tok)return stale();const u=l?'':await previewUrl(s);if(t!==tok)return stale();if(!l&&!u)return false;on=t;
  if(!P.paused&&P.volume>.02){leaving=true;await new Promise<void>(r=>fade(0,1800,r));leaving=false;if(t!==tok)return stale()}
  // Minnesspelaren används när tv:n får spela ljud. Annars tar den vanliga spelaren över och ber om ett tryck.
  if(l&&await vaken()){if(t!==tok)return stale();clearInterval(fadeT);if(!minne)au.pause();W.ladda(l);minne=true;P.volume=0;await P.play();wanted=t;leaving=false;fade(lvl(),900);flag(false);if(isBg()){bgWas=true;P.pause()}
   // En annan del av samma låt hämtas under tiden och läggs till, om tv:n orkar.
   if(level<1)setTimeout(()=>{if(t===tok)hämta(s,true).then(x=>{if(x&&t===tok&&minne&&W.delar.length===1&&W.delar[0]===l){W.delar.push(x)}}).catch(()=>{})},2500);return true}
  if(t!==tok)return stale();W.paus();minne=false;
  const go=async(src:string)=>{clearInterval(fadeT);P.volume=0;au.src=src;au.load();await laddad(au,1500);await P.play()};
  try{try{await go(u||binUrl(s))}catch(e:any){if(e?.name==='NotAllowedError'||t!==tok)throw e;await go(binUrl(s))}
    if(t!==tok){if(on===t)P.pause();return stale()}wanted=t;leaving=false;fade(lvl(),2000);flag(false);if(isBg()){bgWas=true;P.pause()}return true}
  catch(e:any){if(t!==tok)return stale();console.warn('låt',e);if(e?.name==='NotAllowedError')flag(true);return false}}
// Klippen är bara 30 sekunder. I stället för att tystna tvärt tonas de ner och börjar om mjukt.
// Längden är okänd för vissa ljudkällor, då räknas klippet som 30 sekunder.
const again=()=>{leaving=false;try{au.currentTime=0;au.play().catch(()=>{});fade(lvl(),1800)}catch{}};
if(au){setInterval(()=>{if(minne||au.paused||leaving)return;const d=au.duration&&isFinite(au.duration)?au.duration:30;if(d-au.currentTime>2.6)return;const t=tok;leaving=true;fade(0,2300,()=>{if(t===tok)again();else leaving=false})},200);
 // Tog ljudet ändå slut, till exempel efter ett nätavbrott, börjar det om mjukt i stället för att vara tyst.
 au.addEventListener('ended',()=>{if(!minne&&wanted===tok)again()})}
export function stopSong(ms=2500){tok++;if(P.paused)return;const t=tok;leaving=true;fade(0,ms,()=>{leaving=false;if(t===tok)P.pause()})}
/** Tvärt slut utan toning. */
export function cutSong(){tok++;clearInterval(fadeT);leaving=false;wanted=-1;if(!au)return;P.pause()}
/** Sänker låten en kort stund och höjer den igen, för att luras. */
export function dipSong(ms=650){if(P.paused||leaving)return;const t=tok;fade(.06,120,()=>setTimeout(()=>{if(t===tok&&!leaving)fade(lvl(),260)},ms))}
export function resumeSong(){tok++;P.play().catch(()=>{});fade(lvl(),1500)}

// Tystnar när tv-sidan läggs i bakgrunden och fortsätter när den kommer tillbaka.
let bgWas=false;onBg(h=>{if(!au)return;if(h){bgWas=!P.paused;P.pause()}else if(bgWas){bgWas=false;P.play().catch(()=>{})}});
