/* ============================================================
   Shared helpers: sidebar chrome, TTS, toast, progress
============================================================ */

const PAGES = [
  {id:'index',     href:'index.html',     label:'Дім',         ic:'H', tint:'sand',   sec:'Огляд'},
  {id:'search',    href:'search.html',    label:'Пошук',       ic:'⌕', tint:'sky',    sec:'Огляд'},
  {id:'mistakes',  href:'mistakes.html',  label:'Мої помилки', ic:'!', tint:'blush',  sec:'Огляд'},
  {id:'sync',      href:'sync.html',      label:'Мої пристрої', ic:'⇄', tint:'mint',  sec:'Огляд'},
  {id:'edito-listen', href:'edito-listen.html', label:'Слухати', ic:'♪', tint:'mint', sec:'У дорозі'},
  {id:'dictation', href:'dictation.html', label:'Диктант',     ic:'✎', tint:'sky',    sec:'Тренування'},
  {id:'gaps',      href:'gaps.html',      label:'Пропуски',    ic:'…', tint:'butter', sec:'Тренування'},
  {id:'exercises', href:'exercises.html', label:'Вправи',      ic:'✓', tint:'mint',   sec:'Тренування'},
  {id:'gender',    href:'gender.html',    label:'Le чи la',    ic:'L', tint:'blush',  sec:'Тренування'},
  {id:'conj',      href:'conj.html',      label:'Дієвідміна на час', ic:'⏱', tint:'mint', sec:'Тренування'},
  {id:'pairs',     href:'pairs.html',     label:'Схожі слова', ic:'≈', tint:'lilac',  sec:'Тренування'},
  {id:'reading',   href:'reading.html',   label:'Читання',     ic:'¶', tint:'peach',  sec:'Тренування'},
  {id:'phrases',   href:'phrases.html',   label:'Фрази',       ic:'03', tint:'peach',  sec:'Словник'},
  {id:'dialogues', href:'dialogues.html', label:'Діалоги',     ic:'04', tint:'sky',    sec:'Словник'},
  {id:'verbs',     href:'verbs.html',     label:'Дієслова',    ic:'05', tint:'butter', sec:'Довідник'},
  {id:'method',    href:'method.html',    label:'Методичка',   ic:'M', tint:'peach',  sec:'Довідник'},
  {id:'grammar',   href:'grammar.html',   label:'Граматика',   ic:'06', tint:'lilac',  sec:'Довідник'},
  {id:'datetime',  href:'datetime.html',  label:'Час і дата',  ic:'07', tint:'mint',   sec:'Довідник'},
  {id:'edito-a1', href:'edito-a1.html', label:'Огляд', ic:'É', tint:'peach', sec:'Édito A1'},
  {id:'edito-a1-words', href:'edito-a1-words.html', label:'Слова', ic:'W', tint:'blush', sec:'Édito A1'},
  {id:'edito-a1-quiz', href:'edito-a1-quiz.html', label:'Квіз', ic:'Q', tint:'sky', sec:'Édito A1'},
  {id:'edito-a1-expr', href:'edito-a1-expressions.html', label:'Вирази', ic:'X', tint:'mint', sec:'Édito A1'},
  {id:'edito-a1-grammar', href:'edito-a1-grammar.html', label:'Граматика', ic:'G', tint:'lilac', sec:'Édito A1'},
  {id:'edito-a1-verbs', href:'edito-a1-verbs.html', label:'Дієслова', ic:'V', tint:'butter', sec:'Édito A1'},
  {id:'edito-a2', href:'edito-a2.html', label:'Огляд', ic:'É', tint:'peach', sec:'Édito A2'},
  {id:'edito-a2-words', href:'edito-a2-words.html', label:'Слова', ic:'W', tint:'blush', sec:'Édito A2'},
  {id:'edito-a2-quiz', href:'edito-a2-quiz.html', label:'Квіз', ic:'Q', tint:'sky', sec:'Édito A2'},
  {id:'edito-a2-expr', href:'edito-a2-expressions.html', label:'Вирази', ic:'X', tint:'mint', sec:'Édito A2'},
  {id:'edito-a2-grammar', href:'edito-a2-grammar.html', label:'Граматика', ic:'G', tint:'lilac', sec:'Édito A2'},
  {id:'edito-a2-verbs', href:'edito-a2-verbs.html', label:'Дієслова', ic:'V', tint:'butter', sec:'Édito A2'},
  {id:'edito',        href:'edito.html',            label:'Огляд',        ic:'É', tint:'peach',  sec:'Édito B1'},
  {id:'edito-words',  href:'edito-words.html',      label:'Слова',        ic:'W', tint:'blush',  sec:'Édito B1'},
  {id:'edito-quiz',   href:'edito-quiz.html',       label:'Квіз',         ic:'Q', tint:'sky',    sec:'Édito B1'},
  {id:'edito-expr',   href:'edito-expressions.html',label:'Вирази',       ic:'X', tint:'mint',   sec:'Édito B1'},
  {id:'edito-grammar',href:'edito-grammar.html',    label:'Граматика',    ic:'G', tint:'lilac',  sec:'Édito B1'},
  {id:'edito-verbs',  href:'edito-verbs.html',      label:'Дієслова',     ic:'V', tint:'butter', sec:'Édito B1'},
  {id:'edito-b2', href:'edito-b2.html', label:'Огляд', ic:'É', tint:'peach', sec:'Édito B2'},
  {id:'edito-b2-words', href:'edito-b2-words.html', label:'Слова', ic:'W', tint:'blush', sec:'Édito B2'},
  {id:'edito-b2-quiz', href:'edito-b2-quiz.html', label:'Квіз', ic:'Q', tint:'sky', sec:'Édito B2'},
  {id:'edito-b2-expr', href:'edito-b2-expressions.html', label:'Вирази', ic:'X', tint:'mint', sec:'Édito B2'},
  {id:'edito-b2-grammar', href:'edito-b2-grammar.html', label:'Граматика', ic:'G', tint:'lilac', sec:'Édito B2'},
  {id:'edito-b2-verbs', href:'edito-b2-verbs.html', label:'Дієслова', ic:'V', tint:'butter', sec:'Édito B2'},
];

