import React,{useEffect,useRef,useState} from 'react';import {Av,Canvas,shuffle} from './base';import {ahead,count,Cd,emo,label} from './action';
// Fem actionspel där alla spelar samtidigt på tv:n: Fotbollskaos, Ormkampen, Flaxkampen, Rött ljus grönt ljus och Tornbygget.
// Alla mått räknas i skärmhöjder, så att spelen ser likadana ut på alla tv-apparater.
const rnd=(a:number,b:number)=>a+Math.random()*(b-a),clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const useTick=(ms=200)=>{const[,f]=useState(0);useEffect(()=>{const i=setInterval(()=>f(n=>n+1),ms);return()=>clearInterval(i)},[ms])};
type Part={x:number,y:number,vx:number,vy:number,l:number,r:number,c:string};
const burst=(x:number,y:number,n:number,cs:string[],v=.7):Part[]=>Array.from({length:n},()=>{const a=Math.random()*6.283,s=v*(.25+Math.random());return{x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.15,l:.5+Math.random()*.9,r:.004+Math.random()*.008,c:cs[Math.random()*cs.length|0]}});
const stepParts=(l:Part[],dt:number,g=.9)=>{for(const p of l){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=g*dt}return l.filter(p=>p.l>0)};
const drawParts=(x:CanvasRenderingContext2D,l:Part[],k:number)=>{for(const p of l){x.globalAlpha=Math.min(1,p.l*2);x.fillStyle=p.c;x.fillRect((p.x-p.r)*k,(p.y-p.r)*k,p.r*2*k,p.r*2*k)}x.globalAlpha=1};
const watch=(msg='Du är med i nästa runda',big='👀')=>({k:'wait',msg,sub:'Titta på tv:n',big,key:'watch'});
const RANK=[1000,800,650,520,420,340,270,210,160,120,90,60];

