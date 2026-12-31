/* «Мої пристрої»: packs the progress into one text and joins it with the progress of another device.
   Joining is symmetrical: after sending both ways the devices hold the same. Covered by tests/sync.test.js */
const SYNC_SETTINGS = ['fr.level','fr.cards.dir','fr.conj','fr.place','fr.read.ua','fr.read.level','edito.listen.style'];
const syncKey = k => /^(edito\.srs\.|fr\.progress\.)[\w-]+$/.test(k) || ['fr.mistakes','fr.mistakes.gone','fr.mistakes.seeded','edito.streak','fr.read','fr.exercises','fr.skip','fr.today',...SYNC_SETTINGS].includes(k);
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const asObj = s => { try{ const x = JSON.parse(s); return isObj(x) ? x : {}; }catch(e){ return {}; } };
const asList = x => Array.isArray(x) ? x.filter(v => typeof v === 'string') : [];
const num = x => Number.isFinite(x) ? x : 0;
const bothKeys = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])];
const union = (a, b) => [...new Set([...asList(a), ...asList(b)])];

/* the same text whatever the order of the two devices: later wins, then the one with more answers */
const cardTime = c => Math.max(num(c.last), num(c.at));
function laterCard(a, b){
  if(!isObj(a) || !isObj(b)) return isObj(a) ? a : b;
  const d = cardTime(a)-cardTime(b) || num(a.reps)-num(b.reps) || num(a.box)-num(b.box) || num(a.out)-num(b.out);
  return d >= 0 ? a : b;
}
const cleanCard = c => ({box:Math.min(5, Math.max(0, num(c.box))), reps:num(c.reps), due:num(c.due), ...(c.last ? {last:num(c.last)} : {}), ...(c.at ? {at:num(c.at)} : {}), ...(c.out ? {out:1} : {})});

/* a, b: {key: text as in localStorage}; returns the joined set. a is this device */
function joinProgress(a, b){
  const out = {}, put = (k, v) => { out[k] = typeof v === 'string' ? v : JSON.stringify(v); };
  const keys = bothKeys(a, b).filter(syncKey), get = (x, k) => asObj(x[k]);
  for(const k of keys){
    const A = get(a, k), B = get(b, k);
    if(k.startsWith('edito.srs.')){
      const r = {}; bothKeys(A, B).forEach(w => { const c = laterCard(A[w], B[w]); if(isObj(c)) r[w] = cleanCard(c); }); put(k, r);
    }
    else if(k.startsWith('fr.progress.')){
      // ✓ and ✗ have no time of their own: they follow the card's last answer
      const srs = 'edito.srs.'+k.slice(12), sa = get(a, srs), sb = get(b, srs), known = [], unknown = [];
      for(const w of new Set([...union(A.known, B.known), ...union(A.unknown, B.unknown)])){
        const ca = sa[w], cb = sb[w], from = !ca && !cb ? null : laterCard(ca, cb) === ca ? A : B;
        const bad = from ? asList(from.unknown).includes(w) : union(A.unknown, B.unknown).includes(w), good = from ? asList(from.known).includes(w) : !bad;
        if(bad) unknown.push(w); else if(good) known.push(w);
      }
      put(k, {known:known.sort(), unknown:unknown.sort()});
    }
    else if(k === 'fr.mistakes.gone'){ const r = {}; bothKeys(A, B).forEach(w => r[w] = Math.max(num(A[w]), num(B[w]))); put(k, r); }
    else if(k === 'fr.mistakes'){
      const ga = get(a, k+'.gone'), gb = get(b, k+'.gone'), r = {};
      bothKeys(A, B).forEach(w => {
        const x = A[w], y = B[w], e = !isObj(y) ? x : !isObj(x) ? y : num(x.last)-num(y.last) || num(x.n)-num(y.n) || num(y.ok)-num(x.ok) ? (num(x.last)-num(y.last) || num(x.n)-num(y.n) || num(y.ok)-num(x.ok)) > 0 ? x : y : x;
        if(isObj(e) && Math.max(num(ga[w]), num(gb[w])) <= num(e.last) || isObj(e) && !ga[w] && !gb[w]) r[w] = {...e, n:Math.max(1, num(e.n)), ok:num(e.ok), last:num(e.last)};
      }); put(k, r);
    }
    else if(k === 'edito.streak'){
      const day = s => { const m = /^(\d+)-(\d+)-(\d+)$/.exec(s.last||''); return m ? Date.UTC(m[1], m[2]-1, m[3])/86400000 : 0; };
      const [n, o] = day(A) >= day(B) ? [A, B] : [B, A], gap = day(n)-day(o);
      if(day(n)) put(k, {last:n.last, streak:Math.max(num(n.streak), gap === 0 ? num(o.streak) : gap === 1 ? num(o.streak)+1 : 0), today:gap ? num(n.today) : Math.max(num(n.today), num(o.today)), totalReviews:Math.max(num(n.totalReviews), num(o.totalReviews))});
    }
    else if(k === 'fr.read'){ const list = s => { try{ return JSON.parse(s||'[]'); }catch(e){ return []; } }; put(k, union(list(a[k]), list(b[k])).sort()); }
    else if(k === 'fr.exercises'){ const p = isObj(A.best) ? A.best : {}, q = isObj(B.best) ? B.best : {}, best = {}; bothKeys(p, q).forEach(w => best[w] = Math.max(num(p[w]), num(q[w]))); put(k, {...B, ...A, best}); }
    else if(k === 'fr.skip' || k === 'fr.today'){
      const time = d => +String(d.day||'').split('-').map(x => x.padStart(2, '0')).join('') || 0;
      if(time(A) !== time(B)) put(k, time(A) > time(B) ? A : B);
      else { const r = {...A}; bothKeys(A, B).forEach(w => { if(w !== 'day' && (A[w] || B[w])) r[w] = union(A[w], B[w]); }); put(k, r); }
    }
    else put(k, typeof a[k] === 'string' ? a[k] : String(b[k]));     // settings: this device keeps its own
  }
  return out;
}

