/* The buttons of every card page (words, expressions, verbs).
   The page defines PAGE and deck = {chosen(), chips(), draw(card), say(card, flipped)}:
   chosen() is the list for the unit, theme or group that is selected. */
const NEW_CARDS = 20, UNDO_MS = 6000;
let cards = [], i = 0, listMode = 'all', shuffled = false, ordered = [];
let markTimer = 0, undoTimer = 0, before = null, said = '', slow = false, skipTold = false;
const $id = id => document.getElementById(id);

const hardCards = () => { const bad = new Set(Progress.get(PAGE).unknown||[]), srs = SRS.load(PAGE); return deck.chosen().filter(c => bad.has(c.fr) && !(srs[c.fr]||{}).out); };
const outCards = () => { const srs = SRS.load(PAGE); return deck.chosen().filter(c => (srs[c.fr]||{}).out); };

/* cards whose time has come, then new ones (at most newLimit); both only from what is selected */
function studyCards(newLimit = Infinity){
  const byFr = new Map(deck.chosen().map(c => [c.fr, c])), skip = Skip.list(PAGE), old = new Set(Progress.get(PAGE).known||[]);
  const keys = [...byFr.keys()].filter(k => !skip.has(k)), fresh = SRS.newKeys(PAGE, keys);
  // marked as known before there was a schedule: after the really new ones
  return [...SRS.dueKeys(PAGE, keys), ...[...fresh.filter(k => !old.has(k)), ...fresh.filter(k => old.has(k))].slice(0, newLimit)].map(k => byFr.get(k));
}
const LISTS = {study:studyCards, all:() => deck.chosen(), review:() => Today.step ? studyCards(NEW_CARDS).slice(0, NEW_CARDS) : studyCards(NEW_CARDS), hard:hardCards, out:outCards};

/* study (the usual list) · all · review (a short portion) · hard · out («Уже знаю») */
function showList(mode = 'study', keepUndo){
  const list = LISTS[mode]();
  if(!list.length && mode !== 'study'){ toast({hard:'складних карток тут немає', out:'прибраних карток тут немає'}[mode] || 'усе повторено'); if(cards.length && mode !== listMode) return; mode = 'study'; }
  if(!keepUndo) hideUndo();
  listMode = mode; shuffled = false; cards = mode === 'study' ? studyCards() : list; i = 0;
  deck.chips(); render();
}

function render(){
  const n = cards.length, keys = uniq(deck.chosen().map(c => c.fr)), srs = SRS.load(PAGE), old = new Set(Progress.get(PAGE).known||[]), skip = Skip.list(PAGE);
  const count = {fresh:0, learning:0, known:0};      // marks from before the schedule count as «вчу»
  keys.forEach(k => count[!SRS.seen(srs[k]) && old.has(k) ? 'learning' : SRS.stage(srs[k])]++);
  $id('nNew').textContent = count.fresh; $id('nLearn').textContent = count.learning; $id('nKnown').textContent = count.known;
  $id('nUnk').textContent = hardCards().length;
  $id('knownN').textContent = Object.values(srs).filter(c => SRS.stage(c) === 'known').length;
  $id('streak').textContent = Streak.current();
  const press = (id, on) => { $id(id).classList.toggle('on', on); $id(id).setAttribute('aria-pressed', on); };
  press('hardBtn', listMode === 'hard'); press('reviewBtn', listMode === 'review'); press('shuffleBtn', shuffled);
  const today = keys.filter(k => !skip.has(k));
  $id('reviewBtn').textContent = listMode === 'review' ? '✕ Вийти з повторення'
    : `↻ Повторити ${SRS.dueKeys(PAGE, today).length} · нові ${Math.min(NEW_CARDS, SRS.newKeys(PAGE, today).length)}`;
  drawFilters(keys.length, outCards().length);
  $id('inner').classList.remove('flip');
  document.body.classList.toggle('nocards', !n);
  if(!n){ $id('pos').textContent = '0/0'; drawDone(keys.filter(k => skip.has(k) && !(srs[k]||{}).out).length); return; }
  i = ((i % n) + n) % n;
  const fr = cards[i].fr, out = !!(srs[fr]||{}).out;
  $id('pos').textContent = (i+1)+'/'+n;
  $id('progBar').style.width = ((i+1)/n*100)+'%';
  $id('okIn').textContent = SRS.waitText(PAGE, fr, 'good');
  $id('noIn').textContent = SRS.waitText(PAGE, fr, 'hard');
  $id('outBtn').textContent = out ? '↩ Повернути до навчання' : 'Уже знаю, більше не показувати';
  deck.draw(cards[i]);
  if($id('ende')) $id('ende').textContent = [cards[i].en, cards[i].de].filter(Boolean).join(' · ');
}
const daily = () => listMode === 'study' || listMode === 'review';
function go(d){
  if(!cards.length || markTimer) return;
  if(d > 0 && daily()){
    Skip.add(PAGE, cards[i].fr);
    if(!skipTold){ skipTold = true; toast('пропущено до завтра'); }
    if(i === cards.length-1) return endOfList();
  }
  i += d; render();
}
function endOfList(){
  const more = listMode === 'hard' && hardCards().length, was = listMode;
  showList(more ? 'hard' : was === 'out' && outCards().length ? 'out' : 'study', true);
  if(was !== 'study') toast(more ? 'ще раз складні: '+more : 'Готово!');
}

