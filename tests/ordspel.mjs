// Heads Up, Charader och Alias: hela ordet syns, bara en trycker, inga dubbeltryck. Kör: node tests/ordspel.mjs
import {rum} from './tre-hjalp.mjs';import {writeFileSync} from 'fs';
let fel=0;const ok=(v,t)=>{if(!v){fel++;console.log('FEL',t)}else console.log('ok ',t)};const UT=process.env.UT||'/tmp';
const R=await rum({n:4,w:960,h:540});const{tv,T}=R;const v=ms=>tv.waitForTimeout(ms);
const pid=await tv.evaluate(()=>__show.players.map(p=>p.id));const tel=id=>T[pid.indexOf(id)];const G=f=>tv.evaluate(f);
// — Heads Up —
await tv.evaluate(()=>{__show.startSingle('pann');if(!__show.inst)__show.next()});await tv.waitForFunction(()=>__show.inst?.game?.step==='val'||__show.inst?.step==='val');
await G(()=>{window.g=__show.inst.game||__show.inst});await G(()=>g.pick(g.val[3]));let h=await G(()=>g.h.id),d=await G(()=>g.domare);ok(h!==d,'domaren är inte den med telefonen i pannan');
await v(9000);ok(await G(()=>g.step==='go'),'startar');
const P=tel(h),D=tel(d),A=T.find(t=>t!==P&&t!==D);
ok(await P.locator('button.ok,button.pass,.ndk button').count()===0,'pannan har inga knappar');ok(await A.locator('.ndk button').count()===0,'andra har inga knappar');ok(await D.locator('.ndk button').count()===2,'domaren har två knappar');
await R.bild(UT+'/pann_tv.jpg');await R.bild(UT+'/pann_h.jpg',P);await R.bild(UT+'/pann_d.jpg',D);await R.bild(UT+'/pann_a.jpg',A);
await v(800);await D.locator('.ndk .ok').dblclick({force:true});await v(300);ok(await G(()=>g.log.length)===1,'dubbeltryck räknas en gång');await R.bild(UT+'/pann_ok.jpg',P);
await v(1000);const f0=await G(()=>g.word);await D.locator('.ndk .pass').click();await v(900);await D.locator('.ndu').click();await v(300);ok(await G(()=>g.word)===f0&&await G(()=>g.log.length)===1,'ångra ger tillbaka ordet');
// Lutning ska inte göra något alls
const n0=await G(()=>g.n);await P.evaluate(()=>{for(const b of [0,80,170,-80,20,90])window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{beta:b,gamma:-85,alpha:0}))});await v(700);ok(await G(()=>g.n)===n0,'lutning gör inget');
// Alla ord på alla skärmar
const ord=await G(()=>window.__pann||null);
const lista=['Prinsessan Estelle','Personlig assistent','Begravningsentreprenör','Barnkalas med clown','Sagan om Karl-Bertil Jonsson','Ingen vill veta var du köpt din tröja','Känn ingen sorg för mig Göteborg','Ål','Gift vid första ögonkastet','Studentmössa','Auktionsförrättare','Counter-Strike','Fysioterapeut','Säkerhetsnål'];
for(const s of [{width:320,height:568},{width:360,height:640},{width:390,height:664},{width:430,height:932},{width:412,height:780},{width:568,height:320},{width:780,height:360},{width:844,height:390}]){for(const t of [P,D,A])await t.setViewportSize(s);
 for(const w of lista){await tv.evaluate(w=>{g.word=w;g.n++;g.log=[];__show.bump()},w);await v(110);
  for(const[t,q]of [[P,'.npanna b'],[D,'.ndw'],[A,'.ndw']]){const r=await t.evaluate(q=>{const e=document.querySelector(q);if(!e)return{x:'saknas'};const g=document.createRange();g.selectNodeContents(e);const a=[...g.getClientRects()];return{w:innerWidth,h:innerHeight,l:Math.min(...a.map(b=>b.left)),r:Math.max(...a.map(b=>b.right)),t:Math.min(...a.map(b=>b.top)),b:Math.max(...a.map(b=>b.bottom)),t2:e.textContent}},q);
   if(r.x||r.l<-1||r.r>r.w+1||r.t<-6||r.b>r.h+6){fel++;console.log('FEL ryms inte',q,s.width+'x'+s.height,w,JSON.stringify(r))}}
  }
 const kn=await D.evaluate(()=>{const b=[...document.querySelectorAll('.ndk button')].map(e=>e.getBoundingClientRect());return b.length&&b.every(r=>r.bottom<=innerHeight+1&&r.top>=0)});if(!kn){const sc=await D.evaluate(()=>[document.documentElement.scrollHeight,innerHeight,...[...document.querySelectorAll('.ndk button')].map(e=>Math.round(e.getBoundingClientRect().bottom))]);console.log('KNAPP utanför',s.width+'x'+s.height,sc);fel++}
 await R.bild(`${UT}/pann_${s.width}.jpg`,P);await R.bild(`${UT}/dom_${s.width}.jpg`,D)}
for(const t of T)await t.setViewportSize({width:390,height:760});
// Domaren försvinner: någon annan tar över
await D.close();await tv.waitForFunction(d=>!__show.players.find(p=>p.id===d)?.connected||g.domare!==d,d,{timeout:20000}).catch(()=>{});await v(500);ok(await G(()=>g.domare)!==d&&await G(()=>g.domare)!==h,'ny domare när den gamla försvinner');
await G(()=>g.stop());await v(400);await R.bild(UT+'/pann_visa.jpg');
// — Charader —
await tv.evaluate(()=>{__show.stopGame?.();__show.startSingle('mime');if(!__show.inst)__show.next()});await v(1500);await G(()=>{window.g=__show.inst.game||__show.inst});await R.bild(UT+'/mime_set.jpg');if(await G(()=>g.set))await G(()=>g.begin());await v(500);
let m=await G(()=>g.cur.m.id),dm=await G(()=>g.dom());ok(m!==dm,'mimaren är inte domare');const M=tel(m),K=tel(dm);await R.bild(UT+'/mime_redo.jpg',M);await M.getByText('Starta').click();await v(600);
ok(await M.locator('.ndk button').count()===0,'mimaren har inga knappar');ok(await M.locator('.ndw').count()===1,'mimaren ser ordet');const lagm=await G(()=>g.cur.t.members.includes(g.dom()));ok((await K.locator('.ndw').count()===0)===lagm,'lagkamraten ser inte ordet');
await R.bild(UT+'/mime_m.jpg',M);await R.bild(UT+'/mime_d.jpg',K);await v(700);await K.locator('.ndk .ok').dblclick({force:true});await v(300);ok(await G(()=>g.w)===1,'ett rätt trots dubbeltryck');await v(800);await K.locator('.ndu').click();await v(300);ok(await G(()=>g.w)===0&&await G(()=>g.cur.t.w)===0,'ångra tar bort poängen');await R.bild(UT+'/mime_tv.jpg');
// — Alias —
await tv.evaluate(()=>{__show.startSingle('alias');if(!__show.inst)__show.next()});await v(1500);await G(()=>{window.g=__show.inst.game||__show.inst});const c=await G(()=>g.cur?.id);if(c&&tel(c)){const C=tel(c);await C.getByText('Starta').click();await v(1000);await C.locator('.ndk .ok').dblclick({force:true});await v(300);ok(await G(()=>g.log.length)===1,'alias: ett rätt trots dubbeltryck');await R.bild(UT+'/alias.jpg',C)}else console.log('alias: ingen egen tur',c);
console.log('fel',fel,R.fel);await R.b.close();process.exit(fel||R.fel.length?1:0);
