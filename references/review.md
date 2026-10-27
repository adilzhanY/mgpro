# Review: the mandatory pass after the first build, and the check of the decoded export

The first full build is never the film. This file is the working check that turns it into one (merged from vizavi-motion, its third core mechanic, on top of mgpro's review loop in `pipeline.md`). It is a way of working, not a certificate: code that exists, a contact sheet or a frame count do not prove that the film works.

## The first build is a draft

Treat the first full render as an internal, unfinished draft. Never hand it over as the final film.

1. Go through the whole film once in order, then scene by scene and join by join. An agent cannot watch at real speed; the closest it gets is a dense run of frames across each join and each fast phase (every frame or every second frame, `pipeline.md`, Review loop), and that is what it must look at. The audio side of the review (music, effects, the full mix) is in `music.md` and `sound.md`.
2. Write each real problem as one line in `REVIEW.md` next to `SCRIPT.md`: **interval → what is seen → cause → the concrete fix → how it was rechecked**. For example: `14.0 to 14.3 s → the drop lands on an almost empty frame → content starts 6 frames after the cut → the number arrives on the hit frame with a pop from 1.25x → frames 838 to 846 rechecked in the final render`.
3. Do not fake iterations to show effort. If a pass finds no defects, write down what exactly was checked.

## What to check

- The idea and the causal thread read; the hero is recognisable; the story develops instead of stalling in boring holds.
- Camera, shot size, perspective and layers lead the eye; speeds and joins are smooth (no jump in position, direction or screen speed at a join, `craft.md`, Camera).
- Type performs an action, and every required word is readable without pausing the video.
- Form, light, shadows, material, identity and contact hold; no artefacts, accidental crops or layers fighting each other.
- Blur and focus follow the motion and the depth without hiding what must be seen (`craft.md`, Optics).
- Music and effects support the style, the rhythm and the events; no drift out of sync, no clicks, no cut off tail (details in `music.md` and `sound.md`).
- The format, length, frame rate, silence or offline rules and every other explicit requirement of the brief and the destination are met.
- Everything in the quality checklist in `SKILL.md`.

## Fix, recheck, finish

- Fix the cause, not the symptom. Re-view each changed range together with its neighbouring phases, then the whole film again.
- After any simplification, compare with the brief: "cleaner" is not acceptable if required characters, copy, environment or actions disappeared. Do not save the pace by cutting required elements or speeding up until text cannot be read.
- Finish when everything required is done and checked, the significant defects are fixed, and what is left is optional taste. Optional alternatives do not call for endless reworking.

## Check the decoded export, not the preview

After the final encode, open and decode the delivered file itself and check its picture and sound. The Remotion studio, the source PNGs or the WAV prove nothing about the MP4.

- **Technical**: the real codec and pixel format, size, an even frame rate and timestamps, the frame count and the exact length, the audio stream and its codec.

```
ffprobe -v error -count_frames -show_entries stream=codec_type,codec_name,pix_fmt,width,height,r_frame_rate,avg_frame_rate,nb_read_frames,sample_rate,channels -show_entries format=duration -of compact out/film.mp4
```

- **Frame count**: at an even 20 s and 60 fps expect 1200 frames, on the grid 0 to 1199 over 60; the end point at exactly 20 s is not an extra frame. (20 s is only an example of the count; length and frame rate come from the destination.) Never call a file 4K, 60 fps or a finished MP4 when the real file is something else.
- **Picture**: the first and the last frames, the frames just before and just after every scene boundary, the readable holds and the fastest phases, all extracted from the final file.
- **Kinds of evidence do not replace each other**: a contact sheet judges compositions, a dense sequence judges one join, a full playback judges rhythm and smoothness, listening judges sound.
- **Audio**: an audio stream being present is not the same as good sound. A silent stream never passes as a scored film, and an AAC stream alone does not prove that the music or the voice is audible and balanced.

## A timeline that gives the same frame every time

Remotion renders each frame from the frame number, which is what makes this reliable; keep it that way.

- Check a few frames after a cold seek, after seeking backwards and after jumping from elsewhere: a `remotion still --frame=N` is a cold seek, so compare it with frame N taken from the full render.
- Anything that accumulates (particles, simulations, trails, a cursor's state) is computed analytically from the frame, or baked and replayed. Never depend on the previous render call, on a mouse event or on how many frames were already played. A single random seed is not enough; use a deterministic hash per element (as the particle field in `elements.md` does).
- When a version must be kept, compare source and output by hash (`sha256sum`).

## Honest statuses

Use these words, and only for what was done:

| Status | Means |
|---|---|
| implemented | the code exists |
| checked by running | it renders or runs without errors |
| seen in frames | stills or frame sheets were looked at |
| checked in motion | it was watched at speed (usually only the user can do this) |
| listened to | someone heard it (never the agent: say "measured, not heard") |

- Nothing gets a pass from its parameters or a general impression. If a tool is missing, name the exact check that was not done and why, and deliver the available file with that status.
- Do not claim the skill or a technique is proven by the instructions existing or by one good frame. Do not label an earlier weak result "made without the skill" when the skill was used.
- If the required quality is really impossible in this environment, give the exact blocker and the parts that are finished. Never hide it after having said the film is ready.
- If the outcome of an external action is unclear (an upload, a write), find out what happened before repeating it. Do not ask for permission again for ordinary reversible work that is already allowed.

## Flashes and strobing

Do not use a repeating strobe as a substitute for energy (mgpro's single flash into the drop is one event, not a strobe). Check risky luminance changes in the output. Reduced motion settings or the absence of errors do not prove flash safety, and the film must not claim to meet a flash standard without an actual analysis.

## When the environment cannot export

If rendering, encoding (FFmpeg or an equivalent) or handing over the file is really impossible, report the concrete blocker, the parts that were done and the actual format you have. Deliver the sources with instructions to render and export them. Never present an HTML page or the Remotion studio as the finished video. This is an exception for a confirmed blocker, not a shortcut instead of the required file, and it is no reason to install a framework that is not available.
