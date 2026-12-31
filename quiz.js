/* The quiz of one level: rounds of 10 words.
   The page defines PAGE, DECK, unitLabel(u) and speakClean(fr). */
const ROUND = 10, RETRY_AFTER = 3;
let mode = 'choice', unit = 'all', pool = [], timer = 0;
let queue = [], q = null, again = false, answered = false;       // the round, and the question on the screen
let size = 0, asked = 0, done = 0, right = 0, wrongs = [];
const $q = id => document.getElementById(id);
const allUnits = [...new Set(EDITO_WORDS.map(w => w.unit))].sort((a, b) => a - b);

/* first the words that are due or hard, then new ones, then the rest */
function pickRound(){
  const byFr = new Map(pool.map(w => [w.fr, w])), keys = shuffle([...byFr.keys()]);
  const due = new Set([...SRS.dueKeys(DECK, keys), ...(Progress.get(DECK).unknown||[])]), fresh = new Set(SRS.newKeys(DECK, keys));
  const srs = SRS.load(DECK), left = keys.filter(k => !(srs[k]||{}).out);          // without «Уже знаю»
  const rank = k => due.has(k) ? 0 : fresh.has(k) ? 1 : 2;
  return (left.length ? left : keys).sort((a, b) => rank(a) - rank(b)).slice(0, ROUND).map(k => byFr.get(k));
}
function startRound(words){
  clearTimeout(timer);
  pool = EDITO_WORDS.filter(w => unit === 'all' || w.unit === unit);
  const list = words || pickRound();
  queue = list.map(w => ({w, again:false})); size = list.length; asked = done = right = 0; wrongs = [];
  $q('qpanel').classList.remove('finished');
  setScore(); next();
}
function next(){
  clearTimeout(timer); answered = false; $q('nextQ').hidden = true;
  if(!queue.length) return showSum();
  ({w:q, again} = queue.shift()); if(!again) asked++;
  ask();
}
/* only the first try is graded; a missed word comes back until it is right, and stays «складне» */
function judge(ok){
  answered = true;
  if(!again){
    SRS.review(DECK, q.fr, ok ? 'good' : 'hard');
    Progress[ok ? 'addKnown' : 'addUnknown'](DECK, q.fr);
    if(ok) right++; else wrongs.push(q);
  }
  if(ok) done++; else queue.splice(Math.min(RETRY_AFTER, queue.length), 0, {w:q, again:true});
  setScore();
}
function setScore(){
  $q('score').textContent = right+'/'+size;
  $q('streak').textContent = Streak.current();
  $q('qbar').style.width = (size ? done/size*100 : 0)+'%';
}

/* wrong answers: the same part of speech from the same theme, then the same unit, then the rest; never a synonym */
const wordKind = w => /^\d/.test(w.ua) ? 'number' : /^(le |la |l['’]|les |un |une |des |le\/la )/.test(w.fr) ? 'n' : /^(se |s['’])?\S+(er|ir|re|oir)( |$)/.test(w.fr) && /ти(ся)?([ ,;(]|$)/.test(w.ua) ? 'v' : 'o';
const senses = w => w.ua.toLowerCase().replace(/\([^)]*\)/g, '').split(/[;,\/]/).map(x => x.trim()).filter(Boolean);
function similarWords(q, words, n = 3){
  const kind = wordKind(q), used = new Set(senses(q)), out = [];
  const far = w => (wordKind(w) === kind ? 0 : 3) + (w.unit === q.unit ? w.theme === q.theme ? 0 : 1 : 2);
  for(const w of shuffle(words).map(w => [far(w), w]).sort((a, b) => a[0] - b[0]).map(x => x[1])){
    const s = senses(w); if(w.fr === q.fr || s.some(x => used.has(x))) continue;
    s.forEach(x => used.add(x)); out.push(w); if(out.length === n) break;
  }
  return out;
}
/* another kind of question must not ask the word whose answer was just on the screen */
function skipShown(){
  if(!queue.length) return ask();
  queue.push({w:q, again}); if(!again) asked--;
  next();
}

