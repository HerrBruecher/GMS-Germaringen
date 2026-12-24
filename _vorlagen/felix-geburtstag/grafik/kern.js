/* Render-Kern: 3D-Modelle -> Pixel-Sprites mit Farbe und Normalen (Lichtinformation).
   Einheit: 1 = ein Spielfeld (48 Sprite-Pixel). y = oben, z = zum Betrachter, x = rechts. */
import * as T from 'three';
export const PF=48, UEBER=4, NEIG=42*Math.PI/180;
const VS=`varying vec3 vN,vP,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`precision highp float;varying vec3 vN,vP,vW;uniform int modus;uniform vec3 c1,c2,c3;uniform float ns,nk,glow,glanz,streif,bump,deck;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3+7.)*.15;}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 q=vP*ns;float f=fbm(q);
 if(bump>0.){float e=.05;vec3 g=vec3(fbm(q+vec3(e,0,0))-f,fbm(q+vec3(0,e,0))-f,fbm(q+vec3(0,0,e))-f)/e;N=normalize(N-g*bump);}
 if(modus==1){float d=clamp((vW.y+.2)/3.,0.,1.);gl_FragColor=vec4(N.x*.5+.5,N.z*.5+.5,glow,1.);return;}
 if(modus==2){gl_FragColor=vec4(vec3(clamp((vW.y*.7+vW.z*.7+2.)/6.,0.,1.)),1.);return;}
 float t=smoothstep(.5-nk,.5+nk,f);if(streif>0.)t=smoothstep(.35,.65,.5+.5*sin((vP.y+f*.25)*streif));
 vec3 c=mix(c1,c2,t);c=mix(c,c3,clamp(-N.y*.6+.12,0.,.7));
 vec3 L=normalize(vec3(-.5,.9,.55)),V=normalize(vec3(0.,${Math.sin(42*Math.PI/180).toFixed(4)},${Math.cos(42*Math.PI/180).toFixed(4)}));float s=pow(max(0.,dot(N,normalize(L+V))),28.);c+=glanz*smoothstep(.25,.6,s);
 float r=1.-max(0.,dot(N,V));c*=1.-.22*r*r;gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);}`;
const C=c=>new T.Color(c);
/* Material: Grundfarbe, Fleckenfarbe, Schattenfarbe + Eigenschaften */
export function M(c1,o={}){const a=C(c1),b=o.c2?C(o.c2):a.clone().multiplyScalar(.82),s=o.c3?C(o.c3):a.clone().multiplyScalar(.5).lerp(C('#2a2350'),.25);
  return new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,side:T.DoubleSide,uniforms:{modus:{value:0},c1:{value:a},c2:{value:b},c3:{value:s},ns:{value:o.ns??4},nk:{value:o.nk??.18},glow:{value:o.glow??0},glanz:{value:o.glanz??0},streif:{value:o.streif??0},bump:{value:o.bump??0},deck:{value:1}}})}
let ren=null; const starten=()=>{ if(ren) return; ren=new T.WebGLRenderer({antialias:false,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false}); ren.outputColorSpace=T.LinearSRGBColorSpace; };
const cam=new T.OrthographicCamera(-1,1,1,-1,.1,50), sz=new T.Scene();
function lies(w,h,modus,g,halt){g.traverse(o=>{if(o.isMesh){o.material.uniforms.modus.value=modus;const hh=halt&&!o.userData.zeig;o.material.colorWrite=!hh}});ren.setSize(w,h,false);ren.setClearColor(0,0);ren.clear();ren.render(sz,cam);const gl=ren.getContext(),d=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,d);return d}
/* Rendert Gruppe g. Ursprung = Fußpunkt. feld=[links,rechts,oben,unten] in Feldern. Ergebnis zugeschnitten. */
export function sprite(g,o={}){starten();
  const [l,r,ob,un]=o.feld||[1,1,2,.6], W=Math.round((l+r)*PF),H=Math.round((ob+un)*PF),U=UEBER,w=W*U,h=H*U;
  sz.clear();sz.add(g);cam.left=-l;cam.right=r;cam.top=ob;cam.bottom=-un;cam.position.set(0,Math.sin(NEIG)*20,Math.cos(NEIG)*20);cam.lookAt(0,0,0);cam.updateProjectionMatrix();
  const a=lies(w,h,0,g,o.halt),n=lies(w,h,1,g,o.halt),t=lies(w,h,2,g,o.halt);
  const F=new Uint8ClampedArray(W*H*4),N=new Uint8ClampedArray(W*H*4),D=new Float32Array(W*H);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){let k=0,s=[0,0,0],m=[0,0,0],d=0,ge=0;for(let v=0;v<U;v++)for(let u=0;u<U;u++){const i=((h-1-(y*U+v))*w+x*U+u)*4;if(a[i+3]>128){k++;for(let c=0;c<3;c++){s[c]+=a[i+c];m[c]+=n[i+c]}d+=t[i]}}
    if(k>=U*U*.45){const i=(y*W+x)*4;for(let c=0;c<3;c++){F[i+c]=s[c]/k;N[i+c]=m[c]/k}F[i+3]=N[i+3]=255;D[y*W+x]=d/k}}
  // Kontaktschatten in Fugen (aus der Tiefe) und dunkle Kontur
  const al=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&F[(y*W+x)*4+3];const K=new Float32Array(W*H).fill(1);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!al(x,y))continue;let s=0;for(const R of[1,2,4])for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){const X=x+p*R,Y=y+q*R;if(al(X,Y)){const e=D[Y*W+X]-D[y*W+x];if(e>3)s+=Math.min(1,(e-3)/12)/(R+1)}}
    K[y*W+x]=1-Math.min(.55,s*.16);if(!o.ohneKontur&&(!al(x-1,y)||!al(x+1,y)||!al(x,y-1)||!al(x,y+1)))K[y*W+x]*=.42}
  for(let i=0;i<W*H;i++)if(F[i*4+3]){const g=N[i*4+2]/255,k=K[i]*(1-g)+Math.max(K[i],.85)*g;for(let c=0;c<3;c++)F[i*4+c]*=k}
  let x0=W,x1=-1,y0=H,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(al(x,y)){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  if(x1<0)return{w:1,h:1,ax:0,ay:0,F:new Uint8ClampedArray(4),N:new Uint8ClampedArray(4)};
  if(x0===0||x1===W-1||y0===0||y1===H-1)console.warn('RAND '+(o.name||''));
  const w2=x1-x0+1,h2=y1-y0+1,sch=q=>{const z=new Uint8ClampedArray(w2*h2*4);for(let y=0;y<h2;y++)z.set(q.subarray(((y+y0)*W+x0)*4,((y+y0)*W+x1+1)*4),y*w2*4);return z};
  return{w:w2,h:h2,ax:Math.round(l*PF)-x0,ay:Math.round(ob*PF)-y0,F:sch(F),N:sch(N)}}
/* ---- Baukasten ---- */
export const FEIN={k:1}; const fs=(s,m=7)=>Math.max(m,Math.round(s*FEIN.k));
export const G=(...k)=>{const g=new T.Group();if(k.length)g.add(...k);return g};
export const an=(m,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{m.position.set(x,y,z);m.rotation.set(rx,ry,rz);Array.isArray(s)?m.scale.set(...s):m.scale.setScalar(s);return m};
export const kugel=(r,m,s=28)=>new T.Mesh(new T.SphereGeometry(r,fs(s),fs(s*.7,5)),m);
export const kegel=(r,h,m,s=10)=>new T.Mesh(new T.ConeGeometry(r,h,s).translate(0,h/2,0),m);
export const zyl=(a,b,h,m,s=16)=>new T.Mesh(new T.CylinderGeometry(a,b,h,s>8?fs(s,8):s).translate(0,h/2,0),m);
export const kiste=(x,y,z,m)=>new T.Mesh(new T.BoxGeometry(x,y,z),m);
export const kapsel=(r,l,m)=>new T.Mesh(new T.CapsuleGeometry(r,l,fs(6,3),fs(14)).translate(0,-l/2,0),m);
export const rohr=(p,r,m,seg=20)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p.map(q=>new T.Vector3(...q))),fs(seg,6),r,fs(9,5)),m);
export function rnd(s){let a=s*7919+13;return()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff}}
/* organisch verbeulte Kugel; flach=true ergibt Felsfacetten */
export function klumpen(r,m,seed=1,staerke=.18,detail=3,flach=false){let g=new T.IcosahedronGeometry(r,detail);const R=rnd(seed),o=[...Array(6)].map(()=>[R()*6,R()*6,R()*6,R()*3+1.5]);const p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const u=v.clone().normalize();let d=0;for(const q of o)d+=Math.sin(u.x*q[3]+q[0])*Math.sin(u.y*q[3]+q[1])*Math.sin(u.z*q[3]+q[2]);v.multiplyScalar(1+d*staerke);p.setXYZ(i,v.x,v.y,v.z)}
  if(!flach){g.deleteAttribute('normal');g.deleteAttribute('uv');g=misch(g)}g.computeVertexNormals();return new T.Mesh(g,m)}
function misch(g){const p=g.attributes.position,k=new Map(),pos=[],ix=[];for(let i=0;i<p.count;i++){const s=[p.getX(i),p.getY(i),p.getZ(i)].map(q=>q.toFixed(4)).join();if(!k.has(s)){k.set(s,pos.length/3);pos.push(p.getX(i),p.getY(i),p.getZ(i))}ix.push(k.get(s))}const n=new T.BufferGeometry();n.setAttribute('position',new T.Float32BufferAttribute(pos,3));n.setIndex(ix);return n}
export {T};
