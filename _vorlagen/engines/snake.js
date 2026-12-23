/* ===== Spiel-Engine: Snake ===== */
const ENGINE={
  controls:[{key:'up',label:'▲',pos:'1 / 2'},{key:'left',label:'◀',pos:'2 / 1'},{key:'down',label:'▼',pos:'2 / 2'},{key:'right',label:'▶',pos:'2 / 3'}],
  kreuz:true, tippen:true, // auf Touch-Geräten: Tippen auf das Spielfeld statt Knöpfe
  hinweis:'Steuern: Pfeiltasten, die Knöpfe oder auf das Spielfeld klicken.',
  hinweisTouch:'Tippe auf das Spielfeld: WiKi biegt in die Richtung ab, in die du tippst.',
  startHinweis:'Friss die Bausteine in der richtigen Reihenfolge!',
  C:30,
  init(api){
    this.cols=Math.floor(api.W/this.C); this.rows=Math.floor(api.H/this.C);
    this.startSchlange(3);
    this.items=[]; this.tick=0; this.wachsen=0;
  },
  startSchlange(len){
    const y=Math.floor(this.rows/2);
    len=Math.min(len,this.cols-6);
    this.schlange=[...Array(len)].map((_,i)=>({x:len+1-i,y}));
    this.wachsen=0;
    this.dir={x:1,y:0}; this.next={x:1,y:0}; this.puffer=[];
  },
  newStep(api){ this.platziere(api); },
  platziere(api){
    const c=api.ctx, C=this.C;
    const belegt=new Set(this.schlange.map(p=>p.x+','+p.y));
    const kopf=this.schlange[0];
    for(let k=1;k<=5;k++) belegt.add((kopf.x+this.dir.x*k)+','+(kopf.y+this.dir.y*k));
    this.items=[];
    for(const w of api.wahl){
      c.font='bold 17px '+MONO;
      const breite=Math.max(2,Math.ceil((c.measureText(w.text).width+14)/C));
      let ok=false, x, y, n=0;
      while(!ok&&n<400){
        n++; x=1+Math.floor(Math.random()*(this.cols-breite-1)); y=1+Math.floor(Math.random()*(this.rows-2));
        ok=true;
        for(let dx=-1;dx<=breite&&ok;dx++)for(let dy=-1;dy<=1&&ok;dy++){ if(belegt.has((x+dx)+','+(y+dy))) ok=false; }
        if(Math.abs(x-kopf.x)+Math.abs(y-kopf.y)<4) ok=false;
      }
      for(let dx=0;dx<breite;dx++) belegt.add((x+dx)+','+y);
      this.items.push({...w,x,y,b:breite});
    }
  },
  /* Tippen: WiKi biegt zu der Seite ab, auf der getippt wurde (vom Kopf aus gesehen). Umdrehen geht nicht. */
  onPointer(art,x,y,api){
    if(art!=='down') return;
    const C=this.C, k=this.schlange[0], dx=x-(k.x+.5)*C, dy=y-(k.y+.5)*C;
    const letzte=this.puffer.length?this.puffer[this.puffer.length-1]:this.dir;
    const quer=Math.abs(dx)>=Math.abs(dy), r=dx<0?'left':'right', h=dy<0?'up':'down';
    const zurueck=quer?(letzte.x!==0&&Math.sign(dx)===-letzte.x):(letzte.y!==0&&Math.sign(dy)===-letzte.y);
    let taste=quer?r:h;
    if(zurueck){ if(Math.abs(quer?dy:dx)<C*.5) return; taste=quer?h:r; } // hinter WiKi getippt: zur Seite abbiegen
    this.tipp={x,y,t:.35}; api._druck.add(taste);
  },
  update(dt,api){
    if(this.tipp&&(this.tipp.t-=dt)<=0) this.tipp=null;
    for(const k of ['up','down','left','right']){
      if(api.nimm(k)){
        const d={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}}[k];
        const letzte=this.puffer.length?this.puffer[this.puffer.length-1]:this.dir;
        if(d.x!==-letzte.x||d.y!==-letzte.y){ if(this.puffer.length<3) this.puffer.push(d); }
      }
    }
    const takt=1/(api.level.tempoRoh||6);
    this.tick+=dt;
    while(this.tick>=takt){
      this.tick-=takt;
      if(this.puffer.length) this.dir=this.puffer.shift();
      const k=this.schlange[0], n={x:k.x+this.dir.x,y:k.y+this.dir.y};
      const wand=n.x<0||n.y<0||n.x>=this.cols||n.y>=this.rows;
      const selbst=this.schlange.slice(0,-1).some(p=>p.x===n.x&&p.y===n.y);
      if(wand||(selbst&&api.unverwundbar<=0)){
        api.partikel(k.x*this.C+15,k.y*this.C+15,['#c62828','#22b8a8']);
        api.hurt(wand?'WiKi ist gegen die Wand gefahren!':'WiKi hat sich in den eigenen Schwanz gebissen!');
        this.startSchlange(Math.max(3,this.schlange.length));
        if(!this.items.length) return;
        // Bausteine von der Startreihe wegräumen
        if(this.items.some(it=>it.y===this.schlange[0].y)) this.platziere(api);
        return;
      }
      this.schlange.unshift(n);
      if(this.wachsen>0) this.wachsen--; else this.schlange.pop();
      const it=this.items.find(it=>n.y===it.y&&n.x>=it.x&&n.x<it.x+it.b);
      if(it){
        api.partikel(n.x*this.C+15,n.y*this.C+15,it.korrekt?['#ffd23f','#217346','#22b8a8']:['#c62828','#ff8a80']);
        this.items=[];
        if(it.korrekt) this.wachsen+=2;
        api.choose(it.korrekt,it.text);
        return;
      }
    }
  },
  draw(c,api){
    const W=api.W,H=api.H,C=this.C;
    c.fillStyle='#ffffff'; c.fillRect(0,0,W,H);
    c.strokeStyle='#e1e6ec'; c.lineWidth=1;
    for(let x=0;x<=this.cols;x++){ c.beginPath(); c.moveTo(x*C+.5,0); c.lineTo(x*C+.5,this.rows*C); c.stroke(); }
    for(let y=0;y<=this.rows;y++){ c.beginPath(); c.moveTo(0,y*C+.5); c.lineTo(this.cols*C,y*C+.5); c.stroke(); }
    c.strokeStyle='#217346'; c.lineWidth=4; c.strokeRect(2,2,this.cols*C-4,this.rows*C-4);
    for(const it of this.items){
      zeichneBox(c,it.x*C+1,it.y*C+1,it.b*C-2,C-2,it.text,{fill:'#fff7d6',rand:'#d4a400',groesse:17});
    }
    if(this.tipp){ c.strokeStyle='rgba(33,115,70,'+this.tipp.t/.35+')'; c.lineWidth=4; c.beginPath(); c.arc(this.tipp.x,this.tipp.y,30-this.tipp.t*45,0,Math.PI*2); c.stroke(); }
    // Schlange
    this.schlange.forEach((p,i)=>{
      if(i===0)return;
      c.fillStyle=i%2?'#22b8a8':'#1a9c8f'; rundRect(c,p.x*C+3,p.y*C+3,C-6,C-6,6); c.fill();
    });
    const k=this.schlange[0];
    api.wiki(c,api.pose('steh'),k.x*C-4,k.y*C-8,0.7);
  }
};
