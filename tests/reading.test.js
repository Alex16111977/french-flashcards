/* node tests/reading.test.js: stories, look-alike pairs and verb forms */
const fs=require('fs'), path=require('path'), assert=require('assert');
const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const src=[...R('reading.html').matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].slice(0,-1)
  .filter(m=>!['shared.js','theme.js'].includes(m[1])).map(m=>m[1]?R(m[1]):m[2]).join('\n')+R('basic-grammar.js');
const shared=R('shared.js'), mistakes=shared.match(/const Mistakes = \{[^]*?\n\};/)[0];
const store={}, localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>store[k]=String(v)};
const P=new Function('localStorage','const shuffle=a=>[...a];'+mistakes+src+R('confusables.js')+'\nconst base=baseCards(), A1=(fillBasic("A1"),takeDeck("A1")), A2=(fillBasic("A2"),takeDeck("A2"));\nreturn {A1,A2,B1,B2,UNITS:{...BASIC_UNITS,B1:B1.units,B2:B2.units},base,READINGS,storyParts,partsText,makeGlosser,CONFUSABLES,pairItems,formVariants,bestCheck,formPerson,isForm,findForm,verbGap,Mistakes};')(localStorage);

const G=P.makeGlosser([...P.B1.cards,...P.B2.cards,...P.base]); let words=0;
assert.equal(new Set(P.READINGS.map(r=>r.level+r.unit)).size,45); assert.equal(P.READINGS.length,45);
assert.deepStrictEqual([...new Set(P.READINGS.map(r=>r.level))],['A1','A2','B1','B2']);
for(const l of ['A1','A2','B1','B2']) assert.deepStrictEqual(P.READINGS.filter(r=>r.level===l).map(r=>r.unit), Object.keys(P.UNITS[l]).map(Number).filter(Boolean), l);
for(const r of P.READINGS) assert(new Set(r.text.match(/\{[^}]+\}/g)).size>=(r.level[0]==='A'?6:1), r.title);
for(const r of P.READINGS) for(const p of P.storyParts(r.text)) for(const s of p){
  assert(P.partsText(s).length<=200, 'too long for the voice: '+P.partsText(s));
  for(const x of s){
    if(x.card){ const c=G.card(r.level,x.card); assert(c&&P[r.level].cards.some(y=>y.fr===x.card&&y.unit===r.unit), r.title+': '+x.card); words++; }
    else if(x.word){ const g=G.word(x.t); assert(g&&g.ua&&g.base, r.title+': '+x.t); words++; }
    else assert(!/\p{L}/u.test(x.t.replace(/^-t-$/,'')), 'not clickable: '+x.t);
  }
}
for(const r of P.READINGS) assert.equal(P.storyParts(r.text).map(p=>p.map(P.partsText).join('')).join('\n'), r.text.replace(/\{([^|}]+)\|[^}]+\}/g,'$1'));

/* every sentence has a translation in the same place */
const UA=new Function(R('readings-ua.js')+R('examples-ua.js')+'return {READINGS_UA,EXAMPLE_UA}')();
const cyr=s=>/^[^ыэъё]*$/i.test(s)&&/[а-яіїєґ]/i.test(s);
for(const r of P.READINGS){ const u=UA.READINGS_UA[r.level+'-'+r.unit];
  assert.deepStrictEqual(u.map(p=>p.length), P.storyParts(r.text).map(p=>p.length), r.title); assert(u.flat().every(cyr), r.title); }
const examples=new Set([...P.B1.cards,...P.B2.cards].filter(c=>c.kind==='v'&&c.example).map(c=>c.example));
assert.deepStrictEqual([...examples].sort(), Object.keys(UA.EXAMPLE_UA).sort()); assert(Object.values(UA.EXAMPLE_UA).every(cyr));

const items=P.pairItems(P.CONFUSABLES); assert.equal(new Set(items.map(x=>x.id)).size,items.length);
for(const x of items){ assert.equal(x.text.split('___').length,2,x.text); assert.notEqual(x.right,x.wrong,x.text); assert(cyr(x.ua),x.text); assert(x.pair.tip&&x.pair.ua.length===2); }

/* every form in the tables can be typed as it is shown, and without the pronoun */
let forms=0;
for(const c of [...P.B1.cards,...P.B2.cards]) if(c.kind==='v') for(const [t,list] of Object.entries(c.conj)) list.forEach((f,i)=>{
  if(!P.isForm(f)) return; forms++; const v=P.formVariants(f), who=P.formPerson(c,t,i);
  assert(['je','tu','il','nous','vous','ils'].includes(who), c.fr+' '+t+' '+f+' '+who);
  assert(v.every(x=>!/[()]/.test(x)&&x.trim())); assert.equal(P.bestCheck(v[0],v),'ok');
});
const v=P.formVariants('que nous soyons allé(e)s');
for(const a of ['que nous soyons allés','nous soyons allées','soyons allés']) assert.equal(P.bestCheck(a,v),'ok',a);
assert.equal(P.bestCheck('soyons alles',v),'accent'); assert.equal(P.bestCheck('sommes allés',v),'no');
const gaps=[...P.B1.cards,...P.B2.cards].filter(c=>c.kind==='v').map(P.verbGap).filter(Boolean), found=gaps.filter(g=>P.findForm(g.card,g.tenses[0],g.answer));
assert(found.length/gaps.length>.98, found.length+' of '+gaps.length);

/* a mistake leaves the list after two right answers in a row */
const M=P.Mistakes, x={t:'gender',noun:'table'}, n=()=>Object.values(M.load());
M.mark(x,true); assert.equal(n().length,0); M.mark(x,false); M.mark(x,false); assert.equal(n()[0].n,2);
M.mark(x,true); M.mark(x,false); M.mark(x,true); assert.equal(n().length,1); M.mark(x,true); assert.equal(n().length,0);
M.fromPage('edito-b2-verbs','être',false); assert.deepStrictEqual([n()[0].level,n()[0].kind,n()[0].fr],['B2','v','être']);
console.log('ok:',P.READINGS.length,'stories,',words,'clickable words,',P.CONFUSABLES.length,'pairs,',items.length,'questions,',forms,'verb forms');
