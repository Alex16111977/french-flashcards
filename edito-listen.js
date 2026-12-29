/* ============================================================
   «Слухати»: joins short clips into one MP3 in a new random order
============================================================ */
const PAUSE = {think: 1.8, repeat: 0.8, next: 1.6};
/* order 'fr': French · pause · Ukrainian · French; 'ua': Ukrainian · pause to say it aloud · French.
   think = pause in seconds, reps = how many times French comes after the pause */
const LISTEN_STYLE = {order: 'fr', think: PAUSE.think, reps: 1};
/* time to say the French text yourself is added to the pause */
const thinkSec = (r, bps, st) => st.think + (st.order === 'ua' ? r[6]/bps : 0);

const shuffled = a => { a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* the cards for the chosen level, unit, themes (words only, empty = all) and kinds, without repeats */
function listenPool(rows, {level, unit, themes, kinds, weak}){
  const seen=new Set();
  return rows.filter(r=>{
    if((level!=='all' && r[0]!==level) || (unit!=='all' && r[2]!==unit) || !kinds.has(r[1]) || (themes && themes.size && !themes.has(r[8])) || (weak && !weak(r[0],r[1],r[3]))) return false;
    const k=r[3].toLowerCase(); if(seen.has(k)||seen.has(r[5])) return false;   // same text or same sound
    seen.add(k).add(r[5]); return true;
  });
}

const cardSec = (r, bps, st = LISTEN_STYLE) => {
  const fr=r[6]/bps, ua=(r[7]-r[6])/bps;
  return thinkSec(r,bps,st) + ua + st.reps*(fr+PAUSE.repeat) + PAUSE.next + (st.order==='ua' ? -PAUSE.repeat : fr);
};

/* random cards until the time is filled; a small pool goes round again in another order */
function pickCards(pool, seconds, bps, st = LISTEN_STYLE){
  const out=[]; let t=0;
  while(pool.length && t<seconds){
    for(const r of shuffled(pool)){
      if(t>=seconds) break;
      if(pool.length>1 && out.length && out[out.length-1]===r) continue;
      out.push(r); t+=cardSec(r,bps,st);
    }
    if(pool.length===1 && t<seconds && out.length>=20) break;
  }
  return out;
}

/* cues say when each card starts and when its two languages are first heard */
function joinClips(cards, clips, silence, bps, st = LISTEN_STYLE){
  const parts=[], cues=[]; let t=0;
  const add=b=>{ parts.push(b); t+=b.length/bps; };
  const step=silence.length/bps;             // audio/silence.mp3 is a whole number of MP3 frames
  const pause=s=>{ for(let i=Math.round(s/step);i>0;i--) add(silence); };
  cards.forEach(r=>{
    const b=clips.get(r[5]), fr=b.subarray(0,r[6]), ua=b.subarray(r[6]), cue={row:r, at:t};
    if(st.order==='ua'){ cue.ua=t; add(ua); pause(thinkSec(r,bps,st)); cue.fr=t; add(fr); }
    else { cue.fr=t; add(fr); pause(st.think); cue.ua=t; add(ua); pause(PAUSE.repeat); add(fr); }
    for(let i=1;i<st.reps;i++){ pause(PAUSE.repeat); add(fr); }
    pause(PAUSE.next);
    cues.push(cue);
  });
  return {parts, cues, seconds:t};
}