/* what is inside, for the person: {cards, out, hard, mistakes} */
function countProgress(d){
  const n = {cards:0, out:0, hard:0, mistakes:Object.keys(asObj(d['fr.mistakes'])).length};
  for(const k of Object.keys(d)){
    if(k.startsWith('edito.srs.')) for(const c of Object.values(asObj(d[k]))) if(isObj(c)){ if(c.out) n.out++; else if(c.reps) n.cards++; }
    if(k.startsWith('fr.progress.')) n.hard += asList(asObj(d[k]).unknown).length;
  }
  return n;
}

/* ---- one line of text: FR1.<compressed> or, in old browsers, FR0.<plain> ---- */
const toB64 = u => { let s = ''; for(let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i+8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const through = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
async function packProgress(data){
  const bytes = new TextEncoder().encode(JSON.stringify({app:'french-flashcards', v:1, at:Date.now(), data}));
  try{ return 'FR1.'+toB64(await through(bytes, new CompressionStream('deflate-raw'))); }catch(e){ return 'FR0.'+toB64(bytes); }
}
/* {at, data}, or null when the text is not ours or was cut */
async function unpackProgress(text){
  const m = /^FR([01])\.([\w-]+)$/.exec(String(text).replace(/\s+/g, '')); if(!m) return null;
  try{
    let u = fromB64(m[2]); if(m[1] === '1') u = await through(u, new DecompressionStream('deflate-raw'));
    const x = JSON.parse(new TextDecoder().decode(u)); if(x.app !== 'french-flashcards' || !isObj(x.data)) return null;
    return {at:num(x.at), data:Object.fromEntries(Object.entries(x.data).filter(([k, v]) => syncKey(k) && typeof v === 'string'))};
  }catch(e){ return null; }
}
const readProgress = () => Object.fromEntries(Object.keys(localStorage).filter(syncKey).map(k => [k, localStorage.getItem(k)]));
