# mgpro releases

The skill is versioned like software. The current version is in `VERSION`, every release is a git tag `vX.Y.Z` in this repo (private, `adilzhanY/mgpro`), and every release gets an entry here, newest first.

## How to version a change

- **Patch** (`1.2.3` to `1.2.4`): a fix or a clarification. A rule reworded, a wrong number corrected, a bug in the kit fixed. Films made before still match the skill.
- **Minor** (`1.2.3` to `1.3.0`): something new that does not break old habits. A new reference file, a new element recipe, a new lesson from a film, a new sound in the library, a new genre in the score engine.
- **Major** (`1.2.3` to `2.0.0`): the way films are made changes. A rule reversed, the workflow reordered, the kit's API changed so an earlier film's code no longer drops in.

Steps for every release:

1. Make the change. Check it: `grep -rnP "\x{2014}|\x{2013}" . --include=*.md` finds no em or en dash, and the kit still builds if you touched it.
2. Bump `VERSION` and the `metadata.version` line at the top of `SKILL.md`.
3. Add an entry at the top of this file: the version, the date, and a few lines on what changed and why (which film or which review taught it).
4. Commit with a one line message, tag and push: `git commit -am "mgpro X.Y.Z: <what>" && git tag -a vX.Y.Z -m "<what>" && git push --follow-tags`.
5. Mirror the desktop copy: `arch-config-push "mgpro X.Y.Z"`.

To see what changed between two versions: `git diff v1.0.0 v2.0.0 --stat`. To go back to an older version for a test: `git worktree add /tmp/mgpro-old v1.0.0`.

Every film records the skill version it was made with in its `SCRIPT.md` header and in `music/registry.json` (`"mgpro": "X.Y.Z"`), so a later review knows which rules the film followed.

## 1.0.0 (2026-10-27)

Baseline before versioning: the skill as it was after Bauwerk, torq and Sendoku. Remotion and three.js pipeline, the synthesized score engine with 21 genres, the music registry and fingerprint, the sound recipes, destinations, intake, lessons.
