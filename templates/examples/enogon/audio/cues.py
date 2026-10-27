"""
The cue list for Enogon, read from src/events.json (written from the picture's own code by
scripts/events.ts), so every sound sits on the frame of its picture.

Hierarchy (references/sound.md): two hero moments only, the roof landing (the model is complete)
and the logo. Walls, rooms and storeys are support; text, ticks and the drag are ambient; window
symbols, dashed construction lines and most counters get nothing. The material is paper for the
upload and the plan, wood for the model, plastic for the interface.

    python3 audio/cues.py
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
E = json.loads((ROOT / "src" / "events.json").read_text())
F = E["F"]
MUSIC = json.loads((ROOT / "src" / "music.json").read_text())
FPS = 60
BEAT = FPS * 60 / MUSIC["bpm"]

cues = []


def add(frame, sound, weight="support", **extra):
    cues.append({"frame": int(round(frame)), "sound": sound, "weight": weight, **extra})


# Scene 1: the upload. A soft panel for the drop zone, the grab, the paper sliding, the drop.
add(F["zoneIn"], "panel_open", "ambient", material="plastic")
add(F["title1"], "text", "ambient", index=0)
add(F["grab"], "tap", material="paper", size=0.3)
add((F["grab"] + F["release"]) / 2 + 10, "swish", "ambient", material="paper", seconds=0.5, direction=1)
add(F["release"], "card", material="paper", size=0.45)
add(F["sheetLand"], "land", material="paper", size=0.7)

# Scene 2: the AI drafts. A short pen stroke per exterior wall (on 0.4 beat steps), quieter
# taps for the inner walls, a rising blip per door, a wooden chip per room in the key.
add(F["title2"], "text", "ambient", index=1)
for i, a in enumerate(E["OUTER_AT"]):
    add(a + 8, "swish", material="paper", seconds=0.14, direction=1 if i % 2 else -1, size=0.2)
for i, a in enumerate(E["INNER_AT"]):
    if i % 2 == 0:
        add(a + 4, "tap", "ambient", material="paper", size=0.15)
for i, a in enumerate(E["DOOR_AT"]):
    add(a + 2, "blip", "ambient", index=i % 5, material="wood")
for i, a in enumerate(E["ROOM_AT"]):
    add(a + 1, "chip", index=i % 7, material="wood")

# Scene 3: the tilt, the ground floor rising, three storeys landing, heavier each time.
add(F["tilt"] + 40, "whoosh", seconds=1.2, material="wood")
add(F["egRise"] + 34, "reverse", seconds=0.9)  # a reverse swell ENDS on its frame
add(F["title3"], "text", "ambient", index=2)
for n, key in enumerate(["land1", "land2", "land3"]):
    add(F[key], "land", material="wood", size=0.55 + 0.15 * n)

# The dip is in the form; the roof lands on the downbeat of the hero section.
add(F["roofLand"] - 2, "riser", seconds=0.5)
add(F["roofLand"], "impact", "hero", material="wood", size=0.85)
add(F["title4"], "text", "ambient", index=3)
add(F["title4"] + 16 + 26, "tick", "ambient")
add(F["title4"] + 40 + 26, "tick", "ambient")

# Scene 5: click the wall, the card opens, click the field, type the new value.
add(F["click"], "click", material="plastic")
add(F["card"], "panel_open", material="plastic")
add(F["field"], "tap", material="plastic", size=0.2)
for k in range(3):
    add(F["type"] + k * 6, "tap", "ambient", material="plastic", size=0.1)
add(F["type"] + 24, "toggle", "ambient", on=True)

# Scene 6: the button arrives, the press, the export runs, done.
add(F["button"], "pop", index=2, material="plastic")
add(F["press"], "click", material="plastic")
add(F["done"], "riser", seconds=(F["done"] - F["press"]) / FPS)
add(F["done"], "success", material="plastic")
for k in range(4):
    add(F["done"] + 6 + k * 4, "tick", "ambient")

# Scene 7: the house folds into the cube, the logo sting from the film's own hook.
add(F["morph"] + 20, "transition", seconds=1.1, material="wood")
add(F["logo"], "logo", "hero")
add(F["word"], "swish", "ambient", seconds=0.3, direction=1)
add(F["url"], "tap", "ambient", material="plastic", size=0.2)

cues.sort(key=lambda c: c["frame"])
(ROOT / "src" / "cues.json").write_text(json.dumps(cues, indent=1))
heroes = [c for c in cues if c["weight"] == "hero"]
print(len(cues), "cues,", len(heroes), "hero:", [(c["frame"], c["sound"]) for c in heroes])
