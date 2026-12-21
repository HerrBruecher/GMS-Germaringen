/* ===== Spiel-Engine: Labyrinth (Mouserun) ===== */
const ENGINE={
  controls:[{key:'up',label:'▲',pos:'1/2'},{key:'left',label:'◀',pos:'2/1'},{key:'down',label:'▼',pos:'2/2'},{key:'right',label:'▶',pos:'2/3'}], kreuz:true,
  hinweis:'Bewegen: Pfeiltasten, die Knöpfe oder mit dem Finger ziehen. Lauf durch die richtige Tür und weich den roten Blöcken aus!',
  startHinweis:'Lauf zur richtigen Tür!',
  D:{left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]},
  init(api){ this.sp=api.W>600?15:11; this.ze=7; this.g=api.W/this.sp; this.oben=api.H-this.g*this.ze; this.wunsch=null; this.neu(api); },
  neu(api){
    const {sp,ze}=this, k=[...Array(ze)].map(()=>Array(sp).fill(1));
    const stapel=[[1,1]]; k[1][1]=0;
    while(stapel.length){ const [x,y]=stapel[stapel.length-1];
      const n=[[2,0],[-2,0],[0,2],[0,-2]].filter(([a,b])=>k[y+b]&&k[y+b][x+a]===1&&x+a>0&&x+a<sp-1&&y+b>0&&y+b<ze-1);
      if(!n.length){ stapel.pop(); continue; }
      const [a,b]=n[Math.floor(Math.random()*n.length)]; k[y+b/2][x+a/2]=0; k[y+b][x+a]=0; stapel.push([x+a,y+b]); }
    for(let y=1;y<ze-1;y++)for(let x=1;x<sp-1;x++) if(k[y][x]===1&&(x+y)%2===1&&Math.random()<.75) k[y][x]=0;   // Rundwege zum Ausweichen
    this.tueren=(sp===15?[3,7,11]:[1,5,9]); this.tueren.forEach(x=>k[0][x]=0); this.k=k;
    this.p={x:Math.floor(sp/4)*2+1,y:ze-2,dx:0,dy:0,o:0};
  },
  frei(x,y){ return y>=0&&y<this.ze&&x>=0&&x<this.sp&&this.k[y][x]===0; },
  newStep(api){
    this.neu(api); this.wunsch=null;
    this.gegner=[]; const n=api.level.gegner||1;
    for(let i=0;i<n;i++) this.gegner.push({x:i%2?this.sp-2:1,y:1+2*(i%2),dx:0,dy:0,o:0});
    api.unverwundbar=Math.max(api.unverwundbar,1.4);
  },
  onPointer(typ,x,y,api){
    if(typ==='up'){ this.wunsch=null; return; }
    const px=(this.p.x+this.p.dx*this.p.o+.5)*this.g, py=this.oben+(this.p.y+this.p.dy*this.p.o+.5)*this.g, a=x-px, b=y-py;
    if(Math.max(Math.abs(a),Math.abs(b))<this.g*.35) return;
    this.wunsch=Math.abs(a)>Math.abs(b)?(a>0?'right':'left'):(b>0?'down':'up'); this.zweit=Math.abs(a)>Math.abs(b)?(b>0?'down':'up'):(a>0?'right':'left');
  },
  gehe(f,v,waehle,darf){   // von Feldmitte zu Feldmitte
    let rest=v;
    while(rest>0){
      if(!f.dx&&!f.dy){ const d=waehle(f); if(!d) return; f.dx=d[0]; f.dy=d[1]; f.o=0; }
      const s=Math.min(rest,1-f.o); f.o+=s; rest-=s;
      if(f.o>=1-1e-9){ f.x+=f.dx; f.y+=f.dy; f.dx=f.dy=0; f.o=0; if(darf&&darf(f)) return; }
    }
  },
  update(dt,api){
    const p=this.p, tasten=['up','down','left','right'].filter(k=>api.keys[k]);
    const will=tasten.length?tasten:this.wunsch?[this.wunsch,this.zweit]:[];
    if((p.dx||p.dy)&&will.some(k=>this.D[k][0]===-p.dx&&this.D[k][1]===-p.dy)&&!will.some(k=>this.D[k][0]===p.dx&&this.D[k][1]===p.dy)){ p.x+=p.dx; p.y+=p.dy; p.dx=-p.dx; p.dy=-p.dy; p.o=1-p.o; }
    let fertig=false;
    this.gehe(p,4.6*dt,f=>{ for(const k of will){ const d=this.D[k]; if(this.frei(f.x+d[0],f.y+d[1])) return d; } return null; },
      f=>{ if(f.y===0){ fertig=true; return true; } });
    if(fertig){ const w=api.wahl[this.tueren.indexOf(p.x)]; api.partikel((p.x+.5)*this.g,this.oben,w.korrekt?['#ffd23f','#22b8a8']:['#c62828','#ff8a80']); api.choose(w.korrekt,w.text); if(p.y===0){ p.y=1; } return; }
    const px=p.x+p.dx*p.o, py=p.y+p.dy*p.o;
    for(const e of this.gegner){
      this.gehe(e,(api.level.tempoRoh||100)/80*dt,f=>{ const m=Object.values(this.D).filter(d=>f.y+d[1]>0&&this.frei(f.x+d[0],f.y+d[1])); const vor=m.filter(d=>!(d[0]===-(f.lx||0)&&d[1]===-(f.ly||0))); const l=vor.length?vor:m; const d=l[Math.floor(Math.random()*l.length)]; f.lx=d[0]; f.ly=d[1]; return d; });
      if(Math.hypot(e.x+e.dx*e.o-px,e.y+e.dy*e.o-py)<.62){ if(api.hurt('Ein roter Block hat WiKi berührt: Verloren!')) api.partikel((px+.5)*this.g,this.oben+(py+.5)*this.g,['#c62828','#ff8a80']); }
    }
  },
  draw(c,api){
    const {g,oben,k,sp,ze}=this,W=api.W,H=api.H;
    c.fillStyle='#7c1f2b'; c.fillRect(0,0,W,H);
    for(let y=0;y<ze;y++)for(let x=0;x<sp;x++) if(!k[y][x]){ c.fillStyle='#f7dc9a'; c.fillRect(x*g-1,oben+y*g-1,g+2,g+2); }
    c.fillStyle='rgba(255,255,255,.08)'; for(let y=0;y<ze;y++)for(let x=0;x<sp;x++) if(k[y][x]) c.fillRect(x*g+4,oben+y*g+4,g-8,g-8);
    const slot=W/api.wahl.length;
    api.wahl.forEach((w,i)=>{ const tx=(this.tueren[i]+.5)*g; api.ctx.font='bold 19px '+MONO; const bw=Math.min(slot-10,Math.max(90,c.measureText(w.text).width+22)); const x=Math.max(4,Math.min(W-bw-4,tx-bw/2)); c.fillStyle='#f7dc9a'; c.fillRect(tx-g/2,oben-12,g,14); zeichneBox(c,x,oben-58,bw,44,w.text,{groesse:19}); });
    for(const e of this.gegner){ const x=(e.x+e.dx*e.o)*g+g*.16,y=oben+(e.y+e.dy*e.o)*g+g*.16,s=g*.68; c.fillStyle='#c62828'; rundRect(c,x,y,s,s,6); c.fill(); c.strokeStyle='#5d0f18'; c.lineWidth=3; c.stroke(); c.fillStyle='#fff'; c.font=`bold ${Math.round(s*.7)}px ${MONO}`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('✗',x+s/2,y+s/2+1); }
    const p=this.p,sk=g*.86/WH; api.wiki(c,api.pose((p.dx||p.dy)?(Math.floor(api.animT*8)%2?'lauf1':'lauf2'):'steh'),(p.x+p.dx*p.o+.5)*g-WW*sk/2,oben+(p.y+p.dy*p.o+.5)*g-WH*sk/2,sk);
  }
};
