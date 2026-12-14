# Writing a section's panels

The checklist for turning a chapter brief of `manuscript/scenes.md` into
`panels/<NN-section>/`, with every direction and review the artist has
given so far. Read it before writing panels; add to it whenever the artist
corrects a panel or a review finds a mistake — the lesson, not the story
of it, under the heading it belongs to. A lesson about one kind of scene
(a throne, a top view, the giant) goes in `layouts.md` instead; what a
field does, in `language.md`. Poses: `picking-poses.md`; the storytelling
principles behind these rules: `sequential-grammar.md` (all in
`docs/panels/`).

## Before writing

1. Read the chapter's brief in `manuscript/scenes.md` — the beats, the
   "Must show" / "Not shown" notes **and the continuity-and-motifs list
   at the top** (returning places, travelling objects, mirrors) — and
   the cast in `data/characters.json` (who is who: below).
2. `node tools/pose-gaps.mjs --scenes NN`: candidate poses per beat.
3. For each kind of scene in the chapter, find its tag in `layouts.md`
   (an opener, a throne, a crowd running, a spy, a top view …), render the
   panels carrying it (`grep -rl '"tags".*"frieze"' panels/`) and read its
   section there. No panel is locked (artist, 2026-11-27).
4. Plan the chapter opener (`layouts.md`, Openers).

## Panel by panel

- **Height** (`tall`): 1 and 0.6 mostly (artist, 2026-11-07); 1.5 **only
  when the height is used in a particular way** — a fall or flight,
  looking far up or down, sky-to-ground depth, a towering figure. A 1.5
  panel whose figures sit in the bottom half with empty ground above
  wants to be 1 or 0.6. Never taller than 1.5: the manuscript's "full"
  means at most 1.5, and only if it earns the height. Never lower than
  0.6: a 0.4 strip read too small while scrolling (artist, 2026-11-12) —
  a run of fast action is a run of 0.6 strips, figures overlapping as
  they must.
- **Depth** sets how far away and so how big (`language.md`, Depth):
  `front` by default, `mid`, `back` or a number between for distance,
  `closeup` for close. Anything in the air stands at the depth of the
  ground under it and is lifted with `nudge`.
- **Grounds are the 12 palette colours** (artist, 2026-11-25;
  `data/grounds.json`), no hex. A colour carries a place or a stretch of
  the story: chapter 4 is `ocean`, chapter 2 goes `lake`, `summertime`,
  `blue-sky`; in chapter 11 the grove is `sunshine`, Ravana's court
  `heat-wave`, the fire `watermelon`. Keep the chapter's colours and
  change them where the scene changes. Check that the figures stand off
  the ground: Sita's skin vanished on `heat-wave` and went back to
  `bloom` (10.27–10.33); dark figures sink on `lake` and `watermelon`. A
  slope or a sky needs another colour than the ground it meets.
- **Poses**: legs first, arms from the verb; head direction (`turn`) and
  mouth are not poses; no silent `step-hang` (`picking-poses.md`, Rules).
  A missing pose goes in `needs` as `pose: <wanted name> (...): <stand-in>
  for now`.
- **Props**: use the drawn ones (`describe-panel.mjs --props`).
  Placeholders stay boxes and get a `needs` entry `prop: ...`.
- **The kind of scene**: an opener, distance, a throne, a top view, a
  forest, rocks, creatures, the giant, a wall — `layouts.md`.

## Lessons from reviews

### Telling it across panels

- **Establish a new place and its key figure as a sequence, not one
  panel** (artist, 2026-11-07, chapter 05): location from far; the figure
  in their place, far (a king on his throne, front view); the same closer
  (step the depth to `closeup`); the arriving character near the viewer,
  waist up, facing them; then the exchange in 2–3 more panels (gesture,
  reaction, decision).
- **The wordless test** (artist, 2026-11-07): a scene that cannot be
  understood without words — an order, a refusal, a bargain — is cut, not
  approximated. The Ravana-orders-Maricha scene was dropped for this; the
  golden deer simply appears. Ask of every scene: does the action alone
  tell it?
