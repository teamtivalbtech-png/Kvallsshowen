// Bowling: upp till fyra banor samtidigt. Klot och käglor är cirklar på golvet som krockar på riktigt.
import {Gren,kl,mix,sl,gauss,tal} from './gren';
export const BW=1.05,PL=14,PR=.125,BR=.27,JR=.46;
export const PINS=[[0,0],[-.31,.54],[.31,.54],[-.62,1.08],[0,1.08],[.62,1.08],[-.93,1.62],[-.31,1.62],[.31,1.62],[.93,1.62]];
const nyaPins=()=>PINS.map(([x,z],i)=>({i,x,z:PL+z,vx:0,vz:0,s:0,t:0,r:PR,a:0,bort:false}));
export const klot=(k:number,s:number,x:number,v:number,r=BR)=>{const vz=7+kl(k,.15,1.2)*8.5,x0=x*.84*BW,x1=(x+v*1.1)*.84*BW;return{x:x0,z:0,vx:(x1-x0)/PL*vz,vz,s:s*1.9*vz*vz/83,r,ränna:0,t:0,y:0}};
/** Ett litet steg i fysiken. Lämnar tillbaka hur hårt det smällde. */
export function fysik(b:any,P:any[],h:number){let smäll=0;b.t+=h;b.x+=b.vx*h;b.z+=b.vz*h;if(!b.ränna){if(b.z>PL*.35&&b.z<PL)b.vx+=b.s*h;if(Math.abs(b.x)>BW&&b.z<PL-.3)b.ränna=Math.sign(b.x)}else{b.x+=(b.ränna*(BW+.24)-b.x)*Math.min(1,h*14);b.vx=0;b.y=Math.max(-.22,b.y-h*2.2)}
  if(b.z>PL&&Math.abs(b.x)>BW+.3){b.x=Math.sign(b.x)*(BW+.3);b.vx*=-.4}
  const krock=(a:any,ma:number,c:any,mc:number,e:number)=>{const dx=c.x-a.x,dz=c.z-a.z,R=a.r+c.r,d2=dx*dx+dz*dz;if(d2>=R*R||d2<1e-9)return 0;const d=Math.sqrt(d2),nx=dx/d,nz=dz/d,rv=(a.vx-c.vx)*nx+(a.vz-c.vz)*nz,ö=R-d;a.x-=nx*ö*mc/(ma+mc);a.z-=nz*ö*mc/(ma+mc);c.x+=nx*ö*ma/(ma+mc);c.z+=nz*ö*ma/(ma+mc);if(rv<=0)return 0;const j=(1+e)*rv/(1/ma+1/mc);a.vx-=j/ma*nx;a.vz-=j/ma*nz;c.vx+=j/mc*nx;c.vz+=j/mc*nz;return rv};
  const fall=(p:any)=>{if(!p.s){p.s=1;p.t=0;p.a=Math.atan2(p.vx,p.vz)}};
  for(let i=0;i<P.length;i++){const p=P[i];if(p.bort)continue;if(p.s){p.t+=h;p.r=mix(PR,.175,kl(p.t/.22));const q=Math.exp(-2.1*h);p.vx*=q;p.vz*=q;p.x+=p.vx*h;p.z+=p.vz*h;if(Math.abs(p.x)>BW+.42){p.x=Math.sign(p.x)*(BW+.42);p.vx*=-.55}if(p.z>PL+3.1){p.vz=0;p.vx=0;p.bort=true}}
    if(!b.ränna&&b.z<PL+3){const v=krock(b,b.r>.4?9:4.6,p,1,.55);if(v>.2){smäll=Math.max(smäll,v);fall(p)}}}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],c=P[j];if(a.bort||c.bort||(!a.s&&!c.s)||(a.t>1.1&&c.t>1.1))continue;const v=krock(a,1,c,1,.42);if(v>.9){smäll=Math.max(smäll,v*.6);fall(a);fall(c)}}return smäll}
