/* =====================================================================
   Mini-Excel-Formelrechner (deutsches Excel)
   Versteht: Zahlen, "Text", Zellbezüge (auch mit $), Bereiche A1:B3,
   + - * / ^ &, Vergleiche, WENN, SUMME, ANZAHL, ANZAHL2,
   ANZAHLLEEREZELLEN, ZÄHLENWENN, TEXTKETTE, VERKETTEN, SVERWEIS,
   MITTELWERT, MAX, MIN, RUNDEN, WAHR, FALSCH
   ===================================================================== */
class FormelFehler extends Error {}
class ExcelFehler extends Error { constructor(code){ super(code); this.code=code; } }
class FehlerWert { constructor(code){ this.code=code; } }
class Bereich { constructor(zeilen){ this.zeilen=zeilen; } werte(){ return this.zeilen.flat(); } }

function normalisiere(s){
  return String(s).replace(/[„“”″«»]/g,'"').replace(/[‚‘’]/g,"'").replace(/\u00A0/g,' ').trim();
}
function spalteNr(b){ let n=0; for(const c of b) n=n*26+(c.charCodeAt(0)-64); return n; }
function spalteBuchst(n){ let s=''; while(n>0){ const r=(n-1)%26; s=String.fromCharCode(65+r)+s; n=Math.floor((n-1)/26);} return s; }

const ENGLISCH={IF:'WENN',SUM:'SUMME',COUNT:'ANZAHL',COUNTA:'ANZAHL2',COUNTBLANK:'ANZAHLLEEREZELLEN',COUNTIF:'ZÄHLENWENN',
  CONCAT:'TEXTKETTE',CONCATENATE:'VERKETTEN',VLOOKUP:'SVERWEIS',AVERAGE:'MITTELWERT',ROUND:'RUNDEN',TRUE:'WAHR',FALSE:'FALSCH'};

