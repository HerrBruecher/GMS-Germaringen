"""Baut fun-and-shananigans/hannes.html als eine einzige Datei. Braucht npm three + esbuild in $BAU_ORDNER."""
import os,subprocess
Q=os.path.dirname(os.path.abspath(__file__)); A=os.environ.get('BAU_ORDNER','/tmp/bau')
j=subprocess.run([A+'/node_modules/.bin/esbuild',Q+'/spiel.js','--bundle','--minify','--format=iife','--target=es2020','--charset=utf8','--legal-comments=inline','--log-level=error'],check=True,capture_output=True,env={**os.environ,'NODE_PATH':A+'/node_modules'}).stdout.decode()
s=open(Q+'/shell.html',encoding='utf-8').read().replace('/*SPIEL*/',j.replace('</script','<\\/script')); z=Q+'/../../fun-and-shananigans/hannes.html'; open(z,'w',encoding='utf-8').write(s); print(len(s)//1024,'KB')
