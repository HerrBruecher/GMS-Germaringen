"""Baut fun-and-shananigans/felix-geburtstag-dateien/ (Sprite-Atlas und Boden). Nur nötig, wenn sich Modelle ändern.
Braucht: npm three+esbuild in $BAU_ORDNER, playwright, Pillow, numpy."""
import os,subprocess,json,base64,io,tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
Q=os.path.dirname(os.path.abspath(__file__)); Z=os.path.join(Q,'../../../fun-and-shananigans/felix-geburtstag-dateien'); A=os.environ.get('BAU_ORDNER','/tmp/bau'); os.makedirs(Z,exist_ok=True); t=tempfile.mkdtemp()
NPC=['#d98cb3','#5a8fe0']
W=[['s0','s','#b07a3c',26],['s1','s','#c8d2dc',30],['s2','s','#8ff0e2',33],['s3','s','#ffd23f',36],['a1','a','#c8d2dc',21],['a2','a','#8ff0e2',23],['a3','a','#ffd23f',25],['p1','p','#c8d2dc',36],['p2','p','#8ff0e2',41],['p3','p','#ffd23f',46]]
subprocess.run([A+'/node_modules/.bin/esbuild',Q+'/atlas.js','--bundle','--format=iife',f'--outfile={t}/a.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':A+'/node_modules'})
open(t+'/a.html','w').write('<script src="a.js"></script>')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); s=b.new_page(); s.set_default_timeout(560000); s.on('console',lambda m:'Driver' in m.text or print(m.text[:200])); s.on('pageerror',lambda e:print('F',e)); s.goto('file://'+t+'/a.html'); r=s.evaluate('([a,b])=>atlas(a,b)',[NPC,W])
for k in 'fn': Image.open(io.BytesIO(base64.b64decode(r[k].split(',')[1]))).save(f'{Z}/figuren_{k}.webp',lossless=True,quality=100,method=6)
subprocess.run(['python3',Q+'/boden.py',t],check=True)
g=Image.new('RGB',(768,768)); [g.paste(Image.open(f'{t}/party{n}_{k}.png'),(i*384,j*384)) for i,n in enumerate(['','2']) for j,k in enumerate('fn')]; g.save(f'{Z}/boden_party.webp',quality=86,method=6)
open(Q+'/atlas.json','w').write(json.dumps({'b':r['B'],'h':r['H'],'s':r['J']},separators=(',',':')))
print('Atlas',r['B'],r['H'],len(r['J']),'Namen')
