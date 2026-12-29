# Räknar ut alla ljudeffekter till 3D-spelen (Slottskriget, Bombkungen, Galna golfen) och lägger dem i en enda fil.
# Kör: python3 scripts/ljud.py  ->  public/ljud/effekter.mp3 och src/content/ljud.json
import numpy as np,json,subprocess,sys
from scipy.signal import butter,sosfilt,lfilter
from scipy.io import wavfile
R=32000;rng=np.random.default_rng(7)
def T(d):return np.arange(int(d*R))/R
def bus(d):return rng.uniform(-1,1,int(d*R))
def filt(x,lo=None,hi=None,o=2):
    if lo and hi:s=butter(o,[lo,min(hi,R/2.05)],'band',fs=R,output='sos')
    elif lo:s=butter(o,lo,'high',fs=R,output='sos')
    else:s=butter(o,min(hi,R/2.05),'low',fs=R,output='sos')
    return sosfilt(s,x)
def env(d,a=.004,k=5.):t=T(d);return np.minimum(1,t/a)*np.exp(-k*t/d)
def svep(f,d,typ='sin'):
    n=int(d*R);f=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(f)),f) if np.ndim(f) else np.full(n,f)
    p=np.cumsum(f)/R
    return {'sin':np.sin(2*np.pi*p),'saw':2*(p%1)-1,'sq':np.sign(np.sin(2*np.pi*p)),'tri':2*np.abs(2*(p%1)-1)-1}[typ]
def mix(*d):
    n=max(int(o*R)+len(x) for o,x in d);y=np.zeros(n)
    for o,x in d:i=int(o*R);y[i:i+len(x)]+=x
    return y
def rum(x,m=.25,d=.35):
    ir=bus(d)*np.exp(-6*T(d)/d);ir=filt(ir,300,5000);ir/=np.sqrt((ir**2).sum());n=len(x)+len(ir);w=np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)
    y=np.zeros(n);y[:len(x)]+=x;return y+m*w
def modal(fs,ds,amps,d):
    t=T(d);return sum(a*np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t/q) for f,q,a in zip(fs,ds,amps))
def formant(src,F,B=(80,90,120,150),A=(1,.6,.35,.2)):
    # F: lista av (tid 0-1, [f1,f2,f3]) som glider
    n=len(src);y=np.zeros(n);H=256;ts=[a for a,_ in F]
    for i in range(len(F[0][1])):
        f=np.interp(np.linspace(0,1,n),ts,[b[i] for _,b in F]);z=np.zeros(2)
        for s in range(0,n,H):
            fc=min(f[s],R*.45);r=np.exp(-np.pi*B[i]/R);a=[1,-2*r*np.cos(2*np.pi*fc/R),r*r]
            y[s:s+H]+=0;o,z=lfilter([1-r],a,src[s:s+H],zi=z);y[s:s+H]+=o*A[i]
    return y
def rost(d,f0,F,brus=.04,vib=0,a=.03,s=.12,jit=.01):
    n=int(d*R);f=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(f0)),f0);t=T(d)[:n]
    f=f*(1+vib*np.sin(2*np.pi*6*t))*(1+jit*filt(rng.normal(0,1,n),hi=30)*8)
    p=np.cumsum(f)/R%1;g=np.where(p<.6,3*(p/.6)**2-2*(p/.6)**3,1-(p-.6)/.4*1.0);g=np.diff(np.concatenate([[0],g]))*8+brus*rng.normal(0,1,n)
    y=formant(g,F);y=y-.86*np.concatenate([[0],y[:-1]]);e=np.minimum(1,t/a)*np.minimum(1,(d-t)/s);return y*np.clip(e,0,1)
