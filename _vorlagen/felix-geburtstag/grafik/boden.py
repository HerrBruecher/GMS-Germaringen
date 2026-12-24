"""Kachelbare Bodentexturen je Welt: Farbe und Normalen (rot=x, gruen=z, blau=Leuchten). 384 px = 8 Felder."""
import numpy as np, sys, math
from PIL import Image
N=384; aus=sys.argv[1]
yy,xx=np.mgrid[0:N,0:N].astype(float)
def rausch(rng,zellen):
    g=rng.random((zellen,zellen)); u=xx/N*zellen; v=yy/N*zellen; i=u.astype(int); j=v.astype(int); f=u-i; h=v-j; f=f*f*(3-2*f); h=h*h*(3-2*h)
    a=g[j%zellen,i%zellen]; b=g[j%zellen,(i+1)%zellen]; c=g[(j+1)%zellen,i%zellen]; d=g[(j+1)%zellen,(i+1)%zellen]
    return (a*(1-f)+b*f)*(1-h)+(c*(1-f)+d*f)*h
def fbm(rng,z,o=5): 
    s=0;a=1;t=0
    for k in range(o): s=s+a*rausch(rng,min(N,z*2**k)); t+=a; a*=.55
    return s/t
def voronoi(rng,n):
    p=rng.random((n*n,2)); p=(p*.8+.1+np.array([(i%n,i//n) for i in range(n*n)]))/n*N
    d1=np.full((N,N),1e9); d2=d1.copy(); idx=np.zeros((N,N),int)
    for k,(px,py) in enumerate(p):
        dx=np.abs(xx-px); dx=np.minimum(dx,N-dx); dy=np.abs(yy-py); dy=np.minimum(dy,N-dy); d=np.hypot(dx,dy*1.15)
        m=d<d1; d2=np.where(m,d1,np.minimum(d2,d)); idx=np.where(m,k,idx); d1=np.where(m,d,d1)
    return d1,d2-d1,idx
def farb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],float)
def mix(a,b,t): t=np.clip(t,0,1)[...,None]; return a*(1-t)+b*t
def verlauf(t,st): 
    t=np.clip(t,0,1)*(len(st)-1); i=np.minimum(t.astype(int),len(st)-2); f=(t-i)[...,None]; s=np.array([farb(q) for q in st]); return s[i]*(1-f)+s[i+1]*f
def stufig(c,n=26): return np.round(c/255*n)/n*255
class Bild:
    def __init__(s,rng): s.rng=rng; s.h=np.zeros((N,N)); s.c=np.zeros((N,N,3)); s.g=np.zeros((N,N))
    def strich(s,x,y,dx,dy,f,h,br=1):
        n=int(max(abs(dx),abs(dy)))+1
        for k in range(n):
            t=k/n; X=int(x+dx*t)%N; Y=int(y+dy*t)%N
            for b in range(br): s.c[Y,(X+b)%N]=f*(.72+.4*t); s.h[Y,(X+b)%N]+=h*t
    def fertig(s,name,st=2.0):
        gx=(np.roll(s.h,-1,1)-np.roll(s.h,1,1))*st; gy=(np.roll(s.h,-1,0)-np.roll(s.h,1,0))*st
        l=np.sqrt(gx*gx+gy*gy+1); n=np.dstack([-gx/l*.5+.5,-gy/l*.5+.5,s.g])*255
        Image.fromarray(np.clip(stufig(s.c),0,255).astype('uint8')).save(f'{aus}/{name}_f.png'); Image.fromarray(np.clip(n,0,255).astype('uint8')).save(f'{aus}/{name}_n.png')
def gras(name,seed,toene,erde,halme,blatt=None):
    r=np.random.default_rng(seed); b=Bild(r); f=fbm(r,4); g=fbm(r,16,4); b.c=verlauf(f*.6+g*.4,toene); b.h=g*1.2
    for _ in range(halme):
        x,y=r.random(2)*N; t=farb(toene[r.integers(len(toene))])*(.8+.45*r.random()); b.strich(x,y,(r.random()-.5)*6,-3-r.random()*5,t,.9)
    if blatt:
        for _ in range(260):
            x,y=r.random(2)*N; a=r.random()*6.28; t=farb(blatt[r.integers(len(blatt))])*(.75+.4*r.random()); b.strich(x,y,math.cos(a)*4,math.sin(a)*2.5,t,.7,2)
    b.fertig(name)
    # Trampelpfad / Erde
    b=Bild(r); f=fbm(r,6); g=fbm(r,32,3); b.c=verlauf(f*.65+g*.35,erde); b.h=g*2+f
    d,e,i=voronoi(r,17); m=(d<6+5*r.random(17*17)[i])&(r.random(17*17)[i]<.45); k=np.clip(1-d/9,0,1); b.c=np.where(m[...,None],mix(farb(erde[0]),farb(erde[-1])*1.12,k*1.3),b.c); b.h+=np.where(m,k*3,0)
    b.fertig(name+'2')
# Festwiese: Gras mit Konfetti, die Wege sind buntes Pflaster
BUNT=['#ff4d8d','#ffd23f','#4fc3ff','#a56bff','#ff8a2b','#ffffff']
gras('party',11,['#3b8f4c','#4fa850','#66bd58','#7fd066'],['#8a6a42','#a5835a','#bd9c6e'],5200)
r=np.random.default_rng(12); b=Bild(r); f=fbm(r,6); g=fbm(r,32,3); d,e,i=voronoi(r,13); k=np.clip((e-1.2+g*1.5)/4,0,1)
toene=np.array([farb(q) for q in ['#e9c9d6','#dcd0f0','#cfe2f2','#f2e3c4','#e6d6da']]); b.c=mix(farb('#8a7090'),toene[(r.random(169)*5).astype(int)[i]]*(.86+.2*f+.08*g)[...,None],k); b.h=k*3+g*1.4; b.fertig('party2',1.6)
def konfetti(name,n,seed):
    im=np.array(Image.open(f'{aus}/{name}_f.png')).astype(float); r=np.random.default_rng(seed)
    for _ in range(n):
        x,y=(r.random(2)*N).astype(int); w,h=(3,2) if r.random()<.5 else (2,3); t=farb(BUNT[r.integers(6)])*.92
        for a in range(w):
            for c in range(h): im[(y+c)%N,(x+a)%N]=t
    Image.fromarray(np.clip(im,0,255).astype('uint8')).save(f'{aus}/{name}_f.png')
konfetti('party',150,3); konfetti('party2',240,4)