function zerlege(s){
  const t=[]; let i=0;
  while(i<s.length){
    const c=s[i];
    if(/\s/.test(c)){i++;continue;}
    if(c==='"'){
      let j=i+1, txt='';
      while(j<s.length){ if(s[j]==='"'){ if(s[j+1]==='"'){txt+='"';j+=2;continue;} break;} txt+=s[j];j++; }
      if(j>=s.length) throw new FormelFehler('Ein Anführungszeichen wird nicht geschlossen. Text braucht vorne und hinten ein ".');
      t.push({t:'text',v:txt}); i=j+1; continue;
    }
    const rest=s.slice(i);
    let m=rest.match(/^\$?([A-Za-z]{1,3})\$?([0-9]+)(?![A-Za-z0-9_(])/);
    if(m){ t.push({t:'zelle',v:m[1].toUpperCase()+m[2], roh:m[0]}); i+=m[0].length; continue; }
    if(/[0-9]/.test(c)){
      m=rest.match(/^[0-9]+([,][0-9]+)?/);
      t.push({t:'zahl',v:parseFloat(m[0].replace(',','.'))}); i+=m[0].length; continue;
    }
    m=rest.match(/^[A-Za-zÄÖÜäöüß_][A-Za-zÄÖÜäöüß_0-9.]*/);
    if(m){ t.push({t:'name',v:m[0].toUpperCase().replace('AE','Ä')==='ZÄHLENWENN'?'ZÄHLENWENN':m[0].toUpperCase()}); i+=m[0].length; continue; }
    const zwei=s.substr(i,2);
    if(['>=','<=','<>'].includes(zwei)){t.push({t:'op',v:zwei});i+=2;continue;}
    if(c===':'){t.push({t:':'});i++;continue;}
    if(c===';'||c===','){t.push({t:'trenn',v:c});i++;continue;}
    if(c==='('||c===')'){t.push({t:c});i++;continue;}
    if('=<>+-*/&^%'.includes(c)){t.push({t:'op',v:c});i++;continue;}
    throw new FormelFehler('Das Zeichen „'+c+'“ kennt Excel hier nicht.');
  }
  return t;
}

function berechne(formel, zellen){
  formel=normalisiere(formel);
  if(!formel.startsWith('=')) throw new FormelFehler('Eine Formel muss mit = beginnen.');
  const tk=zerlege(formel.slice(1));
  if(tk.length===0) throw new FormelFehler('Nach dem = fehlt noch die Formel.');
  if(tk.some(x=>x.t==='trenn'&&x.v===',')) throw new FormelFehler('Im deutschen Excel trennt man die Teile mit einem Semikolon ; und nicht mit einem Komma.');
  let p=0;
  const sieh=()=>tk[p], nimm=()=>tk[p++];
  const istOp=(...v)=>sieh()&&sieh().t==='op'&&v.includes(sieh().v);
  const zelle=(a)=>{ const w=zellen[a]; return (w===undefined||w===null)?'':w; };

  function bereich(a,b){
    const [,s1,z1]=a.match(/([A-Z]+)(\d+)/), [,s2,z2]=b.match(/([A-Z]+)(\d+)/);
    const c1=Math.min(spalteNr(s1),spalteNr(s2)), c2=Math.max(spalteNr(s1),spalteNr(s2));
    const r1=Math.min(+z1,+z2), r2=Math.max(+z1,+z2);
    const rows=[];
    for(let r=r1;r<=r2;r++){ const row=[]; for(let c=c1;c<=c2;c++) row.push(zelle(spalteBuchst(c)+r)); rows.push(row); }
    return new Bereich(rows);
  }
  function vergleich(){
    let a=verkettung();
    while(istOp('=','<','>','>=','<=','<>')){ const o=nimm().v; const b=verkettung(); a=vergleiche(a,o,b); }
    return a;
  }
  function verkettung(){
    let a=summe();
    while(istOp('&')){ nimm(); a=alsText(einzelwert(a))+alsText(einzelwert(summe())); }
    return a;
  }
  function summe(){
    let a=produkt();
    while(istOp('+','-')){ const o=nimm().v, b=produkt(); a= o==='+'? zahl(a)+zahl(b) : zahl(a)-zahl(b); }
    return a;
  }
  function produkt(){
    let a=potenz();
    while(istOp('*','/')){
      const o=nimm().v, b=potenz();
      if(o==='/'&&zahl(b)===0) throw new ExcelFehler('#DIV/0!');
      a= o==='*'? zahl(a)*zahl(b) : zahl(a)/zahl(b);
    }
    return a;
  }
  function potenz(){
    let a=vorzeichen();
    while(istOp('^')){ nimm(); a=Math.pow(zahl(a),zahl(vorzeichen())); }
    return a;
  }
  function vorzeichen(){
    if(istOp('-')){nimm(); return -zahl(vorzeichen());}
    if(istOp('+')){nimm(); return vorzeichen();}
    let w=einzel();
    if(istOp('%')){nimm(); w=zahl(w)/100;}
    return w;
  }
  function argumente(){
    const args=[];
    if(sieh()&&sieh().t===')'){ nimm(); return args; }
    while(true){
      if(sieh()&&(sieh().t==='trenn'||sieh().t===')')) args.push(undefined); else args.push(vergleich());
      const x=nimm();
      if(!x) throw new FormelFehler('Da fehlt eine schließende Klammer ).');
      if(x.t===')') return args;
      if(x.t!=='trenn') throw new FormelFehler('In der Funktion fehlt ein Semikolon ; zwischen den Teilen.');
    }
  }
  function einzel(){
    const x=nimm();
    if(!x) throw new FormelFehler('Die Formel hört zu früh auf. Fehlt noch etwas?');
    if(x.t==='zahl'||x.t==='text') return x.v;
    if(x.t==='zelle'){
      if(sieh()&&sieh().t===':'){
        nimm(); const y=nimm();
        if(!y||y.t!=='zelle') throw new FormelFehler('Nach dem Doppelpunkt : muss wieder eine Zelle kommen, z. B. B2:B8.');
        return bereich(x.v,y.v);
      }
      return zelle(x.v);
    }
    if(x.t==='('){ const w=vergleich(); const y=nimm(); if(!y||y.t!==')') throw new FormelFehler('Da fehlt eine schließende Klammer ).'); return w; }
    if(x.t==='name'){
      const n=x.v;
      if(n==='WAHR'&&!(sieh()&&sieh().t==='(')) return true;
      if(n==='FALSCH'&&!(sieh()&&sieh().t==='(')) return false;
      if(ENGLISCH[n]) throw new FormelFehler('Im deutschen Excel heißt das '+ENGLISCH[n]+', nicht '+n+'.');
      if(!(sieh()&&sieh().t==='(')){
        if(FUNKTIONEN[n]) throw new FormelFehler('Nach '+n+' muss eine Klammer ( folgen.');
        throw new FormelFehler('„'+x.v.toLowerCase()+'“ versteht Excel nicht. Text muss in Anführungszeichen stehen, z. B. "'+x.v.toLowerCase()+'".');
      }
      if(!FUNKTIONEN[n]) throw new FormelFehler('Eine Funktion „'+n+'“ kennt Excel nicht. Prüfe die Schreibweise.');
      nimm();
      if(n==='WENN'){
        const pr=vergleich();
        if(!sieh()||sieh().t!=='trenn') throw new FormelFehler('Nach der Prüfung fehlt ein Semikolon ;');
        nimm(); const dann=vergleich(); let sonst=false;
        if(sieh()&&sieh().t==='trenn'){ nimm(); sonst=vergleich(); }
        const y=nimm(); if(!y||y.t!==')') throw new FormelFehler('Da fehlt eine schließende Klammer ).');
        return wahr(einzelwert(pr))? dann : sonst;
      }
      return FUNKTIONEN[n](argumente());
    }
    if(x.t==='trenn') throw new FormelFehler('Da steht ein Semikolon an einer falschen Stelle oder ein Teil fehlt.');
    if(x.t===')') throw new FormelFehler('Da ist eine Klammer ) zu viel oder an der falschen Stelle.');
    if(x.t===':') throw new FormelFehler('Ein Doppelpunkt steht nur zwischen zwei Zellen, z. B. B2:B8.');
    throw new FormelFehler('Das Zeichen „'+x.v+'“ steht an einer falschen Stelle.');
  }
  try{
    let w=vergleich();
    if(p<tk.length){
      const r=tk[p];
      if(r.t===')') throw new FormelFehler('Da ist eine Klammer ) zu viel.');
      throw new FormelFehler('Nach dem Ende der Formel steht noch etwas. Prüfe Klammern und Semikolons.');
    }
    if(w instanceof Bereich) w=w.zeilen.length===1&&w.zeilen[0].length===1?w.zeilen[0][0]:new FehlerWert('#WERT!');
    return w;
  }catch(e){
    if(e instanceof ExcelFehler) return new FehlerWert(e.code);
    throw e;
  }
}
function einzelwert(v){ if(v instanceof Bereich){ const w=v.werte(); if(w.length===1)return w[0]; throw new ExcelFehler('#WERT!'); } return v; }
function flach(args){ const r=[]; for(const a of args){ if(a instanceof Bereich) r.push(...a.werte().map(v=>({v,ausBereich:true}))); else if(a!==undefined) r.push({v:a,ausBereich:false}); } return r; }
function istZahl(v){ return typeof v==='number'; }
function kriterium(k){
  k=einzelwert(k);
  if(typeof k==='number') return v=>typeof v==='number'?v===k:String(v).toLowerCase()===String(k);
  const m=String(k).match(/^(>=|<=|<>|=|<|>)(.*)$/);
  if(m){
    const op=m[1], rest=m[2], n=parseFloat(rest.replace(',','.'));
    const vgl=(!isNaN(n)&&/^\s*-?[0-9]+([.,][0-9]+)?\s*$/.test(rest))?n:rest.toLowerCase();
    return v=>{
      if(v===''&&op!=='<>') return false;
      if(typeof vgl==='number'){ if(typeof v!=='number') return op==='<>'; return vergleiche(v,op,vgl); }
      return vergleiche(String(v).toLowerCase(),op,vgl);
    };
  }
  const t=String(k).toLowerCase();
  return v=>String(v).toLowerCase()===t&&v!=='';
}
const FUNKTIONEN={
  WENN:true,
  SUMME:a=>flach(a).reduce((s,x)=>s+(x.ausBereich?(istZahl(x.v)?x.v:0):zahl(x.v)),0),
  ANZAHL:a=>flach(a).filter(x=>istZahl(x.v)).length,
  ANZAHL2:a=>flach(a).filter(x=>x.v!=='').length,
  ANZAHLLEEREZELLEN:a=>flach(a).filter(x=>x.v==='').length,
  'ZÄHLENWENN':a=>{ if(a.length!==2) throw new FormelFehler('ZÄHLENWENN braucht genau zwei Teile: (Bereich;Kriterium).'); if(!(a[0] instanceof Bereich)) throw new FormelFehler('Der erste Teil von ZÄHLENWENN muss ein Bereich sein, z. B. C2:C20.'); const f=kriterium(a[1]); return a[0].werte().filter(f).length; },
  TEXTKETTE:a=>flach(a).map(x=>alsText(x.v)).join(''),
  VERKETTEN:a=>flach(a).map(x=>alsText(x.v)).join(''),
  MITTELWERT:a=>{ const z=flach(a).filter(x=>istZahl(x.v)||!x.ausBereich).map(x=>zahl(x.v)); if(!z.length) throw new ExcelFehler('#DIV/0!'); return z.reduce((s,v)=>s+v,0)/z.length; },
  MAX:a=>{ const z=flach(a).filter(x=>istZahl(x.v)||!x.ausBereich).map(x=>zahl(x.v)); return z.length?Math.max(...z):0; },
  MIN:a=>{ const z=flach(a).filter(x=>istZahl(x.v)||!x.ausBereich).map(x=>zahl(x.v)); return z.length?Math.min(...z):0; },
  RUNDEN:a=>{ const f=Math.pow(10,zahl(einzelwert(a[1]??0))); return Math.round(zahl(einzelwert(a[0]))*f)/f; },
  SVERWEIS:a=>{
    if(a.length<3) throw new FormelFehler('SVERWEIS braucht mindestens drei Teile: (Suchkriterium;Matrix;Spaltenindex;…).');
    const such=einzelwert(a[0]), m=a[1];
    if(!(m instanceof Bereich)) throw new FormelFehler('Der zweite Teil von SVERWEIS muss ein Bereich sein, z. B. E2:G10.');
    const sp=Math.floor(zahl(einzelwert(a[2])));
    if(sp<1) throw new ExcelFehler('#WERT!');
    if(sp>m.zeilen[0].length) throw new ExcelFehler('#BEZUG!');
    const genau = a.length>=4 && a[3]!==undefined ? !wahr(einzelwert(a[3])) : false;
    if(genau){
      const z=m.zeilen.find(r=>r[0]!==''&&vergleiche(r[0],'=',such));
      if(!z) throw new ExcelFehler('#NV');
      return z[sp-1];
    }
    let treffer=null;
    for(const r of m.zeilen){ if(r[0]==='')continue; if(vergleiche(r[0],'<=',such)) treffer=r; else break; }
    if(!treffer) throw new ExcelFehler('#NV');
    return treffer[sp-1];
  }
};
function zahl(v){
  v=einzelwert(v);
  if(v instanceof FehlerWert) throw new ExcelFehler(v.code);
  if(typeof v==='number')return v; if(typeof v==='boolean')return v?1:0; if(v==='')return 0;
  const n=Number(String(v).replace(',','.'));
  if(isNaN(n)) throw new ExcelFehler('#WERT!');
  return n;
}
function alsText(v){
  if(v instanceof FehlerWert) return v.code;
  if(typeof v==='boolean')return v?'WAHR':'FALSCH';
  if(typeof v==='number')return String(+v.toFixed(10)).replace('.',',');
  return String(v);
}
function wahr(v){ if(typeof v==='boolean')return v; if(typeof v==='number')return v!==0; if(v instanceof FehlerWert) throw new ExcelFehler(v.code); throw new ExcelFehler('#WERT!'); }
function vergleiche(a,op,b){
  a=einzelwert(a); b=einzelwert(b);
  let x,y;
  if(a==='') a=(typeof b==='number')?0:''; if(b==='') b=(typeof a==='number')?0:'';
  if(typeof a==='number'&&typeof b==='number'){x=a;y=b;}
  else if(typeof a==='string'&&typeof b==='string'){x=a.toLowerCase();y=b.toLowerCase();}
  else if(typeof a==='boolean'&&typeof b==='boolean'){x=+a;y=+b;}
  else { const r=t=>typeof t==='number'?0:(typeof t==='string'?1:2); x=r(a);y=r(b); }
  switch(op){case '=':return x===y;case '<>':return x!==y;case '<':return x<y;case '>':return x>y;case '<=':return x<=y;case '>=':return x>=y;}
}
function gleich(ist,soll){ return alsText(ist).trim().toLowerCase()===alsText(soll).trim().toLowerCase(); }
