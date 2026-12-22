"""Die Vektorbilder des Museums als SVG. T(...) wandelt Text in Pfade um, damit er überall gleich aussieht."""
import math, random
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
import glob
_F={}
def _font(n):
    if n not in _F:
        p=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if f.endswith('/'+n)]
        _F[n]=TTFont(p[0])
    return _F[n]
def T(txt,x,y,s,farbe,font='Poppins-Bold.ttf',mitte=False,extra=''):
    f=_font(font);gs=f.getGlyphSet();cm=f.getBestCmap();k=s/f['head'].unitsPerEm
    w=sum(gs[cm[ord(c)]].width for c in txt)*k
    if mitte:x-=w/2
    out=[]
    for c in txt:
        g=gs[cm[ord(c)]];p=SVGPathPen(gs,ntos=lambda v:str(round(v)));g.draw(p)
        if p.getCommands(): out.append(f'<path transform="translate({x:.1f} {y}) scale({k:.4f} {-k:.4f})" d="{p.getCommands()}"/>')
        x+=g.width*k
    return f'<g fill="{farbe}" {extra}>'+''.join(out)+'</g>'
def svg(w,h,i): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{i}</svg>'

def rakete():
    r=random.Random(4); s=''.join(f'<circle cx="{r.randint(5,395)}" cy="{r.randint(5,295)}" r="{r.choice([.8,1.2,1.8])}" fill="#fff" opacity="{r.choice([.5,.8,1])}"/>' for _ in range(70))
    return svg(400,300,'''<defs><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14163c"/><stop offset="1" stop-color="#5a2e79"/></linearGradient></defs><rect width="400" height="300" fill="url(#n)"/>'''+s+
    '''<circle cx="330" cy="70" r="34" fill="#f4a261"/><path d="M297 62q33 14 66 0M298 80q32 12 64 0" stroke="#e07a3f" stroke-width="6" fill="none"/><ellipse cx="330" cy="72" rx="58" ry="12" fill="none" stroke="#ffe0b5" stroke-width="5" transform="rotate(-18 330 72)"/>
    <circle cx="60" cy="330" r="110" fill="#2a9d8f"/><circle cx="30" cy="262" r="14" fill="#1f7a70"/><circle cx="100" cy="270" r="20" fill="#1f7a70"/>
    <g transform="translate(205 160) rotate(28)"><path d="M-17 62Q-34 100 0 140Q34 100 17 62Z" fill="#ff9f1c"/><path d="M-9 62Q-18 90 0 114Q18 90 9 62Z" fill="#ffe66d"/><path d="M-30 20Q-66 40-60 82Q-42 64-24 62Z" fill="#c1121f"/><path d="M30 20Q66 40 60 82Q42 64 24 62Z" fill="#c1121f"/><path d="M0-118Q52-60 32 62H-32Q-52-60 0-118Z" fill="#f8f9fa"/><path d="M0-118Q52-60 32 62H6Q24-50 0-118Z" fill="#d5dbe3"/><path d="M0-118Q26-90 35-56H-35Q-26-90 0-118Z" fill="#e63946"/><circle cy="-18" r="19" fill="#457b9d"/><circle cy="-18" r="13" fill="#a8dadc"/><path d="M-8-22q4-7 11-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-32" y="42" width="64" height="9" fill="#e63946"/><path d="M-6 20H6V78Q0 86-6 78Z" fill="#a4161a"/></g>''')
def fahrrad():
    return svg(300,300,'''<rect width="300" height="300" fill="#cfe8f3"/><path d="M0 232Q90 190 170 226T300 210V300H0Z" fill="#8ac27a"/><rect x="143" y="200" width="14" height="100" fill="#8d99a6"/><circle cx="150" cy="132" r="112" fill="#fff"/><circle cx="150" cy="132" r="105" fill="#0a56a5"/>
    <g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><circle cx="103" cy="156" r="31"/><circle cx="197" cy="156" r="31"/><path d="M103 156L126 108H176L148 156ZM126 108L148 156M120 95L126 108M108 95H132M197 156L172 92H190"/></g>''')
