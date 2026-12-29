/* node tests/decks.test.js: the A1 and A2 decks keep every word and show none twice */
const fs=require('fs'),path=require('path'),assert=require('assert'),R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const D=new Function(R('data.js')+R('data-mots.js')+'\nreturn {VOCAB,DECK_LEVELS,deckKey,deckWords}')();
for(const l of D.DECK_LEVELS){
  const all=[...D.VOCAB[l],...D.VOCAB['Édito '+l]], deck=D.deckWords(l), keys=new Set(deck.map(w=>D.deckKey(w.fr)));
  assert.equal(keys.size,deck.length); all.forEach(w=>assert(keys.has(D.deckKey(w.fr)),w.fr));
  const themes=new Set(all.map(w=>w.t));
  console.log('ok:',l,deck.length,'words,',themes.size,'themes');
  if(process.argv[2]) deck.filter(w=>w.ua.includes(';')&&!all.some(x=>x.ua===w.ua)).forEach(w=>console.log(w.fr,'|',w.ua));
}
