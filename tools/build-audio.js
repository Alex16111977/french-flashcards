/* Records every card of the sections A1–B2:  VOICES_DIR=<folder> node tools/build-audio.js   (needs ffmpeg)
   VOICES_DIR holds the voice models and two Python environments, see tools/README.md.
   Result: audio/<id>.mp3 = French clip + Ukrainian clip; edito-audio.js = catalogue for the page. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const {spawn, execFile} = require('child_process'), run = require('util').promisify(execFile);
const {LEVELS, loadDeck, sayFr, sayUa} = require('./speech-text.js');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'audio'), V = process.env.VOICES_DIR;
if(!V || !fs.existsSync(V)){ console.error('Set VOICES_DIR, see tools/README.md'); process.exit(1); }
const RATE = 24000, KBPS = 64;
const LANGS = {fr: {py: 'venv', script: 'voice_fr.py', raw: 'fr', parts: 3}, ua: {py: 'venv2', script: 'voice_ua.py', raw: 'ua-holos34', parts: 1}};   // a new voice needs a new raw folder and a new 'v3' below
const hash = (s, n) => crypto.createHash('sha1').update(s).digest('hex').slice(0, n);
/* the raw recordings stay in VOICES_DIR/raw, so only new or changed texts are recorded */
const raw = (lang, id) => path.join(V, 'raw', LANGS[lang].raw, id + '.wav');
/* CBR, no reservoir, no headers: clips can be joined byte by byte */
const MP3 = ['-ac', '1', '-ar', RATE, '-c:a', 'libmp3lame', '-b:a', KBPS + 'k', '-reservoir', '0', '-write_xing', '0', '-id3v2_version', '0', '-map_metadata', '-1', '-f', 'mp3'].map(String);
const ff = args => run('ffmpeg', ['-loglevel', 'error', '-y', ...args], {encoding: 'buffer', maxBuffer: 1e8});

async function record(lang, jobs){
  const {py, script, raw: dir, parts: most} = LANGS[lang];
  fs.mkdirSync(path.join(V, 'raw', dir), {recursive: true});
  const todo = Object.fromEntries(Object.entries(jobs).filter(([id]) => !fs.existsSync(raw(lang, id))));
  const n = Object.keys(todo).length; console.log(lang, n, 'to record'); if(!n) return;
  const list = path.join(V, lang + '-todo.json'); fs.writeFileSync(list, JSON.stringify(todo));
  await Promise.all(Array.from({length: Math.min(most, n)}, (_, p, parts = Math.min(most, n)) => new Promise((ok, bad) =>
    spawn(path.join(V, py, 'bin/python'), ['-W', 'ignore', path.join(__dirname, script), list, path.join(V, 'raw', dir), p, parts],
      {stdio: ['ignore', 'ignore', 'inherit'], env: {...process.env, HF_HUB_OFFLINE: '1'}}).on('exit', c => c ? bad(new Error(lang + ' voice failed')) : ok()))));
}

/* cut the silence at both ends and bring all clips to the same loudness */
function clean(file){
  const b = fs.readFileSync(file); let p = 12, fmt, data;
  while(p + 8 <= b.length){ const id = b.toString('latin1', p, p + 4), n = b.readUInt32LE(p + 4); if(id === 'fmt ') fmt = p + 8; if(id === 'data') data = [p + 8, Math.min(n, b.length - p - 8)]; p += 8 + n + (n & 1); }
  if(b.readUInt32LE(fmt + 4) !== RATE || b.readUInt16LE(fmt + 14) !== 16 || b.readUInt16LE(fmt + 2) !== 1) throw new Error('unexpected format ' + file);
  const n = data[1] >> 1, x = new Float32Array(n); for(let i = 0; i < n; i++) x[i] = b.readInt16LE(data[0] + 2 * i) / 32768;
  const W = 240, loud = []; let top = 0;
  for(let i = 0; i + W <= n; i += W){ let s = 0; for(let j = i; j < i + W; j++) s += x[j] * x[j]; loud.push(Math.sqrt(s / W)); top = Math.max(top, loud[loud.length - 1]); }
  const on = v => v > top * 0.012, from = Math.max(0, loud.findIndex(on) - 4) * W, to = Math.min(n, (loud.length - [...loud].reverse().findIndex(on) + 8) * W);
  const y = x.slice(from, to); let s = 0, k = 0, peak = 0;
  for(const v of y){ const a = Math.abs(v); peak = Math.max(peak, a); if(a > 0.01){ s += v * v; k++; } }
  const gain = Math.min(0.155 / Math.sqrt(s / k), 0.89 / peak), out = Buffer.alloc(y.length * 2);
  y.forEach((v, i) => { const fade = Math.min(1, i / 120, (y.length - i) / 480); out.writeInt16LE(Math.round(v * gain * fade * 32767), 2 * i); });
  return out;
}
const encode = pcm => new Promise((ok, bad) => { const c = execFile('ffmpeg', ['-loglevel', 'error', '-f', 's16le', '-ar', RATE, '-ac', 1, '-i', 'pipe:0', ...MP3, 'pipe:1'].map(String), {encoding: 'buffer', maxBuffer: 1e8}, (e, o) => e ? bad(e) : ok(o)); c.stdin.end(pcm); });