def freibad():
    st=''.join(f'<path d="M200 38l9 34h-18z" fill="#ffb703" transform="rotate({a} 200 118)"/>' for a in range(-90,91,20))
    return svg(400,300,f'<rect width="400" height="300" fill="#fffdf5"/>{st}<path d="M150 124a50 50 0 0 1 100 0z" fill="#fb8500"/><path d="M70 146q32-26 65 0t65 0 65 0 65 0v18q-32 26-65 0t-65 0-65 0-65 0z" fill="#0096c7"/><path d="M70 182q32-26 65 0t65 0 65 0 65 0v14q-32 26-65 0t-65 0-65 0-65 0z" fill="#48cae4"/>'+T('FREIBAD',200,238,28,'#0077b6',mitte=True)+T('Sonnenwiese',200,274,36,'#fb8500',mitte=True))
def stadtplan():
    r=random.Random(7); hs=''
    for gx in range(6):
        for gy in range(4):
            x,y=18+gx*64,14+gy*72
            if (gx,gy) in((1,2),(2,2),(1,1),(2,1)): continue
            hs+=''.join(f'<rect x="{x+a}" y="{y+b}" width="{r.randint(14,21)}" height="{r.randint(17,24)}" rx="2" fill="{r.choice(["#e8c9a5","#e3b998","#d9c3b0","#f0d9b8"])}"/>' for a in(0,26) for b in(0,29))
    return svg(400,300,'<rect width="400" height="300" fill="#f7f1e3"/>'+hs+'''<rect x="80" y="84" width="118" height="130" rx="10" fill="#a7d08c"/><circle cx="112" cy="114" r="13" fill="#6fae5c"/><circle cx="168" cy="184" r="16" fill="#6fae5c"/><circle cx="108" cy="188" r="10" fill="#6fae5c"/><circle cx="172" cy="112" r="9" fill="#6fae5c"/>
    <g fill="none" stroke="#fff" stroke-width="11"><path d="M0 78H400M0 222H400M0 150H72M206 150H400M74 0V300M206 0V300M330 0V300M268 0V300M138 0V78M138 222V300"/></g><path d="M-10 268C90 250 160 300 236 246S330 120 420 128" stroke="#7cc6e8" stroke-width="24" fill="none"/><path d="M0 78H400M206 0V300" stroke="#ffd166" stroke-width="9" fill="none"/><path d="M318 78v84M206 222h50" stroke="#fff" stroke-width="0"/>'''
    +T('Stadtpark',139,155,17,'#2f6b2a',mitte=True)+T('Hauptstraße',300,74,10,'#6b4e00',mitte=True)+'<path d="M300 96c-19 0-29 14-29 28 0 20 29 46 29 46s29-26 29-46c0-14-10-28-29-28z" fill="#e63946"/><circle cx="300" cy="124" r="11" fill="#fff"/>'+T('Museum',300,190,17,'#c1121f',mitte=True))
def schrift():
    return svg(300,380,'<rect width="300" height="380" fill="#f6c945"/>'+T('Aa',150,205,190,'#1d1d2b',mitte=True)+'<rect x="28" y="236" width="244" height="5" fill="#1d1d2b"/>'+T('ABCDEFGHIJKLM',150,272,25,'#1d1d2b','Lora-Regular.ttf' if _hat('Lora-Regular.ttf') else 'Poppins-Regular.ttf',True)+T('NOPQRSTUVWXYZ',150,304,25,'#1d1d2b','Poppins-Regular.ttf',True)+T('0123456789',150,342,32,'#c1121f',mitte=True))