// — Fotbollskaos —
const PX=.8,PY=.385,GY=.14,GD=.05,PR=.04,BR=.024,GOALS=5;
class Boll{
  ps:any[]=[];b={x:0,y:0,vx:0,vy:0,rot:0};score=[0,0];time=120;cd=4;over=false;msg='';fx:Part[]=[];goalT=0;gold=false;last:any=null;lastT:any[]=[null,null];corner=0;tk=0;shake=0;team:any[]=[];win=-1;trail:any[]=[];
  constructor(public api:any){}
  start(){this.api.music('action');const on=this.api.online(),t=this.api.mode()==='team'?this.api.teams():[];let S:any[][]=[[],[]];
    if(t.length>=2){S=[t[0].members.filter((p:any)=>p.connected),t.slice(1).flatMap((x:any)=>x.members).filter((p:any)=>p.connected)];this.team=[{name:t[0].name,color:t[0].color},{name:t.length>2?'Övriga lag':t[1].name,color:t[1].color}]}
    if(!S[0].length||!S[1].length){S=[[],[]];[...shuffle(on.filter((p:any)=>!p.bot)),...shuffle(on.filter((p:any)=>p.bot))].forEach((p,i)=>S[i%2].push(p))}
    if(!this.team.length)this.team=[{name:'Lag Guld',color:'#ffc23d'},{name:'Lag Is',color:'#4fd1ff'}];
    S.forEach((l,i)=>l.forEach(p=>this.add(p,i)));this.place();this.api.refresh()}
  add(p:any,side:number){this.ps.push({id:p.id,p,side,x:0,y:0,vx:0,vy:0,ix:0,iy:0,held:0,kick:0,dash:0,cd:0,seen:Date.now()})}
  place(){for(const i of [0,1]){const l=this.ps.filter(s=>s.side===i),n=l.length;l.forEach((s,k)=>{const col=n>3?k%2:0;s.x=(i?1:-1)*(.24+col*.24);s.y=n===1?0:(k/(n-1)-.5)*Math.min(.6,.16*n);s.vx=s.vy=0;s.kick=s.dash=0})}this.b={x:0,y:0,vx:0,vy:0,rot:0};this.last=null;this.lastT=[null,null];this.corner=0;this.trail=[]}
  me(p:string){return this.ps.find(s=>s.id===p)}
  onStream(p:string,d:any){const s=this.me(p);if(!s)return;s.ix=clamp(+d.x||0,-1,1);s.iy=clamp(+d.y||0,-1,1);const k=d.b?1:0;if(k&&!s.held)s.kick=.2;s.held=k}
  onLeave(p:string){const s=this.me(p);if(s)s.ix=s.iy=0}
  tick(dt:number){this.tk=performance.now();this.fx=stepParts(this.fx,dt);this.shake=Math.max(0,this.shake-dt);if(this.over)return;
    if(this.goalT>0){this.goalT-=dt;const b=this.b;b.vx*=Math.exp(-dt*5);b.vy*=Math.exp(-dt*5);b.x=clamp(b.x+b.vx*dt,-PX-GD+BR,PX+GD-BR);b.y+=b.vy*dt;if(this.goalT<=0){this.msg='';if(this.gold||Math.max(...this.score)>=GOALS)return this.done();this.place();this.cd=2.99;this.api.refresh()}return}
    if(count(this,dt)){if(this.cd<=0)this.api.sfx('whistle');this.tk=0;return}
    // Den som ansluter mitt i matchen hamnar i laget med minst spelare.
    if(Math.random()<dt)for(const p of this.api.online())if(!this.me(p.id)&&this.ps.length<12){const n=[0,1].map(i=>this.ps.filter(s=>s.side===i).length);const i=n[0]<=n[1]?0:1;this.add(p,i);const s=this.me(p.id);s.x=i?.5:-.5;this.api.refresh()}
    this.time-=dt;if(this.time<=0){if(this.score[0]===this.score[1]&&!this.gold){this.gold=true;this.time=40;this.api.sfx('siren');this.api.refresh()}else return this.done()}
    const b=this.b;
    for(const s of this.ps){s.cd-=dt;s.dash-=dt;const v=s.dash>0?1.25:.5,k=1-Math.exp(-dt*(s.dash>0?22:8));s.vx+=(s.ix*v-s.vx)*k;s.vy+=(s.iy*v-s.vy)*k;s.x=clamp(s.x+s.vx*dt,-PX+PR*.4,PX-PR*.4);s.y=clamp(s.y+s.vy*dt,-PY+PR*.5,PY-PR*.5)}
    for(let i=0;i<this.ps.length;i++)for(let j=i+1;j<this.ps.length;j++){const A=this.ps[i],B=this.ps[j],dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy)||.001;if(d<PR*2){const o=(PR*2-d)/2,nx=dx/d,ny=dy/d;A.x-=nx*o;A.y-=ny*o;B.x+=nx*o;B.y+=ny*o;const p=(A.dash>0?.5:0)-(B.dash>0?.5:0);if(p>0){B.vx+=nx*p;B.vy+=ny*p}else if(p<0){A.vx+=nx*p;A.vy+=ny*p}}}
    for(const s of this.ps)if(s.kick>0){const dx=b.x-s.x,dy=b.y-s.y,d=Math.hypot(dx,dy)||.001;if(d<PR+BR+.035){const im=Math.hypot(s.ix,s.iy),l=im>.25?.5:0;let nx=dx/d*(1-l)+(l?s.ix/im*l:0),ny=dy/d*(1-l)+(l?s.iy/im*l:0);const m=Math.hypot(nx,ny)||1;b.vx=nx/m*1.35;b.vy=ny/m*1.35;s.kick=0;s.cd=.35;this.touch(s);this.api.sfx('thud');this.fx.push(...burst(b.x,b.y,7,['#fff','#cdebc0'],.35))}else{s.kick-=dt;if(s.kick<=.12&&s.cd<=0&&Math.hypot(s.ix,s.iy)>.3){s.dash=.16;s.cd=1.1;s.kick=0;this.api.sfx('swoosh')}}}
    const f=Math.exp(-dt*.85);b.vx*=f;b.vy*=f;const sp=Math.hypot(b.vx,b.vy);if(sp>1.6){b.vx*=1.6/sp;b.vy*=1.6/sp}
    const n=Math.max(1,Math.ceil(sp*dt/.012));for(let i=0;i<n;i++){b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;b.rot+=b.vx*dt/n/BR;
      for(const s of this.ps){const dx=b.x-s.x,dy=b.y-s.y,d=Math.hypot(dx,dy)||.001;if(d<PR+BR){const nx=dx/d,ny=dy/d,rv=(b.vx-s.vx)*nx+(b.vy-s.vy)*ny;b.x=s.x+nx*(PR+BR);b.y=s.y+ny*(PR+BR);if(rv<0){b.vx-=nx*rv*1.55;b.vy-=ny*rv*1.55}this.touch(s)}}
      const mouth=Math.abs(b.y)<GY-BR*.4;
      if(Math.abs(b.x)>PX-BR&&mouth){if(Math.abs(b.x)>PX+BR*.6)return this.goal(b.x>0?0:1)}
      else{if(Math.abs(b.x)>PX-BR){b.x=Math.sign(b.x)*(PX-BR);b.vx*=-.78}if(Math.abs(b.y)>PY-BR){b.y=Math.sign(b.y)*(PY-BR);b.vy*=-.78}}}
    // Fastnar bollen i ett hörn knuffas den ut igen.
    this.corner=Math.abs(b.x)>PX-.09&&Math.abs(b.y)>PY-.09?this.corner+dt:0;if(this.corner>2.2){this.corner=0;b.vx=-Math.sign(b.x)*.75;b.vy=-Math.sign(b.y)*.45;this.api.sfx('pop')}
    this.trail.push({x:b.x,y:b.y});if(this.trail.length>9)this.trail.shift()}
  touch(s:any){this.last=s;this.lastT[s.side]=s}
  goal(t:number){this.score[t]++;this.goalT=3;this.shake=.5;const own=this.last&&this.last.side!==t,s=own?this.last:this.lastT[t];this.msg=own?`Självmål av ${s.p.name}!`:s?`MÅL! ${s.p.name}`:'MÅL!';if(s&&!own){this.api.award(s.id,250);this.api.stat(s.id,'goals',1)}this.fx.push(...burst(this.b.x,this.b.y,90,[this.team[t].color,'#fff','#fff7e8'],1.1));this.api.sfx('goal');this.api.refresh()}
  done(){this.over=true;const[a,b]=this.score;this.win=a===b?-1:a>b?0:1;this.msg=this.win<0?'Oavgjort!':`${this.team[this.win].name} vinner!`;for(const s of this.ps)this.api.award(s.id,this.score[s.side]*120+(this.win===s.side?700:this.win<0?350:0));this.api.sfx('fanfare');if(this.win>=0)for(const x of [-.5,0,.5])this.fx.push(...burst(x,-.1,50,[this.team[this.win].color,'#fff'],1));this.api.after(5500,()=>this.api.end());this.api.refresh()}
  botTick(p:string,now:number){const s=this.me(p);if(!s||this.over||this.goalT>0||this.cd>0)return true;const b=this.b,dir=s.side?-1:1,mates=this.ps.filter(q=>q.side===s.side);const by=[...mates].sort((m,n)=>Math.hypot(m.x-b.x,m.y-b.y)-Math.hypot(n.x-b.x,n.y-b.y));const goalie=mates.length>=3&&[...mates].filter(q=>q.p.bot).sort((m,n)=>(m.x-n.x)*dir)[0]===s;let tx,ty,sp=.78;
    if(goalie&&by[0]!==s){tx=-dir*(PX-.07);ty=clamp(b.y*.55,-GY,GY)}
    else if(by[0]===s||by[1]===s&&mates.length>3){const gx=dir*PX-b.x,gy=-b.y*.9,gm=Math.hypot(gx,gy)||1,bx=b.x-gx/gm*(PR+BR*.6),byy=b.y-gy/gm*(PR+BR*.6);const behind=(b.x-s.x)*dir>0;tx=behind?bx:b.x-dir*.13;ty=behind?byy:b.y+(s.y>b.y?.1:-.1);const near=Math.hypot(b.x-s.x,b.y-s.y)<PR+BR+.03;if(near&&behind&&now>(s.nk||0)){s.nk=now+700+Math.random()*900;s.kick=.2}if(near)sp=.95}
    else{const k=mates.indexOf(s);tx=b.x*.45-dir*(.18+.06*(k%3));ty=((k%3)-1)*.2+b.y*.2}
    const dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy);s.ix=d<.015?0:dx/d*sp;s.iy=d<.015?0:dy/d*sp;return true}
  phone(p:string){const s=this.me(p);if(!s)return watch('Du kommer strax in på planen','⚽');const t=this.team[s.side];if(this.over)return{k:'wait',key:'slut',msg:this.win===s.side?'Ni vann!':this.win<0?'Oavgjort':'Ni förlorade',sub:`${this.score[0]}–${this.score[1]}`,big:this.win===s.side?'🏆':'⚽'};return{k:'joystick',key:'boll',hint:`${t.name}. Gör mål åt ${s.side?'vänster ⬅️':'höger ➡️'}`,action:'SKJUT',col:t.color,av:s.p.avatar}}
  cache:any=null;
  field(w:number,h:number,k:number){const key=w+'x'+h;if(this.cache?.key===key)return this.cache.c;const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d')!;x.translate(w/2,h*.535);x.scale(k,k);
    for(let i=0;i<10;i++){x.fillStyle=i%2?'#2f8f46':'#36a050';x.fillRect(-PX+i*PX/5,-PY,PX/5+.001,PY*2)}
    for(const d of [-1,1]){x.fillStyle='#0b2a14';x.fillRect(d<0?-PX-GD:PX,-GY,GD,GY*2);x.strokeStyle='#ffffff55';x.lineWidth=.0022;x.beginPath();for(let i=0;i<=4;i++){const q=d*(PX+GD*i/4);x.moveTo(q,-GY);x.lineTo(q,GY)}for(let i=0;i<=10;i++){const q=-GY+GY*2*i/10;x.moveTo(d*PX,q);x.lineTo(d*(PX+GD),q)}x.stroke();x.strokeStyle='#fff';x.lineWidth=.009;x.beginPath();x.moveTo(d*PX,-GY);x.lineTo(d*(PX+GD),-GY);x.lineTo(d*(PX+GD),GY);x.lineTo(d*PX,GY);x.stroke()}
    x.strokeStyle='#ffffffd0';x.lineWidth=.005;x.strokeRect(-PX,-PY,PX*2,PY*2);x.beginPath();x.moveTo(0,-PY);x.lineTo(0,PY);x.stroke();x.beginPath();x.arc(0,0,.1,0,6.3);x.stroke();for(const d of [-1,1]){x.strokeRect(d<0?-PX:PX-.15,-.23,.15,.46);x.beginPath();x.arc(d*(PX-.1),0,.006,0,6.3);x.fillStyle='#fff';x.fill()}x.fillStyle='#fff';x.beginPath();x.arc(0,0,.007,0,6.3);x.fill();
    this.cache={key,c};return c}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);const k=Math.min(h,w/1.76),e=this.goalT>0||this.over||this.cd>0?0:ahead(this);x.save();if(this.shake>0){const q=this.shake*h*.018;x.translate((Math.random()-.5)*q,(Math.random()-.5)*q)}x.drawImage(this.field(w,h,k),0,0);x.translate(w/2,h*.535);
    const b=this.b;this.trail.forEach((t,i)=>{x.globalAlpha=i/60;x.fillStyle='#fff';x.beginPath();x.arc(t.x*k,t.y*k,BR*k*(.4+i*.06),0,6.3);x.fill()});x.globalAlpha=1;
    for(const s of this.ps){const X=(s.x+s.vx*e)*k,Y=(s.y+s.vy*e)*k,r=PR*k,c=this.team[s.side].color;x.fillStyle='#0005';x.beginPath();x.ellipse(X+r*.12,Y+r*.34,r*1.05,r*.8,0,0,6.3);x.fill();if(s.dash>0){x.globalAlpha=.35;x.fillStyle=c;x.beginPath();x.arc(X-s.vx*k*.05,Y-s.vy*k*.05,r,0,6.3);x.fill();x.globalAlpha=1}x.fillStyle=c;x.beginPath();x.arc(X,Y,r,0,6.3);x.fill();x.lineWidth=k*.005;x.strokeStyle=s.kick>0?'#fff':'#16081f';x.stroke();label(x,{...s.p,color:c},X,Y,r*.92)}
    const bx=(b.x+b.vx*e)*k,by=(b.y+b.vy*e)*k,sz=Math.round(BR*k*1.9),im=emo('⚽',sz);x.fillStyle='#0006';x.beginPath();x.ellipse(bx+sz*.1,by+sz*.3,sz*.5,sz*.32,0,0,6.3);x.fill();x.save();x.translate(bx,by);x.rotate(b.rot);x.drawImage(im,-im.width/2,-im.height/2);x.restore();
    drawParts(x,this.fx,k);x.restore()}}
