/* Geräusche und ruhige Hintergrundmusik, alles im Browser erzeugt */
let A=null,aus=false,mix=null,uhr=0;
export const tonAn=()=>{if(A)return;try{A=new(window.AudioContext||window.webkitAudioContext)();mix=A.createGain();mix.gain.value=aus?0:1;mix.connect(A.destination);A.resume();uhr=setInterval(musik,600)}catch(e){A=null}};
export const tonUm=()=>{aus=!aus;if(mix)mix.gain.value=aus?0:1;return !aus};
export const tonPause=p=>{if(A)p?A.suspend():A.resume()};
function note(f,t,d,v,art='sine'){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=art;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(mix);o.start(t);o.stop(t+d+.05)}
export function ton(n){if(!A)return;const t=A.currentTime;
  if(n==='gut')[523,659,784].forEach((f,i)=>note(f,t+i*.08,.35,.12,'triangle'));
  else if(n==='falsch')[247,208].forEach((f,i)=>note(f,t+i*.13,.3,.1,'triangle'));
  else if(n==='klick')note(880,t,.08,.05);else if(n==='schritt')note(95+Math.random()*25,t,.07,.05);
  else if(n==='tuer')[196,262,330,392,523].forEach((f,i)=>note(f,t+i*.12,.7,.1,'triangle'));
  else if(n==='sieg')[523,659,784,1047,784,1047,1319].forEach((f,i)=>note(f,t+i*.14,.6,.12,'triangle'))}
const AK=[[220,262,330,392],[175,220,262,349],[131,196,262,330],[196,247,294,392]];let s=0;
function musik(){if(!A||A.state!=='running'||aus)return;const a=AK[(s>>4)%4],t=A.currentTime+.05;if(s%16===0){note(a[0]/2,t,8,.045);note(a[2]/2,t,8,.025)}if([0,3,6,8,11,14].includes(s%16))note(a[(s*7+(s>>3))%4]*(s%5?1:2),t,2.4,.028);s++}
