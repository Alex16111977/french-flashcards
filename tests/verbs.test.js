/* node tests/verbs.test.js: base words and verbs (data-mots.js, data-verbs.js) */
const fs=require('fs'), path=require('path'), assert=require('assert');
const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const D=new Function(['data.js','data-mots.js','data-verbs.js'].map(R).join('\n')+'\nreturn {VOCAB,PHRASES,VERBS,VERB_FAMILIES,VERB_TENSES,WITH_ETRE,KEY_VERBS,allWords};')();
const {loadDeck}=require('../tools/speech-text.js');
const cyr=s=>/^[^ыэъё]*$/i.test(s)&&/[а-яіїєґ]/i.test(s), by=new Map(D.VERBS.map(v=>[v.fr,v]));

assert.equal(D.VERBS.length,171); assert.equal(by.size,171);
for(const v of D.VERBS){
  assert(/^(A1|A2|B1|B2)$/.test(v.level)&&cyr(v.ua),v.fr); assert.equal(v.examples.length,2);
  for(const [fr,ua] of v.examples) assert(/[.!?]$/.test(fr)&&cyr(ua)&&/[.!?]$/.test(ua),v.fr+': '+fr+' '+ua);
  assert.deepStrictEqual(Object.keys(v.conj),D.VERB_TENSES);
  for(const [t,f] of Object.entries(v.conj)){ assert.equal(f.length,t==='impératif'?3:6); for(const x of f) assert(x&&!/undefined|que il|que elle/.test(x)&&!/\bje [aeiouéèê]/.test(x),v.fr+' '+t+': '+x); }
}
/* the same forms as in the Édito decks; there monter is «ставити виставу» with avoir */
const n=s=>s.replace(/\([es]*\)/g,'').replace(/’/g,"'").replace(/s?\s*!?$/,''); let same=0;
for(const l of ['B1','B2']) for(const c of loadDeck(l).v){ const v=by.get(c.fr); if(!v) continue;
  for(const t in c.conj) if(v.conj[t]&&!(c.fr==='monter'&&/composé|parfait|passé/.test(t))) c.conj[t].forEach((f,i)=>{ assert.equal(n(v.conj[t][i]),n(f),`${c.fr} ${t}`); same++; }); }
assert(same>5000);
const f=(v,t,i)=>by.get(v).conj[t][i];
assert.equal(f('dire','présent',4),'vous dites'); assert.equal(f('interdire','présent',4),'vous interdisez'); assert.equal(f('manger','imparfait',0),'je mangeais'); assert.equal(f('manger','imparfait',3),'nous mangions');
assert.equal(f('acheter','futur simple',0),"j'achèterai"); assert.equal(f('commencer','présent',3),'nous commençons'); assert.equal(f('aller','subjonctif présent',0),"que j'aille"); assert.equal(f('naître','passé composé',0),'je suis né(e)');
assert.equal(f('aller','impératif',0),'va'); assert.equal(f('ouvrir','impératif',0),'ouvre'); assert.equal(f('envoyer','futur simple',0),"j'enverrai"); assert.equal(f('boire','subjonctif présent',3),'que nous buvions'); assert.equal(f('être','imparfait',5),'ils étaient');
for(const [k,x] of Object.entries(D.VERB_FAMILIES)) x.verbs.forEach(v=>assert(by.has(v),k+': '+v)); D.KEY_VERBS.concat([...D.WITH_ETRE]).forEach(v=>assert(by.has(v),v));

/* words */
for(const [k,list] of Object.entries(D.VOCAB)){ for(const w of list){ assert(w.fr&&w.ua&&w.t&&(!w.g||/^[mf]$/.test(w.g)),k+': '+JSON.stringify(w)); if(!/^[\d ]+$/.test(w.ua)) assert(/^[^ыэъё]*$/i.test(w.ua),w.ua); }
  const seen=new Set(); for(const w of list){ const x=w.t+w.fr; if(/^Édito/.test(k)) assert(!seen.has(x),k+' repeats '+w.fr); seen.add(x); } }
assert(D.VOCAB['Édito A1'].length>600&&D.VOCAB['Édito A2'].length>880); assert.equal(new Set(D.allWords().map(w=>w.fr)).size,D.allWords().length);
assert(D.PHRASES['У магазині'].length>=24);
console.log('ok:',D.VERBS.length,'verbs,',same,'forms equal to Édito,',D.allWords().length,'words');
