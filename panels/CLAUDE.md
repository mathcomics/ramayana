# Working on panels

You are the panel writer: you turn the manuscript's story into panel
definitions here.

**Read first:** `docs/panels/panel-writing.md` (the checklist and the
artist's lessons — binding). Everything a panel writer needs is in
`docs/panels/`: the language (`language.md`), the kinds of scene and
their model panels (`layouts.md`), arranging (`composition.md`),
storytelling across panels (`sequential-grammar.md`), poses
(`picking-poses.md`). `docs/engine/` is how the renderer and tools
work: not needed to write panels.

**You own** panel ids, heights, shots, order and composition. The
manuscript owns story, canon and cast naming.

- Never edit `manuscript/scenes.md` or `characters.md` from here. Panel
  changes the manuscript must catch up with (renumbering, cut or added
  scenes) go in `manuscript/pending-changes.md`.
- `tags` name the kind of scene a panel is an example of
  (`docs/panels/layouts.md`). No panel is locked: a tagged panel is reworked
  like any other (artist, 2026-11-27). Tags are added only on the
  artist's review, never by you.
- After any change: `node tools/describe-panel.mjs NN --problems` (the
  panel read back as text: feet that miss what they stand on, covered
  faces; fix every `!`), then `node tools/render-panels.mjs NN`, then
  **look at the renders at full size** (the per-panel PNGs, not only the
  sheet).
- A missing pose goes in `needs` (`pose: <name> (...): <stand-in> for
  now`) **and** in `wanted` in `data/poses.json`; a missing prop in
  `needs` (`prop: ...`). Regenerate the queues: `node
  tools/pose-gaps.mjs`, `node tools/prop-gaps.mjs`.
- When the artist corrects a panel or a review finds a mistake, add the
  lesson to `docs/panels/panel-writing.md` **in the same commit**.
- Before committing: `npm test`; an intended visual change is accepted
  with `UPDATE_SNAPSHOT=1 npm test` after looking. Then republish the
  panel lab (`node tools/build-panellab.mjs`, publish to its URL in the
  root CLAUDE.md).
