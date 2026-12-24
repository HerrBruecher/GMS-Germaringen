/* =====================================================================
   WiKi Quest, Geburtstagslevel – 8-Bit-Musik und Soundeffekte (Web Audio, ohne Dateien)
   ===================================================================== */
const AUDIO={ctx:null, an:true, master:null, musik:null, sfx:null, echo:null, track:null, timer:null};
function audioStart(){
  try{
    if(!AUDIO.ctx){
      const A=window.AudioContext||window.webkitAudioContext; if(!A) return;
      const c=new A(); AUDIO.ctx=c;
      AUDIO.master=c.createGain(); AUDIO.master.gain.value=AUDIO.an?0.55:0; AUDIO.master.connect(c.destination);
      AUDIO.musik=c.createGain(); AUDIO.musik.gain.value=0.22; AUDIO.musik.connect(AUDIO.master);
      AUDIO.sfx=c.createGain(); AUDIO.sfx.gain.value=0.5; AUDIO.sfx.connect(AUDIO.master);
      // Echo für Höhlen-Stimmung
      const d=c.createDelay(1); d.delayTime.value=0.28; const fb=c.createGain(); fb.gain.value=0.35; const wet=c.createGain(); wet.gain.value=0;
      d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(AUDIO.musik); AUDIO.echo={in:d,wet};
      const pf=c.createBiquadFilter(); pf.type='lowpass'; pf.frequency.value=900; pf.Q.value=0.7; pf.connect(AUDIO.musik); AUDIO.padFilter=pf;
      if(AUDIO.gewuenscht) musik(AUDIO.gewuenscht);
    }
    if(window.tonFrei) tonFrei(AUDIO.ctx);
  }catch(e){}
}
document.addEventListener('pointerdown',audioStart,true);
document.addEventListener('keydown',audioStart,true);
function tonAn(an){ AUDIO.an=an; if(AUDIO.master) AUDIO.master.gain.setTargetAtTime(an?0.55:0,AUDIO.ctx.currentTime,0.05); document.querySelectorAll('.tonknopf').forEach(b=>b.textContent=an?'🔊':'🔇'); }
function tonKnopf(){ return `<button class="tonknopf" onclick="tonAn(!AUDIO.an)" title="Ton an/aus">${AUDIO.an?'🔊':'🔇'}</button>`; }

/* ---------- Bausteine ---------- */
const midi=n=>440*Math.pow(2,(n-69)/12);
function osz(typ,f,start,dauer,vol,ziel,f2){
  const c=AUDIO.ctx, o=c.createOscillator(), g=c.createGain();
  o.type=typ; o.frequency.setValueAtTime(f,start); if(f2) o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),start+dauer);
  g.gain.setValueAtTime(0.0001,start); g.gain.exponentialRampToValueAtTime(vol,start+0.008); g.gain.exponentialRampToValueAtTime(0.0001,start+dauer);
  o.connect(g); g.connect(ziel); o.start(start); o.stop(start+dauer+0.02);
  return g;
}
let RAUSCH=null;
function rauschen(start,dauer,vol,ziel,filt=3000,filt2,art='bandpass'){
  const c=AUDIO.ctx;
  if(!RAUSCH){ RAUSCH=c.createBuffer(1,c.sampleRate,c.sampleRate); const d=RAUSCH.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; }
  const s=c.createBufferSource(); s.buffer=RAUSCH; const f=c.createBiquadFilter(); f.type=art; f.frequency.setValueAtTime(filt,start); if(filt2) f.frequency.exponentialRampToValueAtTime(filt2,start+dauer); f.Q.value=art==='bandpass'?1.2:0.7;
  const g=c.createGain(); g.gain.setValueAtTime(vol,start); g.gain.exponentialRampToValueAtTime(0.0001,start+dauer);
  s.connect(f); f.connect(g); g.connect(ziel); s.start(start,Math.random()*0.5); s.stop(start+dauer+0.02);
}