/* one press counts once: until the next card is in, other presses are ignored.
   how: ok «знаю» · no «складно» · out «уже знаю», or back to the learning */
function mark(how){
  if(!cards.length || markTimer) return;
  const c = cards[i], keys = [Progress.key(PAGE), SRS.key(PAGE), Mistakes.KEY, Mistakes.GONE, Streak.KEY, Skip.KEY];
  before = {cards, i, listMode, shuffled, ordered, store:keys.map(k => [k, localStorage.getItem(k)])};
  if(how === 'out'){
    const on = !SRS.isOut(PAGE, c.fr);
    if(on){ Progress.addKnown(PAGE, c.fr, true); Mistakes.drop(PAGE, c.fr); }
    SRS.setOut(PAGE, c.fr, on);
    showUndo(on ? 'Більше не з\'явиться' : 'Знову в навчанні');
  } else {
    const ok = how === 'ok', back = SRS.waitText(PAGE, c.fr, ok ? 'good' : 'hard');
    if(SRS.isOut(PAGE, c.fr) && !ok) SRS.setOut(PAGE, c.fr, false);      // «складно» brings the card back
    Progress[ok ? 'addKnown' : 'addUnknown'](PAGE, c.fr);
    SRS.review(PAGE, c.fr, ok ? 'good' : 'hard');
    showUndo((ok ? '✓ знаю' : '✗ складно')+' · через '+back);
  }
  markTimer = setTimeout(() => {
    markTimer = 0;
    if(listMode !== 'all' && i === cards.length-1) return endOfList();
    i++; render();
  }, 220);
}

function showUndo(text){
  let u = $id('undo');
  if(!u){
    u = document.createElement('div'); u.id = 'undo'; u.className = 'undo'; u.setAttribute('role', 'status');
    u.innerHTML = '<span></span><button type="button">Скасувати</button>';
    document.body.appendChild(u); u.lastChild.onclick = undo;
  }
  u.firstChild.textContent = text; u.classList.add('show');
  clearTimeout(undoTimer); undoTimer = setTimeout(hideUndo, UNDO_MS);
}
function hideUndo(){ clearTimeout(undoTimer); before = null; const u = $id('undo'); if(u) u.classList.remove('show'); }
function undo(){
  if(!before) return;
  clearTimeout(markTimer); markTimer = 0;
  before.store.forEach(([k, v]) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v));
  ({cards, i, listMode, shuffled, ordered} = before);
  hideUndo(); deck.chips(); render();
}

/* the same text a second time in a row is read slowly; long texts go in parts */
function speakCard(){
  if(!cards.length) return;
  const parts = [].concat(deck.say(cards[i], $id('inner').classList.contains('flip'))), key = parts.join();
  slow = key === said && !slow; said = key;
  if(slow) toast('повільно');
  const rate = slow ? .65 : 1, next = () => { const t = parts.shift(); if(t) speakFR(t, rate, next); };
  next();
}

function toggleShuffle(){
  if(!cards.length || markTimer) return;
  hideUndo();
  if(shuffled){ i = Math.max(0, ordered.indexOf(cards[i])); cards = ordered; } else { ordered = cards; cards = shuffle(cards); i = 0; }
  shuffled = !shuffled; render(); toast(shuffled ? 'перемішано' : 'звичайний порядок');
}