function BollTv({g}:any){useTick(250);const Side=({i}:any)=><div className={'bside s'+i} style={{'--c':g.team[i]?.color} as any}><b>{g.team[i]?.name}</b><p>{g.ps.filter((s:any)=>s.side===i).map((s:any)=><Av key={s.id} p={s.p}/>)}</p></div>;
  return <div className="ny boll"><Canvas draw={g.draw}/><div className="bscore"><Side i={0}/><div className="bnum"><em key={'a'+g.score[0]}>{g.score[0]}</em><i>{g.gold?'Nästa mål vinner':`${Math.floor(Math.max(0,g.time)/60)}:${String(Math.floor(Math.max(0,g.time)%60)).padStart(2,'0')}`}</i><em key={'b'+g.score[1]}>{g.score[1]}</em></div><Side i={1}/></div>{g.msg&&<div className="nymsg" key={g.msg+g.score.join()} style={{'--c':g.over?(g.team[g.win]?.color||'#fff7e8'):undefined} as any}>{g.msg}</div>}<Cd g={g}/></div>}

// — Ormkampen —
const OW=960,OH=540,OR=3,ROUNDS=5;const POW:any={sudd:'🧽',fart:'⚡',spok:'👻',kyla:'🧊'};
class Orm{
  ps:any[]=[];round=0;t=0;cd=4;over=false;msg='';tk=0;pts:any={};pow:any[]=[];spawn=5;fx:Part[]=[];grid=new Uint8Array(OW*OH);age=new Int32Array(OW*OH);tc:any=null;note='';
  constructor(public api:any){}
  start(){this.api.music('action');this.go()}
  ctx(){if(!this.tc){this.tc=document.createElement('canvas');this.tc.width=OW;this.tc.height=OH}return this.tc.getContext('2d')}
  wipe(){this.grid.fill(0);this.ctx().clearRect(0,0,OW,OH)}
  go(){this.wipe();this.t=0;this.cd=4;this.over=false;this.msg='';this.note='';this.pow=[];this.spawn=4;this.fx=[];const on=shuffle(this.api.online());this.ps=on.map((p:any,i:number)=>{const a=i/on.length*6.283+.3,r=.62;const x=OW/2+Math.cos(a)*OW/2*r,y=OH/2+Math.sin(a)*OH/2*r;return{id:p.id,p,n:i+1,x,y,a:Math.atan2(OH/2-y,OW/2-x)+rnd(-.5,.5),i:0,alive:true,gap:rnd(1.5,3),fast:0,ghost:0,slow:0}});this.api.refresh()}
  me(p:string){return this.ps.find(s=>s.id===p)}
  onStream(p:string,d:any){const s=this.me(p);if(s)s.i=d.s<0?-1:d.s>0?1:0}
  onLeave(p:string){const s=this.me(p);if(s)s.i=0}
  die(s:any){if(!s.alive)return;s.alive=false;this.api.sfx('boom');this.fx.push(...burst(s.x/OH,s.y/OH,34,[s.p.color,'#fff'],.55));for(const o of this.ps)if(o.alive){this.api.award(o.id,100);this.pts[o.id]=(this.pts[o.id]||0)+1}this.api.refresh()}
  hit(s:any,x:number,y:number){const X=x|0,Y=y|0;if(X<3||Y<3||X>=OW-3||Y>=OH-3)return true;if(s.ghost>0)return false;const k=Y*OW+X,v=this.grid[k];return v>0&&(v!==s.n||this.t*1000-this.age[k]>330)}
  move(s:any,dt:number){s.fast-=dt;s.ghost-=dt;s.slow-=dt;const sp=92*(s.fast>0?1.65:1)*(s.slow>0?.55:1);s.a+=s.i*2.95*(s.fast>0?1.3:1)*dt;s.gap-=dt;if(s.gap<-.27)s.gap=rnd(1.8,3.6);const open=s.gap<0||s.ghost>0;const n=Math.max(1,Math.ceil(sp*dt)),px=s.x,py=s.y,c=Math.cos(s.a),q=Math.sin(s.a);
    for(let i=0;i<n;i++){s.x+=c*sp*dt/n;s.y+=q*sp*dt/n;const f=OR+1;if(this.hit(s,s.x+c*f,s.y+q*f)||this.hit(s,s.x+Math.cos(s.a+.8)*f,s.y+Math.sin(s.a+.8)*f)||this.hit(s,s.x+Math.cos(s.a-.8)*f,s.y+Math.sin(s.a-.8)*f)){this.die(s);break}
      if(!open){const X=s.x|0,Y=s.y|0,T=this.t*1000|0;for(let j=-OR;j<=OR;j++)for(let m=-OR;m<=OR;m++)if(j*j+m*m<=OR*OR+1){const kx=X+m,ky=Y+j;if(kx>=0&&ky>=0&&kx<OW&&ky<OH){const k=ky*OW+kx;if(this.grid[k]!==s.n||this.t*1000-this.age[k]>330){this.grid[k]=s.n;this.age[k]=T}}}}}
    if(!open){const x=this.ctx();x.strokeStyle=s.p.color;x.lineWidth=OR*2+1;x.lineCap='round';x.beginPath();x.moveTo(px,py);x.lineTo(s.x,s.y);x.stroke()}}
  tick(dt:number){this.tk=performance.now();this.fx=stepParts(this.fx,dt);if(this.over)return;if(count(this,dt)){this.tk=0;return}
    const alive=()=>this.ps.filter(s=>s.alive);if(!alive().some(s=>!s.p.bot)&&this.ps.some(s=>!s.p.bot))dt*=2.2;
    let left=dt;while(left>0){const d=Math.min(.02,left);left-=d;this.t+=d;for(const s of this.ps)if(s.alive)this.move(s,d)}
    this.spawn-=dt;if(this.spawn<=0&&this.pow.length<3){this.spawn=rnd(4,7);const k=Object.keys(POW);this.pow.push({x:rnd(70,OW-70),y:rnd(60,OH-60),k:k[Math.random()*k.length|0],b:0})}
    for(const q of this.pow){q.b+=dt;for(const s of this.ps)if(!q.hit&&s.alive&&Math.hypot(q.x-s.x,q.y-s.y)<21){q.hit=1;this.api.sfx('coin');this.fx.push(...burst(q.x/OH,q.y/OH,16,['#ffc23d','#fff'],.4));if(q.k==='sudd'){this.wipe();this.note=`${s.p.name} suddade allt!`}if(q.k==='fart'){s.fast=2.6;this.note=`${s.p.name} fick turbo!`}if(q.k==='spok'){s.ghost=3;this.note=`${s.p.name} är ett spöke!`}if(q.k==='kyla'){for(const o of this.ps)if(o!==s)o.slow=3;this.note=`${s.p.name} saktade ner alla andra!`}const nt=this.note;this.api.after(2200,()=>{if(this.note===nt)this.note=''})}}this.pow=this.pow.filter(q=>!q.hit);
    const a=alive();if(a.length<=(this.ps.length>1?1:0)||this.t>80){this.over=true;for(const s of a)this.api.award(s.id,300);this.msg=a.length===1?`${a[0].p.name} vinner rundan!`:'Rundan är slut!';this.api.sfx('fanfare');this.round++;this.api.after(3800,()=>this.round>=ROUNDS?this.api.end():this.go());this.api.refresh()}}
  botTick(p:string,now:number){const s=this.me(p);if(!s?.alive||this.over||this.cd>0)return true;if(now<(s.bt||0))return true;s.bt=now+70+Math.random()*60;const see=(da:number)=>{let x=s.x,y=s.y,a=s.a;for(let i=1;i<=30;i++){a+=da/8*(i<9?1:0);x+=Math.cos(a)*5;y+=Math.sin(a)*5;if(this.hit(s,x,y)&&i>1)return i}return 31};const f=see(0),l=see(-1.7),r=see(1.7);s.i=f>17&&Math.random()<.9?(Math.random()<.06?(l>r?-1:1):0):l>r?-1:1;if(Math.random()<.018)s.bt=now+420;return true}
  phone(p:string){const s=this.me(p);if(!s)return watch('Du är med i nästa runda','🐍');if(!s.alive||this.over)return{k:'wait',key:'d'+this.round+this.over,msg:this.over?'Runda klar':'Du kraschade',sub:`${this.pts[p]||0} poäng hittills`,big:this.over?'🏁':'💥'};return{k:'steer',key:'o'+this.round,hint:'Håll in för att svänga',col:s.p.color,av:s.p.avatar}}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);const k=Math.min(w/OW,h*.93/OH),ox=(w-OW*k)/2,oy=h-OH*k-(h-OH*k)*.15;x.save();x.translate(ox,oy);x.scale(k,k);x.fillStyle='#0d0716';x.fillRect(0,0,OW,OH);x.strokeStyle='#ffffff0c';x.lineWidth=1;x.beginPath();for(let i=60;i<OW;i+=60){x.moveTo(i,0);x.lineTo(i,OH)}for(let i=60;i<OH;i+=60){x.moveTo(0,i);x.lineTo(OW,i)}x.stroke();x.strokeStyle='#ffc23d';x.lineWidth=5;x.strokeRect(2.5,2.5,OW-5,OH-5);if(this.tc)x.drawImage(this.tc,0,0);
    for(const q of this.pow){const c=emo(POW[q.k],30),z=1+Math.sin(q.b*5)*.09;x.fillStyle='#ffffff22';x.beginPath();x.arc(q.x,q.y,22*z,0,6.3);x.fill();x.drawImage(c,q.x-c.width/2,q.y-c.height/2)}
    const e=this.over||this.cd>0?0:ahead(this);for(const s of this.ps){if(!s.alive)continue;const sp=92*(s.fast>0?1.65:1)*(s.slow>0?.55:1),X=s.x+Math.cos(s.a)*sp*e,Y=s.y+Math.sin(s.a)*sp*e;x.globalAlpha=s.ghost>0?.45:1;x.fillStyle=s.p.color;x.beginPath();x.arc(X,Y,6.5,0,6.3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X+Math.cos(s.a)*2.4,Y+Math.sin(s.a)*2.4,2.4,0,6.3);x.fill();
      if(this.cd>0){x.strokeStyle=s.p.color;x.lineWidth=4;x.beginPath();x.moveTo(X+Math.cos(s.a)*14,Y+Math.sin(s.a)*14);x.lineTo(X+Math.cos(s.a)*40,Y+Math.sin(s.a)*40);x.stroke();x.beginPath();x.moveTo(X+Math.cos(s.a)*48,Y+Math.sin(s.a)*48);x.lineTo(X+Math.cos(s.a+.35)*36,Y+Math.sin(s.a+.35)*36);x.lineTo(X+Math.cos(s.a-.35)*36,Y+Math.sin(s.a-.35)*36);x.fillStyle=s.p.color;x.fill();label(x,s.p,X,Y-48,16)}
      else if(this.t<2.5)label(x,s.p,X,Y-40,12);else{x.font='19px serif';x.textAlign='center';x.textBaseline='middle';if(!s.p.photo)x.fillText(s.p.avatar,X,Y-19)}x.globalAlpha=1}
    x.scale(OH,OH);drawParts(x,this.fx,1);x.restore()}}
