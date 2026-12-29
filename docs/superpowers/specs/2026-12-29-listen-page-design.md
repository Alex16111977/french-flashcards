# «Слухати»: listening on the road

**Why:** revise B1 and B2 cards hands-free, on a phone with the screen off, in a new random order every time.

**What the user hears:** French, pause, Ukrainian, French again. Voices: Kokoro (French) and StyleTTS2
(Ukrainian), open neural models run locally. The macOS voices were rejected as robotic, Google Cloud because it needs a card.

**Page `edito-listen.html`:** choose B1 / B2 / both, one unit or all, any mix of words, expressions and verbs,
and 15 / 30 / 60 minutes. «Створити» builds one MP3 in the browser; it can be played or downloaded.

**Approaches**
- Ready-made MP3s: simple, but always the same order.
- Browser speech synthesis: no files, but stops when the phone screen turns off.
- *Chosen:* one short pre-recorded clip per card, shuffled and joined into a single MP3 in the browser.

**How:** `tools/build-audio.js` (see `tools/README.md`) writes `audio/<id>.mp3` and the catalogue `edito-audio.js`.
The id is a hash of the spoken text, so only new or changed cards are recorded again and stale clips are removed.
Clips are CBR without a bit reservoir or headers, so their bytes can simply be concatenated.

**Not included:** the older A1–B2 modules, English and German, example sentences.