/* ---------- Soundeffekte ---------- */
function sfx(name){
  if(!AUDIO.ctx||!AUDIO.an) return;
  const c=AUDIO.ctx, t=c.currentTime+0.005, z=AUDIO.sfx;
  switch(name){
    case 'schwert': rauschen(t,0.13,0.5,z,4200,900); osz('square',720,t,0.06,0.08,z,260); break;
    case 'treffer': osz('square',330,t,0.09,0.22,z,110); rauschen(t,0.06,0.35,z,1800,600,'lowpass'); break;
    case 'knall': rauschen(t,0.09,0.7,z,2600,500,'lowpass'); osz('square',900,t,0.05,0.12,z,120); [1319,1568,2093].forEach((f,i)=>osz('triangle',f,t+0.05+i*0.045,0.12,0.14,z)); break;
    case 'rakete': osz('sine',500,t,0.38,0.1,z,1900); rauschen(t+0.4,0.55,0.55,z,900,120,'lowpass'); for(let i=0;i<7;i++) rauschen(t+0.5+i*0.055,0.03,0.16,z,5200+i*300,3000,'highpass'); break;
    case 'troete': osz('sawtooth',300,t,0.12,0.12,z,430); osz('square',430,t+0.1,0.28,0.1,z,415); osz('sawtooth',434,t+0.1,0.28,0.07,z,300); break;
    case 'jubel': rauschen(t,1.3,0.22,z,1100,1700); rauschen(t+0.1,1.1,0.16,z,2100,1300); for(let i=0;i<9;i++) osz('triangle',500+Math.random()*500,t+Math.random()*.6,0.3,0.035,z,900+Math.random()*500); break;
    case 'gegnerTot': [523,392,262,196].forEach((f,i)=>osz('square',f,t+i*0.045,0.06,0.16,z)); rauschen(t+0.05,0.22,0.4,z,1200,200,'lowpass'); break;
    case 'muenze': osz('square',988,t,0.06,0.15,z); osz('square',1319,t+0.06,0.16,0.15,z); break;
    case 'baustein': [523,659,784,1047,1319].forEach((f,i)=>osz('triangle',f,t+i*0.06,0.14,0.3,z)); osz('square',2093,t+0.3,0.25,0.06,z); break;
    case 'herz': osz('triangle',659,t,0.1,0.3,z); osz('triangle',988,t+0.09,0.2,0.3,z); break;
    case 'item': [392,523,659,784,1047].forEach((f,i)=>osz('square',f,t+i*0.07,0.12,0.12,z)); osz('square',1047,t+0.35,0.35,0.12,z); break;
    case 'leben': [523,659,784,1047,784,1047,1319].forEach((f,i)=>osz('square',f,t+i*0.07,0.1,0.13,z)); break;
    case 'autsch': osz('square',380,t,0.22,0.22,z,70); rauschen(t,0.1,0.3,z,900,300,'lowpass'); break;
    case 'block': osz('square',1200,t,0.05,0.1,z); osz('triangle',1800,t+0.03,0.08,0.15,z); break;
    case 'feuer': rauschen(t,0.35,0.45,z,600,2400,'lowpass'); osz('sawtooth',160,t,0.25,0.08,z,520); break;
    case 'bogen': rauschen(t,0.12,0.35,z,2600,5200); osz('triangle',420,t,0.1,0.2,z,180); break;
    case 'frosch': osz('square',170,t,0.07,0.08,z,260); osz('square',150,t+0.09,0.09,0.08,z,240); break;
    case 'katze': osz('triangle',700,t,0.16,0.12,z,980); osz('triangle',980,t+0.12,0.14,0.08,z,620); break;
    case 'hund': osz('sawtooth',340,t,0.07,0.1,z,170); rauschen(t,0.05,0.15,z,1200,400,'lowpass'); break;
    case 'nilpferd': osz('sawtooth',90,t,0.22,0.14,z,60); rauschen(t+0.22,0.2,0.45,z,400,80,'lowpass'); break;
    case 'spucken': osz('square',300,t,0.1,0.07,z,620); break;
    case 'explosion': rauschen(t,0.35,0.6,z,1500,120,'lowpass'); osz('square',140,t,0.2,0.12,z,40); break;
    case 'schritt': rauschen(t,0.03,0.05,z,1200,800,'lowpass'); break;
    case 'portal': osz('triangle',220,t,0.9,0.25,z,1760); osz('square',110,t,0.9,0.05,z,880); break;
    case 'gesperrt': osz('square',196,t,0.12,0.15,z); osz('square',147,t+0.12,0.2,0.15,z); break;
    case 'richtig': osz('square',880,t,0.07,0.12,z); osz('square',1175,t+0.05,0.1,0.12,z); break;
    case 'falsch': osz('square',165,t,0.25,0.18,z,110); break;
    case 'zauber': [523,659,784,1047,1319,1568,2093].forEach((f,i)=>osz('triangle',f,t+i*0.04,0.12,0.25,z)); rauschen(t+0.25,0.5,0.5,z,3000,300,'lowpass'); break;
    case 'bossAngriff': osz('sawtooth',110,t,0.4,0.18,z,55); rauschen(t,0.3,0.5,z,800,150,'lowpass'); break;
    case 'npc': osz('triangle',784,t,0.06,0.2,z); osz('triangle',988,t+0.07,0.08,0.2,z); break;
    case 'sieg': [523,523,523,659,784,659,784,1047].forEach((f,i)=>osz('square',f,t+[0,.12,.24,.36,.6,.84,.96,1.08][i],0.14,0.13,z)); break;
    case 'riss': rauschen(t,0.9,0.8,z,3000,120,'lowpass'); osz('sawtooth',90,t,0.8,0.25,z,30); [1400,900,600].forEach((f,i)=>osz('square',f,t+i*0.04,0.08,0.1,z,f/3)); break;
    case 'sog': rauschen(t,1.1,0.55,z,200,5000,'bandpass'); osz('sine',300,t,1.0,0.2,z,40); break;
    case 'puls': osz('sine',55,t,0.5,0.7,z,30); rauschen(t,0.3,0.15,z,300,80,'lowpass'); break;
    case 'glanz': [1568,2093,2637].forEach((f,i)=>osz('triangle',f,t+i*0.08,0.4,0.12,z)); break;
    case 'kaufen': osz('square',1319,t,0.05,0.12,z); osz('square',1760,t+0.05,0.12,0.12,z); break;
  }
}

