/* Musik und Geräusche, alles live erzeugt */
let ctx=null, haupt=null, musikG=null, uhr=0, schritt=0, naechste=0, stil=null, rausch=null; export const ton={an:true};
const noten=t=>t.trim().split(/\s+/).flatMap(n=>{ const [a,l]=n.split('/'), k=+(l||1); return [a==='-'?null:[+a,k],...Array(k-1).fill(null)]; });
const HB=noten('-2/2 -3/2 0/4 -1/6 -3 -3 -2/2 -3/2 1/4 0/6 -3 -3 4/2 2/2 0/4 -1/2 -2/4 3 3 2/2 0/2 1/4 0/6 -3 -3'), HBA=[0,0,4,4,4,4,0,0,0,0,3,3,0,4,0,0];
const DUR=[0,2,4,5,7,9,11], hz=(st,g)=>{ const o=Math.floor(st/7); return 440*2**((g+DUR[((st%7)+7)%7]+12*o-69)/12); };
const M=(s,l=1)=>noten(s).map(x=>x);
const STIL={
  titel:{bpm:112,g:60,akk:[0,5,3,4],mel:M('4 - 2 - 4 5 4 - 2 - 0 - 2/2 - - 3 - 5 - 7 5 3 - 4/2 5 4 2/2 - -'),lead:'triangle',drum:1,bass:'triangle'},
  kind:{bpm:126,g:72,akk:[0,3,4,0],mel:M('4 4 2 - 4 - 7 - 5 3 5 - 7 - 5 - 4 6 8 - 6 - 4 - 7 4 2 4 0/2 - -'),lead:'triangle',drum:1,bass:'triangle'},
  jugend:{bpm:126,g:57,akk:[0,4,5,3],mel:M('7 7 - 7 9 - 7 - 8 8 - 8 6 - 4 - 7 7 - 9 9 - 11 - 10 - 9 - 7/2 - -'),lead:'square',drum:3,bass:'sawtooth',stark:1},
  uni:{bpm:126,g:62,akk:[0,5,1,4],mel:M('0 2 4 6 - 4 2 - 5 - 4 2 5 - - - 1 3 5 7 - 5 3 - 6 - 5 4 1/2 - -'),lead:'triangle',drum:2,bass:'triangle'},
  party:{bpm:102,g:57,akk:[0,5,3,4],mel:M('7 - - 9 - - 7 - 5 - - 7 - - 4 - 3 - - 5 - - 7 - 8 - 7 - 6 - 4 -'),lead:'triangle',drum:5,bass:'sawtooth',pump:1},
  vielfalt:{bpm:126,g:60,akk:[0,3,5,4],mel:M('4 5 7 - 9 - 7 5 7 - 5 - 3 - 5 - 7 9 11 - 9 - 7 - 8 - 6 - 4 5 6 -'),lead:'triangle',drum:3,bass:'triangle'},
  ski:{bpm:126,g:64,akk:[0,4,5,3],mel:M('0 4 7 4 9 4 7 4 1 4 6 4 8 4 6 4 0 5 7 5 9 5 7 5 0 3 5 3 7 3 5 3'),lead:'triangle',drum:4,bass:'sawtooth'},
  familie:{bpm:126,g:60,akk:[0,5,3,4],mel:M('4/2 7 - 9 - 7 - 5/2 7 - 9 - - - 3/2 5 - 7 - 9 - 8 - 7 - 6 - 4 -'),lead:'triangle',drum:3,bass:'triangle'},
  leise:{bpm:84,g:67,akk:HBA,halb:1,mel:HB,lead:'triangle',drum:0,bass:'triangle'},
  fest:{bpm:126,g:67,akk:HBA,halb:1,mel:HB,lead:'square',drum:4,bass:'sawtooth',pump:1}
};
function start(){ if(ctx) return; const A=window.AudioContext||window.webkitAudioContext; if(!A) return; ctx=new A(); haupt=ctx.createGain(); const k=ctx.createDynamicsCompressor(); haupt.connect(k); k.connect(ctx.destination); haupt.gain.value=ton.an?.8:0; musikG=ctx.createGain(); musikG.gain.value=.55; musikG.connect(haupt); const n=ctx.sampleRate; rausch=ctx.createBuffer(1,n,n); const d=rausch.getChannelData(0); for(let i=0;i<n;i++) d[i]=Math.random()*2-1; }
function osz(typ,f,t,l,v,z,f2){ const o=ctx.createOscillator(), g=ctx.createGain(); o.type=typ; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+l); g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(v,t+.008); g.gain.exponentialRampToValueAtTime(.0001,t+l); o.connect(g); g.connect(z); o.start(t); o.stop(t+l+.02); }
function ra(t,l,v,z,f,f2,typ='bandpass'){ const s=ctx.createBufferSource(), q=ctx.createBiquadFilter(), g=ctx.createGain(); s.buffer=rausch; s.loop=true; q.type=typ; q.frequency.setValueAtTime(f,t); q.frequency.exponentialRampToValueAtTime(f2||f,t+l); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0001,t+l); s.connect(q); q.connect(g); g.connect(z); s.start(t,Math.random()*.5); s.stop(t+l+.02); }
function takt(){ if(!ctx||!stil||ctx.state!=='running') return; const a=60/stil.bpm/2; if(naechste<ctx.currentTime-.3) naechste=ctx.currentTime+.05; while(naechste<ctx.currentTime+.18){ const i=schritt, t=naechste, z=musikG, S=stil, ak=S.akk[Math.floor(i/(S.halb?4:8))%S.akk.length], m=S.mel[i%S.mel.length], D=S.drum;
  if(m){ const f=hz(m[0],S.g+(S.g<66?12:0)), l=a*m[1]*.95; osz(S.lead,f,t,l,S.lead==='triangle'?.17:.055,z); if(S.lead!=='triangle') osz(S.lead,f*1.006,t,l,.04,z); else osz('sine',f*2,t,l*.6,.05,z); }
  if(D>=4){ osz('sawtooth',hz(ak,S.g-24)*(i%2?2:1),t,a*.8,.1,z); } else if(i%2===0) osz(S.bass,hz(ak,S.g-(S.g>66?24:12))*(S.bass==='triangle'?.5:.5),t,a*1.7,S.bass==='triangle'?.24:.1,z);
  if(S.stark&&i%2===0) for(const s of [0,4]) osz('sawtooth',hz(ak+s,S.g-12),t,a*1.6,.05,z);
  if(S.pump&&i%2) for(const s of [0,2,4]) osz('sawtooth',hz(ak+s,S.g),t,a*.5,.032,z); else if(!S.stark&&i%8===0&&D<4) for(const s of [0,2,4]) osz('triangle',hz(ak+s,S.g),t,a*7,.045,z);
  if(D===5){ if(i%4===0) osz('sine',130,t,.16,.6,z,42); if(i%8===3||i%8===6){ ra(t,.13,.26,z,1500,900); osz('triangle',220,t,.07,.12,z,150); } ra(t,.03,i%2?.09:.04,z,8500,7000,'highpass'); }
  else if(D){ if(D>=4?i%2===0:D===3?(i%8===0||i%8===3||i%8===4):i%8===0||(D===2&&i%8===5)) osz('sine',D>=4?140:120,t,.14,D>=4?.6:.42,z,42); if(D>1&&i%4===2) ra(t,.12,.22,z,1700,1100); ra(t,.035,(i%2?.1:.05)*Math.min(1.2,D/2),z,8500,7000,'highpass'); }
  schritt++; naechste+=a; } }
