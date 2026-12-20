/* ===== Spiel-Engine: Asteroids ===== */
const ENGINE={
  controls:[{key:'left',label:'⟲'},{key:'up',label:'▲'},{key:'fire',label:'●'},{key:'right',label:'⟳'}],
  hinweis:'Drehen: ⟲ ⟳ oder ← → · Schub: ▲ oder ↑ · Schießen: Leertaste. Oder einfach auf einen Asteroiden tippen: WiKi zielt und schießt.',
  startHinweis:'Schieß den richtigen Asteroiden ab!',
  init(api){
    this.s={x:api.W/2,y:api.H/2,a:-Math.PI/2,vx:0,vy:0};
    this.schuesse=[]; this.cool=0; this.steine=[];
    this.sterne=[...Array(70)].map(()=>({x:Math.random()*api.W,y:Math.random()*api.H,s:Math.random()<.2?2:1}));
  },
  newStep(api){
    const c=api.ctx, W=api.W, H=api.H, v=api.level.tempo;
    this.schuesse=[];
    this.steine=api.wahl.map((w,i)=>{
      c.font='bold 18px '+MONO;
      const r=Math.max(40,Math.min(78,c.measureText(w.text).width/2+18));
      let x,y,n=0;
      do{ x=r+Math.random()*(W-2*r); y=r+Math.random()*(H-2*r); n++; }
      while(n<80&&(Math.hypot(x-this.s.x,y-this.s.y)<r+120||this.steine?.some?.(()=>false)));
      const a=Math.random()*Math.PI*2, sp=v*(0.12+Math.random()*0.12);
      const ecken=[...Array(12)].map((_,k)=>0.82+Math.random()*0.22);
      return {...w,x,y,r,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,rot:0,vr:(Math.random()-.5)*0.6,ecken,tot:false};
    });
    // Überlappung vermeiden
    for(let k=0;k<60;k++){ for(const a of this.steine)for(const b of this.steine){ if(a===b)continue; const d=Math.hypot(a.x-b.x,a.y-b.y); if(d<a.r+b.r+10){ a.x=a.r+Math.random()*(W-2*a.r); a.y=a.r+Math.random()*(H-2*a.r);} } }
  },
  onPointer(typ,x,y,api){
    if(typ==='down'){ this.s.a=Math.atan2(y-this.s.y,x-this.s.x); this.schiess(); }
  },
  schiess(){
    if(this.cool>0||this.schuesse.length>=4)return;
    const s=this.s; this.schuesse.push({x:s.x+Math.cos(s.a)*26,y:s.y+Math.sin(s.a)*26,vx:Math.cos(s.a)*480+s.vx,vy:Math.sin(s.a)*480+s.vy,l:1.1});
    this.cool=0.2;
  },
  update(dt,api){
    const W=api.W,H=api.H,s=this.s;
    if(api.keys.left) s.a-=3.6*dt;
    if(api.keys.right) s.a+=3.6*dt;
    this.schub=!!api.keys.up;
    if(this.schub){ s.vx+=Math.cos(s.a)*280*dt; s.vy+=Math.sin(s.a)*280*dt; }
    const sp=Math.hypot(s.vx,s.vy); if(sp>260){ s.vx*=260/sp; s.vy*=260/sp; }
    s.vx*=Math.pow(0.55,dt); s.vy*=Math.pow(0.55,dt);
    s.x=(s.x+s.vx*dt+W)%W; s.y=(s.y+s.vy*dt+H)%H;
    this.cool-=dt;
    if(api.nimm('fire')) this.schiess();
    for(const b of this.schuesse){ b.x=(b.x+b.vx*dt+W)%W; b.y=(b.y+b.vy*dt+H)%H; b.l-=dt; }
    this.schuesse=this.schuesse.filter(b=>b.l>0);
    for(const st of this.steine){
      if(st.tot)continue;
      st.x+=st.vx*dt; st.y+=st.vy*dt; st.rot+=st.vr*dt;
      if(st.x<-st.r)st.x+=W+2*st.r; if(st.x>W+st.r)st.x-=W+2*st.r;
      if(st.y<-st.r)st.y+=H+2*st.r; if(st.y>H+st.r)st.y-=H+2*st.r;
      for(const b of this.schuesse){
        if(Math.hypot(b.x-st.x,b.y-st.y)<st.r*0.9){
          st.tot=true; b.l=0;
          api.partikel(st.x,st.y,st.korrekt?['#ffd23f','#22b8a8','#ffffff']:['#c62828','#9aa7b8'],18);
          api.choose(st.korrekt,st.text); return;
        }
      }
      if(Math.hypot(s.x-st.x,s.y-st.y)<st.r*0.85+16){
        if(api.hurt('Zusammenstoß mit einem Asteroiden!')){
          const a=Math.atan2(st.y-s.y,st.x-s.x), v=Math.hypot(st.vx,st.vy)+30;
          st.vx=Math.cos(a)*v; st.vy=Math.sin(a)*v; s.vx=-Math.cos(a)*120; s.vy=-Math.sin(a)*120;
        }
      }
    }
  },
  draw(c,api){
    const W=api.W,H=api.H,s=this.s;
    c.fillStyle='#0b1424'; c.fillRect(0,0,W,H);
    for(const t of this.sterne){ c.fillStyle='#cfe3ff'; c.globalAlpha=0.4+0.6*Math.abs(Math.sin(api.animT+t.x)); c.fillRect(t.x,t.y,t.s,t.s); }
    c.globalAlpha=1;
    for(const st of this.steine){
      if(st.tot)continue;
      c.save(); c.translate(st.x,st.y); c.rotate(st.rot);
      c.beginPath();
      st.ecken.forEach((e,k)=>{ const a=k/st.ecken.length*Math.PI*2; const x=Math.cos(a)*st.r*e, y=Math.sin(a)*st.r*e; k?c.lineTo(x,y):c.moveTo(x,y); });
      c.closePath(); c.fillStyle='#3a4556'; c.fill(); c.lineWidth=3; c.strokeStyle='#9aa7b8'; c.stroke();
      c.fillStyle='#2e3746'; c.beginPath(); c.arc(-st.r*0.35,-st.r*0.4,st.r*0.12,0,Math.PI*2); c.arc(st.r*0.4,st.r*0.35,st.r*0.09,0,Math.PI*2); c.fill();
      c.restore();
      passText(c,st.text,st.r*1.75,19,10);
      c.textAlign='center'; c.textBaseline='middle';
      c.lineWidth=4; c.strokeStyle='#0b1424'; c.strokeText(st.text,st.x,st.y+1);
      c.fillStyle='#ffffff'; c.fillText(st.text,st.x,st.y+1);
    }
    c.fillStyle='#ffd23f'; for(const b of this.schuesse){ c.fillRect(b.x-2.5,b.y-2.5,5,5); }
    // Schiff: Ring + Nase, WiKi in der Mitte
    c.save(); c.translate(s.x,s.y); c.rotate(s.a);
    if(this.schub){ c.fillStyle=Math.floor(api.animT*20)%2?'#ff9f1c':'#ffd23f'; c.beginPath(); c.moveTo(-24,-7); c.lineTo(-38-Math.random()*8,0); c.lineTo(-24,7); c.fill(); }
    c.fillStyle='#22b8a8'; c.beginPath(); c.moveTo(34,0); c.lineTo(20,-10); c.lineTo(20,10); c.closePath(); c.fill();
    c.restore();
    c.strokeStyle='rgba(143,240,226,.7)'; c.lineWidth=3; c.beginPath(); c.arc(s.x,s.y,23,0,Math.PI*2); c.stroke();
    api.wiki(c,api.pose('steh'),s.x-WW*0.36,s.y-WH*0.4,0.72);
  }
};
