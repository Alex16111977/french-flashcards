/* node tests/cards.test.js: the buttons of the card pages, run without a browser */
const fs=require('fs'), path=require('path'), assert=require('assert'), R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const store={}, localStorage={getItem:k=>k in store?store[k]:null, setItem:(k,v)=>{ store[k]=String(v); }, removeItem:k=>{ delete store[k]; }};
const els={}, el=()=>{ const c=new Set(); return {style:{}, setAttribute(){}, appendChild(){}, firstChild:{}, lastChild:{}, classList:{add:x=>c.add(x), remove:x=>c.delete(x), contains:x=>c.has(x), toggle:(x,on=!c.has(x))=>{ on?c.add(x):c.delete(x); }}}; };
const document={getElementById:id=>['dirBtn','ende','filters','doneBox'].includes(id)?null:els[id]=els[id]||el(), createElement:el, body:{appendChild(){},classList:el().classList}, addEventListener(){}};
let timers=[]; const setTimeout=(f,ms)=>{ const t={f,ms}; timers.push(t); return t; }, clearTimeout=t=>{ timers=timers.filter(x=>x!==t); };
const tick=()=>{ const now=timers.filter(t=>t.ms<1000); timers=timers.filter(t=>t.ms>=1000); now.forEach(t=>t.f()); };
const shared=R('shared.js'), part=(a,b)=>shared.slice(shared.indexOf(a),shared.indexOf(b));
const spoken=[], toasts=[];
const D=new Function('localStorage','document','setTimeout','clearTimeout','toast','speakFR','shuffle','uniq',
  R('edito-srs.js')+part('const Mistakes =','/* «Картки» and «Квіз» became')+R('cards.js')+`
  buildPage=()=>{}; const Today={step:null};
  const PAGE='edito-words', all=Array.from({length:30},(_,k)=>({fr:'w'+k,unit:k<5?1:2})); let unit='all';
  const deck={chosen:()=>all.filter(c=>unit==='all'||c.unit===unit), chips(){}, draw(){}, say:(c,back)=>back?['a','b']:c.fr};
  return {startCards, undo, mark, list:showList, setUnit:u=>{ unit=u; showList(); }, state:()=>({n:cards.length, i, listMode, shuffled, fr:cards[i]&&cards[i].fr})};`)
  (localStorage,document,setTimeout,clearTimeout,t=>toasts.push(t),(t,rate,end)=>{ spoken.push(t+'@'+rate); end(); },a=>[...a].reverse(),a=>[...new Set(a)]);
const press=id=>els[id].onclick(), label=()=>els.reviewBtn.textContent, S=D.state;
D.startCards(); assert.equal(label(),'↻ Повторити 0 · нові 20');

// two quick presses count once and skip nothing
const clean=JSON.stringify(store); press('okBtn'); press('okBtn'); press('noBtn'); tick(); assert.equal(S().i,1);
assert.equal(JSON.parse(store['edito.srs.edito-words']).w0.reps,1); assert.deepEqual([els.nNew,els.nLearn,els.nKnown].map(e=>e.textContent),[29,1,0]);
// undo brings back the card and every mark, also before the next card is in
D.undo(); assert.equal(S().i,0); assert.equal(JSON.stringify(store),clean);
press('noBtn'); assert('fr.mistakes' in store); D.undo(); tick(); assert.equal(S().i,0); assert.equal(JSON.stringify(store),clean);

// the review keeps the chosen unit, and ends
D.setUnit(1); assert.equal(label(),'↻ Повторити 0 · нові 5'); press('reviewBtn'); assert.deepEqual([S().n,S().listMode],[5,'review']);
press('noBtn'); tick(); press('noBtn'); tick(); for(let k=0;k<3;k++){ press('okBtn'); tick(); }
assert.deepEqual([S().listMode,S().n],['study',0]);   // nothing is left for today
D.undo(); assert.deepEqual([S().listMode,S().i],['review',4]); press('okBtn'); tick();
press('reviewBtn'); assert.equal(S().listMode,'study'); assert.equal(toasts.pop(),'усе повторено');
// a card that is due comes first
const srs=JSON.parse(store['edito.srs.edito-words']); srs.w3.due=1; store['edito.srs.edito-words']=JSON.stringify(srs);
D.setUnit(1); assert.equal(label(),'↻ Повторити 1 · нові 0'); D.setUnit('all'); press('reviewBtn'); assert.deepEqual([S().fr,S().n],['w3',21]); press('reviewBtn');

// hard cards only; again until they are known
assert.equal(els.nUnk.textContent,2); press('hardBtn'); assert.deepEqual([S().n,S().fr],[2,'w0']);
press('okBtn'); tick(); press('noBtn'); tick(); assert.deepEqual([S().listMode,S().n,S().fr],['hard',1,'w1']);
press('okBtn'); tick(); assert.deepEqual([S().listMode,S().n,S().fr],['study',26,'w3']); press('hardBtn'); assert.equal(S().listMode,'study');

// → passes a card until tomorrow: it is not in the next list, nor in the review; ← goes back to it
press('nextBtn'); assert.equal(S().fr,'w5'); press('nextBtn'); press('prevBtn'); assert.equal(S().fr,'w5');
D.setUnit('all'); assert.deepEqual([S().n,S().fr],[24,'w6']); press('reviewBtn'); assert.equal(S().fr,'w6'); press('reviewBtn'); assert.equal(label(),'↻ Повторити 0 · нові 20');
{ const d=JSON.parse(store['fr.skip']); d.day='2020-1-1'; store['fr.skip']=JSON.stringify(d); } D.setUnit('all'); assert.deepEqual([S().n,S().fr],[26,'w3']);
// a known card does not come back before its day
press('okBtn'); tick(); press('okBtn'); tick(); D.setUnit('all'); assert.deepEqual([S().n,S().fr],[24,'w6']);