function renderChrome(activeId){
  // Wrap body content in .layout if not already
  const body = document.body;
  if(!body.querySelector('.layout')){
    // Move existing .shell content into .main inside .layout
    const existing = body.querySelector('.shell');
    const layout = document.createElement('div');
    layout.className = 'layout';
    const aside = document.createElement('aside');
    aside.className = 'sidebar';
    aside.id = 'chrome-sidebar';
    const main = document.createElement('main');
    main.className = 'main';
    main.id = 'chrome-main';
    layout.appendChild(aside);
    layout.appendChild(main);
    // burger + mask
    const burger = document.createElement('button');
    burger.className='burger'; burger.id='burger'; burger.innerHTML='<span></span>';
    const mask = document.createElement('div');
    mask.className='sidebar-mask'; mask.id='sidebar-mask';
    body.appendChild(burger);
    body.appendChild(mask);
    body.appendChild(layout);
    // move children of .shell (except chrome-top/foot placeholders) into main
    if(existing){
      [...existing.children].forEach(c=>{
        if(c.id==='chrome-top' || c.id==='chrome-foot') return;
        main.appendChild(c);
      });
      existing.remove();
    }
    burger.onclick = ()=>{ aside.classList.toggle('open'); mask.classList.toggle('show'); };
    mask.onclick  = ()=>{ aside.classList.remove('open'); mask.classList.remove('show'); };
  }

  // Build sidebar
  const aside = document.getElementById('chrome-sidebar');
  const themeText = () => document.documentElement.dataset.theme === 'dark' ? '☀ Світла тема' : '☾ Темна тема';
  const sections = {};
  PAGES.forEach(p=>{ (sections[p.sec]=sections[p.sec]||[]).push(p); });
  let html = `
    <a class="brand" href="index.html">
      <span class="logo">F</span>
      <div>
        <div class="name">Français</div>
        <div class="tag">A1—B2 · UA</div>
      </div>
    </a>
    <button class="chip themebtn" id="themeBtn">${themeText()}</button>`;
  for(const sec of Object.keys(sections)){
    html += `<div class="sec">${sec}</div>`;
    for(const p of sections[sec]){
      html += `<a class="navlink ${p.id===activeId?'active':''}" href="${p.href}">
        <span class="ic" style="background:var(--pastel-${p.tint});color:var(--ink)">${p.ic}</span>
        <span>${p.label}</span>
      </a>`;
    }
  }
  html += `<div class="foot">
    Прогрес зберігається локально. Озвучка карток — Google TTS.
  </div>`;
  aside.innerHTML = html;
  document.getElementById('themeBtn').onclick = e => { toggleTheme(); e.target.textContent = themeText(); };
  document.body.dataset.page = document.getElementById('okBtn') ? 'cards' : /quiz$/.test(activeId) ? 'quiz' : activeId;
  renderTabs(activeId);
  Place.watch(activeId);
  if(document.getElementById('okBtn')) swipeCards();
  Today.bar();
}