function OrmTv({g}:any){useTick(250);const l=[...g.ps].sort((a:any,b:any)=>(g.pts[b.id]||0)-(g.pts[a.id]||0));return <div className="ny orm"><Canvas draw={g.draw}/><div className="nybar"><b>Ormkampen {Math.min(g.round+1,ROUNDS)}/{ROUNDS}</b><p>{l.map((s:any)=><span key={s.id} className={s.alive?'':'out'} style={{'--c':s.p.color} as any}><Av p={s.p}/>{g.pts[s.id]||0}</span>)}</p></div>{g.note&&<div className="nynote" key={g.note}>{g.note}</div>}{g.msg&&<div className="nymsg" key={g.round}>{g.msg}</div>}<Cd g={g}/></div>}

// — Flaxkampen —
const BIRD=.034,PW=.12;
class Flax{
  ps:any[]=[];pipes:any[]=[];round=0;t=0;cd=4;over=false;msg='';tk=0;dist=0;v=.4;fx:Part[]=[];n=0;late=0;W=1.78;
  constructor(public api:any){}
  start(){this.api.music('action');this.go()}
  go(){this.t=0;this.cd=4;this.over=false;this.msg='';this.pipes=[];this.n=0;this.dist=0;this.v=.4;this.late=0;this.fx=[];const on=shuffle(this.api.online());this.ps=on.map((p:any,i:number)=>({id:p.id,p,x:.3+(on.length>1?i/(on.length-1):.5)*.3,y:.4+(i%3)*.06,vy:0,alive:true,f:-1,wing:0,got:0,rot:0}));this.api.refresh()}
  me(p:string){return this.ps.find(s=>s.id===p)}
  flap(s:any){if(!s.alive||this.over)return;if(this.cd>0)return;s.vy=-.56;s.wing=.22;this.api.sfx('flap')}
  // Telefonen skickar hur många gånger man tryckt. Då går inget tryck förlorat om ett meddelande försvinner.
  onStream(p:string,d:any){const s=this.me(p);if(!s||!Number.isFinite(d?.f))return;if(s.f<0||d.f<s.f){const first=s.f<0&&d.f>0&&d.n;s.f=d.f;if(first)this.flap(s);return}if(d.f>s.f){s.f=d.f;this.flap(s)}}
  die(s:any){if(!s.alive)return;s.alive=false;s.vy=-.45;const r=this.ps.filter(x=>!x.alive).length;this.api.award(s.id,(r-1)*150+s.got*40);this.api.sfx('hit');this.fx.push(...burst(s.x,s.y,20,['#fff',s.p.color],.5));this.api.refresh()}
  tick(dt:number){this.tk=performance.now();this.fx=stepParts(this.fx,dt);if(count(this,dt)){this.tk=0;return}
    for(const s of this.ps)if(!s.alive){s.vy+=1.9*dt;s.y+=s.vy*dt;s.x-=this.v*dt*.7;s.rot+=dt*7}if(this.over)return;
    this.t+=dt;this.v=Math.min(.74,.4+this.t*.0075);this.dist+=this.v*dt;for(const q of this.pipes)q.x-=this.v*dt;
    const last=this.pipes[this.pipes.length-1];if(!last||last.x<this.W-.56-this.v*.1){this.n++;const gap=Math.max(.25,.4-this.n*.007),y=last?clamp(last.y+rnd(-.3,.3),.12+gap/2,.86-gap/2):.48;this.pipes.push({x:last?Math.max(this.W+.1,last.x+.56):this.W+.1,y,g:gap,id:this.n})}this.pipes=this.pipes.filter(q=>q.x>-.2);
    for(const s of this.ps){if(!s.alive)continue;s.wing=Math.max(0,s.wing-dt);s.vy=Math.min(.95,s.vy+1.75*dt);s.y+=s.vy*dt;if(s.y<BIRD){s.y=BIRD;s.vy=0}if(s.y>.955-BIRD){this.die(s);continue}for(const q of this.pipes){const nx=clamp(s.x,q.x-PW/2,q.x+PW/2),dx=s.x-nx;if(Math.abs(dx)<BIRD){const top=q.y-q.g/2,bot=q.y+q.g/2,r=Math.sqrt(BIRD*BIRD-dx*dx)*.86;if(s.y-r<top||s.y+r>bot){this.die(s);break}}if(q.x+PW/2<s.x-BIRD&&s.last!==q.id&&q.id>(s.last||0)){s.last=q.id;s.got++}}}
    const a=this.ps.filter(s=>s.alive);if(a.length&&!a.some(s=>!s.p.bot)&&this.ps.some(s=>!s.p.bot))this.late+=dt;
    if(a.length<=(this.ps.length>1?1:0)||this.late>4||this.t>90){this.over=true;a.forEach(s=>this.api.award(s.id,(this.ps.length-1)*150+s.got*40+300));this.msg=a.length===1?`${a[0].p.name} flög längst!`:a.length?'Rundan är slut!':'Alla kraschade!';this.api.sfx('fanfare');this.round++;this.api.after(4000,()=>this.round>=3?this.api.end():this.go());this.api.refresh()}}
  botTick(p:string){const s=this.me(p);if(!s?.alive||this.over||this.cd>0)return true;const q=this.pipes.find(k=>k.x+PW/2>s.x-BIRD);if(s.bp!==q?.id){s.bp=q?.id;s.err=Math.random()<.05+this.n*.004?rnd(-.16,.16):rnd(-.03,.03)}const ty=(q&&q.x-s.x<.5?q.y:.5)+(s.err||0)+.05;if(s.y+s.vy*.06>ty&&s.vy>-.1)this.flap(s);return true}
  phone(p:string){const s=this.me(p);if(!s)return watch('Du är med i nästa runda','🐤');if(!s.alive||this.over)return{k:'wait',key:'d'+this.round+this.over,msg:s.alive?'Du överlevde!':'Du kraschade',sub:`${s.got} hinder klarade`,big:s.alive?'🏆':'💥'};return{k:'flap',key:'f'+this.round,label:'FLAXA',hint:'Tryck för att flaxa. Undvik pelarna.',col:s.p.color,av:s.p.avatar}}
  sky:any=null;
  bg(w:number,h:number){const key=w+'x'+h;if(this.sky?.key===key)return this.sky.c;const c=document.createElement('canvas');c.width=Math.ceil(w*1.5);c.height=h;const x=c.getContext('2d')!,W=c.width;const hill=(y:number,a:number,f:number,col:string)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,h);for(let i=0;i<=80;i++){const u=i/80*6.28318;x.lineTo(i/80*W,(y-a*Math.sin(u*f)-a*.45*Math.sin(u*(f*2+1)+1))*h)}x.lineTo(W,h);x.fill()};hill(.72,.07,2,'#5a2a7d');for(let i=0;i<26;i++){const bx=(i*.618%1)*W,bh=(.12+(i*37%17)/100)*h,bw=h*.075;x.fillStyle=i%2?'#431c62':'#3b1857';x.fillRect(bx,h*.82-bh,bw,bh+h*.1);x.fillStyle='#ffc23d88';for(let r=0;r<bh/h/.035-1;r++)for(let q=0;q<3;q++)if((i*7+r*5+q*3)%4)x.fillRect(bx+bw*(.16+q*.27),h*.82-bh+h*(.018+r*.035),bw*.13,h*.015)}hill(.88,.035,3,'#2a0f3d');this.sky={key,c};return c}
  col:any=null;
  pillar(h:number){if(this.col?.h===h)return this.col.c;const w=Math.ceil(PW*h),c=document.createElement('canvas');c.width=w+16;c.height=h;const x=c.getContext('2d')!,g=x.createLinearGradient(8,0,w+8,0);g.addColorStop(0,'#b5304e');g.addColorStop(.35,'#ff7a6b');g.addColorStop(1,'#8d1f45');x.fillStyle=g;x.fillRect(8,0,w,h);x.fillStyle='#fff7e8';for(let i=-1;i<h/(h*.09)+1;i++){x.save();x.beginPath();x.rect(8,0,w,h);x.clip();x.globalAlpha=.85;x.translate(8,i*h*.09+h*.05);x.transform(1,-.35,0,1,0,0);x.fillRect(0,0,w,h*.032);x.restore()}x.fillStyle='#ffc23d';x.fillRect(0,0,w+16,h*.035);x.fillStyle='#b6761a';x.fillRect(0,h*.035,w+16,h*.007);this.col={h,c};return c}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{this.W=w/h;const e=this.over||this.cd>0?0:ahead(this);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b1150');g.addColorStop(.6,'#a03a72');g.addColorStop(1,'#ff9a5b');x.fillStyle=g;x.fillRect(0,0,w,h);const b=this.bg(w,h),o=((this.dist+this.v*e)*h*.28)%b.width;x.drawImage(b,-o,0);if(o>b.width-w)x.drawImage(b,b.width-o,0);
    const c=this.pillar(h);for(const q of this.pipes){const X=(q.x-this.v*e)*h-c.width/2,top=(q.y-q.g/2)*h,bot=(q.y+q.g/2)*h;x.drawImage(c,X,bot);x.save();x.translate(X,top);x.scale(1,-1);x.drawImage(c,0,0);x.restore()}
    x.fillStyle='#16081f';x.fillRect(0,h*.955,w,h*.05);x.fillStyle='#ffc23d';const st=h*.06,so=((this.dist+this.v*e)*h)%(st*2);for(let i=-1;i<w/st/2+1;i++)x.fillRect(i*st*2-so,h*.955,st,h*.007);
    for(const s of this.ps){if(s.y>1.2)continue;const X=(s.x)*h,Y=(s.alive?clamp(s.y+s.vy*e,0,.96):s.y)*h,r=BIRD*h;x.save();x.translate(X,Y);x.rotate(s.alive?clamp(s.vy*.7,-.5,.7):s.rot);const wa=s.wing>0?Math.sin(s.wing/.22*3.14)*-1.1:.35;x.fillStyle='#fff7e8';for(const d of [-1,1]){x.save();x.scale(d,1);x.translate(r*.75,0);x.rotate(wa);x.beginPath();x.ellipse(r*.55,0,r*.75,r*.34,0,0,6.3);x.fill();x.restore()}x.fillStyle=s.p.color;x.beginPath();x.arc(0,0,r,0,6.3);x.fill();x.lineWidth=h*.004;x.strokeStyle='#16081f';x.stroke();x.restore();if(!s.alive)x.globalAlpha=.6;label(x,s.p,X,Y,r*.9);x.globalAlpha=1}
    drawParts(x,this.fx,h)}}
