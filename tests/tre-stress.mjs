// Paus, hopp, avhopp, lag, många spelare, tappad grafik, byte av spel mitt i. Körs på 3D-spelen.
import {rum} from './tre-hjalp.mjs';let bad=0;const ok=(n,v,x='')=>{console.log(v?'ok ':'FEL',n,x);if(!v)bad++};
for(const id of (process.env.IDS||'slott,bomben,golf').split(',')){const r=await rum({n:3,bots:9,w:1280,h:720,lite:process.env.LITE||'1'});const{tv,T,fel}=r;const v=(f,a)=>tv.evaluate(f,a);
 await r.start(id);await tv.waitForTimeout(9000);await r.bild(`/tmp/w/x_${id}_12.jpg`);ok(id+' 12 spelare går',await v(()=>!!__show.inst.scen&&__show.inst.scen.n>20));
 // Paus fryser spelet
 await T[0].getByText('Paus',{exact:true}).click();await tv.waitForTimeout(700);const a=await v(()=>JSON.stringify(['t','lt','cd','time','ph','left','burn','läge'].map(k=>typeof __show.inst[k]==='object'?0:__show.inst[k])));await tv.waitForTimeout(1200);const b=await v(()=>JSON.stringify(['t','lt','cd','time','ph','left','burn','läge'].map(k=>typeof __show.inst[k]==='object'?0:__show.inst[k])));ok(id+' paus fryser',a===b,a);await T[0].getByText(/Fortsätt/).first().click();await tv.waitForTimeout(900);ok(id+' fortsätter',await v(()=>JSON.stringify(['t','lt','cd','time','ph','left','burn','läge'].map(k=>typeof __show.inst[k]==='object'?0:__show.inst[k])))!==b);
 // En spelare försvinner och kommer tillbaka
 const u=T[1].url();await T[1].goto('about:blank');await tv.waitForTimeout(1500);await T[1].goto(u);await tv.waitForTimeout(2500);const txt=await T[1].evaluate(()=>document.body.innerText);ok(id+' tillbaka efter avbrott',txt.length>20&&!/fel|gick inte/i.test(txt),txt.slice(0,60).replace(/\n/g,' | '));
 // Grafiken tappas (händer när tv:n får ont om minne)
 await v(()=>{const g=__show.inst;window.__gs=g.scen;g.scen.r.forceContextLoss()});await tv.waitForTimeout(4000);ok(id+' grafiken kommer tillbaka',await v(()=>__show.inst.scen&&__show.inst.scen!==__gs&&__show.inst.scen.n>3));await r.bild(`/tmp/w/x_${id}_ctx.jpg`);
 // Nästa steg många gånger tills spelet är slut
 let n=0;while(n++<160&&await v(id=>__show.def?.id===id&&__show.stage==='game',id)){await T[0].getByText(/Nästa steg/).click({timeout:1500}).catch(()=>{});await tv.waitForTimeout(700)}ok(id+' går att hoppa igenom',!(await v(id=>__show.def?.id===id&&__show.stage==='game',id)),n+' tryck '+await v(()=>__show.stage));await tv.waitForTimeout(1500);await r.bild(`/tmp/w/x_${id}_slut.jpg`);
 ok(id+' vinnare',await v(()=>{const p=__show.players.map(p=>__show.total?.[p.id]??0);return p.some(x=>x>0)}),JSON.stringify(await v(()=>__show.players.slice(0,4).map(p=>p.score))));
 ok(id+' inga fel',!fel.length,fel.slice(0,4).join(' || '));await r.b.close()}
console.log(bad?bad+' FEL':'ALLT OK');