// «Уже знаю»: out of the list, the review and the hard cards; undo and return work
press('noBtn'); tick(); press('hardBtn'); assert.equal(S().fr,'w6'); D.mark('out'); tick(); assert.equal(els.nUnk.textContent,0); assert(!('word|B1|w|w6' in JSON.parse(store['fr.mistakes']))); assert.equal(S().fr,'w7');
D.undo(); assert.deepEqual([S().fr,els.nUnk.textContent],['w6',1]); D.mark('out'); tick();
{ const d=JSON.parse(store['edito.srs.edito-words']); d.w6.due=1; store['edito.srs.edito-words']=JSON.stringify(d); } D.setUnit('all'); assert.deepEqual([S().n,S().fr],[23,'w7']);
D.list('out'); assert.deepEqual([S().n,S().fr,els.outBtn.textContent],[1,'w6','↩ Повернути до навчання']); D.mark('out'); tick(); assert.deepEqual([S().listMode,S().n,S().fr],['study',24,'w6']);

// shuffle and back, on the same card
D.list('all'); press('shuffleBtn'); assert.deepEqual([S().shuffled,S().fr],[true,'w29']); press('nextBtn'); press('shuffleBtn'); assert.deepEqual([S().shuffled,S().i,S().fr],[false,28,'w28']);
// the voice: normal, slow, normal; the back in parts
spoken.length=0; press('spBtn'); press('spBtn'); press('spBtn'); press('card'); press('spBtn'); assert.deepEqual(spoken,['w28@1','w28@0.65','w28@1','a@1','b@1']);
// «вивчено» only after three good answers, each after its pause; a second ✓ on the same day changes nothing
const SRS=new Function('localStorage',R('edito-srs.js')+';return SRS')(localStorage), late=k=>{ const d=SRS.load('t'); d[k].due=1; SRS.save('t',d); };
assert.equal(SRS.waitText('t','x','good'),'1 день'); assert.equal(SRS.waitText('t','x','hard'),'10 хв');
SRS.review('t','x','good'); SRS.review('t','x','good'); SRS.review('t','x','good'); assert.equal(SRS.load('t').x.box,1); assert.equal(SRS.stage(SRS.load('t').x),'learning');
late('x'); assert.equal(SRS.waitText('t','x','good'),'3 дні'); SRS.review('t','x','good'); late('x'); SRS.review('t','x','good'); assert.equal(SRS.stage(SRS.load('t').x),'known'); assert.equal(SRS.waitText('t','x','good'),'7 днів');
SRS.review('t','x','hard'); assert.equal(SRS.stage(SRS.load('t').x),'learning'); assert.equal(SRS.waitText('t','x','good'),'1 день');

// the quiz: due and hard words first, ten in a round, a missed one comes back and is graded once
const Z=new Function('localStorage','document','setTimeout','clearTimeout','shuffle',`const EDITO_WORDS=Array.from({length:40},(_,k)=>({fr:'q'+k,ua:'u'+k,theme:k%4,unit:k<30?1:2})), PAGE='edito-quiz', DECK='edito-b2-words', unitLabel=u=>u, speakClean=()=>{};
  `+R('edito-srs.js')+part('const Mistakes =','/* «Картки» and «Квіз» became')+R('quiz.js')+`
  ask=()=>{}; showSum=()=>{ q=null; }; renderUnits=()=>{};
  return {SRS, Progress, similarWords, shown:skipShown, startRound, step(ok){ const x=q.fr, a=again; judge(ok); next(); return [x,a]; }, state:()=>({q:q&&q.fr, size, asked, done, right, wrongs:wrongs.map(w=>w.fr)}), words:()=>[q,...queue.map(x=>x.w)].map(w=>w.fr)};`)
  (localStorage,document,setTimeout,clearTimeout,a=>[...a]);
Z.SRS.review('edito-b2-words','q35','good'); { const d=Z.SRS.load('edito-b2-words'); d.q35.due=1; Z.SRS.save('edito-b2-words',d); } Z.SRS.review('edito-b2-words','q0','good'); Z.Progress.addUnknown('edito-b2-words','q20');
Z.startRound(); assert.deepEqual(Z.words(),['q20','q35','q1','q2','q3','q4','q5','q6','q7','q8']);
assert.deepEqual(Z.step(false),['q20',false]); Z.step(true); Z.step(true); Z.step(true); assert.deepEqual(Z.step(true),['q20',true]);
assert(Z.Progress.get('edito-b2-words').unknown.includes('q20')); assert.equal(Z.SRS.load('edito-b2-words').q20.reps,1);
for(let k=0;k<6;k++) Z.step(true); assert.deepEqual(Z.state(),{q:null,size:10,asked:10,done:10,right:9,wrongs:['q20']});
// another kind of question asks another word, the shown one comes later; «Уже знаю» is never asked
Z.SRS.setOut('edito-b2-words','q9',true); Z.startRound(); assert(!Z.words().includes('q9')); const w0=Z.words(); Z.shown(); assert.deepEqual([Z.state().asked,Z.words()],[1,[...w0.slice(1),w0[0]]]);
// wrong answers: the same part of speech and theme first, no synonyms
const V=(fr,ua,theme,unit=1)=>({fr,ua,theme,unit}), T=[V('treize','тринадцять','n'),V('douze','дванадцять','n'),V('le chat','кіт','n'),V('vingt','двадцять; 20','n'),V("l'école (f.)",'школа','e'),V('manger','їсти','n'),V('grand','великий','a'),V('XIII','13; тринадцять','n')];
assert.deepEqual(Z.similarWords(T[0],T).map(w=>w.fr),['douze','vingt','grand']);
console.log('ok: card buttons, schedule, quiz round');
