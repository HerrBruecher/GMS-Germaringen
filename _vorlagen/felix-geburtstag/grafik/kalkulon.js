/* Lord Kalkulon in Feierlaune: Taschenrechner mit Umhang, Krone und Leuchtgrinsen */
import {T,M,G,an,kugel,kegel,zyl,kiste,kapsel,rohr} from './kern.js';
export function kalkulon(){const g=G(),D=M('#4a4f63',{c2:'#3a3e50',c3:'#15132a',glanz:.4,ns:6}),R=M('#2a2c3c',{c3:'#0d0b1c',glanz:.3}),Go=M('#ffd23f',{c2:'#ffe680',c3:'#a85a00',glanz:1,glow:.15}),L=M('#7dff9a',{glow:1,c2:'#c8ffd6'}),U=M('#b3173f',{c2:'#8b1033',c3:'#2a0620',ns:3});
  g.add(an(kiste(.86,1.02,.44,D),0,.78,0),an(kiste(.72,.84,.03,R),0,.78,.225));
  for(let y=0;y<4;y++)for(let x=0;x<4;x++)g.add(an(kiste(.13,.11,.06,x===3?Go:M('#dfe6f5',{c3:'#6a7090'})),-.25+x*.167,1.06-y*.165,.25));
  g.add(an(kiste(.8,.62,.5,D),0,1.68,.02),an(kiste(.66,.46,.03,M('#0c1a14',{glanz:.8})),0,1.68,.275),an(zyl(.12,.14,.12,R),0,1.27,0));
  for(const s of[-1,1])g.add(rohr([[s*.09,1.74,.3],[s*.16,1.8,.3],[s*.23,1.74,.3]],.026,L,10));g.add(rohr([[-.22,1.6,.3],[-.1,1.53,.3],[.1,1.53,.3],[.22,1.6,.3]],.028,L,14));
  for(let i=0;i<7;i++){const x=-.36+i*.12;g.add(an(kegel(.06,.2+.08*(i%2),Go,4),x,2.0,.2),an(kegel(.06,.2,Go,4),x,2.0,-.18))}g.add(an(kiste(.84,.07,.54,Go),0,2.0,.02),an(kugel(.06,M('#ff4d5e',{glow:.6})),0,2.02,.3));
  const p=[];for(let i=0;i<=8;i++){const t=i/8;p.push(new T.Vector2(.5+t*.34,1.34-t*1.26))}g.add(an(new T.Mesh(new T.LatheGeometry(p,18,Math.PI*.62,Math.PI*.76*1.0),U),0,0,.02,0,Math.PI*.0));
  for(const s of[-1,1]){g.add(an(kugel(.2,R),s*.52,1.22,0,0,0,0,[1,.75,1]),an(kiste(.24,.2,.36,R),s*.22,.1,.06));const a=G(kapsel(.09,.42,D),an(kugel(.15,R),0,-.52,0),...[-1,0,1].map(i=>an(kapsel(.036,.1,D),i*.075,-.62,.03)));an(a,s*.56,1.18,0,0,0,s*.35);a.name='arm'+(s<0?'L':'R');g.add(a)}
  return g}
