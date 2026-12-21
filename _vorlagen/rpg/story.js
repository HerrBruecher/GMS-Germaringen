/* =====================================================================
   WiKi Quest – Manga-Zwischensequenzen
   ===================================================================== */
const SW=640, SH=360;

/* ---------- Figuren (Vektor, Manga-Stil mit dicker Kontur) ---------- */
function figurWiKi(c,x,y,s,pose,t,farbe){
  const F=farbe||{koerper:'#22b8a8',bauch:'#8ff0e2',kontur:'#0b4a44',fuss:'#178f83',antenne:'#ffd23f',rand:'#ff9f1c'};
  const bob=Math.sin(t*2.2+(x*0.01))*2.5*s; y+=bob;
  const r=40*s;
  c.save(); c.lineJoin='round'; c.lineCap='round';
  // Schatten
  c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(x,y+r+8*s-bob,r*.8,7*s,0,0,Math.PI*2); c.fill();
  // Füße
  c.fillStyle=F.fuss; c.strokeStyle='#111'; c.lineWidth=3*s;
  for(const sx of [-1,1]){ c.beginPath(); c.ellipse(x+sx*16*s,y+r-2*s,12*s,8*s,0,0,Math.PI*2); c.fill(); c.stroke(); }
  // Arme
  const arm=pose==='jubel'||pose==='umarmen'?-1:(pose==='wut'?0.3:0.8);
  for(const sx of [-1,1]){ c.save(); c.translate(x+sx*r*.92,y+4*s); c.rotate(sx*(arm+Math.sin(t*3)*0.08)); c.fillStyle=F.fuss; c.beginPath(); c.ellipse(sx*6*s,8*s,7*s,13*s,0,0,Math.PI*2); c.fill(); c.stroke(); c.restore(); }
  // Antenne
  c.strokeStyle='#111'; c.lineWidth=4*s; c.beginPath(); c.moveTo(x,y-r+2*s); c.quadraticCurveTo(x+6*s,y-r-14*s,x+2*s,y-r-24*s); c.stroke();
  const glimm=0.5+0.5*Math.sin(t*5);
  c.fillStyle=`rgba(255,210,63,${0.25+0.25*glimm})`; c.beginPath(); c.arc(x+2*s,y-r-28*s,14*s,0,Math.PI*2); c.fill();
  if(F.stern){ sternPfad(c,x+2*s,y-r-28*s,10*s,4.5*s); c.fillStyle=F.antenne; c.fill(); c.lineWidth=2.5*s; c.strokeStyle=F.rand; c.stroke(); }
  else { c.fillStyle=F.antenne; c.beginPath(); c.arc(x+2*s,y-r-28*s,7*s,0,Math.PI*2); c.fill(); c.lineWidth=3*s; c.strokeStyle=F.rand; c.stroke(); }
  // Körper
  c.fillStyle=F.koerper; c.strokeStyle='#111'; c.lineWidth=4*s;
  c.beginPath(); c.ellipse(x,y,r,r*.96,0,0,Math.PI*2); c.fill(); c.stroke();
  c.fillStyle=F.bauch; c.beginPath(); c.ellipse(x,y+r*.42,r*.56,r*.42,0,0,Math.PI*2); c.fill();
  c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x-r*.42,y-r*.45,r*.18,r*.1,-0.6,0,Math.PI*2); c.fill();
  // Gesicht
  const ay=y-r*.2, ax=15*s;
  if(pose==='hypno'){
    for(const sx of [-1,1]){ c.strokeStyle='#4a2d8a'; c.lineWidth=2.5*s; c.beginPath(); for(let a=0;a<12;a+=0.3){ const rr=a*0.9*s; const px=x+sx*ax+Math.cos(a+t*4)*rr, py=ay+Math.sin(a+t*4)*rr; a?c.lineTo(px,py):c.moveTo(px,py);} c.stroke(); }
    c.strokeStyle='#111'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-8*s,y+10*s); c.lineTo(x+8*s,y+10*s); c.stroke();
  } else if(pose==='froh'||pose==='jubel'||pose==='umarmen'){
    for(const sx of [-1,1]){ c.strokeStyle='#111'; c.lineWidth=4*s; c.beginPath(); c.arc(x+sx*ax,ay+4*s,7*s,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
    c.fillStyle='#7a2e3a'; c.beginPath(); c.moveTo(x-12*s,y+6*s); c.quadraticCurveTo(x,y+24*s,x+12*s,y+6*s); c.closePath(); c.fill();
    c.fillStyle='#ff6b8a'; c.beginPath(); c.ellipse(x,y+14*s,6*s,3*s,0,0,Math.PI*2); c.fill();
  } else {
    const gross=pose==='schreck';
    for(const sx of [-1,1]){
      c.fillStyle=gross?'#fff':'#111'; c.strokeStyle='#111'; c.lineWidth=2.5*s;
      rundRect(c,x+sx*ax-(gross?9:6)*s,ay-(gross?11:9)*s,(gross?18:12)*s,(gross?22:18)*s,4*s); c.fill(); c.stroke();
      if(gross){ c.fillStyle='#111'; c.beginPath(); c.arc(x+sx*ax,ay+2*s,3.5*s,0,Math.PI*2); c.fill(); }
      else { c.fillStyle='#fff'; c.fillRect(x+sx*ax-4*s,ay-7*s,4*s,4*s); c.fillRect(x+sx*ax+1*s,ay+2*s,2*s,2*s); }
      // Augenbrauen
      c.strokeStyle='#111'; c.lineWidth=3.5*s; c.beginPath();
      if(pose==='traurig'||pose==='angst'){ c.moveTo(x+sx*(ax-9*s),ay-14*s); c.lineTo(x+sx*(ax+7*s),ay-19*s); }
      else if(pose==='wut'){ c.moveTo(x+sx*(ax-9*s),ay-18*s); c.lineTo(x+sx*(ax+8*s),ay-12*s); }
      else if(gross){ c.moveTo(x+sx*(ax-8*s),ay-20*s); c.quadraticCurveTo(x+sx*ax,ay-25*s,x+sx*(ax+8*s),ay-20*s); }
      c.stroke();
    }
    c.strokeStyle='#111'; c.fillStyle='#7a2e3a'; c.lineWidth=3*s; c.beginPath();
    if(pose==='traurig'||pose==='angst'){ c.arc(x,y+18*s,9*s,Math.PI*1.15,Math.PI*1.85); c.stroke(); }
    else if(pose==='wut'){ c.moveTo(x-10*s,y+11*s); c.lineTo(x+10*s,y+9*s); c.stroke(); c.fillStyle='#fff'; c.fillRect(x-7*s,y+9*s,14*s,3*s); }
    else if(gross){ c.ellipse(x,y+12*s,6*s,8*s,0,0,Math.PI*2); c.fill(); c.stroke(); }
    else { c.moveTo(x-6*s,y+9*s); c.quadraticCurveTo(x,y+14*s,x+6*s,y+9*s); c.stroke(); }
  }
  // Wangen
  c.fillStyle='rgba(255,111,145,.55)'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(x+sx*27*s,y+4*s,7*s,4*s,0,0,Math.PI*2); c.fill(); }
  // Tränen und Schweiß
  if(pose==='traurig'||pose==='angst'||pose==='freudentraenen'){
    for(const sx of [-1,1]){ const p=((t*0.9+(sx>0?.5:0))%1); c.fillStyle='rgba(120,200,255,.9)'; c.beginPath(); c.ellipse(x+sx*(ax+2*s),ay+10*s+p*34*s,3.5*s,5*s,0,0,Math.PI*2); c.fill(); }
  }
  if(pose==='schreck'){ c.fillStyle='#8fd3ff'; c.strokeStyle='#111'; c.lineWidth=2*s; c.beginPath(); c.moveTo(x+r*.75,y-r*.75); c.quadraticCurveTo(x+r*.95,y-r*.45,x+r*.75,y-r*.35); c.quadraticCurveTo(x+r*.55,y-r*.45,x+r*.75,y-r*.75); c.fill(); c.stroke(); }
  if(F.schleife){ c.fillStyle='#ff4d8d'; c.strokeStyle='#111'; c.lineWidth=2*s; const bx=x+r*.55, by=y-r*.7; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx-12*s,by-8*s); c.lineTo(bx-12*s,by+8*s); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+12*s,by-8*s); c.lineTo(bx+12*s,by+8*s); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.arc(bx,by,4*s,0,Math.PI*2); c.fill(); c.stroke(); }
  c.restore();
}
const INFO_FARBE={koerper:'#ff9ed2',bauch:'#ffe3f2',kontur:'#7a2e5a',fuss:'#e0609e',antenne:'#ffd23f',rand:'#ff9f1c',stern:true,schleife:true};
function figurInfo(c,x,y,s,pose,t){ figurWiKi(c,x,y,s*0.66,pose,t+1.3,INFO_FARBE); }
function sternPfad(c,x,y,R,r){ c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r:R; i?c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr):c.moveTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); }

