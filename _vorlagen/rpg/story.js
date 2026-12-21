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
const INFO_FARBE={koerper:'#ff9a3c',bauch:'#ffe3c4',kontur:'#7a3d0a',fuss:'#d9711c',antenne:'#ffd23f',rand:'#ffcc33',stern:true,schleife:false};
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
/* ===================== Zwischensequenzen: filmisch mit Bildern ===================== */
const STORY_PFAD='wiki-quest-story/';
const WER_NAME={wiki:'WiKi', info:'Info', kal:'Lord Kalkulon', frosch:'Frosch Ferdinand'};
// Szene: {b:bild, m?:musik, k:[zoomVon,xVon,yVon, zoomNach,xNach,yNach], fx?:'blitz'|'beben'|'glut'|'waerme'|'vignette', fxAb?, s?:sfx, sAb?,
//         t:[[art, wer|'', text, x%, y%, zipfel?]]}   art: sprech|schrei|fluester|kasten|laut|ftitel
const STORY={
 prolog:{titel:'Prolog: Der Glücksstern', szenen:[
  {b:'stadt',m:'ruhe',fx:'waerme',k:[1.18,3,4,1.05,-2,0],t:[['kasten','','Das Reich der Formeln.',3,9]]},
  {b:'dach',k:[1.05,0,0,1.16,-3,3],t:[['sprech','info','Papa! Ein Stern zwinkert!',57,30,'l']]},
  {b:'wiki_nah',fx:'waerme',k:[1,0,0,1.12,2,2],t:[['sprech','wiki','Unser Glücksstern.',24,30,'r']]},
  {b:'riss',m:'bedrohung',fx:'blitz',fxAb:.25,s:'riss',sAb:.2,k:[1.25,0,4,1.05,0,0],t:[['laut','','KRRRAK!',70,32]]},
  {b:'kal_augen',fx:'glut',s:'puls',sAb:.6,k:[1,0,0,1.2,0,-2],t:[['sprech','kal','Gefunden.',16,80]]},
  {b:'info_strahl',fx:'beben',s:'sog',sAb:.2,k:[1.05,0,3,1.18,-4,5],t:[['schrei','info','PAPA!!',80,24]]},
  {b:'wiki_schock',fx:'beben',fxAb:.5,k:[1.3,0,0,1.08,0,0],t:[['schrei','wiki','INFO!!',22,22]]},
  {b:'kal_kugel',fx:'glut',s:'puls',sAb:.5,k:[1.05,4,0,1.2,-3,3],t:[['sprech','kal','Dein Kind gehört jetzt mir.',72,82]]},
  {b:'wiki_schatten',fx:'vignette',k:[1,0,-3,1.15,0,4],t:[['sprech','kal','Es wird rechnen. Nicht lachen.',22,24]]},
  {b:'wirbel',s:'sog',sAb:.3,fx:'blitz',fxAb:2.4,k:[1,0,0,1.45,6,4],t:[['laut','','ZSSSHH…',50,50]]},
  {b:'regen',m:'trauer',fx:'vignette',k:[1.15,4,0,1.03,0,0],t:[['kasten','','Stille.',3,9],['fluester','wiki','… Info.',42,26,'l']]},
  {b:'spange',s:'glanz',sAb:1,fx:'vignette',k:[1,0,-2,1.25,2,-4],t:[]},
  {b:'aufbruch',m:'held',fx:'waerme',k:[1.2,3,6,1.02,0,0],t:[['sprech','wiki','Ich hole dich zurück.',60,24,'l'],['ftitel','','WiKi Quest<small>Kapitel 1</small>',68,80]]}
 ]},
 nach0:{titel:'Kapitel 2: Eine Stimme aus dem Nichts', szenen:[
  {b:'k2_suche',m:'bedrohung',fx:'vignette',k:[1.15,0,3,1.03,0,0],t:[['kasten','','Graf Zellula ist besiegt. Doch von Info fehlt jede Spur …',3,9]]},
  {b:'k2_ruf',fx:'beben',fxAb:.4,k:[1.02,0,0,1.15,0,2],t:[['schrei','wiki','INFO?! Wo bist du?',74,24]]},
  {b:'k2_kal_lacht',fx:'glut',s:'puls',sAb:.4,k:[1.05,-3,0,1.18,2,2],t:[['sprech','kal','Ach, WiKi! Info lernt jetzt Prozentrechnen. Viel nützlicher als Spielen!',27,80]]},
  {b:'k2_turm_info',m:'trauer',fx:'vignette',k:[1.12,3,-2,1.02,0,0],t:[['fluester','info','Papa … hier ist alles so kalt und grau …',66,72,'l']]},
  {b:'k2_wueste',m:'held',fx:'waerme',k:[1.2,4,4,1.03,0,0],t:[['schrei','wiki','Ich komme, Info! Keine Wüste hält mich auf!',68,22]]}
 ]},
 nach1:{titel:'Kapitel 3: Das Lagerfeuer', szenen:[
  {b:'k3_feuer',m:'trauer',fx:'vignette',k:[1.15,-3,2,1.03,0,0],t:[['kasten','','Nacht im Summenwald. WiKi sitzt allein am Feuer.',3,9],['fluester','wiki','Info hat immer gesagt: Zusammen zählt man doppelt so schnell …',30,32,'r']]},
  {b:'k3_erinnerung',m:'ruhe',fx:'waerme',k:[1.02,0,0,1.14,0,2],t:[['kasten','','Damals …',3,9],['sprech','info','Papa, warum ist 1 + 1 bei uns mehr als 2?',74,24,'u'],['sprech','wiki','Weil wir zusammen sind, Info.',26,30,'u']]},
  {b:'k3_aufstehen',m:'held',k:[1.18,0,6,1.03,0,0],t:[['sprech','wiki','Ich gebe nicht auf. Niemals.',70,26,'l']]}
 ]},
 nach2:{titel:'Kapitel 4: Kein Gefühl, nur Ergebnis', szenen:[
  {b:'k4_kal_info',m:'bedrohung',fx:'glut',k:[1.03,0,0,1.15,2,2],t:[['sprech','kal','Ein Erbe braucht keine Gefühle, Info. Nur Ergebnisse!',30,14]]},
  {b:'k4_info_traene',fx:'vignette',k:[1,0,0,1.14,-2,0],t:[['fluester','info','Aber … Papa sagt, Gefühle zählen auch …',75,26,'l']]},
  {b:'k4_kal_wut',fx:'beben',fxAb:.3,s:'puls',sAb:.3,k:[1.25,0,0,1.05,0,0],t:[['schrei','kal','SCHWEIG! Gefühle kann man nicht berechnen!',74,62]]},
  {b:'k4_hoehle',m:'ruhe',fx:'vignette',k:[1.15,3,0,1.03,0,0],t:[['kasten','','Tief in den Zählhöhlen hallt ein leises Echo …',3,9],['fluester','info','… Papa …?',72,40]]},
  {b:'k4_ruf',m:'held',fx:'waerme',k:[1.02,0,0,1.15,0,-3],t:[['schrei','wiki','Info! Ich hab dich gehört! Ich bin ganz nah!',72,60]]}
 ]},
 nach3:{titel:'Kapitel 5: Verbunden', szenen:[
  {b:'k5_sumpf',m:'trauer',fx:'vignette',k:[1.15,-3,0,1.03,0,0],t:[['kasten','','Die Kettensümpfe sind dunkel und schwer. WiKi ist erschöpft.',3,9],['fluester','wiki','Was, wenn ich zu spät komme …?',52,40,'l']]},
  {b:'k5_frosch',m:'ruhe',k:[1.03,0,0,1.14,0,2],t:[['sprech','frosch','Quak! Das Stärkste an einer Kette? Die Verbindung!',26,22,'u'],['sprech','frosch','Und du und Info seid verbunden – stärker als jedes &.',68,20]]},
  {b:'k5_lichterkette',m:'held',fx:'waerme',k:[1.18,-2,3,1.03,0,0],t:[['sprech','wiki','Danke, Ferdinand. Ich bin nicht allein.',40,26,'u']]}
 ]},
 nach4:{titel:'Kapitel 6: Kalkulons Erbe', szenen:[
  {b:'k6_bann',m:'bedrohung',fx:'glut',k:[1.03,0,0,1.16,0,3],t:[['sprech','info','Ich bin Kalkulons Erbe. Gefühle: 0. Ergebnisse: 100 %.',20,24],['schrei','kal','Perfekt! Fast fertig!',82,62]]},
  {b:'wiki_schock',fx:'beben',fxAb:.4,k:[1.3,0,0,1.08,0,0],t:[['schrei','wiki','Nein! Info, das bist nicht du!',24,22]]},
  {b:'k6_wolken',m:'held',fx:'waerme',k:[1.18,3,3,1.03,0,0],t:[['kasten','','Über den Wolken wartet das Schloss der Bedingungen.',3,9],['sprech','wiki','WENN Kalkulon glaubt, dass ich aufgebe – DANN hat er sich verrechnet!',44,46]]}
 ]},
 nach5:{titel:'Kapitel 7: Eine einzelne Träne', szenen:[
  {b:'k7_vulkan',m:'bedrohung',k:[1.02,0,4,1.18,0,-2],t:[['kasten','','Hinter dem Verweis-Vulkan ragt Kalkulons Rechenturm auf.',3,9],['sprech','wiki','Da ist er. Da ist Info.',30,62,'l']]},
  {b:'k7_fenster',m:'trauer',fx:'vignette',k:[1.12,2,0,1.02,0,0],t:[['kasten','','Ganz oben im Turm rollt eine Träne über Infos Wange.',3,9],['fluester','info','… Glücksstern …?',62,40,'l']]},
  {b:'k7_bruecke',m:'held',fx:'beben',fxAb:.3,k:[1.25,0,0,1.05,0,0],t:[['schrei','wiki','Nur noch ein Wächter! Info, ich bin gleich da!',72,22]]}
 ]},
 nach6:{titel:'Finale: Der Rechenturm', szenen:[
  {b:'f_thron',m:'bedrohung',fx:'glut',k:[1.2,0,4,1.03,0,0],t:[['sprech','kal','Willkommen in meinem Turm, WiKi. Weit gerechnet … für so einen kleinen Wert.',30,18]]},
  {b:'f_praesent',fx:'glut',k:[1.03,0,0,1.15,-2,2],t:[['sprech','kal','Sieh dein Kind an! Perfekt berechnet. Info, sag Lebewohl.',27,16],['fluester','info','Lebe … wohl …',80,48]]},
  {b:'f_licht',m:'held',fx:'blitz',fxAb:.3,s:'glanz',sAb:.4,k:[1.25,0,0,1.04,0,0],t:[['schrei','wiki','Du kannst alles berechnen, Kalkulon – nur nicht, wie sehr ich mein Kind liebe!',72,40]]}
 ]},
 epilog:{titel:'Epilog: Zusammen zählt man doppelt', szenen:[
  {b:'e_error',m:'bedrohung',fx:'blitz',fxAb:.2,s:'riss',sAb:.2,k:[1.25,0,0,1.05,0,0],t:[['laut','','ERROR!',72,30],['schrei','kal','Diese Formel … ist größer als jede Zahl!',28,70]]},
  {b:'e_erwachen',m:'epilog',fx:'waerme',k:[1.12,0,2,1.02,0,0],t:[['sprech','info','Papa …? Bist du das wirklich?',75,22,'u'],['sprech','wiki','Ich bin hier, Info. Ich war immer bei dir.',25,22,'u']]},
  {b:'e_umarmung',fx:'waerme',k:[1.02,0,0,1.14,0,2],t:[['kasten','','Zum ersten Mal seit langer Zeit lacht Info wieder.',3,9],['sprech','info','Ich hab unseren Glücksstern nie vergessen!',72,80]]},
  {b:'e_klein',k:[1.12,0,3,1.02,0,0],t:[['fluester','kal','Ich wollte doch nur jemanden, der mit mir rechnet …',62,16],['sprech','info','Dann rechne mit uns! Zusammen zählt man doppelt so schnell!',80,42]]},
  {b:'e_sterne',fx:'vignette',s:'glanz',sAb:1.5,k:[1.2,0,6,1.02,0,0],t:[['kasten','','Zahlen sind schön. Aber am schönsten ist es, sie gemeinsam zu zählen.',3,9],['ftitel','','ENDE<small>Danke fürs Spielen!</small>',74,80]]}
 ]}
};

