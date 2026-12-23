/* Rendert alle Sprites und packt sie in einen Atlas (Farbe + Normalen). Aufruf durch bauen.py */
import {sprite} from './kern.js'; import * as F from './figuren.js'; import * as L from './landschaft.js';
window.atlas=(NPC,WAFFEN)=>{const S=[],p=(n,g,o={})=>S.push([n,sprite(g,{name:n,...o})]);
  for(const r of['u','s','h']){for(let i=0;i<6;i++)p('w_l'+r,F.wiki({richt:r,ph:i/6,art:'lauf'}));for(let i=0;i<4;i++)p('w_s'+r,F.wiki({richt:r,ph:i/4,art:'steh'}));if(r!=='h')p('w_z'+r,F.wiki({richt:r,ph:0,zu:1}));p('w_a'+r,F.wiki({richt:r,art:'autsch'}));
    for(const q of[1,2,3]){for(let i=0;i<6;i++)p(`r${q}_l${r}`,F.wiki({richt:r,ph:i/6,art:'lauf',ruestung:q}),{halt:1});for(let i=0;i<4;i++)p(`r${q}_s${r}`,F.wiki({richt:r,ph:i/4,ruestung:q}),{halt:1})}
    for(const q of[1,2]){for(let i=0;i<6;i++)p(`f${q}_l${r}`,F.wiki({richt:r,ph:i/6,art:'lauf',schuhe:q}),{halt:1});p(`f${q}_s${r}`,F.wiki({richt:r,ph:0,schuhe:q}),{halt:1})}}
  for(const m in F.MONSTER){if(m==='wurmteil'){for(let i=0;i<3;i++)p(m,F.MONSTER[m](0,{i}));continue}for(let i=0;i<8;i++)p(m,F.MONSTER[m](i/8,{}),{feld:[1.1,1.1,1.6,.8]})}
  for(let i=0;i<8;i++)p('igel_rollt',F.MONSTER.igel(i/8,{rollt:1}));p('igel_lauert',F.MONSTER.igel(0,{lauert:1}));for(let i=0;i<4;i++)p('pflanze_auf',F.MONSTER.pflanze(i/4,{auf:1}));for(let i=0;i<4;i++)p('wolke_zorn',F.MONSTER.wolke(i/4,{zorn:1}));for(const j of[.4,1])p('kroete_sprung',F.MONSTER.kroete(0,{sprung:j}));
  for(const t in F.TIER){for(let i=0;i<6;i++)p(t+'_l',F.TIER[t](i/6,{lauf:1}));for(let i=0;i<4;i++)p(t,F.TIER[t](i/4,{}));if(t==='nilpferd')for(const h of[.2,.35,.1,0])p(t+'_a',F.TIER[t](0,{hoch:h}));else p(t+'_a',F.TIER[t](0,{angriff:1}))}
  NPC.forEach((c,i)=>{for(let k=0;k<4;k++)p('npc'+i,F.bewohner(c,i,k/4))});
  for(let i=0;i<8;i++)p('muenze',F.DING.muenze(i/16));p('herz',F.DING.herz());p('token',F.DING.token());p('portal_zu',F.DING.portal(0,{}));p('portal_auf',F.DING.portal(0,{offen:1}));
  for(const[n,a,f,l]of WAFFEN)p(n,F.waffe(a,f,l),{feld:[1,3,1,1]});
  for(const h in L.HIND)for(let v=0;v<4;v++)p('h_'+h,L.HIND[h](v));for(const h in L.DEKO)for(let v=0;v<6;v++)p('d_'+h,L.DEKO[h](v),{ohneKontur:h==='saeule'});
  for(const q of[1,2,3])p('i_ruest'+q,(()=>{const g=F.wiki({ruestung:q});return g})(),{halt:1});for(const q of[1,2])p('i_schuh'+q,F.wiki({schuhe:q}),{halt:1});
  p('ball',F.kugelLicht());p('pfeil',F.pfeil(),{feld:[1,1,1,1]});
  S.push(['weiss',{w:4,h:4,ax:2,ay:2,F:new Uint8ClampedArray(64).fill(255),N:new Uint8ClampedArray(64).map((_,i)=>[128,128,255,255][i%4])}]);
  // packen: nach Höhe sortiert in Zeilen
  const B=2048,o=S.map((s,i)=>i).sort((a,b)=>S[b][1].h-S[a][1].h);let x=1,y=1,z=0;const J={},pos=[];for(const i of o){const s=S[i][1];if(x+s.w+1>B){x=1;y+=z+1;z=0}pos[i]=[x,y];x+=s.w+1;z=Math.max(z,s.h)}const H=y+z+1;
  const mk=k=>{const c=document.createElement('canvas');c.width=B;c.height=H;const q=c.getContext('2d');S.forEach(([n,s],i)=>q.putImageData(new ImageData(s[k],s.w,s.h),...pos[i]));return c.toDataURL('image/png')};
  S.forEach(([n,s],i)=>(J[n]??=[]).push([...pos[i],s.w,s.h,s.ax,s.ay]));return{B,H,J,f:mk('F'),n:mk('N')}};
