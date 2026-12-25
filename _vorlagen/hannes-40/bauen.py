"""Baut fun-and-shananigans/hannes.html als eine einzige Datei. Braucht npm three, esbuild, @fontsource/cinzel-decorative, @fontsource/almendra in $BAU_ORDNER."""
import os,subprocess,base64
Q=os.path.dirname(os.path.abspath(__file__)); A=os.environ.get('BAU_ORDNER','/tmp/bau')
j=subprocess.run([A+'/node_modules/.bin/esbuild',Q+'/spiel.js','--bundle','--minify','--format=iife','--target=es2020','--charset=utf8','--legal-comments=inline','--log-level=error'],check=True,capture_output=True,env={**os.environ,'NODE_PATH':A+'/node_modules'}).stdout.decode()
# Schriften (freie OFL-Lizenz) stecken mit in der Datei
F=''.join(f"@font-face{{font-family:'{n}';font-weight:{g};font-style:{k};src:url(data:font/woff2;base64,{base64.b64encode(open(f'{A}/node_modules/@fontsource/{n.lower().replace(' ','-')}/files/{n.lower().replace(' ','-')}-latin-{g}-{k}.woff2','rb').read()).decode()}) format('woff2')}}" for n,g,k in [('Cinzel Decorative',700,'normal'),('Almendra',400,'normal'),('Almendra',700,'normal'),('Almendra',400,'italic')])
s=open(Q+'/shell.html',encoding='utf-8').read().replace('/*SCHRIFTEN*/',F).replace('/*SPIEL*/',j.replace('</script','<\\/script')); z=Q+'/../../fun-and-shananigans/hannes.html'; open(z,'w',encoding='utf-8').write(s); print(len(s)//1024,'KB')
