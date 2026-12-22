import lander from '../content/lander.json';
// Bedömer hur lik en teckning är en form. Ren matematik utan beroenden, så att den går att testa för sig.
export type P=[number,number];
const T=Math.PI*2;
const poly=(n:number,rot:number,f:(i:number)=>number=()=>1):P[]=>Array.from({length:n},(_,i)=>{const a=rot+i/n*T,r=f(i);return[Math.cos(a)*r,Math.sin(a)*r] as P});
const land=(n:string):P[]=>{const a=(lander as any)[n] as number[],o:P[]=[];for(let i=0;i<a.length;i+=2)o.push([a[i]/500-1,a[i+1]/500-1]);return o};
export interface Form{id:string;namn:string;p:P[];svar:number;secs:number}
export const FORMER:Form[]=[
 {id:'cirkel',namn:'en cirkel',p:poly(72,0),svar:1,secs:15},
 {id:'kvadrat',namn:'en kvadrat',p:poly(4,T/8),svar:1,secs:15},
 {id:'triangel',namn:'en liksidig triangel',p:poly(3,-T/4),svar:1,secs:15},
 {id:'stjarna',namn:'en femuddig stjärna',p:poly(10,-T/4,i=>i%2?.42:1),svar:1.15,secs:22},
 {id:'hjarta',namn:'ett hjärta',p:Array.from({length:60},(_,i)=>{const t=i/60*T;return[16*Math.sin(t)**3/17,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17] as P}),svar:1.1,secs:18},
 {id:'hus',namn:'ett hus med spetsigt tak',p:[[-.8,1],[-.8,-.1],[0,-1],[.8,-.1],[.8,1]],svar:1.1,secs:18},
 {id:'blixt',namn:'en blixt',p:[[.25,-1],[-.55,.12],[-.05,.12],[-.3,1],[.55,-.22],[.05,-.22]],svar:1.3,secs:20},
 {id:'mane',namn:'en halvmåne',p:[...Array.from({length:30},(_,i)=>{const a=T*.2+i/29*T*.6;return[Math.cos(a),Math.sin(a)] as P}),...Array.from({length:24},(_,i)=>{const a=T*.735-i/23*T*.47;return[.62+Math.cos(a)*.98,Math.sin(a)*.96] as P})],svar:1.3,secs:20},
 ...['Sverige','Italien','Finland','Norge','Storbritannien','Australien','Frankrike','Spanien'].map(n=>({id:'l-'+n,namn:n,p:land(n),svar:1.9,secs:35})),
];
/** Punkter med jämnt avstånd längs linjen. */
export function jamn(p:P[],n:number,close:boolean):P[]{const q=close?[...p,p[0]]:p;const L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const t=L[L.length-1];if(!(t>0))return [];const o:P[]=[];let j=0;for(let i=0;i<n;i++){const d=t*i/(close?n:n-1);while(j<L.length-2&&L[j+1]<d)j++;const k=(d-L[j])/((L[j+1]-L[j])||1);o.push([q[j][0]+(q[j+1][0]-q[j][0])*k,q[j][1]+(q[j+1][1]-q[j][1])*k])}return o}
const norm=(p:P[]):{p:P[],c:P,s:number}=>{const c:P=[0,0];for(const q of p){c[0]+=q[0]/p.length;c[1]+=q[1]/p.length}let s=0;for(const q of p)s+=((q[0]-c[0])**2+(q[1]-c[1])**2)/p.length;s=Math.sqrt(s)||1;return{p:p.map(q=>[(q[0]-c[0])/s,(q[1]-c[1])/s] as P),c,s}};
const near=(a:P[],b:P[])=>{let t=0;for(const p of a){let m=9;for(const q of b){const d=(p[0]-q[0])**2+(p[1]-q[1])**2;if(d<m)m=d}t+=Math.sqrt(m)}return t/a.length};
/** 0–100 procent, plus formens punkter omräknade till teckningens läge så att de kan visas ovanpå varandra. */
export function bedom(rita:P[],f:Form):{pct:number,mall:P[]}{
  const a0=jamn(rita,110,false);if(a0.length<8)return{pct:0,mall:[]};const A=norm(a0),B=norm(jamn(f.p,130,true));let best=9,br=0;
  for(let r=-14;r<=14;r+=2){const c=Math.cos(r*T/360),s=Math.sin(r*T/360),R=B.p.map(q=>[q[0]*c-q[1]*s,q[0]*s+q[1]*c] as P);const d=(near(A.p,R)+near(R,A.p))/2+Math.abs(r)*.0004;if(d<best){best=d;br=r}}
  // Klotter som fyller hela ytan får ett tak: en form i ett drag ska vara ungefär lika lång som mallen.
  const len=(p:P[],cl:boolean)=>{let t=0;for(let i=cl?0:1;i<p.length;i++){const q=p[(i||p.length)-1];t+=Math.hypot(p[i][0]-q[0],p[i][1]-q[1])}return t};const ratio=len(A.p,false)/len(B.p,true),pen=ratio>1.45?Math.max(.25,1-(ratio-1.45)*.7):ratio<.6?Math.max(.3,ratio/.6):1;
  const e=Math.max(0,best-.022)/f.svar;const pct=Math.round(100*Math.exp(-((e/.16)**1.15))*pen);
  const c=Math.cos(br*T/360),s=Math.sin(br*T/360);return{pct:Math.max(0,Math.min(100,pct)),mall:B.p.map(q=>[(q[0]*c-q[1]*s)*A.s+A.c[0],(q[0]*s+q[1]*c)*A.s+A.c[1]] as P)}}
/** En darrig teckning åt datorspelarna. */
export function darr(f:Form,skak:number):P[]{const p=jamn(f.p,64,true);const w=[0,1,2,3].map(()=>[Math.random()*T,(Math.random()-.5)*skak,1+Math.random()*4|0]);const sx=1+(Math.random()-.5)*skak*1.2;return[...p,p[0]].map((q,i)=>{const a=i/64*T;let d=0;for(const[ph,am,fr] of w)d+=Math.sin(a*fr+ph)*am;return[.5+(q[0]*sx*(1+d))*.36,.5+q[1]*(1+d)*.36] as P})}
