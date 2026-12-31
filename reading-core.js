/* ---- reading: splits a story into clickable pieces and finds a translation for each ---- */
const ELISION = /^(l|d|j|n|s|c|m|t|qu|jusqu|lorsqu|puisqu)'/i;
/* one paragraph → sentences → pieces: {t: text} or {t: text, card: 'card fr'} or {t: text, word: true} */
function storyParts(text){
  return text.split('\n').map(p => {
    const pieces = [];
    p.split(/(\{[^}]+\})/).forEach(s => {
      if(s[0] === '{'){ const [t, card] = s.slice(1, -1).split('|'); pieces.push({t, card}); return; }
      s.split(/([\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*'?)/u).forEach((w, i) => {
        if(!w) return; if(i % 2 === 0){ pieces.push({t: w}); return; }
        if(READ_DICT[w.toLowerCase()]){ pieces.push({t: w, word: true}); return; }
        let m; while((m = w.match(ELISION))){ pieces.push({t: m[0], word: true}); w = w.slice(m[0].length); }
        w.split(/(-t-|-)(?=(?:ils?|elles?|on|je|tu|nous|vous|moi)$)/i).forEach((x, k) => x && pieces.push(k % 2 ? {t: x} : {t: x, word: true}));
      });
    });
    const out = [[]];
    pieces.forEach((x, i) => {
      out[out.length - 1].push(x);
      if(!x.word && !x.card && /[.!?…]\s*»?\s+$/.test(x.t) && pieces[i + 1] && !/^(\s*[a-zà-ÿ])/.test(pieces[i + 1].t)) out.push([]);
    });
    return out.filter(s => s.length);
  });
}
const partsText = list => list.map(x => x.t).join('');
/* translations from the cards: nouns, adjectives, plurals, then verb forms */
function makeGlosser(cards){
  const words = new Map(), forms = new Map(), exact = new Map();
  const add = (k, v) => { k = k.toLowerCase(); if(k && !/ /.test(k) && !words.has(k)) words.set(k, v); };
  cards.forEach(c => {
    if(!exact.has(c.level + c.fr)) exact.set(c.level + c.fr, c);
    if(c.kind === 'w'){
      const n = nounCard(c.fr, c.g); add(n ? n.noun : spoken(c.fr).replace(/^(le |la |l'|les )/, ''), c);
      const f = c.fr.match(/^([^\s(]+)\((e|ne|te|le)\)$/); if(f) add(f[1] + f[2], c);
    }
    if(c.kind === 'v' && c.conj){
      add(c.fr.replace(/^(se |s')/, ''), c);
      for(const [t, list] of Object.entries(c.conj)) for(const f of list){
        const b = bareForm(f).replace(/\(e?s?\)/g, '').toLowerCase();
        if(!b || b === '—') continue;
        if(!/ /.test(b)){ if(!forms.has(b)) forms.set(b, [c, t]); }
        else if(t === 'passé composé'){ const p = b.split(' ').pop(); ['', 'e', 's', 'es'].forEach(e => { if(!forms.has(p + e)) forms.set(p + e, [c, 'participe passé']); }); }
      }
    }
  });
  return {
    card: (level, fr) => exact.get((level[0] === 'A' ? 'A' : level) + fr) || null,   // A1 and A2 cards share the level 'A'
    /* {base, ua, note} or null */
    word(w){
      const k = w.toLowerCase(), d = READ_DICT[k];
      if(d){ const [ua, base] = [].concat(d); return {base: base || k, ua}; }
      const c = words.get(k); if(c) return {base: c.fr, ua: c.ua};
      if(forms.has(k)){ const [v, t] = forms.get(k); return {base: v.fr, ua: v.ua, note: t + (/^(être|avoir)$/.test(v.fr) ? '; у складених часах це допоміжне дієслово' : '')}; }
      for(const [end, to] of [['s', ''], ['x', ''], ['es', ''], ['e', ''], ['aux', 'al']]) if(k.endsWith(end)){
        const b = k.slice(0, -end.length) + to, x = b.length > 2 && words.get(b); if(x) return {base: x.fr, ua: x.ua}; }
      return null;
    },
  };
}