/* the phone layout: the same width as in styles.css */
const PHONE = matchMedia('(max-width:860px)');

/* bottom bar, shown on phones only */
function renderTabs(activeId){
  const saved = Place.load(), levelOf = /^edito/.test(activeId) && activeId !== 'edito-listen' ? Place.levelOf(activeId) : null;   // '' is B1
  const cardsId = levelOf !== null ? (saved.cards && Place.levelOf(saved.cards.id) === levelOf ? saved.cards.id : 'edito'+levelOf+'-words') : saved.cards ? saved.cards.id : 'edito-a1-words';
  const quizId = 'edito'+(levelOf !== null ? levelOf : Place.levelOf((saved.quiz||saved.cards||{id:'edito-a1'}).id))+'-quiz';
  const now = document.getElementById('okBtn') ? 'cards' : /quiz$/.test(activeId) ? 'quiz' : activeId;
  const tab = (id, page, ic, label) => `<a href="${pageOf(page).href}${id==='cards'||id==='quiz'?'#go':''}" ${now===id?'class="on" aria-current="page"':''}><i>${ic}</i>${label}</a>`;
  const nav = document.createElement('nav');
  nav.className = 'tabbar';
  nav.innerHTML = tab('index','index','⌂','Дім') + tab('cards',cardsId,'▤','Картки') + tab('quiz',quizId,'?','Квіз') + tab('edito-listen','edito-listen','♪','Слухати') + '<button type="button" id="menuTab" aria-expanded="false"><i>☰</i>Меню</button>';
  document.body.appendChild(nav);
  const aside = document.getElementById('chrome-sidebar'), btn = document.getElementById('menuTab'), mask = document.getElementById('sidebar-mask');
  btn.onclick = () => { document.getElementById('burger').click(); if(aside.classList.contains('open')){ const a = aside.querySelector('.navlink.active'); if(a) a.scrollIntoView({block:'center'}); } };
  new MutationObserver(() => { const open = aside.classList.contains('open'); btn.classList.toggle('on', open); btn.setAttribute('aria-expanded', open); }).observe(aside, {attributes:true, attributeFilter:['class']});
}
const pageOf = id => PAGES.find(p => p.id === id);

/* Where the learner stopped: the last page they used, the last cards and the last quiz.
   A page with cards sets Place.detail (what to keep) and reads it back with Place.resume, only when opened with #go. */
const Place = {
  KEY:'fr.place', SKIP:['index','search','sync','edito-a1','edito-a2','edito','edito-b2'], detail:null,
  load(){ try{ return JSON.parse(localStorage.getItem(this.KEY)||'{}') || {}; }catch(e){ return {}; } },
  levelOf(id){ return (id.match(/^edito(-(?:a1|a2|b2))/)||[])[1] || ''; },
  save(id){
    const d = this.detail ? this.detail() : {};
    if(!d) return;                       // a review queue is not a place to return to
    const all = this.load(), x = {id, ...d};
    all.last = x;
    if(document.body.dataset.page === 'cards') all.cards = x;
    if(document.body.dataset.page === 'quiz') all.quiz = x;
    localStorage.setItem(this.KEY, JSON.stringify(all));
  },
  watch(id){
    if(this.SKIP.includes(id)) return;
    let used = false;                    // just opening a page does not lose the old place
    const use = () => { used = true; setTimeout(() => this.save(id), 350); };
    document.getElementById('chrome-main').addEventListener('click', use);
    document.addEventListener('keydown', e => { if(!e.metaKey && !e.ctrlKey && !e.altKey && e.key !== 'Tab') use(); });
    addEventListener('pagehide', () => { if(used) this.save(id); });
  },
  resume(id){
    if(location.hash !== '#go') return null;
    const all = this.load();
    return [all.last, all.cards, all.quiz].find(x => x && x.id === id) || null;
  },
};

