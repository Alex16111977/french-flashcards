/* ============================================================
   Shared by «Диктант», «Пропуски», «Le чи la», «Пошук» and «Слухати».
   The pure functions up to "page parts" are covered by tests/practice.test.js
============================================================ */

/* B1 and B2 fill the same EDITO_* arrays: take the cards out before the next level loads */
function takeDeck(level){
  const d = {words: EDITO_WORDS.splice(0), expr: EDITO_EXPR.splice(0), verbs: EDITO_VERBS.splice(0), units: {...EDITO_UNITS}};
  const tag = (list, kind) => list.map(c => ({...c, level, kind, unit: c.unit ?? null}));
  return {units: d.units, cards: [...tag(d.words, 'w'), ...tag(d.expr, 'x'), ...tag(d.verbs, 'v')]};
}
/* the A1–B2 modules from data.js, as the same kind of cards */
function baseCards(){
  const words = new Map(), senses = s => s.split(/[;,/]\s*/).map(x => x.trim());
  for(const [sub, list] of Object.entries(VOCAB)) for(const c of list){
    const old = words.get(c.fr);
    if(!old) words.set(c.fr, {...c, sub, theme: c.t, kind: 'w'});
    else { old.g ||= c.g; if(!senses(c.ua).some(x => senses(old.ua).includes(x))) old.ua += '; ' + c.ua; }   // l'avocat: адвокат; авокадо
  }
  const phrases = Object.entries(PHRASES).flatMap(([theme, list]) => list.map(c => ({...c, theme, kind: 'x'})));
  const verbs = VERBS.map(c => ({...c, sub: c.level, kind: 'v'}));
  // deck: the section (A1 or A2) that has this very card, so that practice counts there too
  const decks = new Map(DECK_LEVELS.slice().reverse().flatMap(l => deckWords(l).map(w => [w.fr, l])));
  const deckOf = c => c.kind === 'w' ? decks.get(c.fr) : c.kind === 'x' ? phraseLevel(c.theme) : DECK_LEVELS.includes(c.level) ? c.level : null;
  return [...words.values(), ...phrases, ...verbs].map(c => { const l = deckOf(c); return {...c, ...BASIC_TR.get(c.fr), level: 'A', unit: null, deck: l ? 'edito-' + l.toLowerCase() : null}; });
}

/* ---- repetition: the same storage as the card pages ---- */
const DECK_KIND = {w: '-words', x: '-expr', v: '-verbs'};
const deckName = (level, kind) => level === 'A' ? null : 'edito' + (level === 'B1' ? '' : '-' + level.toLowerCase()) + DECK_KIND[kind];
/* quiet: the mistake is already listed in another form (a verb tense, for example) */
function gradeCard(card, ok, quiet){
  const deck = card.deck ? card.deck + DECK_KIND[card.kind] : deckName(card.level, card.kind);
  if(!deck){ Streak.mark(); if(!quiet) Mistakes.mark({t: 'word', level: card.level, kind: card.kind, fr: card.fr}, ok); return; }
  SRS.review(deck, card.fr, ok ? 'good' : 'hard');
  Progress[ok ? 'addKnown' : 'addUnknown'](deck, card.fr, quiet);
}
/* is the card marked as hard, or is its repetition due? */
function weakTest(srsOf, progressOf, now){
  const memo = {};
  return (level, kind, fr) => {
    const deck = deckName(level, kind); if(!deck) return false;
    const m = memo[deck] ||= {srs: srsOf(deck), hard: new Set(progressOf(deck).unknown || [])};
    return m.hard.has(fr) || !!(m.srs[fr] && m.srs[fr].reps !== 0 && !m.srs[fr].out && m.srs[fr].due <= now);
  };
}

