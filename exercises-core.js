/* «Вправи»: pure functions, covered by tests/exercises.test.js */
const noArticle = s => s.replace(/^(le\/la |les? |la |l'|une? |des )/i, '');
/* what may be typed: with or without the article */
const answerWays = a => [a, noArticle(a)];
/* the card behind an answer: "têtue" → têtu(e), "coup de foudre" → avoir un coup de foudre */
function answerCard(answer, cards){
  const text = c => ' ' + plain(c.fr.replace(/\(([a-z]{1,3})\)/g, '').replace(/\([^)]*\)/g, ' ').replace(/['’]/g, ' ')) + ' ';
  const a = plain(noArticle(answer).replace(/['’]/g, ' ')), stem = a.replace(/(es|e|s)$/, '');
  return cards.find(c => text(c) === ` ${a} ` || plain(noArticle(c.fr.replace(/\s*\([^)]*\)/g, ''))) === a) || cards.find(c => text(c).includes(` ${a} `))
    || (stem.length > 3 && cards.find(c => text(c).split(' ').some(w => w === stem || w === stem + 'e'))) || null;
}
/* "surmonté" → the verb surmonter */
function answerVerb(answer, verbs){
  const a = plain(answer), last = f => plain(bareForm(f).replace(/\(e?\)|\(s\)|\(e\)s/g, '')).split(' ').pop();
  return verbs.find(v => plain(v.fr.replace(/^(se |s')/, '')) === a) || verbs.find(v => Object.values(v.conj).flat().some(f => isForm(f) && [last(f), last(f) + 'e', last(f) + 's'].includes(a))) || null;
}
function exerciseSets(data, base, b1, b2){
  const words = base.filter(c => c.kind === 'w');
  const out = data.map(e => {
    const deck = {B1: b1, B2: b2}[e.level];
    const cards = e.level === 'A2' ? VOCAB['Édito A2'].filter(w => w.t === e.themes[0]).map(w => ({...words.find(c => c.fr === w.fr), ua: w.ua}))
      : deck.filter(c => c.kind === 'w' && c.unit === e.unit && e.themes.includes(c.theme));
    const verbs = e.level === 'A2' ? base.filter(c => c.kind === 'v') : deck.filter(c => c.kind === 'v' && c.unit === e.unit), find = x => x.fr ? [...cards, ...verbs, ...(deck || base)].find(c => c.fr === x.fr) || null : answerCard(x.answer, cards) || answerVerb(x.answer, verbs);
    const bank = e.gaps.map(g => g.answer), names = e.defs.map(d => d.answer), more = e.odd.flatMap(o => o.words);
    return {id: e.level + '-' + e.unit + '-' + e.title, level: e.level, unit: e.unit, title: e.title, cards, items: [
      ...e.gaps.map(g => ({...g, kind: 'g', options: bank, card: find(g)})),
      ...e.defs.map(d => ({...d, kind: 'd', others: [...new Set([...names, ...more])].filter(x => x !== d.answer), card: find(d)})),
      ...e.odd.map(o => ({kind: 'x', options: o.words, answer: o.odd, why: o.why})),
    ]};
  });
  /* Édito A1: the pages are plain word lists, so only pairs */
  for(const t of new Set(VOCAB['Édito A1'].map(w => w.t))){
    const m = t.match(/^U(\d+) · (.*)$/);
    out.push({id: 'A1-' + t, level: 'A1', unit: m ? +m[1] : 0, title: m ? m[2] : t, items: [],
      cards: VOCAB['Édito A1'].filter(w => w.t === t).map(w => ({...words.find(c => c.fr === w.fr), ua: w.ua}))});
  }
  return out;
}
/* rounds of six pairs without equal translations */
function pairSets(cards, mix, rounds){
  const seen = new Set(), list = mix(cards).filter(c => c.fr.length <= 45 && !seen.has(c.ua) && seen.add(c.ua)), out = [];
  for(let i = 0; i < rounds && list.length >= 4; i++) out.push({kind: 'p', list: list.splice(0, 6)});
  return out;
}