function FlaxTv({g}:any){useTick(250);const l=[...g.ps].sort((a:any,b:any)=>(b.alive?1:0)-(a.alive?1:0)||b.got-a.got);return <div className="ny flax"><Canvas draw={g.draw}/><div className="nybar"><b>Flaxkampen {Math.min(g.round+1,3)}/3</b><p>{l.map((s:any)=><span key={s.id} className={s.alive?'':'out'} style={{'--c':s.p.color} as any}><Av p={s.p}/>{s.got}</span>)}</p></div>{g.msg&&<div className="nymsg" key={g.round}>{g.msg}</div>}<Cd g={g}/></div>}

// — Rött ljus, grönt ljus —
class Ljus{
  ps:any[]=[];st='gron';left=3;red=0;t=0;round=0;cd=4;over=false;msg='';tk=0;done:string[]=[];beep=0;fake=false;fx:Part[]=[];seen=0;
  constructor(public api:any){}
  start(){this.api.music('tense');this.go()}
  go(){this.t=0;this.cd=4;this.over=false;this.msg='';this.done=[];this.st='gron';this.left=rnd(2.6,4.2);this.fake=false;this.beep=0;this.fx=[];this.ps=this.api.online().map((p:any)=>({id:p.id,p,x:0,v:0,h:0,at:0,stun:0,back:0,run:0,fell:0}));this.api.refresh()}
  me(p:string){return this.ps.find(s=>s.id===p)}
  onStream(p:string,d:any){const s=this.me(p);if(!s)return;s.h=d.h?1:0;s.at=Date.now()}
  onLeave(p:string){const s=this.me(p);if(s)s.h=0}
  turn(){if(this.st==='gron'){if(this.fake){this.fake=false;this.left=rnd(1,2.4);this.beep=0;return}this.st='rott';this.left=rnd(1.7,3);this.red=0;this.api.sfx('stinger')}else{this.st='gron';this.left=rnd(1.4,4.4);this.fake=Math.random()<.24;this.beep=0;this.api.sfx('pop')}this.api.refresh()}
  tick(dt:number){this.tk=performance.now();this.fx=stepParts(this.fx,dt,.3);if(this.over)return;if(count(this,dt)){this.tk=0;return}this.t+=dt;this.left-=dt;
    // Tickandet blir snabbare precis innan figuren vänder sig om. Ibland luras den.
    if(this.st==='gron'&&this.left<1.3){this.beep-=dt;if(this.beep<=0){this.beep=Math.max(.07,this.left*.24);this.api.sfx('tick')}}
    if(this.left<=0)this.turn();if(this.st==='rott')this.red+=dt;const now=Date.now();
    for(const s of this.ps){if(s.fin)continue;const on=s.h&&(s.p.bot||now-s.at<900)&&s.stun<=0;if(s.back>0){s.back-=dt;s.x=Math.max(0,s.x-dt*s.bv);if(s.back<=0)s.x=0;continue}s.stun-=dt;
      // Lite marginal efter rött, så att ingen åker dit för att nätet är långsamt.
      if(this.st==='rott'&&on&&this.red>.55){s.back=.7;s.bv=Math.max(.4,s.x/.7);s.stun=1;s.v=0;s.fell++;this.api.sfx('wrong');this.fx.push({x:s.x,y:this.ps.indexOf(s),vx:0,vy:0,l:.6,r:.02,c:'#ff5d5d'} as any);this.api.refresh();continue}
      const go=on&&(this.st==='gron'||this.red<=.55);s.v+=((go?.084:0)-s.v)*(1-Math.exp(-dt*(go?5:14)));s.x+=s.v*dt;s.run+=s.v*dt*120;
      if(s.x>=1){s.x=1;s.fin=this.done.push(s.id);this.api.award(s.id,RANK[s.fin-1]||50);this.api.sfx(s.fin===1?'fanfare':'correct');this.api.refresh()}}
    const hum=this.ps.filter(s=>!s.p.bot),L=hum.length?hum:this.ps;if(L.every(s=>s.fin)||this.t>75){this.over=true;this.ps.forEach(s=>{if(!s.fin)this.api.award(s.id,Math.round(s.x*250))});const w=this.me(this.done[0]);this.msg=w?`${w.p.name} kom först!`:'Ingen hann i mål!';this.round++;this.api.after(4500,()=>this.round>=2?this.api.end():this.go());this.api.refresh()}}
  botTick(p:string,now:number){const s=this.me(p);if(!s||s.fin||this.over)return true;const k=this.st+this.fake;if(s.k!==k){s.k=k;s.ra=now+(this.st==='rott'?(Math.random()<.2?1100:rnd(150,460)):rnd(200,800))}if(now>=s.ra)s.h=this.st==='gron'&&!(this.left<.35&&s.x>.3&&Math.random()<.04)?1:0;s.at=now;return true}
  phone(p:string){const s=this.me(p);if(!s)return watch('Du är med i nästa runda','🚦');if(this.over||s.fin)return{k:'wait',key:'m'+this.round+!!s.fin,msg:s.fin?`Du kom ${s.fin===1?'först':'på plats '+s.fin}!`:'Tiden är slut',sub:s.fin?`+${RANK[s.fin-1]||50}`:'Du hann inte i mål',big:s.fin===1?'🏆':s.fin?'🏁':'⌛'};return{k:'hold',key:'l'+this.round,label:'HÅLL IN = SPRING',hint:'Släpp innan figuren vänder sig om!',col:s.p.color,av:s.p.avatar}}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);const n=this.ps.length,T=h*.13,H=h*.84,lh=Math.min(h*.2,H/n),y0=T+(H-lh*n)/2,x0=w*.075,x1=w*.79;const red=this.st==='rott',e=this.cd>0||this.over?0:ahead(this);
    for(let i=0;i<n;i++){x.fillStyle=i%2?'#0000004d':'#00000033';x.fillRect(0,y0+i*lh,x1+h*.05,lh)}const q=h*.022;for(let j=0;j*q<lh*n;j++)for(let i=0;i<2;i++){x.fillStyle=(i+j)%2?'#fff':'#16081f';x.fillRect(x1+i*q,y0+j*q,q,Math.min(q,lh*n-j*q))}
    this.ps.forEach((s,i)=>{const r=Math.min(lh*.27,h*.052),X=x0+(x1-x0)*Math.min(1,s.x+s.v*e)+(s.fin?h*.05:0),Y=y0+lh*(i+.42),run=s.v>.012&&s.back<=0;const b=run?Math.abs(Math.sin(s.run))*r*.35:0;x.fillStyle='#0006';x.beginPath();x.ellipse(X,Y+r*1.2,r*.9,r*.25,0,0,6.3);x.fill();
      x.strokeStyle='#fff7e8';x.lineWidth=r*.2;x.lineCap='round';for(const d of [-1,1]){const a=run?Math.sin(s.run+(d>0?0:3.14))*.8:d*.18;x.beginPath();x.moveTo(X+d*r*.2,Y+r*.7-b);x.lineTo(X+d*r*.2+Math.sin(a)*r*.6,Y+r*1.2-b*.3);x.stroke()}
      x.save();x.translate(X,Y-b);if(s.back>0)x.rotate(-s.back*12);x.fillStyle=s.p.color;x.beginPath();x.arc(0,0,r,0,6.3);x.fill();x.lineWidth=h*.003;x.strokeStyle=red&&s.h&&!s.p.bot?'#ff5d5d':'#fff';x.stroke();x.restore();label(x,s.p,X,Y-b,r*.9);
      if(s.back>0){x.font=`${r*1.5}px serif`;x.textAlign='center';x.fillText('💫',X+r*1.4,Y-r)}});
    for(const p of this.fx as any[]){x.globalAlpha=Math.max(0,p.l/.6)*.8;x.strokeStyle='#ff5d5d';x.lineWidth=h*.008;x.beginPath();x.moveTo(w*.9,h*.42);x.lineTo(x0+(x1-x0)*p.x,y0+lh*(p.y+.42));x.stroke();x.globalAlpha=1}}}