A=[800,1250,2600];O=[480,850,2500];U=[320,750,2300];I=[300,2200,3000];E=[520,1800,2550];AE=[700,1650,2500];M=[250,900,2100]
S={}
def ut(n,x,v=.8):x=np.asarray(x,float);x=x-x.mean();x=np.tanh(x/np.abs(x).max()*1.35);x/=np.abs(x).max();f=min(len(x)//2,int(.012*R));x[-f:]*=np.linspace(1,0,f);S[n]=x*v
# — trä, sten, is, gummi, plåt
def smatter(n,d,fn):return mix(*[(rng.uniform(0,1)**1.7*d,fn()*rng.uniform(.25,1)) for _ in range(n)])
def tra(f=None,d=.16):f=f or rng.uniform(260,620);return modal([f,f*2.4,f*4.1,f*6.3],[.035,.02,.012,.008],[1,.6,.4,.3],d)+filt(bus(d),900,4500)*env(d,.001,14)*.5
def sten(d=.2):f=rng.uniform(140,330);return modal([f,f*1.8,f*3.1],[.03,.02,.012],[1,.5,.3],d)+filt(bus(d),250,2200)*env(d,.002,9)*1.1
def is_(d=.5):f=rng.uniform(1900,5200);return modal([f,f*1.51,f*2.27],[.09,.06,.04],[1,.6,.4],d)
ut('tra',rum(tra(330,.2),.15),.5);ut('trabrott',rum(mix((0,filt(bus(.12),500,6000)*env(.12,.001,7)*1.6),(0,tra(240,.2)*1.4),(.02,smatter(16,.32,tra))),.2),.75)
ut('sten',rum(sten(),.2),.55);ut('stenbrott',rum(mix((0,svep([110,45],.35)*env(.35,.002,6)*1.2),(0,smatter(34,.6,sten))),.25),.8)
ut('is',rum(is_(.3),.2),.4);ut('isbrott',rum(mix((0,filt(bus(.1),2500)*env(.1,.001,8)*1.2),(0,smatter(38,.5,is_)*.8)),.3),.65)
ut('boing',mix((0,svep([150,420,210,330,240,290,260],.55)*env(.55,.003,4.5)),(0,svep([300,840,420,660,480,580,520],.55)*env(.55,.003,6)*.3)),.6)
ut('plat',rum(modal([210,347,523,811,1290,1873,2710],[.5,.4,.35,.25,.2,.12,.08],[1,.9,.8,.7,.5,.4,.3],.9)+filt(bus(.9),800,5000)*env(.9,.001,40),.3),.65)
# — katapult
ut('knarr',np.concatenate([tra(rng.uniform(180,260)+i*9,.05)*.8*np.linspace(1,.6,int(.05*R)) for i in range(9)]),.35)
def sus(d,lo,hi,k=2.2):
    n=int(d*R);b=bus(d);y=np.zeros(n);H=400;z=None
    for s in range(0,n,H):
        u=s/n;c=lo+(hi-lo)*np.sin(np.pi*u);so=butter(2,[c*.6,min(c*1.6,R*.48)],'band',fs=R,output='sos')
        if z is None:z=np.zeros((so.shape[0],2))
        o,z=sosfilt(so,b[s:s+H],zi=z);y[s:s+H]=o
    return y*np.sin(np.pi*np.linspace(0,1,n))**k
ut('skjut',rum(mix((0,modal([92,140,233],[.09,.06,.04],[1,.7,.4],.4)*1.3),(0,tra(170,.2)),(.03,sus(.5,500,2600)*2.2)),.15),.75)
ut('svisch',sus(.35,700,4000),.4);ut('blas',sus(.9,300,1300,1.2),.45)
# — explosioner
def pang(d,tung,lj):t=T(d);n=bus(d);lo=filt(n,hi=lj)*np.exp(-t*5/d);cr=filt(bus(d),900,7000)*np.exp(-t*22/d);sub=svep([tung*2.2,tung,tung*.6],d)*np.exp(-t*6/d);return np.tanh((lo*3+cr*1.4+sub*1.7)*1.4)
ut('pang',rum(pang(.9,55,900),.35,.6),.85);ut('storpang',rum(mix((0,pang(1.6,40,700)),(.12,pang(1.2,50,1100)*.6),(.3,smatter(18,.8,sten)*.35)),.45,.9),.95);ut('liten',rum(pang(.4,90,1500),.2),.6)
ut('stubin',filt(bus(.5),3000,9000)*(.5+.5*rng.uniform(0,1,16000).round()*0+.4*np.abs(filt(rng.normal(0,1,16000),hi=60)*6))*env(.5,.02,1.2),.25)
ut('eld',filt(bus(.8),200,2200)*np.sin(np.pi*T(.8)/.8)**.6*(1+.6*np.abs(filt(rng.normal(0,1,int(.8*R)),hi=40)*8)),.5)
ut('plask',rum(mix((0,filt(bus(.7),350,5000)*env(.7,.004,6)*1.3),(0,svep([190,60],.25)*env(.25,.002,5)),(.18,smatter(20,.6,lambda:svep([rng.uniform(500,900),rng.uniform(1100,2100)],.05)*env(.05,.004,3)*.35))),.25),.7)
# — djur
ut('mu',rum(rost(1.25,[118,150,158,150,112],[(0,M),(.18,[300,820,2100]),(.5,[430,900,2300]),(1,[330,760,2200])],.05,.012,.08,.25),.15),.8)
ut('kalv',rost(.5,[260,330,300,240],[(0,M),(.25,O),(1,U)],.05,.02,.03,.1),.6)
ut('alg',rum(rost(1.3,[95,190,235,215,120],[(0,U),(.3,[520,1000,2300]),(.8,O),(1,U)],.3,.04,.1,.3,.03)+0,.3),.75)
ut('klov',mix(*[(i*.11+(i%2)*.02,modal([170,310,700],[.03,.02,.01],[1,.6,.4],.09)+filt(bus(.09),300,1800)*env(.09,.001,8)*.4) for i in range(9)]),.5)
ut('anka',mix((0,svep([900,1500,1250],.13)*env(.13,.01,2.5)+svep([1800,3000,2500],.13)*env(.13,.01,3)*.4),(.16,svep([1100,1700,1000],.16)*env(.16,.01,2.5))),.45)
ut('kvack',mix((0,rost(.16,[330,360,280],[(0,AE),(1,A)],.1,0,.01,.05)),(.2,rost(.2,[320,340,250],[(0,AE),(1,A)],.1,0,.01,.06))),.55)
t=T(1.0);ut('bin',sum(svep(215*k+9*np.sin(2*np.pi*t*(3+k)),1.0,'saw')*.4 for k in (1,1.07,.93,1.13))*(.6+.4*np.sin(2*np.pi*11*t))*np.sin(np.pi*t)**.5,.35)
ut('drake',rum(rost(1.5,[70,130,170,140,60],[(0,O),(.3,[850,1300,2500]),(.8,[700,1100,2300]),(1,U)],.9,.05,.08,.4,.06),.4,.8),.85)
ut('get',rost(.8,[340,390,370,330],[(0,E),(.2,AE),(1,E)],.08,.09,.03,.12),.55)
# — folk
ut('aj',rost(.32,[290,430,250],[(0,A),(.45,A),(1,I)],.06,0,.012,.09),.6);ut('oj',rost(.36,[260,330,190],[(0,O),(.5,O),(1,I)],.05,0,.012,.1),.6)
ut('hoppla',rost(.42,[230,250,460,520],[(0,U),(.4,O),(1,I)],.05,0,.02,.08),.5)
ut('skrik',rost(1.5,[620,700,560,330,170],[(0,A),(.6,A),(1,O)],.12,.045,.02,.25),.6)
ut('skratt',np.concatenate([np.concatenate([rost(.12,[330-i*14,300-i*16],[(0,AE),(1,A)],.12,0,.015,.05),np.zeros(int(.045*R))]) for i in range(6)]),.5)
ut('hurra',rum(sum(np.pad(rost(1.1,np.array([1,1.35,1.3,1.1])*rng.uniform(150,340),[(0,U),(.25,E),(.5,A),(1,A)],.1,.02,.05,.3),(int(rng.uniform(0,.12)*R),0))[:int(1.2*R)] if False else (lambda x:np.concatenate([np.zeros(int(.0*R)),x]))(rost(1.1,np.array([1,1.35,1.3,1.1])*rng.uniform(150,340),[(0,U),(.25,E),(.5,A),(1,A)],.1,.02,.05,.3)) for _ in range(14)),.35,.6),.7)
def kor(d,F,lo,hi,kv,N=26):
    y=np.zeros(int((d+.25)*R))
    for _ in range(N):o=int(rng.uniform(0,.22)*R);x=rost(d,np.array(kv)*rng.uniform(lo,hi),F,.12,.01,.1,.35)*rng.uniform(.4,1);y[o:o+len(x)]+=x
    return y
ut('ooh',rum(kor(1.2,[(0,O),(1,U)],140,300,[1,1.12,1,.82]),.35,.6),.6);ut('aah',rum(kor(1.1,[(0,A),(1,O)],140,300,[1.1,1.05,.9,.72]),.35,.6),.6)
def klapp():return filt(bus(.03),rng.uniform(700,1300),rng.uniform(2200,4200))*env(.03,.001,6)
def appl(d,n):
    y=np.zeros(int((d+.1)*R))
    for _ in range(n):
        o=int(rng.beta(1.3,1.6)*d*R);x=klapp()*rng.uniform(.3,1);y[o:o+len(x)]+=x
    return y
ut('applad',rum(appl(2.0,620),.3),.55);j=kor(1.6,[(0,E),(.3,A),(1,A)],170,380,[1,1.3,1.2,1],30);a_=appl(2.2,520);ut('jubel',rum(mix((0,j/np.abs(j).max()),(0,a_/np.abs(a_).max()*.8)),.35,.6),.7)
# — musikaliska signaler
def horn(f,d,v=1):t=T(d);return sum(np.sin(2*np.pi*f*k*t)*(np.minimum(1,t/(.02+.006*k)))/k**1.15 for k in range(1,9))*np.minimum(1,(d-t)/.05)*v
def not_(m):return 440*2**((m-69)/12)
def mel(l,f=horn):return mix(*[(o,f(not_(m),d)) for o,m,d in l])
ut('fanfar',rum(mel([(0,67,.13),(.15,67,.13),(.3,67,.13),(.45,72,.3),(.45,64,.3),(.8,70,.14),(.95,72,.7),(.95,67,.7),(.95,64,.7)]),.4,.6),.6)
ut('trumpet',rum(mel([(0,60,.12),(.14,64,.12),(.28,67,.12),(.42,72,.45)]),.35),.5)
ut('sorg',rum(mel([(0,58,.32),(.36,57,.32),(.72,56,.32),(1.08,55,.95)],lambda f,d:horn(f*(1+0),d)*(1+.0)),.3),.55)
def klocka(f,d):t=T(d);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q/d) for k,a,q in((1,1,4),(2,.5,6),(3.01,.3,9),(5.2,.15,14)))
ut('upp',mel([(0,72,.35),(.07,76,.35),(.14,79,.35),(.21,84,.5)],klocka),.5);ut('ned',mel([(0,76,.3),(.1,72,.3),(.2,68,.3),(.3,63,.6)],lambda f,d:svep(f,d,'tri')*env(d,.004,4)),.5)
ut('mynt',mel([(0,83,.12),(.08,88,.45)],klocka),.4);ut('klick',modal([1250,2600],[.012,.006],[1,.5],.05),.35)
ut('forbann',mix((0,svep([300,180,260,120],.8,'saw')*env(.8,.05,2)*.5),(0,rost(.8,[150,110,90],[(0,U),(1,O)],.4,.08,.05,.3)*1.0)),.5)
ut('teleport',mix((0,svep([200,1600,500,2600],.45)*np.sin(np.pi*T(.45)/.45)),(0,svep([210,1700,520,2700],.45)*np.sin(np.pi*T(.45)/.45)*.6)),.4)
ut('spark',mix((0,svep([220,80],.12)*env(.12,.002,5)*1.2),(0,filt(bus(.08),500,3000)*env(.08,.001,8)*.6)),.55)
ut('lagg',mix((0,svep([420,160],.14)*env(.14,.002,4)),(.05,tra(240,.08)*.4)),.5)
ut('hammare',rum(mix((0,tra(420,.12)),(.16,tra(470,.12))),.12),.45);ut('plopp',svep([300,950],.09)*env(.09,.004,2.5),.45)
ut('kast',mix((0,sus(.28,500,2200)),(0,rost(.2,[240,340],[(0,U),(1,O)],.2,0,.01,.06)*.0)),.4)
# — piano som kraschar
def pno(f,d):t=T(d);return sum(np.sin(2*np.pi*f*k*(1+.0004*k*k)*t)*np.exp(-t*(1.6+.7*k))/k**.9 for k in range(1,8))
ut('piano',rum(mix((0,sum(pno(not_(m),1.9) for m in(36,37,43,48,49,54,60,61,66,72))*.35),(0,pang(.4,60,900)*1.2),(.02,smatter(24,.5,tra)*.7),(.1,smatter(12,.8,lambda:pno(not_(rng.integers(50,90)),.5)*.5))),.4,.9),.9)
# — surströmming
ut('pys',mix((0,filt(bus(1.1),1800,8000)*np.exp(-T(1.1)*2.4)),(.35,rost(.55,[95,70,85,55],[(0,O),(1,U)],.5,.0,.02,.15,.09)*.9)),.55)
ut('usch',rost(.6,[210,170,130],[(0,U),(.4,E),(1,I)],.3,.02,.03,.15),.5)
# — golf
ut('putt',mix((0,modal([1450,2300,3700],[.018,.01,.006],[1,.6,.4],.1)),(0,filt(bus(.02),1000)*env(.02,.001,4)*.4)),.55);ut('drive',rum(mix((0,modal([900,1700,3100,4600],[.035,.02,.012,.008],[1,.8,.6,.4],.16)*1.2),(.01,sus(.35,900,3800)*1.4)),.15),.7)
ut('studs',modal([620,1130],[.02,.012],[1,.5],.09),.4)
ut('kopp',rum(mix(*[(o,modal([880-i*35,1420,2150],[.03,.018,.01],[1,.6,.3],.1)*v) for i,(o,v) in enumerate(((0,1),(.09,.7),(.16,.55),(.215,.42),(.26,.3),(.3,.2)))]),.2),.6)
ut('sand',filt(bus(.35),700,5000)*env(.35,.01,5),.4);ut('gummi',svep([240,620,380],.2)*env(.2,.002,4),.5);ut('flipper',mix((0,modal([1050,1570,2100,3150],[.2,.16,.1,.08],[1,.8,.5,.4],.45)),(0,svep([500,900],.06,'sq')*.3*env(.06,.002,3))),.45)
ut('boost',mix((0,svep([180,900],.4,'saw')*np.sin(np.pi*T(.4)/.4)*.5),(0,sus(.45,800,4000))),.45);ut('ror',np.concatenate([svep([260+i*60,520+i*70],.09)*env(.09,.01,1.5) for i in range(6)]),.4)
ut('kanon',rum(mix((0,pang(.7,65,1300)),(.05,sus(.6,600,3000)*.8)),.3),.8);ut('splatt',filt(bus(.3),200,1800)*env(.3,.003,6)+svep([260,90],.3)*env(.3,.003,7),.55)
ut('tuta',rum(horn(233,.35)+horn(294,.35),.2),.4);ut('gong',rum(modal([146,221,309,438,587,803],[1.1,.9,.7,.5,.35,.2],[1,.8,.7,.5,.4,.3],1.8),.3),.55);ut('visslap',svep(2350+90*np.sign(np.sin(2*np.pi*28*T(.45))),.45)*np.sin(np.pi*T(.45)/.45)**.3,.35)
ut('kling',klocka(1568,.7),.35);ut('sug',svep([900,140],.5)*np.sin(np.pi*T(.5)/.5)+filt(bus(.5),400,2500)*np.sin(np.pi*T(.5)/.5)*.3,.45);ut('ror2',svep([140,1100],.4)*np.sin(np.pi*T(.4)/.4),.4)
pos={};y=[np.zeros(int(.1*R))];o=.1
for n,x in S.items():pos[n]=[round(o,3),round(len(x)/R,3)];y+=[x,np.zeros(int(.09*R))];o+=len(x)/R+int(.09*R)/R
w=np.concatenate(y);wavfile.write('/tmp/w/ljud/e.wav',R,(w*32000).astype(np.int16))
subprocess.run('ffmpeg -y -loglevel error -i /tmp/w/ljud/e.wav -c:a libmp3lame -b:a 80k -ac 1 public/ljud/effekter.mp3',shell=True,check=True)
json.dump(pos,open('src/content/ljud.json','w'));print(len(S),'ljud',round(o,1),'s');np.savez('/tmp/w/ljud/s.npz',**S)
