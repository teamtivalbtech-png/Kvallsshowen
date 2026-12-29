import {createRequire} from 'module';import {execSync} from 'child_process';import fs from 'fs';const R=new URL('..',import.meta.url).pathname;const pw=createRequire('/')('playwright').chromium;execSync(`cd ${R} && npx esbuild scripts/dekor.ts --bundle --format=iife --outfile=/tmp/w/dek/d.js --log-level=error`);
const b=await pw.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage();p.on('pageerror',e=>console.log(e.message));await p.goto('about:blank');await p.addScriptTag({path:'/tmp/w/dek/d.js'});for(const k of await p.evaluate(()=>window.namn)){const u=await p.evaluate(k=>window.rita(k),k);fs.writeFileSync(`/tmp/w/dek/${k}.png`,Buffer.from(u.split(',')[1],'base64'))}await b.close();
execSync(`python3 -c "
import glob,os
from PIL import Image
os.makedirs('${R}public/dekor',exist_ok=True);L=sorted(glob.glob('/tmp/w/dek/*.png'));W=Image.new('RGB',(200*8,200*((len(L)+7)//8)),(60,30,80))
for i,f in enumerate(L):
    m=Image.open(f);m=m.crop(m.getbbox());m.thumbnail((360,360),Image.LANCZOS);m.save('${R}public/dekor/'+os.path.basename(f)[:-4]+'.webp',quality=82);n=m.copy();n.thumbnail((190,190));W.paste(n,(i%8*200+5,i//8*200+5),n)
W.save('/tmp/w/dek/ark.jpg')"`);console.log(execSync(`du -sh ${R}public/dekor`).toString());