function figurKalkulon(c,x,y,s,pose,t){
  c.save(); c.lineJoin='round'; c.lineCap='round';
  if(pose==='klein'){ // am Ende: winziger, harmloser Taschenrechner
    const k=s*0.45; y+=Math.sin(t*3)*2;
    c.fillStyle='#5b6577'; c.strokeStyle='#111'; c.lineWidth=3; rundRect(c,x-26*k,y-40*k,52*k,72*k,8*k); c.fill(); c.stroke();
    c.fillStyle='#b8d8a0'; rundRect(c,x-20*k,y-34*k,40*k,20*k,3*k); c.fill(); c.stroke();
    c.fillStyle='#2f4a24'; c.font=`bold ${12*k}px Consolas,monospace`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('0 ._.',x,y-24*k);
    for(let r=0;r<3;r++)for(let k2=0;k2<3;k2++){ c.fillStyle='#9aa7b8'; c.fillRect(x-18*k+k2*13*k,y-8*k+r*12*k,9*k,8*k); }
    c.restore(); return;
  }
  const sch=Math.sin(t*1.6)*3*s; y+=sch;
  // Umhang
  c.fillStyle='#2a1338'; c.strokeStyle='#111'; c.lineWidth=4*s;
  c.beginPath(); c.moveTo(x-50*s,y-60*s); c.quadraticCurveTo(x-100*s+Math.sin(t*2)*8*s,y+40*s,x-80*s,y+120*s); c.lineTo(x+80*s,y+120*s); c.quadraticCurveTo(x+100*s+Math.sin(t*2+1)*8*s,y+40*s,x+50*s,y-60*s); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8b1e3f'; c.beginPath(); c.moveTo(x-42*s,y-50*s); c.quadraticCurveTo(x-80*s,y+40*s,x-64*s,y+112*s); c.lineTo(x+64*s,y+112*s); c.quadraticCurveTo(x+80*s,y+40*s,x+42*s,y-50*s); c.closePath(); c.fill();
  // Robe / Rechnerkörper
  c.fillStyle='#3d2b5a'; c.beginPath(); c.moveTo(x-38*s,y-40*s); c.lineTo(x+38*s,y-40*s); c.lineTo(x+54*s,y+118*s); c.lineTo(x-54*s,y+118*s); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#d4a400'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x,y-40*s); c.lineTo(x,y+118*s); c.stroke();
  // Tastenfeld auf der Brust
  const tasten=['7','8','9','÷','4','5','6','×','1','2','3','−'];
  c.font=`bold ${9*s}px Consolas,monospace`; c.textAlign='center'; c.textBaseline='middle';
  tasten.forEach((tx,i)=>{ const kx=x-27*s+(i%4)*18*s, ky=y-22*s+Math.floor(i/4)*16*s; c.fillStyle=i%4===3?'#d4a400':'#9aa7b8'; rundRect(c,kx-7*s,ky-6*s,14*s,12*s,3*s); c.fill(); c.fillStyle='#111'; c.fillText(tx,kx,ky+1); });
  // Arme mit Krallenhänden
  const hebe=pose==='lacht'?-0.9+Math.sin(t*6)*0.15:(pose==='wut'?-0.5:0.2);
  for(const sx of [-1,1]){
    c.save(); c.translate(x+sx*40*s,y-30*s); c.rotate(sx*(0.5+hebe));
    c.strokeStyle='#111'; c.lineWidth=4*s; c.fillStyle='#3d2b5a'; c.beginPath(); c.moveTo(-9*s,0); c.lineTo(9*s,0); c.lineTo(7*s,62*s); c.lineTo(-7*s,62*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#7d8a99'; for(let f=-1;f<=1;f++){ c.beginPath(); c.moveTo(f*5*s,60*s); c.lineTo(f*9*s,80*s); c.lineTo(f*5*s+3*s,62*s); c.fill(); c.stroke(); }
    c.restore();
  }
  // Kopf: Rechner-Display
  c.fillStyle='#5b6577'; c.strokeStyle='#111'; c.lineWidth=4*s; rundRect(c,x-40*s,y-108*s,80*s,70*s,10*s); c.fill(); c.stroke();
  const kaputt=pose==='besiegt';
  c.fillStyle=kaputt?(Math.floor(t*8)%2?'#ff6b6b':'#b8d8a0'):'#b8d8a0'; rundRect(c,x-32*s,y-100*s,64*s,42*s,5*s); c.fill(); c.stroke();
  c.fillStyle='#1f3318'; c.strokeStyle='#1f3318';
  if(kaputt){ c.font=`bold ${14*s}px Consolas,monospace`; c.fillText('ERROR',x,y-79*s); c.strokeStyle='#111'; c.lineWidth=2*s; c.beginPath(); c.moveTo(x-30*s,y-96*s); c.lineTo(x-6*s,y-80*s); c.lineTo(x-14*s,y-70*s); c.lineTo(x+10*s,y-60*s); c.stroke(); }
  else {
    c.lineWidth=4*s; c.beginPath(); c.moveTo(x-24*s,y-92*s); c.lineTo(x-8*s,y-86*s); c.moveTo(x+24*s,y-92*s); c.lineTo(x+8*s,y-86*s); c.stroke();
    c.fillRect(x-20*s,y-86*s,8*s,6*s); c.fillRect(x+12*s,y-86*s,8*s,6*s);
    if(pose==='lacht'){ c.beginPath(); c.moveTo(x-18*s,y-74*s); c.lineTo(x+18*s,y-74*s); c.lineTo(x+10*s,y-63*s); c.lineTo(x-10*s,y-63*s); c.closePath(); c.fill(); }
    else { c.lineWidth=3*s; c.beginPath(); c.moveTo(x-16*s,y-68*s); c.lineTo(x-6*s,y-72*s); c.lineTo(x+6*s,y-72*s); c.lineTo(x+16*s,y-68*s); c.stroke(); }
  }
  // Ziffernkrone
  c.fillStyle='#ffd23f'; c.strokeStyle='#111'; c.lineWidth=3*s; c.beginPath(); c.moveTo(x-34*s,y-106*s); c.lineTo(x-34*s,y-128*s); c.lineTo(x-17*s,y-114*s); c.lineTo(x,y-134*s); c.lineTo(x+17*s,y-114*s); c.lineTo(x+34*s,y-128*s); c.lineTo(x+34*s,y-106*s); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8b1e3f'; c.font=`bold ${10*s}px Consolas,monospace`; c.fillText('∑',x,y-116*s);
  // schwebende Ziffern
  for(let i=0;i<6;i++){ const a=t*0.8+i*1.05, rr=95*s; c.globalAlpha=0.55; c.fillStyle='#b48cff'; c.font=`bold ${14*s}px Consolas,monospace`; c.fillText(['0','1','%','÷','∑','7'][i],x+Math.cos(a)*rr,y-40*s+Math.sin(a)*rr*0.5); }
  c.globalAlpha=1;
  c.restore();
}
function figurFrosch(c,x,y,s,pose,t){
  y+=Math.abs(Math.sin(t*2))*-4*s;
  c.save(); c.strokeStyle='#111'; c.lineWidth=4*s; c.fillStyle='#3e9b4f';
  c.beginPath(); c.ellipse(x,y,42*s,30*s,0,0,Math.PI*2); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#3e9b4f'; c.beginPath(); c.arc(x+sx*20*s,y-26*s,13*s,0,Math.PI*2); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(x+sx*20*s,y-27*s,8*s,0,Math.PI*2); c.fill(); c.fillStyle='#111'; c.beginPath(); c.arc(x+sx*20*s,y-26*s,4*s,0,Math.PI*2); c.fill(); }
  c.fillStyle='#bff0c4'; c.beginPath(); c.ellipse(x,y+10*s,26*s,14*s,0,0,Math.PI*2); c.fill();
  c.beginPath(); c.arc(x,y-4*s,16*s,0.2,Math.PI-0.2); c.stroke();
  c.fillStyle='#ffd23f'; c.beginPath(); c.moveTo(x-16*s,y-38*s); c.lineTo(x-10*s,y-52*s); c.lineTo(x,y-42*s); c.lineTo(x+10*s,y-52*s); c.lineTo(x+16*s,y-38*s); c.closePath(); c.fill(); c.stroke();
  c.restore();
}
const FIGUREN={wiki:figurWiKi, info:figurInfo, kal:figurKalkulon, frosch:figurFrosch};
const KOPF={wiki:-60, info:-44, kal:-130, frosch:-50}; // Kopfhöhe für Sprechblasen-Spitzen (×s)

/* ---------- Hintergründe und Effekte ---------- */
function rasterpunkte(c,farbe,abst=7,r=1.2){ c.fillStyle=farbe; for(let y=0;y<SH;y+=abst)for(let x=(y/abst)%2*abst/2;x<SW;x+=abst){ c.beginPath(); c.arc(x,y,r,0,Math.PI*2); c.fill(); } }
function hintergrund(c,bg,t){
  const [art,nr]=String(bg).split(':');
  if(art==='zahlen'||art==='grau'||art==='sterne'){
    const g=c.createLinearGradient(0,0,0,SH);
    if(art==='sterne'){ g.addColorStop(0,'#1b2a5a'); g.addColorStop(1,'#3b5b9a'); }
    else { g.addColorStop(0,art==='grau'?'#cfd4dc':'#dff3ff'); g.addColorStop(1,art==='grau'?'#aab2bf':'#f6fbff'); }
    c.fillStyle=g; c.fillRect(0,0,SW,SH);
    c.font='bold 22px Consolas,monospace'; c.textAlign='center'; c.textBaseline='middle';
    for(let i=0;i<28;i++){ const x=(i*97+t*12*(i%3+1))%(SW+60)-30, y=(i*53)%SH; c.fillStyle=art==='sterne'?'rgba(255,255,255,.15)':'rgba(34,120,168,.13)'; c.fillText(['1','2','3','+','=','7','∑','%','0','9'][i%10],x,y); }
    if(art==='sterne'){ for(let i=0;i<40;i++){ const x=(i*131)%SW, y=(i*71)%(SH*0.7); c.globalAlpha=0.4+0.6*Math.abs(Math.sin(t*2+i)); c.fillStyle='#fff7c2'; sternPfad(c,x,y,4,1.8); c.fill(); } c.globalAlpha=1; }
    // Hügel
    c.fillStyle=art==='grau'?'#8f99a8':(art==='sterne'?'#24406e':'#9fd88a'); c.beginPath(); c.ellipse(SW*0.25,SH+40,260,120,0,Math.PI,0); c.fill();
    c.fillStyle=art==='grau'?'#7d8796':(art==='sterne'?'#1c3358':'#86c972'); c.beginPath(); c.ellipse(SW*0.8,SH+50,280,110,0,Math.PI,0); c.fill();
  } else if(art==='nacht'||art==='turm'){
    const g=c.createLinearGradient(0,0,0,SH); g.addColorStop(0,'#1a0f2e'); g.addColorStop(1,'#43245e'); c.fillStyle=g; c.fillRect(0,0,SW,SH);
    rasterpunkte(c,'rgba(255,255,255,.05)',8,1.3);
    c.font='bold 18px Consolas,monospace'; c.textAlign='center';
    for(let i=0;i<22;i++){ const x=(i*61)%SW, y=((i*37)+t*40*(1+i%3))%(SH+40)-20; c.fillStyle='rgba(180,140,255,.25)'; c.fillText(['0','1','÷','%','∑'][i%5],x,y); }
    if(art==='turm'){ c.fillStyle='#0f0820'; c.beginPath(); c.moveTo(SW*0.62,SH); c.lineTo(SW*0.66,40); c.lineTo(SW*0.74,10); c.lineTo(SW*0.82,40); c.lineTo(SW*0.86,SH); c.fill(); for(let i=0;i<5;i++){ c.fillStyle=Math.sin(t*3+i)>0?'#ffd23f':'#b48cff'; c.fillRect(SW*0.715,70+i*50,14,20); } }
  } else if(art==='welt'){
    const W=WELTEN[+nr].farben;
    const himmel={baum:['#9fd8ff','#e6f6ff'],kaktus:['#ffd59a','#fff1d6'],tanne:['#22364a','#3e5d4a'],kristall:['#1a1530','#3a3050'],schilf:['#5d6b5a','#9aa88c'],saeule:['#bcd6ff','#f4f8ff'],basalt:['#3a1408','#a8391a']}[W.hind];
    const g=c.createLinearGradient(0,0,0,SH); g.addColorStop(0,himmel[0]); g.addColorStop(1,himmel[1]); c.fillStyle=g; c.fillRect(0,0,SW,SH);
    c.fillStyle=W.boden; c.fillRect(0,SH*0.72,SW,SH*0.28); c.fillStyle=W.boden2; for(let x=0;x<SW;x+=40) c.fillRect(x,SH*0.72,20,SH*0.28);
    c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(0,SH*0.72,SW,4);
  } else if(art==='erinnerung'){
    c.fillStyle='#f3e2c0'; c.fillRect(0,0,SW,SH); rasterpunkte(c,'rgba(140,100,50,.18)',6,1.4);
  } else { // weiss / speed / schock
    c.fillStyle='#fff'; c.fillRect(0,0,SW,SH);
  }
}
function effekt(c,fx,t){
  for(const f of fx||[]){
    if(f==='speed'){ c.strokeStyle='rgba(0,0,0,.55)'; for(let i=0;i<70;i++){ const a=i/70*Math.PI*2+Math.sin(i*7.3)*0.05, r1=130+((i*37+t*240)%60), r2=Math.max(SW,SH); c.lineWidth=1+(i%3); c.beginPath(); c.moveTo(SW/2+Math.cos(a)*r1,SH/2+Math.sin(a)*r1*0.8); c.lineTo(SW/2+Math.cos(a)*r2,SH/2+Math.sin(a)*r2); c.stroke(); } }
    if(f==='schock'){ c.fillStyle='rgba(255,255,255,0)'; c.strokeStyle='rgba(20,20,20,.8)'; c.lineWidth=3; for(let i=0;i<24;i++){ const a=i/24*Math.PI*2, r1=150+Math.sin(t*20+i)*8; c.beginPath(); c.moveTo(SW/2+Math.cos(a)*r1,SH/2+Math.sin(a)*r1*0.7); c.lineTo(SW/2+Math.cos(a+0.06)*(r1+70),SH/2+Math.sin(a+0.06)*(r1+70)*0.7); c.lineTo(SW/2+Math.cos(a+0.13)*r1,SH/2+Math.sin(a+0.13)*r1*0.7); c.stroke(); } }
    if(f==='blitz'&&Math.floor(t*3)%3===0){ c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(0,0,SW,SH); c.strokeStyle='#fff7a8'; c.lineWidth=4; c.beginPath(); let x=SW*0.3+Math.sin(Math.floor(t*3))*120, y=0; c.moveTo(x,y); while(y<SH*0.6){ x+=(Math.random()-.5)*50; y+=30; c.lineTo(x,y);} c.stroke(); }
    if(f==='glitzer'){ for(let i=0;i<18;i++){ const x=(i*97)%SW, y=(i*61+Math.sin(t+i)*10)%SH; c.globalAlpha=Math.max(0,Math.sin(t*3+i*1.7)); c.fillStyle='#ffd23f'; sternPfad(c,x,y,7,2.5); c.fill(); } c.globalAlpha=1; }
    if(f==='herzen'){ for(let i=0;i<10;i++){ const x=(i*71+30)%SW, y=SH-((t*40+i*47)%(SH+30)); c.globalAlpha=0.75; c.fillStyle='#ff6b8a'; c.font='22px system-ui'; c.textAlign='center'; c.fillText('♥',x+Math.sin(t*2+i)*10,y); } c.globalAlpha=1; }
    if(f==='regen'){ c.strokeStyle='rgba(120,150,190,.5)'; c.lineWidth=2; for(let i=0;i<60;i++){ const x=(i*53)%SW, y=(i*29+t*320)%SH; c.beginPath(); c.moveTo(x,y); c.lineTo(x-4,y+14); c.stroke(); } }
    if(f==='vignette'){ const g=c.createRadialGradient(SW/2,SH/2,SH*0.3,SW/2,SH/2,SW*0.7); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,.55)'); c.fillStyle=g; c.fillRect(0,0,SW,SH); }
    if(f==='strahl'){ c.fillStyle='rgba(180,140,255,'+(0.25+0.15*Math.sin(t*8))+')'; c.beginPath(); c.moveTo(SW*0.78,SH*0.25); c.lineTo(SW*0.55,SH*0.2); c.lineTo(SW*0.55,SH*0.75); c.closePath(); c.fill(); }
  }
}

/* ---------- Sprechblasen ---------- */
function umbrechen(c,text,maxB){ const w=text.split(' '), z=[]; let a=''; for(const x of w){ const t=a?a+' '+x:x; if(c.measureText(t).width>maxB&&a){ z.push(a); a=x; } else a=t; } if(a) z.push(a); return z; }
let SCHRIFT=1;
const COMIC='bold 16px "Comic Sans MS","Comic Neue","Chalkboard SE","Segoe Print",system-ui,sans-serif';
function blase(c,b,fig,anteil){
  if(anteil<=0) return;
  const sk=Math.min(1,anteil*1.25)*(anteil<0.8?1+Math.sin(anteil*Math.PI)*0.06:1);
  const art=b.art||'sprech';
  const px=Math.round((art==='schrei'?19:(art==='kasten'?15:16))*SCHRIFT);
  c.font=COMIC.replace('16px',px+'px');
  const maxB=(b.w||(art==='kasten'?SW*0.5:230))*(SCHRIFT>1?1.25:1);
  const zeilen=umbrechen(c,b.t,maxB); const lh=Math.round((art==='schrei'?22:20)*SCHRIFT);
  const bw=Math.max(...zeilen.map(z=>c.measureText(z).width))+(art==='kasten'?24:34), bh=zeilen.length*lh+(art==='kasten'?16:24);
  let bx=b.x*SW, by=b.y*SH; bx=Math.max(6,Math.min(SW-bw-6,bx)); by=Math.max(6,Math.min(SH-bh-6,by));
  c.save(); c.translate(bx+bw/2,by+bh/2); c.scale(sk,sk); c.translate(-(bx+bw/2),-(by+bh/2));
  c.lineWidth=3; c.strokeStyle='#111';
  if(art==='kasten'){ c.fillStyle='#fff3b0'; c.fillRect(bx,by,bw,bh); c.strokeRect(bx,by,bw,bh); }
  else {
    // Spitze zum Sprecher
    if(fig&&art!=='denk'){ const hx=fig.x*SW, hy=fig.y*SH+KOPF[fig.wer]*(fig.s||1)*(fig.wer==='info'?0.8:1); const tx=Math.max(bx+16,Math.min(bx+bw-16,hx)); const unten=hy>by+bh/2; const sy0=unten?by+bh-4:by+4; let zx=hx, zy=hy+(unten?-12:12); const d=Math.hypot(zx-tx,zy-sy0), maxL=46; if(d>maxL){ zx=tx+(zx-tx)/d*maxL; zy=sy0+(zy-sy0)/d*maxL; } c.fillStyle='#fff'; c.beginPath(); c.moveTo(tx-10,sy0); c.lineTo(zx,zy); c.lineTo(tx+10,sy0); c.closePath(); c.fill(); c.stroke(); }
    if(art==='schrei'){ c.fillStyle='#fff'; c.beginPath(); const n=18; for(let i=0;i<=n*2;i++){ const a=i/(n*2)*Math.PI*2, r=i%2?1:1.16; const px=bx+bw/2+Math.cos(a)*bw/2*r*1.02, py=by+bh/2+Math.sin(a)*bh/2*r*1.12; i?c.lineTo(px,py):c.moveTo(px,py);} c.closePath(); c.fill(); c.stroke(); }
    else if(art==='denk'){ c.fillStyle='#fff'; for(let i=0;i<10;i++){ const a=i/10*Math.PI*2; c.beginPath(); c.arc(bx+bw/2+Math.cos(a)*bw*0.42,by+bh/2+Math.sin(a)*bh*0.42,Math.min(bw,bh)*0.32,0,Math.PI*2); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(bx+bw/2,by+bh/2,bw/2,bh/2,0,0,Math.PI*2); c.fill(); if(fig){ const hx=fig.x*SW, hy=fig.y*SH+KOPF[fig.wer]*(fig.s||1); for(let k=1;k<=2;k++){ c.beginPath(); c.arc(bx+bw/2+(hx-bx-bw/2)*k*0.3,by+bh+(hy-by-bh)*k*0.3,7-k*2,0,Math.PI*2); c.fill(); c.stroke(); } } }
    else { c.fillStyle=art==='fluester'?'#f4f4f8':'#fff'; c.beginPath(); c.ellipse(bx+bw/2,by+bh/2,bw/2+6,bh/2+4,0,0,Math.PI*2); c.fill(); if(art==='fluester') c.setLineDash([6,5]); c.stroke(); c.setLineDash([]);
      c.fillStyle=c.fillStyle; }
  }
  c.fillStyle=art==='fluester'?'#555':'#111'; c.textAlign=art==='kasten'?'left':'center'; c.textBaseline='middle';
  zeilen.forEach((z,i)=>c.fillText(z,art==='kasten'?bx+12:bx+bw/2,by+(art==='kasten'?8:12)+lh*i+lh/2));
  c.restore();
}

/* ---------- Die Geschichte ---------- */
const STORY={
 prolog:{titel:'Prolog: Der Glücksstern', musik:'story', panels:[
  {bg:'zahlen', fx:['glitzer'], fig:[{wer:'wiki',x:.36,y:.66,s:1,pose:'froh'},{wer:'info',x:.6,y:.74,s:1,pose:'froh'}], text:[
    {wer:'erz',t:'Im Reich der Formeln dreht sich alles um Zahlen. Hier lebt WiKi – zusammen mit Info, dem Liebsten, was WiKi auf der Welt hat.',x:.02,y:.03,art:'kasten'},
    {wer:'info',t:'Papa! Ich hab 1000 Sterne gezählt! Und einer zwinkert mir zu!',x:.6,y:.22},
    {wer:'wiki',t:'Dann ist das ab heute unser Glücksstern, Info.',x:.05,y:.3}]},
  {bg:'nacht', fx:['blitz'], fig:[{wer:'wiki',x:.2,y:.72,s:.9,pose:'schreck'},{wer:'info',x:.36,y:.78,s:.9,pose:'angst'},{wer:'kal',x:.74,y:.58,s:1,pose:'lacht'}], text:[
    {wer:'erz',t:'Doch plötzlich wird der Himmel schwarz wie eine leere Tabelle …',x:.02,y:.03,art:'kasten'},
    {wer:'kal',t:'HAHAHA! Ein Kind, das so wunderbar zählen kann! Genau das, was mir noch fehlt!',x:.38,y:.16,art:'schrei'}]},
  {bg:'weiss', fx:['speed','strahl'], fig:[{wer:'wiki',x:.22,y:.74,s:1,pose:'schreck'},{wer:'info',x:.66,y:.42,s:1,pose:'angst'},{wer:'kal',x:.9,y:.6,s:.8,pose:'lacht'}], text:[
    {wer:'info',t:'PAPAAA!!',x:.5,y:.07,art:'schrei'},
    {wer:'wiki',t:'INFO! Lass sofort los!',x:.02,y:.2,art:'schrei'}]},
  {bg:'turm', fx:['vignette'], fig:[{wer:'kal',x:.42,y:.6,s:1,pose:'lacht'},{wer:'info',x:.74,y:.62,s:1,pose:'angst'}], text:[
    {wer:'kal',t:'Ich bin Lord Kalkulon, Herrscher aller Zahlen! Info wird mein Erbe. Kein Lachen mehr, keine Träume – nur noch Rechnen!',x:.02,y:.05},
    {wer:'kal',t:'Meine sieben Formel-Wächter werden dich aufhalten, WiKi. Leb wohl!',x:.03,y:.55,art:'sprech'}]},
  {bg:'grau', fx:['regen','vignette'], fig:[{wer:'wiki',x:.5,y:.68,s:1.1,pose:'traurig'}], text:[
    {wer:'erz',t:'Zurück bleibt nur Stille. Und am Himmel blinkt einsam der kleine Glücksstern.',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'Ich hab versprochen, immer auf dich aufzupassen …',x:.58,y:.22,art:'denk'}]},
  {bg:'weiss', fx:['speed','glitzer'], fig:[{wer:'wiki',x:.5,y:.66,s:1.25,pose:'wut'}], text:[
    {wer:'wiki',t:'Halte durch, Info! Ich hole dich zurück – mit der Macht der Formeln!',x:.04,y:.06,art:'schrei'}]}
 ]},
 nach0:{titel:'Kapitel 2: Eine Stimme aus dem Nichts', musik:'boese', panels:[
  {bg:'welt:0', fig:[{wer:'wiki',x:.4,y:.66,s:1,pose:'schreck'}], text:[
    {wer:'erz',t:'Graf Zellula ist besiegt. Doch von Info fehlt jede Spur …',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'Info? INFO?! Wo bist du?',x:.55,y:.2,art:'schrei'}]},
  {bg:'turm', fx:['vignette'], fig:[{wer:'kal',x:.4,y:.6,s:1,pose:'lacht'},{wer:'info',x:.75,y:.7,s:1,pose:'traurig'}], text:[
    {wer:'kal',t:'Ach, WiKi! Info lernt gerade Prozentrechnen. Statt mit Freunden zu spielen. Viel nützlicher!',x:.02,y:.05},
    {wer:'info',t:'Papa … hier ist alles so kalt und grau …',x:.56,y:.3,art:'fluester'}]},
  {bg:'weiss', fx:['speed'], fig:[{wer:'wiki',x:.5,y:.66,s:1.2,pose:'wut'}], text:[
    {wer:'wiki',t:'Ich komme, Info! Keine Wüste der Welt hält mich auf!',x:.06,y:.06,art:'schrei'}]}
 ]},
 nach1:{titel:'Kapitel 3: Das Lagerfeuer', musik:'story', panels:[
  {bg:'welt:2', fx:['glitzer','vignette'], fig:[{wer:'wiki',x:.45,y:.68,s:1,pose:'traurig'}], text:[
    {wer:'erz',t:'Im Summenwald wird es Nacht. WiKi sitzt allein am Lagerfeuer.',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'Info hat immer gesagt: Zusammen zählt man doppelt so schnell …',x:.55,y:.2,art:'denk'}]},
  {bg:'erinnerung', fx:['herzen'], fig:[{wer:'wiki',x:.38,y:.66,s:.95,pose:'froh'},{wer:'info',x:.62,y:.72,s:.95,pose:'jubel'}], text:[
    {wer:'erz',t:'Damals …',x:.02,y:.03,art:'kasten'},
    {wer:'info',t:'Papa, warum ist 1 + 1 bei uns immer mehr als 2?',x:.58,y:.16},
    {wer:'wiki',t:'Weil wir zusammen sind, Info.',x:.03,y:.26}]},
  {bg:'welt:2', fx:['glitzer'], fig:[{wer:'wiki',x:.5,y:.66,s:1.15,pose:'wut'}], text:[
    {wer:'wiki',t:'Ich gebe nicht auf. Niemals.',x:.08,y:.12,art:'sprech'}]}
 ]},
 nach2:{titel:'Kapitel 4: Kein Gefühl, nur Ergebnis', musik:'boese', panels:[
  {bg:'turm', fx:['vignette'], fig:[{wer:'kal',x:.38,y:.6,s:1,pose:'wut'},{wer:'info',x:.75,y:.72,s:1,pose:'angst'}], text:[
    {wer:'kal',t:'Ein Erbe braucht keine Gefühle, Info. Nur Ergebnisse!',x:.02,y:.05},
    {wer:'info',t:'Aber … Papa sagt, Gefühle zählen auch …',x:.55,y:.32,art:'fluester'}]},
  {bg:'nacht', fx:['schock'], fig:[{wer:'kal',x:.5,y:.6,s:1.15,pose:'wut'}], text:[
    {wer:'kal',t:'SCHWEIG! Gefühle kann man nicht berechnen! Also zählen sie NICHT!',x:.1,y:.06,art:'schrei'}]},
  {bg:'welt:3', fx:['glitzer','vignette'], fig:[{wer:'wiki',x:.5,y:.68,s:1,pose:'schreck'}], text:[
    {wer:'erz',t:'Tief in den Zählhöhlen hallt ein leises Echo …',x:.02,y:.03,art:'kasten'},
    {wer:'info',t:'… Papa …?',x:.7,y:.18,art:'fluester'},
    {wer:'wiki',t:'Info! Ich hab dich gehört! Ich bin ganz nah!',x:.03,y:.24,art:'schrei'}]}
 ]},
 nach3:{titel:'Kapitel 5: Verbunden', musik:'story', panels:[
  {bg:'welt:4', fx:['regen','vignette'], fig:[{wer:'wiki',x:.42,y:.7,s:1,pose:'traurig'}], text:[
    {wer:'erz',t:'Die Kettensümpfe sind dunkel und schwer. WiKi ist erschöpft.',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'Was, wenn ich zu spät komme …?',x:.55,y:.22,art:'denk'}]},
  {bg:'welt:4', fig:[{wer:'wiki',x:.3,y:.7,s:.9,pose:'traurig'},{wer:'frosch',x:.7,y:.74,s:1,pose:'froh'}], text:[
    {wer:'frosch',t:'Quak! Weißt du, was das Stärkste an einer Kette ist? Die Verbindung!',x:.46,y:.06},
    {wer:'frosch',t:'Und du und Info, ihr seid verbunden – stärker als jedes &-Zeichen.',x:.4,y:.38}]},
  {bg:'weiss', fx:['herzen','glitzer'], fig:[{wer:'wiki',x:.5,y:.66,s:1.15,pose:'jubel'}], text:[
    {wer:'wiki',t:'Danke, Ferdinand! Dann verkette ich jetzt meinen Mut mit meiner Hoffnung!',x:.05,y:.06,art:'schrei'}]}
 ]},
 nach4:{titel:'Kapitel 6: Kalkulons Erbe', musik:'boese', panels:[
  {bg:'turm', fx:['vignette'], fig:[{wer:'info',x:.42,y:.64,s:1.2,pose:'hypno'},{wer:'kal',x:.78,y:.56,s:.9,pose:'lacht'}], text:[
    {wer:'info',t:'Ich … bin … Kalkulons Erbe. Gefühle: 0. Ergebnisse: 100 Prozent.',x:.02,y:.06,art:'sprech'},
    {wer:'kal',t:'Perfekt! Fast fertig!',x:.6,y:.05,art:'schrei'}]},
  {bg:'weiss', fx:['schock'], fig:[{wer:'wiki',x:.5,y:.64,s:1.2,pose:'schreck'}], text:[
    {wer:'wiki',t:'Nein … Info … das bist nicht du!',x:.1,y:.06,art:'schrei'}]},
  {bg:'welt:5', fig:[{wer:'wiki',x:.5,y:.66,s:1.1,pose:'wut'}], text:[
    {wer:'erz',t:'Über den Wolken wartet das Schloss der Bedingungen.',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'WENN Kalkulon glaubt, dass ich aufgebe – DANN hat er sich verrechnet!',x:.04,y:.22,art:'sprech'}]}
 ]},
 nach5:{titel:'Kapitel 7: Eine einzelne Träne', musik:'story', panels:[
  {bg:'welt:6', fig:[{wer:'wiki',x:.32,y:.68,s:1,pose:'wut'}], text:[
    {wer:'erz',t:'Hinter dem glühenden Verweis-Vulkan ragt Kalkulons Rechenturm in den Himmel.',x:.02,y:.03,art:'kasten'},
    {wer:'wiki',t:'Da ist er. Da ist Info.',x:.5,y:.24}]},
  {bg:'turm', fx:['vignette'], fig:[{wer:'info',x:.5,y:.64,s:1.3,pose:'traurig'}], text:[
    {wer:'erz',t:'Ganz oben im Turm rollt eine einzelne Träne über Infos Wange.',x:.02,y:.03,art:'kasten'},
    {wer:'info',t:'… Glücksstern …?',x:.62,y:.24,art:'fluester'}]},
  {bg:'weiss', fx:['speed'], fig:[{wer:'wiki',x:.5,y:.66,s:1.2,pose:'wut'}], text:[
    {wer:'wiki',t:'Nur noch ein Wächter! Info, ich bin gleich bei dir!',x:.06,y:.06,art:'schrei'}]}
 ]},
 nach6:{titel:'Finale: Der Rechenturm', musik:'boese', panels:[
  {bg:'turm', fx:['blitz','vignette'], fig:[{wer:'wiki',x:.18,y:.72,s:.9,pose:'wut'},{wer:'kal',x:.62,y:.58,s:1.1,pose:'lacht'}], text:[
    {wer:'kal',t:'Willkommen in meinem Rechenturm, WiKi. Du hast dich weit durchgerechnet … für so einen kleinen Wert.',x:.3,y:.04}]},
  {bg:'nacht', fx:['vignette'], fig:[{wer:'kal',x:.36,y:.58,s:1,pose:'lacht'},{wer:'info',x:.76,y:.66,s:1.1,pose:'hypno'}], text:[
    {wer:'kal',t:'Sieh dein Kind an! Perfekt berechnet. Info, sag deinem alten Papa Lebewohl.',x:.02,y:.04},
    {wer:'info',t:'Lebe … wohl …',x:.62,y:.3,art:'fluester'}]},
  {bg:'weiss', fx:['speed','glitzer'], fig:[{wer:'wiki',x:.5,y:.66,s:1.25,pose:'wut'}], text:[
    {wer:'wiki',t:'Du kannst alles berechnen, Kalkulon – nur nicht, wie sehr ich mein Kind liebe!',x:.03,y:.05,art:'schrei'}]}
 ]},
 epilog:{titel:'Epilog: Zusammen zählt man doppelt', musik:'epilog', panels:[
  {bg:'weiss', fx:['schock','blitz'], fig:[{wer:'kal',x:.5,y:.6,s:1.1,pose:'besiegt'}], text:[
    {wer:'kal',t:'ERROR! ERROR! Diese Formel … ist größer als jede Zahl!',x:.05,y:.05,art:'schrei'}]},
  {bg:'zahlen', fig:[{wer:'wiki',x:.34,y:.68,s:1,pose:'traurig'},{wer:'info',x:.64,y:.74,s:1.05,pose:'schreck'}], text:[
    {wer:'info',t:'Papa …? Bist du das wirklich?',x:.56,y:.16},
    {wer:'wiki',t:'Ich bin hier, Info. Ich war die ganze Zeit bei dir.',x:.02,y:.22}]},
  {bg:'zahlen', fx:['herzen','glitzer'], fig:[{wer:'wiki',x:.43,y:.66,s:1.1,pose:'umarmen'},{wer:'info',x:.58,y:.72,s:1.1,pose:'froh'}], text:[
    {wer:'erz',t:'Und zum ersten Mal seit langer Zeit lacht Info wieder.',x:.02,y:.03,art:'kasten'},
    {wer:'info',t:'Ich hab unseren Glücksstern nie vergessen!',x:.58,y:.2}]},
  {bg:'zahlen', fig:[{wer:'kal',x:.5,y:.76,s:1,pose:'klein'},{wer:'wiki',x:.2,y:.68,s:.85,pose:'froh'},{wer:'info',x:.8,y:.74,s:.85,pose:'froh'}], text:[
    {wer:'kal',t:'Ich … wollte doch nur jemanden, der mit mir rechnet …',x:.28,y:.08,art:'fluester'},
    {wer:'info',t:'Dann rechne doch mit uns! Zusammen zählt man doppelt so schnell!',x:.5,y:.36}]},
  {bg:'sterne', fx:['glitzer'], fig:[{wer:'wiki',x:.38,y:.7,s:.9,pose:'froh'},{wer:'info',x:.6,y:.75,s:.9,pose:'froh'},{wer:'kal',x:.8,y:.8,s:.8,pose:'klein'}], text:[
    {wer:'erz',t:'Zahlen sind schön. Aber am schönsten ist es, sie gemeinsam zu zählen. – ENDE –',x:.02,y:.03,art:'kasten'}]}
 ]}
};

/* ---------- Abspielen ---------- */
let storyRaf=null;
function zwischensequenz(key,danach){
  stoppeAlles();
  const S=STORY[key]; if(!S){ danach(); return; }
  SCHRIFT=(app.clientWidth||900)<600?1.4:1;
  musik(S.musik);
  app.innerHTML=`
  <div class="manga">
    <div class="mangakopf"><b>${esc(S.titel)}</b>${tonKnopf()}</div>
    <div class="panelrahmen" id="prahmen"><canvas id="scv" width="${SW}" height="${SH}"></canvas></div>
    ${(app.clientWidth||900)<600?'<p class="klein" style="margin:6px 0 0;text-align:center">📱 Tipp: Handy quer halten</p>':''}
    <div class="mangafuss"><span id="pnr"></span><button class="btn" id="sweiter">Weiter ▶</button><button class="btn zweit" id="sskip">⏭ Überspringen</button></div>
  </div>`;
  const cv=document.getElementById('scv'), c=cv.getContext('2d');
  let i=0, start=performance.now();
  const ende=()=>{ cancelAnimationFrame(storyRaf); storyRaf=null; document.onkeydown=null; danach(); };
  const panelZeit=()=>(performance.now()-start)/1000;
  const fertig=()=>{ const p=S.panels[i]; return panelZeit()>0.35+p.text.length*0.9; };
  const weiter=()=>{
    if(!fertig()){ start=performance.now()-60000; return; } // alle Blasen sofort zeigen
    i++; if(i>=S.panels.length){ ende(); return; }
    start=performance.now(); zeige();
  };
  const zeige=()=>{
    document.getElementById('pnr').textContent=(i+1)+' / '+S.panels.length;
    document.getElementById('sweiter').textContent=i===S.panels.length-1?'Weiter ▶▶':'Weiter ▶';
    const r=document.getElementById('prahmen'); r.classList.remove('neu'); void r.offsetWidth; r.classList.add('neu');
    r.style.transform=`rotate(${(i%2?0.6:-0.6)}deg)`;
    if(S.panels[i].fx&&S.panels[i].fx.includes('schock')) sfx('falsch'); else if(S.panels[i].fx&&S.panels[i].fx.includes('speed')) sfx('schwert');
  };
  function anim(ts){
    const p=S.panels[i], t=ts/1000, pz=panelZeit();
    const zoom=1+Math.min(1,pz/6)*0.04;
    c.save(); c.translate(SW/2,SH/2); c.scale(zoom,zoom); c.translate(-SW/2,-SH/2);
    hintergrund(c,p.bg,t);
    effekt(c,(p.fx||[]).filter(f=>f!=='vignette'),t);
    for(const f of p.fig) FIGUREN[f.wer](c,f.x*SW,f.y*SH,f.s||1,f.pose,t);
    if((p.fx||[]).includes('vignette')) effekt(c,['vignette'],t);
    c.restore();
    p.text.forEach((b,k)=>{ const fig=p.fig.find(f=>f.wer===b.wer); blase(c,b,fig,(pz-0.35-k*0.9)/0.3); });
    // Panelrahmen
    c.lineWidth=8; c.strokeStyle='#111'; c.strokeRect(4,4,SW-8,SH-8);
    storyRaf=requestAnimationFrame(anim);
  }
  document.getElementById('sweiter').onclick=weiter;
  document.getElementById('sskip').onclick=ende;
  cv.addEventListener('pointerdown',e=>{e.preventDefault(); weiter();});
  document.onkeydown=e=>{ if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight'){ e.preventDefault(); weiter(); } if(e.code==='Escape'){ e.preventDefault(); ende(); } };
  zeige(); storyRaf=requestAnimationFrame(anim);
  window.scrollTo({top:0,behavior:'smooth'});
}
