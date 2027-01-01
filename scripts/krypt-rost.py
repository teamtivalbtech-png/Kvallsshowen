"""Robotrösten i Krypterat: läser varje krypterad mening. Kör: python3 scripts/krypt-rost.py  (kräver espeak-ng och ffmpeg)"""
import os,re,subprocess
D=os.path.dirname(__file__)+'/../';U=D+'public/krypt/';os.makedirs(U,exist_ok=True)
def h(s):
    n=2166136261
    for c in s:n=((n^ord(c))*16777619)&0xffffffff
    return format(n,'x')
s=open(D+'src/content/krypt.ts').read();R=re.search(r'`(.*?)`',s,re.S).group(1).strip().split('\n');har=set()
for r in R:
    if r[0]=='#':continue
    k=r.split('|')[0];f=h(k)+'.mp3';har.add(f)
    if os.path.exists(U+f):continue
    subprocess.run(['espeak-ng','-v','sv+m3','-s','150','-p','38','-g','2','-w','/tmp/kr.wav',k.lower()],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/kr.wav','-af','silenceremove=start_periods=1:start_threshold=-45dB,aecho=0.8:0.6:18:0.35,loudnorm=I=-16:TP=-1.5','-ac','1','-ar','22050','-b:a','32k',U+f],check=True)
for f in os.listdir(U):
    if f not in har:os.remove(U+f)
print(len(har),'röster')
