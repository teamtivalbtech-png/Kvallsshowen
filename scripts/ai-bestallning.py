# Skapar scripts/ai-bestallning.md med repliker som saknar röst.
import re,json,glob
def h(s):
    x=5381
    for c in s:
        x=((x*33)&0xffffffff)^ord(c)
    d='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while x:o=d[x%36]+o;x//=36
    return o
v=set(json.load(open('src/content/voice.json')))
lines=[]
for f in glob.glob('src/games/*.tsx'):
    t=open(f).read()
    for m in re.finditer(r"\{id:'(\w+)',(?:ny:true,)?title:(?:'([^']+)'|\"([^\"]+)\"),tag:'[^']*',how:'([^']+)'",t):
        n=m.group(2) or m.group(3);tt=re.sub(r'[!?]+$','',n)+'!';lines.append(f"{tt} {m.group(4)}")
c=open('src/content/maffia.ts').read()
for m in re.finditer(r"^\{i:'.*?d:\[(.*)\]\},$",c,re.M):lines.append(' '.join(re.findall(r"'([^']*)'",m.group(1))))
lines+=re.findall(r"t:'((?:Dags|Diskussion)[^']*)'",c)
lines+=re.findall(r"'([^']+)'",'\n'.join(l for l in open('src/content/rop.ts').read().split('\n') if not l.startswith('//')))
# Ledtrådarna i På spåret (resor.ts byggs ihop av flera filer, så esbuild får läsa dem).
import subprocess
subprocess.run('npx esbuild src/content/resor.ts --bundle --format=esm --outfile=/tmp/resor.mjs --log-level=error',shell=True,check=True,stdin=subprocess.DEVNULL)
resor=json.loads(subprocess.run(['node','-e',"import('/tmp/resor.mjs').then(m=>console.log(JSON.stringify(m.RESOR.flatMap(r=>r.l))))"],capture_output=True,text=True,check=True).stdout)
lines+=resor
seen=[]
for l in lines:
    if l not in seen and h(l) not in v:seen.append(l)
out=['''# Beställning till Kvällsshowen: nya röster

De här replikerna saknar röst. Lägg in dem i repot `teamtivalbtech-png/Kvallsshowen` på grenen `main`.

Röst: ElevenLabs, modell `elevenlabs_v4_turbo`, röstpreset Callum (`858499d9-fef5-40e1-bc29-b4dc661dc283`), standardinställningar via Higgsfield. Svenska, men spelnamnen sägs på originalspråket.

Gör en mp3 per rad. Spara som `public/voice/<filnamn>.mp3`. Lägg också till filnamnet utan .mp3 i listan `src/content/voice.json`, annars används filen inte. Ändra inte texten, inte ens ett tecken. Filnamnet räknas fram ur exakt den texten.

| Filnamn | Text |
|---|---|''']
for l in seen:out.append(f"| {h(l)}.mp3 | {l} |")
open('scripts/ai-bestallning.md','w').write('\n'.join(out)+'\n');print(len(seen))