/* ---------- Musik ---------- */
function rng(seed){ return ()=>{ seed|=0; seed=seed+0x6D2B79F5|0; let t=Math.imul(seed^seed>>>15,1|seed); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const noten=t=>t.trim().split(/\s+/).flatMap(n=>{ const [a,l]=n.split('/'), k=+(l||1); return [a==='-'?null:{s:+a,l:k},...Array(k-1).fill(null)]; });
const GEBURTSTAG=noten('-2/2 -3/2 0/4 -1/6 -3 -3 -2/2 -3/2 1/4 0/6 -3 -3 4/2 2/2 0/4 -1/2 -2/4 3 3 2/2 0/2 1/4 0/6 -3 -3');
const DISCORIFF=noten('5 - 5 4 - 2 4 - 3 - 3 2 - 0 2 - 4 - 4 2 - 0 2 4 1 - 1 2 - 4/2 - 5 - 5 7 - 5 4 - 3 - 3 5 - 3 2 - 4 - 6 - 8 - 6 - 4/2 4 5 6 - -3 -3');
const TRACKS={
  titel:   {bpm:112, root:60, skala:[0,2,4,7,9],        lead:'square',   bass:'triangle', drums:'leicht', seed:11, akk:[0,3,4,0]},
  0:       {bpm:132, root:64, skala:[0,2,4,5,7,9,11],    lead:'square',   bass:'triangle', drums:'hupf',   seed:21, akk:[0,3,4,0]},   // Zellwiese: fröhlich, Dur
  1:       {bpm:108, root:62, skala:[0,1,4,5,7,8,10],    lead:'square',   bass:'triangle', drums:'wueste', seed:34, akk:[0,1,0,6]},   // Dollar-Dünen: orientalisch
  2:       {bpm:118, root:67, skala:[0,2,3,5,7,9,10],    lead:'triangle', bass:'square',   drums:'leicht', seed:47, akk:[0,3,6,4]},   // Summenwald: dorisch, Flöte
  3:       {bpm:86,  root:57, skala:[0,2,3,5,7,8,10],    lead:'triangle', bass:'triangle', drums:'tropf',  seed:58, akk:[0,5,3,4], echo:0.45}, // Zählhöhlen: Moll, Echo
  4:       {bpm:94,  root:64, skala:[0,3,5,7,10],        lead:'triangle', bass:'square',   drums:'schlurf',seed:69, akk:[0,2,3,0], vibrato:true},// Kettensümpfe: schaurig-schön
  5:       {bpm:104, root:65, skala:[0,2,4,6,7,9,11],    lead:'triangle', bass:'triangle', drums:'leicht', seed:97, akk:[0,1,4,0], echo:0.3}, // Wolkenschloss: lydisch, luftig
  6:       {bpm:150, root:60, skala:[0,2,3,5,7,8,11],    lead:'square',   bass:'sawtooth', drums:'treib',  seed:83, akk:[0,5,6,4]},   // Verweis-Vulkan: treibend
  finale:  {bpm:172, root:55, skala:[0,1,3,5,6,8,10],    lead:'square',   bass:'sawtooth', drums:'treib',  seed:131,akk:[0,5,1,4]},
  story:   {bpm:76,  root:62, skala:[0,2,3,5,7,8,10],    lead:'triangle', bass:'triangle', drums:'keine',  seed:141,akk:[0,5,3,4], echo:0.35},
  boese:   {bpm:92,  root:50, skala:[0,1,3,5,6,8,10],    lead:'square',   bass:'sawtooth', drums:'schlurf',seed:151,akk:[0,1,0,5]},
  epilog:  {bpm:96,  root:65, skala:[0,2,4,5,7,9,11],    lead:'triangle', bass:'triangle', drums:'leicht', seed:161,akk:[0,5,3,4], echo:0.25},
  ruhe:      {bpm:80,  root:62, skala:[0,2,4,7,9],        lead:'triangle', bass:'triangle', drums:'keine',    seed:171, akk:[0,3,4,0], echo:0.35, pad:true, dichte:0.55},
  bedrohung: {bpm:66,  root:45, skala:[0,1,3,5,7,8,10],   lead:'square',   bass:'sawtooth', drums:'herzschlag', seed:181, akk:[0,1,0,5], echo:0.4, pad:true, dichte:0.3},
  trauer:    {bpm:62,  root:57, skala:[0,2,3,5,7,8,10],   lead:'triangle', bass:'triangle', drums:'keine',    seed:191, akk:[0,5,3,4], echo:0.5, pad:true, dichte:0.45},
  held:      {bpm:126, root:57, skala:[0,2,3,5,7,9,10],   lead:'square',   bass:'sawtooth', drums:'treib',    seed:201, akk:[0,5,6,4], echo:0.2, pad:true, dichte:0.85},
  boss:    {bpm:164, root:57, skala:[0,1,3,5,7,8,11],    lead:'square',   bass:'sawtooth', drums:'treib',  seed:111,akk:[0,1,5,4]},
  /* Geburtstag: „Happy Birthday“ (Melodie von 1893) im Viervierteltakt, eine Harmonie je halbem Takt */
  fest:    {bpm:104, root:67, skala:[0,2,4,5,7,9,11],    lead:'triangle', bass:'triangle', drums:'leicht', seed:1, mel:GEBURTSTAG, akk:[0,0,4,4,4,4,0,0,0,0,3,3,0,4,0,0], halb:true, echo:0.25},
  wiese:   {bpm:132, root:60, skala:[0,2,4,5,7,9,11],    lead:'square',   bass:'sawtooth', drums:'hupf',   seed:77, akk:[0,3,4,0], echo:0.12},
  disco:   {bpm:124, root:67, skala:[0,2,4,5,7,9,11],    lead:'square',   bass:'oktave',   drums:'disco',  seed:1, mel:[...GEBURTSTAG,...DISCORIFF], akk:[0,0,4,4,4,4,0,0,0,0,3,3,0,4,0,0, 5,5,3,3,0,0,4,4,5,5,3,3,4,4,4,4], halb:true, echo:0.18},
  shop:    {bpm:100, root:62, skala:[0,2,4,7,9],         lead:'triangle', bass:'triangle', drums:'leicht', seed:123,akk:[0,3,4,3]},
};
function komponiere(T){
  if(T.mel) return {mel:T.mel, schritte:T.mel.length};
  const r=rng(T.seed), n=T.skala.length, takte=4, schritte=takte*8;
  const motiv=[]; let stufe=Math.floor(r()*n);
  for(let i=0;i<16;i++){
    const stark=i%4===0, ak=T.akk[Math.floor(i/8)%T.akk.length];
    if(!stark&&r()<(T.dichte!==undefined?1-T.dichte:0.18)){ motiv.push(null); continue; }
    if(stark){ stufe=ak+[0,2,4][Math.floor(r()*3)]; }
    else { stufe+=[-2,-1,-1,1,1,2,0][Math.floor(r()*7)]; }
    stufe=Math.max(-2,Math.min(n*2,stufe));
    motiv.push({s:stufe,l:r()<0.2?2:1});
  }
  // A A' B A
  const var_=motiv.map(m=>m&&r()<0.3?{s:m.s+(r()<.5?1:-1),l:m.l}:m);
  const b=[]; for(let i=0;i<16;i++){ const ak=T.akk[(2+Math.floor(i/8))%T.akk.length]; b.push(r()<0.15?null:{s:ak+[0,2,4,7][Math.floor(r()*4)]-(r()<.3?n:0),l:r()<.3?2:1}); }
  const mel=[...motiv,...var_,...b,...motiv];
  return {mel, schritte:mel.length};
}
function tonhoehe(T,stufe){ const n=T.skala.length; const okt=Math.floor(stufe/n), i=((stufe%n)+n)%n; return T.root+okt*12+T.skala[i]; }
function musik(id){
  AUDIO.gewuenscht=id;
  if(!AUDIO.ctx) return;
  if(AUDIO.track&&AUDIO.track.id===id) return;
  musikStopp();
  const T=TRACKS[id]; if(!T) return;
  const K=komponiere(T), achtel=60/T.bpm/2;
  AUDIO.echo.wet.gain.setTargetAtTime(T.echo||0,AUDIO.ctx.currentTime,0.1);
  const tr={id,T,K,schritt:0,naechste:AUDIO.ctx.currentTime+0.1};
  AUDIO.musik.gain.cancelScheduledValues(AUDIO.ctx.currentTime); AUDIO.musik.gain.setValueAtTime(0.0001,AUDIO.ctx.currentTime); AUDIO.musik.gain.linearRampToValueAtTime(0.22,AUDIO.ctx.currentTime+1.2);
  AUDIO.track=tr;
  const z=AUDIO.musik, e=AUDIO.echo.in;
  AUDIO.timer=setInterval(()=>{
    const c=AUDIO.ctx; if(!c||AUDIO.track!==tr) return;
    while(tr.naechste<c.currentTime+0.15){
      const i=tr.schritt%K.schritte, t=tr.naechste, akk=T.akk[Math.floor(i/(T.halb?4:8))%T.akk.length];
      const m=K.mel[i];
      if(m){ const f=midi(tonhoehe(T,m.s)+12), d=achtel*m.l*0.92;
        const g=osz(T.lead,f,t,d,T.lead==='square'?0.11:0.26,z); if(T.echo) g.connect(e);
      }
      // Bass: Grundton und Quinte im Wechsel
      if(T.bass==='oktave') osz('sawtooth',midi(tonhoehe(T,akk)-24+(i%2?12:0)),t,achtel*.8,0.1,z);
      else if(i%2===0){ const bs=akk+((i%8)===4?4:0); osz(T.bass,midi(tonhoehe(T,bs)-12),t,achtel*1.8,T.bass==='triangle'?0.3:0.07,z); }
      // Harmonie-Tupfer bzw. Flächenklang
      if(T.pad){ if(i%8===0) for(const st of [0,2,4]){ const o=AUDIO.ctx.createOscillator(), g=AUDIO.ctx.createGain(); o.type='sawtooth'; o.frequency.value=midi(tonhoehe(T,akk+st)); o.detune.value=(st-2)*4; g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(0.05,t+achtel*2.5); g.gain.linearRampToValueAtTime(0.0001,t+achtel*8.2); o.connect(g); g.connect(AUDIO.padFilter); o.start(t); o.stop(t+achtel*8.4); } }
      else if(i%8===0) osz('square',midi(tonhoehe(T,akk+2)),t,achtel*3,0.035,z);
      // Schlagzeug
      const dr=T.drums;
      if(dr==='treib'){ if(i%2===0) rauschen(t,0.03,0.12,z,8000,6000,'highpass'); if(i%4===0) osz('sine',120,t,0.12,0.5,z,45); if(i%8===4) rauschen(t,0.1,0.25,z,1800,900); }
      else if(dr==='disco'){ if(i%2===0) osz('sine',130,t,0.14,0.6,z,42); else rauschen(t,0.05,0.14,z,8500,7000,'highpass'); rauschen(t+achtel/2,0.02,0.05,z,9000,8000,'highpass'); if(i%4===2){ rauschen(t,0.11,0.24,z,1700,1100); rauschen(t+0.012,0.09,0.12,z,2400,1500); } for(const st of [0,2,4]) if(i%2) osz('square',midi(tonhoehe(T,akk+st)),t,achtel*.55,0.028,z); }
      else if(dr==='hupf'){ if(i%4===0) osz('sine',110,t,0.1,0.45,z,50); if(i%4===2) rauschen(t,0.04,0.12,z,7000,5000,'highpass'); if(i%8===4) rauschen(t,0.08,0.18,z,2000,1000); }
      else if(dr==='wueste'){ if([0,3,6].includes(i%8)) osz('sine',[140,180,140][[0,3,6].indexOf(i%8)],t,0.12,0.35,z,70); if(i%2===1) rauschen(t,0.02,0.06,z,9000,7000,'highpass'); }
      else if(dr==='tropf'){ if(i%16===0||i%16===11) osz('sine',1600+(i%5)*120,t,0.08,0.12,z,900); if(i%8===0) osz('sine',70,t,0.3,0.35,z,40); }
      else if(dr==='schlurf'){ if(i%4===0) osz('sine',90,t,0.18,0.35,z,40); if(i%4===2) rauschen(t,0.12,0.06,z,1200,600); }
      else if(dr==='keine'){ }
      else if(dr==='herzschlag'){ if(i%8===0||i%8===1) osz('sine',i%8?62:70,t,0.22,0.6,z,38); if(i%16===12) rauschen(t,0.4,0.06,z,400,150,'lowpass'); }
      else { if(i%4===0) osz('sine',100,t,0.08,0.3,z,50); if(i%4===2) rauschen(t,0.03,0.07,z,7000,5000,'highpass'); }
      tr.schritt++; tr.naechste+=achtel;
    }
  },30);
}
function musikStopp(){ if(AUDIO.timer) clearInterval(AUDIO.timer); AUDIO.timer=null; AUDIO.track=null; }
