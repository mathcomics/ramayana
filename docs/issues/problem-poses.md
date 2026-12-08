# Problem poses

Open problems seen in the poses and faces, last checked 2026-12-06: one
example pose per base (with `hang`) and per gesture (on `step`), side and
front, for Rama (male), Hanuman (monkey) and Sita (female). Contact sheets:
`node tools/contact-sheet.mjs male --who rama`, `monkey --who hanuman`,
`female --who sita`; faces: `node tools/face-sheet.mjs`,
`node tools/check-faces.mjs` and the pose lab's Face tab (head views; to
draw: `docs/issues/missing-views.md`). Rules in the code that cause some of
these: `docs/issues/rules-to-migrate.md`.

## To fix in the drawings or the poses

| Poses | Characters | What looks wrong | Where to fix |
|---|---|---|---|
| bend-reach, crawl, runlow-pumplow, crouch-cross (front) | all | Shoulders and head sit higher than in the side view: the deepest front-bend drawing is taller than the deepest side bend (male 0.70 vs 0.40, female 0.65 vs −0.01 head-units of neck height) | Parts SVG: shorten the front-bend torsos (or lengthen the side bends) where the two views should agree |
| lunge, leap, run, runwide, walk, leanfront (front) | all | Legs reaching forward and back have little or no hip `out`, so in front they are foreshortened and overlap; the stride doesn't read | Pose lab: give the stepping legs some hip out (about 10–25°) so they separate |
| sit, sitback, kneel (front) | all | A thigh pointing at the viewer shows as a short round blob (end-on) | Pose: a little hip out; or a fuller end-on thigh drawing |
| stepturn-armface (front) | all | The arm meant to cover the face is raised beside the head | Pose lab: less shoulder out / more elbow so the hand comes across the face |
| step-holdhead (both views) | all | The hand is at the chin, not on the head | Pose lab: shoulder out and elbow so the hand reaches the top of the head |
| fallback-flung (front) | all | The raised legs come over the belly | Correct for the pose (legs toward the viewer); change the pose if not wanted |
| chair-grief (front) | all | The forearms raised to the face in side view are hidden in front view: only the bowed head (its top) reads, not the hands over the face | Pose lab: grief gesture's arms (out / elbow out) checked in front view |
| sit (side) | all | The stretched foot's heel hovers above the ground | Pose lab: that leg's knee / ankle so the heel rests |
| two-handed sword poses (front) | all | The other arm is solved to the hilt, so it can cross the chest or bend sharply where the hilt is far to the holding side (step-barrier) | Pose lab: the solved arm's shoulder (its free swivel) moves its elbow; or the holding arm's out / angle so the hilt sits nearer the middle |
| two-handed grips (all views) | all | To review (artist, 2026-11-10): how the other hand is placed on a joint grip — one fist-width (0.24) below the holding fist (`rules-to-migrate.md`) — and the arm solved to it | Review the solve against the guards in the pose lab before reworking the look-alike guard pairs |
| sword guards: barrier, fool (gesture catalogue, 2026-11-10) | all | Nearly the same picture: both hands low in front, the blade sloping down ahead; at phone size they don't read apart | Artist: tell them apart in the pose lab (Gesture), or merge into one gesture |
| sword guards (all 14) | all | Unreviewed by the artist: first drafts from the guard names; front views carry the solved second arm | Artist review in the pose lab, Gesture mode, shown on their bases |
| (faces) | raxas_m1, ravana, indrajit, vibhishana, sugriva, monkey1 | Keep their own `eyes` after the face split, so base edits don't reach them | Face files: delete the character's `eyes` layers where the base should be used |
| (faces) | monkey2, monkey3 | One element of the three-quarter view (the beard) is outside a layer, drawn in `over` | Face file: move it into the view's `over` layer; `check-faces` reports it |

## From the panel self-review (2026-11-07)

Problems seen when the poses are used in panels (renders:
`node tools/render-panels.mjs <chapter>`), beyond the missing poses the
panels already list in `needs`. The panels named then have since been
redrawn or renumbered.

| Where | What looks wrong | Where to fix |
|---|---|---|
| Sitting with nothing underneath | The lean-back `sit-armknee` on bare ground reads as sliding / reclining, not sitting; with `spine.chest` 30–35 (the "hopeless slump") it reads as collapsing forward or lying | A seat (`on:` a prop's `seat`) where there is one; wanted: `sit-slump`, `sit-cross-legged` for sitting on the ground |
| Carried on shoulders | Two `sit-armknee` riders cover the carrier's head completely; their stretched legs read as floating | Wanted: `walk-carry-shoulder`, `sit-carried` (legs hanging, hands on the carrier); place riders so the carrier's head shows between them |
| Ready to leap | The bent-over pose reads as searching the ground, not gathering to jump; the gaze points at the feet, not across the sea | Wanted: `crouch-ready` (head up, looking out) |
| Dialogue panels | Figures face each other but no gaze lands: heads stay at the pose's default pitch, so a seated figure looks through a kneeling figure's waist and nobody looks up / down at the one they talk to | Panel writing: adjust `spine.neck` / `spine.head` toward the partner's head; better, a `lookAt` field solved by the renderer |
| Breaking a foreground (13.08b, 2026-12-07) | A `break` cutter `on: "foreground"` is never placed (read-back: x Infinity) and cuts nothing: cutters only cut props, so the wall shows no hole | Renderer: let a cutter cut a foreground band (centred on `at` / `nudge`); meanwhile, a wall drawn as a prop |