function ask(){
  const opts = $q('opts'), form = $q('typeForm'), typing = mode === 'type', count = again ? 'ще раз' : asked+' з '+size;
  $q('qplay').style.display = 'none'; $q('qipa').textContent = '';
  opts.style.display = typing ? 'none' : 'grid'; form.style.display = typing ? 'block' : 'none';
  $q('qkind').textContent = {type:'українською → français', listen:'на слух → українською', choice:'français → українською'}[mode]+' · '+count;
  if(typing){
    $q('qword').textContent = q.ua; $q('typeFb').textContent = '';
    const inp = $q('tinput'); inp.value = ''; inp.className = 'tinput'; inp.focus();
    return;
  }
  const choices = shuffle([q, ...similarWords(q, EDITO_WORDS)]);
  if(mode === 'listen'){
    $q('qword').textContent = '🔊'; $q('qplay').style.display = 'grid'; $q('qplay').onclick = () => speakClean(q.fr); speakClean(q.fr);
  } else { $q('qword').textContent = q.fr; $q('qipa').textContent = q.ipa ? '['+q.ipa+']' : ''; }
  opts.innerHTML = choices.map((c, k) => `<button class="qopt" data-ua="${c.ua.replace(/"/g,'&quot;')}"><span class="k">${'ABCD'[k]}</span>${c.ua}</button>`).join('');
  opts.querySelectorAll('.qopt').forEach(b => b.onclick = () => answer(b));
}
function answer(btn){
  if(answered) return;
  const ok = btn.dataset.ua === q.ua;
  $q('opts').querySelectorAll('.qopt').forEach(b => { b.classList.add('dis'); if(b.dataset.ua === q.ua) b.classList.add('ok'); });
  if(!ok){ btn.classList.add('no'); if(mode === 'listen') $q('qword').textContent = q.fr; }
  judge(ok); finish(ok, 650);
}
/* a right answer moves on by itself; after a mistake there is time to read */
function finish(ok, ms){
  if(ok){ timer = setTimeout(next, ms); return; }
  const b = $q('nextQ'); b.hidden = false; b.focus({preventScroll:true}); b.scrollIntoView({block:'nearest'});
}

function showSum(){
  q = null; $q('qpanel').classList.add('finished');
  const missed = [...wrongs], n = missed.length;
  $q('sum').innerHTML = `<div class="big">${right} з ${size}</div>
    <p class="sub">${n ? 'Ці слова тепер серед складних. Повтори їх одразу або почни нові 10.' : 'Без помилок!'}</p>
    ${missed.map((w, k) => `<div class="entry"><div><b>${w.fr}</b><div class="sub">${w.ua}</div></div><button class="ctrl sp" type="button" data-k="${k}" title="Прослухати" aria-label="Прослухати">🔊</button></div>`).join('')}
    <div class="sumbtns">${n ? '<button class="btn" type="button" id="sumWrong">Повторити помилки</button>' : ''}<button class="btn ${n ? 'ghost' : ''}" type="button" id="sumNext">Наступні 10</button></div>`;
  $q('sum').querySelectorAll('[data-k]').forEach(b => b.onclick = () => speakClean(missed[b.dataset.k].fr));
  if(n) $q('sumWrong').onclick = () => startRound(shuffle(missed));
  $q('sumNext').onclick = () => startRound();
}

function renderUnits(){
  $q('units').innerHTML = `<button class="chip ${unit==='all'?'active':''}" data-u="all">Усі · ${EDITO_WORDS.length}</button>` +
    allUnits.map(u => `<button class="chip ${unit===u?'active':''}" data-u="${u}">${unitLabel(u)}</button>`).join('');
  $q('units').querySelectorAll('.chip').forEach(b => b.onclick = () => { unit = b.dataset.u === 'all' ? 'all' : +b.dataset.u; renderUnits(); startRound(); });
}
function setMode(m){ mode = m; document.querySelectorAll('#modes .chip').forEach(b => b.classList.toggle('active', b.dataset.m === m)); }

function startQuiz(){
  $q('typeForm').onsubmit = e => {
    e.preventDefault(); if(answered) return;
    const inp = $q('tinput'), typed = normAnswer(inp.value); if(!typed) return;
    // another card with the same Ukrainian prompt is a correct answer too
    const ok = EDITO_WORDS.some(w => w.ua === q.ua && answerVariants(w.fr).includes(typed));
    inp.classList.add(ok ? 'ok' : 'no');
    $q('typeFb').innerHTML = ok ? '✓ правильно' : '✗ правильно: <b>'+q.fr+'</b>';
    judge(ok); finish(ok, 700);
  };
  document.querySelectorAll('#modes .chip').forEach(b => b.onclick = () => { const was = mode; setMode(b.dataset.m); if(!q) startRound(); else if(answered) next(); else if(b.dataset.m !== was) skipShown(); });
  $q('nextQ').onclick = next;
  $q('restart').onclick = () => startRound();
  const back = Place.resume(PAGE);
  if(back){ if(allUnits.includes(back.unit)) unit = back.unit; if(['choice','type','listen'].includes(back.mode)) setMode(back.mode); }
  Place.detail = () => ({unit, mode, text:document.querySelector('#units .active').textContent});
  renderUnits(); startRound();
}