/* ---- comparing answers ---- */
const bare = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const plain = s => (s || '').toLowerCase().normalize('NFC').replace(/[’ʼ`´]/g, "'").replace(/œ/g, 'oe')
  .replace(/[^\p{L}\p{N}' -]/gu, ' ').replace(/[\s-]+/g, ' ').trim();
/* 'ok' · 'accent' (only accents are wrong) · 'no' */
function checkText(typed, want){
  const a = plain(typed), b = plain(want);
  return a === b ? 'ok' : a && bare(a) === bare(b) ? 'accent' : 'no';
}
/* letters of both texts, marked true where they match (longest common subsequence) */
function diffText(typed, want){
  const A = [...typed.normalize('NFC').replace(/[’ʼ`´]/g, "'")], B = [...want.normalize('NFC').replace(/[’ʼ`´]/g, "'")];
  const same = (x, y) => x.toLowerCase() === y.toLowerCase();
  const t = Array.from({length: A.length + 1}, () => new Array(B.length + 1).fill(0));
  for(let i = A.length - 1; i >= 0; i--) for(let j = B.length - 1; j >= 0; j--)
    t[i][j] = same(A[i], B[j]) ? t[i+1][j+1] + 1 : Math.max(t[i+1][j], t[i][j+1]);
  const a = A.map(c => [c, false]), b = B.map(c => [c, false]);
  for(let i = 0, j = 0; i < A.length && j < B.length;){
    if(same(A[i], B[j])){ a[i++][1] = true; b[j++][1] = true; }
    else if(t[i+1][j] >= t[i][j+1]) i++; else j++;
  }
  return {typed: a, want: b};
}

/* ---- verb forms ---- */
const SUBJECT = /^(je |j'|tu |ils? |elles? |on |nous |vous )/i;
/* "que je suis allé(e)" → every way to type it: with or without que, the pronoun and the brackets */
function formVariants(f){
  let all = [''];
  f.replace(/[’ʼ]/g, "'").split(/(\([^)]*\))/).forEach(s => { all = s[0] === '(' ? all.flatMap(a => [a, a + s.slice(1, -1)]) : all.map(a => a + s); });
  return [...new Set(all.flatMap(a => { const b = a.replace(/^(que |qu')/i, ''); return [a, b, b.replace(SUBJECT, '')]; }))];
}
const bestCheck = (typed, list) => { const r = list.map(v => checkText(typed, v)); return r.includes('ok') ? 'ok' : r.includes('accent') ? 'accent' : 'no'; };
const isForm = f => !!f && !/^[—-]?$/.test(f.trim());
function formPerson(card, tense, i){
  const f = card.conj[tense][i]; if(tense === 'impératif') return ['tu', 'nous', 'vous'][i];
  const m = f.replace(/^(que |qu')/i, '').match(SUBJECT); return m ? m[0].trim().replace("j'", 'je') : 'il';
}
/* where a form from a sentence stands in the verb table */
function findForm(card, tense, answer){
  const a = plain(answer), i = (card.conj[tense] || []).findIndex(f => isForm(f) && formVariants(f).some(v => [bareForm(v), bareForm(v) + 'e', bareForm(v) + 's', bareForm(v) + 'es'].some(x => plain(x) === a)));
  return i < 0 ? null : {t: 'form', level: card.level, fr: card.fr, tense, i};
}

/* ---- dictation ---- */
const spoken = fr => fr.replace(/\s*=.*$/, '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
/* only cards where what you hear is exactly what you write */
const canDictate = c => { const s = spoken(c.fr); return s.length > 1 && !/[\/…,;:+≠(\d]|\.\.\.|\bqq/.test(s) && s.length <= 70; };

/* ---- le / la ---- */
/* g: the gender, when the card does not show it (l'eau) */
function nounCard(fr, given){
  const s = fr.replace(/[’ʼ]/g, "'").replace(/\s*=.*$/, '').trim(), mark = s.match(/\((m|f)\.?(\s*pl\.?)?\)\s*$/);
  const text = s.replace(/\s*\([^)]*\)\s*$/, '');
  const m = text.match(/^(le |la |l'|les |un |une )(.+)$/);
  if(!m || /[\/,…()≠]/.test(text)) return null;
  const byArticle = {'le ': 'm', 'un ': 'm', 'la ': 'f', 'une ': 'f'}[m[1]], g = mark ? mark[1] : given || byArticle;
  if(!g || (byArticle && byArticle !== g)) return null;
  return {g, noun: m[2], shown: /^l/.test(m[1]) && !byArticle ? m[1] + m[2] : m[2], text};
}
/* what the deck itself says about an ending: {end:'tion', f:80, m:0} */
function endingStats(nouns){
  const st = {};
  new Map(nouns.filter(n => !/[ -]/.test(n.noun)).map(n => [n.noun.toLowerCase(), n])).forEach((n, w) => {
    for(let k = 2; k <= 5 && k < w.length - 1; k++){ const e = w.slice(-k); (st[e] ||= {end: e, m: 0, f: 0})[n.g]++; }
  });
  return st;
}
function endingHint(stats, noun){
  const w = noun.toLowerCase(); if(/[ -]/.test(w)) return null;
  for(let k = 5; k >= 2; k--){ const s = stats[w.slice(-k)]; if(k < w.length - 1 && s && s.m + s.f >= 8 && Math.max(s.m, s.f) / (s.m + s.f) >= .85) return s; }
  return null;
}

/* ---- gaps ---- */
const L_ = 'a-zà-ÿœæ', esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const findWord = (text, w) => [...text.matchAll(new RegExp(`(?<![${L_}])${esc(w)}(?![${L_}])`, 'gi'))];
const bareForm = f => f.replace(/^(que |qu')/i, '').replace(/^(je |j'|tu |ils? |elles? |on |nous |vous )/i, '').replace(/^(me |m'|te |t'|se |s'|nous |vous )/i, '').replace(/\s*!$/, '');
/* the conjugated verb in its own example sentence */
function verbGap(v){
  if(!v.example || !v.conj) return null;
  const text = v.example.replace(/[’ʼ]/g, "'"), forms = new Map();
  for(const [tense, list] of Object.entries(v.conj)) for(const f of list || []){
    if(!f || f === '—' || f === '-') continue;
    const b = bareForm(f), all = / /.test(b) && tense !== 'futur proche' ? [b, b + 'e', b + 's', b + 'es'] : [b];
    all.forEach(x => { if(!forms.has(x)) forms.set(x, new Set()); forms.get(x).add(tense); });
  }
  const best = [...forms.keys()].sort((a, b) => b.length - a.length).find(f => findWord(text, f).length === 1);
  if(!best || best === v.fr.replace(/^(se |s')/, '')) return null;
  const m = findWord(text, best)[0];
  const before = text.slice(0, m.index), can = forms.get(best);
  // the same form can belong to several tenses: name only those the sentence allows
  let tenses = [...can].filter(t => t === 'impératif' ? !before.trim() : !t.startsWith('subjonctif') || /(^|[^a-zà-ÿœ])(que |qu')/i.test(before));
  if(!before.trim() && can.has('impératif')) tenses = ['impératif'];
  return {before, answer: m[0], after: text.slice(m.index + m[0].length), tenses: tenses.length ? tenses : [...can], card: v};
}
/* nouns of the deck inside the example sentences; the word before must look like an article or preposition */
const BEFORE_NOUN = /(?:^|[^a-zà-ÿœ])(?:les?|la|l'|une?|des?|d'|du|aux?|à|ce|cet|cette|ces|[mts](?:on|a|es)|notre|nos|votre|vos|leurs?|en|sans|chaque|quel(?:le)?s?)\s?$/i;
/* parts of set phrases or adjectives, not the noun on the card */
const GAP_SKIP = new Set('tout fait suite bien courant nouvelle départ peine terrain devoir'.split(' '));
/* the sentences use another meaning than the card; such a gap does not count for the card's repetition */
const GAP_UA = {livre: 'книга', pièce: 'кімната', café: "кава; кав'ярня", place: 'місце', train: 'поїзд', tableau: 'картина; таблиця', billet: 'квиток', carte: 'карта; меню; листівка',
  étiquette: 'ярлик', gravité: 'серйозність', service: 'обслуговування; відділ', genre: 'вид, тип', thèse: 'теза', main: 'рука', quai: 'платформа', option: 'варіант', bois: 'деревина', cinéma: 'кіно',
  règle: 'правило', gorge: 'ущелина', société: 'компанія; суспільство', ligne: 'лінія; en ligne = онлайн', verre: 'скло; склянка', appel: 'дзвінок; заклик', annonce: 'оголошення', journal: 'газета; випуск новин',
  bateau: 'човен, корабель', radio: 'радіо', panne: 'поломка, збій', quartier: 'квартал, район'};
function wordGaps(cards, sentences){
  const out = [], byWord = new Map();
  cards.filter(c => c.kind === 'w').forEach(c => { const n = nounCard(c.fr, c.g); if(n && !/ /.test(n.noun) && n.noun.length > 3) byWord.set(n.noun.toLowerCase(), c); });
  const seen = new Set();
  sentences.forEach(s => {
    if(seen.has(s.fr)) return; seen.add(s.fr);
    const text = s.fr.replace(/[’ʼ]/g, "'");
    for(const m of text.matchAll(new RegExp(`[${L_}]+(?:-[${L_}]+)*`, 'gi'))){
      const card = byWord.get(m[0].toLowerCase()), before = text.slice(0, m.index);
      if(card && !GAP_SKIP.has(m[0].toLowerCase()) && BEFORE_NOUN.test(before) && findWord(text, m[0]).length === 1)
        out.push({before, answer: m[0], after: text.slice(m.index + m[0].length), card, ua: s.ua, meaning: GAP_UA[m[0].toLowerCase()]});
    }
  });
  return out;
}

/* ---- search ---- */
const searchKey = s => bare((s || '').toLowerCase().replace(/[’ʼ`´]/g, "'")).replace(/(\p{Script=Cyrillic})'(?=\p{Script=Cyrillic})/gu, '$1')
  .replace(/[^\p{L}\p{N}']+/gu, ' ').trim();
function buildIndex(cards){
  return cards.map(c => {
    const forms = new Map();
    if(c.conj) for(const [t, list] of Object.entries(c.conj)) for(const f of list || []) if(f && f.length > 1){ const k = searchKey(bareForm(f)); if(!forms.has(k)) forms.set(k, [f, t]); }
    return {c, fr: searchKey(c.fr), ua: searchKey(c.ua), other: searchKey([c.en, c.de].filter(Boolean).join(' ')), forms};
  });
}
function searchCards(index, query){
  const q = searchKey(query); if(q.length < 2) return [];
  const rate = t => !t ? 0 : t === q || t.replace(/^(les? |la |l'|une? |se |s')/, '').replace(/ (m|f)( pl)?$/, '') === q ? 5
    : (' ' + t + ' ').includes(' ' + q + ' ') || (' ' + t.replace(/'/g, "' ") + ' ').includes(' ' + q + ' ') ? 4
    : (' ' + t.replace(/'/g, "' ")).includes(' ' + q) ? 3 : t.includes(q) ? 1 : 0;
  const out = [];
  index.forEach(r => {
    let n = Math.max(rate(r.fr), rate(r.ua), rate(r.other) >= 3 ? 2 : 0), form = null;
    if(n < 5 && r.forms.has(q) && r.forms.get(q)[0] !== r.c.fr){ n = 4.5; form = r.forms.get(q); }
    if(n) out.push({card: r.c, n, form, len: r.fr.length});
  });
  out.sort((a, b) => b.n - a.n || a.len - b.len);
  // the same word from several levels is one result; so is a verb that is also a word card
  const groups = new Map();
  out.forEach(r => { const k = (r.card.kind === 'x' ? 'x' : '') + searchKey(r.card.fr); groups.has(k) ? groups.get(k).cards.push(r.card) : groups.set(k, {cards: [r.card], form: r.form}); });
  return [...groups.values()];
}

/* ---- a round: no repeats, a missed item comes back a few items later ---- */
function makeRound(items){
  const left = shuffle(items).slice(0, typeof Today !== 'undefined' && Today.step ? 10 : Infinity);
  return {next: () => left.shift() || null, again: x => left.splice(Math.min(4, left.length), 0, x), left: () => left.length};
}

/* ================= page parts ================= */
const html = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LEVEL_NAME = {key: 'Ключові неправильні', all: 'Усе', A1: 'Édito A1', A2: 'Édito A2', B1: 'Édito B1', B2: 'Édito B2'};
const chipHtml = (on, val, text, off) => `<button class="chip ${on ? 'active' : ''}" aria-pressed="${!!on}" data-v="${html(val)}" ${off ? 'disabled' : ''}>${html(text)}</button>`;
function chipRow(el, list, on, pick){
  const left = el.scrollLeft;
  el.innerHTML = list.map(([v, t, off]) => chipHtml(on(v), v, t, off)).join(''); el.scrollLeft = left;
  el.querySelectorAll('.chip').forEach((b, i) => b.onclick = () => pick(list[i][0]));
}
/* level and unit chips; f = {level, unit}, change() runs after a choice */
function levelBar(levelsEl, unitsEl, levels, units, f, change){
  const asked = new URLSearchParams(location.search).get('l'); if(levels.includes(asked)) f.level = asked;   // ?l=A2 opens that level
  const draw = () => {
    chipRow(levelsEl, levels.map(l => [l, LEVEL_NAME[l]]), v => v === f.level, v => { f.level = v; f.unit = 'all'; draw(); change(); });
    const names = units[f.level]; unitsEl.style.display = names ? '' : 'none';
    if(names) chipRow(unitsEl, [['all', 'Усі юніти'], ...Object.keys(names).map(u => [+u, `U${u} · ${names[u]}`])], v => v === f.unit, v => { f.unit = v; draw(); change(); });
  };
  draw();
}
/* base cards have the level A; the learner sees A1, A2 or the level of the old list */
const levelOf = c => c.level !== 'A' ? c.level : c.deck ? c.deck.slice(-2).toUpperCase() : (c.sub || '').slice(-2);
/* «Уже знаю» on the card pages: not asked anywhere */
const outMemo = {};
const isOut = c => { const d = c.deck ? c.deck + DECK_KIND[c.kind] : deckName(c.level, c.kind); return !!d && !!((outMemo[d] ||= SRS.load(d))[c.fr] || {}).out; };
const inFilter = (c, f) => !isOut(c) && (f.level === 'all' || levelOf(c) === f.level) && (f.unit === 'all' || c.unit === f.unit);
/* buttons for letters that are missing on a Ukrainian keyboard */
function accentBar(el, input){
  el.className = 'accents';
  el.innerHTML = [...'éèêëàâçùûîïôœ'].map(c => `<button type="button" class="chip">${c}</button>`).join('');
  el.querySelectorAll('button').forEach(b => { b.onmousedown = e => e.preventDefault(); b.onclick = () => {
    if(input.readOnly) return; const s = input.selectionStart, e = input.selectionEnd; input.setRangeText(b.textContent, s, e, 'end'); input.focus(); }; });
}
const diffHtml = d => d.map(([c, ok]) => ok ? html(c) : `<mark>${html(c)}</mark>`).join('');
