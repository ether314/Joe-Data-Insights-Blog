#!/usr/bin/env python3
"""Text-free thumbnail art from a small local model (SDXS-512 DreamShaper), on CPU. Offline: downloads nothing.

    /home/user/blog-art/venv/bin/python -I /home/user/blog-art/bin/art.py jobs.json OUT_DIR

jobs.json: [{"name": "bees", "prompt": "...", "seeds": [1, 2, 3, 4]}]
Writes OUT_DIR/<name>-<seed>.png (896x504) and OUT_DIR/<name>-sheet.png with the candidates numbered by seed:
look at the sheet and keep the best one. About 5 seconds per image; one caller generates at a time.

Seen in testing: fire, smoke, landscapes, water, cash stacks, coins, crowns and close-ups of one object come out well;
aircraft, hands, people, houses as a subject and scenes with two ideas come out mangled. Pick another subject then.

Prompting: name one huge concrete subject, then light, color and angle ("extreme macro of a honeybee, orange rim
light, black background, cinematic, vivid"). Never ask for words or numbers (the model garbles them: draw text
in the compositor). No real people, brands, flags of a disputed place, or scenes that pass for news photos.
"""
import fcntl
import json
import os
import re
import sys
from pathlib import Path

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"

import torch  # noqa: E402
from diffusers import DiffusionPipeline  # noqa: E402
from PIL import Image, ImageDraw  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) != 3:
    sys.exit(__doc__)
jobs = json.loads(Path(sys.argv[1]).read_text())
out = Path(sys.argv[2]).resolve()
for job in jobs:
    if not re.fullmatch(r"[A-Za-z0-9._-]{1,150}", job["name"]):
        sys.exit(f"bad job name: {job['name']!r}")
out.mkdir(parents=True, exist_ok=True)

lock = open(__file__)
fcntl.flock(lock, fcntl.LOCK_EX)

torch.set_num_threads(4)
pipe = DiffusionPipeline.from_pretrained(ROOT / "models" / "sdxs", torch_dtype=torch.float32, safety_checker=None,
                                         requires_safety_checker=False, local_files_only=True)
pipe.set_progress_bar_config(disable=True)
for job in jobs:
    images = []
    for seed in job.get("seeds", [1, 2, 3, 4]):
        image = pipe(prompt=job["prompt"], num_inference_steps=1, guidance_scale=0.0,
                     width=job.get("width", 896), height=job.get("height", 504),
                     generator=torch.Generator().manual_seed(int(seed))).images[0]
        image.save(out / f"{job['name']}-{int(seed)}.png")
        images.append((int(seed), image))
    sheet = Image.new("RGB", (2 * 576, ((len(images) + 1) // 2) * 324), "white")
    for i, (seed, image) in enumerate(images):
        tile = image.resize((576, 324), Image.LANCZOS)
        draw = ImageDraw.Draw(tile)
        draw.rectangle([0, 0, 46, 22], fill="black")
        draw.text((6, 5), str(seed), fill="white")
        sheet.paste(tile, ((i % 2) * 576, (i // 2) * 324))
    sheet.save(out / f"{job['name']}-sheet.png")
    print(f"{job['name']}: {len(images)} candidates, sheet {out / (job['name'] + '-sheet.png')}", flush=True)