/* a finger moves the card: right = «знаю», left = «складно» */
function swipeCards(){
  const card = document.getElementById('card'), inner = document.getElementById('inner');
  if(PHONE.matches) card.querySelectorAll('.hint').forEach(h => h.textContent = 'торкнись — перевернути · ← складно · знаю →');
  let x0 = 0, y0 = 0, dx = 0, on = false, drag = false, busy = false;
  const put = (x, move) => { card.style.transition = move ? 'transform .2s, opacity .2s' : 'none'; card.style.transform = x ? `translateX(${x}px) rotate(${x/28}deg)` : ''; };
  const mark = x => { card.classList.toggle('sw-ok', x > 25); card.classList.toggle('sw-no', x < -25); };
  const back = () => { on = drag = false; mark(0); put(0, true); };
  card.addEventListener('pointerdown', e => { if(busy || !e.isPrimary || e.pointerType === 'mouse' || e.target.closest('.vb-tenses')) return; on = true; drag = false; dx = 0; x0 = e.clientX; y0 = e.clientY; });
  card.addEventListener('pointermove', e => {
    if(!on || !e.isPrimary) return;
    dx = e.clientX - x0;
    if(!drag){ if(Math.abs(dx) < 10) return; if(Math.abs(dx) < Math.abs(e.clientY - y0)){ on = false; return; } drag = true; }
    put(dx, false); mark(dx);
  });
  card.addEventListener('pointercancel', () => { if(on) back(); });
  card.addEventListener('pointerup', e => {
    if(!on || !e.isPrimary) return;
    if(!drag || Math.abs(dx) < Math.min(90, card.offsetWidth * .25)){ if(drag) swallowClick(); back(); return; }
    swallowClick(); on = drag = false; busy = true;
    put(Math.sign(dx) * innerWidth, true); card.style.opacity = 0;
    document.getElementById(dx > 0 ? 'okBtn' : 'noBtn').click();
    setTimeout(() => {                   // the page has put the next card in: show it without turning the old one back
      inner.style.transition = 'none'; mark(0); put(0, false); void card.offsetWidth;
      card.style.transition = 'opacity .15s'; card.style.opacity = ''; inner.style.transition = ''; busy = false;
    }, 260);
  });
  function swallowClick(){ const stop = e => { e.stopPropagation(); e.preventDefault(); }; card.addEventListener('click', stop, {capture:true, once:true}); setTimeout(() => card.removeEventListener('click', stop, {capture:true}), 60); }
}

/* TTS via Google Translate speak endpoint (works in Chrome when served) */
/* Google answers 404 when the request names the site it came from */
document.head.insertAdjacentHTML('beforeend','<meta name="referrer" content="no-referrer">');
let voiceNow = 0, voiceEl = null;
function stopVoice(){ voiceNow++; if(voiceEl) voiceEl.pause(); }
/* a new text stops the previous one; onEnd runs when the text was said to the end.
   No sound: one more try, then a note. Never the browser's own voice: it sounds like a robot */
function speakFR(text, rate, onEnd){
  if(!text) return;
  stopVoice();
  const id = voiceNow, end = () => { if(id === voiceNow){ voiceNow++; if(onEnd) onEnd(); } };
  const url = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=fr&client=tw-ob&q='+encodeURIComponent(text);
  const say = again => {
    const a = voiceEl = new Audio(url); if(rate) a.playbackRate = rate;
    a.onended = end;
    a.play().catch(() => {
      if(id !== voiceNow) return;
      if(again) setTimeout(() => { if(id === voiceNow) say(false); }, 400);
      else { toast('Звук недоступний. Перевір інтернет'); setTimeout(end, 1500); }
    });
  };
  say(true);
}

/* card text → what to read aloud: "l'œuf (m.)" → l'œuf, "le client / la cliente" → le client, la cliente */
const cardVoice = fr => fr.replace(/\s*\([mf]\.?(?:\s*pl\.?|\/f\.?)?\)/g, '').replace(/([a-zà-ÿœ])\((?:e|ne|le|te|re|fe)\)/g, '$1').replace(/[()]/g, '').replace(/\s*[=≠\/]\s*/g, ', ').replace(/^le, la /, 'le ').trim();

function toast(msg){
  let t = document.getElementById('toast');
  if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tm);
  t._tm = setTimeout(()=>t.classList.remove('show'), 2200);
}

/* What was answered wrong, for «Мої помилки». An entry leaves the list after two right answers in a row.
   item.t: word · accent (level, kind, fr), form (level, fr, tense, i), gender (noun), pair (id) */
