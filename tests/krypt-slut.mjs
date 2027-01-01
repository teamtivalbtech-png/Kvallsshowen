// Kassaskåpets slutruta med få, lagom och många spelare. Kör: node tests/krypt-slut.mjs
import {rum} from './tre-hjalp.mjs';const UT=process.env.UT||'/tmp';let fel=0;
for(const bots of [1,3,9]){const R=await rum({n:3,bots,w:960,h:540});const G=(f,a)=>R.tv.evaluate(f,a);
await G(()=>{__show.startSingle('krypt');if(!__show.inst)__show.next()});await R.tv.waitForFunction(()=>__show.inst?.redo,null,{timeout:60000});
await G(()=>{const g=__show.inst;g.botTick=()=>true;__show.players[0].name='Maximiliana-Li';g.api.clearTimers();g.api.stopCountdown();if(!g.delar?.length)g.kör?.();});
await R.T[0].getByText('Starta').click().catch(()=>{});await R.tv.waitForTimeout(600);
await G(()=>{const g=__show.inst;g.api.clearTimers();g.api.stopCountdown();g.di=g.delar.length-1;g.nr++;g.final();const id=__show.players[0].id;g.nivå[id]=g.lås.length;g.mål.push(id);g.sen=id;g.finalut();g.sen=id;g.api.refresh()});await R.tv.waitForTimeout(2500);
const q=await G(()=>{const r=document.querySelector('.krfin').getBoundingClientRect(),h=document.querySelector('.krfin h1').getBoundingClientRect();return[h.left>=0&&h.right<=innerWidth,Math.round(h.height),Math.round(r.bottom/innerHeight*100)]});if(!q[0]||q[2]>64)fel++;console.log(3+bots,'spelare',q);await R.bild(UT+'/kslut'+(3+bots)+'.jpg');await(R.b||R.klar||R.stäng)?.close?.();R.slut?.()}
console.log('fel',fel);process.exit(fel?1:0)
