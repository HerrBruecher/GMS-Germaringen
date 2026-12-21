/* ===== Spiel-Engine: Space Invaders ===== */
const ENGINE={
  controls:[{key:'left',label:'◀'},{key:'fire',label:'● Feuer'},{key:'right',label:'▶'}],
  hinweis:'Bewegen: ◀ ▶ oder Pfeiltasten · Schießen: Leertaste oder aufs Spielfeld tippen.',
  startHinweis:'Schieß auf die richtige Antwort!',
  init(api){
    this.x=api.W/2; this.zielX=null; this.schuesse=[]; this.bomben=[]; this.cool=0;
    this.sterne=[...Array(60)].map(()=>({x:Math.random()*api.W,y:Math.random()*api.H,s:Math.random()<.2?2:1}));
  },
  newStep(api){
    const n=api.wahl.length, gap=14;
    const bw=Math.min(210,(api.W-30-gap*(n-1))/n);
    const start=(api.W-(bw*n+gap*(n-1)))/2;
    this.aliens=api.wahl.map((w,i)=>({...w,x:start+i*(bw+gap),y:58,w:bw,h:48,tot:false}));
    this.dir=Math.random()<.5?1:-1; this.schuesse=[]; this.bomben=[];
    this.bombT=api.level.bombe||4;
  },
  onPointer(typ,x,y,api){
    if(typ==='down'){ this.zielX=x; api._druck.add('fire'); }
    else if(typ==='move'){ this.zielX=x; }
  },
  update(dt,api){
    const W=api.W,H=api.H, v=api.level.tempo;
    // Spieler
    if(api.keys.left){ this.x-=340*dt; this.zielX=null; }
    if(api.keys.right){ this.x+=340*dt; this.zielX=null; }
    if(this.zielX!==null){ const d=this.zielX-this.x; this.x+=Math.sign(d)*Math.min(Math.abs(d),420*dt); }
    this.x=Math.max(34,Math.min(W-34,this.x));
    this.cool-=dt;
    if(api.nimm('fire')&&this.cool<=0&&this.schuesse.length<2){ this.schuesse.push({x:this.x,y:H-78}); this.cool=0.28; }
    // Antworten bewegen
    const lebend=this.aliens.filter(a=>!a.tot);
    let rand=false;
    for(const a of lebend){ a.x+=this.dir*v*0.32*dt; if(a.x<8||a.x+a.w>W-8) rand=true; }
    if(rand){ this.dir*=-1; for(const a of lebend){ a.x+=this.dir*v*0.32*dt*2; } }
    // Sinken: l.zeit = Sekunden, bis die Antworten die rote Linie erreichen (unabhängig von Breite und Tempo)
    const sinken=(H-110-48-58)/(api.level.zeit||35);
    for(const a of lebend) a.y+=sinken*dt;
    if(lebend.some(a=>a.y+a.h>H-110)){
      api.hurt('Die Antworten sind unten angekommen!');
      for(const a of this.aliens) a.y=58;
    }
    // Schüsse
    for(const s of this.schuesse){ s.y-=560*dt; }
    for(const s of this.schuesse){
      for(const a of lebend){
        if(!a.tot&&s.x>a.x&&s.x<a.x+a.w&&s.y<a.y+a.h&&s.y>a.y){
          a.tot=true; s.y=-99;
          api.partikel(a.x+a.w/2,a.y+a.h/2,a.korrekt?['#ffd23f','#22b8a8','#8ff0e2']:['#c62828','#ff8a80']);
          api.choose(a.korrekt,a.text); return;
        }
      }
    }
    this.schuesse=this.schuesse.filter(s=>s.y>-10);
    // Bomben
    this.bombT-=dt;
    if(this.bombT<=0&&lebend.length){ const a=lebend[Math.floor(Math.random()*lebend.length)]; this.bomben.push({x:a.x+a.w/2,y:a.y+a.h}); this.bombT=(api.level.bombe||4)*(0.7+Math.random()*0.6); }
    for(const b of this.bomben){ b.y+=(60+api.level.tempoRoh*0.65)*dt; if(!b.weg&&Math.abs(b.x-this.x)<26&&b.y>H-80&&b.y<H-30){ b.weg=true; api.hurt('Von einer Fehler-Bombe getroffen!'); } }
    this.bomben=this.bomben.filter(b=>b.y<H+10&&!b.weg);
  },
  draw(c,api){
    const W=api.W,H=api.H;
    c.fillStyle='#0f1b2d'; c.fillRect(0,0,W,H);
    for(const s of this.sterne){ c.fillStyle=Math.floor(api.animT*2+s.x)%7===0?'#ffd23f':'#cfe3ff'; c.fillRect(s.x,s.y,s.s,s.s); }
    // Antworten als Zellen mit Pixel-Fühlern
    for(const a of this.aliens){
      if(a.tot)continue;
      const wack=Math.floor(api.animT*3)%2;
      c.fillStyle='#8ff0e2';
      c.fillRect(a.x+14,a.y-10+wack*2,4,10); c.fillRect(a.x+a.w-18,a.y-10+(1-wack)*2,4,10);
      zeichneBox(c,a.x,a.y,a.w,a.h,a.text,{fill:'#e8f3ec',rand:'#22b8a8',groesse:20});
    }
    // Schüsse & Bomben
    c.fillStyle='#ffd23f'; for(const s of this.schuesse) c.fillRect(s.x-2,s.y-10,4,12);
    c.font='bold 13px '+MONO; c.textAlign='center'; c.textBaseline='middle';
    for(const b of this.bomben){ c.fillStyle='#c62828'; c.fillRect(b.x-15,b.y-9,30,18); c.fillStyle='#fff'; c.fillText('#!',b.x,b.y+1); }
    // Gefahrenlinie
    c.strokeStyle='rgba(198,40,40,.35)'; c.setLineDash([6,6]); c.beginPath(); c.moveTo(0,H-110); c.lineTo(W,H-110); c.stroke(); c.setLineDash([]);
    // Ufo mit WiKi
    const x=this.x, y=H-58;
    api.wiki(c,api.pose('steh'),x-WW*0.42,y-WH*0.84+6,0.84);
    c.fillStyle='#5b6577'; c.beginPath(); c.ellipse(x,y+10,40,12,0,0,Math.PI*2); c.fill();
    c.fillStyle='#9aa7b8'; c.beginPath(); c.ellipse(x,y+6,40,9,0,0,Math.PI*2); c.fill();
    for(let i=-2;i<=2;i++){ c.fillStyle=(Math.floor(api.animT*6)+i)%2?'#ffd23f':'#ff9f1c'; c.fillRect(x+i*14-2,y+9,4,4); }
  }
};
