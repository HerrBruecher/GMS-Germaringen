"""Erzeugt bilder.json: Vektorbilder (SVG) und echte Pixelbilder (PNG/JPG).
Aufruf: python3 _vorlagen/museum/bilder_bauen.py   (braucht Pillow, fontTools und playwright)"""
import os,io,json,base64,random,math,sys
from PIL import Image,ImageDraw,ImageFilter
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from vektorbilder import VEKTOR,RASTER
FOTO=os.path.join(H,'..','..','excel','wiki-quest-story')
def uri(im,fmt='PNG',**k):
    b=io.BytesIO(); im.convert('RGB').save(b,fmt,**k); return f'data:image/{fmt.lower()};base64,'+base64.b64encode(b.getvalue()).decode()
def foto(n,w,kiste=None):
    im=Image.open(os.path.join(FOTO,n+'.jpg')).convert('RGB')
    if kiste: im=im.crop(kiste)
    return im.resize((w,round(w*im.height/im.width)),Image.LANCZOS)
def pixelkunst():
    im=Image.new('RGB',(48,36),'#6ec6f0'); d=ImageDraw.Draw(im)
    d.rectangle((0,0,47,6),fill='#4aa8e0'); d.rectangle((0,7,47,13),fill='#5bb7e8')
    for x,y in((4,1),(36,3),(20,2)): d.rectangle((x,y+1,x+8,y+2),fill='#fff'); d.rectangle((x+2,y,x+5,y),fill='#fff')
    d.rectangle((40,8,44,12),fill='#ffe14d'); d.rectangle((41,7,43,13),fill='#ffe14d')
    for x in range(48):
        h=round(22+3*math.sin(x/6)); d.line((x,h,x,35),fill='#58b368'); g=round(27+2*math.sin(x/5+2)); d.line((x,g,x,35),fill='#3a8f4d')
    # Burg
    d.rectangle((15,13,31,28),fill='#b9bfcc'); d.rectangle((12,9,17,28),fill='#8f97a8'); d.rectangle((29,9,34,28),fill='#8f97a8')
    for x in(12,14,16,29,31,33): d.point((x,8),fill='#8f97a8')
    for x in range(18,29,2): d.point((x,12),fill='#b9bfcc')
    d.rectangle((21,21,25,28),fill='#5a3621'); d.rectangle((22,20,24,20),fill='#5a3621'); d.point((24,25),fill='#ffe14d')
    for x in(14,31): d.rectangle((x,14,x+1,16),fill='#30384a')
    for x in(18,27): d.rectangle((x,16,x+1,17),fill='#ffe14d')
    d.line((23,4,23,11),fill='#5a3621'); d.rectangle((24,4,28,6),fill='#e63946'); d.point((28,5),fill='#6ec6f0')
    d.polygon([(21,29),(25,29),(29,35),(17,35)],fill='#d9b777')
    for x in(3,8,40,45): d.rectangle((x,25,x,29),fill='#5a3621'); d.rectangle((x-2,20,x+2,24),fill='#1f6b3a'); d.rectangle((x-1,18,x+1,19),fill='#2c8a4c')
    r=random.Random(1)
    for _ in range(16): d.point((r.randint(0,47),r.randint(31,35)),fill=r.choice(['#ffe14d','#ff8fab','#fff']))
    return im
