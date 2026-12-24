"""Baut fun-and-shananigans/felix-geburtstag.html und tanz.js. Unabhängig vom normalen WiKi Quest (excel/).
Aufruf: python3 bauen.py   (Figuren und Boden bei Änderungen vorher: python3 grafik/bauen.py)   Braucht npm three+esbuild in $BAU_ORDNER."""
import os,subprocess
Q=os.path.dirname(os.path.abspath(__file__)); Z=os.path.join(Q,'../../fun-and-shananigans'); A=os.environ.get('BAU_ORDNER','/tmp/bau'); lies=lambda n:open(os.path.join(Q,n),encoding='utf-8').read()
s=lies('shell.html').replace('/*GERAET*/',lies('geraet.js'))
for k,n in [('DATEN','daten.js'),('AUDIO','audio.js'),('GRAFIK','grafik.js'),('SPIEL','spiel.js')]: s=s.replace(f'/*{k}*/',lies(n))
s=s.replace('/*ATLAS*/',lies('grafik/atlas.json')); open(Z+'/felix-geburtstag.html','w',encoding='utf-8').write(s)
subprocess.run([A+'/node_modules/.bin/esbuild',Q+'/tanz.js','--bundle','--minify','--format=iife','--target=es2020','--charset=utf8','--legal-comments=inline',f'--outfile={Z}/felix-geburtstag-dateien/tanz.js','--log-level=error'],check=True,env={**os.environ,'NODE_PATH':A+'/node_modules'})
print('ok',os.path.getsize(Z+'/felix-geburtstag.html')//1024,'KB +',os.path.getsize(Z+'/felix-geburtstag-dateien/tanz.js')//1024,'KB')