- **A talk told by gesture passes it** (artist, 2026-11-17, 12.04–12.07):
  a run of close strips — pleading, the pointing arm, the turned back —
  tells a quarrel and a dismissal. The test cuts what *only* words could
  tell, not every exchange.
- **Transformations fail it** (artist, 2026-11-07): a creature becoming
  someone else reads as a new character, so it is cut — the shot deer just
  dies (05.15). A disguise thrown off is different: the same figure,
  revealed (05.25).
- **Negative for the dramatic beat** (artist, 2026-11-15): a
  transformation and the death of a major character get a panel with
  `"mode": "negative"`. The silhouette hides who is who, so it carries a
  change of shape (05.23: the ascetic becoming Ravana, between 05.22 and
  05.24). One panel per beat; the panels either side are in colour. The
  deer struck by Rama's arrow gets one too (05.14; artist, 2026-11-17).
- **Not every character in every panel** (artist, 2026-11-07): once the
  geography is set, show only whose beat it is. A pointed-at target can
  stay off-panel (05.10: Sita points past the edge, the deer is not
  shown); more, smaller panels beat one crowded one, as long as each
  panel's transition from the last is clear.
- **One distance per panel**: two sides across a distance, a fight at a
  distance, a chase — `layouts.md`, Sky and distance, and the `chase` tag.
