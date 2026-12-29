// Telefonen som racket, klot och pil. Läser rörelse och riktning lika på iPhone och Android.
import {askMotion} from '../devices';
export const R={finns:false,s:0,topp:0,toppT:0,yaw:0,pitch:0,roll:0,rikt:false,/** senaste riktningarna, för att veta vart man siktade före knycken */log:[] as {t:number,y:number,p:number}[]};
type Lyss=(k:number,t:number)=>void;const L=new Set<Lyss>();let på=false,läge:'vila'|'upp'='vila',topp=0,tT=0,spärr=0,förra=0;
const nu=()=>performance.now();
function rör(e:DeviceMotionEvent){const r=e.rotationRate,a=e.acceleration,g=e.accelerationIncludingGravity;let w=0,b=0;if(r&&(r.alpha!=null||r.beta!=null))w=Math.hypot(r.alpha||0,r.beta||0,r.gamma||0)/760;if(a&&a.x!=null)b=Math.hypot(a.x||0,a.y||0,a.z||0)/26;else if(g&&g.x!=null)b=Math.max(0,Math.abs(Math.hypot(g.x||0,g.y||0,g.z||0)-9.81)-1.5)/22;if(!r&&!a&&!g)return;if(w||b)R.finns=true;
  const s=Math.max(w*.72+b*.42,b*.8,w*.8),t=nu();R.s=s;if(s>R.topp||t-R.toppT>450){R.topp=s;R.toppT=t}
  if(läge==='vila'){if(s>.4&&t>spärr){läge='upp';topp=s;tT=t}}else{if(s>topp){topp=s;tT=t}else if(s<topp*.86||t-tT>70){läge='vila';spärr=t+380;const k=Math.min(1.5,topp);L.forEach(f=>f(k,tT))}}förra=s}
let y0=0,ack=0;function rikta(e:DeviceOrientationEvent){if(e.alpha==null&&e.beta==null)return;R.rikt=true;const y=e.alpha||0;let d=y-y0;y0=y;if(d>180)d-=360;if(d<-180)d+=360;if(Math.abs(d)<60)ack-=d;const p=e.beta||0;R.yaw+=(ack-R.yaw)*.45;R.pitch+=(p-R.pitch)*.45;R.roll=e.gamma||0;const t=nu();R.log.push({t,y:R.yaw,p:R.pitch});while(R.log.length&&t-R.log[0].t>600)R.log.shift()}
/** Måste anropas från ett tryck första gången på iPhone. */
export async function slåPå(){const ok=await askMotion().catch(()=>false);if(ok&&!på){på=true;window.addEventListener('devicemotion',rör);window.addEventListener('deviceorientation',rikta)}return ok}
export function vidSving(f:Lyss){L.add(f);return()=>{L.delete(f)}}
/** Riktningen för ms millisekunder sedan. */
export const riktFör=(ms:number)=>{const t=nu()-ms;let b=R.log[0];for(const q of R.log){if(q.t<=t)b=q;else break}return b?{y:b.y,p:b.p}:{y:R.yaw,p:R.pitch}};
export const låtsas=(k:number)=>{L.forEach(f=>f(k,nu()))};
