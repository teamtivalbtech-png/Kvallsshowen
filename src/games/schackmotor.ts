// Schackreglerna och datorns drag. Rutorna är 0–63, där 0 är a8 och 63 är h1. Stora bokstäver är vita pjäser, små är svarta.
export type Sida='w'|'b';
export interface Drag{f:number;t:number;p?:string}
/** r = rockadrätter (KQkq), e = ruta för en passant eller -1, h = halvdrag sedan bonde flyttats eller pjäs slagits. */
export interface Lage{b:string[];s:Sida;r:string;e:number;h:number}
export const nyttLage=():Lage=>({b:('rnbqkbnrpppppppp'+'.'.repeat(32)+'PPPPPPPPRNBQKBNR').split(''),s:'w',r:'KQkq',e:-1,h:0});
export const namn=(q:number)=>'abcdefgh'[q&7]+(8-(q>>3));
export const vit=(c:string)=>c>='A'&&c<='Z';
export const farg=(c:string):Sida|''=>c==='.'?'':vit(c)?'w':'b';
export const andra=(s:Sida):Sida=>s==='w'?'b':'w';
const SP=[[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]],KU=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],RAK=KU.slice(0,4),SNED=KU.slice(4);
// Färdiga listor över vart en pjäs når från varje ruta, så att datorn hinner tänka även på en svag tv.
const nar=(d:number[][])=>Array.from({length:64},(_,q)=>d.map(([x,y])=>[(q&7)+x,(q>>3)+y]).filter(([x,y])=>x>=0&&x<8&&y>=0&&y<8).map(([x,y])=>y*8+x));
const stralar=(d:number[][])=>Array.from({length:64},(_,q)=>d.map(([x,y])=>{const l:number[]=[];let a=(q&7)+x,b=(q>>3)+y;while(a>=0&&a<8&&b>=0&&b<8){l.push(b*8+a);a+=x;b+=y}return l}).filter(l=>l.length));
const HOPP=nar(SP),KUNG=nar(KU),TORN=stralar(RAK),LOP=stralar(SNED);
const BV=nar([[-1,1],[1,1]]),BS=nar([[-1,-1],[1,-1]]);// rutor varifrån en vit respektive svart bonde slår hit
export function hotad(b:string[],q:number,av:Sida){
  const w=av==='w',P=w?'P':'p',N=w?'N':'n',B=w?'B':'b',R=w?'R':'r',Q=w?'Q':'q',K=w?'K':'k';
  for(const x of w?BV[q]:BS[q])if(b[x]===P)return true;
  for(const x of HOPP[q])if(b[x]===N)return true;
  for(const x of KUNG[q])if(b[x]===K)return true;
  for(const l of TORN[q])for(const x of l){const c=b[x];if(c==='.')continue;if(c===R||c===Q)return true;break}
  for(const l of LOP[q])for(const x of l){const c=b[x];if(c==='.')continue;if(c===B||c===Q)return true;break}
  return false}
export const kung=(l:Lage,s:Sida)=>l.b.indexOf(s==='w'?'K':'k');
export const iSchack=(l:Lage,s:Sida=l.s)=>{const k=kung(l,s);return k>=0&&hotad(l.b,k,andra(s))};
/** Alla drag utan hänsyn till om den egna kungen hamnar i schack. */
function raa(l:Lage,baraSlag=false):Drag[]{
  const ut:Drag[]=[],b=l.b,w=l.s==='w';
  for(let q=0;q<64;q++){const c=b[q];if(c==='.'||vit(c)!==w)continue;const k=c.toLowerCase();
    if(k==='p'){const d=w?-8:8,start=w?6:1,sist=w?0:7,rad=q>>3;const lagg=(t:number)=>{if(t>>3===sist)for(const p of'qrbn')ut.push({f:q,t,p});else ut.push({f:q,t})};
      const ett=q+d;if(b[ett]==='.'&&(!baraSlag||ett>>3===sist)){lagg(ett);if(!baraSlag&&rad===start&&b[ett+d]==='.')ut.push({f:q,t:ett+d})}
      const x=q&7;if(x>0){const t=ett-1;if(b[t]!=='.'?vit(b[t])!==w:t===l.e)lagg(t)}if(x<7){const t=ett+1;if(b[t]!=='.'?vit(b[t])!==w:t===l.e)lagg(t)}
      continue}
    if(k==='n'||k==='k'){for(const t of(k==='n'?HOPP:KUNG)[q])if(b[t]==='.'?!baraSlag:vit(b[t])!==w)ut.push({f:q,t});
      if(k==='k'&&!baraSlag&&q===(w?60:4)){const m=andra(l.s),K=w?'K':'k',Q=w?'Q':'q',R=w?'R':'r';
        if(l.r.includes(K)&&b[q+3]===R&&b[q+1]==='.'&&b[q+2]==='.'&&!hotad(b,q,m)&&!hotad(b,q+1,m))ut.push({f:q,t:q+2});
        if(l.r.includes(Q)&&b[q-4]===R&&b[q-1]==='.'&&b[q-2]==='.'&&b[q-3]==='.'&&!hotad(b,q,m)&&!hotad(b,q-1,m))ut.push({f:q,t:q-2})}
      continue}
    const ga=(S:number[][])=>{for(const r of S)for(const t of r){if(b[t]==='.'){if(!baraSlag)ut.push({f:q,t});continue}if(vit(b[t])!==w)ut.push({f:q,t});break}};
    if(k!=='b')ga(TORN[q]);if(k!=='r')ga(LOP[q])}
  return ut}
