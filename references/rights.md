# Rights: what may be in the film

A commercial is published. Anything in it that the user has no right to use can get the film taken down, the app pulled from a store, or a claim against the user. The safe default of this skill is that everything is drawn in code, and every note is written in code and performed by recorded instruments and effects whose licence is CC0 or equally clear (below), with synthesis where no recording exists. Nothing else third party goes in.

## Before building, list every asset

For each thing the film shows or plays, write where it comes from and on what terms. If the answer is "I don't know", it does not go in.

## Safe

- **Drawn in code**: shapes, UI parts, charts, particles, 3D geometry, gradients, grain. The core of every film.
- **Audio written in code**: the music is composed in code (`audio/score.py` and the kit audio library) and performed by the CC0 instruments that `fetch_instruments.sh` installs (VSCO 2 CE, VCSL, Karoryfer and Versilian SFZ instruments, FreePats Upright Piano KW) in a Voxengo room (royalty free for any purpose, commercial included), with synthesis for anything they do not cover. Effects come from the CC0 library or another cleared source below, synthesized where none fits. Never loops, stock music or finished music from a library: the notes are always this film's own (Enogon review, `sound.md` section 4b).
- **The product's own assets**: its logo and wordmark, its colours, its UI, its copy, its data. Check the logo is really the product's (the user's own, not a placeholder from a template).
- **Permissive fonts**: SIL OFL fonts (Space Grotesk, IBM Plex Sans, Geist, Inter) through fontsource. Check the licence field of the package when in doubt.
- **Permissive icon sets**: Lucide (ISC), Tabler (MIT), Material Symbols (Apache 2.0). Use the set the product uses.
- **Public data with a licence that allows it**: OpenStreetMap (ODbL, attribution in the credits if shown as a map), official open geodata (LoD2), datasets whose licence the project already records.

## Not safe, do not use

- **Animations and images of unknown origin**, even if they sit in the product's repo. A Lottie downloaded from a marketplace, a recoloured or vectorised derivative of one, demo GIFs mirrored from an API. Being in the repo is not a licence. torq's own docs flagged its streak Lottie (unknown source) and its exercise GIFs (no media licence); the film used neither.
- **Store badges and platform marks**: "Get it on Google Play", "Download on the App Store", Android robot, Apple logo. They have strict brand rules and imply a listing that may not exist. Write "For Android" or "For iPhone" in the product's own type instead.
- **Other companies' logos and products** (gym equipment brands, a competitor's UI, a payment provider's logo).
- **Real people**: names of public figures, faces, voices, likeness. Real colleague names only when the user supplies them.
- **Stock footage, stock music, sample packs of unknown licence, sounds ripped from operating systems** (the macOS "sent" swoosh, the iPhone keyboard click). Use a cleared recording or synthesize an original instead. Sound libraries are sorted in "Sound effects from a library" below.
- **Instrument libraries that exclude advertising or need a credit**: Sonatina Symphonic Orchestra is under CC Sampling Plus 1.0, which states "All advertising and promotional uses are excluded" ([CC legal code](https://creativecommons.org/licenses/sampling+/1.0/legalcode)); Virtual Playing Orchestra embeds Sonatina samples, so it inherits that unless every patch is verified file by file; Spitfire LABS lives behind a Splice account with no headless Linux route. CC BY libraries (Salamander Grand Piano, Naked Drums) are legal but need a credit; prefer the CC0 set. The checked list is in `sound.md`, section 4b.
- **Fonts without a clear licence** or desktop fonts the user owns but cannot embed.
- **Copyrightable text** that is not the product's own (instructions copied from a dataset, song lyrics, quotes).

## Sound effects from a library

**Recorded first (changed after the Enogon review).** Physical events (paper, wood, a card landing, a drum, a box closing) are recordings: professionals rated library samples 13.8 to 34.8 percent above procedural sounds in a 2026 study (`sound.md`, section 4b). Turn samples on in every film: `"samples": {"enabled": true, "jobs": "all", "layer": [...]}` in `music.json` (the kit's code still defaults to off; `sound.md` section 4). Synthesis stays for UI ticks, digital sounds and the signature, and keeps a film's transients its own where no recording fits. Pick different files from the last film so no two films share a transient (under 10 percent of strong onsets, `sound.md` section 8). Say in the reply which samples the film uses.

### Allowed: the skill's CC0 library

`sfx/` holds 1126 sounds from 30 packs, every one CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/): no attribution, commercial and advertising use allowed, no share alike, no non commercial clause. Each pack folder holds its licence file; the per pack table (author, source page, licence) is in `sfx/README.md`.

| Source | Packs | Licence evidence |
|---|---|---|
| Kenney (kenney.nl) | ui-audio, interface-sounds, impact-sounds, digital-audio, casino-audio, rpg-audio, sci-fi-sounds, music-jingles | `License.txt` in every zip: "License (Creative Commons Zero, CC0) ... You may use these assets in personal and commercial projects. Credit (Kenney or www.kenney.nl) would be nice but is not mandatory." |
| OpenGameArt | 21 packs (swishes, click clips, pops, UI feedback, bells, sci fi, breaking and hits, and more) | each page's "License(s)" field lists CC0 and nothing else; packs listing several licences were left out |
| Remotion SFX | 5 files | the CC0 originals from Freesound that Remotion mirrors; each attribution line on remotion.dev reads "License: Creative Commons 0" |

Rules for a sample in a film:

1. It is copied into the film (`samples.py` does this: `public/sfx/<pack>__<path>`), never read from `~/.local/share` at render time.
2. It is recorded in the film's asset list (`samples.py` writes `public/sfx/ASSETS.txt`: file, pack, source page, CC0 1.0); add the date in the reply. No credit goes on screen.
3. Every use is varied (`vary.py`: a bag of takes, pitch and level jitter) and transformed to this film (`sound.md` section 8). Do not use the same files the last film used; the shared transient check still applies.
4. CC0 is only as clean as the uploader: the waiver says the work comes "as-is" and the affirmer "disclaims responsibility for clearing rights of other persons". Kenney (one author, self made) is low risk; single OpenGameArt uploads carry a small risk of re uploaded material, which is why the source of each file is recorded.

### Allowed only when the user asks, file by file

These licences allow a sold commercial without credit, but they are not in the library, cannot all be fetched by script, and restrict the raw files. Use one only when the user asks, record source, licence version and download date per file, and never commit the raw files to a shared or public repo (keep them in an untracked local folder with a manifest in git; give a client the rendered film and a cue sheet, not the project's audio folder).

| Source | What it allows | Why it is not the default |
|---|---|---|
| Sonniss GDC Game Audio Bundles | commercial use and sync "without attribution"; finished projects "may be shared, published and sold in the normal way" | licence v2.0 (effective 27 August 2026): no distributing the sounds "as sound effects", edited versions "remain licensed material", AI training prohibited; tens of GB |
| BOOM Library free packs | "any non-commercial and commercial productions", no credit | redistribution terms not retrieved; cart or newsletter download |
| 99Sounds | personal and commercial, "for yourself or a client", no credit | no redistribution "even for free" of the files |
| Pixabay sound effects | Pixabay Content License, no credit | no "Standalone" distribution, and "bulk, large-scale or systematic copying" prohibited (terms of 20 October 2026); it is not CC0 any more, whatever old tutorials say |
| Mixkit sound effects | commercial use, no credit (Mixkit's own summary page) | the verbatim licence text could not be retrieved |
| Freesound, CC0 sounds only | anything, including selling | an account or API key per download; check each sound's licence |
| Sonic Pi samples | CC0 | few sounds (about 206), mostly musical |

### Not allowed for client work

| Source | Why |
|---|---|
| BBC Sound Effects (RemArc licence) | personal, educational or research use only; commercial use is not allowed |
| YouTube Audio Library | granted only for use in your own YouTube videos, with credit in the description; nothing covers an ad shown elsewhere |
| Freesound CC BY NC and Sampling+ sounds | NC means "you can't earn any money" with the work (monetized YouTube counts as commercial); Sampling+ excludes advertising |
| Freesound and OpenGameArt CC BY sounds, Universal UI Soundpack (CC BY 4.0), OpenGameArt "UI Sound Effects Library" (CC BY 3.0) | attribution required, and a commercial has no credit roll |
| Zapsplat | the standard (free) licence requires a credit inside the project and is for "a single user": the sounds "must not be shared with any person", so handing project files to a client breaks it; Gold removes the credit but not the single user terms |
| Uppbeat | the free tier needs a credit; client work and paid advertising need the Business plan |
| Operating system and app sounds (macOS, iOS, Android, Windows) | other companies' brand signatures; older macOS licences limit bundled content to personal, non commercial use |
| Remotion's meme sounds and `ding.wav` | no free licence |
| Anything whose licence page you cannot read, and generated audio from a plan without commercial terms | no licence to point to |

## Downloaded 3D models and generated images

They are not part of the default, which stays "drawn in code". When a brief needs one, it may go in only with a licence you can point to for that exact file or output, and one that covers a published commercial (a free plan without a commercial licence, such as Krea Free or Recraft Free, does not). The vetted sources and the traps are in `models.md` and `images.md`. List each one in the reply: source, author, release or version, terms and the date you checked them.

## Claims are rights too

- No statistic the product cannot back. Numbers on screen come from the product's data or are clearly the example user's (their 140 kg bench).
- Keep the product's required wording (torq: "of competitive lifters", never "of people").
- No availability claim the docs do not support (no "Now on the App Store" before it is).

## When a needed asset is not clean

Redraw it. A streak creature, a trophy, an exercise demo, a mascot: draw a simple original in SVG or three.js in the product's style. If redrawing it would take the film off course, drop the shot and say so in the reply.

## Say it

In the final reply, name anything left out for rights reasons and why, in one line each, so the user can supply a cleared version if they have one. When the film uses samples, list them (file, pack, licence) in the reply too.

Sources for the sound licences (checked 27 October 2026): `sound-research.md`, section 15.
