import {useEffect,useState} from 'react';
// Små hjälpare som delas av de nya programmen.
export const rnd=(a:number,b:number)=>a+Math.random()*(b-a),clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
export const useTick=(ms=200)=>{const[,f]=useState(0);useEffect(()=>{const i=setInterval(()=>f(n=>n+1),ms);return()=>clearInterval(i)},[ms])};
type Part={x:number,y:number,vx:number,vy:number,l:number,r:number,c:string};
export const burst=(x:number,y:number,n:number,cs:string[],v=.7):Part[]=>Array.from({length:n},()=>{const a=Math.random()*6.283,s=v*(.25+Math.random());return{x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.15,l:.5+Math.random()*.9,r:.004+Math.random()*.008,c:cs[Math.random()*cs.length|0]}});
export const stepParts=(l:Part[],dt:number,g=.9)=>{for(const p of l){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=g*dt}return l.filter(p=>p.l>0)};
export const drawParts=(x:CanvasRenderingContext2D,l:Part[],k:number)=>{for(const p of l){x.globalAlpha=Math.min(1,p.l*2);x.fillStyle=p.c;x.fillRect((p.x-p.r)*k,(p.y-p.r)*k,p.r*2*k,p.r*2*k)}x.globalAlpha=1};
export const RANK=[1000,800,650,520,420,340,270,210,160,120,90,60];
/** Hur många bokstäver som skiljer två ord åt. */
export const lev=(a:string,b:string)=>{let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