/* ---------- Stil (einmalig einfügen) ---------- */
(function(){ if(document.getElementById('film-stil')) return; const st=document.createElement('style'); st.id='film-stil'; st.textContent=`
.filmbox{background:#0b0b0f;border-radius:14px;padding:10px;box-shadow:0 6px 22px rgba(0,0,0,.5);color:#fff}
.filmkopf{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:800;margin:2px 4px 8px;font-size:1.05rem}
.filmkopf .tonknopf{background:transparent;color:#fff;border-color:rgba(255,255,255,.5)}
.film{position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#000;border-radius:6px;cursor:pointer;user-select:none;-webkit-user-select:none;container-type:inline-size}
.f-bilder,.f-fx,.f-texte{position:absolute;inset:0}
.f-bild{position:absolute;inset:0;background-size:cover;background-position:center;will-change:transform,opacity}
.f-balken{position:absolute;left:0;right:0;height:5%;background:#000;z-index:5}.f-balken.o{top:0}.f-balken.u{bottom:0}
.f-tipp{position:absolute;right:1.4%;bottom:.4%;z-index:6;color:rgba(255,255,255,.75);font:700 1.5cqw system-ui,sans-serif;animation:tipp 1.2s ease-in-out infinite}
@keyframes tipp{50%{opacity:.25}}
.film.bebt{animation:fbeben .6s linear}
@keyframes fbeben{0%,100%{transform:none}10%{transform:translate(-1.2%,.6%)}20%{transform:translate(1%,-.8%)}30%{transform:translate(-.8%,-.4%)}40%{transform:translate(.9%,.7%)}55%{transform:translate(-.5%,.3%)}70%{transform:translate(.3%,-.3%)}85%{transform:translate(-.2%,.1%)}}
.f-fx.blitz{animation:fblitz .7s ease-out}@keyframes fblitz{0%{background:rgba(255,240,220,.9)}100%{background:rgba(255,240,220,0)}}
.f-fx.glut{background:radial-gradient(circle at 50% 50%,rgba(255,40,80,0) 40%,rgba(255,40,80,.25) 100%);animation:fglut 2.2s ease-in-out infinite}@keyframes fglut{50%{opacity:.4}}
.f-fx.waerme{background:radial-gradient(circle at 70% 30%,rgba(255,210,120,.16),rgba(0,0,0,0) 60%)}
.f-fx.vignette{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 45%,rgba(0,0,0,.55) 100%)}
.f-fx.beben{}
.f-t{position:absolute;z-index:4;width:max-content;transform:translate(-50%,-50%) scale(.85);opacity:0;transition:opacity .3s ease,transform .4s cubic-bezier(.2,1.6,.4,1);font-family:"Segoe UI",Roboto,system-ui,sans-serif;max-width:36%}
.f-t.da{opacity:1;transform:translate(-50%,-50%) scale(1)}
.f-t .wer{display:block;font-size:1.15cqw;font-weight:900;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.25em}
.kasten{background:rgba(8,8,12,.88);color:#fff;font:italic 700 2.1cqw Georgia,serif;padding:.55em 1em;border-left:.35em solid #ffc928;transform:none!important;border-radius:2px;box-shadow:0 .4em 1.4em rgba(0,0,0,.5);max-width:60%}
.sprech,.fluester,.schrei{--rand:#111;text-align:center;padding:.7em 1.15em;border-radius:1.4em;font-size:2.05cqw;font-weight:650;line-height:1.25;background:#fff;color:#111;border:.32cqw solid var(--rand);box-shadow:0 .5em 1.6em rgba(0,0,0,.45)}
.fluester{background:rgba(255,255,255,.9);color:#333;border-style:dashed;font-style:italic;font-weight:500}
.schrei{max-width:44%;font:900 2.9cqw "Arial Black",Impact,system-ui;border-width:.45cqw;border-radius:.45em;transform:translate(-50%,-50%) rotate(-3deg) scale(.6)}
.schrei.da{transform:translate(-50%,-50%) rotate(-3deg) scale(1);animation:fzittern .12s linear 6}@keyframes fzittern{50%{margin-left:.3cqw}}
.w-wiki{--rand:#1fbf6a}.w-wiki .wer{color:#13924f}
.w-info{--rand:#ff8a1f}.w-info .wer{color:#d96a00}
.w-frosch{--rand:#7c9a2a}.w-frosch .wer{color:#5d7a12}
.w-kal{--rand:#8b0f1c;background:#120507!important;color:#fff!important;box-shadow:0 0 2cqw rgba(139,15,28,.7)}.w-kal .wer{color:#ff6b7a}
.f-t[class*=" z-"]::after{content:"";position:absolute;width:1.6cqw;height:1.6cqw;background:inherit;border:inherit;border-width:inherit}
.z-u::after{left:50%;bottom:-.95cqw;transform:translateX(-50%) rotate(45deg);border-top:none!important;border-left:none!important}
.z-o::after{left:50%;top:-.95cqw;transform:translateX(-50%) rotate(45deg);border-bottom:none!important;border-right:none!important}
.z-l::after{left:-.95cqw;top:50%;transform:translateY(-50%) rotate(45deg);border-top:none!important;border-right:none!important}
.z-r::after{right:-.95cqw;top:50%;transform:translateY(-50%) rotate(45deg);border-bottom:none!important;border-left:none!important}
.laut{font:900 7cqw Impact,"Arial Black",system-ui;color:#fff;-webkit-text-stroke:.35cqw #000;paint-order:stroke fill;letter-spacing:.04em;text-shadow:0 0 2cqw rgba(255,45,85,.9);transform:translate(-50%,-50%) rotate(-8deg) scale(2.2);max-width:none;white-space:nowrap}
.laut.da{transform:translate(-50%,-50%) rotate(-8deg) scale(1)}
.ftitel{max-width:none;white-space:nowrap;text-align:center;color:#fff;font:900 5.4cqw Impact,"Arial Black",system-ui;letter-spacing:.06em;-webkit-text-stroke:.12cqw rgba(0,0,0,.6);text-shadow:0 .3cqw 1.5cqw rgba(0,0,0,.8);transition:opacity 1.4s ease,transform 1.6s ease}
.ftitel small{display:block;font:italic 700 2.1cqw Georgia,serif;letter-spacing:.1em;color:#ffd75e;text-shadow:0 0 .6cqw #000,0 0 1.2cqw #000;-webkit-text-stroke:0}
.filmfuss{display:flex;gap:8px;align-items:center;margin-top:10px}
.filmfuss span{font-weight:700;color:#c9cfda;white-space:nowrap}
.filmfuss .btn{margin:0}
@media (max-width:600px){.f-t{max-width:46%}.sprech,.fluester{font-size:2.9cqw}.schrei{font-size:3.6cqw}.kasten{font-size:2.8cqw;max-width:80%}.f-t .wer{font-size:1.8cqw}}
`; document.head.appendChild(st); })();

