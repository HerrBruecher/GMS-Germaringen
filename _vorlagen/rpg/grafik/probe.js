import {sprite} from './kern.js';import * as F from './figuren.js';
window.probe=()=>{const L=[];const p=(n,g,o)=>{try{const s=sprite(g,{name:n,...o});L.push([n,s])}catch(e){console.error(n+' '+e.message)}};
 for(const r of['u','s','h'])for(const ph of[0,.25,.5,.75])p('wiki',F.wiki({richt:r,ph,art:'lauf'}));p('autsch',F.wiki({art:'autsch'}));for(const q of[1,2,3])p('ruest'+q,F.wiki({ruestung:q,schuhe:q%3}));p('r3h',F.wiki({ruestung:3,schuhe:2,richt:'s'}));
 for(const m in F.MONSTER)if(m!=='wurmteil')for(const ph of[.1,.6])p(m,F.MONSTER[m](ph,{}));p('igelr',F.MONSTER.igel(.2,{rollt:1}));p('igell',F.MONSTER.igel(0,{lauert:1}));p('pfl',F.MONSTER.pflanze(0,{auf:1}));p('wolz',F.MONSTER.wolke(0,{zorn:1}));p('krs',F.MONSTER.kroete(0,{sprung:1}));for(const i of[0,1,2])p('wt',F.MONSTER.wurmteil(0,{i}));
 for(const t in F.TIER){p(t,F.TIER[t](.1,{}));p(t,F.TIER[t](.4,{lauf:1}));p(t,F.TIER[t](0,{angriff:1,hoch:.25}))}
 ['#d98cb3','#c98b4a','#3aa0c8','#6b8e23'].forEach((c,i)=>p('npc',F.bewohner(c,i,0)));
 for(const ph of[0,.12,.25])p('mz',F.DING.muenze(ph));p('hz',F.DING.herz());p('tk',F.DING.token());p('pz',F.DING.portal(0,{}));p('po',F.DING.portal(0,{offen:1}));
 for(const[a,f,l]of[['s','#b07a3c',26],['s','#8ff0e2',33],['a','#c8d2dc',21],['a','#ffd23f',25],['p','#c8d2dc',46]])p('w',F.waffe(a,f,l),{feld:[1,3,1,1]});
 const B=1500;let x=4,y=4,z=0;const c=document.createElement('canvas');c.width=B;c.height=1100;const k=c.getContext('2d');k.fillStyle='#5a7a4a';k.fillRect(0,0,B,1100);
 for(const[n,s]of L){if(x+s.w+6>B){x=4;y+=z+6;z=0}const t=document.createElement('canvas');t.width=s.w;t.height=s.h;const im=new ImageData(s.F.slice(),s.w,s.h);
  for(let i=0;i<s.w*s.h;i++){if(!s.F[i*4+3])continue;const nx=s.N[i*4]/127.5-1,nz=s.N[i*4+1]/127.5-1,g=s.N[i*4+2]/255,ny=Math.sqrt(Math.max(0,1-nx*nx-nz*nz));const l=Math.min(1.5,.42+.95*Math.max(0,-.5*nx+.65*ny+.57*nz))*(1-g)+1.15*g;for(let q=0;q<3;q++)im.data[i*4+q]=Math.min(255,s.F[i*4+q]*l)}
  t.getContext('2d').putImageData(im,0,0);k.drawImage(t,x,y);x+=s.w+6;z=Math.max(z,s.h)}
 document.body.append(c);return[L.length,y+z]};window.fertig=1;
