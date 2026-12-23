/* Gemeinsamer Baustein aller Spiele: Ton auf iPad und iPhone, Hinweis zum besseren Format.
   Wird von den Bau-Skripten in jede Seite eingefügt. Einstellung vorher: window.FORMAT={tablet:'quer',handy:'hoch'} */
(function(){
  /* ---------- Ton ----------
     iPads behandeln erzeugte Klänge sonst wie Klingeltöne: Im Stumm-Modus bleibt das Spiel still, Videos aber nicht.
     „playback“ stellt den Spielton den Videos gleich. Ältere Geräte ohne audioSession brauchen dafür eine stille Audiodatei.
     Außerdem erlaubt Safari den Ton erst beim Loslassen des Fingers, nicht schon beim Auflegen. */
  let ctx=null,stumm=null;
  const apple=/iP(ad|hone|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
  try{ if(navigator.audioSession) navigator.audioSession.type='playback'; }catch(e){}
  function still(){ // eine Sekunde Stille als WAV
    const n=8000,b=new ArrayBuffer(44+n),d=new DataView(b),t=(o,s)=>[...s].forEach((c,i)=>d.setUint8(o+i,c.charCodeAt(0)));
    t(0,'RIFF');d.setUint32(4,36+n,true);t(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);t(36,'data');d.setUint32(40,n,true);
    for(let i=0;i<n;i++) d.setUint8(44+i,128);
    const a=document.createElement('audio'); a.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'})); a.loop=true; a.setAttribute('playsinline',''); return a;
  }
  function wecken(){
    if(!ctx||document.hidden) return;
    if(ctx.state!=='running') try{ const p=ctx.resume(); if(p&&p.catch) p.catch(()=>{}); }catch(e){}
    if(apple&&!navigator.audioSession){ if(!stumm) stumm=still(); if(stumm.paused){ const p=stumm.play(); if(p&&p.catch) p.catch(()=>{}); } }
  }
  window.tonFrei=c=>{ ctx=c; wecken(); };
  for(const e of ['pointerup','touchend','click','keydown']) document.addEventListener(e,()=>{ wecken(); setTimeout(wecken,0); },true);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(stumm) stumm.pause(); } else wecken(); });

  /* ---------- Kein versehentliches Heranzoomen ----------
     Doppeltippen neben einen Knopf zoomt sonst auf dem iPad die ganze Seite heran. Auf Spielseiten auch kein Zoomen mit zwei Fingern,
     weil man dort mit beiden Daumen spielt. Quizze dürfen weiter vergrößert werden. */
  const stil=document.createElement('style'); stil.textContent='html,body,body *{touch-action:manipulation}'; document.head.prepend(stil);
  let letzter=0;
  document.addEventListener('touchend',e=>{ const jetzt=Date.now(), frei=!(e.target.closest&&e.target.closest('a,button,input,select,textarea,label,summary,canvas,svg,[onclick]')); if(frei&&jetzt-letzter<450&&e.cancelable) e.preventDefault(); letzter=jetzt; },{passive:false});
  document.addEventListener('dblclick',e=>{ if(!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
  if((window.FORMAT||{}).tablet) for(const e of ['gesturestart','gesturechange']) document.addEventListener(e,x=>x.preventDefault(),{passive:false});

  /* ---------- Hinweis zum Format ---------- */
  const F=window.FORMAT||{tablet:'quer',handy:'hoch'}, touch=()=>matchMedia('(pointer:coarse)').matches;
  let zu=false,kasten=null,uhr=0;
  function pruefen(){
    const art=Math.min(innerWidth,innerHeight)<560&&Math.min(screen.width,screen.height)<560?'handy':'tablet', soll=F[art], ist=innerWidth>innerHeight?'quer':'hoch';
    const zeig=!zu&&touch()&&soll&&soll!==ist&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||'');
    if(!zeig){ if(kasten) kasten.remove(); kasten=null; return; }
    const text=`Dreh dein ${art==='handy'?'Handy':'Tablet'}: Im <b>${soll==='quer'?'Querformat':'Hochformat'}</b> klappt es hier besser.`;
    if(!kasten){ kasten=document.createElement('div'); kasten.id='drehhinweis'; kasten.setAttribute('role','status');
      kasten.style.cssText='position:fixed;left:50%;top:calc(5px + env(safe-area-inset-top,0px));transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100vw - 20px);box-sizing:border-box;background:#1d2433;color:#fff;border-radius:14px;padding:8px 8px 8px 14px;font:500 16px/1.35 system-ui,-apple-system,sans-serif;box-shadow:0 6px 22px #0008';
      document.body.append(kasten); clearTimeout(uhr); uhr=setTimeout(()=>{ zu=true; pruefen(); },10000); }
    kasten.innerHTML=`<span aria-hidden="true" style="font-size:24px">🔄</span><span>${text}</span><button aria-label="Hinweis schließen" style="flex:none;width:44px;height:44px;border:0;border-radius:10px;background:#ffffff26;color:#fff;font:700 18px system-ui;cursor:pointer">✕</button>`;
    kasten.querySelector('button').onclick=()=>{ zu=true; pruefen(); };
  }
  addEventListener('resize',pruefen); addEventListener('orientationchange',()=>setTimeout(pruefen,250));
  document.readyState==='loading'?addEventListener('DOMContentLoaded',pruefen):pruefen();
})();