/* ---------- Abspielen: man klickt selbst weiter ---------- */
let storyRaf=null; // (für stoppeAlles, wird nicht mehr für Animation gebraucht)
function storyBild(n){ return STORY_PFAD+n+'.jpg'; }
function zwischensequenz(key,danach){
  stoppeAlles();
  const S=STORY[key]; if(!S){ danach(); return; }
  const schmal=(app.clientWidth||900)<600;
  app.innerHTML=`
  <div class="filmbox">
    <div class="filmkopf"><span>${esc(S.titel)}</span>${tonKnopf()}</div>
    <div class="film" id="film"><div class="f-bilder"></div><div class="f-fx" id="ffx"></div><div class="f-texte" id="ftexte"></div><div class="f-balken o"></div><div class="f-balken u"></div><div class="f-tipp" id="ftipp">▶ Tippen</div></div>
    ${schmal?'<p class="klein" style="margin:6px 0 0;text-align:center;color:#c9cfda">📱 Tipp: Handy quer halten</p>':''}
    <div class="filmfuss"><span id="pnr"></span><button class="btn" id="sweiter">Weiter ▶</button><button class="btn zweit" id="sskip">⏭ Überspringen</button></div>
  </div>`;
  const film=document.getElementById('film'), bilder=film.querySelector('.f-bilder'), texte=document.getElementById('ftexte'), fx=document.getElementById('ffx'), tipp=document.getElementById('ftipp');
  // Bilder vorladen
  S.szenen.forEach(z=>{ const im=new Image(); im.src=storyBild(z.b); });
  let i=-1, timer=[], aktuell=null, gezeigt=0, vorbei=false;
  const leeren=()=>{ timer.forEach(clearTimeout); timer=[]; };
  const textEl=(T,sofort)=>{ const [art,wer,text,x,y,zip]=T; const d=document.createElement('div');
    d.className='f-t '+art+(wer?' w-'+wer:'')+(zip?' z-'+zip:'')+(sofort?' da':'');
    d.style.left=x+'%'; d.style.top=y+'%';
    d.innerHTML=(wer&&art!=='laut'?`<span class="wer">${WER_NAME[wer]}</span>`:'')+`<span>${text}</span>`;
    texte.appendChild(d); if(!sofort) requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.add('da'))); };
  const alleDa=()=>gezeigt>=S.szenen[i].t.length;
  const tippZeigen=()=>{ tipp.style.display=alleDa()?'block':'none'; };
  function zeige(n){
    leeren(); i=n; gezeigt=0; const E=S.szenen[i];
    document.getElementById('pnr').textContent=(i+1)+' / '+S.szenen.length;
    document.getElementById('sweiter').textContent=i===S.szenen.length-1?'Weiter ▶▶':'Weiter ▶';
    if(E.m) musik(E.m); else if(i===0) musik('story');
    const img=document.createElement('div'); img.className='f-bild'; img.style.backgroundImage=`url(${storyBild(E.b)})`;
    const k=E.k||[1,0,0,1.1,0,0];
    img.style.transform=`scale(${k[0]}) translate(${k[1]}%,${k[2]}%)`;
    img.style.transition='transform 9s cubic-bezier(.25,.1,.3,1), opacity .8s ease'; img.style.opacity=0; bilder.appendChild(img);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ img.style.opacity=1; img.style.transform=`scale(${k[3]}) translate(${k[4]}%,${k[5]}%)`; }));
    if(aktuell){ const alt=aktuell; setTimeout(()=>alt.remove(),900); } aktuell=img;
    texte.innerHTML=''; fx.className='f-fx'; tipp.style.display='none';
    if(E.fx) timer.push(setTimeout(()=>{ fx.className='f-fx '+E.fx; if(E.fx==='beben'||E.fx==='blitz'){ film.classList.remove('bebt'); void film.offsetWidth; film.classList.add('bebt'); } },(E.fxAb||.3)*1000));
    if(E.s) timer.push(setTimeout(()=>sfx(E.s),(E.sAb||.3)*1000));
    // Texte erscheinen nacheinander von selbst, danach wartet die Szene auf einen Klick
    E.t.forEach((T,j)=>timer.push(setTimeout(()=>{ textEl(T,false); gezeigt=j+1; tippZeigen(); },(0.7+j*1.3)*1000)));
    if(!E.t.length) timer.push(setTimeout(()=>tippZeigen(),900));
  }
  const ende=()=>{ if(vorbei) return; vorbei=true; leeren(); document.onkeydown=null; danach(); };
  function weiter(){
    if(vorbei) return;
    if(!alleDa()){ leeren(); texte.innerHTML=''; S.szenen[i].t.forEach(T=>textEl(T,true)); gezeigt=S.szenen[i].t.length; tippZeigen(); return; }
    if(i+1>=S.szenen.length){ ende(); return; }
    zeige(i+1);
  }
  document.getElementById('sweiter').onclick=weiter;
  document.getElementById('sskip').onclick=ende;
  film.addEventListener('pointerdown',e=>{ e.preventDefault(); weiter(); });
  document.onkeydown=e=>{ if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight'){ e.preventDefault(); weiter(); } if(e.code==='Escape'){ e.preventDefault(); ende(); } };
  zeige(0);
  window.scrollTo({top:0,behavior:'smooth'});
}
