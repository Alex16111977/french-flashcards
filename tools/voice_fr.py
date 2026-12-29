"""French voice: Kokoro-82M, ff_siwis (Apache-2.0).
python voice_fr.py jobs.json out_dir part parts     jobs: {"<id>": "text"} -> out_dir/<id>.wav"""
import json, os, sys, numpy as np, soundfile as sf, torch
from kokoro import KModel, KPipeline
M = os.path.join(os.environ['VOICES_DIR'], 'm/kokoro/')
jobs, out, part, parts = json.load(open(sys.argv[1], encoding='utf8')), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
torch.set_num_threads(2)
pipe = KPipeline(lang_code='f', repo_id='hexgrad/Kokoro-82M',
                 model=KModel(repo_id='hexgrad/Kokoro-82M', config=M + 'config.json', model=M + 'kokoro-v1_0.pth').eval())
for id, text in list(jobs.items())[part::parts]:
    f = os.path.join(out, id + '.wav')
    if os.path.exists(f): continue
    audio = [r.audio.numpy() for r in pipe(text, voice=M + 'voices/ff_siwis.pt', speed=0.9)]
    sf.write(f + '.tmp', np.concatenate(audio), 24000, format='WAV'); os.replace(f + '.tmp', f)
