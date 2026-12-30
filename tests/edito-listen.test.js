/* node tests/edito-listen.test.js */
const fs=require('fs'), path=require('path'), assert=require('assert');
const {LEVELS,loadDeck}=require('../tools/speech-text.js');
const R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const L=new Function(R('edito-audio.js')+R('edito-listen.js')+';return {AUDIO,AUDIO_BYTES_PER_SEC,listenPool,pickCards,joinClips}')();
const bps=L.AUDIO_BYTES_PER_SEC, file=id=>path.join(__dirname,'..','audio',id+'.mp3');

/* the catalogue matches the decks (otherwise run tools/build-audio.js again) */
const want=[]; for(const l of LEVELS){ const d=loadDeck(l); for(const k of ['w','x','v']) d[k].forEach(c=>want.push([l,k,c.unit??null,c.fr,c.ua,c.theme||''])); }
assert.deepStrictEqual(L.AUDIO.map(r=>[...r.slice(0,5),r[8]]), want);
/* every clip exists, has the listed size, and both parts start on an MP3 frame */
const sync=(b,i)=>b[i]===0xFF && (b[i+1]&0xE0)===0xE0;
for(const r of L.AUDIO){ const b=fs.readFileSync(file(r[5])); assert.equal(b.length,r[7],r[3]); assert(sync(b,0)&&sync(b,r[6]),r[3]); }

const all=L.listenPool(L.AUDIO,{levels:new Set(LEVELS),unit:'all',kinds:new Set('wxv')});
assert.equal(new Set(all.map(r=>r[3].toLowerCase())).size, all.length);
assert.equal(new Set(all.map(r=>r[5])).size, all.length);
const a=L.pickCards(all,900,bps), b=L.pickCards(all,900,bps);
assert.notDeepStrictEqual(a,b,'order must change'); assert.equal(new Set(a).size,a.length);
const u=L.listenPool(L.AUDIO,{levels:new Set(['B2']),unit:3,kinds:new Set('v')});
assert(u.length && u.every(r=>r[0]==='B2'&&r[1]==='v'&&r[2]===3));
/* every unit and every theme gives only its own cards */
for(const l of LEVELS) for(let n=l==='A1'?0:1;n<=12;n++){
  const own=L.listenPool(L.AUDIO,{levels:new Set([l]),unit:n,themes:new Set(),kinds:new Set('wxv')}); assert(own.every(r=>r[0]===l&&r[2]===n));
  for(const t of new Set(own.filter(r=>r[1]==='w').map(r=>r[8]))){ const p=L.listenPool(L.AUDIO,{levels:new Set([l]),unit:n,themes:new Set([t]),kinds:new Set('wxv')});
    assert(t&&p.length&&p.every(r=>r[0]===l&&r[1]==='w'&&r[2]===n&&r[8]===t), l+n+t); }
}
const long=L.pickCards(u,3600,bps);
assert(long.every((r,i)=>!i||r!==long[i-1]),'no card twice in a row');
assert.deepStrictEqual(L.pickCards([],900,bps),[]);

const mix=L.joinClips(a,new Map(a.map(r=>[r[5],new Uint8Array(fs.readFileSync(file(r[5])))])),new Uint8Array(fs.readFileSync(file('silence'))),bps);
assert(mix.seconds>=890 && mix.seconds<930, 'length '+mix.seconds);
/* every order, pause and number of repeats lasts as long as planned; the answer comes last in 'ua' */
const silence=new Uint8Array(fs.readFileSync(file('silence'))), clip=r=>[r[5],new Uint8Array(fs.readFileSync(file(r[5])))];
for(const order of ['fr','ua']) for(const think of [1,3.5]) for(const reps of [1,3]){
  const st={order,think,reps}, c=L.pickCards(all,300,bps,st), m=L.joinClips(c,new Map(c.map(clip)),silence,bps,st);
  assert(m.seconds>=295 && m.seconds<335, JSON.stringify(st)+m.seconds);
  assert(m.cues.every(q=>order==='ua'?q.fr-q.ua>think:q.ua-q.fr>think));
}
const weak=(l,k,fr)=>fr==='le pain'||fr==="l'enfance (f.)"; assert.equal(L.listenPool(L.AUDIO,{levels:new Set(['B1','B2']),unit:'all',kinds:new Set('wxv'),weak})[0][3],"l'enfance (f.)");
if(process.argv[2]){ fs.writeFileSync(process.argv[2],Buffer.concat(mix.parts)); fs.writeFileSync(process.argv[2]+'.json',JSON.stringify({s:mix.seconds,cues:mix.cues.map(c=>[c.at,c.ua,c.row[3],c.row[4]])})); }
console.log('ok:',L.AUDIO.length,'cards,',Math.round(mix.seconds),'s test recording');