def _hat(n): return any(f.endswith('/'+n) for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True))
def fuchs():
    return svg(340,340,'''<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b4965"/><stop offset="1" stop-color="#5fa8d3"/></linearGradient></defs><rect width="340" height="340" fill="url(#g)"/><circle cx="170" cy="170" r="140" fill="#cae9ff" opacity=".25"/>
    <path d="M60 40L118 104L70 170Z" fill="#c8511b"/><path d="M280 40L222 104L270 170Z" fill="#a83e10"/><path d="M74 66L108 106L80 142Z" fill="#3a1a10"/><path d="M266 66L232 106L260 142Z" fill="#3a1a10"/>
    <path d="M118 104H222L170 178Z" fill="#f58a3c"/><path d="M118 104L70 170L170 178Z" fill="#ef7424"/><path d="M222 104L270 170L170 178Z" fill="#dd6017"/><path d="M70 170L64 206L128 262L170 178Z" fill="#fff4e6"/><path d="M270 170L276 206L212 262L170 178Z" fill="#f2dcc4"/><path d="M170 178L128 262L170 304Z" fill="#f79a52"/><path d="M170 178L212 262L170 304Z" fill="#e87a2e"/><path d="M128 262L170 304L150 306Z" fill="#fff4e6"/><path d="M212 262L170 304L190 306Z" fill="#f2dcc4"/>
    <path d="M152 278H188L170 304Z" fill="#22120c"/><path d="M104 182L138 186L120 204Z" fill="#22120c"/><path d="M236 182L202 186L220 204Z" fill="#22120c"/><circle cx="118" cy="190" r="3" fill="#fff"/><circle cx="219" cy="190" r="3" fill="#fff"/>''')
def bergsee():
    def grat(seed,y,a,n):
        r=random.Random(seed);pts=[];h=[0]*(n+1)
        def mid(l,ri,s):
            if ri-l<2:return
            m=(l+ri)//2;h[m]=(h[l]+h[ri])/2+r.uniform(-s,s);mid(l,m,s*.52);mid(m,ri,s*.52)
        h[0]=r.uniform(-a,a)*.5;h[n]=r.uniform(-a,a)*.5;mid(0,n,a)
        return 'M0 300'+''.join(f'L{i*480/n:.1f} {y+v:.1f}' for i,v in enumerate(h))+'L480 300Z'
    r=random.Random(2)
    d='<defs><linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27305f"/><stop offset=".35" stop-color="#8a4f7d"/><stop offset=".55" stop-color="#f08a5d"/><stop offset=".68" stop-color="#ffd08a"/></linearGradient><radialGradient id="s"><stop offset="0" stop-color="#fffbe0"/><stop offset=".16" stop-color="#ffe9a8"/><stop offset=".45" stop-color="#ffb066" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a5c" stop-opacity="0"/></radialGradient>'
    for i,(a,b) in enumerate([('#b9738a','#f0a98a'),('#7d5078','#d08a86'),('#4c3a63','#93607c'),('#2a2847','#5b4467')]): d+=f'<linearGradient id="b{i}" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="{a}"/><stop offset=".8" stop-color="{b}"/></linearGradient>'
    d+='<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc98a"/><stop offset=".4" stop-color="#c8707b"/><stop offset="1" stop-color="#2d2a55"/></linearGradient></defs>'
    s='<rect width="480" height="300" fill="url(#h)"/><circle cx="318" cy="128" r="120" fill="url(#s)"/>'
    for _ in range(16):
        x,y,w=r.uniform(0,480),r.uniform(18,100),r.uniform(40,120); s+=f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="{w:.0f}" ry="{r.uniform(1.5,5):.1f}" fill="#ffc3a0" opacity="{r.uniform(.12,.35):.2f}"/>'
    for i,(y,a,n) in enumerate([(128,40,64),(150,34,64),(172,24,128),(188,12,128)]): s+=f'<path d="{grat(20+i,y,a,n)}" fill="url(#b{i})"/>'
    s+='<rect y="204" width="480" height="96" fill="url(#w)"/>'
    for i in range(60):
        y=206+(i/60)**1.4*90; w=r.uniform(6,18)+ (y-200)*.5; x=318+r.uniform(-1,1)*(10+(y-204)*.7); s+=f'<ellipse cx="{x:.0f}" cy="{y:.1f}" rx="{w:.0f}" ry="{.5+(y-204)*.014:.1f}" fill="#fff0c4" opacity="{r.uniform(.2,.6):.2f}"/>'
    def tanne(x,b,h):
        p=f'M{x} {b-h}'; q=''
        for k in range(1,8):
            t=k/7; w=h*.2*t+1; yy=b-h+h*t*.95; p+=f'L{x+w:.1f} {yy:.1f}L{x+w*.55:.1f} {yy-2:.1f}'; q=f'L{x-w*.55:.1f} {yy-2:.1f}L{x-w:.1f} {yy:.1f}'+q
        return p+q+'Z'
    s+='<path d="M0 300V236Q60 226 120 262T230 300Z" fill="#15142b"/><path d="M480 300V250Q430 246 392 278L370 300Z" fill="#15142b"/><path fill="#15142b" d="'+''.join(tanne(*t) for t in[(18,250,120),(48,252,92),(74,256,132),(104,262,80),(132,272,60),(440,266,96),(466,262,124),(414,276,58)])+'"/>'
    return svg(480,300,d+s)
