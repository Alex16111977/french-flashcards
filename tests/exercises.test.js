/* node tests/exercises.test.js */
const fs=require('fs'), path=require('path'), assert=require('assert');
const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const src=[...R('exercises.html').matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].slice(0,-1).filter(m=>!['shared.js','theme.js'].includes(m[1])).map(m=>m[1]?R(m[1]):m[2]).join('\n');
const P=new Function('const shuffle=a=>[...a];'+src+'\nreturn {S:exerciseSets(EXERCISES,baseCards(),B1.cards,B2.cards),E:EXERCISES,pairSets,answerCard,answerWays,bestCheck,plain};')();
for(const e of P.E) for(const q of [...e.gaps,...e.defs]) if(q.fr&&q.fr!=='-') assert(P.S.flatMap(s=>s.items).some(x=>x.answer===q.answer&&x.card&&x.card.fr===q.fr),'no such card: '+q.fr);
const cyr=s=>/^[^ыэъё]*$/i.test(s)&&/[а-яіїєґ]/i.test(s), none=[];
assert.equal(P.E.length,72); assert.equal(P.S.filter(s=>s.level==='A2').length,24); assert.equal(P.S.filter(s=>s.level==='B1').length,24); assert.equal(P.S.filter(s=>s.level==='B2').length,24);
for(let u=1;u<=12;u++) assert.equal(P.S.filter(s=>s.level==='B2'&&s.unit===u).length,2,'B2 unit '+u);
for(const e of P.E.filter(e=>e.level==='B2')){ const s=P.S.find(s=>s.level==='B2'&&s.title===e.title);
  assert.deepEqual([e.gaps.length,e.defs.length,e.odd.length],[5,3,1],e.title); for(const t of e.themes) assert(s.cards.some(c=>c.theme===t),e.title+': no theme '+t);
  assert(s.cards.every(c=>c.level==='B2')&&s.items.every(q=>q.kind==='x'||q.card&&q.card.level==='B2'),e.title); } assert(P.S.filter(s=>s.level==='A1').length>=20);
assert.equal(new Set(P.S.map(s=>s.id)).size,P.S.length);
for(const s of P.S){
  assert(s.cards.length>=4&&s.cards.every(c=>c.fr&&c.kind==='w'&&c.level),s.id); assert(P.pairSets(s.cards,a=>a,1)[0].list.length>=4,s.id);
  for(const p of P.pairSets(s.cards,a=>a,3)) assert.equal(new Set(p.list.map(c=>c.ua)).size,p.list.length);
  if(s.level==='A1') continue; assert.equal(s.items.length,9,s.id);
  for(const q of s.items){
    if(q.kind==='g'){ assert(cyr(q.ua)&&q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),s.id+q.answer); if(!q.card) none.push(q.answer); }
    if(q.kind==='d'){ assert(q.others.length>=3&&!q.others.includes(q.answer),s.id+q.answer); assert(!P.plain(q.text).split(' ').includes(P.plain(q.answer).split(' ').pop()),'answer in the question: '+q.answer); if(!q.card) none.push(q.answer); }
    if(q.kind==='x') assert(q.options.length===4&&q.options.includes(q.answer)&&cyr(q.why),s.id);
  }
}
assert.equal(P.bestCheck('volcan',P.answerWays('le volcan')),'ok');
console.log('ok:',P.S.length,'sets,',P.S.reduce((n,s)=>n+s.items.length,0),'tasks; no card for',none.length+':',none.join(', '));
if(process.argv[2]) for(const s of P.S) for(const q of s.items) if(q.card) console.log(q.answer,'→',q.card.fr);
