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
gras('baum',1,['#3f9a3c','#58b446','#74c84e','#8ad858'],['#8a6a42','#a5835a','#bd9c6e'],5200)
gras('tanne',2,['#1f4f34','#2c6640','#3a7c48','#4a8c4c'],['#3c3430','#544638','#6b5a44'],4200,['#8a5a2a','#a8782f','#5e4a2a','#c98a3a'])
gras('schilf',5,['#3a5a38','#4a6e40','#5c824a','#6f9450'],['#3a3428','#4a4432','#5c563e'],3800,['#7a8a4a','#4a5a34'])
# Sand mit Windrippeln
r=np.random.default_rng(3); b=Bild(r); f=fbm(r,4); g=fbm(r,48,2); w=np.sin((yy/N*2*np.pi*22)+np.sin(xx/N*2*np.pi*3)*1.6+f*9)*.5+.5; b.c=verlauf(w*.45+f*.4+g*.15,['#c79a5e','#dcb473','#ecca8a','#f8dfa4']); b.h=w*1.5+g*.8; b.fertig('kaktus',1.6)
b=Bild(r); d,e,i=voronoi(r,9); k=np.clip(e/5,0,1); f=fbm(r,8); b.c=mix(farb('#8a5f42'),verlauf(f*.7+r.random(81)[i]*.3,['#c08a58','#d2a06a','#e2b680']),k); b.h=k*3+f; b.fertig('kaktus2',1.5)
def platten(name,seed,n,fuge,toene,glut=None,st=1.6):
    r=np.random.default_rng(seed); b=Bild(r); d,e,i=voronoi(r,n); f=fbm(r,6); g=fbm(r,32,3); k=np.clip((e-1.2+g*1.5)/4,0,1); b.c=mix(farb(fuge),verlauf(f*.45+g*.25+r.random(n*n)[i]*.35,toene),k); b.h=k*3+g*1.6
    if glut is not None: q=np.clip(1-e/3.2,0,1)*(fbm(r,3,2)>.52); b.c=mix(b.c,farb(glut),q*1.2); b.g=q
    b.fertig(name,st)
platten('kristall',4,11,'#1c1836',['#3c3658','#4a4468','#5a5478','#6a6488']); platten('kristall2',14,20,'#241f42',['#4a4070','#5c5088','#7060a0'])
platten('basalt',7,10,'#1a1218',['#3a3038','#4a3e46','#5a4c52'],'#ff7a1c'); platten('basalt2',17,24,'#241a1e',['#4e4048','#64525a','#7a666a'])
# Wolkenmarmor: große Fliesen mit Adern
r=np.random.default_rng(6); b=Bild(r); f=fbm(r,4); g=fbm(r,24,3); ad=np.clip(1-np.abs(fbm(r,5,5)-.5)*26,0,1); u=(xx%96); v=(yy%96); rand=np.minimum(np.minimum(u,95-u),np.minimum(v,95-v)); k=np.clip(rand/2.5,0,1); s=(((xx//96)+(yy//96))%2)
b.c=mix(farb('#8fa0d0'),verlauf(f*.6+g*.2+s*.2,['#cdd8f2','#dfe7f8','#eef3fd','#ffffff']),k); b.c=mix(b.c,farb('#b9c6ea'),ad*.7); gold=(rand>5)&(rand<7.5); b.c=np.where(gold[...,None],farb('#f0cf7a')*(.85+.3*g[...,None]),b.c); b.h=k*2+g*.4-gold*.6; b.fertig('saeule',1.4)
b=Bild(r); f=fbm(r,5); g=fbm(r,14,4); b.c=verlauf(f*.5+g*.5,['#b9c8ee','#d6e0f8','#f2f6ff','#ffffff']); b.h=(f+g)*5; b.fertig('saeule2',1.2)