- **Depth is the zoom**: consecutive panels step from `front` to
  `closeup` like a camera move (05.04 → 05.05). In a closeup, the second
  party of a dialogue stands lower and smaller behind for depth (05.07:
  Ravana's throne at a negative depth, below the frame); at the same size
  the two kill the depth.

### Action and pace

- **Action panels need action poses** (artist: the abduction was "too low
  action"): two figures standing near each other is a conversation, not a
  struggle. Use the falling, lunging and leaning poses (fallback-flung,
  lunge-armsup, leanback-armsback), opposed diagonals, a scale step for
  menace, mouth 3 (05.25–05.26).
- **And the reverse — pace comes from the mood, not the errand** (artist,
  2026-11-08, 09.03): a search party *sets off walking*; running and
  leaping poses read as panic. Walk/pass poses and quiet mouths unless
  something is chasing or burning.
- **Weapons carried at a run are held up**: on `run-pump` a club or sword
  at `angle` 60 in the forward hand is brandished; at 150 it lies across
  the chest like a stick (04.12).
- **Mind what a swung weapon crosses**: a sword cut toward the side the
  carried figure is on goes straight through her (06.06 first try). Use
  the wind-up (blade back over the shoulder, 06.05) or the follow-through
  (arm up and forward, blade clear of everyone, 06.06).
- **A figure in the air needs its legs closed and its toes pointed**
  (06.03–06.09): `step-hang` lifted off the ground is a man *walking on
  nothing*. Bring the legs together and point the feet with `adjust` —
  `right.leg.hip` 12, `knee` 8, `ankle` −45; `left.leg.hip` −2, `knee` 0,
  `ankle` −45 — and the same figure reads as flying.
- **A body lying dead**: `liefront-armsdown` with the legs straightened
  (`adjust` `right.leg.hip`, `knee`, `left.leg.hip`, `knee` all 0) and
  `rotate` −15 facing right to lie level (17.02); the base alone keeps a
  flier's bent knees.
- **Walking away from the reader is a back view** (`"facing": "back"`). A
  line that leads into the picture is walked into the picture; the stones
  of a receding line touch, each a little smaller and higher than the
  last, and carry a receding line of people (artist, 2026-11-19, 12.26):
  a figure `on` each stone takes its depth, a narrow stance (`step`) keeps
  the feet on its top, listed far to near; a new line is one `repeat` with
  `to` (`language.md`, Props).

### Strips and framing

- **0.6 strips for reactions and partial views**: `closeup` in a 0.6
  panel gives waist-up figures that fill the strip (05.11, 05.13); use
  them often.
- **A lone full-body action in a 0.6 strip wants `front`, not
  `closeup`**: a closeup crops a single walker to a floating chest;
  closeup strips are for waist-up reactions of one or two faces.
- **`closeup` fits standing figures only**: a seated or kneeling figure
  sinks below the crop. A close seated figure in a 0.6 strip is `front`
  with a `scale` of 1.6–1.7 (10.29–10.33), a crouch 2 (10.16) — the whole
  body fills the strip, still grounded; at 2 and above a seated head
  leaves the top.
- **No far props in a `closeup` strip**: a prop behind closeup figures
  shows only in part — the Ayodhya throne reduced to its red disc, a stray
  ball. Let the previous panel carry the geography.

### Size

- **Size by `depth`, not `scale`** (artist, 2026-11-16): distance and size
  come from the depth; `scale` is for the unusual case where the right
  thing to do is unclear (a giant, a figure in a close strip, a prop seen
  from far off). A panel full of `scale` values is a sign the depths are
  wrong. A prop that always needs the same `scale` gets its true size in
  the drawing instead (`data-height`).
- **Whatever is `on` an entry takes its depth, not its scale**: a rock's
  `scale` says *this* rock is bigger, not nearer, so its sitters keep
  their size — give people on a prop seen from a distance their own
  `scale` (06.12's monkeys at 0.25 on a rock at 2.5). A carried prop is
  sized by the carrier's depth: when the carrier is scaled up in a close
  strip, scale the prop with it, or it shrinks to a speck (the ring at
  `scale` 2 beside the giant hands, 09.02a, and in 10.31).

### Contact

- **Whatever stands on something touches it** (artist, 2026-11-17,
  chapter 12): the commonest reason a panel of chapters 11–14 failed was
  not the idea but a thing beside, under or behind what it should be on.
  A line of stones runs on **off the far edge**, not to a stop in
  mid-water. After rendering, check each `on` and each "stands on / holds
  / sits in" of the scene line against the picture.
- **Carried things go `on` the carrier** (`"on": "hanuman#hands"`, also
  `#hand-right`, `#hand-left`, `#head`, `#shoulder`), not an `at`/`depth`
  lined up by eye — it then follows the pose. List the rock before the
  lifter so his hands are in front of it (12.20).
- **A carried rock needs raised arms** (12.20): on a pumping run `#hands`
  is the middle of the chest and the rock hides behind the body. Carriers
  take the `reachup` gesture on any walking or running base.
- **An offering is held out**: the thing offered sits `on` the giver's
  hand (`"on": "sita#hand-right"`) on a `handslow` gesture, and the two
  stand apart (05.21: fruit, a red `rock-circle` at `scale` 0.15; the
  ascetic's bowl, `half-circle`).
- **A grab is hand on hand**: the grabber goes `on` the other's forward
  hand with its own forward hand named (`"on": "sita#hand-left",
  "hand": "right"`, 05.22–05.24), not two `at`s nudged until the hands
  meet. Which hand is the forward one depends on the pose: try both and
  look. The grabber is listed after, so its hand is over the other's.
- **Carrying a figure takes three things** (06.03–06.09): the carried one
  about 1.8 head-units ahead of the carrier at his chest height; the
  carrier's far arm across her (`shoulder` 70, `elbow` 40); and the
  carrier listed **after** her, so his arm draws in front of her body.
- **An arrow in an animal** goes on the animal's `chest` anchor
  (`"on": "stag-lie#chest"`, 05.14, 05.15) and turns with it.
- **Nobody rides on anybody's shoulders** (artist, 2026-11-17): not
  realistic. Rama and the monkeys all walk over the bridge.

### Faces

- **Aim the gazes**: `spine.head` adjust, + looks down, − looks up. A
  kneeling figure looks up at the one standing over them (05.08); seated
  and kneeling figures otherwise stare level through their partner's
  waist.
- **A raised arm hides the face**: a gesture toward the own face (showing
  a wound) reads as hiding it; throw the arms out instead and leave the
  face clear (05.06).
- **Skin over skin hides a face**: an arm of the same skin colour drawn
  across a face merges with it (06.03: Ravana's carrying arm over Sita's
  face). Lower the arm to cross the body below the chin and give the faces
  room. Check every face against the limbs drawn after it.
- **`arch-overhead` loses both arms in side view**: they vanish into the
  hair. The carried Sita is `facing: "front"` — the arms read, and the
  open mouth faces the reader (06.03).
- **Colour clashes**: check heads against what is behind them (a gold
  crown on the gold throne back).

### Sound and feeling

- **Sound travels as a picture**: a cry is the `sound-cry` burst with the
  shouter's face on its `face` anchor (`"on": "sound-cry#face"`), always
  facing front (the face cries out at the reader), repeated across
  consecutive panels as it crosses the land — from the dying deer (05.15),
  over the forest (05.16), to the hut (05.17). Its tail points back the
  way the sound came.
- **A feeling is a picture in a thought bubble** (artist, 2026-11-16):
  `bubble-thought` high beside the thinker's head, its trail of circles
  leading down to it, with the feeling `on` its `inside` anchor —
  `icon-angry` for anger and distress (01.09), `heart` for love (03.12),
  `icon-explode` for rage or shock (11.12). Size the bubble with `scale`
  so the feeling reads at phone size (0.85–1.3 in a close strip).
- **A head alone is one entry**: `"show": "head-alone"` — a cut-off head
  flying or on the ground, a head growing back, more heads (17.14–17.18);
  the body without it `"show": "without-head"` (`language.md`, Figures).
  Framing the head out (the figure scaled up until the top edge cuts it
  at the shoulders) still works where it should be off-frame rather than
  gone.

### Checking

- **Read back, then render and look**: `node tools/describe-panel.mjs NN
  --problems` first — every `!` is fixed or knowingly kept (a figure hidden
  in a cloud on purpose), every `?` checked (`language.md`, Reading a panel
  back): it catches the feet that miss their stone and the covered faces
  the reviews keep finding. Then render (`node tools/render-panels.mjs NN`)
  and look at every panel at phone size: poses must read from the
  silhouette; fix before showing.
- Every committed panel must render without issues other than
  placeholders (`npm test` checks).

## Story and cast directions (from the artist)

Canon and who is named are the manuscript's (`manuscript/`); these are
the artist's directions on how the cast is drawn.

- **Cloth tells the sides apart** (artist, 2026-11-14, 2026-11-21): a
  rakshasa (Ravana, Indrajit, Vibhishana, Surpanakha, every `raxas_*`)
  always wears a red pattern, `red-check`, `red-stripe` or `red-diamond`,
  never plain red or another colour; a monkey never wears a pattern
  (plain `red`, `orange`, `yellow`). Rakshasas in a crowd differ by
  pattern, monkeys by colour, never by new characters. `npm test` checks
  every panel. Use `raxas_m4` too: a crowd of rakshasas should not repeat
  `raxas_m1`.
- **Surpanakha** stays a rakshasi throughout: no fair form, no
  transformation. Always the `surpanakha` character, cloth `red-check`.
  She first watches the three from behind a tree (03.10, 03.11).
- **Surpanakha before Ravana** opens the golden deer chapter, after the
  Lanka opener (05.04).
- **Khara** = `raxas_m1` (id `khara`, cloth `red-diamond`).
  **Maricha** = `raxas_m1` (id `maricha`).
  **The ascetic** (Ravana disguised) = `raxas_m2` (id `ascetic`) until
  Ravana's own disguise exists.
- **Bali** = `sugriva` (id `bali`), with no `cloth` override (artist,
  2026-11-16): the brothers look the same in body and cloth. In the
  fights Sugriva alone wears the garland flying back from his neck
  (`"wear": "garland"`), the one mark that tells them apart.
- **Kumbhakarna** is never a character figure, only the giant's drawn
  parts (`layouts.md`, The giant).

## After writing

- `needs` lists everything missing; `node tools/pose-gaps.mjs` refreshes
  `docs/issues/missing-poses.md`.
- `npm test` (accept intended render changes with `UPDATE_SNAPSHOT=1`
  after looking), commit, push, republish the panel lab.
- If panels were added, moved or renumbered, say so: the manuscript is
  kept in a separate conversation and needs the same change.