/* which language is in front; the page and the choice are the same for words and expressions */
const DIR_KEY = 'fr.cards.dir';
function setDir(ua){
  document.body.dataset.dir = ua ? 'ua' : 'fr';
  const [a, b] = $id('inner').children;              // the two sides swap places
  a.classList.toggle('front', !ua); a.classList.toggle('back', ua); b.classList.toggle('front', ua); b.classList.toggle('back', !ua);
  b.querySelector('.lbl').textContent = ua ? 'українською' : 'UA · EN · DE';
  $id('dirBtn').textContent = ua ? 'UA → FR' : 'FR → UA';
}

/* unit, theme and the kind of list, folded into one line above the cards */
const FILTERS = {units:'Юніт', cats:'Тема', themes:'Тема'};
function buildPage(){
  const box = document.createElement('details'), rows = Object.keys(FILTERS).map($id).filter(Boolean), last = rows[rows.length-1];
  box.id = 'filters'; box.className = 'filters'; box.innerHTML = '<summary></summary><div class="units" id="views"></div>';
  rows[0].before(box); rows.forEach(r => { box.append(r); r.addEventListener('click', e => { if(r === last && e.target.closest('.chip')) box.open = false; }); });
  const out = document.createElement('button');
  out.id = 'outBtn'; out.type = 'button'; out.className = 'outbtn'; out.onclick = () => mark('out');
  document.querySelector('.fc-controls').before(out);
  const done = document.createElement('div'); done.id = 'doneBox'; done.className = 'panel donebox'; $id('card').before(done);
}
function drawFilters(all, out){
  const box = $id('filters'); if(!box) return;
  const views = [['study','До вивчення',''], ['all','Усі картки',' · '+all], ['out','Уже знаю',' · '+out]], now = views.some(v => v[0] === listMode) ? listMode : '';
  $id('views').innerHTML = views.map(([v, t, n]) => `<button class="chip ${v === now ? 'active' : ''}" data-v="${v}">${t}${n}</button>`).join('');
  $id('views').querySelectorAll('.chip').forEach(b => b.onclick = () => { if(!markTimer){ showList(b.dataset.v); box.open = false; } });
  const names = Object.keys(FILTERS).filter($id).map(id => { const a = $id(id).querySelector('.active'), t = a ? a.textContent.replace(/ · \d+$/, '') : ''; return FILTERS[id]+': '+(/^Усі/.test(t) ? 'усі' : t); });
  if(now && now !== 'study') names.push(now === 'all' ? 'усі картки' : 'уже знаю');
  box.firstElementChild.textContent = names.join(' · ');
}
/* nothing is left for today */
function drawDone(skipped){
  const box = $id('doneBox'); if(!box) return;
  box.innerHTML = `<h2>Тут на сьогодні все</h2><p class="sub">Слова повернуться, коли настане їхній день.</p><div class="sumbtns">${skipped ? `<button class="btn" id="unskip">Пропущені · ${skipped}</button>` : ''}<button class="btn ghost" id="showAll">Усі картки</button></div>`;
  if(skipped) $id('unskip').onclick = () => { Skip.clear(PAGE); showList(); };
  $id('showAll').onclick = () => showList('all');
}

function startCards(back){
  if($id('dirBtn')){
    setDir(localStorage.getItem(DIR_KEY) === 'ua');
    $id('dirBtn').onclick = () => { const ua = document.body.dataset.dir !== 'ua'; localStorage.setItem(DIR_KEY, ua ? 'ua' : 'fr'); setDir(ua); render(); toast(ua ? 'спереду українська' : 'спереду французька'); };
  }
  buildPage();
  const flip = () => $id('inner').classList.toggle('flip');
  $id('card').onclick = flip;
  $id('prevBtn').onclick = () => go(-1);
  $id('nextBtn').onclick = () => go(1);
  $id('okBtn').onclick = () => mark('ok');
  $id('noBtn').onclick = () => mark('no');
  $id('spBtn').onclick = speakCard;
  $id('shuffleBtn').onclick = toggleShuffle;
  $id('reviewBtn').onclick = () => { if(!markTimer) showList(listMode === 'review' ? 'study' : 'review'); };
  $id('hardBtn').onclick = () => { if(!markTimer) showList(listMode === 'hard' ? 'study' : 'hard'); };
  document.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') go(1); else if(e.key === 'ArrowLeft') go(-1);
    else if(e.key === 'ArrowDown' || e.key === ' '){ e.preventDefault(); flip(); }
    else if(e.key === 'ArrowUp') speakCard();
  });
  if(Today.step){ showList('review'); return; }
  showList();
  const at = back ? cards.findIndex(c => c.fr === back.fr) : -1;
  if(at > 0){ i = at; render(); }
}
