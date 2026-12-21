/* Zeichen-Bausteine: Bühne immer 1280 × 720 */
document.getElementById('defs').innerHTML=Object.entries(WB).map(([n,[w,h,u]])=>`<symbol id="w_${n}" viewBox="0 0 ${w} ${h}"><image href="${u}" width="${w}" height="${h}"/></symbol>`).join('');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const T=(x,y,t,g=40,f='#fff',a='middle',o='')=>`<text x="${x}" y="${y}" font-size="${g}" fill="${f}" text-anchor="${a}" font-family="system-ui,Segoe UI,sans-serif" font-weight="700" ${o}>${esc(t)}</text>`;
const K=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const G=(x,y,k,s,o='')=>`<g transform="translate(${x} ${y}) scale(${k})" ${o}>${s}</g>`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const wi=(n,x,y,h=200,o='')=>{ const [w,hh]=WB[n],b=h*w/hh; return `<use href="#w_${n}" x="${x-b/2}" y="${y-h}" width="${b}" height="${h}" ${o}/>`; };   // x = Mitte, y = Boden
const griff=(x,y,w,h,f='#fff')=>R(x,y,w,h,'none',`stroke="${f}" stroke-width="4" stroke-dasharray="14 9"`)+[[0,0],[.5,0],[1,0],[0,.5],[1,.5],[0,1],[.5,1],[1,1]].map(([a,b])=>K(x+a*w,y+b*h,9,'#fff','stroke="#555" stroke-width="3"')).join('');
const schluessel=(f='#FFC61A')=>`<circle cx="0" cy="0" r="52" fill="none" stroke="${f}" stroke-width="26"/>${R(48,-13,150,26,f)}${R(140,10,22,40,f)}${R(176,10,22,52,f)}`;
const lampe=(x,y,an)=>K(x,y,17,an?'#5fdc8a':'#3a2a48',`stroke="${an?'#d6ffe4':'#6f5786'}" stroke-width="5"`);
const tuer=(x,y,auf,n=0,ges=3,text='')=>R(x-12,y-12,204,344,'#5a3d74')+R(x,y,180,332,auf?'#ffe9a8':'#8a4a2a')+(auf?P(`M${x} ${y}L${x-70} ${y+26}V${y+350}L${x} ${y+332}z`,'#a85d38'):R(x+18,y+22,144,130,'#733a20')+R(x+18,y+176,144,130,'#733a20')+K(x+154,y+170,11,'#FFC61A'))+Array.from({length:ges},(_,i)=>lampe(x+90+(i-(ges-1)/2)*50,y-44,i<n)).join('')+(text?T(x+90,y-80,text,32,'#FFC61A'):'');
const kiste=(x,y,s,f='#b87a3d')=>R(x,y,s,s,f,`stroke="#6b4226" stroke-width="8"`)+P(`M${x} ${y}l${s} ${s}M${x+s} ${y}l${-s} ${s}`,'none','stroke="#6b4226" stroke-width="8"');
const geist=(x,y,k,op=1)=>G(x,y,k,P('M-65 95V-15Q-65-95 0-95T65-15V95L43 75L22 95L0 75L-22 95L-43 75Z','#f4f1ff','stroke="#b9b1dd" stroke-width="5"')+R(-34,-38,22,28,'#1d1128')+R(12,-38,22,28,'#1d1128')+R(-14,8,28,18,'#1d1128'),`opacity="${op}"`);
/* Graf Glitch: ein Bildschirm mit Umhang */
const glitch=(x,y,k=1,t=0,nett=0)=>{ const z=Math.sin(t*9)>.86&&!nett?9:0; return G(x,y,k,P('M-120 0L-70-170H70L120 0L70-18L35 0L0-18L-35 0L-70-18Z',nett?'#2f7d6a':'#5b1f7a')+P('M-70-170L-104-206L-40-186L0-160L40-186L104-206L70-170Z',nett?'#46a890':'#8c36b8')+R(-90+z,-330,180,140,'#d9dbe6','rx="14"')+R(-76+z,-316,152,108,nett?'#123c33':'#14101f')+(nett?R(-46,-290,20,30,'#7dffc4')+R(26,-290,20,30,'#7dffc4')+P('M-34-244Q0-214 34-244','none','stroke="#7dffc4" stroke-width="9"'):P(`M${-56+z}-296l40 20v14l-40-8z`,'#ff4d6d')+P(`M${56+z}-296l-40 20v14l40-8z`,'#ff4d6d')+P(`M${-46+z}-232l15-13 15 13 15-13 15 13 15-13 17 13`,'none','stroke="#ff4d6d" stroke-width="7"')+R(-76-z,-262,60,5,'#39ff14')+R(20+z,-222,56,5,'#00e5ff'))+R(-62,-352,124,24,'#2a1538')+R(-40,-412,80,64,'#2a1538')+R(-40,-364,80,11,nett?'#FFC61A':'#ff4d6d')); };
const boden=(f='#3a2850',g='#2a1b3c')=>R(0,560,1280,160,f)+R(0,560,1280,9,g);
const folieR=(x,y,w,h,f,i,o='')=>R(x+8,y+8,w,h,'#0006')+R(x,y,w,h,f,`stroke="#fff" stroke-width="5" ${o}`)+i;
const mix=(a,b,u)=>a+(b-a)*u, kl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), we=u=>{u=kl(u);return u*u*(3-2*u)};
const blase=(x,y,w,t,s=1)=>{ const L=[]; let z=''; for(const q of t.split(' ')){ if((z+q).length*19>w-40&&z){L.push(z.trim());z='';} z+=q+' '; } L.push(z.trim()); const h=L.length*42+32; return R(x,y,w,h,'#fff','rx="20"')+P(`M${x+w/2-20*s} ${y+h-2}l${-30*s} 42l${62*s}-42z`,'#fff')+L.map((l,i)=>T(x+w/2,y+48+i*42,l,33,'#1d1128')).join(''); };
