/** Allt som telefonen och tv:n behöver veta om Slottskriget. */
export const KOL=10,RAD=9,PENG=75;
export const MTRL:Record<string,{n:string,e:string,pris:number,tät:number,hp:number,tål:number,f:string}>={
 t:{n:'Trä',e:'🪵',pris:1,tät:.62,hp:24,tål:6,f:'#c98a4b'},s:{n:'Sten',e:'🪨',pris:3,tät:1.55,hp:66,tål:10,f:'#9aa3b5'},i:{n:'Is',e:'🧊',pris:1,tät:.7,hp:11,tål:4.5,f:'#8fdcff'},
 g:{n:'Gummi',e:'🟣',pris:2,tät:.5,hp:1e9,tål:1e9,f:'#e86bb0'},x:{n:'Dynamit',e:'🧨',pris:3,tät:.6,hp:9,tål:7,f:'#e5463b'},b:{n:'Balk',e:'➖',pris:2,tät:.62,hp:34,tål:9,f:'#a9682f'},a:{n:'Tak',e:'🔺',pris:1,tät:.45,hp:18,tål:6,f:'#d2503f'},
 m:{n:'Stål',e:'⚙️',pris:5,tät:2.1,hp:190,tål:16,f:'#6f7f95'},h:{n:'Hö',e:'🌾',pris:1,tät:.34,hp:26,tål:15,f:'#e8c25a'},l:{n:'Klister',e:'🍯',pris:2,tät:.6,hp:32,tål:8,f:'#7ed957'}};
/** Världarna man slåss i. Varje värld ändrar lite på reglerna. */
export const LAND:{id:string,n:string,d:string}[]=[{id:'ang',n:'Ängarna',d:'Perfekt väder för krig'},{id:'vinter',n:'Vinterlandet',d:'Klossarna är hala'},{id:'oken',n:'Öknen',d:'Här blåser det rejält'},{id:'mane',n:'Månen',d:'Allt svävar långsamt'},{id:'vulkan',n:'Vulkanön',d:'Det kan regna lava'},{id:'godis',n:'Godisriket',d:'Allt studsar lite extra'},{id:'spok',n:'Spökön',d:'Något stjäl klossar här'}];
export const VAPEN:Record<string,{n:string,e:string,d:string,knapp?:string,ant:number}>={
 sten:{n:'Stenbumling',e:'🪨',d:'Tung och pålitlig. Tar aldrig slut.',ant:99},
 ko:{n:'Kon',e:'🐄',d:'Tryck i luften så blir hon tre kalvar.',knapp:'DELA KON!',ant:2},
 bomb:{n:'Bomben',e:'💣',d:'Smäller strax efter att den landat.',knapp:'SPRÄNG NU!',ant:2},
 kyl:{n:'Kylskåpet',e:'🗄️',d:'Väldigt tungt. Flyger inte så långt.',ant:2},
 piano:{n:'Pianot',e:'🎹',d:'Tryck i luften så faller det rakt ner.',knapp:'SLÄPP PIANOT!',ant:1},
 anka:{n:'Gummiankan',e:'🦆',d:'Studsar runt och smäller till slut.',knapp:'SPRÄNG ANKAN!',ant:2},
 eld:{n:'Eldtunnan',e:'🔥',d:'Sätter eld på allt av trä.',ant:1},
 surs:{n:'Surströmmingen',e:'🐟',d:'Stanken får riddarna att hoppa ut.',ant:1},
 alg:{n:'Älgen',e:'🫎',d:'Landar och springer rakt fram genom allt.',ant:1},
 sag:{n:'Sågklingan',e:'🪚',d:'Skär rakt igenom trä, tak och hö.',ant:2},
 hal:{n:'Svarta hålet',e:'🕳️',d:'Suger in allt i närheten och smäller.',ant:1},
 blixt:{n:'Åskmolnet',e:'⛈️',d:'Tre blixtar slår ner. Stål leder ström!',ant:1},
 bi:{n:'Bikupan',e:'🐝',d:'Arga bin jagar närmaste riddare.',ant:1},
 frys:{n:'Frysbomben',e:'❄️',d:'Gör om klossarna till skör is.',ant:2},
 fyrv:{n:'Fyrverkeriet',e:'🎆',d:'Tryck i luften så blir det sju raketer.',knapp:'TÄND!',ant:1},
 tomte:{n:'Tomtegänget',e:'🎅',d:'Fyra trädgårdstomtar på en gång.',ant:2},
 toa:{n:'Toaletten',e:'🚽',d:'Spolar bort allt som står löst.',ant:1},
 hona:{n:'Hönan',e:'🐔',d:'Tryck i luften så värper hon bomber.',knapp:'VÄRP!',ant:2}};