const Mistakes = {
  KEY:'fr.mistakes', GONE:'fr.mistakes.gone',
  PAGES:{'edito-a1-words':'A w', 'edito-a1-expr':'A x', 'edito-a1-verbs':'A v', 'edito-a2-words':'A w', 'edito-a2-expr':'A x', 'edito-a2-verbs':'A v',
    'edito-words':'B1 w', 'edito-expr':'B1 x', 'edito-verbs':'B1 v', 'edito-b2-words':'B2 w', 'edito-b2-expr':'B2 x', 'edito-b2-verbs':'B2 v'},
  load(){ try{ return JSON.parse(localStorage.getItem(this.KEY)||'{}'); }catch(e){ return {}; } },
  save(d){ localStorage.setItem(this.KEY, JSON.stringify(d)); },
  id(x){ return [x.t, x.level, x.kind, x.fr, x.tense, x.i, x.noun, x.id].filter(v=>v!==undefined).join('|'); },
  mark(x, ok){
    const d=this.load(), k=this.id(x), e=d[k];
    if(ok){ if(!e) return; e.ok=(e.ok||0)+1; if(e.ok>=2){ delete d[k]; this.gone(k); } }
    else d[k]={...x, n:(e?e.n:0)+1, ok:0, last:Date.now()};
    this.save(d);
  },
  remove(k){ const d=this.load(); if(!d[k]) return; delete d[k]; this.save(d); this.gone(k); },
  /* when an entry left the list: another device must not bring it back (kept for 90 days) */
  loadGone(){ try{ return JSON.parse(localStorage.getItem(this.GONE)||'{}'); }catch(e){ return {}; } },
  gone(k){ const now = Date.now(), g = this.loadGone(); g[k] = now; localStorage.setItem(this.GONE, JSON.stringify(Object.fromEntries(Object.entries(g).filter(x => now-x[1] < 90*86400000)))); },
  /* «Уже знаю» on a card: its word leaves the list, verb forms stay */
  drop(page, fr){ const [level, kind] = this.PAGES[page].split(' ');  this.remove(this.id({t:'word', level, kind, fr})); this.remove(this.id({t:'accent', level, kind, fr})); },
  /* cards marked as hard before this list existed */
  seed(){
    if(localStorage.getItem('fr.mistakes.seeded')) return;
    const d = this.load();
    for(const [page, p] of Object.entries(this.PAGES)){ const [level, kind] = p.split(' ');
      (Progress.get(page).unknown || []).forEach(fr => { const x = {t:'word', level, kind, fr}, k = this.id(x); if(!d[k]) d[k] = {...x, n:1, ok:0, last:0}; }); }
    this.save(d); localStorage.setItem('fr.mistakes.seeded', '1');
  },
  fromPage(page, fr, ok){ const p=this.PAGES[page]; if(p){ const [level,kind]=p.split(' '); this.mark({t:'word',level,kind,fr}, ok); } },
};

/* Progress per-page, stored in localStorage */
const Progress = {
  key(page){ return 'fr.progress.'+page; },
  get(page){ try{ return JSON.parse(localStorage.getItem(this.key(page))||'{}'); }catch(e){ return {}; } },
  set(page, obj){ localStorage.setItem(this.key(page), JSON.stringify(obj)); },
  addKnown(page, fr, quiet){ if(!quiet) Mistakes.fromPage(page, fr, true); const p=this.get(page); p.known=p.known||[]; if(!p.known.includes(fr)) p.known.push(fr); p.unknown=(p.unknown||[]).filter(x=>x!==fr); this.set(page,p); },
  addUnknown(page, fr, quiet){ if(!quiet) Mistakes.fromPage(page, fr, false); const p=this.get(page); p.unknown=p.unknown||[]; if(!p.unknown.includes(fr)) p.unknown.push(fr); p.known=(p.known||[]).filter(x=>x!==fr); this.set(page,p); },
};