(async () => {
  const rows = [], jobs = {fr: {}, ua: {}}, clips = new Map();
  for(const level of LEVELS){
    const deck = loadDeck(level);
    for(const kind of ['w', 'x', 'v']) for(const c of deck[kind]){
      const t = {fr: sayFr(c.fr), ua: sayUa(c.ua)}, r = {fr: hash(t.fr, 12), ua: hash(t.ua, 12)};
      jobs.fr[r.fr] = t.fr; jobs.ua[r.ua] = t.ua;
      const id = hash('v3' + r.fr + r.ua, 10); clips.set(id, r);
      rows.push([level, kind, c.unit ?? null, c.fr, c.ua, id, c.theme || '']);
    }
  }
  await record('fr', jobs.fr); await record('ua', jobs.ua);
  /* finished clips stay as they are; of the files in audio/ only clips that no card uses any more are deleted */
  fs.mkdirSync(OUT, {recursive: true});
  const catalogue = path.join(ROOT, 'edito-audio.js'), file = id => path.join(OUT, id + '.mp3'), size = {};
  const before = fs.existsSync(catalogue) ? new Function(fs.readFileSync(catalogue, 'utf8') + '\nreturn AUDIO')() : [];
  for(const [, , , , , id, fr, all] of before){
    if(!clips.has(id)) fs.rmSync(file(id), {force: true});
    else if(fs.existsSync(file(id)) && fs.statSync(file(id)).size === all) size[id] = [fr, all];
  }
  const mp3 = {fr: {}, ua: {}}, queue = [...clips].filter(([id]) => !size[id]);
  console.log(queue.length, 'clips to write');
  await Promise.all(Array.from({length: 8}, async () => {
    for(let q; q = queue.pop();){
      const [id, r] = q, part = async l => mp3[l][r[l]] || (mp3[l][r[l]] = await encode(clean(raw(l, r[l]))));
      const fr = await part('fr'), ua = await part('ua');
      fs.writeFileSync(path.join(OUT, id + '.mp3'), Buffer.concat([fr, ua])); size[id] = [fr.length, fr.length + ua.length];
    }
  }));
  if(!fs.existsSync(file('silence'))) await ff(['-f', 'lavfi', '-i', `anullsrc=r=${RATE}:cl=mono`, '-t', '0.12', ...MP3, path.join(OUT, 'silence.mp3')]);
  rows.forEach(r => r.push(...size[r[5]], r.splice(6, 1)[0]));
  fs.writeFileSync(catalogue, `/* Generated by tools/build-audio.js, do not edit.
   [level, kind (w words, x expressions, v verbs), unit, fr, ua, clip id, bytes of the French part, bytes in all, theme of a word] */
const AUDIO_BYTES_PER_SEC = ${KBPS * 125};
const AUDIO = [\n${rows.map(r => JSON.stringify(r)).join(',\n')}\n];\n`);
  console.log('done', rows.length, 'cards', (Object.values(size).reduce((s, x) => s + x[1], 0) / 1e6).toFixed(1) + ' MB');
})().catch(e => { console.error(e); process.exit(1); });
