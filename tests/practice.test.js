/* node tests/practice.test.js */
const fs=require('fs'), path=require('path'), assert=require('assert');
const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
/* the same files in the same order as on the pages */
const page=R('search.html'), src=[...page.matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].slice(0,-1)
  .filter(m=>!['shared.js','theme.js'].includes(m[1])).map(m=>m[1]?R(m[1]):m[2]).join('\n');
const P=new Function('const shuffle=a=>[...a];'+src+'\nreturn {B1,B2,base:baseCards(),verbGap,wordGaps,nounCard,endingStats,endingHint,buildIndex,searchCards,canDictate,spoken,checkText,diffText,weakTest,makeRound,plain};')();
for(const f of ['dictation','gaps','gender','search','mistakes','conj','reading','exercises']) assert.equal(R(f+'.html').match(/<script src="data.js[^]*?const B2[^]*?<\/script>/)[0], page.match(/<script src="data.js[^]*?const B2[^]*?<\/script>/)[0], f);
const E=[...P.B1.cards,...P.B2.cards], all=[...P.base,...E];
const {loadDeck}=require('../tools/speech-text.js');
for(const [l,d] of [['B1',P.B1],['B2',P.B2]]){ const w=loadDeck(l); assert.equal(d.cards.length, w.w.length+w.x.length+w.v.length); }
assert.notEqual(P.B1.units[1], P.B2.units[1]);

assert.equal(P.checkText("L’École !","l'école"),'ok'); assert.equal(P.checkText('la foret','la forêt'),'accent');
assert.equal(P.checkText('la forêts','la forêt'),'no'); assert.equal(P.checkText('','la'),'no'); assert.equal(P.checkText('le coeur','le cœur'),'ok');
const d=P.diffText('la foret','la forêt'); assert.deepStrictEqual(d.want.filter(x=>!x[1]).map(x=>x[0]),['ê']); assert.deepStrictEqual(d.typed.filter(x=>!x[1]).map(x=>x[0]),['e']);

for(const c of all.filter(P.canDictate)) assert.equal(P.checkText(P.spoken(c.fr),P.spoken(c.fr)),'ok',c.fr);
assert(!P.canDictate({fr:'le/la pote'}) && P.canDictate({fr:"l'enfance (f.)"}));

assert.equal(P.nounCard("l'enfance (f.)").g,'f'); assert.equal(P.nounCard('le neveu, la nièce'),null); assert.equal(P.nounCard("l'eau"),null); assert.equal(P.nounCard('manger'),null);
const nouns=all.filter(c=>c.kind==='w').map(c=>P.nounCard(c.fr, c.g)).filter(Boolean), st=P.endingStats(nouns);
assert(nouns.length>1500); assert.equal(P.endingHint(st,'nation').m,0); assert.equal(P.endingHint(st,'table'),null);

const vg=E.filter(c=>c.kind==='v').map(P.verbGap).filter(Boolean); assert(vg.length>500);
for(const g of vg){ assert.equal(g.before+g.answer+g.after, g.card.example.replace(/[’ʼ]/g,"'")); assert(g.tenses.length, g.card.fr); }
const wg=P.wordGaps(all,E.filter(c=>c.example).map(c=>({fr:c.example}))); assert(wg.length>150 && wg.every(g=>g.answer.length>3));

const ix=P.buildIndex(all), top=q=>P.searchCards(ix,q)[0];
assert.equal(top('fut').cards[0].fr,'être'); assert.equal(top('морква').cards[0].fr,'la carotte'); assert.equal(top("здоров'я").cards[0].fr,'la santé');
assert(top('avoir').cards.length>=2); assert.deepStrictEqual(P.searchCards(ix,'a'),[]); assert.deepStrictEqual(P.searchCards(ix,'(*'),[]); assert.deepStrictEqual(P.searchCards(ix,'zzzz'),[]);

/* the base list: no repeats, both meanings kept, a gender where the card does not show it */
assert.equal(new Set(P.base.map(c=>c.kind+c.fr)).size,P.base.length);
assert(/адвокат/.test(P.base.find(c=>c.fr==="l'avocat").ua) && /авокадо/.test(P.base.find(c=>c.fr==="l'avocat").ua));
assert.equal(P.nounCard("l'eau",'f').g,'f'); assert.equal(P.nounCard('le départ ≠ l\'arrivée (f.)'),null);
const bg=P.base.flatMap(c=>(c.examples||[]).map(([example])=>({...c,example}))).map(P.verbGap).filter(Boolean); assert(bg.length>250,'base gaps '+bg.length);

const now=1000, weak=P.weakTest(k=>k==='edito-words'?{a:{due:900,box:2},b:{due:2000,box:3}}:{},k=>k==='edito-b2-verbs'?{unknown:['c']}:{},now);
assert(weak('B1','w','a') && !weak('B1','w','b') && !weak('B2','w','a') && weak('B2','v','c') && !weak('A','w','a'));
const r=P.makeRound([1,2,3,4,5,6]); const x=r.next(); r.again(x); const seq=[]; for(let y; (y=r.next());) seq.push(y); assert.deepStrictEqual(seq,[2,3,4,5,1,6]);
console.log('ok:',vg.length,'verb gaps,',wg.length,'word gaps,',nouns.length,'nouns,',all.length,'cards');
