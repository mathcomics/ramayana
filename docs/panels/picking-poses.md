# Picking poses

How a figure in a panel gets its pose, whoever writes the panel (the
artist, Claude, or later an LLM writing specs). **Every pose is named
`<base>-<gesture>`**: one base (the legs) with one gesture (the upper
body), and any pair is a pose — there is no list of poses
(`step-hang` is standing at ease, `step-bowdraw` the full draw,
`kneel-bow` the kneeling bow). The bases are in `data/bases.json`, the
gestures in `data/gestures.json`, the story moments and the wanted poses
in `data/poses.json`; how they are stored and composed:
`docs/engine/pose-data.md`.

## Finding a pose

**Finding fields**, on the half they describe:

| Field | On | What |
|---|---|---|
| `desc` | both | What the body does, as seen. No emotions. A pose's description is its base's and its gesture's. |
| `ground` | base | What touches the ground: `feet`, `one-knee`, `seat`, `front`, `back`, `air`, `feet-hands`. |
| `rise` | base | Head-units the pose floats above the ground of its own (`leap`, `leapup`: 1): added by the renderer on the ground or a foreground, so a leap clears the ground with no `nudge`; nudge only for a higher leap. |
| `hold` | gesture | Hands free to carry a prop (`right`, `left`). Gestures made for a weapon carry it themselves (`arm.prop`: the sword or bow gestures). |
| `use` | both | Story moments (tags) the half serves. A base carries the moments of the legs (stand, walk, run, leap, fly, fall, die, kneel, sit, ride, lie, sneak), a gesture those of the arms (point, threaten, strike, shoot, plead, grieve, fear …). A pose serves both lists. Emotions are allowed here, never in names. |

The base and gesture catalogues (published pages in the root
`CLAUDE.md`) show each half with these fields and the panels' poses
using it. An unknown base or gesture is a panel issue naming the wrong
half; the figure falls back to `step-hang`.

## Tools

    node tools/pose-catalogue.mjs [--who rama]   # out/pose-catalogue.png
    node tools/pose-gaps.mjs [--scenes] [04]     # docs/issues/missing-poses.md

- **Catalogue**: the poses the panels use (with how many panels) and one
  for each unused base and gesture, side and front, with ground and
  moments, grouped by base; bases with only wanted poses show them. At
  about phone size: what reads in the catalogue reads in a panel. The
  base and gesture catalogues show each half with its finding fields and
  the panels' poses using it.
- **Gaps**: counts the moments in `manuscript/scenes.md` against the
  bases and gestures that carry them and the panels' `needs`, and
  rewrites `docs/issues/missing-poses.md`. With `--scenes` it prints, per
  scene, its moments and the candidate bases and gestures: the starting
  point for writing a section's panels.

## Rules

1. **Legs first.** What the scene says the body is doing (standing,
   walking, running, kneeling, sitting, lying, falling, in the air) sets
   the base. A pose with the wrong `ground` is wrong however good the arms
   are.
2. **Arms from the verb.** Within the base, pick by what the arms do
   (points, pleads, strikes, carries): the gesture. Check the gesture's
   `hold` when the figure holds a prop.
3. **The head and mouth are not the pose.** Where the figure looks
   (`spine.turn`), how its head tilts and how wide its mouth is are
   set per figure in the panel. "Looks back", "shouts", "turns to Rama"
   never need a new pose.
4. **Emotion through the body, not the name.** Use the `use` tags:
   | Moment | First choice | Also |
   |---|---|---|
   | grief | step-holdhead | sit-holdhead, kneel-bow |
   | fear | stepturn-armface | crouch-cross, stepback-armsout |
   | shock | stepback-armsout | sitback-propback, fallback-flung |
   | anger, threat | step-point (mouth 3) | leanfront-fists, step-akimbo |
   | pride, mockery | step-akimbo | leanback-armsback |
   | joy, victory | kneeup-armsup | leapup-reachup |
   | respect, pleading | kneel-palms | step-palms, kneel-bow |
5. **Pair before adjusting; adjust a little, then make a gesture.** A
   different upper body on the same legs is another gesture on that base:
   name the pair (`stepwide-unicorn`) rather than rebuilding the arms with
   `adjust`. `adjust` is for one-off changes of two or three joints. A
   gesture adjusted the same way twice becomes a gesture of its own (in
   the pose lab).
6. **No silent stand.** If nothing fits, use the nearest pose (the
   catalogue, or the wanted pose's `until`) and add a `needs` entry naming the missing
   pose. `step-hang` is only right when the figure really just stands.
7. **Vary the main figure, repeat the crowd.** The figure the panel is
   about gets the most telling pose; panels next to each other avoid giving
   it the same one. Background crowds may repeat a pose (mirrored by
   `facing`, varied by `cloth`).
8. **Read the silhouette.** At phone size a pose must read from its
   outline: check the panel render. Arms crossing the body vanish; arms
   away from the body read. If the moment doesn't read, pick a bigger
   gesture or the front view.
9. **Front view on purpose.** Side view is the default. Use `facing: front`
   for confronting the reader, crouching or flexing (style bible §6), and
   check the front render: some poses don't project well yet
   (`docs/issues/problem-poses.md`).
