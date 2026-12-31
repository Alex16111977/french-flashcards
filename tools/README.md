# Road audio («Слухати»)

`VOICES_DIR=<folder> node tools/build-audio.js` records all A1–B2 cards and writes `audio/` and `edito-audio.js`.
Run it after changing card texts, then `node tests/edito-listen.test.js`. Only new or changed texts are recorded and written.

`VOICES_DIR` (about 3.5 GB, not in the repo) contains:

- `m/kokoro/`: `config.json`, `kokoro-v1_0.pth`, `voices/ff_siwis.pt` from huggingface.co/hexgrad/Kokoro-82M (Apache-2.0)
- `m/holos/`: the files of the `mlx` folder of huggingface.co/patriotyk/HolosTTS (MIT; the author took the preset voices
  without the consent of their owners, so not for commercial use). The site uses Speaker_34
- `venv/`: Python 3.12 with `kokoro soundfile`
- `venv2/`: Python 3.12 with `holos-tts-mlx soundfile`, `ipa-uk` and `ukrainian-word-stress` (both from github.com/patriotyk); Apple silicon only
- `raw/`: finished recordings, created by the script

Also needed: `ffmpeg`. Wrong Ukrainian stress: add the word to `ua-stress.json` and delete its file in `raw/ua-holos34`.
