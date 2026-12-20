/* ===== Spiel-Engine: Jump and Run ===== */
const ENGINE={
  controls:[], tapKey:'up', spaceKey:'up',
  hinweis:'Springen: aufs Spielfeld tippen, Leertaste oder ↑. Richtiger Baustein oben → springen, unten → weiterlaufen.',
  startHinweis:'Oben richtig → springen!',
  BODEN:360, X:110, OBEN:236, BH:48, GRAV:1600, V:645,
  init(api){
    const c=api.ctx, l=api.level;
    this.UNTEN=this.BODEN-this.BH;
    this.welt=0; this.wy=0; this.vy=0; this.puffer=0;
    this.wolken=[...Array(6)].map((_,i)=>({x:i*150+Math.random()*80,y:30+Math.random()*90,s:0.6+Math.random()*0.6}));
    this.gates=[]; this.hind=[];
    const n=api.schritte.length;
    const hindNach=new Set(); const moeglich=[...Array(n-1).keys()].map(k=>k+1);
    while(hindNach.size<Math.min(l.hindernisse||0,moeglich.length)) hindNach.add(moeglich[Math.floor(Math.random()*moeglich.length)]);
    const fw=['#WERT!','#NAME?','#DIV/0!','####','#NV'];
    let x=api.W+40;
    c.font='bold 22px '+MONO;
    api.schritte.forEach((b,i)=>{
      if(hindNach.has(i)){ this.hind.push({x,w:46,h:26,txt:fw[Math.floor(Math.random()*fw.length)],getroffen:false}); x+=46+l.tempo*1.9; }
      const oben=Math.random()<0.5, falsch=(b.f&&b.f[0])||'?';
      const bw=Math.max(80,Math.max(c.measureText(b.r).width,c.measureText(falsch).width)+30);
      this.gates.push({x,w:bw,obenRichtig:oben,oben:oben?b.r:falsch,unten:oben?falsch:b.r,entschieden:false,wahl:null,t:0});
      x+=bw+l.tempo*2.5;
    });
  },
  update(dt,api){
    const l=api.level;
    // Optional: vor jedem Baustein-Paar anhalten (SPIEL.halt = Mindestsekunden)
    const haltSek=(typeof SPIEL!=='undefined'&&SPIEL.halt)||0;
    if(this.halt){
      this.halt.t+=dt;
      const gedrueckt=api.nimm('up');
      if(this.halt.t>=haltSek&&gedrueckt){ this.halt=null; api._druck.clear(); }
      return;
    }
    if(haltSek&&this.wy===0){
      const g=this.gates.find(g=>!g.entschieden);
      if(g&&!g.angehalten){
        const d=g.x+8-(this.welt+this.X+WW/2);
        if(d<=l.tempo*1.6&&d>l.tempo*0.7){ g.angehalten=true; this.halt={t:0}; api._druck.clear(); return; }
      }
    }
    this.welt+=l.tempo*dt;
    if(api.nimm('up')){ if(this.wy<=0.5){this.vy=this.V;this.wy=0.6;} else this.puffer=0.12; }
    if(this.wy>0||this.vy>0){ this.wy+=this.vy*dt; this.vy-=this.GRAV*dt; if(this.wy<=0){this.wy=0;this.vy=0; if(this.puffer>0){this.vy=this.V;this.wy=0.6;this.puffer=0;}} }
    if(this.puffer>0)this.puffer-=dt;
    const mitte=this.welt+this.X+WW/2;
    for(const g of this.gates){
      if(g.entschieden)continue;
      if(mitte>=g.x+8){
        g.entschieden=true;
        g.wahl=this.wy>40?'oben':'unten';
        const richtig=(g.wahl==='oben')===g.obenRichtig;
        const gx=g.x-this.welt+g.w/2, gy=(g.wahl==='oben'?this.OBEN:this.UNTEN)+this.BH/2;
        if(richtig) api.partikel(gx,gy,['#ffd23f','#22b8a8','#217346'],14);
        api.choose(richtig,g.wahl==='oben'?g.oben:g.unten);
        return;
      }
    }
    for(const h of this.hind){
      if(h.getroffen)continue;
      const hx=h.x-this.welt, wL=this.X+10, wR=this.X+WW-10, wU=this.BODEN-this.wy-4;
      if(wR>hx+6&&wL<hx+h.w-6&&wU>this.BODEN-h.h+6&&api.unverwundbar<=0){
        h.getroffen=true; api.partikel(hx+h.w/2,this.BODEN-h.h/2,['#c62828'],10);
        api.hurt('WiKi ist gegen eine Fehler-Zelle gelaufen!');
      }
    }
  },
  draw(c,api){
    const W=api.W,H=api.H,w=this.welt,B=this.BODEN;
    const gr=c.createLinearGradient(0,0,0,B); gr.addColorStop(0,'#bfe8ff'); gr.addColorStop(1,'#eef9ff');
    c.fillStyle=gr; c.fillRect(0,0,W,H);
    c.fillStyle='#ffffff';
    for(const wo of this.wolken){ const x=((wo.x-w*0.15*wo.s)%(W+160)+W+160)%(W+160)-80; c.fillRect(x+12,wo.y,48,6); c.fillRect(x,wo.y+6,72,12); }
    c.fillStyle='#a6d9b4'; for(let i=-1;i<6;i++){ const hx=((i*220-w*0.3)%(W+220)+W+220)%(W+220)-110; c.beginPath(); c.ellipse(hx,B,130,70,0,Math.PI,0); c.fill(); }
    c.fillStyle='#8ccf9e'; for(let i=-1;i<5;i++){ const hx=((i*300+120-w*0.5)%(W+300)+W+300)%(W+300)-150; c.beginPath(); c.ellipse(hx,B,110,45,0,Math.PI,0); c.fill(); }
    c.fillStyle='#217346'; c.fillRect(0,B,W,8);
    c.fillStyle='#f7f9fb'; c.fillRect(0,B+8,W,H-B-8);
    c.strokeStyle='#d0d6de'; c.lineWidth=1;
    const zb=64, off=-(w%zb);
    for(let x=off;x<W;x+=zb){c.beginPath();c.moveTo(x+.5,B+8);c.lineTo(x+.5,H);c.stroke();}
    for(let y=B+8+26;y<H;y+=26){c.beginPath();c.moveTo(0,y+.5);c.lineTo(W,y+.5);c.stroke();}
    for(const g of this.gates){
      const gx=g.x-w; if(gx>W+20||gx+g.w<-20)continue;
      for(const pos of ['oben','unten']){
        const y=pos==='oben'?this.OBEN:this.UNTEN;
        let alpha=1, dy=0; const gew=g.entschieden&&g.wahl===pos;
        if(g.entschieden){ if(gew){ g.t+=0.016; dy=-Math.min(30,g.t*120); alpha=Math.max(0,1-g.t*2.2);} else alpha=0.25; }
        if(alpha<=0)continue;
        c.globalAlpha=alpha; zeichneBox(c,gx,y+dy,g.w,this.BH,pos==='oben'?g.oben:g.unten,{groesse:22}); c.globalAlpha=1;
      }
      if(!g.entschieden){ c.fillStyle='rgba(33,115,70,.25)'; c.fillRect(gx+g.w/2-1,this.OBEN+this.BH,2,this.UNTEN-this.OBEN-this.BH); }
    }
    for(const h of this.hind){
      const hx=h.x-w; if(hx>W+20||hx+h.w<-20)continue;
      if(h.getroffen)c.globalAlpha=.3;
      c.fillStyle='#fdecea'; c.fillRect(hx,B-h.h,h.w,h.h);
      c.lineWidth=3; c.strokeStyle='#c62828'; c.strokeRect(hx+1.5,B-h.h+1.5,h.w-3,h.h-3);
      c.fillStyle='#c62828'; passText(c,h.txt,h.w-8,12,8); c.textAlign='center'; c.textBaseline='middle'; c.fillText(h.txt,hx+h.w/2,B-h.h/2+1);
      c.globalAlpha=1;
    }
    const sch=Math.max(0.3,1-this.wy/200);
    c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(this.X+WW/2,B+2,22*sch,5*sch,0,0,Math.PI*2); c.fill();
    let pose=this.wy>0?'sprung':((Math.floor(api.animT*10)%2)?'lauf1':'lauf2');
    pose=api.pose(pose);
    const hupf=pose.startsWith('lauf')?(Math.floor(api.animT*10)%2)*2:0;
    api.wiki(c,pose,this.X,B-WH-this.wy-hupf);
    if(this.halt){
      const haltSek=SPIEL.halt, rest=Math.max(0,haltSek-this.halt.t), bereit=rest<=0;
      const bw=Math.min(W-30,520), bx=(W-bw)/2, by=24;
      c.fillStyle='rgba(255,255,255,.94)'; rundRect(c,bx,by,bw,bereit?150:126,14); c.fill();
      c.lineWidth=3; c.strokeStyle='#217346'; c.stroke();
      c.textAlign='center'; c.textBaseline='middle'; c.fillStyle='#1d2433';
      c.font='bold 21px system-ui,sans-serif'; c.fillText('🤔 Welcher Baustein kommt als Nächstes?',W/2,by+30);
      c.font='17px system-ui,sans-serif'; c.fillStyle='#5b6577';
      c.fillText('Oben richtig → springen  ·  Unten richtig → weiterlaufen',W/2,by+62);
      if(!bereit){
        c.fillStyle='#e8f3ec'; rundRect(c,bx+40,by+90,bw-80,16,8); c.fill();
        c.fillStyle='#22b8a8'; rundRect(c,bx+40,by+90,(bw-80)*(1-rest/haltSek),16,8); c.fill();
      } else {
        const puls=0.75+0.25*Math.sin(api.animT*6);
        c.globalAlpha=puls; c.fillStyle='#217346'; rundRect(c,bx+50,by+88,bw-100,46,10); c.fill(); c.globalAlpha=1;
        c.fillStyle='#ffffff'; c.font='bold 19px system-ui,sans-serif'; c.fillText('▶ Leertaste oder Tippen: weiter',W/2,by+112);
      }
    }
  }
};
