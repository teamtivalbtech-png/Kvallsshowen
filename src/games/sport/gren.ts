// Gemensamt för alla grenar i Kvällssport. Reglerna vet inget om 3D: de går att köra utan bild i testerna.
import {snd} from '../../audio';
export const kl=(x:number,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a:number,b:number,t:number)=>a+(b-a)*t,sl=(a=1,b?:number)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)/.87;
export const tal=(x:any,d=0)=>{const n=typeof x==='number'?x:NaN;return Number.isFinite(n)?n:d};
export class Gren{
  id='';T=0;tk=0;klar=false;fx:any[]=[];P:Record<string,number>={};rop:{s:string,u?:string,n:number}|null=null;rn=0;stats:any={};
  constructor(public api:any,public ps:any[]){for(const p of ps)this.P[p.id]=0}
  /** Stort rop mitt på tv:n. */
  ropa(s:string,u?:string){this.rop={s,u,n:++this.rn}}
  ljud(n:string,v=.6,r=1){snd.fx(n,v,r)}
  /** Speltiden när något hände på telefonen, även om det kom fram lite senare. */
  när(t:any){const å=typeof t==='number'?(Date.now()-t)/1000:0;return this.T-(Number.isFinite(å)?kl(å,0,.45):0)}
  på(id:string){return this.api.online().some((p:any)=>p.id===id)}
  namn(id:string){return this.ps.find(p=>p.id===id)?.name||'Någon'}
  start(){}tick(_:number){}onInput(_:string,__:any){}onStream(_:string,__:any){}phone(_:string):any{return null}botTick(_:string,__:number){}onLeave(_:string){}timeUp(){}
  /** Högst värde vinner grenen. */
  res(){return this.ps.map(p=>({id:p.id,v:this.P[p.id]||0,t:String(this.P[p.id]||0)}))}
}
