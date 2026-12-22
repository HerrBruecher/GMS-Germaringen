/* Geräusche und ruhige Hintergrundmusik, alles im Browser erzeugt */
let A=null,aus=false,mix=null,uhr=0;
export const tonAn=()=>{if(A){window.tonFrei?.(A);return}try{A=new(window.AudioContext||window.webkitAudioContext)();mix=A.createGain();mix.gain.value=aus?0:1;mix.connect(A.destination);window.tonFrei?.(A);uhr=setInterval(musik,600)}catch(e){A=null}};
export const tonUm=()=>{aus=!aus;if(mix)mix.gain.value=aus?0:1;return !aus};
export const tonPause=p=>{if(A)p?A.suspend():window.tonFrei?.(A)};
function note(f,t,d,v,art='sine'){if(!A)return;const o=A.createOscillator(),g=A.createGain();o.type=art;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(mix);o.start(t);o.stop(t+d+.05)}
export function ton(n){if(!A)return;const t=A.currentTime;
  if(n==='gut')[523,659,784].forEach((f,i)=>note(f,t+i*.08,.35,.12,'triangle'));
  else if(n==='falsch')[247,208].forEach((f,i)=>note(f,t+i*.13,.3,.1,'triangle'));
  else if(n==='klick')note(880,t,.08,.05);else if(n==='schritt')note(95+Math.random()*25,t,.07,.05);
  else if(n==='tuer')[196,262,330,392,523].forEach((f,i)=>note(f,t+i*.12,.7,.1,'triangle'));
  else if(n==='sieg')[523,659,784,1047,784,1047,1319].forEach((f,i)=>note(f,t+i*.14,.6,.12,'triangle'))}
const AK=[[220,262,330,392],[175,220,262,349],[131,196,262,330],[196,247,294,392]];let s=0;
function musik(){if(party||!A||A.state!=='running'||aus)return;const a=AK[(s>>4)%4],t=A.currentTime+.05;if(s%16===0){note(a[0]/2,t,8,.045);note(a[2]/2,t,8,.025)}if([0,3,6,8,11,14].includes(s%16))note(a[(s*7+(s>>3))%4]*(s%5?1:2),t,2.4,.028);s++}

/* ---------- Partymusik: eigenes Stück, 124 Schläge pro Minute ---------- */
let party=null;const BPM=124,S16=60/BPM/4;
const rausch=()=>{const b=A.createBuffer(1,A.sampleRate*.3,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b};
function schlag(t,v){const o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+.11);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(g).connect(party.aus);o.start(t);o.stop(t+.3)}
function zisch(t,v,f,d){const q=A.createBufferSource(),h=A.createBiquadFilter(),g=A.createGain();q.buffer=party.rausch;h.type=f>4000?'highpass':'bandpass';h.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);q.connect(h).connect(g).connect(party.aus);q.start(t);q.stop(t+d+.02)}
function synth(m,t,d,v,art,cut){const o=A.createOscillator(),f=A.createBiquadFilter(),g=A.createGain();o.type=art;o.frequency.value=440*Math.pow(2,(m-69)/12);f.type='lowpass';f.frequency.setValueAtTime(cut*2.2,t);f.frequency.exponentialRampToValueAtTime(cut,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.setValueAtTime(v,t+d*.55);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f).connect(g).connect(party.aus);o.start(t);o.stop(t+d+.02)}
const AKK=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]; // a-Moll, F, C, G
const MEL=[[76,0,0,74,0,0,72,0,74,0,76,0,79,0,76,0],[77,0,0,76,0,0,72,0,69,0,72,0,77,0,76,0],[76,0,0,79,0,0,76,0,72,0,74,0,76,0,72,0],[74,0,0,71,0,0,74,0,79,0,77,0,74,0,71,0]];
function takt16(i,t){const s=i%16,b=(i/16|0),a=AKK[b%4],voll=b>=2,mel=b>=4;
  if(s%4===0)schlag(t,.55);if(voll&&s%8===4)zisch(t,.2,1800,.16);if(s%4===2)zisch(t,.09,8000,.07);if(voll&&s%2===1)zisch(t,.03,9500,.03);
  if(s%4!==0)synth(a[0]-24+(s%8===7?12:0),t,S16*.95,.2,'sawtooth',340);
  if(voll&&[2,5,10,13].includes(s))a.forEach(m=>synth(m+12,t,S16*1.6,.045,'sawtooth',1500));
  const n=MEL[b%4][s];if(mel&&n){synth(n,t,S16*1.8,.075,'square',2300);if((b>>3)%2)synth(n+12,t,S16*1.4,.03,'triangle',4000)}
  if(b%8===7&&s>=8)zisch(t,.03+.016*(s-8),2600,.09)}
export function partyAn(){if(party)return;party={t0:performance.now()/1000,i:0};if(!A)return;party.rausch=rausch();const k=A.createDynamicsCompressor();party.aus=A.createGain();party.aus.gain.value=.62;party.aus.connect(k).connect(mix);party.start=A.currentTime+.12;party.uhr=setInterval(()=>{if(A.state!=='running')return;while(party&&party.start+party.i*S16<A.currentTime+.35){const t=party.start+party.i*S16;if(t>A.currentTime-.02)takt16(party.i,Math.max(t,A.currentTime));party.i++}},70)}
export const partySchlag=()=>!party?0:Math.max(0,(A&&party.start&&A.state==='running'?A.currentTime-party.start:performance.now()/1000-party.t0)*BPM/60);
export function partyAus(){if(!party)return;clearInterval(party.uhr);const g=party.aus;if(g&&A){g.gain.setTargetAtTime(0,A.currentTime,.5);setTimeout(()=>g.disconnect(),2500)}party=null}
/* nur zum Testen: Stück ohne Lautsprecher berechnen */
export async function partyProbe(sek){const a0=A,m0=mix,p0=party;A=new OfflineAudioContext(1,44100*sek,44100);mix=A.createGain();mix.connect(A.destination);party={rausch:rausch()};const k=A.createDynamicsCompressor();party.aus=A.createGain();party.aus.gain.value=.62;party.aus.connect(k).connect(mix);for(let i=0;i*S16<sek-.3;i++)takt16(i,i*S16+.05);const b=await A.startRendering();A=a0;mix=m0;party=p0;return Array.from(b.getChannelData(0))}
