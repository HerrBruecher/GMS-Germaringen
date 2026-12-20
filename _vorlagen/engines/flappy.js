/* ===== Spiel-Engine: Flappy WiKi ===== */
const ENGINE={
  controls:[], tapKey:'up', spaceKey:'up',
  hinweis:'Flattern: aufs Spielfeld tippen, Leertaste oder ↑. Flieg durch die Lücke mit der richtigen Antwort!',
  startHinweis:'Flieg durch die richtige Lücke!',
  X:130, WAND:64,
  init(api){
    this.y=api.H/2; this.vy=0; this.waende=[]; this.boden=0;
    this.wolken=[...Array(6)].map((_,i)=>({x:i*150+Math.random()*80,y:20+Math.random()*120,s:.4+Math.random()*.5}));
  },
  newStep(api){
    const H=api.H, n=api.wahl.length, lH=92;
    const frei=(H-30-n*lH)/(n+1);
    const luecken=api.wahl.map((w,i)=>({...w,y:frei+(i*(lH+frei)),h:lH}));
    this.waende.push({x:api.W+40,luecken,entschieden:false});
  },
  update(dt,api){
    const H=api.H, v=api.level.tempo;
    if(api.nimm('up')) this.vy=-300;
    this.vy+=950*dt; this.vy=Math.min(this.vy,520);
    this.y+=this.vy*dt;
    if(this.y<18){ this.y=18; this.vy=0; }
    if(this.y>H-40){ this.y=H-40; this.vy=-360; api.hurt('Bruchlandung! Tippen zum Flattern.'); }
    this.boden=(this.boden+v*dt)%40;
    for(const w of this.waende){
      w.x-=v*dt;
      if(!w.entschieden&&w.x+this.WAND/2<=this.X){
        w.entschieden=true;
        const l=w.luecken.find(l=>this.y>l.y-6&&this.y<l.y+l.h+6);
        if(l){ w.gewaehlt=l; api.partikel(this.X,this.y,l.korrekt?['#ffd23f','#22b8a8']:['#c62828']); api.choose(l.korrekt,l.text); }
        else { api.hurt('WiKi ist gegen die Wand geflogen! Gleiche Frage noch einmal.'); w.nochmal=true; }
      }
    }
    // neue Wand für dieselbe Frage, wenn danebengeflogen
    if(this.waende.some(w=>w.nochmal&&!w.neu&&w.x<api.W-260)){ const w=this.waende.find(w=>w.nochmal&&!w.neu); w.neu=true; api.wahl=api.wahlFuer(api.stepIndex); this.newStep(api); }
    this.waende=this.waende.filter(w=>w.x>-260);
  },
  draw(c,api){
    const W=api.W,H=api.H;
    const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#9fd8ff'); g.addColorStop(1,'#e6f6ff');
    c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle='#ffffff';
    for(const wo of this.wolken){ const x=((wo.x-api.animT*30*wo.s)%(W+160)+W+160)%(W+160)-80; c.fillRect(x,wo.y,60,10); c.fillRect(x+12,wo.y-8,36,8); }
    // Wände
    for(const w of this.waende){
      const x=w.x, b=this.WAND;
      let y0=0;
      const teile=[...w.luecken].sort((a,b)=>a.y-b.y);
      const stueck=(ya,yb)=>{ if(yb-ya<=0)return; c.fillStyle='#217346'; c.fillRect(x-b/2,ya,b,yb-ya); c.fillStyle='#2e8f5a'; c.fillRect(x-b/2+6,ya,8,yb-ya); c.fillStyle='#165232'; c.fillRect(x-b/2-5,ya,b+10,6); c.fillRect(x-b/2-5,yb-6,b+10,6); };
      for(const l of teile){ stueck(y0,l.y); y0=l.y+l.h; }
      stueck(y0,H-22);
      for(const l of teile){
        c.font='bold 18px '+MONO;
        const bw=Math.min(250,Math.max(120,c.measureText(l.text).width+24));
        const hell=w.entschieden&&w.gewaehlt===l;
        c.globalAlpha=w.entschieden&&!hell?0.35:1;
        zeichneBox(c,x-bw/2,l.y+l.h/2-17,bw,34,l.text,{fill:hell?(l.korrekt?'#e8f3ec':'#fdecea'):'#ffffff',rand:'#0e4d2a',groesse:18});
        c.globalAlpha=1;
      }
    }
    // Boden
    c.fillStyle='#c9a36b'; c.fillRect(0,H-22,W,22);
    c.fillStyle='#b08850'; for(let x=-this.boden;x<W;x+=40) c.fillRect(x,H-22,20,22);
    c.fillStyle='#217346'; c.fillRect(0,H-26,W,5);
    // WiKi
    c.save(); c.translate(this.X,this.y); c.rotate(Math.max(-0.4,Math.min(0.6,this.vy/700)));
    api.wiki(c,api.pose(this.vy<0?'sprung':'steh'),-WW*0.4,-WH*0.4,0.8);
    c.restore();
  }
};