export function musik(n){ start(); if(!ctx) return; const s=n?STIL[n]:null; if(s===stil) return; const weiter=stil&&s&&stil.bpm===s.bpm; stil=s; if(!weiter||n==='fest'){ schritt=0; naechste=ctx.currentTime+.06; } else schritt=Math.ceil(schritt/8)*8===schritt?schritt:schritt; if(!uhr) uhr=setInterval(takt,40); }
export const beat=()=>ctx&&stil&&ctx.state==='running'?(schritt+(ctx.currentTime-naechste)/(60/stil.bpm/2))/2:performance.now()/1000*2.1;
export function wecken(){ start(); if(ctx&&ctx.state!=='running') ctx.resume().catch(()=>{}); }
export function schalter(){ ton.an=!ton.an; wecken(); if(haupt) haupt.gain.setTargetAtTime(ton.an?.8:0,ctx.currentTime,.03); return ton.an; }
export function schlafen(){ if(ctx&&ctx.state==='running') ctx.suspend(); }
let kette=0, ketteT=0;
export function sfx(n){ if(!ctx||ctx.state!=='running'||!ton.an) return; const t=ctx.currentTime, z=haupt;
  if(n==='stern'){ kette=t-ketteT<.5?Math.min(kette+1,14):0; ketteT=t; osz('triangle',hz(kette,79),t,.1,.09,z); }
  else if(n==='kerze'){ [0,4,7].forEach((s,i)=>osz('triangle',hz(s,79),t+i*.045,.22,.15,z)); ra(t,.12,.08,z,6000,9000,'highpass'); }
  else if(n==='sprung'){ osz('sine',260,t,.2,.16,z,620); }
  else if(n==='spur'){ ra(t,.09,.09,z,900,2200); }
  else if(n==='rums'){ osz('sine',170,t,.3,.5,z,45); ra(t,.18,.35,z,900,250,'lowpass'); osz('square',210,t,.22,.07,z,90); }
  else if(n==='tapp'){ ra(t,.05,.3,z,1800,700); osz('sine',190,t,.12,.25,z,80); }
  else if(n==='wachs'){ osz('sawtooth',70,t,.7,.2,z,210); [0,4,7,11,14].forEach((s,i)=>osz('triangle',hz(s,60),t+i*.07,.35,.1,z)); }
  else if(n==='karte'){ [0,2,4,7,9,11].forEach((s,i)=>osz('sine',hz(s,76),t+i*.05,.4,.1,z)); }
  else if(n==='drache'){ osz('sawtooth',95,t,1,.22,z,48); osz('sawtooth',143,t,.8,.12,z,60); ra(t,.9,.3,z,700,200); }
  else if(n==='feuer'){ ra(t,.4,.22,z,1400,350); }
  else if(n==='box'){ ra(t,.35,.6,z,2600,300,'lowpass'); osz('sine',120,t,.35,.5,z,40); [0,2,4,7,9,11,14].forEach((s,i)=>osz('square',hz(s,72),t+.1+i*.06,.22,.06,z)); }
  else if(n==='tick'){ osz('square',880,t,.08,.12,z); }
  else if(n==='gong'){ for(const f of [196,392,523,784]) osz('sine',f,t,2.4,.16,z); ra(t,1.4,.3,z,1100,1700); }
  else if(n==='puff'){ ra(t,.16,.14,z,700,300); }
  else if(n==='rakete'){ osz('sine',500,t,.4,.06,z,1700); ra(t+.42,.6,.4,z,900,120,'lowpass'); for(let i=0;i<6;i++) ra(t+.52+i*.06,.03,.1,z,5200,3500,'highpass'); }
  else if(n==='jubel'){ ra(t,1.6,.22,z,1100,1700); for(let i=0;i<9;i++) osz('triangle',480+Math.random()*500,t+Math.random()*.7,.3,.03,z,900+Math.random()*500); }
  else if(n==='klick'){ osz('triangle',620,t,.07,.12,z,840); } }
/* Pusten: misst nur die Lautstärke, nichts wird aufgenommen oder verschickt */
export async function mikro(){ start(); const strom=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}); if(ctx.state!=='running') await ctx.resume(); const q=ctx.createMediaStreamSource(strom), a=ctx.createAnalyser(); a.fftSize=1024; a.smoothingTimeConstant=.4; q.connect(a); const d=new Float32Array(1024); let ruhe=0, n=0, t0=performance.now();
  return { kraft(){ a.getFloatTimeDomainData(d); let s=0; for(const v of d) s+=v*v; s=Math.sqrt(s/1024); if(performance.now()-t0<450){ ruhe=Math.max(ruhe,s); n++; return 0; } const schwelle=Math.min(.16,Math.max(.03,ruhe*1.5)); return Math.max(0,Math.min(1,(s-schwelle)/.12)); }, zu(){ strom.getTracks().forEach(x=>x.stop()); q.disconnect(); } }; }
