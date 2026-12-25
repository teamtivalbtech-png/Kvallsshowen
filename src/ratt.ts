// Skrivna svar: små stavfel, böjningar, särskrivningar och andra namn på samma sak räknas som rätt.
import {lev} from './games/hjalp';
export const enkel=(s:any)=>String(s??'').toLowerCase().normalize('NFC').replace(/[éèê]/g,'e').replace(/ü/g,'y').replace(/&/g,' och ').replace(/[^a-zåäö0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const S=(s:string)=>s.split('\n').map(r=>r.split(',').map(x=>x.trim()));
/** Första ordet är det i spelet, resten är andra sätt att säga samma sak. */
const ANDRA:Record<string,string[]>=Object.fromEntries(S(`baksmälla,bakfylla,bakis,bakfull
bakfylla,baksmälla,bakis,bakfull
toalettpapper,toapapper,dasspapper
hårfön,fön,hårtork,hårtorkare
solglasögon,solbrillor,brillor
skateboard,skejtboard,bräda,skate
skejtboard,skateboard,skate
elsparkcykel,sparkcykel,elscooter,elspark
grävling,grävlingen
badanka,anka,gummianka
glasstrut,glass,mjukglass
kaffekopp,kopp,mugg,kaffemugg
tekanna,kanna
dammsugare,dammsug
robotdammsugare,dammsugarrobot
tvättmaskin,tvätt
rulltrappa,trappa
sjöjungfru,mermaid
alien,utomjording,rymdvarelse,marsian
astronaut,rymdman,kosmonaut
clown,pajas
cowboy,kofösare
tomte,jultomte,tomten
trädgårdstomte,tomte
spöke,vålnad
häxa,trollpacka
brandbil,brandkår,brandkårsbil
polisbil,polis
berg-och-dalbana,bergochdalbana,bergbana
karusell,karusellen
sockervadd,spunnet socker
hamburgare,burgare,cheeseburgare
köttbulle,köttbullar
kanelbulle,bulle
taxikö,kö till taxi
tinderdejt,dejt,tinder
första dejten,dejt,första dejt
brandlarm,brandvarnare
fågelholk,holk
fallskärm,skärmflygare
luftballong,varmluftsballong,ballong
rymdraket,raket
rymdskepp,ufo,tefat,rymdfarkost
helikopter,chopper
kräfta,kreftor,hummer
bläckfisk,octopus
haj,hajen
halsduk,scarf
vantar,handskar
gummistövlar,stövlar
drakflygare,flyga drake,drake
discokula,diskokula,spegelboll
förstoringsglas,lupp
häftapparat,häftare
väckarklocka,klocka
armbandsur,klocka,armbandsklocka
ficklampa,lampa
glödlampa,lampa,ljus
skattkista,kista,skatt
sandslott,slott
sovande katt,katt
hundvalp,valp,hund
födelsedagstårta,tårta
jordgubbstårta,tårta
prinsesstårta,tårta
ostmacka,smörgås,macka,ostsmörgås
majskolv,majs
vattenmelon,melon
uggla,berguv
trumset,trummor
piano,flygel
bokhylla,hylla
garderob,klädskåp
hårborste,borste
målvakt,målis
visselpipa,pipa
pokal,buckla
schackpjäs,schack
tärning,tärningar
spelkort,kortlek,kort
nalle,teddybjörn,gosedjur,nallebjörn
sjörövarflagga,piratflagga
pirat,sjörövare
midsommarstång,majstång
fotbollshuligan,huligan
sommarstuga,stuga
hotellfrukost,frukost,buffé
systembolaget,systemet,bolaget
brevlåda,postlåda
paraply,regnskydd
fjärrkontroll,dosa
gymkort,gym
ölmage,mage
kebabpizza,pizza
surströmming,fisk,strömming`).map(r=>[r[0],r.slice(1)]));
const utan=(s:string)=>s.replace(/^(en|ett|den|det|de|två|några) (?=.)/,'').replace(/ /g,''),stam=(s:string)=>s.replace(/(arna|erna|orna|ern|arn|orn|en|et|an|ar|er|or|na|a|e)$/,'');
const SLUT=/^(n|t|en|et|na|ar|er|or|arna|erna|orna|r|rna|s)$/,bojd=(a:string,b:string)=>a.length>2&&b.startsWith(a)&&SLUT.test(b.slice(a.length));
/** Är svaret så likt att det tydligt är samma ord? */
export function likt(svar:string,ratt:string,slack=0){const x=utan(enkel(svar)),y=utan(enkel(ratt));if(!x||!y)return false;if(x===y||bojd(x,y)||bojd(y,x))return true;const a=stam(x),b=stam(y);if(a.length>3&&a===b)return true;return !/^\d+$/.test(y)&&y.length>=6&&lev(x,y)<=Math.max(1,slack)}
/** Skrivet svar på ett ritat eller gissat ord. */
export const rattOrd=(svar:string,ord:string)=>likt(svar,ord)||(ANDRA[ord.toLowerCase()]||[]).some(x=>likt(svar,x));
/** Hel fras: ett stavfel per tolv bokstäver är okej. */
export const rattFras=(svar:string,fras:string)=>likt(svar,fras,Math.min(3,Math.floor(enkel(fras).length/12)));
/** Samla svar som betyder samma sak, även om de är böjda eller felstavade. */
export function samma(a:string,b:string){return likt(a,b)}