def cafe():
    return svg(360,270,'<rect width="360" height="270" fill="#3b1f1a"/><circle cx="180" cy="100" r="74" fill="#ffb4a2"/><path d="M118 100a62 62 0 0 1 124 0z" fill="#e5533d"/><path d="M128 104h92v26a40 34 0 0 1-40 34h-12a40 34 0 0 1-40-34z" fill="#fff"/><path d="M220 112h12a13 13 0 0 1 0 30h-16" stroke="#fff" stroke-width="8" fill="none"/><path d="M152 92q-9-13 0-26t0-24M174 92q-9-13 0-26t0-24M196 92q-9-13 0-26t0-24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>'+T('CAFÉ',180,212,28,'#ffb4a2',mitte=True)+T('Morgenrot',180,248,36,'#fff',mitte=True))
def handy():
    def b(x,y,w,h,f,t,c): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="13" fill="{f}"/>'+''.join(T(z,x+12,y+21+i*18,14,c,'Poppins-Regular.ttf') for i,z in enumerate(t))
    return svg(240,400,'<rect width="240" height="400" fill="#e6efe9"/><rect width="240" height="52" fill="#0e8c93"/><circle cx="32" cy="27" r="16" fill="#f59a3c"/><circle cx="27" cy="25" r="3.4" fill="#111"/><circle cx="37" cy="25" r="3.4" fill="#111"/>'+T('Info',58,33,18,'#fff')+T('11:47',190,33,13,'#d8f3f3','Poppins-Regular.ttf')+b(10,68,150,50,'#fff',['Hallo WiKi! Wo','bist du?'],'#222')+b(66,130,164,50,'#bff0d4',['Im Museum! Schau','mal, ein Schaf:'],'#222')+
     '<rect x="66" y="190" width="164" height="112" rx="13" fill="#8fd3f4"/><path d="M66 262q80-26 164 0v27a13 13 0 0 1-13 13H79a13 13 0 0 1-13-13z" fill="#6dbf67"/><g fill="#fff"><circle cx="138" cy="248" r="17"/><circle cx="156" cy="242" r="19"/><circle cx="172" cy="252" r="17"/><circle cx="154" cy="260" r="19"/></g><ellipse cx="122" cy="247" rx="11" ry="13" fill="#333"/><circle cx="119" cy="244" r="2.4" fill="#fff"/><path d="M144 274v16M166 274v16" stroke="#333" stroke-width="5"/>'+b(10,314,116,32,'#fff',['Haha, süß!'],'#222')+'<rect x="10" y="358" width="184" height="32" rx="16" fill="#fff"/><circle cx="214" cy="374" r="16" fill="#0e8c93"/><path d="M208 366l14 8-14 8z" fill="#fff"/>')
VEKTOR={k:globals()[k]() for k in('rakete','fahrrad','freibad','stadtplan','schrift','fuchs','bergsee')}
RASTER={'cafe':cafe(),'handy':handy()}
