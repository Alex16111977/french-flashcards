/* node tests/basic.test.js: the sections A1 and A2 */
const fs=require('fs'),path=require('path'),assert=require('assert'),R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const src=[...R('edito-a1.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]).filter(f=>!['theme.js','edito-srs.js','shared.js'].includes(f)).map(R).join('\n');
const D=new Function(src+'\nreturn {fillBasic,unitName,deckWords,VERBS,PHRASES,GRAMMAR,BASIC_TR,EDITO_WORDS,EDITO_EXPR,EDITO_VERBS,EDITO_GRAMMAR,EDITO_UNITS,EDITO_TENSES}')();
let phrases=0;
for(const l of ['A1','A2']){
  D.fillBasic(l);
  assert.equal(D.EDITO_WORDS.length,D.deckWords(l).length); assert.equal(D.EDITO_VERBS.length,D.VERBS.filter(v=>v.level===l).length); phrases+=D.EDITO_EXPR.length;
  for(const c of [...D.EDITO_WORDS,...D.EDITO_EXPR,...D.EDITO_VERBS]) assert(c.fr&&c.ua&&c.en&&c.de&&!/undefined/.test(JSON.stringify(c)),l+': '+c.fr);
  for(const w of D.EDITO_WORDS){ assert(w.ipa&&/^[a-zɛɔəœøɑ̃ʁʃʒɲɡɥŋ ,]+$/u.test(w.ipa),w.fr+' ['+w.ipa+']'); assert(w.theme&&w.unit in D.EDITO_UNITS,w.fr); }
  for(const u in D.EDITO_UNITS) assert(D.EDITO_WORDS.some(w=>w.unit==u),l+' unit '+u);
  for(const v of D.EDITO_VERBS){ assert(v.example&&v.exampleUa,v.fr); for(const t of D.EDITO_TENSES) assert(v.conj[t].length===(t==='impératif'?3:6),v.fr+' '+t); }
  for(const list of [D.EDITO_WORDS,D.EDITO_EXPR,D.EDITO_VERBS]) assert.equal(new Set(list.map(c=>c.fr)).size,list.length);
  for(const g of D.EDITO_GRAMMAR){ assert(g.fr&&g.ua&&g.note&&g.unit in D.EDITO_UNITS,g.fr); for(const t of g.tables) for(const r of t.rows) assert.equal(r.length,t.head.length,g.fr+': '+r[0]); }
  console.log('ok:',l,D.EDITO_WORDS.length,'words,',D.EDITO_EXPR.length,'phrases,',D.EDITO_VERBS.length,'verbs,',D.EDITO_GRAMMAR.length,'grammar topics');
}
assert.equal(phrases,Object.values(D.PHRASES).flat().length);
