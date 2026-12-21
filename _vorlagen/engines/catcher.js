/* ===== Spiel-Engine: Catcher (Fangen) ===== */
const ENGINE={
  controls:[{key:'left',label:'◀'},{key:'right',label:'▶'}],
  hinweis:'Bewegen: ◀ ▶, Pfeiltasten oder mit dem Finger über das Spielfeld ziehen. Fang den richtigen Baustein, weich den roten Fehlern aus!',
  startHinweis:'Fang den richtigen Baustein!',
  init(api){
    this.x=api.W/2; this.zielX=null; this.items=[]; this.gefahr=[]; this.gT=3; this.meldung=null;
  },
  newStep(api){
    const W=api.W, n=api.wahl.length, slot=W/n;
    const reihen=[0,1,2].sort(()=>Math.random()-.5);
    this.items=api.wahl.map((w,i)=>{
      api.ctx.font='bold 20px '+MONO;
      const bw=Math.min(slot-14,Math.max(84,api.ctx.measureText(w.text).width+24));
      return {...w,w:bw,h:42,x:i*slot+(slot-bw)/2,y:-60-reihen[i%3]*70};
    });
  },
  onPointer(typ,x,y,api){ if(typ==='down'||typ==='move') this.zielX=x; },
  update(dt,api){
    const W=api.W,H=api.H,v=api.level.tempo;
    if(api.keys.left){ this.x-=380*dt; this.zielX=null; }
    if(api.keys.right){ this.x+=380*dt; this.zielX=null; }
    if(this.zielX!==null){ const d=this.zielX-this.x; this.x+=Math.sign(d)*Math.min(Math.abs(d),460*dt); }
    this.x=Math.max(30,Math.min(W-30,this.x));
    const fangY=H-WH-14;
    for(const it of this.items){
      it.y+=v*0.42*dt;
      if(it.y+it.h>=fangY&&it.y<fangY+20&&this.x>it.x-10&&this.x<it.x+it.w+10){
        api.partikel(this.x,fangY,it.korrekt?['#ffd23f','#22b8a8','#217346']:['#c62828','#ff8a80']);
        this.items=[]; api.choose(it.korrekt,it.text); return;
      }
    }
    if(this.items.length&&this.items.every(it=>it.y>H)){ this.meldung={t:1.4,txt:'Verpasst! Gleich noch einmal …'}; api.wahl=api.wahlFuer(api.stepIndex); this.newStep(api); }
    // Fehler-Tropfen
    this.gT-=dt;
    if(this.gT<=0){ this.gefahr.push({x:30+Math.random()*(W-60),y:-30,txt:(SPIEL.fehlerTexte||['#NV','#WERT!','#NAME?'])[Math.floor(Math.random()*3)]}); this.gT=(api.level.gefahr||3.2)*(0.7+Math.random()*0.6); }
    for(const g of this.gefahr){
      g.y+=(v*0.55+40)*dt;
      if(!g.weg&&g.y>fangY&&g.y<fangY+40&&Math.abs(g.x-this.x)<34){ g.weg=true; api.partikel(g.x,g.y,['#c62828']); api.hurt('Ein Fehler-Tropfen hat WiKi erwischt!'); }
    }
    this.gefahr=this.gefahr.filter(g=>g.y<H+30&&!g.weg);
    if(this.meldung){ this.meldung.t-=dt; if(this.meldung.t<=0)this.meldung=null; }
  },
  draw(c,api){
    const W=api.W,H=api.H;
    c.fillStyle='#f7f9fb'; c.fillRect(0,0,W,H);
    c.strokeStyle='#e1e6ec'; c.lineWidth=1;
    for(let x=0;x<W;x+=90){ c.beginPath(); c.moveTo(x+.5,0); c.lineTo(x+.5,H); c.stroke(); }
    for(let y=0;y<H;y+=28){ c.beginPath(); c.moveTo(0,y+.5); c.lineTo(W,y+.5); c.stroke(); }
    c.fillStyle='#217346'; c.fillRect(0,H-10,W,10);
    for(const it of this.items){ if(it.y>-50) zeichneBox(c,it.x,it.y,it.w,it.h,it.text,{groesse:20}); }
    for(const g of this.gefahr){
      c.fillStyle='#c62828'; c.beginPath(); c.arc(g.x,g.y,22,0,Math.PI*2); c.fill();
      c.fillStyle='#fff'; c.font='bold 11px '+MONO; c.textAlign='center'; c.textBaseline='middle'; c.fillText(g.txt,g.x,g.y+1);
    }
    // WiKi mit Korb
    const x=this.x, y=H-WH-10;
    api.wiki(c,api.pose('sprung'),x-WW/2,y);
    c.fillStyle='#c9a36b'; rundRect(c,x-38,y-14,76,16,6); c.fill();
    c.strokeStyle='#8d6a3a'; c.lineWidth=2; c.stroke();
    if(this.meldung){ c.fillStyle='rgba(255,255,255,.9)'; rundRect(c,W/2-150,H/2-24,300,48,10); c.fill(); c.fillStyle='#5b6577'; c.font='bold 18px system-ui,sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(this.meldung.txt,W/2,H/2); }
  }
};
