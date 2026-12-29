"""Ukrainian voice: StyleTTS2, patriotyk/styletts2_ukrainian_single (MIT).
python voice_ua.py jobs.json out_dir part parts     jobs: {"<id>": "text"} -> out_dir/<id>.wav
Stress marks come from ukrainian-word-stress; ua-stress.json corrects them and spells out numbers."""
import json, os, re, sys, soundfile as sf, torch
from unicodedata import normalize
from ipa_uk import ipa
from ukrainian_word_stress import Stressifier
from styletts2_inference.models import StyleTTS2
M = os.path.join(os.environ['VOICES_DIR'], 'm/st2/')
FIX = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ua-stress.json'), encoding='utf8'))
ACUTE = '\u0301'
auto = Stressifier()

def stressed(text):
    t = normalize('NFKC', text)
    for a, b in FIX['say'].items(): t = t.replace(a, b)
    t = re.sub(r'[ʼ’`]', "'", t)
    t = re.sub(r'[᠆‐‑‒–—―−]', '-', t); t = re.sub(r'\s+-(\s+|$)', ', ', t)
    t = re.sub(r'\s*!', '!', t).strip(' ,')
    if t[-1] not in '.?!': t += '.'
    marked = {w.lower() for w in re.findall(r"[\w'\u0301-]+", t) if ACUTE in w}
    def word(m):
        w = m.group(0); bare = w.replace(ACUTE, '')
        for f in marked:
            if f.replace(ACUTE, '') == bare.lower(): right = f; break
        else: right = FIX['words'].get(bare.lower())
        if not right: return w
        return right[0].upper() + right[1:] if bare[0].isupper() else right
    return re.sub(r"[\w'\u0301-]+", word, auto(t))

if __name__ == '__main__':
    jobs, out, part, parts = json.load(open(sys.argv[1], encoding='utf8')), sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    torch.set_num_threads(2)
    model = StyleTTS2(config_path=M + 'config.yml', weights_path=M + 'pytorch_model.bin', device='cpu')
    style = torch.load(M + 'filatov.pt', weights_only=True)
    for id, text in list(jobs.items())[part::parts]:
        f = os.path.join(out, id + '.wav')
        if os.path.exists(f): continue
        with torch.no_grad(): wav = model(model.tokenizer.encode(ipa(stressed(text))), speed=1.0, s_prev=style)
        sf.write(f + '.tmp', wav.cpu().numpy(), 24000, format='WAV'); os.replace(f + '.tmp', f)
