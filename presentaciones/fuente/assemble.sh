#!/bin/bash
# Build the full deck, render it, validate it, and produce contact sheets (12 slides per sheet).
set -e
cd "$(dirname "$0")"
SK=/root/.claude/skills/synced/225d14bc-19fb-4f3e-8bec-82b83196cce9_5f9f9854-0322-4bac-8e86-a5d75f2f037c/pptx
OUT=${1:-out/Conociendo_mi_Diseno.pptx}
node build.js --out "$OUT"
./render.sh "$OUT" >/dev/null
python3 $SK/scripts/office/validate.py "$OUT" | tail -3
NAME="$(basename "${OUT%.pptx}")"
python3 - "$OUT" <<'PY'
import sys, glob, os
from PIL import Image, ImageDraw
out = sys.argv[1]; name = os.path.basename(out)[:-5]; d = os.path.join(os.path.dirname(out), name + '_img')
files = sorted(glob.glob(os.path.join(d, 'slide-*.jpg')), key=lambda f: int(f.rsplit('-',1)[1].split('.')[0]))
cols, per = 3, 12
w, h = Image.open(files[0]).size; sc = 0.42; w2, h2 = int(w*sc), int(h*sc); pad = 12; lab = 22
for s in range(0, len(files), per):
    chunk = files[s:s+per]; rows = (len(chunk)+cols-1)//cols
    S = Image.new('RGB', (cols*w2 + (cols+1)*pad, rows*(h2+lab) + (rows+1)*pad), (235,235,235))
    dr = ImageDraw.Draw(S)
    for i, f in enumerate(chunk):
        x = pad + (i%cols)*(w2+pad); y = pad + (i//cols)*(h2+lab+pad)
        dr.text((x, y+2), f"slide {s+i+1}", fill=(40,40,40))
        S.paste(Image.open(f).resize((w2,h2)), (x, y+lab))
    p = os.path.join(os.path.dirname(out), f"{name}_sheet-{s//per+1}.jpg"); S.save(p, quality=88); print(p)
print('slides:', len(files))
PY
