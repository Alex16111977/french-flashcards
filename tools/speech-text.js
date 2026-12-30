/* Card text → what the voice should say. Used by build-audio.js and the tests. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const DECKS = {
  B1: ['edito.js','edito-content.js','edito-data-4-12.js','edito-data-7-9.js','edito-data-10-12.js','edito-verbs-4-12.js','edito-cahier-expr.js','edito-verbs-extra.js','edito-expr-extra.js','edito-words-extra.js'],
  B2: ['edito.js','edito-b2.js','edito-b2-words.js','edito-b2-expr.js','edito-b2-verbs.js'],
};
/* A1 and A2 come from the base lists, see basic.js */
const BASIC = ['data.js','data-mots.js','data-verbs.js','basic-tr.js','basic-grammar.js','edito.js','basic.js'];
const LEVELS = ['A1','A2','B1','B2'];
function loadDeck(level){
  if(level[0] === 'A'){
    const all = BASIC.map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
    const d = new Function(all + `\n;fillBasic('${level}');return {w:EDITO_WORDS,x:EDITO_EXPR,v:EDITO_VERBS};`)();
    d.v = d.v.map(c => ({...c, unit: null}));   // there it is a group of verbs, not a unit
    return d;
  }
  const src = DECKS[level].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  return new Function(src + '\n;return {w:EDITO_WORDS,x:EDITO_EXPR,v:EDITO_VERBS};')();
}
const tidy = s => s.replace(/\s*[=≠≈→\/;|]\s*/g, ', ').replace(/[«»"“”]/g, '').replace(/…|\.\.\./g, ', ')
  .replace(/\s+([,.])/g, '$1').replace(/([,.!?])(\s*,)+/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,.]+|[\s,]+$/g, '').trim();
function noBrackets(s){
  const out = tidy(s.replace(/\([^)]*\)/g, ' '));
  return out || tidy(s.replace(/[()]/g, ' '));
}
/* "41" → "сорок один": the voice cannot read figures */
const ONES = ' один два три чотири п\'ять шість сім вісім дев\'ять десять одинадцять дванадцять тринадцять чотирнадцять п\'ятнадцять шістнадцять сімнадцять вісімнадцять дев\'ятнадцять'.split(' ');
const TENS = '  двадцять тридцять сорок п\'ятдесят шістдесят сімдесят вісімдесят дев\'яносто'.split(' ');
const HUNDREDS = ' сто двісті триста чотириста п\'ятсот шістсот сімсот вісімсот дев\'ятсот'.split(' ');
function numberUa(n){
  for(const [size, one, few, many] of [[1e9, 'мільярд', 'мільярди', 'мільярдів'], [1e6, 'мільйон', 'мільйони', 'мільйонів'], [1e3, 'тисяча', 'тисячі', 'тисяч']]) if(n >= size){
    const k = Math.floor(n / size), last = k % 100 > 10 && k % 100 < 20 ? 5 : k % 10, count = k === 1 ? '' : numberUa(k);
    const fem = size === 1e3 ? count.replace(/один$/, 'одна').replace(/два$/, 'дві') : count;
    return [fem, last === 1 ? one : last > 1 && last < 5 ? few : many, numberUa(n % size)].filter(Boolean).join(' ');
  }
  return [HUNDREDS[Math.floor(n / 100)], n % 100 < 20 ? ONES[n % 100] : TENS[Math.floor(n % 100 / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '')].filter(Boolean).join(' ');
}
/* a figure alone becomes words; nothing is said twice: "40, сорок" → "сорок" */
const parts = s => s.split(', ').map(p => /^\d[\d ]*$/.test(p) ? numberUa(+p.replace(/ /g, '')) : p)
  .filter((p, i, all) => p.length < 4 || all.indexOf(p) === i).join(', ');
const FR_SAY = [['1,60 m', 'un mètre soixante'], ['bac +4', 'bac plus quatre']];
const LET = 'a-zà-ÿœа-яіїєґ';
const joined = s => s.replace(new RegExp(`(^|[^${LET}])\\(([^)\\s]+)\\)(?=[${LET}])`, 'gi'), '$1$2');   // (se) / (re)créer → recréer
const masc = s => s.replace(new RegExp(`([${LET}])\\([^)\\s]{1,6}\\)`, 'gi'), '$1');                      // attachant(e) → attachant
const fem  = s => s.replace(new RegExp(`([${LET}])\\(([a-zà-ÿ]{1,5})\\)`, 'gi'), '$1$2');
function sayFr(fr){
  let s = joined(fr.replace(/’/g, "'").replace(/^\((se|ne)\) /i, '$1 '))
    .replace(/\bqq?ch\b\.?/g, 'quelque chose').replace(/\bqq?n\b\.?/g, "quelqu'un");
  FR_SAY.forEach(([a, b]) => { s = s.replace(a, b); });
  const both = s.match(/^le\/la (.*)$/);                        // le/la cousin(e) → le cousin, la cousine
  if(both) s = `le ${masc(both[1])}, la ${fem(both[1])}`;
  return noBrackets(masc(s));
}
const sayUa = ua => parts(noBrackets(masc(joined(ua))));
module.exports = {LEVELS, loadDeck, sayFr, sayUa};
