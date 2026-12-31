/* ============================================================
   Édito B1 — Spaced repetition (Leitner) + daily streak.
   localStorage-based, per-deck. Pure add-on: does not touch
   the existing Progress system (both can run together).
============================================================ */

const DAY = 86400000;

const SRS = {
  key(deck){ return 'edito.srs.'+deck; },
  load(deck){ try{ return JSON.parse(localStorage.getItem(this.key(deck))||'{}'); }catch(e){ return {}; } },
  save(deck, d){ localStorage.setItem(this.key(deck), JSON.stringify(d)); },

  // Leitner boxes → next interval after a correct answer
  INTERVALS: [10*60*1000, 1*DAY, 3*DAY, 7*DAY, 16*DAY, 35*DAY],

  /* grade: 'good' (knew it) advances the box; 'hard' (forgot) resets to box 0 */
  review(deck, k, grade){
    const d = this.load(deck), now = Date.now();
    let c = d[k] || {box:0, reps:0};
    Object.assign(c, this.plan(c, grade, now), {reps:(c.reps||0)+1, last:now});
    d[k] = c; this.save(deck, d);
    Streak.mark();
    return c;
  },

  /* where a grade puts a card. Knowing it again before its time proves nothing new: box and date stay */
  plan(c, grade, now){
    if(grade==='good' && c.box>0 && c.due>now) return {box:c.box, due:c.due};
    const box = grade==='good' ? Math.min(c.box+1, this.INTERVALS.length-1) : 0;
    return {box, due:now + this.INTERVALS[box]};
  },
  /* the same as words: "10 хв", "3 дні" */
  waitText(deck, k, grade){
    const now = Date.now(), ms = this.plan(this.load(deck)[k] || {box:0}, grade, now).due - now;
    if(ms < 3600000) return Math.max(1, Math.round(ms/60000))+' хв';
    if(ms < DAY*.95) return Math.round(ms/3600000)+' год';
    const n = Math.round(ms/DAY), t = n%100, u = n%10;
    return n+(u===1 && t!==11 ? ' день' : u>1 && u<5 && (t<12 || t>14) ? ' дні' : ' днів');
  },
  /* «вивчено»: remembered three times, each time after the pause was over */
  LEARNED: 3,
  /* a card put back before its first answer keeps only the time of that (at), so that another device learns about it */
  seen(c){ return !!c && !!(c.out || c.reps); },
  stage(c){ return !this.seen(c) ? 'fresh' : c.out || c.box>=this.LEARNED ? 'known' : 'learning'; },

  /* «Уже знаю»: the card leaves the learning for good, until it is put back */
  setOut(deck, k, on){
    const d = this.load(deck), c = d[k] || {box:0, reps:0, due:0};
    d[k] = {...c, at:Date.now()};
    if(on) d[k].out = 1; else delete d[k].out;
    this.save(deck, d);
  },
  isOut(deck, k){ return !!(this.load(deck)[k]||{}).out; },

  isDue(deck, k){ const c = this.load(deck)[k]; return !this.seen(c) || !c.out && c.due <= Date.now(); },
  // cards already seen and now due for review
  dueKeys(deck, keys){ const d = this.load(deck), now = Date.now();
    return keys.filter(k => this.seen(d[k]) && !d[k].out && d[k].due <= now); },
  // never-studied cards
  newKeys(deck, keys){ const d = this.load(deck); return keys.filter(k => !this.seen(d[k])); },

  /* a study queue: all due reviews first, then up to `newLimit` fresh cards */
  queue(deck, keys, newLimit){
    const due = this.dueKeys(deck, keys);
    const fresh = this.newKeys(deck, keys).slice(0, newLimit==null?20:newLimit);
    return due.concat(fresh);
  },

  stats(deck, keys){
    const d = this.load(deck), now = Date.now();
    let seen=0, due=0, learned=0;
    keys.forEach(k=>{ const c=d[k]; if(this.seen(c)){ seen++; if(!c.out && c.due<=now) due++; if(this.stage(c)==='known') learned++; } });
    return { total:keys.length, seen, due, learned, fresh:keys.length-seen };
  },
};

/* ---- daily streak ---- */
const Streak = {
  KEY:'edito.streak',
  load(){ try{ return JSON.parse(localStorage.getItem(this.KEY)||'{}'); }catch(e){ return {}; } },
  save(o){ localStorage.setItem(this.KEY, JSON.stringify(o)); },
  today(){ const d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); },
  yesterday(){ const d=new Date(Date.now()-DAY); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); },

  /* call once per reviewed card */
  mark(){
    const s = this.load(), t = this.today();
    if(s.last === t){ s.today = (s.today||0)+1; }
    else { s.streak = (s.last===this.yesterday()) ? (s.streak||0)+1 : 1; s.last = t; s.today = 1; }
    s.totalReviews = (s.totalReviews||0)+1;
    this.save(s); return s;
  },
  /* current streak, accounting for a missed day */
  current(){ const s=this.load(); if(!s.last) return 0;
    return (s.last===this.today()||s.last===this.yesterday()) ? (s.streak||0) : 0; },
  todayCount(){ const s=this.load(); return s.last===this.today() ? (s.today||0) : 0; },
};

/* ---- a card passed with → does not come back until tomorrow ---- */
const Skip = {
  KEY:'fr.skip',
  load(){ let d = {}; try{ d = JSON.parse(localStorage.getItem(this.KEY)||'{}'); }catch(e){} return d.day === Streak.today() ? d : {day:Streak.today()}; },
  save(d){ localStorage.setItem(this.KEY, JSON.stringify(d)); },
  list(deck){ return new Set(this.load()[deck]||[]); },
  add(deck, fr){ const d = this.load(); d[deck] = [...new Set([...(d[deck]||[]), fr])]; this.save(d); },
  clear(deck){ const d = this.load(); delete d[deck]; this.save(d); },
};

/* ---- quiz: which typed answers count as correct for a card ---- */
const normAnswer = s => (s||'').toLowerCase().normalize('NFC').replace(/[’ʼ`]/g,"'")
  .replace(/[(),.;:!?…/=«»]/g,' ').replace(/\s+/g,' ').trim();

/* "l'enfance (f.)" → without the mark; "attachant(e)" → both genders;
   "le neveu, la nièce" and "a = b" → either part; "le/la pote" → either article */
function answerVariants(fr){
  const base = fr.replace(/[’ʼ]/g,"'").replace(/\s*\((m|f|pl|inv)\.?(\s*(pl|\/\s*f)\.?)?\)/g,'');
  const out = new Set([normAnswer(fr), normAnswer(base)]);
  const parts = new Set([base]);
  base.split(/\s+=\s+/).forEach(p => { parts.add(p); p.split(/\s*[,≠]\s*|\s+\/\s+/).forEach(x => parts.add(x)); });
  parts.forEach(p => {
    const arts = /^(le\/la|un\/une) ?/.test(p) ? p.match(/^\S+/)[0].split('/').map(a => p.replace(/^\S+/, a)) : [p];
    arts.forEach(a => {
      out.add(normAnswer(a.replace(/\([^)]*\)/g,'')));       // without the brackets
      out.add(normAnswer(a.replace(/[()]/g,'')));            // with their content
    });
  });
  // a lone ending such as "-ière" is not an answer
  return [...out].filter(v => v && !v.startsWith('-'));
}
