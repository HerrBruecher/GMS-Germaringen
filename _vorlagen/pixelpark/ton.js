/* Jahrmarkt-Musik im Dreivierteltakt und Geräusche: selbst erzeugt, abschaltbar */
const TON={an:true,c:null,takt:0,flott:1};
function tonStart(){ try{ if(!TON.c){ const A=window.AudioContext||window.webkitAudioContext; if(!A)return; TON.c=new A(); TON.m=TON.c.createGain(); TON.m.gain.value=TON.an?.45:0; TON.m.connect(TON.c.destination); TON.naechst=TON.c.currentTime+.1; setInterval(musikTakt,60); } if(TON.c.state==='suspended') TON.c.resume(); }catch(e){} }
document.addEventListener('pointerdown',tonStart,true); document.addEventListener('keydown',tonStart,true);
document.addEventListener('visibilitychange',()=>{ if(TON.c) document.hidden?TON.c.suspend():TON.c.resume(); });
document.getElementById('ton').onclick=()=>{ TON.an=!TON.an; document.getElementById('ton').textContent=TON.an?'🔊':'🔇'; if(TON.m) TON.m.gain.setTargetAtTime(TON.an?.45:0,TON.c.currentTime,.04); };
const hz=n=>440*2**((n-69)/12);
function note(typ,f,t,d,v,f2){ const o=TON.c.createOscillator(),g=TON.c.createGain(); o.type=typ; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(v,t+.012); g.gain.exponentialRampToValueAtTime(.0001,t+d); o.connect(g); g.connect(TON.m); o.start(t); o.stop(t+d+.03); }
const AKK=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69],[48,60,64,67],[50,57,62,65],[43,59,62,65],[48,60,64,67]], LAUF=[2,3,2,1,3,2, 1,2,3,2,1,2];
function musikTakt(){ const c=TON.c; if(!c||!TON.an||c.state!=='running'){ if(c) TON.naechst=Math.max(TON.naechst||0,c.currentTime+.05); return; }
  if(TON.naechst<c.currentTime) TON.naechst=c.currentTime+.05;
  while(TON.naechst<c.currentTime+.25){ const s=TON.takt++, a=AKK[(s/6|0)%8], q=s%6, t=TON.naechst; if(q===0) note('triangle',hz(a[0]),t,.4,.11); if(q===2||q===4) a.slice(1).forEach(n=>note('triangle',hz(n),t,.14,.026)); if((s/48|0)%2||q%2===0) note('sine',hz(a[LAUF[s%12]]+12),t,.2,.032); TON.naechst+=60/(138*TON.flott)/2; } }
const klang=f=>{ if(TON.c&&TON.an) f(TON.c.currentTime+.01); };
const S_KLICK=()=>klang(t=>note('triangle',720,t,.05,.06)), S_OK=()=>klang(t=>[72,76,79,84].forEach((n,i)=>note('triangle',hz(n),t+i*.08,.2,.12))), S_NEIN=()=>klang(t=>note('sawtooth',210,t,.3,.06,90)), S_GELD=()=>klang(t=>{note('sine',1180,t,.07,.1);note('sine',1570,t+.06,.13,.1);}), S_PIEP=()=>klang(t=>{note('square',1900,t,.05,.022);note('square',1900,t+.1,.05,.022);}), S_FANG=()=>klang(t=>[60,67,72,76,79,84].forEach((n,i)=>note('square',hz(n),t+i*.05,.12,.045))), S_BAU=()=>klang(t=>{for(let i=0;i<5;i++)note('square',150+i*30,t+i*.11,.05,.05);[67,72,76,79].forEach((n,i)=>note('triangle',hz(n),t+.6+i*.09,.3,.11));});