function LjusTv({g}:any){useTick(150);const red=g.st==='rott';return <div className={'ny ljus '+(red?'red':'green')}><i className="ljbg"/><Canvas draw={g.draw}/><div className="nybar"><b>Rött ljus, grönt ljus {Math.min(g.round+1,2)}/2</b><p><span>{Math.max(0,Math.ceil(75-g.t))} s</span></p></div><div className="ljdoll"><div className="ljsix"><img src="/art/sixten-closed.webp" alt=""/><i/></div><div className="ljlamp"><u className={red?'on':''}/><u className={red?'':'on'}/></div></div>{!g.msg&&g.cd<=0&&<div className="ljsign" key={g.st}>{red?'STOPP!':'SPRING!'}</div>}{g.msg&&<div className="nymsg" key={g.round}>{g.msg}</div>}<Cd g={g}/></div>}

// — Tornbygget —
const BH=.05,BW0=.62,TSEC=55;const TCOL=['#ffc23d','#ff9b42','#ff5d5d','#ff8bd2','#b794ff','#7da2ff','#4fd1ff','#3ee6b8','#a6e84a','#e6e04d'];
class Torn{
  ps:any[]=[];t=0;round=0;cd=4;over=false;msg='';tk=0;fx:Part[]=[];
  constructor(public api:any){}
  start(){this.api.music('action');this.go()}
  go(){this.t=0;this.cd=4;this.over=false;this.msg='';this.fx=[];this.ps=this.api.online().map((p:any)=>{const s:any={id:p.id,p,best:0,perf:0,cam:0,fall:[],pop:0};this.fresh(s,0);return s});this.api.refresh()}
  fresh(s:any,t:number){s.st=[{x:.5,w:BW0}];s.w=BW0;s.t0=t;s.ph=Math.random()<.5?0:Math.PI;s.wait=0;s.str=0}
  me(p:string){return this.ps.find(s=>s.id===p)}
  /** Klossens läge är en ren funktion av tiden, så att ett tryck kan räknas från när det gjordes och inte när det kom fram. */
  at(s:any,t:number){const f=s.st.length-1;return .5+.43*Math.sin((t-s.t0)*Math.min(4.7,1.9+f*.085)+s.ph)}
  onInput(p:string,d:any){const s=this.me(p);if(!s||this.over||this.cd>0||d?.a!=='drop')return;const lag=Number.isFinite(d.t)?clamp((Date.now()-d.t)/1000,0,.35):0;this.drop(s,this.t-lag)}
  drop(s:any,T:number){if(s.wait>0||T-s.t0<.12)return;const top=s.st[s.st.length-1],cx=this.at(s,T),dx=cx-top.x,o=s.w-Math.abs(dx),i=s.st.length;
    if(o<=.015){s.fall.push({x:cx,w:s.w,y:i,v:0,r:0,vr:dx>0?2.5:-2.5,c:i});for(const[k,b] of s.st.entries())if(k&&k>i-9)s.fall.push({x:b.x,w:b.w,y:k,v:-rnd(0,.25),r:0,vr:rnd(-3,3),vx:rnd(-.5,.5),c:k});s.wait=1;s.cam=Math.max(0,i-7);s.st=[s.st[0]];this.api.sfx('boom');this.api.refresh();return}
    if(Math.abs(dx)<.026){s.str++;s.perf++;s.w=Math.min(BW0,s.w+(s.str>=3?.035:0));s.st.push({x:top.x,w:s.w});s.pop=.5;this.api.sfx(s.str>=3?'coin':'correct')}
    else{s.str=0;const x=top.x+dx/2;s.fall.push({x:dx>0?x+o/2+Math.abs(dx)/2:x-o/2-Math.abs(dx)/2,w:Math.abs(dx),y:i,v:0,r:0,vr:dx>0?3:-3,c:i});s.w=o;s.st.push({x,w:o});this.api.sfx('thud')}
    s.t0=this.t;s.ph=Math.random()<.5?0:Math.PI;s.best=Math.max(s.best,s.st.length-1)}
  tick(dt:number){this.tk=performance.now();if(count(this,dt)){this.tk=0;return}this.t+=dt;
    for(const s of this.ps){s.pop=Math.max(0,s.pop-dt);const c=Math.max(0,s.st.length-7);s.cam+=(c-s.cam)*(1-Math.exp(-dt*7));if(s.wait>0){s.wait-=dt;if(s.wait<=0)this.fresh(s,this.t)}for(const f of s.fall){f.v+=22*dt;f.y-=f.v*dt;f.r+=f.vr*dt;f.x+=(f.vx||0)*dt}s.fall=s.fall.filter((f:any)=>f.y>s.cam-6)}
    if(!this.over&&this.t>=TSEC){this.over=true;const l=[...this.ps].sort((a,b)=>b.best-a.best||b.perf-a.perf);l.forEach(s=>this.api.award(s.id,s.best*70+s.perf*30));if(l[0]?.best)this.api.award(l[0].id,400);this.msg=l[0]?.best?`${l[0].p.name} byggde högst: ${l[0].best} våningar!`:'Inga torn alls!';this.round++;this.api.sfx('fanfare');this.api.after(5000,()=>this.round>=2?this.api.end():this.go());this.api.refresh()}}
  botTick(p:string,now:number){const s=this.me(p);if(!s||this.over||this.cd>0||s.wait>0)return true;if(now<(s.nb||0))return true;const top=s.st[s.st.length-1],dx=Math.abs(this.at(s,this.t)-top.x);if(s.tol==null)s.tol=Math.random()<.08?s.w*1.1:rnd(.012,.07);if(dx<s.tol){this.drop(s,this.t);s.tol=null;s.nb=now+rnd(350,900)}return true}
  phone(p:string){const s=this.me(p);if(!s)return watch('Du är med i nästa runda','🏗️');if(this.over)return{k:'wait',key:'s'+this.round,msg:`${s.best} våningar`,sub:`${s.perf} perfekta`,big:'🏗️'};return{k:'flap',key:'t'+this.round,label:'SLÄPP',send:'drop',hint:'Släpp klossen rakt ovanför tornet',col:s.p.color,av:s.p.avatar}}
  draw=(x:CanvasRenderingContext2D,w:number,h:number)=>{x.clearRect(0,0,w,h);const n=this.ps.length,cw=Math.min(w*.96/n,h*.42),x0=(w-cw*n)/2,B=h*.045,base=h*.84,t=this.t+(this.cd>0||this.over?0:ahead(this));
    const box=(cx:number,cy:number,bw:number,c:number,r=0)=>{const W=bw*cw,col=TCOL[c%TCOL.length];x.save();x.translate(cx,cy);if(r)x.rotate(r);x.fillStyle=col;x.fillRect(-W/2,-B,W,B);x.fillStyle='#ffffff55';x.fillRect(-W/2,-B,W,B*.2);x.fillStyle='#0000002e';x.fillRect(-W/2,-B*.18,W,B*.18);if(W>B*1.2&&!r){x.fillStyle='#16081f55';const k=Math.floor(W/(B*.8));for(let i=0;i<k;i++)x.fillRect(-W/2+W*(i+.5)/k-B*.13,-B*.66,B*.26,B*.34)}x.restore()};
    this.ps.forEach((s,i)=>{const X=x0+cw*i;x.fillStyle=i%2?'#0000003d':'#00000026';x.fillRect(X,0,cw,h);x.save();x.beginPath();x.rect(X,h*.1,cw,h*.9);x.clip();const Y=(k:number)=>base-(k-s.cam)*B;
      x.fillStyle='#2a0f3d';x.fillRect(X,Y(0),cw,h);x.fillStyle=s.p.color;x.fillRect(X,Y(0),cw,h*.006);
      for(let k=Math.max(0,Math.floor(s.cam)-3);k<s.st.length;k++){const b=s.st[k];box(X+b.x*cw,Y(k),b.w,k)}
      for(const f of s.fall)box(X+f.x*cw,Y(f.y),f.w,f.c,f.r||.001);
      if(!this.over&&s.wait<=0){const cx=X+this.at(s,t)*cw,cy=Y(s.st.length)-B*1.1;x.strokeStyle='#fff6';x.lineWidth=2;x.beginPath();x.moveTo(cx,0);x.lineTo(cx,cy-B);x.stroke();box(cx,cy,s.w,s.st.length)}
      if(s.pop>0){x.globalAlpha=Math.min(1,s.pop*3);x.fillStyle='#fff';x.font=`400 ${Math.min(cw*.15,h*.04)}px "Bowlby One",serif`;x.textAlign='center';x.fillText(s.str>=3?`${s.str} i rad!`:'Perfekt!',X+cw/2,Y(s.st.length)-B*3.4+s.pop*20);x.globalAlpha=1}
      x.fillStyle='#1d0a2ee8';x.fillRect(X,h*.872,cw,h*.128);x.fillStyle=s.p.color;x.fillRect(X,h*.872,cw,h*.005);x.restore();label(x,s.p,X+cw/2,h*.925,Math.min(cw*.2,h*.042));
      x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffc23d';x.font=`400 ${Math.min(cw*.36,h*.075)}px "Bowlby One",serif`;x.fillText(String(s.st.length-1),X+cw/2,h*.165);x.fillStyle='#fff9';x.font=`600 ${Math.min(cw*.12,h*.022)}px "DM Sans",sans-serif`;x.fillText(`bäst ${s.best}`,X+cw/2,h*.215)})}}
function TornTv({g}:any){useTick(250);return <div className="ny torn"><Canvas draw={g.draw}/><div className="nybar"><b>Tornbygget {Math.min(g.round+1,2)}/2</b><p><span className={TSEC-g.t<10?'hot':''}>{Math.max(0,Math.ceil(TSEC-g.t))} s</span></p></div>{g.msg&&<div className="nymsg" key={g.round}>{g.msg}</div>}<Cd g={g}/></div>}

export const NYAG=[
{id:'boll',title:'Fotbollskaos',tag:'Två lag, en boll, inga regler',how:'Styr din spelare med spaken och skjut med knappen. Först till fem mål vinner.',cat:'Action',icon:'⚽',mins:3,ny:true,make:(a:any)=>new Boll(a),Tv:BollTv},
{id:'orm',title:'Ormkampen',tag:'Krocka inte med någon svans',how:'Din orm växer hela tiden. Sväng med två knappar och krocka inte. Sista ormen vinner rundan.',cat:'Action',icon:'🐍',mins:5,ny:true,make:(a:any)=>new Orm(a),Tv:OrmTv},
{id:'flax',title:'Flaxkampen',tag:'En knapp, många pelare',how:'Tryck för att flaxa och ta dig genom hålen. Den som flyger längst vinner.',cat:'Action',icon:'🐤',mins:4,ny:true,make:(a:any)=>new Flax(a),Tv:FlaxTv},
{id:'ljus',title:'Rött ljus, grönt ljus',tag:'Rör dig inte när han tittar',how:'Håll in knappen för att springa. Släpp innan Sixten vänder sig om, annars får du börja om.',cat:'Action',icon:'🚦',mins:3,ny:true,make:(a:any)=>new Ljus(a),Tv:LjusTv},
{id:'torn',title:'Tornbygget',tag:'Släpp i rätt ögonblick',how:'Klossen svänger fram och tillbaka. Släpp den rakt ovanför tornet och bygg högst.',cat:'Tajming',icon:'🏗️',mins:3,ny:true,make:(a:any)=>new Torn(a),Tv:TornTv},
];
export {useTick,rnd,clamp,burst,stepParts,drawParts,RANK};
