"""Fügt WiKi Escape zu einer einzigen Datei zusammen: python3 _vorlagen/powerpoint-game/bauen.py"""
import os
d=os.path.dirname(os.path.abspath(__file__)); l=lambda n:open(os.path.join(d,n),encoding='utf-8').read(); s=l('shell.html')
for k in ('wiki','park','ton','grafik','raetsel','spiel'): s=s.replace(f'/*{k.upper()}*/',l(k+'.js'),1)
z=os.path.join(d,'..','..','powerpoint','wiki-escape.html'); open(z,'w',encoding='utf-8').write(s); print('ok',len(s)//1024,'KB')
