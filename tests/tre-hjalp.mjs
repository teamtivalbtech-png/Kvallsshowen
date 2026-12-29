// Startar en tv och några telefoner för 3D-spelen.
import {createRequire} from 'module';const pw=createRequire(process.env.PWR||'/')('playwright');
export async function rum({n=2,bots=0,base=process.env.BASE||'http://localhost:4174',lite=process.env.LITE||'1',w=960,h=540,dpr=1,tel={width:390,height:760},ua,setup}={}){
 const b=await pw.chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dpr,userAgent:ua});const fel=[];
 const tv=await c.newPage();tv.on('pageerror',e=>fel.push('TV '+e.message+' '+(e.stack||'').split('\n')[1]));tv.on('console',m=>{if(m.type()==='error'&&!/Failed to load|WebSocket|ERR_/.test(m.text()))fel.push('TV: '+m.text().slice(0,300))});
 await tv.goto(base+'/tv?local=1&lite='+lite);await tv.waitForFunction(()=>window.__show);const kod=await tv.evaluate(()=>__show.code);const T=[];
 for(let i=0;i<n;i++){const p=await c.newPage();await p.setViewportSize(tel);p.on('pageerror',e=>fel.push('TEL '+e.message));await p.goto(`${base}/?r=${kod}&local=1&n=${['Anna','Bosse','Cilla','David','Ella','Fia','Gustav','Hanna'][i]}`);T.push(p)}
 await tv.waitForFunction(k=>__show.players.length===k,n);if(bots)await tv.evaluate(k=>{for(let i=0;i<k;i++)__show.addBot()},bots);await tv.bringToFront();
 return{b,c,tv,T,fel,bild:(f,p=tv)=>p.screenshot({path:f,type:'jpeg',quality:88}),start:async id=>{await tv.evaluate(id=>{__show.startSingle(id);if(!__show.inst)__show.next()},id);await tv.waitForFunction(()=>__show.inst?.redo,null,{timeout:60000})}}}
