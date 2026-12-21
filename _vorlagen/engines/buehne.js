/* ===== Spiel-Engine: Bühne (Vortrag vor Publikum) ===== */
const ENGINE={
  controls:[{key:'left',label:'◀'},{key:'up',label:'🎤 Sagen'},{key:'right',label:'▶'}],
  hinweis:'Laufen: ◀ ▶ oder Pfeiltasten. Stell dich unter die richtige Antwort und sag sie mit 🎤 (Leertaste oder ▲). Du kannst auch auf die Antwort tippen. Weich den Papierkugeln aus!',
  startHinweis:'Stell dich unter die richtige Antwort und drück 🎤!',
  spaceKey:'up',
  init(api){ this.x=api.W/2; this.ziel=null; this.balle=[]; this.bT=2.6; this.boden=api.H-112; this.leute=[...Array(Math.ceil(api.W/62))].map((_,i)=>({x:i*62+30+(i%2)*4,f:['#5b3a78','#3f5f8f','#7a4a3a','#3f7f6a'][i%4],p:Math.random()*6})); },
  newStep(api){ this.geduld=api.level.zeit||30; this.ziel=null; },
  slot(api){ return api.W/api.wahl.length; },
  sage(api,i){ const w=api.wahl[i]; if(!w) return; api.partikel((i+.5)*this.slot(api),this.boden-40,w.korrekt?['#ffd23f','#22b8a8','#8ff0e2']:['#c62828','#ff8a80']); api.choose(w.korrekt,w.text); },
  onPointer(typ,x,y,api){ if(typ!=='down') return; const i=Math.floor(x/this.slot(api)); if(y<130){ this.ziel=(i+.5)*this.slot(api); this.sagen=i; } else { this.ziel=x; this.sagen=null; } },
  update(dt,api){
    const v=250;
    if(api.keys.left){ this.x-=v*dt; this.ziel=null; } if(api.keys.right){ this.x+=v*dt; this.ziel=null; }
    if(this.ziel!=null){ const d=this.ziel-this.x; this.x+=Math.sign(d)*Math.min(Math.abs(d),v*1.25*dt); if(Math.abs(d)<4){ this.ziel=null; if(this.sagen!=null){ const i=this.sagen; this.sagen=null; this.sage(api,i); return; } } }
    this.x=Math.max(26,Math.min(api.W-26,this.x));
    if(api.nimm('up')){ this.sage(api,Math.min(api.wahl.length-1,Math.floor(this.x/this.slot(api)))); return; }
    this.geduld-=dt;
    if(this.geduld<=0){ this.geduld=api.level.zeit||30; api.unverwundbar=0; api.hurt('Das Publikum wird unruhig: Du hast zu lange gewartet!'); return; }
    this.bT-=dt;
    if(this.bT<=0){ const zx=this.x+(Math.random()-.5)*150, sx=30+Math.random()*(api.W-60), T=1.7*100/(api.level.tempoRoh||100); this.balle.push({sx,zx:Math.max(20,Math.min(api.W-20,zx)),t:0,T}); this.bT=(api.level.pause||3)*(.75+Math.random()*.5); }
    for(const b of this.balle){ b.t+=dt; const u=b.t/b.T; b.x=b.sx+(b.zx-b.sx)*u; b.y=api.H-60+(this.boden-24-(api.H-60))*u-190*Math.sin(Math.PI*Math.min(1,u)); if(u>=.93&&u<1.05&&!b.weg&&Math.abs(b.x-this.x)<34){ b.weg=true; api.partikel(b.x,b.y,['#ffffff','#cfd6df']); api.hurt('Eine Papierkugel hat WiKi getroffen!'); } }
    this.balle=this.balle.filter(b=>!b.weg&&b.t<b.T*1.12);
  },
  draw(c,api){
    const W=api.W,H=api.H,s=this.slot(api),bd=this.boden,i0=Math.min(api.wahl.length-1,Math.floor(this.x/s));
    c.fillStyle='#24142e'; c.fillRect(0,0,W,H);
    c.fillStyle='#8f2438'; for(let x=0;x<W;x+=30){ c.fillStyle=(x/30)%2?'#7c1f2b':'#8f2438'; c.fillRect(x,0,30,18); }
    api.wahl.forEach((w,i)=>{ const m=(i+.5)*s; if(i===i0){ c.fillStyle='rgba(255,233,168,.22)'; c.beginPath(); c.moveTo(m-20,20); c.lineTo(m+20,20); c.lineTo(m+s*.42,bd+6); c.lineTo(m-s*.42,bd+6); c.fill(); } api.ctx.font='bold 20px '+MONO; const bw=Math.min(s-14,Math.max(96,c.measureText(w.text).width+24)); c.strokeStyle='#cbb8d6'; c.lineWidth=2; c.beginPath(); c.moveTo(m-bw/3,18); c.lineTo(m-bw/3,52); c.moveTo(m+bw/3,18); c.lineTo(m+bw/3,52); c.stroke(); zeichneBox(c,m-bw/2,52,bw,50,w.text,{groesse:20,fill:i===i0?'#fff3c4':'#ffffff',rand:i===i0?'#ffb300':'#217346'}); });
    c.fillStyle='#8a5a36'; c.fillRect(0,bd,W,8); c.fillStyle='#6b4226'; c.fillRect(0,bd+8,W,H-bd);
    const sk=1.25; api.wiki(c,api.pose((api.keys.left||api.keys.right||this.ziel!=null)?(Math.floor(api.animT*8)%2?'lauf1':'lauf2'):'steh'),this.x-WW*sk/2,bd-WH*sk+4,sk);
    const g=Math.max(0,this.geduld/(api.level.zeit||30));
    for(const l of this.leute){ const y=H-44+Math.sin(api.animT*(api.froh>0?14:2)+l.p)*(api.froh>0?6:1.5); c.fillStyle=l.f; c.beginPath(); c.arc(l.x,y,19,0,Math.PI*2); c.fill(); rundRect(c,l.x-26,y+15,52,50,14); c.fill(); if(api.froh>0){ c.fillStyle='#f0c0a8'; c.beginPath(); c.arc(l.x-24,y-14,7,0,7); c.arc(l.x+24,y-14,7,0,7); c.fill(); } }
    for(const b of this.balle){ c.fillStyle='rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(b.zx,bd+3,16*Math.min(1,b.t/b.T),4,0,0,7); c.fill(); c.fillStyle='#f4f6f9'; c.strokeStyle='#8d98a8'; c.lineWidth=2; c.beginPath(); for(let k=0;k<8;k++){ const a=k*Math.PI/4+b.t*5,r=k%2?11:14; c.lineTo(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r); } c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle='rgba(0,0,0,.45)'; c.fillRect(10,H-14,W-20,8); c.fillStyle=g>.4?'#ffd23f':'#ff6b6b'; c.fillRect(10,H-14,(W-20)*g,8);
  }
};
