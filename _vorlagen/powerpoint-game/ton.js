/* Musik und Geräusche: selbst erzeugt, abschaltbar */
const TON={an:true,c:null,thema:0,takt:0,uhr:null};
function tonStart(){ try{ if(!TON.c){ const A=window.AudioContext||window.webkitAudioContext; if(!A)return; TON.c=new A(); TON.m=TON.c.createGain(); TON.m.gain.value=TON.an?.5:0; TON.m.connect(TON.c.destination); TON.naechst=TON.c.currentTime+.1; TON.uhr=setInterval(musikTakt,60); } if(TON.c.state==='suspended') TON.c.resume(); }catch(e){} }
document.addEventListener('pointerdown',tonStart,true); document.addEventListener('keydown',tonStart,true);
document.addEventListener('visibilitychange',()=>{ if(TON.c) document.hidden?TON.c.suspend():TON.c.resume(); });
document.getElementById('ton').onclick=()=>{ TON.an=!TON.an; document.getElementById('ton').textContent=TON.an?'🔊':'🔇'; if(TON.m) TON.m.gain.setTargetAtTime(TON.an?.5:0,TON.c.currentTime,.04); };
const hz=n=>440*2**((n-69)/12);
function note(typ,f,t,d,v,f2){ const o=TON.c.createOscillator(),g=TON.c.createGain(); o.type=typ; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(TON.m); o.start(t); o.stop(t+d+.03); }
const AKK=[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[[50,53,57],[46,50,53],[53,57,60],[48,52,55]],[[52,55,59],[48,52,55],[55,59,62],[50,54,57]],[[57,60,64],[52,55,59],[53,57,60],[52,56,59]]];
function musikTakt(){ const c=TON.c; if(!c||!TON.an||c.state!=='running'){ if(c) TON.naechst=Math.max(TON.naechst,c.currentTime+.05); return; }
  if(TON.naechst<c.currentTime) TON.naechst=c.currentTime+.05;
  while(TON.naechst<c.currentTime+.25){ const s=TON.takt++, a=AKK[TON.thema%4][(s>>4)%4], t=TON.naechst; if(s%8===0) note('triangle',hz(a[0]-12),t,.55,.10); if(s%2===0) note('square',hz(a[(s>>1)%3]+12),t,.13,.013); if(s%16===8) note('triangle',hz(a[1]),t,.5,.04); TON.naechst+=60/(92+(TON.thema%4)*5)/4; } }
const klang=(f)=>{ if(TON.c&&TON.an) f(TON.c.currentTime+.01); };
const S_KLICK=()=>klang(t=>note('square',620,t,.05,.03)), S_OK=()=>klang(t=>[72,76,79,84].forEach((n,i)=>note('square',hz(n),t+i*.08,.16,.06))), S_NEIN=()=>klang(t=>note('sawtooth',210,t,.3,.07,90)), S_TUER=()=>klang(t=>{note('sawtooth',90,t,.7,.06,160);[67,72,76,79,84].forEach((n,i)=>note('triangle',hz(n),t+.3+i*.1,.3,.09));}), S_PIX=()=>klang(t=>note('square',980,t,.07,.04,1400)), S_HUPF=()=>klang(t=>note('square',300,t,.14,.04,620));
