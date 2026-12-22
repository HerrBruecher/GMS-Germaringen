/* Das Museumsgebäude: Räume, Türen, Bilder, Absperrungen */
import * as T from 'three';
import {mat,klotzWiki,figur} from './figuren.js';
import {SAELE,BILDER} from './daten.js';
import {STATIONEN,tafelBild,bereit} from './lernraum.js';
import {kroneBau,schnurrbart,fliegeBau} from './kleidung.js';
export const RAUM=[{x0:-9,x1:9,z0:-9,z1:9,h:7,f:'#eadfcb'},{x0:-25.6,x1:-9.6,z0:-7,z1:7,h:5.4,f:'#2c7a7b'},{x0:-8,x1:8,z0:-23.6,z1:-9.6,h:5.4,f:'#94404c'},{x0:9.6,x1:25.6,z0:-7,z1:7,h:5.4,f:'#3a5a94'},{x0:-7,x1:7,z0:-36.2,z1:-24.2,h:5.4,f:'#3d3350'},{x0:-25.4,x1:-3.4,z0:9.6,z1:26.6,h:5.4,f:'#e7b765'}];
const TB=3.2,TH=3.5; // Türbreite, -höhe
export const TUER=[{x:-9.3,z:0,q:'x'},{x:0,z:-9.3,q:'z'},{x:9.3,z:0,q:'x'},{x:0,z:-23.9,q:'z'},{x:-5.9,z:9.3,q:'z'}];
export const LERN=5; // Raumnummer des Lernraums
const TNAME=[...SAELE.map(s=>[s.name,s.titel]),['Lernraum','Schau dich um!']];
const N={n:[0,1],s:[0,-1],w:[1,0],o:[-1,0]};
const PLATZ=[[['n',-17.6,-7],['w',-25.6,-3.4],['s',-17.6,7],['w',-25.6,3.4]],[['w',-8,-13.2],['o',8,-13.2],['o',8,-20],['w',-8,-20]],[['n',17.6,-7],['o',25.6,-3.4],['s',17.6,7],['o',25.6,3.4]],[['n',0,-36.2],['w',-7,-30.2],['o',7,-30.2]]];
const TAFEL=[['o',-9.6,-4.6],['s',4.6,-9.6],['w',9.6,4.6]];
const blick=n=>Math.atan2(n[0],n[1]);
export const leinwand=(b,h,f)=>{const c=document.createElement('canvas');c.width=b;c.height=h;f(c.getContext('2d'),b,h);return c};
const tex=(c,wdh)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(wdh)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const parkett=()=>tex(leinwand(1024,1024,(x,b)=>{const r=(a,c)=>a+Math.random()*(c-a);for(let i=0;i<8;i++){let y=-r(0,300);while(y<b){const l=r(260,420),h=r(27,36);x.fillStyle=`hsl(${r(23,29)},${r(38,48)}%,${h}%)`;x.fillRect(i*128,y,128,l);for(let k=0;k<26;k++){x.strokeStyle=`hsla(24,45%,${r(14,24)}%,${r(.05,.22)})`;x.lineWidth=r(.6,2.2);const u=i*128+r(3,125);x.beginPath();x.moveTo(u,y);x.bezierCurveTo(u+r(-7,7),y+l*.3,u+r(-7,7),y+l*.6,u+r(-3,3),y+l);x.stroke()}x.fillStyle='rgba(20,8,2,.7)';x.fillRect(i*128,y,128,2.5);y+=l}x.fillStyle='rgba(20,8,2,.7)';x.fillRect(i*128,0,2.5,b)}}),1);
const marmor=()=>tex(leinwand(1024,1024,(x)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const d=(i+j)%2;x.save();x.beginPath();x.rect(i*256,j*256,256,256);x.clip();x.fillStyle=d?'#cdbfa8':'#f1ebdf';x.fillRect(i*256,j*256,256,256);for(let k=0;k<9;k++){x.strokeStyle=d?`rgba(120,95,70,${Math.random()*.2})`:`rgba(150,140,130,${Math.random()*.25})`;x.lineWidth=Math.random()*3;let a=i*256+Math.random()*256,b=j*256;x.beginPath();x.moveTo(a,b);while(b<j*256+256){a+=Math.random()*60-24;b+=20+Math.random()*30;x.lineTo(a,b)}x.stroke()}x.strokeStyle='rgba(80,65,50,.55)';x.lineWidth=3;x.strokeRect(i*256,j*256,256,256);x.restore()}}),1);
const verlauf=(f)=>tex(leinwand(16,256,(x)=>{const g=x.createLinearGradient(0,0,0,256);f.forEach(([p,c])=>g.addColorStop(p,c));x.fillStyle=g;x.fillRect(0,0,16,256)}));
const schein=()=>tex(leinwand(256,256,x=>{const g=x.createRadialGradient(128,90,10,128,120,128);g.addColorStop(0,'rgba(255,236,196,.85)');g.addColorStop(.5,'rgba(255,220,160,.28)');g.addColorStop(1,'rgba(255,210,140,0)');x.fillStyle=g;x.fillRect(0,0,256,256)}));
const rand=()=>tex(leinwand(256,256,x=>{const d=x.createImageData(256,256);for(let i=0;i<256;i++)for(let j=0;j<256;j++){const e=Math.min(i,j,255-i,255-j)/256;d.data[(j*256+i)*4+3]=125*Math.exp(-e*22)}x.putImageData(d,0,0)}));
const umbruch=(x,t,b)=>{const z=[''];t.split(' ').forEach(w=>{const n=z[z.length-1]+(z[z.length-1]?' ':'')+w;if(x.measureText(n).width>b&&z[z.length-1])z.push(w);else z[z.length-1]=n});return z};
export function schildBild(titel,art){return leinwand(512,320,(x,b,h)=>{x.fillStyle='#fdfaf2';x.fillRect(0,0,b,h);x.textAlign='center';x.fillStyle='#22303a';x.font='600 42px system-ui,sans-serif';umbruch(x,titel,470).slice(0,2).forEach((z,i,a)=>x.fillText(z,b/2,(a.length>1?62:84)+i*50));x.fillStyle=art?(art==='p'?'#7a3fb5':'#0b7a80'):'#b9b2a2';x.fillRect(26,184,b-52,104);x.fillStyle='#fff';x.font='800 58px system-ui,sans-serif';x.fillText(art?(art==='p'?'Pixelgrafik':'Vektorgrafik'):'?  ?  ?',b/2,256)})}
export function bauWelt(scene,B,ordnung){
  const stat=[],add=(g,m,x=0,y=0,z=0,ry=0,sch=false)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;o.castShadow=sch;scene.add(o);stat.push(o);return o};
  const holz=parkett(),mar=marmor(),wv=verlauf([[0,'#b9b9b9'],[.12,'#f4f4f4'],[.45,'#ffffff'],[.86,'#dcdcdc'],[1,'#a4a4a4']]),sc=schein(),ra=rand();
  const gold=mat('#c79a45',{metalness:.85,roughness:.34}),weiss=mat('#f6f1e6',{roughness:.6}),braun=mat('#4a2f20',{roughness:.5}),dunkel=mat('#23262d',{roughness:.5,metalness:.3}),scheinM=new T.MeshBasicMaterial({map:sc,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.42}),randM=new T.MeshBasicMaterial({map:ra,transparent:true,depthWrite:false}),lampe=new T.MeshBasicMaterial({color:'#fff6e0'});
  const kreise=[];                                       // Hindernisse {x,z,r}
  const wandM=RAUM.map(r=>mat(r.f,{map:wv,roughness:.92,side:T.DoubleSide}));
  RAUM.forEach((r,i)=>{const b=r.x1-r.x0,l=r.z1-r.z0,cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;
    const bt=(i?holz:mar).clone();bt.repeat.set(b/(i?4:6),l/(i?4:6));bt.needsUpdate=true;const bo=add(new T.PlaneGeometry(b,l),mat(i===4?'#a58c86':i===5?'#ffe9cf':'#fff',{map:bt,roughness:i?.42:.22,envMapIntensity:i?.7:1}),cx,0,cz);bo.rotation.x=-Math.PI/2;
    const rd=add(new T.PlaneGeometry(b,l),randM,cx,.006,cz);rd.rotation.x=-Math.PI/2;
    // Wände mit Türlücken
    for(const s of'nsow'){const quer=s==='n'||s==='s',w=quer?b:l,mx=quer?cx:(s==='w'?r.x0:r.x1),mz=quer?(s==='n'?r.z0:r.z1):cz,ry=blick(N[s]);
      const lk=TUER.filter(t=>(t.q==='z')===quer).map(t=>[(t.x-mx)*Math.cos(ry)-(t.z-mz)*Math.sin(ry),TB/2,TH,Math.abs((t.x-mx)*N[s][0]+(t.z-mz)*N[s][1])]).filter(q=>q[3]<.35&&Math.abs(q[0])<w/2);if(!i&&s==='s')lk.push([0,2.6,4.4]);lk.sort((a,b)=>a[0]-b[0]);
      const teil=(u0,u1,y0,y1)=>{const g=new T.PlaneGeometry(u1-u0,y1-y0),uv=g.attributes.uv;for(let k=0;k<uv.count;k++)uv.setY(k,(y0+uv.getY(k)*(y1-y0))/r.h);const u=(u0+u1)/2,c=Math.cos(ry),q=Math.sin(ry);add(g,wandM[i],mx+u*c,(y0+y1)/2,mz-u*q,ry);
        if(y0===0){for(const[h,d,y,m]of[[.32,.07,.16,i?braun:weiss],[.05,.05,1.0,i?gold:weiss]]){if(y===1&&i)continue;add(new T.BoxGeometry(u1-u0,h,d),m,mx+u*c+N[s][0]*d/2,y,mz-u*q+N[s][1]*d/2,ry)}}};
      let von=-w/2;for(const[u,hb,hh]of lk){teil(von,u-hb,0,r.h);teil(u-hb,u+hb,hh,r.h);von=u+hb}teil(von,w/2,0,r.h);
      add(new T.BoxGeometry(w,.22,.2),i?gold:weiss,mx+N[s][0]*.1,r.h-.11,mz+N[s][1]*.1,ry)}
    // Decken
    if(i){const d=add(new T.PlaneGeometry(b,l),mat('#efe8da',{side:T.DoubleSide}),cx,r.h,cz);d.rotation.x=Math.PI/2;for(const u of[-1,1])for(const v of[-1,1]){const p=add(new T.PlaneGeometry(b*.3,l*.24),lampe,cx+u*b*.22,r.h-.03,cz+v*l*.22);p.rotation.x=Math.PI/2;const k=add(new T.BoxGeometry(b*.3+.2,.08,l*.24+.2),gold,cx+u*b*.22,r.h+.02,cz+v*l*.22);k.scale.y=.9}}
    else{const d=mat('#efe8da',{side:T.DoubleSide});for(const[bb,ll,x,z]of[[18,4,0,-7],[18,4,0,7],[4,10,-7,0],[4,10,7,0]]){const p=add(new T.PlaneGeometry(bb,ll),d,x,r.h,z);p.rotation.x=Math.PI/2}for(let k=-2;k<=2;k++){add(new T.BoxGeometry(.12,.2,10),weiss,k*2.5,r.h+.1,0);add(new T.BoxGeometry(10,.2,.12),weiss,0,r.h+.1,k*2.5)}}
  });
  // Eingang mit Abendhimmel
  const himmel=tex(leinwand(1024,512,(x,b,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#345a93');g.addColorStop(.55,'#e79a72');g.addColorStop(.8,'#ffd9a0');x.fillStyle=g;x.fillRect(0,0,b,h);x.fillStyle='#39506e';x.beginPath();x.moveTo(0,h);for(let i=0;i<=b;i+=8)x.lineTo(i,h*.74-Math.abs(Math.sin(i*.011)*48+Math.sin(i*.031)*22));x.lineTo(b,h);x.fill();x.fillStyle='#2f5a3c';x.fillRect(0,h*.78,b,h)}));
  add(new T.PlaneGeometry(12,6.5),new T.MeshBasicMaterial({map:himmel}),2.65,2.4,11.5,Math.PI);
  for(const x of[-2.6,-1.3,0,1.3,2.6])add(new T.BoxGeometry(.1,4.4,.12),dunkel,x,2.2,9);for(const y of[2.7,4.4])add(new T.BoxGeometry(5.3,.1,.12),dunkel,0,y,9);
  add(new T.PlaneGeometry(5.2,4.4),new T.MeshPhysicalMaterial({color:'#cfe6f2',transparent:true,opacity:.16,roughness:.05}),0,2.2,9.02,Math.PI);
  // Türen
  const tueren=TUER.map((t,i)=>{const ry=t.q==='x'?Math.PI/2:0,g=new T.Group();g.position.set(t.x,0,t.z);g.rotation.y=ry;scene.add(g);const m=(geo,ma,x,y,z)=>{const o=new T.Mesh(geo,ma);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
    for(const s of[-1,1])m(new T.BoxGeometry(.22,TH+.1,.78),braun,s*(TB/2+.02),TH/2,0);m(new T.BoxGeometry(TB+.5,.24,.78),braun,0,TH+.02,0);m(new T.PlaneGeometry(TB,.7),holzBoden(),0,.004,0).rotation.x=-Math.PI/2;
    const fl=[-1,1].map(s=>{const f=new T.Group();f.position.x=s*TB/4;g.add(f);const p=new T.Mesh(new T.BoxGeometry(TB/2-.02,TH-.1,.1),mat('#6b4128',{roughness:.45}));p.position.y=TH/2-.03;f.add(p);for(const y of[.85,2.35]){const q=new T.Mesh(new T.BoxGeometry(TB/2-.42,y<1?1.05:1.5,.14),mat('#7d4f32',{roughness:.45}));q.position.y=y;f.add(q)}for(const z of[-.12,.12]){const k=new T.Mesh(new T.SphereGeometry(.07,14,10),gold);k.position.set(-s*(TB/4-.16),1.5,z);f.add(k)}return f});
    const lamp=m(new T.SphereGeometry(.1,14,10),new T.MeshBasicMaterial({color:'#ff4d4d'}),0,TH+.24,(t.q==='x'?t.x>0:t.z>0)?-.42:.42);
    // Schild über der Tür, auf der Seite, von der man kommt
    const vz=(t.q==='x'?t.x>0:t.z>0)?-1:1,schild=(z,dreh,gross,klein,f)=>{const o=m(new T.PlaneGeometry(3,.72),new T.MeshBasicMaterial({map:tex(leinwand(1000,240,(x,b,h)=>{x.fillStyle=f;x.fillRect(0,0,b,h);x.strokeStyle='#d9b45e';x.lineWidth=10;x.strokeRect(10,10,b-20,h-20);x.textAlign='center';x.fillStyle='#fff';x.font='800 92px system-ui,sans-serif';x.fillText(gross,b/2,klein?112:152);x.font='500 62px system-ui,sans-serif';x.fillText(klein,b/2,192)}))}),0,TH+.72,z);o.rotation.y=dreh;o.castShadow=false};
    const ab=.36+(i===3?0:0);schild(vz*ab,vz>0?0:Math.PI,...TNAME[i],i===4?'#b35400':'#0c5f66');schild(-vz*ab,vz>0?Math.PI:0,i===3?'Saal 2':'Eingangshalle','','#3b3f4a');
    return{...t,auf:0,ziel:0,setz(z){this.ziel=z;lamp.material.color.set(z?'#4be07d':'#ff4d4d')},update(dt){if(this.auf===this.ziel)return;this.auf=Math.min(1,this.auf+dt*.8);const e=1-Math.pow(1-this.auf,3);fl.forEach((f,k)=>f.position.x=(k?1:-1)*(TB/4+e*TB/2*.985));fl.forEach(f=>f.scale.x=1)}}});
  function holzBoden(){const h=holz.clone();h.repeat.set(.8,.2);h.needsUpdate=true;return mat('#fff',{map:h,roughness:.45})}
  // Halle: zwei WiKi-Statuen, Bänke, Pflanzen
  const sockel=(x,z,r=.95)=>{add(new T.CylinderGeometry(r,r*1.08,.7,40),weiss,x,.35,z,0,true);add(new T.CylinderGeometry(r*1.06,r*1.06,.08,40),gold,x,.72,z);kreise.push({x,z,r:r+.15})};
  sockel(-4.7,-4.7);const kl=klotzWiki('#2aa198');kl.position.set(-4.7,.76,-4.7);kl.rotation.y=.6;kl.scale.setScalar(1.15);scene.add(kl);
  sockel(4.7,-4.7);const gl=figur({haut:'#2aa198'});gl.g.position.set(4.7,.76,-4.7);gl.g.rotation.y=-.6;gl.g.scale.setScalar(1.15);gl.g.traverse(o=>{if(o.material&&o.material.bumpMap){o.material.bumpMap=null;o.material.roughness=.12}});scene.add(gl.g);
  for(const[x,t]of[[-4.7,'Pixel-WiKi: aus Quadraten'],[4.7,'Vektor-WiKi: aus glatten Formen']]){const s=add(new T.PlaneGeometry(1.5,.36),new T.MeshBasicMaterial({map:tex(leinwand(600,144,(c,b,h)=>{c.fillStyle='#22303a';c.fillRect(0,0,b,h);c.fillStyle='#fff';c.textAlign='center';c.font='700 38px system-ui,sans-serif';const[a,d]=t.split(': ');c.fillText(a,b/2,60);c.font='400 34px system-ui,sans-serif';c.fillText(d,b/2,108)}))}),x-Math.sign(x)*.6,.38,-3.82,x<0?.6:-.6)}
  const bank=(x,z,ry)=>{const c=Math.cos(ry),s=Math.sin(ry);add(new T.BoxGeometry(2.2,.16,.7),mat('#7b2f35',{roughness:.8}),x,.5,z,ry,true);for(const u of[-.85,.85])add(new T.BoxGeometry(.12,.42,.6),dunkel,x+u*c,.21,z-u*s,ry,true);for(const u of[-.6,.6])kreise.push({x:x+u*c,z:z-u*s,r:.62})};
  bank(-7.9,4.6,Math.PI/2);bank(-17.6,0,0);bank(17.6,0,0);bank(0,-16.6,Math.PI/2);
  const blatt=mat('#2f7d46',{roughness:.6,side:T.DoubleSide}),bg=new T.SphereGeometry(.5,10,8);bg.scale(.16,1,.04);bg.translate(0,.5,0);
  for(const[x,z]of[[-8.2,7.2],[-24.6,10.4],[-24.6,25.8],[-4.2,25.8],[8,8],[-8,-8],[8,-8],[-24.8,-6.2],[24.8,6.2],[-7.2,-22.8],[7.2,-10.4],[-6.2,-35.4],[6.2,-35.4]]){add(new T.CylinderGeometry(.42,.32,.62,24),mat('#d9d2c4'),x,.31,z,0,true);const im=new T.InstancedMesh(bg,blatt,22),o=new T.Object3D();for(let i=0;i<22;i++){o.position.set(x,.58,z);o.rotation.set(.25+(i%3)*.26,i*2.4,0,'YXZ');o.scale.setScalar(1.05+(i%4)*.18);o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.castShadow=true;scene.add(im);kreise.push({x,z,r:.55})}
  // Museumsshop: Theke, Markise, Hüte
  {const g=new T.Group();g.position.set(7.35,0,5);g.rotation.y=-Math.PI/2;scene.add(g);const m=(geo,ma,x,y,z)=>{const o=new T.Mesh(geo,ma);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
    m(new T.BoxGeometry(3,.95,.6),mat('#0b6b72',{roughness:.5}),0,.475,0);m(new T.BoxGeometry(3.2,.08,.8),mat('#7d4f32',{roughness:.4}),0,.99,0);for(const s of[-1,1])m(new T.CylinderGeometry(.045,.045,2.9,14),gold,s*1.5,1.45,-.25);
    m(new T.BoxGeometry(3,2.3,.1),mat('#6b4128'),0,1.15,-1.2);for(const y of[1.25,1.9])m(new T.BoxGeometry(2.9,.06,.4),mat('#7d4f32'),0,y,-1);
    const st=tex(leinwand(512,64,(x)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#fff':'#f5912f';x.fillRect(i*32,0,32,64)}}));const ma=m(new T.BoxGeometry(3.4,.06,1.7),mat('#fff',{map:st}),0,2.92,-.35);ma.rotation.x=.2;m(new T.BoxGeometry(3.4,.24,.03),mat('#fff',{map:st}),0,2.66,.49);
    const sch=m(new T.PlaneGeometry(2.7,.56),new T.MeshBasicMaterial({map:tex(leinwand(900,188,(x,b,h)=>{x.fillStyle='#10303a';x.fillRect(0,0,b,h);x.strokeStyle='#d9b45e';x.lineWidth=8;x.strokeRect(8,8,b-16,h-16);x.fillStyle='#ffd45c';x.textAlign='center';x.font='800 96px system-ui,sans-serif';x.fillText('Museumsshop',b/2,126)}))}),0,3.36,.35);sch.castShadow=false;
    const kr=kroneBau(.24,.26);kr.position.set(-1,1.42,-.95);g.add(kr);const ze=m(new T.ConeGeometry(.2,.46,28),mat('#ff4f8b'),-.3,1.5,-.95);ze.castShadow=false;const ze2=m(new T.ConeGeometry(.2,.46,28),mat('#36c5d8'),.25,1.5,-.95);ze2.castShadow=false;const sb=schnurrbart(1.6);sb.position.set(.95,1.42,-.78);g.add(sb);
    m(new T.CylinderGeometry(.2,.2,.34,28),mat('#26222b'),-.7,2.1,-.95);m(new T.CylinderGeometry(.33,.33,.03,28),mat('#26222b'),-.7,1.95,-.95);m(new T.SphereGeometry(.25,24,14,0,6.3,0,1.6),mat('#d62f3c'),.1,1.94,-.95);const fl=fliegeBau(1.9,mat('#e0218a'));fl.position.set(.95,2.08,-.85);g.add(fl);
    m(new T.BoxGeometry(.5,.28,.36),dunkel,.9,1.17,0);const di=m(new T.PlaneGeometry(.38,.14),new T.MeshBasicMaterial({color:'#8ff0c0'}),.9,1.22,.185);di.castShadow=false;
    for(const z of[-1.1,-.4,.4,1.1])kreise.push({x:7.3,z:5+z,r:.75})}
  // Teppich mit Kompassstern
  const tp=add(new T.CircleGeometry(3.1,64),mat('#fff',{map:tex(leinwand(1024,1024,x=>{x.fillStyle='#0c5f66';x.fillRect(0,0,1024,1024);x.translate(512,512);x.strokeStyle='#d9b45e';for(const[r,w]of[[480,14],[440,5]]){x.lineWidth=w;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}for(let i=0;i<16;i++){x.rotate(Math.PI/8);const l=i%2?250:i%4===1?380:380;x.fillStyle='#d9b45e';x.beginPath();x.moveTo(0,-l);x.lineTo(46,-70);x.lineTo(0,0);x.fill();x.fillStyle='#f3e2b0';x.beginPath();x.moveTo(0,-l);x.lineTo(-46,-70);x.lineTo(0,0);x.fill()}x.fillStyle='#0c5f66';x.beginPath();x.arc(0,0,64,0,7);x.fill()})),roughness:.95}),0,.012,0);tp.rotation.x=-Math.PI/2;
  // Infotafeln
  const tafeln=TAFEL.map(([s,x,z],i)=>{const n=N[s],ry=blick(n),g=new T.Group();g.position.set(x+n[0]*.04,0,z+n[1]*.04);g.rotation.y=ry;scene.add(g);const c=leinwand(600,800,(q,b,h)=>{q.fillStyle='#fdfaf2';q.fillRect(0,0,b,h);q.fillStyle='#0c5f66';q.fillRect(0,0,b,190);q.fillStyle='#fff';q.textAlign='center';q.font='800 120px system-ui';q.fillText('i',b/2,140);q.fillStyle='#22303a';q.font='700 56px system-ui,sans-serif';umbruch(q,SAELE[i].tafel.titel,540).forEach((w,k)=>q.fillText(w,b/2,275+k*64));
      q.fillStyle='#7a3fb5';for(let a=0;a<6;a++)for(let e=0;e<6;e++)if(Math.hypot(a-2.5,e-2.5)<3)q.fillRect(70+a*34,480+e*34,32,32);q.fillStyle='#0b7a80';q.beginPath();q.arc(430,582,102,0,7);q.fill();q.fillStyle='#22303a';q.font='600 40px system-ui';q.fillText('Pixel',172,755);q.fillText('Vektor',430,755)});
    const r=new T.Mesh(new T.BoxGeometry(1.66,2.16,.07),dunkel);r.position.y=1.95;const f=new T.Mesh(new T.PlaneGeometry(1.5,2),new T.MeshBasicMaterial({map:tex(c),color:'#f0f0f0'}));f.position.set(0,1.95,.045);g.add(r,f);return{x,z,n,saal:i}});
  // Bilder
  const bilder=[];
  SAELE.forEach((s,si)=>s.bilder.forEach((_,pi)=>{const id=ordnung[si][pi],d=B[id],[w,x,z]=PLATZ[si][pi],n=N[w],ry=blick(n),a=d.w/d.h;let bw=3.3,bh=bw/a;if(bh>2.5){bh=2.5;bw=bh*a}const cy=2.25;
    const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);const m=(geo,ma,px,py,pz)=>{const o=new T.Mesh(geo,ma);o.position.set(px,py,pz);g.add(o);return o};
    m(new T.PlaneGeometry(6.4,5),scheinM,0,cy+.25,.015);
    const loch=.09,sh=new T.Shape(),R=.17+loch;sh.moveTo(-bw/2-R,-bh/2-R);sh.lineTo(bw/2+R,-bh/2-R);sh.lineTo(bw/2+R,bh/2+R);sh.lineTo(-bw/2-R,bh/2+R);sh.closePath();const lo=new T.Path();lo.moveTo(-bw/2-loch,-bh/2-loch);lo.lineTo(-bw/2-loch,bh/2+loch);lo.lineTo(bw/2+loch,bh/2+loch);lo.lineTo(bw/2+loch,-bh/2-loch);lo.closePath();sh.holes.push(lo);
    m(new T.ExtrudeGeometry(sh,{depth:.05,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),gold,0,cy,.03);m(new T.PlaneGeometry(bw+loch*2,bh+loch*2),mat('#f8f4ea'),0,cy,.04);
    const bm=new T.MeshBasicMaterial({color:'#8a8a8a',toneMapped:false});m(new T.PlaneGeometry(bw,bh),bm,0,cy,.05);
    const im=new Image();im.onload=()=>{const p=d.art==='p',k=p?1:Math.min(1400/d.w,1400/d.h),c=leinwand(Math.round(d.w*k),Math.round(d.h*k),(q,b,h)=>q.drawImage(im,0,0,b,h));const t=tex(c);if(p)t.magFilter=T.NearestFilter;bm.map=t;bm.color.set('#fff');bm.needsUpdate=true;bilder.geladen=(bilder.geladen||0)+1};
    im.src=d.art==='p'?d.src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(d.svg.replace('<svg ',`<svg width="${d.w*4}" height="${d.h*4}" `));
    // Lampe über dem Bild
    const l=m(new T.CylinderGeometry(.05,.05,1.1,12),gold,0,cy+bh/2+.5,.34);l.rotation.z=Math.PI/2;for(const u of[-.35,.35]){const st=m(new T.CylinderGeometry(.015,.015,.36,6),gold,u,cy+bh/2+.48,.17);st.rotation.x=Math.PI/2}
    const titel=si===3&&pi?`Bergsee, Nummer ${pi}`:BILDER[id].t;const sm=new T.MeshBasicMaterial({map:tex(schildBild(titel,''))});m(new T.PlaneGeometry(.8,.5),sm,bw/2+.85,1.5,.03);m(new T.BoxGeometry(.86,.56,.03),dunkel,bw/2+.85,1.5,.012);
    const o={id,titel,saal:si,platz:pi,x,z,n,ry,cy,bw,bh,art:d.art,fertig:false,sperre:null,setz(){this.fertig=true;sm.map=tex(schildBild(titel,d.art));sm.needsUpdate=true}};bilder.push(o)}));
  // Lernraum: Tafeln an Wänden und frei hängend, Leseecke, Mobile
  const lern=[],haenger=[];
  {const mk=(i,x,z,n)=>{const ry=blick(n),g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);const bw=3.2,bh=bw*800/1120,cy=2.05,m=new T.MeshBasicMaterial({map:tex(tafelBild(i)),toneMapped:false}),f=new T.Mesh(new T.PlaneGeometry(bw,bh),m);f.position.set(0,cy,.07);g.add(f);lern.push({i,x,z,n,ry,cy,bw,bh,m,t:STATIONEN[i].t});return g};
    const holzR=mat('#8a5a34',{roughness:.5}),wand=(i,s,x,z)=>{const g=mk(i,x,z,N[s]),r=new T.Mesh(new T.BoxGeometry(3.42,2.51,.06),holzR);r.position.set(0,2.05,.032);g.add(r);const sc_=new T.Mesh(new T.PlaneGeometry(6,4.6),scheinM);sc_.position.set(0,2.4,.012);g.add(sc_)};
    // Rundgang ab der Tür: Tafel 1 bis 10 der Reihe nach an den Wänden, die Mitte bleibt frei
    [13.9,18.3,22.7].forEach((z,i)=>wand(i,'o',-3.4,z));[-7.2,-12,-16.8,-21.6].forEach((x,i)=>wand(3+i,'s',x,26.6));[22.7,18.3,13.9].forEach((z,i)=>wand(7+i,'w',-25.4,z));
    bereit.then(()=>{lern.forEach(q=>{q.m.map.dispose();q.m.map=tex(tafelBild(q.i));q.m.needsUpdate=true});lern.fertig=true});
    // Leseecke mit Regal (Lexikon), Teppich und Sitzsäcken
    const rx=-15.4,rz=9.6,lx=-14.9;add(new T.BoxGeometry(2.7,2.5,.06),holzR,rx,1.25,rz+.05,0,true);for(const u of[-1.35,1.35])add(new T.BoxGeometry(.07,2.5,.42),holzR,rx+u,1.25,rz+.23,0,true);for(let k=0;k<5;k++)add(new T.BoxGeometry(2.7,.06,.42),holzR,rx,.05+k*.6,rz+.23);
    const bf=['#c0392b','#0b7a80','#f5b52f','#7a3fb5','#3f9b4a','#2468c9','#e8577e','#f5912f'],bu=new T.InstancedMesh(new T.BoxGeometry(1,1,1),mat('#fff',{roughness:.7}),84),o=new T.Object3D(),fc=new T.Color();let k=0;for(let r=0;r<4;r++){let u=-1.24;while(u<1.16&&k<84){const b=.07+((k*37)%7)*.012,hh=.36+((k*53)%9)*.018;o.position.set(rx+u+b/2,.08+r*.6+hh/2,rz+.24);o.rotation.z=(k%11===7)?.12:0;o.scale.set(b,hh,.27);o.updateMatrix();bu.setMatrixAt(k,o.matrix);bu.setColorAt(k,fc.set(bf[(k*5+r)%8]));u+=b+.012;k++}}bu.count=k;scene.add(bu);for(const u of[-.9,0,.9])kreise.push({x:rx+u,z:rz+.1,r:.5});
    const sch=add(new T.PlaneGeometry(1.7,.4),new T.MeshBasicMaterial({map:tex(leinwand(680,160,(x,b,h)=>{x.fillStyle='#b35400';x.fillRect(0,0,b,h);x.fillStyle='#fff';x.textAlign='center';x.font='800 84px system-ui,sans-serif';x.fillText('Lexikon',b/2,110)}))}),rx,2.78,rz+.1);sch.receiveShadow=false;
    const te=add(new T.CircleGeometry(2,56),mat('#fff',{roughness:.95,map:tex(leinwand(512,512,x=>{['#0b6b72','#fdf3dc','#f5912f','#fdf3dc','#0b6b72'].forEach((f,i)=>{x.fillStyle=f;x.beginPath();x.arc(256,256,256-i*48,0,7);x.fill()})}))}),lx,.012,12.6);te.rotation.x=-Math.PI/2;
    for(const[x,z,f]of[[lx-1.3,12.3,'#e8577e'],[lx,13.6,'#2aa198'],[lx+1.3,12.3,'#f5b52f']]){const s=add(new T.SphereGeometry(.62,28,20),mat(f,{roughness:.95}),x,.36,z,0,true);s.scale.y=.62;const l=add(new T.SphereGeometry(.42,24,16),mat(f,{roughness:.95}),x+(x-lx)*.28,.68,z+(z>13?.3:0),0,true);l.scale.set(1,.9,1);kreise.push({x,z,r:.55})}
    // Mobile: Pixel-Herz und Vektor-Herz
    const mo=new T.Group();mo.position.set(lx,3.5,12.6);scene.add(mo);const st=new T.Mesh(new T.CylinderGeometry(.018,.018,2.2,8),gold);st.rotation.z=Math.PI/2;st.position.y=.75;mo.add(st);const se=new T.Mesh(new T.CylinderGeometry(.01,.01,1.2,6),dunkel);se.position.y=1.32;mo.add(se);
    const H=['0110110','1111111','1111111','0111110','0011100','0001000'],wu=new T.InstancedMesh(new T.BoxGeometry(.125,.125,.125),mat('#d62f3c',{roughness:.4}),30);let c=0;H.forEach((z,j)=>[...z].forEach((q,i)=>{if(q==='1'){o.rotation.set(0,0,0);o.scale.set(1,1,1);o.position.set((i-3)*.132,(2.5-j)*.132,0);o.updateMatrix();wu.setMatrixAt(c++,o.matrix)}}));wu.count=c;const ha=new T.Group();ha.add(wu);ha.position.x=-1.05;
    const s=new T.Shape();s.moveTo(0,-.42);s.bezierCurveTo(-.5,-.08,-.5,.38,-.22,.4);s.bezierCurveTo(-.08,.4,0,.3,0,.2);s.bezierCurveTo(0,.3,.08,.4,.22,.4);s.bezierCurveTo(.5,.38,.5,-.08,0,-.42);const vg=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:6,curveSegments:28});vg.center();const hb=new T.Group();hb.add(new T.Mesh(vg,mat('#d62f3c',{roughness:.25})));hb.position.x=1.05;
    for(const q of[ha,hb]){const f=new T.Mesh(new T.CylinderGeometry(.008,.008,.4,6),dunkel);f.position.y=.56;q.add(f);mo.add(q)}lern.mobile=[mo,ha,hb];lern.lexikon={x:rx,z:rz+.9}}
  // Absperrung
  function sperre(b){const g=new T.Group();g.position.set(b.x,0,b.z);g.rotation.y=b.ry;scene.add(g);const R=3,samt=mat('#a11d2c',{roughness:.8}),ps=[];for(let i=0;i<=5;i++){const a=-Math.PI/2+.08+i*(Math.PI-.16)/5,p=new T.Vector3(Math.sin(a)*R,0,Math.cos(a)*R);ps.push(p);for(const[r0,r1,h,y]of[[.04,.04,1,.5],[.2,.22,.05,.03]]){const q=new T.Mesh(new T.CylinderGeometry(r0,r1,h,16),gold);q.position.set(p.x,y,p.z);q.castShadow=true;g.add(q)}const k=new T.Mesh(new T.SphereGeometry(.075,14,10),gold);k.position.set(p.x,1.04,p.z);g.add(k)}
    for(let i=0;i<5;i++){const a=ps[i].clone().setY(.94),c=ps[i+1].clone().setY(.94),m=a.clone().lerp(c,.5).setY(.62);const s=new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(a,m,c),14,.035,8),samt);s.castShadow=true;g.add(s)}
    const kr={x:b.x,z:b.z,r:3.1};kreise.push(kr);let t=-1;return{weg(sofort){kreise.splice(kreise.indexOf(kr),1);t=sofort?9:0},update(dt){if(t<0||!g.visible)return;t+=dt;g.position.y=-t*1.1;if(t>1.2)g.visible=false}}}
  return{tueren,bilder,lern,haenger,tafeln,kreise,sperre,statue:gl,klotz:kl,stat}}
/* Begehbar? Vereinigung der Räume und der offenen Türdurchgänge */
export function begehbar(x,z,r,tueren){if(RAUM.some(q=>x>q.x0+r&&x<q.x1-r&&z>q.z0+r&&z<q.z1-r))return true;return TUER.some((t,i)=>{if(tueren&&tueren[i].auf<.55)return false;const u=t.q==='x'?z-t.z:x-t.x,v=t.q==='x'?x-t.x:z-t.z;return Math.abs(u)<TB/2-Math.min(r,.5)&&Math.abs(v)<.3+r+.05})}
export const raumVon=(x,z)=>{let b=0,d=1e9;RAUM.forEach((q,i)=>{const e=Math.max(q.x0-x,x-q.x1,q.z0-z,z-q.z1,0);if(e<d){d=e;b=i}});return b};