const HORN:Record<number,string>={0:'q',7:'k',56:'Q',63:'K',4:'kq',60:'KQ'};
export function gor(l:Lage,d:Drag):Lage{
  const b=l.b.slice(),c=b[d.f],w=l.s==='w',bonde=c==='p'||c==='P',slag=b[d.t]!=='.';
  b[d.f]='.';b[d.t]=d.p?(w?d.p.toUpperCase():d.p):c;
  if(bonde&&d.t===l.e&&!slag)b[d.t+(w?8:-8)]='.';
  if((c==='k'||c==='K')&&Math.abs(d.t-d.f)===2){const h=d.t>d.f;b[h?d.f+1:d.f-1]=b[h?d.f+3:d.f-4];b[h?d.f+3:d.f-4]='.'}
  let r=l.r;if(r)for(const q of[d.f,d.t])if(HORN[q])for(const x of HORN[q])r=r.replace(x,'');
  return{b,s:andra(l.s),r,e:bonde&&Math.abs(d.t-d.f)===16?(d.f+d.t)/2:-1,h:bonde||slag?0:l.h+1}}
export const lagliga=(l:Lage,baraSlag=false)=>raa(l,baraSlag).filter(d=>!iSchack(gor(l,d),l.s));
/** Ställningen som text. En passant räknas bara när draget verkligen går att göra, så att upprepningar blir rätt. */
export const nyckel=(l:Lage)=>l.b.join('')+l.s+l.r+(l.e>=0&&lagliga(l,true).some(d=>d.t===l.e&&l.b[d.f].toLowerCase()==='p')?l.e:'-');
/** Kan den här sidan över huvud taget göra matt? */
export function kanMatta(b:string[],s?:Sida){let n=0;const lop:number[]=[];let spr=0;for(let q=0;q<64;q++){const c=b[q],k=c.toLowerCase();if(c==='.'||k==='k'||(s&&farg(c)!==s))continue;if(k==='p'||k==='r'||k==='q')return true;n++;if(k==='b')lop.push(((q>>3)+q)&1);else spr++}
  if(n<2)return false;return spr>0||new Set(lop).size>1}
export type Slut='matt'|'patt'|'upprepning'|'femtio'|'material'|'';
export function slutlage(l:Lage,antal:number):Slut{if(!lagliga(l).length)return iSchack(l)?'matt':'patt';if(antal>=3)return'upprepning';if(l.h>=100)return'femtio';if(!kanMatta(l.b))return'material';return''}
const BOK:Record<string,string>={n:'S',b:'L',r:'T',q:'D',k:'K',p:''};
/** Draget med svenska beteckningar, till exempel Sf3 eller exd5. */
export function skriv(l:Lage,d:Drag){const c=l.b[d.f].toLowerCase();let s='';
  if(c==='k'&&Math.abs(d.t-d.f)===2)s=d.t>d.f?'O-O':'O-O-O';
  else{const x=l.b[d.t]!=='.'||(c==='p'&&d.t===l.e);if(c==='p')s=x?'abcdefgh'[d.f&7]:'';else{s=BOK[c];const fl=lagliga(l).filter(o=>o.t===d.t&&o.f!==d.f&&l.b[o.f]===l.b[d.f]);if(fl.length)s+=!fl.some(o=>(o.f&7)===(d.f&7))?'abcdefgh'[d.f&7]:!fl.some(o=>o.f>>3===d.f>>3)?String(8-(d.f>>3)):namn(d.f)}s+=(x?'x':'')+namn(d.t)+(d.p?'='+BOK[d.p]:'')}
  const n=gor(l,d);if(iSchack(n))s+=lagliga(n).length?'+':'#';return s}
