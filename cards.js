/* The buttons of every card page (words, expressions, verbs).
   The page defines PAGE and deck = {chosen(), chips(), draw(card), say(card, flipped)}:
   chosen() is the list for the unit, theme or group that is selected. */
const NEW_CARDS = 20, UNDO_MS = 6000;
let cards = [], i = 0, listMode = 'all', shuffled = false, ordered = [];
let markTimer = 0, undoTimer = 0, before = null, said = '', slow = false;
const $id = id => document.getElementById(id);

const hardCards = () => { const bad = new Set(Progress.get(PAGE).unknown||[]); return deck.chosen().filter(c => bad.has(c.fr)); };
/* cards whose time has come, then new ones; both only from what is selected */
function reviewCards(){
  const byFr = new Map(deck.chosen().map(c => [c.fr, c]));
  return SRS.queue(PAGE, [...byFr.keys()], NEW_CARDS).map(k => byFr.get(k));
}

function showList(mode = 'all', keepUndo){
  const list = mode === 'review' ? reviewCards() : mode === 'hard' ? hardCards() : deck.chosen();
  if(!list.length && mode !== 'all'){ toast(mode === 'hard' ? 'складних карток тут немає' : 'усе повторено'); return; }
  if(!keepUndo) hideUndo();
  listMode = mode; shuffled = false; cards = list; i = 0;
  deck.chips(); render();
}

function render(){
  const n = cards.length, keys = uniq(deck.chosen().map(c => c.fr)), srs = SRS.load(PAGE), old = new Set(Progress.get(PAGE).known||[]);
  const count = {fresh:0, learning:0, known:0};      // marks from before the schedule count as «вчу»
  keys.forEach(k => count[!srs[k] && old.has(k) ? 'learning' : SRS.stage(srs[k])]++);
  $id('nNew').textContent = count.fresh; $id('nLearn').textContent = count.learning; $id('nKnown').textContent = count.known;
  $id('nUnk').textContent = hardCards().length;
  $id('knownN').textContent = Object.values(srs).filter(c => SRS.stage(c) === 'known').length;
  $id('streak').textContent = Streak.current();
  const press = (id, on) => { $id(id).classList.toggle('on', on); $id(id).setAttribute('aria-pressed', on); };
  press('hardBtn', listMode === 'hard'); press('reviewBtn', listMode === 'review'); press('shuffleBtn', shuffled);
  $id('reviewBtn').textContent = listMode === 'review' ? '✕ Вийти з повторення'
    : `↻ Повторити ${SRS.dueKeys(PAGE, keys).length} · нові ${Math.min(NEW_CARDS, SRS.newKeys(PAGE, keys).length)}`;
  $id('inner').classList.remove('flip');
  if(!n){ $id('pos').textContent = '0/0'; return; }
  i = ((i % n) + n) % n;
  $id('pos').textContent = (i+1)+'/'+n;
  $id('progBar').style.width = ((i+1)/n*100)+'%';
  $id('okIn').textContent = SRS.waitText(PAGE, cards[i].fr, 'good');
  $id('noIn').textContent = SRS.waitText(PAGE, cards[i].fr, 'hard');
  deck.draw(cards[i]);
  if($id('ende')) $id('ende').textContent = [cards[i].en, cards[i].de].filter(Boolean).join(' · ');
}
function go(d){ if(!cards.length || markTimer) return; i += d; render(); }

/* one press counts once: until the next card is in, other presses are ignored */
function mark(ok){
  if(!cards.length || markTimer) return;
  const c = cards[i], keys = [Progress.key(PAGE), SRS.key(PAGE), Mistakes.KEY, Streak.KEY];
  before = {cards, i, listMode, shuffled, ordered, store:keys.map(k => [k, localStorage.getItem(k)])};
  const back = SRS.waitText(PAGE, c.fr, ok ? 'good' : 'hard');
  Progress[ok ? 'addKnown' : 'addUnknown'](PAGE, c.fr);
  SRS.review(PAGE, c.fr, ok ? 'good' : 'hard');
  showUndo((ok ? '✓ знаю' : '✗ складно')+' · через '+back);
  markTimer = setTimeout(() => {
    markTimer = 0;
    if(listMode === 'all' || i < cards.length-1) return go(1);
    // the end of a review or of the hard cards
    const more = listMode === 'hard' && hardCards().length;
    showList(more ? 'hard' : 'all', true);
    toast(more ? 'ще раз складні: '+more : 'Готово! Далі всі картки');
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
  hideUndo(); render();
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

function startCards(back){
  if($id('dirBtn')){
    setDir(localStorage.getItem(DIR_KEY) === 'ua');
    $id('dirBtn').onclick = () => { const ua = document.body.dataset.dir !== 'ua'; localStorage.setItem(DIR_KEY, ua ? 'ua' : 'fr'); setDir(ua); render(); toast(ua ? 'спереду українська' : 'спереду французька'); };
  }
  const flip = () => $id('inner').classList.toggle('flip');
  $id('card').onclick = flip;
  $id('prevBtn').onclick = () => go(-1);
  $id('nextBtn').onclick = () => go(1);
  $id('okBtn').onclick = () => mark(true);
  $id('noBtn').onclick = () => mark(false);
  $id('spBtn').onclick = speakCard;
  $id('shuffleBtn').onclick = toggleShuffle;
  $id('reviewBtn').onclick = () => { if(!markTimer) showList(listMode === 'review' ? 'all' : 'review'); };
  $id('hardBtn').onclick = () => { if(!markTimer) showList(listMode === 'hard' ? 'all' : 'hard'); };
  document.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') go(1); else if(e.key === 'ArrowLeft') go(-1);
    else if(e.key === 'ArrowDown' || e.key === ' '){ e.preventDefault(); flip(); }
    else if(e.key === 'ArrowUp') speakCard();
  });
  showList();
  if(back) go(cards.findIndex(c => c.fr === back.fr));
}
