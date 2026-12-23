import os
d=os.path.dirname(os.path.abspath(__file__))
s=open(os.path.join(d,'shell.html')).read()
s=s.replace('/*DATEN*/',open(os.path.join(d,'daten.js')).read()).replace('/*AUDIO*/',open(os.path.join(d,'audio.js')).read()).replace('/*SPIEL*/',open(os.path.join(d,'spiel.js')).read()).replace('/*STORY*/',open(os.path.join(d,'story.js')).read())
s=s.replace('/*GRAFIK*/',open(os.path.join(d,'grafik.js')).read().replace('/*ATLAS*/',open(os.path.join(d,'grafik','atlas.json')).read()))
s=s.replace('/*GERAET*/',open(os.path.join(d,'..','geraet.js')).read())
open(os.path.join(d,'..','..','excel','wiki-quest.html'),'w').write(s)
print('ok')
