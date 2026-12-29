# Road audio («Слухати»)

`VOICES_DIR=<folder> node tools/build-audio.js` records all Édito B1/B2 cards and writes `audio/` and `edito-audio.js`.
Run it after changing card texts, then `node tests/edito-listen.test.js`. Only new or changed texts are recorded and written.

`VOICES_DIR` (about 3.5 GB, not in the repo) contains:

- `m/kokoro/`: `config.json`, `kokoro-v1_0.pth`, `voices/ff_siwis.pt` from huggingface.co/hexgrad/Kokoro-82M (Apache-2.0)
- `m/st2/`: `config.yml`, `pytorch_model.bin` from huggingface.co/patriotyk/styletts2_ukrainian_single (MIT),
  `filatov.pt` from the space patriotyk/styletts2-ukrainian
- `venv/`: Python 3.12 with `kokoro soundfile`
- `venv2/`: Python 3.12 with the requirements of the space above (torch 2.8, `styletts2-inference`, `ipa-uk`, `ukrainian-word-stress`)
- `raw/`: finished recordings, created by the script

Also needed: `ffmpeg`. Wrong Ukrainian stress: add the word to `ua-stress.json` and delete its file in `raw/ua`.
