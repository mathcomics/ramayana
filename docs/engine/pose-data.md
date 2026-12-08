# Pose data

How poses are stored and composed: the bases and gestures, the story
moments, the composer, the pose lab, and how bases and gestures are
named. Picking a pose for a panel: `docs/panels/picking-poses.md`.

## The data

**`data/bases.json`**: the distinct lower bodies. Per base a one-line
`desc`, its finding fields `ground` and `use` (below), `lean`
(`spine.lean`), the `right` and `left` leg and the `tail`; optionally
`rise`, the head-units the pose floats above the ground of its own (`leap`,
`leapup`: 1, the artist's 2026-12-08), which the renderer adds to a figure
on the ground or a foreground (not on a prop's or figure's anchor). One-word names set by the artist (stand, step, stepback,
stepwide, stepturn, leanback, leanfront, kneel, lunge …). Base catalogue:
`node tools/base-catalogue.mjs` (each base with the hang gesture;
published page in the root CLAUDE.md).

**`data/gestures.json`**: the distinct upper bodies. Per gesture a
`desc`, its finding fields `hold` and `use` (below), `chest`, `neck`,
`head`, `mouth` and the `right` and `left`
arm (a held `prop` included), under the same naming rules; a held prop
and its angle keep two gestures apart even where the hands match. Two
optional flags for the composer: `lean` (degrees added to the base's
lean, for a gesture that tips the whole body — the bow: 24) and
`join: true` (joined palms). Gesture catalogue:
`node tools/gesture-catalogue.mjs` (each gesture on the step base).

The grouping was finished by the artist's eye, not a distance measure: a
stance of its own needs a real lean or a different ground contact, not a
slight stride or turn.

**Finding fields** (`desc`, `ground`, `hold`, `use`) are on the half they describe; what each means: `docs/panels/picking-poses.md`, Finding a pose.

**`data/poses.json`**: `tags` lists the story moments with the words
that call for each in a scene line; `notWords` lists words that start
like a tag word but aren't (Sita, ready); `wanted` lists poses the
scenes need that don't exist yet, in the order to make them, each with
`until`: what to use meanwhile. `_angles` documents the angle
conventions (the same paths a panel's `adjust` uses).

`npm test` checks the halves' fields and tags, and that a wanted pose
doesn't exist yet.

**Any pair is a pose.** A panel names any `<base>-<gesture>`; it is
composed when the panel is drawn (`src/scene.js`, `findPose`) from the
bases and gestures the assets carry (`poseParts`). An unknown base or
gesture is a panel issue naming the wrong half; the figure falls back to
`step-hang`. The pose list (with per-pose finding fields and a "list it"
rule for pairs used twice) was dropped on 2026-11-14: its fields
belonged to the halves, and a third of the list was used by no panel.
Where a list of poses is shown (the pose catalogue, the pose lab's
gallery), it is the pairs the panels use, plus one example for each base
and gesture no panel uses yet (`tools/lib.mjs` `shownPairs`); the tests,
the render snapshot and the contact sheet draw one example per base
(`<base>-hang`) and per gesture (`step-<gesture>`).

## Composition

Every pose is exactly its base and its gesture — nothing per pose
(decided 2026-11-10; the per-pose tails and gazes left over from before
were dropped, each base keeping one tail). `src/compose.js` composes it
when a panel or a tool asks for it (`src/scene.js` `findPose`,
`tools/lib.mjs` `loadPoses`), so the renderer, the panels, the tests and
the labs all get whole poses: legs, tail and lean
from the base; arms, chest, neck, head and mouth from the gesture. A
gesture's `lean` is added with the base's planted feet held by a
two-bone leg solve (a foot counts as planted below 0.4 head-units, so a
hovering foot like kneel's forward one keeps its place). `join` re-runs
the hand solves per base: the far hand laid on the near one in the side
view, kept on the midline in the front view. Solves run on the male
proportions, so a pose is the same for every species. `spine.turn` is 0:
where a figure looks is the panel's (`docs/panels/picking-poses.md`, rule 3).

So retuning a base or a gesture changes every pose that uses it; look at
the catalogues and the panels that use them, and accept the render
snapshot after looking.

**The pose lab** edits bases and gestures. *Base* drags the legs, lean
and tail (shown with a gesture of choice, never one that tips the body)
and sets its ground and moments; *Gesture* the arms, prop, chest, head,
mouth and the gesture's own lean (shown on a base of choice) and sets
its free hands and moments. Both show the panels' poses using what is
edited, live, and a new one-word name saves a new base or gesture.
*Pose* only looks: it picks a base and a gesture and shows the pair, what
it is for and the panels using it; nothing is saved there. Saves go to
the lab's database (collections `bases`, `gestures`) and are merged by
the `commit-pose-lab` skill.

When a base or gesture changes so what it is for changes, its `use`,
`ground` or `hold` changes in the same commit. A wanted pose, once its
base and gesture exist, leaves `wanted`.

## Names

**Every pose is named `<base>-<gesture>`** — the composite name, its one
name everywhere: the panels, the labs, the docs (decided 2026-11-07;
no friendly-name layer, no mapping). `step-hang` is standing
at ease, `step-bowdraw` the full draw, `lunge-longpoint` the sword
level at the opponent, `kneel-bow` the kneeling bow. The name is the pose's only link to
its base and gesture.

- **Base and gesture names** are single words (the test checks); the
  base says what carries the body, the gesture what the upper body does.
  New one-word names follow the artist's style: plain (`step`, `swing`,
  `palms`), or an image for a stance (`roof`, `ox`, `fool` from the
  fencing guards). The two-handed sword gestures are the longsword
  guards, named after them; each `desc` gives the guard it comes from
  (Ochs, Pflug, vom Tag …).
- **Never** an emotion or intent (`guard`, `throw`, `stagger`,
  `strike`), the head's direction or the mouth: those come from the
  scene, `turn` and `mouth`.
- A rename of a base or gesture changes `bases.json` or `gestures.json`,
  the pose names in the panels and the docs in one commit.
  Pose lab saves keep the name they were saved under; a save under an
  old name no longer matches.
- `wanted` entries still carry older descriptive names; a wanted pose is
  named `<base>-<gesture>` when it is actually made.
