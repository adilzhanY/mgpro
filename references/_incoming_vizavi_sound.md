# Incoming: vizavi-motion's guidance on sound (to merge into sound.md and music.md)

Holding file. Everything vizavi-motion says about music, sound effects, the mix and syncing picture to sound, translated from Russian in full, so it can be merged after the separate sound research rewrites `sound.md` and `music.md`. Nothing here is active guidance yet; until the merge, `sound.md` and `music.md` rule. Each block names where it came from in vizavi-motion.

## 1. Sound by default (SKILL.md, mechanic 1)

> By default create fitting music **and** sound design, in sync with the rhythm, the actions and the style, with no required generation tool. If the brief asks for silence, there is no sound. Never call a silent result scored. Details: motion and sound.

> Now and then tie transitions, cuts and significant actions to expressive accents of the actual music and effects. These are meaningful sync points, not a required change of shot on every beat.

## 2. Music and sound design (motion-and-sound.md, section "Music and sound design")

> Unless the user set a silent mode, music and effects are part of the staging from the start. Choose how to get them by the means allowed and the task: what matters is the musical character and the result, not a particular service or synthesizer. The music needs a fitting motif or groove, development, contrast and an ending; a set of whooshes and hits does not replace a composition. Tie effects to motion, contact, material and transitions, never add them at random.

> Drive sound and picture from the same events. After a speed ramp, recompute the real moment of the accent; do not change the whole musical tempo or pitch by accident. Listen to the full mix and to the layers that need it; check the balance, clipping, clicks, sync and the tail. Technical metrics do not prove musical quality. If audio was not made or not listened to, keep those statuses clearly apart.

## 3. Cutting on expressive accents (motion-and-sound.md, subsection "Editing on expressive accents")

> Take musical points into account already when planning the sound and the animation: a featured note, a hit, a change of phrase or harmony, a pause or the return of the rhythm can support a cut, the opening of a scene, a change of angle, a contact or the end of a movement. This is an occasional, meaningful device, not a requirement to cut on every beat. A piano note is one possible example of an accent, not a required instrument or genre.

> Once the **actual audio track** is chosen or made, mark the timecodes of its noticeable accents and of the matching visual events. For each chosen point, record the perceived peak or onset of the accent, the target of the visual action and the nearest suitable frame: `frame / fps`. Account for the real audio start and offset and for edit shifts. The same BPM, a computed grid or the start of a sound effect file is not enough: the musical peak, the attack and the visual climax can sit somewhere else. Check them by ear and in motion, to the frame, not from one waveform.

> If a match does not work, gently adjust the shot's length, the path, the timing of the reveal or landing, or the arrangement, within the brief. Do not create unnatural speed and do not spoil the pace or the intelligibility of speech for the sake of the grid. Meaningful events, reading the text, the voice, and an explicit absence of music in the brief all matter more than mechanically hitting the beat; in silent mode musical sync does not apply.

> Fit effects to the musical gesture: a sound can support an accent, complement it, or leave it room. Do not layer the same whoosh on every transition and do not double every musical hit with an effect. After replacing or trimming the track, or after a speed ramp, update the accent map. Check the chosen sync points and the final mix together with the picture; never claim perfect sync without that check.

## 4. In the storyboard (storyboard.md)

- Shot card field "Sound": the musical bar, the effect and the event it is synced to, or an explicit silence. (Kept in mgpro's `storyboard.md`.)
- The risk probe before the full build is made in real quality and motion, **with sound when the film has it**.

## 5. In the review (SKILL.md mechanic 3 and review-and-export.md)

> (SKILL.md) Review the whole film, every scene and transition; with sound, listen to the music, the effects and the full mix. Check ... sync. Code, a contact sheet and a frame counter do not replace perceiving the motion and the sound.

> (After the first build) When there is sound, listen to the full mix and to the separate layers that need it.

> (Checklist) Do the music and the effects support the style, the rhythm and the events; is there no drift out of sync, no clicks, no abrupt cut off?

> (Implementation) The Web Audio API is a built in browser API, not a synonym for the audio.js library. No music generator or synthesizer is fixed: use a suitable allowed method, and audio libraries only when they are really needed. Do not rebuild an existing project or a stack the user chose for the sake of this preference.

> (Export, step 2) Prepare and mix the music, the effects and the speech, when there is speech, into a real exportable track. Account for the start, the offsets, the accents and the ending on the shared timeline. A Web Audio realtime preview alone does not guarantee sound in the MP4: get a usable audio file or buffer through an available offline render, a recording or an equally reliable method, and check what it really contains.

> (Export, step 3) When muxing, account explicitly for the needed video and audio streams: do not lose the speech, the music or the effects, and do not replace the full mix with a single effect. In silent mode do not add sound on your own.

> (Export, step 4) Do not cut the last scene, the speech or the music's ending to make lengths match mechanically, and do not lengthen the film with a stray audio tail.

> (Export, step 5) Check the finished, decoded MP4: AAC and the presence of the needed audio, AV sync. Watch and listen to the final mix together with the picture; the source preview does not prove that the audio was exported.

> (Music sync check) If music sync was used, check the chosen transitions and actions against the timecodes of the perceived accents of the **real track** and the frames of the decoded export, including the audio offset after muxing. Watch and listen to them at speed, then check the full mix with the picture: no drift, no tiresome repetition of effects, no loss of meaning, reading or speech for the sake of the beat. Numerically matching marks are not proof of perfect sync; if watching or listening is not available, this item stays unchecked.

> (Audio stream and quality) Keep the presence of an audio stream apart from the quality of the sound: a silent stream never passes as a scored result, and an AAC stream alone does not confirm audible music or speech, or their balance.

> (Honest statuses) "Listened to" is its own status, separate from implemented, checked by running, seen in frames and checked in motion.

## 6. Product UI and the demo (saas-ui-motion.md, styles-and-sources.md)

> Tie certain expressive cuts, reveals and ends of motion to real accents of the music and effects (per the motion and sound module), not to every beat.

> (Six part demo) Tie energetic transitions to expressive accents of the actual music and effects, keeping reading and meaning.

## 7. VidIQ (image-providers.md, styles-and-sources.md)

> VidIQ may be an optional source of sound in a future, allowed task. It is not a general dependency, it is not claimed to be unconditionally free as a way to generate voice or music, and no voice has been chosen on the user's behalf. No generation was run while preparing these notes.

## Notes for the merge (where this meets mgpro's current rules)

- mgpro: "Every visual event has a sound, and repeated sounds vary." vizavi: an effect may also leave an accent room; never the same whoosh on every transition, never an effect doubling every musical hit. Both can hold: every event gets a considered sound decision, and that decision may be space.
- mgpro cuts and hits on the film's own computed grid (`lib.ts`, `cues.py`). vizavi warns that a computed grid or a file's start is not where the perceived peak is. The agent cannot hear, so the closest check is measuring onsets in the rendered mix (for example with librosa, already in the project venv) against cue frames, and saying "measured, not heard".
- mgpro synthesizes everything in numpy and pedalboard. vizavi fixes no generator; it agrees that what matters is the character and the result.
- vizavi's "after a speed ramp, recompute the accent and do not change the tempo or pitch by accident" has no counterpart in mgpro yet.
- vizavi's export audio checks (real file, explicit stream mapping, no blind `-shortest`, AAC present but not proof of audible sound) are partly reflected in `pipeline.md` and `review.md` as export checks; the listening side belongs here.
