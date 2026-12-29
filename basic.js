/* ============================================================
   Sections A1 and A2: fill the EDITO_* arrays, so their pages work like the B1 and B2 ones.
   Load after data.js, data-mots.js, data-verbs.js, basic-tr.js, basic-grammar.js and edito.js.
============================================================ */
const BASIC_UNITS = {
  A1: {0: 'Основи', 1: 'Знайомство', 2: 'Сім\'я та захоплення', 3: 'Їжа та покупки', 4: 'Місто', 5: 'Одяг, речі, погода', 7: 'Дім', 8: 'Спорт і здоров\'я', 9: 'Природа', 10: 'Робота'},
  A2: {1: 'Життя та дозвілля', 2: 'Спогади та природа', 3: 'Житло', 4: 'Люди', 5: 'Техніка і зв\'язок', 6: 'Їжа', 7: 'Здоров\'я', 8: 'Медіа', 9: 'Покупки та ручна робота', 10: 'Подорожі', 11: 'Навчання і робота', 12: 'Довкілля'},
};
/* themes without a unit number → unit and theme of the Édito list */
const BASIC_THEMES = {
  A1: {'Дієслова на -er': [0, 'Дієслова'], 'Сім\'я': [2, 'Сім\'я'], 'Їжа': [3, 'Продукти'], 'Покупки': [3, 'Покупки'], 'Кухня і стіл': [3, 'Кухня і стіл'], 'Транспорт': [4, 'Транспорт'], 'Одяг': [5, 'Одяг'], 'Кольори': [5, 'Кольори'], 'Дім': [7, 'Житло'], 'Тіло': [8, 'Тіло і здоров\'я']},
  A2: {'Дозвілля': [1, 'Дозвілля'], 'Життя': [1, 'Життєвий шлях'], 'Спогади': [2, 'Спогади'], 'Природа': [2, 'Пейзажі та погода'], 'Житло': [3, 'Житло та оренда'], 'Характер': [4, 'Риси характеру'], 'Техніка': [5, 'Наука і техніка'], 'Ресторан': [6, 'Ресторан'], 'Здоров\'я': [7, 'Тіло і здоров\'я'], 'Гроші': [9, 'Споживання'], 'Подорож': [10, 'Подорож'], 'Професії': [11, 'Світ праці'], 'Тварини': [12, 'Тварини']},
};
const VERB_GROUPS = ['Ключові', 'На -er', 'На -ir', 'Інші неправильні'];
const verbGroup = v => KEY_VERBS.includes(v.fr) ? 0 : /er$/.test(v.fr) ? 1 : /ss/.test(v.conj['présent'][3]) && /ir$/.test(v.fr) ? 2 : 3;
/* unit 0 has a name but no number */
const unitName = u => (+u ? `U${u} · ` : '') + EDITO_UNITS[u];

function fillBasic(level){
  Object.keys(EDITO_UNITS).forEach(u => delete EDITO_UNITS[u]);
  Object.assign(EDITO_UNITS, BASIC_UNITS[level]);
  EDITO_TENSES.splice(0, Infinity, ...VERB_TENSES);
  const tr = c => ({fr: c.fr, ua: c.ua, ...BASIC_TR.get(c.fr)});
  [EDITO_WORDS, EDITO_EXPR, EDITO_VERBS, EDITO_GRAMMAR].forEach(a => a.splice(0));
  EDITO_WORDS.push(...deckWords(level).map(w => {
    const m = w.t.match(/^U(\d+) · (.*)$/), [unit, theme] = m ? [+m[1], m[2]] : BASIC_THEMES[level][w.t] || [0, w.t];
    return {unit, theme, ...tr(w)};
  }).sort((a, b) => a.unit - b.unit || (!a.unit && (a.theme === 'Дієслова') - (b.theme === 'Дієслова'))));
  for(const [cat, list] of Object.entries(PHRASES)) if(phraseLevel(cat) === level) EDITO_EXPR.push(...list.map(c => ({cat, ...tr(c)})));
  EDITO_VERBS.push(...VERBS.filter(v => v.level === level).map(v => ({unit: verbGroup(v), ...tr(v), conj: v.conj, example: v.example, exampleUa: v.exampleUa})).sort((a, b) => a.unit - b.unit));
  EDITO_GRAMMAR.push(...BASIC_GRAMMAR[level]);
}