export const RITN:{n:string,r:string[]}[]=[
 {n:'Borgen',r:['..........','....a.....','...b==....','.a.tKt..a.','.s.b==..s.','.s.tRt..s.','.s.b==..s.','.s.t.t..s.','.s.s.sQ.s.']},
 {n:'Pyramiden',r:['..........','..........','...b==....','...tKt....','..b==b==..','..sRssQs..','..tttttt..','..ssssss..','.tttttttt.']},
 {n:'Istornet',r:['..........','...a..a...','...i..i...','..b==b==..','..iKiiRi..','..b==b==..','..iQii.i..','..ssii.i..','..ssssss..']},
 {n:'Bunkern',r:['..........','..........','..........','..........','..b==b==..','.ssKssRss.','.b==ttb==.','.s.sttsQs.','.tttttttt.']},
 {n:'Gummihuset',r:['..........','..........','....a.....','...b==....','...gKg....','..b==b==..','..gRggQg..','..tttttt..','.gggttggg.']},
 {n:'Tornen',r:['.a......a.','.t......t.','.tR....Qt.','.tt....tt.','.ttb==.tt.','.tttKttttt','.ttb==ttt.','.ttt.tttt.','.ssssssss.']},
 {n:'Stålvalvet',r:['..........','..........','..........','...a..a...','..b==b==..','..tKtmRt..','..b==b==..','..mtQtmt..','..ssssss..']},
 {n:'Höladan',r:['..........','....a.....','...hhh....','...hKh....','..b==b==..','..hRhhQh..','..b==b==..','.hhhhhhhh.','.hhhhhhhh.']},
 {n:'Pagoden',r:['..........','....a.....','...b==....','...tKt....','..b==b==..','..tRttQt..','..b==b==..','..t.tt.t..','..ssssss..']},
 {n:'Muren',r:['..........','..........','..........','.a..a..a..','.b==b==b==','.tKtttRtQt','.b==b==b==','.t.ts.st.t','.sssssssss']},
 {n:'Klisterborgen',r:['..........','...aaa....','...lKl....','..llllll..','..lRttQl..','..tttttt..','..l.ll.l..','..t.tt.t..','..ssssss..']},
 {n:'Utkikstornet',r:['..........','....K.....','...lll....','....m.....','....m.....','..b==b==..','..sRttQs..','..b==b==..','.tttttttt.']},
 {n:'Iglon',r:['..........','..........','....ii....','...iiii...','..b==b==..','..iiKiRi..','..b==b==..','.iiQiiiii.','.iiiiiiii.']},
 {n:'Dynamitkällaren',r:['..........','..........','...a..a...','..b==b==..','..tKttRt..','..b==b==..','..sQstts..','..sssxxs..','.ssssssss.']}];
/** En rutas plats i strängen. Rad 0 är marken. */
export const ruta=(x:number,y:number)=>y*KOL+x;
export interface Plan{r:string[],f:Record<string,number>}
export function planAv(rit:string[],spegla:boolean):Plan{const r=Array(KOL*RAD).fill('.'),f:Record<string,number>={};rit.forEach((rad,i)=>{const y=RAD-1-i;let s=rad.padEnd(KOL,'.').slice(0,KOL);if(spegla)s=[...s].reverse().join('').replace(/==b/g,'b==');[...s].forEach((c,x)=>{if('KRQ'.includes(c))f[c]=ruta(x,y);else r[ruta(x,y)]=c})});return{r,f}}
export const kostar=(r:string[])=>r.reduce((n,c)=>n+(MTRL[c]?.pris||0),0);