// ---- Datorn ----
const V:Record<string,number>={p:100,n:320,b:330,r:500,q:900,k:0};
const T:Record<string,number[]>={
p:[0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,12,12,20,30,30,20,12,12,5,5,10,26,26,10,5,5,0,0,2,22,22,0,0,0,5,-4,-8,0,0,-10,-4,5,5,10,10,-22,-22,10,10,5,0,0,0,0,0,0,0,0],
n:[-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
b:[-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
r:[0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
q:[-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
k:[-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,-5,-5,-5,-5,20,20,20,30,10,0,0,10,30,20]};
const KS=Array.from({length:64},(_,q)=>{const x=Math.abs((q&7)-3.5),y=Math.abs((q>>3)-3.5);return Math.round(30-(x+y)*10)});
/** Ställningens värde för den som ska dra. */
export function varde(l:Lage){let s=0,tungt=0;for(let q=0;q<64;q++){const c=l.b[q];if(c==='.')continue;const k=c.toLowerCase();if(k!=='p'&&k!=='k')tungt+=V[k]}
  const slut=tungt<2600;for(let q=0;q<64;q++){const c=l.b[q];if(c==='.')continue;const w=c<'a',k=w?c.toLowerCase():c,i=w?q:q^56;s+=(w?1:-1)*(V[k]+(k==='k'&&slut?KS[q]:T[k][i]))}
  if(slut){const fv=kung(l,'w'),fb=kung(l,'b');if(fv>=0&&fb>=0&&Math.abs(s)>300){const f=s>0?fb:fv,av=Math.abs((fv&7)-(fb&7))+Math.abs((fv>>3)-(fb>>3));s+=(s>0?1:-1)*((Math.abs((f&7)-3.5)+Math.abs((f>>3)-3.5))*12-av*6)}}
  return l.s==='w'?s:-s}
const ordna=(l:Lage,d:Drag[])=>{const p=(m:Drag)=>{const o=l.b[m.t];return(o!=='.'?V[o.toLowerCase()]*10-V[l.b[m.f].toLowerCase()]+10000:0)+(m.p==='q'?9000:0)};return d.map(m=>({m,v:p(m)})).sort((a,b)=>b.v-a.v).map(x=>x.m)};
const slagen=(b:string[])=>b.indexOf('K')<0||b.indexOf('k')<0;
/** Räknar klart alla slagväxlingar, så att datorn inte tror att en skyddad pjäs är gratis. */
function lugn(l:Lage,a:number,be:number,n:number):number{const v=varde(l);if(v>=be||n<=0)return v;if(v>a)a=v;for(const d of ordna(l,raa(l,true))){const o=l.b[d.t];if(o==='k'||o==='K')return 90000;const g=gor(l,d);const x=-lugn(g,-be,-a,n-1);if(x>=be)return x;if(x>a)a=x}return a}
function* sok(l:Lage,dj:number,a:number,be:number,ply:number):Generator<void,number,void>{
  if(slagen(l.b))return -90000;if(dj<=0)return lugn(l,a,be,5);if(dj<=1)yield;let bast=-1e9,nagot=false;
  for(const d of ordna(l,raa(l))){const g=gor(l,d);if(iSchack(g,l.s))continue;nagot=true;const x=-(yield* sok(g,dj-1,-be,-a,ply+1));if(x>bast)bast=x;if(x>a)a=x;if(a>=be)break}
  if(!nagot)return iSchack(l)?-80000+ply:0;return l.h>=100?0:bast}
/** Tänker i små bitar. `basta` håller hela tiden det bästa draget hittills. Nivå 1 är lätt, 2 lagom och 3 svår. */
export class Tankare{basta:Drag|null=null;klar=false;djup=0;g:Generator<void,void,void>;
  constructor(public l:Lage,public niva=2,public sett:Record<string,number>={}){this.g=this.kor()}
  *kor(){const l=this.l;let dr=lagliga(l);if(!dr.length)return;dr=ordna(l,dr.sort(()=>Math.random()-.5));this.basta=dr[0];const brus=this.niva===1?110:this.niva===2?18:6,skak=new Map(dr.map(d=>[d,(Math.random()-.5)*brus]));
    for(let dj=1;dj<=[1,2,5][this.niva-1];dj++){let a=-1e9,b=dr[0];const v=new Map<Drag,number>();for(const d of dr){const n=gor(l,d);let x=-(yield* sok(n,dj-1,-1e9,-(a-brus),1));if((this.sett[nyckel(n)]||0)>=1&&x>-200)x-=60;x+=skak.get(d)!;v.set(d,x);if(x>a){a=x;b=d;if(dj>1&&d!==dr[0]&&x>(v.get(dr[0])??-1e9))this.basta=d}yield}
      this.basta=b;this.djup=dj;if(a>70000)return;dr=[...dr].sort((p,q)=>v.get(q)!-v.get(p)!)}}
  /** Kör i högst så här många millisekunder. */
  steg(ms:number){const t=performance.now();while(!this.klar&&performance.now()-t<ms)if(this.g.next().done)this.klar=true;return this.klar}}
