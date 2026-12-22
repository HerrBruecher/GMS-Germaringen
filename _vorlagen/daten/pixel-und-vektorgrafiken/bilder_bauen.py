"""Kleine Bilder für die Quizfragen. Aufruf: python3 bilder_bauen.py  (Pillow, playwright). Schreibt bilder.js"""
import io,json,base64,os
from PIL import Image
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__))
def svg(vb,i): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{i}</svg>'
APFEL='<rect width="120" height="100" fill="#cdeaf7"/><path d="M60 34C40 18 18 32 22 58C25 82 44 96 60 87C76 96 95 82 98 58C102 32 80 18 60 34Z" fill="#d62f3c"/><path d="M60 34C59 24 62 16 68 10" stroke="#6b4128" stroke-width="5" fill="none"/><path d="M66 22C74 8 90 8 96 12C92 24 78 28 66 22Z" fill="#3f9b4a"/><ellipse cx="38" cy="48" rx="6" ry="11" fill="#f79aa0" transform="rotate(20 38 48)"/>'
BOOT='<rect width="160" height="110" fill="#bfe3f5"/><circle cx="130" cy="24" r="13" fill="#ffc928"/><path d="M78 12V74H30Z" fill="#fff"/><path d="M84 22V74H122Z" fill="#e8577e"/><rect x="78" y="8" width="5" height="72" fill="#6b4128"/><path d="M20 78H138C132 96 122 100 112 100H48C36 100 26 94 20 78Z" fill="#7a3fb5"/><path d="M0 96Q20 86 40 96T80 96T120 96T160 96V110H0Z" fill="#2487c7"/>'
def raster(s,b,h,w,kiste=None):
    with sync_playwright() as p:
        br=p.chromium.launch();g=br.new_page(viewport={'width':b*6,'height':h*6});g.set_content(f'<style>*{{margin:0}}svg{{width:{b*6}px;height:{h*6}px;display:block}}</style>{s}');im=Image.open(io.BytesIO(g.screenshot())).convert('RGB');br.close()
    im=im.resize((w,round(w*h/b)),Image.LANCZOS)
    return im.crop(kiste) if kiste else im
def uri(im): b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
SM=['00111100','01000010','10100101','10000001','10111101','01000010']
sm=Image.new('RGB',(8,6));[sm.putpixel((x,y),(16,48,58) if SM[y][x]=='1' else (255,226,122)) for y in range(6) for x in range(8)]
apfel=svg('0 0 120 100',APFEL); boot=svg('0 0 160 110',BOOT); foto=Image.open(os.path.join(H,'..','..','..','excel','wiki-quest-story','k6_wolken.jpg')).convert('RGB')
st='display:block;width:100%;height:auto;border-radius:9px;image-rendering:pixelated'
def rahmen(i,b,a): return f'<span role="img" aria-label="{a}" style="display:block;max-width:{b}px;margin:10px auto 4px">{i}</span>'
def png(im,b,a): return rahmen(f'<img alt="" src="{uri(im)}" style="{st}">',b,a)
def vek(s,b,a): return rahmen(s.replace('<svg ',f'<svg style="{st}" '),b,a)
paar=''.join(f'<span style="flex:1;text-align:center;font-size:.95rem"><img alt="" src="{uri(foto.resize((w,round(w*foto.height/foto.width)),Image.LANCZOS))}" style="{st}">Bild {n}: {w} × {round(w*foto.height/foto.width)}</span>' for n,w in(('A',32),('B',192)))
O={'apfelPixel':png(raster(apfel,120,100,24),250,'Bild von einem Apfel'),'bootLupe':vek(svg('62 4 44 30',BOOT),270,'Vergrößerter Ausschnitt mit Mast und Segeln'),'apfelLupe':png(raster(apfel,120,100,60,(26,2,50,18)),270,'Vergrößerter Ausschnitt mit Stiel und Blatt'),
 'smiley':rahmen('<svg viewBox="0 0 8 6" style="display:block;width:100%">'+''.join(f'<rect x="{x+.03}" y="{y+.03}" width=".94" height=".94" fill="{"#10303a" if SM[y][x]=="1" else "#ffe27a"}"/>' for y in range(6) for x in range(8))+'</svg>',240,'Smiley aus einzelnen Pixeln, 8 breit und 6 hoch'),
 'paar':f'<span role="img" aria-label="Zweimal dasselbe Foto, links mit wenigen, rechts mit vielen Pixeln" style="display:flex;gap:10px;margin:10px 0 4px">{paar}</span>'}
open(os.path.join(H,'bilder.js'),'w').write('/* erzeugt mit bilder_bauen.py */\nmodule.exports='+json.dumps(O,ensure_ascii=False)+';\n')
