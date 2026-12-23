"""Baut excel/wiki-quest-grafik/ (Sprite-Atlas und Böden) neu. Nur nötig, wenn sich Modelle ändern.
Braucht: npm three+esbuild in $BAU_ORDNER (legt museum/bauen.sh an), playwright, Pillow, numpy."""
import os,subprocess,json,base64,io,re,tempfile
from PIL import Image
from playwright.sync_api import sync_playwright
Q=os.path.dirname(os.path.abspath(__file__)); Z=os.path.join(Q,'../../../excel/wiki-quest-grafik'); A=os.environ.get('BAU_ORDNER','/tmp/museum-bau'); os.makedirs(Z,exist_ok=True); t=tempfile.mkdtemp()
d=open(os.path.join(Q,'../daten.js'),encoding='utf-8').read()
npc=re.findall(r"\{name:'[^']+', farbe:'(#\w+)', frage",d)
W=[]
for a in 'sap':
    blk=re.search(r"\n  "+a+r":\{name.*?\]\}",d,re.S).group(0)
    for i,(f,l) in enumerate((m[1],int(m[0])) for m in re.findall(r"reichweite:(\d+), farbe:'(#\w+)'",blk)): W.append([f'{a}{i if a=="s" else i+1}',a,f,l-(14 if a=='p' else 0)])
subprocess.run([A+'/node_modules/.bin/esbuild',Q+'/atlas.js','--bundle','--format=iife',f'--outfile={t}/a.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':A+'/node_modules'})
open(t+'/a.html','w').write('<script src="a.js"></script>')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']); s=b.new_page(); s.set_default_timeout(560000); s.on('console',lambda m:'Driver' in m.text or print(m.text[:200])); s.on('pageerror',lambda e:print('F',e)); s.goto('file://'+t+'/a.html'); r=s.evaluate('([a,b])=>atlas(a,b)',[npc,W])
for k in 'fn': Image.open(io.BytesIO(base64.b64decode(r[k].split(',')[1]))).save(f'{Z}/figuren_{k}.webp',lossless=True,quality=100,method=6)
subprocess.run(['python3',Q+'/boden.py',t],check=True)
for w in ['baum','kaktus','tanne','kristall','schilf','saeule','basalt']:
    g=Image.new('RGB',(768,768)); [g.paste(Image.open(f'{t}/{w}{n}_{k}.png'),(i*384,j*384)) for i,n in enumerate(['','2']) for j,k in enumerate('fn')]; g.save(f'{Z}/boden_{w}.webp',quality=86,method=6)
open(Q+'/atlas.json','w').write(json.dumps({'b':r['B'],'h':r['H'],'s':r['J']},separators=(',',':')))
print('Atlas',r['B'],r['H'],len(r['J']),'Namen;',', '.join(f'{f} {os.path.getsize(Z+"/"+f)//1024} KB' for f in sorted(os.listdir(Z))))
