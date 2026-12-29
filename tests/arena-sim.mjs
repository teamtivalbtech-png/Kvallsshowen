// Kör hela matcher av de äldre actionspelen utan bild. Användning: node tests/arena-sim.mjs sumo Sumo
import {ladda,värld} from './motor.mjs';const[fil,kl]=process.argv.slice(2);const M=await ladda(fil);const N=+process.env.N||16;let fel=0,T=0;
for(let i=0;i<N;i++){const n=1+i%12;const s=värld({n,langd:['normal','kort','lang'][i%3],mode:i%4===3?'team':'solo',lag:2+i%3});const g=new M[kl](s.api);g.start();g.redo=true;let t=0,ms=0;while(!s.slut&&t<2400){const a=process.hrtime.bigint();s.steg(g);ms=Math.max(ms,Number(process.hrtime.bigint()-a)/1e6);t+=1/30;if(g.fx)g.fx.length=0;for(const q of g.ps||[])for(const k of['x','y'])if(k in q&&!Number.isFinite(q[k]))throw Error('trasigt läge')}
 if(!s.slut)fel++;T+=t;const v=Object.values(s.raw).sort((a,b)=>b-a);console.log(n,'sp',s.slut?'klar':'FAST',Math.round(t)+'s','ms',ms.toFixed(1),'poäng',v.slice(0,4).join(' '),v[0]===v[1]&&n>1?'LIKA':'')}
console.log('fel',fel,'medel',Math.round(T/N)+'s');process.exit(fel?1:0);