const H=1/240;
export class Bowling extends Gren{
  id='bowling';ruta=0;max=5;grupper:any[][]=[];gi=0;banor:any[]=[];vila=0;fas:'in'|'kast'|'ut'='in';nr=0;prot:Record<string,any[]>={};jätte=false;
  start(){this.max=this.api.n(4,1,3);const L=[...this.ps];const g=Math.ceil(L.length/4);for(let i=0;i<g;i++)this.grupper.push([]);L.forEach((p,i)=>this.grupper[i%g].push(p));for(const p of L)this.prot[p.id]=[];this.grupp()}
  grupp(){this.nr++;this.jätte=this.ruta===this.max-1;this.banor=this.grupper[this.gi].filter(p=>this.på(p.id)).map((p,i)=>({id:p.id,p,i,st:'sikta',x:0,a:0,h:0,kast:0,pins:nyaPins(),boll:null,f:[],tid:0,vänta:0,text:''}));this.fas='in';this.vila=1.2;if(!this.gi)this.ropa(this.jätte?'Sista rutan!':`Ruta ${this.ruta+1}`,this.jätte?'Jätteklot och dubbla poäng':undefined);this.api.refresh()}
  bana(id:string){return this.banor.find(b=>b.id===id)}
  kasta(b:any,k:number,s:number,x:number,v:number){if(b.st!=='sikta'||this.fas!=='kast')return;b.x=x;b.a=v;b.boll=klot(k,s,x+gauss()*.012,v+gauss()*(k>1?.05:.018),this.jätte?JR:BR);b.st='rullar';b.kast++;b.h=0;b.ka=k;this.fx.push({k:'kast',i:b.i});this.ljud('ror2',.5,.7);this.api.refresh()}
  onStream(p:string,d:any){const b=this.bana(p);if(!b||b.st!=='sikta')return;if('x'in d)b.x=kl(tal(d.x,b.x),-1,1);if('a'in d)b.a=kl(tal(d.a,b.a),-1,1);if('h'in d)b.h=d.h?1:0}
  onInput(p:string,d:any){const b=this.bana(p);if(!b||d?.a!=='kast')return;this.kasta(b,kl(tal(d.k,.6),.15,1.2),kl(tal(d.s),-1,1),kl(tal(d.x,b.x),-1,1),kl(tal(d.v,b.a),-1,1))}
  ner(b:any){// Inför andra kastet är de fallna redan bortplockade, så här räknas bara de nya.
    const nya=b.pins.filter((q:any)=>q.s).length,n=nya+(b.f[0]||0);b.f.push(nya);const strike=b.kast===1&&n===10,spärr=b.kast===2&&n===10;b.st='ner';b.vänta=1.5;
    b.text=strike?'STRIKE!':spärr?'SPÄRR!':b.boll.ränna&&!nya?'Rännan':nya?String(nya):'Bom';this.fx.push({k:strike?'strike':spärr?'spärr':'ner',i:b.i,s:b.text});if(strike){this.ljud('jubel',.8);this.ljud('fanfar',.5);this.stats[b.id]=(this.stats[b.id]||0)+1}else if(spärr)this.ljud('hurra',.7);else if(!nya)this.ljud('sorg',.35);else if(nya>6)this.ljud('applad',.5);
    if(strike||b.kast===2){const v=(strike?30:spärr?10+b.f[0]:b.f[0]+(b.f[1]||0))*(this.jätte?2:1);this.P[b.id]+=v;this.prot[b.id].push(strike?'X':spärr?b.f[0]+'/':String(b.f[0]+(b.f[1]||0)));b.v=v}this.api.refresh()}
  tick(dt:number){this.T+=dt;this.tk=performance.now();if(this.fas==='in'){if((this.vila-=dt)<=0){this.fas='kast';this.api.refresh()}return}
    if(this.fas==='ut'){if((this.vila-=dt)<=0){this.gi++;if(this.gi>=this.grupper.length){this.gi=0;this.ruta++}if(this.ruta>=this.max){this.klar=true;return}this.grupp()}return}
    for(const b of this.banor){if(b.st==='sikta'){b.tid+=dt;if(!this.på(b.id)&&b.tid>4||b.tid>22)this.kasta(b,.6,0,b.x,b.a)}
      else if(b.st==='rullar'){const n=Math.min(16,Math.round(dt/H));let s=0;for(let i=0;i<n;i++)s=Math.max(s,fysik(b.boll,b.pins,H));if(s>1&&!b.smäll){b.smäll=1;this.ljud('trabrott',.5+Math.min(.4,s*.03),1.5);this.ljud('klick',.8,.7);this.fx.push({k:'smäll',i:b.i,v:s})}const c=b.boll;if(c.z>PL+3&&!b.ute)b.ute=c.t;if(b.ute&&c.t-b.ute>1.15||c.t>5){b.smäll=0;b.ute=0;this.ner(b)}}
      else if(b.st==='ner'){if((b.vänta-=dt)<=0){if(b.kast===2||b.f[0]===10)b.st='klar';else{b.pins=b.pins.filter((q:any)=>!q.s);b.boll=null;b.st='sikta';b.tid=0;b.text=''}this.api.refresh()}}}
    if(this.banor.every(b=>b.st==='klar')){this.fas='ut';this.vila=1.1;this.api.refresh()}}
  timeUp(){for(const b of this.banor)if(b.st==='sikta')this.kasta(b,.7,0,b.x,b.a)}
  botAt:any={};botTick(p:string,_:number){const b=this.bana(p);if(!b||b.st!=='sikta'||this.fas!=='kast')return;const q=this.botAt[p]||={};if(q.nr!==this.nr*10+b.kast){q.nr=this.nr*10+b.kast;q.t=this.T+sl(1.4,4);const L=b.pins,m=b.kast?L.reduce((s:number,z:any)=>s+z.x,0)/L.length:(Math.random()<.5?1:-1)*.2;q.x=sl(-.5,.5);q.a=kl((m/BW/.84-q.x)/1.1+gauss()*.19,-1,1)}b.x+=(q.x-b.x)*.18;b.a+=(q.a-b.a)*.18;b.h=this.T>q.t-.7?1:0;if(this.T>q.t)this.kasta(b,sl(.45,1),gauss()*.12,q.x,q.a)}
  phone(p:string){const b=this.bana(p),kvar=(b?.pins||[]).filter((q:any)=>!q.s).map((q:any)=>q.i);if(!b){const g=this.grupper.findIndex(l=>l.some(x=>x.id===p));return{v:'bowl',kan:false,msg:g<0?'Titta på tv:n':'Snart är det din tur',sub:g<0?'':`${this.P[p]||0} poäng hittills`,big:'🎳'}}
    if(b.st==='sikta'&&this.fas==='kast')return{v:'bowl',kan:true,kvar,x:b.x,a:0,v0:b.a,kast:b.kast,jätte:this.jätte};
    return{v:'bowl',kan:false,msg:b.st==='sikta'?'Gör dig redo!':b.st==='rullar'?'Klotet rullar…':b.st==='ner'?b.text:`${this.P[p]} poäng`,sub:b.st==='klar'?'Vänta på de andra':b.st==='sikta'?'Håll hårt i telefonen':'',big:b.text==='STRIKE!'?'🎉':'🎳'}}
  res(){return this.ps.map(p=>({id:p.id,v:this.P[p.id],t:`${this.P[p.id]} poäng`}))}
}