def scan():
    """Buntstiftbild, wie eingescannt: Papierkorn, wackelige Striche, schiefer Rand"""
    r=random.Random(5); W,HH=800,600; im=Image.new('RGB',(W,HH),'#f4efe2'); d=ImageDraw.Draw(im,'RGBA')
    def strich(p,f,b=7,n=3):
        c=tuple(int(f[i:i+2],16) for i in(1,3,5))
        for _ in range(n):
            q=[];
            for (x0,y0),(x1,y1) in zip(p,p[1:]):
                k=max(2,int(math.hypot(x1-x0,y1-y0)/14)); q+=[(x0+(x1-x0)*i/k+r.uniform(-2.4,2.4),y0+(y1-y0)*i/k+r.uniform(-2.4,2.4)) for i in range(k)]
            q.append(p[-1]); d.line(q,fill=c+(150,),width=b,joint='curve')
    def schraff(x0,y0,x1,y1,f,ab=11,drin=lambda x,y:True):
        t=x0-(y1-y0)
        while t<x1:
            q=[(t+s*(y1-y0),y0+s*(y1-y0)) for s in [i/30 for i in range(31)]]; q=[(x,y) for x,y in q if x0<=x<=x1 and drin(x,y)]
            if len(q)>1: strich([q[0],q[-1]],f,6,1)
            t+=ab
    kreis=lambda cx,cy,a,b=None:[(cx+a*math.cos(i/18*math.tau/1),cy+(b or a)*math.sin(i/18*math.tau/1)) for i in range(19)]
    schraff(0,430,W,HH,'#4caf50',12); schraff(0,0,W,110,'#64b5f6',16)
    strich(kreis(670,110,55),'#f9a825',9); schraff(615,55,725,165,'#fdd835',9,lambda x,y:math.hypot(x-670,y-110)<52)
    for a in range(0,360,40): strich([(670+70*math.cos(math.radians(a)),110+70*math.sin(math.radians(a))),(670+105*math.cos(math.radians(a)),110+105*math.sin(math.radians(a)))],'#f9a825',8,2)
    strich([(90,470),(90,270),(290,270),(290,470),(90,470)],'#6d4c41',8); schraff(95,275,285,465,'#ffab91',11)
    strich([(65,275),(190,160),(315,275),(65,275)],'#b71c1c',9); schraff(70,165,310,272,'#e53935',9,lambda x,y:abs(x-190)<(y-160)*1.06)
    strich([(165,470),(165,370),(220,370),(220,470)],'#4e342e',8); strich([(110,310),(150,310),(150,350),(110,350),(110,310)],'#1565c0',6)
    for cx,cy,a,b,f,g in((480,400,75,92,'#00897b','#4db6ac'),(610,440,45,56,'#ef6c00','#ffb74d')):
        schraff(cx-a,cy-b,cx+a,cy+b,g,8,lambda x,y:((x-cx)/a)**2+((y-cy)/b)**2<.92); strich(kreis(cx,cy,a,b),f,8)
        for s in(-1,1): strich(kreis(cx+s*a*.36,cy-b*.25,a*.13),'#212121',7)
        strich([(cx-a*.3,cy+b*.15),(cx,cy+b*.3),(cx+a*.3,cy+b*.15)],'#212121',6); strich([(cx,cy-b),(cx+a*.1,cy-b*1.35)],f,8); strich(kreis(cx+a*.12,cy-b*1.42,a*.12),'#fbc02d',8)
    im=im.rotate(-1.2,fillcolor='#cfcabd',expand=False).filter(ImageFilter.GaussianBlur(1)); im=im.resize((168,126),Image.LANCZOS)
    px=im.load()
    for y in range(126):
        for x in range(168): n=r.gauss(0,5); px[x,y]=tuple(max(0,min(255,int(c+n))) for c in px[x,y])
    return im
def rastern(s,b,h,w):
    with sync_playwright() as p:
        br=p.chromium.launch(); pg=br.new_page(viewport={'width':b*3,'height':h*3}); pg.set_content(f'<style>*{{margin:0}}svg{{width:{b*3}px;height:{h*3}px;display:block}}</style>{s}')
        im=Image.open(io.BytesIO(pg.screenshot())); br.close()
    return im.convert('RGB').resize((w,round(w*h/b)),Image.LANCZOS)
B={k:{'art':'v','svg':s,'w':int(s.split('viewBox="0 0 ')[1].split()[0]),'h':int(s.split('viewBox="0 0 ')[1].split()[1].split('"')[0])} for k,s in VEKTOR.items()}
P={'stadt':foto('stadt',72),'burg':pixelkunst(),'wolken':foto('k6_wolken',128),'scan':scan(),'cafe':rastern(RASTER['cafe'],360,270,140),'handy':rastern(RASTER['handy'],240,400,130),'zwilling':rastern(VEKTOR['bergsee'],480,300,240)}
for k,im in P.items(): B[k]={'art':'p','src':uri(im),'w':im.width,'h':im.height}
im=foto('k5_frosch',520); B['frosch']={'art':'p','src':uri(im,'JPEG',quality=88),'w':im.width,'h':im.height}
im=foto('k3_aufstehen',640); B['karte']={'art':'x','src':uri(im,'JPEG',quality=82),'w':im.width,'h':im.height}
im=foto('e_umarmung',720); B['titel']={'art':'x','src':uri(im,'JPEG',quality=80),'w':im.width,'h':im.height}
json.dump(B,open(os.path.join(H,'bilder.json'),'w'),separators=(',',':')); print({k:len(json.dumps(v))//1024 for k,v in B.items()})
