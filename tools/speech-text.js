/* Card text → what the voice should say. Used by build-audio.js and the tests. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const DECKS = {
  B1: ['edito.js','edito-content.js','edito-data-4-12.js','edito-data-7-9.js','edito-data-10-12.js','edito-verbs-4-12.js','edito-cahier-expr.js','edito-verbs-extra.js','edito-expr-extra.js','edito-words-extra.js'],
  B2: ['edito.js','edito-b2.js','edito-b2-words.js','edito-b2-expr.js','edito-b2-verbs.js'],
};
function loadDeck(level){
  const src = DECKS[level].map(f => fs.readFileSync(path.join(ROOT, f), 'utf8')).join('\n');
  return new Function(src + '\n;return {w:EDITO_WORDS,x:EDITO_EXPR,v:EDITO_VERBS};')();
}
const tidy = s => s.replace(/\s*[=≠≈→\/;|]\s*/g, ', ').replace(/[«»"“”]/g, '').replace(/…|\.\.\./g, ', ')
  .replace(/\s+([,.])/g, '$1').replace(/([,.!?])(\s*,)+/g, '$1').replace(/\s+/g, ' ').replace(/^[\s,.]+|[\s,]+$/g, '').trim();
function noBrackets(s){
  const out = tidy(s.replace(/\([^)]*\)/g, ' '));
  return out || tidy(s.replace(/[()]/g, ' '));
}
const LET = 'a-zà-ÿœа-яіїєґ';
const joined = s => s.replace(new RegExp(`(^|[^${LET}])\\(([^)\\s]+)\\)(?=[${LET}])`, 'gi'), '$1$2');   // (se) / (re)créer → recréer
const masc = s => s.replace(new RegExp(`([${LET}])\\([^)\\s]{1,6}\\)`, 'gi'), '$1');                      // attachant(e) → attachant
const fem  = s => s.replace(new RegExp(`([${LET}])\\(([a-zà-ÿ]{1,5})\\)`, 'gi'), '$1$2');
function sayFr(fr){
  let s = joined(fr.replace(/’/g, "'").replace(/^\((se|ne)\) /i, '$1 '))
    .replace(/\bqq?ch\b\.?/g, 'quelque chose').replace(/\bqq?n\b\.?/g, "quelqu'un");
  const both = s.match(/^le\/la (.*)$/);                        // le/la cousin(e) → le cousin, la cousine
  if(both) s = `le ${masc(both[1])}, la ${fem(both[1])}`;
  return noBrackets(masc(s));
}
const sayUa = ua => noBrackets(masc(joined(ua)));
module.exports = {loadDeck, sayFr, sayUa};