/* «Картки» and «Квіз» became the sections A1 and A2: carry their marks over once */
function moveOldProgress(){
  const old = ['flashcards','quiz'].filter(p => localStorage.getItem(Progress.key(p)));
  if(!old.length || typeof deckWords !== 'function') return;
  for(const level of DECK_LEVELS){
    const page = 'edito-'+level.toLowerCase()+'-words', byKey = new Map(deckWords(level).map(w => [deckKey(w.fr), w.fr]));
    for(const p of old){ const d = Progress.get(p);
      (d.known||[]).forEach(fr => { const x = byKey.get(deckKey(fr)); if(x) Progress.addKnown(page, x, true); });
      (d.unknown||[]).forEach(fr => { const x = byKey.get(deckKey(fr)); if(x) Progress.addUnknown(page, x, true); });
    }
  }
  old.forEach(p => localStorage.removeItem(Progress.key(p)));
}
moveOldProgress();
if(!['flashcards','quiz'].some(p => localStorage.getItem(Progress.key(p)))) Mistakes.seed();

/* «Сьогодні»: about ten minutes in up to three steps: old cards, mistakes, one training.
   A page opened with ?today=<step> shows a bar that leads to the next step. */
const Today = {
  KEY:'fr.today', LEVELS:['A1','A2','B1','B2'], TRAIN:['gaps','gender','dictation','conj'],
  step:new URLSearchParams(location.search).get('today'),
  day(){ const d = new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); },
  level(){ const x = localStorage.getItem('fr.level'), p = Place.load().cards; return x || (p ? Place.levelOf(p.id).slice(1).toUpperCase() || 'B1' : 'A1'); },
  load(){ let d = {}; try{ d = JSON.parse(localStorage.getItem(this.KEY)||'{}'); }catch(e){} return d.day === this.day() ? d : {day:this.day(), done:[]}; },
  save(d){ localStorage.setItem(this.KEY, JSON.stringify(d)); },
  due(page){ const skip = Skip.list(page); return SRS.dueKeys(page, Object.keys(SRS.load(page))).filter(k => !skip.has(k)).length; },
  plan(){
    const d = this.load(), level = this.level(), at = 'edito'+(level === 'B1' ? '' : '-'+level.toLowerCase()), name = id => pageOf(id).sec+', '+pageOf(id).label.toLowerCase();
    const best = Object.keys(Mistakes.PAGES).map(p => [this.due(p), p]).sort((a, b) => b[0]-a[0])[0], cards = best[0] ? best[1] : at+'-words';
    const wrong = Object.keys(Mistakes.load()).length, train = pageOf(this.TRAIN[Math.floor(Date.now()/86400000) % this.TRAIN.length]);
    const steps = [
      {id:'cards', title:best[0] ? 'Повторити картки' : 'Нові картки', text:(best[0] ? Math.min(best[0], 20)+' · ' : '20 · ')+name(cards), href:pageOf(cards).href+'?today=cards'},
      {id:'mistakes', title:'Мої помилки', text:'до 10 запитань · у списку '+wrong, href:'mistakes.html?today=mistakes'},
      {id:'train', title:train.label, text:'10 завдань · '+level, href:train.href+'?today=train&l='+level},
    ];
    // the steps are fixed when the day's work begins, even if the mistakes run out
    const ids = d.ids || steps.map(s => s.id).filter(id => id !== 'mistakes' || wrong);
    return steps.filter(s => ids.includes(s.id)).map(s => ({...s, done:d.done.includes(s.id)}));
  },
  /* the level is kept too: opening cards of another level does not change the plan */
  begin(){ if(!localStorage.getItem('fr.level')) localStorage.setItem('fr.level', this.level()); const d = this.load(); if(!d.ids){ d.ids = this.plan().map(s => s.id); this.save(d); } },
  bar(){
    if(!this.step) return;
    this.begin();
    const plan = this.plan(), n = plan.findIndex(s => s.id === this.step); if(n < 0) return;
    const el = document.createElement('div'); el.className = 'todaybar';
    const last = !plan.some((s, k) => k !== n && !s.done);
    el.innerHTML = `<span>Сьогодні · ${n+1} з ${plan.length}</span><button class="btn" type="button">${last ? 'Готово ✓' : 'Далі →'}</button>`;
    el.lastChild.onclick = () => {
      const d = this.load(); d.ids = d.ids || plan.map(s => s.id); d.done = [...new Set([...d.done, this.step])]; this.save(d);
      const next = this.plan().find(s => !s.done); location.href = next ? next.href : 'index.html';
    };
    document.getElementById('chrome-main').prepend(el);
  },
};

function shuffle(a){ a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]} return a; }
function pick(a){ return a[Math.floor(Math.random()*a.length)] }
function uniq(a){ return [...new Set(a)] }
